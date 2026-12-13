// Native JSX migrated from the supplied Grid design. No HTML parser or runtime scripts.
export default function Report13Screen({ ui }) {
  return (
    <div className="native-document native-outer" data-native-screen="report-13">
      <section
        className={ui.className("report-13-1", "mockup-section active")}
        id={"reports"}
        data-native-key="report-13-1"
      >
        <div className={ui.className("report-13-2", "app-shell")} data-native-key="report-13-2">
          <aside className={ui.className("report-13-3", "app-side")} data-native-key="report-13-3">
            {ui.text("report-13-4", "\n  ")}
            <a
              className={ui.className("report-13-5", "brand")}
              href={"#overview"}
              title={"Back to the overview"}
              data-native-key="report-13-5"
              onClick={(event) => ui.activate("report-13-5", event)}
            >
              <span
                className={ui.className("report-13-6", "brand-logo")}
                role={"img"}
                aria-label={"Clear Energy"}
                data-native-key="report-13-6"
                onClick={(event) => ui.activate("report-13-6", event)}
              ></span>
            </a>
            {ui.text("report-13-7", "\n  ")}
            <nav className={ui.className("report-13-8", "app-nav")} data-native-key="report-13-8">
              {ui.text("report-13-9", "\n    ")}
              <div className={ui.className("report-13-10", "nav-group")} data-native-key="report-13-10">
                <a
                  className={ui.className("report-13-11", "nav-item")}
                  href={"#today"}
                  data-v4tab={"today"}
                  title={"Opens web tab 21 · Today"}
                  data-native-key="report-13-11"
                  onClick={(event) => ui.activate("report-13-11", event)}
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
                    data-native-key="report-13-12"
                  >
                    <circle cx={"12"} cy={"12"} r={"10"} data-native-key="report-13-13"></circle>
                    <path d={"M12 6v6l4 2"} data-native-key="report-13-14"></path>
                  </svg>
                  {ui.text("report-13-15", "Today ")}
                  <span
                    className={ui.className("report-13-16", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="report-13-16"
                  >
                    {ui.text("report-13-17", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("report-13-18", "nav-item")}
                  href={"#dashboard"}
                  data-v4tab={"dashboard"}
                  title={"Opens web tab 22 · Dashboard"}
                  data-native-key="report-13-18"
                  onClick={(event) => ui.activate("report-13-18", event)}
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
                    data-native-key="report-13-19"
                  >
                    <rect x={"3"} y={"3"} width={"7"} height={"7"} data-native-key="report-13-20"></rect>
                    <rect x={"14"} y={"3"} width={"7"} height={"7"} data-native-key="report-13-21"></rect>
                    <rect x={"3"} y={"14"} width={"7"} height={"7"} data-native-key="report-13-22"></rect>
                    <rect x={"14"} y={"14"} width={"7"} height={"7"} data-native-key="report-13-23"></rect>
                  </svg>
                  {ui.text("report-13-24", "Dashboard ")}
                  <span
                    className={ui.className("report-13-25", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="report-13-25"
                  >
                    {ui.text("report-13-26", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("report-13-27", "nav-item")}
                  href={"#task-filters"}
                  data-v4tab={"task-filters"}
                  title={"Opens web tab 15 · Task filters"}
                  data-native-key="report-13-27"
                  onClick={(event) => ui.activate("report-13-27", event)}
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
                    data-native-key="report-13-28"
                  >
                    <rect
                      x={"3"}
                      y={"3"}
                      width={"18"}
                      height={"18"}
                      rx={"2"}
                      data-native-key="report-13-29"
                    ></rect>
                    <path d={"M9 11l2 2 4-4"} data-native-key="report-13-30"></path>
                  </svg>
                  {ui.text("report-13-31", "Tasks")}
                  <span
                    className={ui.className("report-13-32", "cnt")}
                    data-v6cnt={"task-filters"}
                    data-native-key="report-13-32"
                    onClick={(event) => ui.activate("report-13-32", event)}
                  >
                    {ui.text("report-13-33", "11")}
                  </span>
                </a>
                <a
                  className={ui.className("report-13-34", "nav-item")}
                  href={"#leads"}
                  data-v4tab={"leads"}
                  title={"Opens web tab 1 · Leads grid"}
                  data-native-key="report-13-34"
                  onClick={(event) => ui.activate("report-13-34", event)}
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
                    data-native-key="report-13-35"
                  >
                    <path d={"M3 3v18h18M7 14l4-4 4 4 5-5"} data-native-key="report-13-36"></path>
                  </svg>
                  {ui.text("report-13-37", "Leads")}
                  <span
                    className={ui.className("report-13-38", "cnt")}
                    data-v6cnt={"leads"}
                    data-native-key="report-13-38"
                    onClick={(event) => ui.activate("report-13-38", event)}
                  >
                    {ui.text("report-13-39", "26")}
                  </span>
                </a>
                <a
                  className={ui.className("report-13-40", "nav-item")}
                  href={"#vendors"}
                  data-v4tab={"vendors"}
                  title={"Opens web tab 4 · Vendors"}
                  data-native-key="report-13-40"
                  onClick={(event) => ui.activate("report-13-40", event)}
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
                    data-native-key="report-13-41"
                  >
                    <path d={"M3 7h11v8H3zM14 10h4l3 3v2h-7z"} data-native-key="report-13-42"></path>
                    <circle cx={"7"} cy={"17"} r={"2"} data-native-key="report-13-43"></circle>
                    <circle cx={"17"} cy={"17"} r={"2"} data-native-key="report-13-44"></circle>
                  </svg>
                  {ui.text("report-13-45", "Vendors")}
                  <span
                    className={ui.className("report-13-46", "cnt")}
                    data-v6cnt={"vendors"}
                    data-native-key="report-13-46"
                    onClick={(event) => ui.activate("report-13-46", event)}
                  >
                    {ui.text("report-13-47", "11")}
                  </span>
                </a>
                <a
                  className={ui.className("report-13-48", "nav-item")}
                  href={"#inventory"}
                  data-v4tab={"inventory"}
                  title={"Opens web tab 24 · Inventory"}
                  data-native-key="report-13-48"
                  onClick={(event) => ui.activate("report-13-48", event)}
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
                    data-native-key="report-13-49"
                  >
                    <path d={"M21 8l-9-5-9 5v8l9 5 9-5z"} data-native-key="report-13-50"></path>
                    <path d={"M3 8l9 5 9-5M12 13v8"} data-native-key="report-13-51"></path>
                  </svg>
                  {ui.text("report-13-52", "Inventory ")}
                  <span
                    className={ui.className("report-13-53", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="report-13-53"
                  >
                    {ui.text("report-13-54", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("report-13-55", "nav-item")}
                  href={"#people"}
                  data-v4tab={"people"}
                  title={"Opens web tab 23 · People"}
                  data-native-key="report-13-55"
                  onClick={(event) => ui.activate("report-13-55", event)}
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
                    data-native-key="report-13-56"
                  >
                    <circle cx={"9"} cy={"7"} r={"4"} data-native-key="report-13-57"></circle>
                    <path
                      d={"M2 21v-2a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v2"}
                      data-native-key="report-13-58"
                    ></path>
                  </svg>
                  {ui.text("report-13-59", "People ")}
                  <span
                    className={ui.className("report-13-60", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="report-13-60"
                  >
                    {ui.text("report-13-61", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("report-13-62", "nav-item")}
                  href={"#leave-appeals"}
                  data-v4tab={"leave-appeals"}
                  title={"Opens web tab 18 · Leave appeals"}
                  data-native-key="report-13-62"
                  onClick={(event) => ui.activate("report-13-62", event)}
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
                    data-native-key="report-13-63"
                  >
                    <rect
                      x={"3"}
                      y={"5"}
                      width={"18"}
                      height={"16"}
                      rx={"2"}
                      data-native-key="report-13-64"
                    ></rect>
                    <path d={"M3 10h18M8 3v4M16 3v4M9 15l2 2 4-4"} data-native-key="report-13-65"></path>
                  </svg>
                  {ui.text("report-13-66", "Leave ")}
                  <span
                    className={ui.className("report-13-67", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="report-13-67"
                  >
                    {ui.text("report-13-68", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("report-13-69", "nav-item")}
                  href={"#field-activity"}
                  data-v4tab={"field-activity"}
                  title={"Opens tab 13 · Field Activity"}
                  data-native-key="report-13-69"
                  onClick={(event) => ui.activate("report-13-69", event)}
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
                    data-native-key="report-13-70"
                  >
                    <circle cx={"12"} cy={"10"} r={"3"} data-native-key="report-13-71"></circle>
                    <path
                      d={"M12 2a8 8 0 0 0-8 8c0 6 8 12 8 12s8-6 8-12a8 8 0 0 0-8-8z"}
                      data-native-key="report-13-72"
                    ></path>
                  </svg>
                  {ui.text("report-13-73", "Field Activity")}
                </a>
                <a
                  className={ui.className("report-13-74", "nav-item")}
                  href={"#announcements"}
                  data-v4tab={"announcements"}
                  title={"Opens web tab 19 · Announcements"}
                  data-native-key="report-13-74"
                  onClick={(event) => ui.activate("report-13-74", event)}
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
                    data-native-key="report-13-75"
                  >
                    <path
                      d={
                        "M3 11v2a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1zM15 8.5a5 5 0 0 1 0 7M18 6a8.5 8.5 0 0 1 0 12"
                      }
                      data-native-key="report-13-76"
                    ></path>
                  </svg>
                  {ui.text("report-13-77", "Announcements ")}
                  <span
                    className={ui.className("report-13-78", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="report-13-78"
                  >
                    {ui.text("report-13-79", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("report-13-80", "nav-item active")}
                  href={"#reports"}
                  data-v4tab={"reports"}
                  title={"Opens web tab 10 · Reports & analytics"}
                  data-native-key="report-13-80"
                  onClick={(event) => ui.activate("report-13-80", event)}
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
                    data-native-key="report-13-81"
                  >
                    <path d={"M3 3v18h18"} data-native-key="report-13-82"></path>
                    <rect x={"7"} y={"13"} width={"3"} height={"5"} data-native-key="report-13-83"></rect>
                    <rect x={"12"} y={"9"} width={"3"} height={"9"} data-native-key="report-13-84"></rect>
                    <rect x={"17"} y={"6"} width={"3"} height={"12"} data-native-key="report-13-85"></rect>
                  </svg>
                  {ui.text("report-13-86", "Reports")}
                </a>
              </div>
              {ui.text("report-13-87", "\n    ")}
              <div className={ui.className("report-13-88", "nav-group")} data-native-key="report-13-88">
                <h6 data-native-key="report-13-89">{ui.text("report-13-90", "Admin")}</h6>
                <a
                  className={ui.className("report-13-91", "nav-item")}
                  href={"#priority"}
                  data-v4tab={"priority"}
                  title={"Opens web tab 9 · Priority parameters"}
                  data-native-key="report-13-91"
                  onClick={(event) => ui.activate("report-13-91", event)}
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
                    data-native-key="report-13-92"
                  >
                    <path
                      d={"M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"}
                      data-native-key="report-13-93"
                    ></path>
                  </svg>
                  {ui.text("report-13-94", "Priority parameters")}
                </a>
                <a
                  className={ui.className("report-13-95", "nav-item")}
                  href={"#masters"}
                  data-v4tab={"masters"}
                  title={"Opens web tab 11 · Masters"}
                  data-native-key="report-13-95"
                  onClick={(event) => ui.activate("report-13-95", event)}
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
                    data-native-key="report-13-96"
                  >
                    <ellipse cx={"12"} cy={"5"} rx={"8"} ry={"3"} data-native-key="report-13-97"></ellipse>
                    <path
                      d={"M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"}
                      data-native-key="report-13-98"
                    ></path>
                  </svg>
                  {ui.text("report-13-99", "Masters")}
                  <span
                    className={ui.className("report-13-100", "cnt v10cnt")}
                    title={"2 new items waiting for approval"}
                    data-native-key="report-13-100"
                  >
                    {ui.text("report-13-101", "2")}
                  </span>
                </a>
                <a
                  className={ui.className("report-13-102", "nav-item")}
                  href={"#reporting-timings"}
                  data-v4tab={"reporting-timings:roles"}
                  title={"Opens web tab 20 · Settings › Roles & permissions"}
                  data-native-key="report-13-102"
                  onClick={(event) => ui.activate("report-13-102", event)}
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
                    data-native-key="report-13-103"
                  >
                    <path
                      d={"M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"}
                      data-native-key="report-13-104"
                    ></path>
                    <path d={"M9 12l2 2 4-4"} data-native-key="report-13-105"></path>
                  </svg>
                  {ui.text("report-13-106", "Users & permissions")}
                </a>
                <a
                  className={ui.className("report-13-107", "nav-item")}
                  href={"#reporting-timings"}
                  data-v4tab={"reporting-timings:offices"}
                  title={"Opens web tab 20 · Settings › Offices"}
                  data-native-key="report-13-107"
                  onClick={(event) => ui.activate("report-13-107", event)}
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
                    data-native-key="report-13-108"
                  >
                    <path
                      d={"M4 21V5l8-3v19M12 8h8v13M2 21h20M8 9h.01M8 13h.01M8 17h.01M16 12h.01M16 16h.01"}
                      data-native-key="report-13-109"
                    ></path>
                  </svg>
                  {ui.text("report-13-110", "Offices")}
                </a>
                <a
                  className={ui.className("report-13-111", "nav-item")}
                  href={"#system-activity"}
                  data-v4tab={"system-activity"}
                  title={"Opens web tab 14 · System Activity"}
                  data-native-key="report-13-111"
                  onClick={(event) => ui.activate("report-13-111", event)}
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
                    data-native-key="report-13-112"
                  >
                    <path d={"M3 12h4l3-8 4 16 3-8h4"} data-native-key="report-13-113"></path>
                  </svg>
                  {ui.text("report-13-114", "System activity ")}
                  <span
                    className={ui.className("report-13-115", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="report-13-115"
                  >
                    {ui.text("report-13-116", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("report-13-117", "nav-item")}
                  href={"#reporting-timings"}
                  data-v4tab={"reporting-timings:timings"}
                  title={"Opens web tab 20 · Settings › Reporting timings"}
                  data-native-key="report-13-117"
                  onClick={(event) => ui.activate("report-13-117", event)}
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
                    data-native-key="report-13-118"
                  >
                    <circle cx={"12"} cy={"13"} r={"8"} data-native-key="report-13-119"></circle>
                    <path d={"M12 9v4l2 2M10 2h4"} data-native-key="report-13-120"></path>
                  </svg>
                  {ui.text("report-13-121", "Reporting timings ")}
                  <span
                    className={ui.className("report-13-122", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="report-13-122"
                  >
                    {ui.text("report-13-123", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("report-13-124", "nav-item")}
                  href={"#reporting-timings"}
                  data-v4tab={"reporting-timings:general"}
                  title={"Opens web tab 20 · Settings › General"}
                  data-native-key="report-13-124"
                  onClick={(event) => ui.activate("report-13-124", event)}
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
                    data-native-key="report-13-125"
                  >
                    <circle cx={"12"} cy={"12"} r={"3"} data-native-key="report-13-126"></circle>
                    <path
                      d={
                        "M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1 7 17M17 7l2.1-2.1"
                      }
                      data-native-key="report-13-127"
                    ></path>
                  </svg>
                  {ui.text("report-13-128", "Settings")}
                </a>
                <a
                  className={ui.className("report-13-129", "nav-item")}
                  href={"#task-filters"}
                  data-v4tab={"task-filters:trash"}
                  title={"Opens web tab 15 · Admin › Trash"}
                  data-native-key="report-13-129"
                  onClick={(event) => ui.activate("report-13-129", event)}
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
                    data-native-key="report-13-130"
                  >
                    <path
                      d={"M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14M10 11v6M14 11v6"}
                      data-native-key="report-13-131"
                    ></path>
                  </svg>
                  {ui.text("report-13-132", "Trash ")}
                  <span
                    className={ui.className("report-13-133", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="report-13-133"
                  >
                    {ui.text("report-13-134", "new")}
                  </span>
                </a>
              </div>
              {ui.text("report-13-135", "\n  ")}
            </nav>
            {ui.text("report-13-136", "\n  ")}
            <div
              className={ui.className("report-13-137", "side-foot v5me")}
              role={"button"}
              tabIndex={"0"}
              aria-haspopup={"menu"}
              title={"Account · profile, help, sign out"}
              data-native-key="report-13-137"
              onClick={(event) => ui.account(event)}
            >
              <div className={ui.className("report-13-138", "avatar")} data-native-key="report-13-138">
                {ui.identity("initials")}
              </div>
              <div data-native-key="report-13-140">
                <div className={ui.className("report-13-141", "ws-name")} data-native-key="report-13-141">
                  {ui.identity("name")}
                </div>
                <div className={ui.className("report-13-143", "ws-meta")} data-native-key="report-13-143">
                  {ui.identity("meta")}
                </div>
              </div>
            </div>
            {ui.text("report-13-145", "\n")}
          </aside>
          <div className={ui.className("report-13-146", "app-main")} data-native-key="report-13-146">
            <div className={ui.className("report-13-147", "topbar")} data-native-key="report-13-147">
              <div data-native-key="report-13-148">
                <div className={ui.className("report-13-149", "crumb")} data-native-key="report-13-149">
                  <a
                    href={"#"}
                    className={ui.className("report-13-150", "rv-crumb")}
                    data-native-key="report-13-150"
                    onClick={(event) => ui.activate("report-13-150", event)}
                  >
                    {ui.text("report-13-151", "Reports")}
                  </a>
                  {ui.text("report-13-152", " › ")}
                  <b data-native-key="report-13-153">
                    {ui.text("report-13-154", "Report 13 · Price basis history")}
                  </b>
                </div>
                <h1 data-native-key="report-13-155">{ui.heading("report-13-156", "Reports & analytics")}</h1>
              </div>
              <span
                className={ui.className("report-13-157", "badge cr")}
                style={{ marginLeft: "12px" }}
                data-native-key="report-13-157"
              >
                {ui.text("report-13-158", "Sample data")}
              </span>
              <div
                className={ui.className("report-13-159", "cmdk")}
                role={"button"}
                tabIndex={"0"}
                title={"Search · ⌘K"}
                data-native-key="report-13-159"
                onClick={(event) => ui.activate("report-13-159", event)}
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
                  data-native-key="report-13-160"
                >
                  <circle cx={"11"} cy={"11"} r={"7"} data-native-key="report-13-161"></circle>
                  <path d={"M20 20l-3.5-3.5"} data-native-key="report-13-162"></path>
                </svg>
                {ui.text("report-13-163", " Search leads, tasks, vendors… ")}
                <kbd data-native-key="report-13-164">{ui.text("report-13-165", "⌘K")}</kbd>
              </div>
            </div>
            {ui.text("report-13-166", "\n")}
            <div className={ui.className("report-13-167", "content rpt")} data-native-key="report-13-167">
              {ui.text("report-13-168", "\n  ")}
              <div
                className={ui.className("report-13-169", "card v7lib")}
                data-rvd={""}
                style={{ display: "none" }}
                data-native-key="report-13-169"
                onClick={(event) => ui.activate("report-13-169", event)}
              >
                <div className={ui.className("report-13-170", "v7libh")} data-native-key="report-13-170">
                  <div data-native-key="report-13-171">
                    <h3 data-native-key="report-13-172" onClick={(event) => ui.fold("report-13-172", event)}>
                      {ui.text("report-13-173", "Report library ")}
                      <small data-native-key="report-13-174">
                        <span
                          className={ui.className("report-13-175", "v12rn")}
                          data-native-key="report-13-175"
                        >
                          {ui.text("report-13-176", "16")}
                        </span>
                        {ui.text(
                          "report-13-177",
                          " reports · open one, pick the period, download Excel or PDF",
                        )}
                      </small>
                    </h3>
                    <div
                      className={ui.className("report-13-178", "muted")}
                      style={{ fontSize: "12px" }}
                      data-native-key="report-13-178"
                    >
                      {ui.text(
                        "report-13-179",
                        "Open a report to pick the period and filters, see its figures, charts and every row — then download Excel or PDF of exactly that.",
                      )}
                    </div>
                  </div>
                  <input
                    type={"search"}
                    className={ui.className("report-13-180", "v7libq")}
                    placeholder={"Find a report…"}
                    data-native-key="report-13-180"
                    value={ui.value("report-13-180", "")}
                    onChange={(event) => ui.change("report-13-180", event.target.value, event)}
                  />
                </div>
                <div className={ui.className("report-13-181", "v7libg")} data-native-key="report-13-181">
                  <div
                    className={ui.className("report-13-182", "v7libi")}
                    data-q={
                      "lead pipeline every industrial, retail business and saas/teaas lead by stage, owner, fuel and state — with lpg volume and customer saving at each month’s price basis."
                    }
                    data-native-key="report-13-182"
                    onClick={(event) => ui.activate("report-13-182", event)}
                  >
                    <div className={ui.className("report-13-183", "n")} data-native-key="report-13-183">
                      {ui.text("report-13-184", "01")}
                    </div>
                    <div className={ui.className("report-13-185", "b")} data-native-key="report-13-185">
                      <b data-native-key="report-13-186">{ui.text("report-13-187", "Lead pipeline")}</b>
                      <small data-native-key="report-13-188">
                        {ui.text(
                          "report-13-189",
                          "Every Industrial, Retail Business and SAAS/TEaaS lead by stage, owner, fuel and state — with LPG volume and customer saving at each month’s price basis.",
                        )}
                      </small>
                      <span
                        className={ui.className("report-13-190", "rv-open")}
                        data-native-key="report-13-190"
                      >
                        {ui.text("report-13-191", "Open report ›")}
                      </span>
                    </div>
                  </div>
                  <div
                    className={ui.className("report-13-192", "v7libi")}
                    data-q={
                      "lead follow-ups every follow-up the cadence asked for: done on time, done late, overdue now or coming up — by owner, month and channel."
                    }
                    data-native-key="report-13-192"
                    onClick={(event) => ui.activate("report-13-192", event)}
                  >
                    <div className={ui.className("report-13-193", "n")} data-native-key="report-13-193">
                      {ui.text("report-13-194", "02")}
                    </div>
                    <div className={ui.className("report-13-195", "b")} data-native-key="report-13-195">
                      <b data-native-key="report-13-196">{ui.text("report-13-197", "Lead follow-ups")}</b>
                      <small data-native-key="report-13-198">
                        {ui.text(
                          "report-13-199",
                          "Every follow-up the cadence asked for: done on time, done late, overdue now or coming up — by owner, month and channel.",
                        )}
                      </small>
                      <span
                        className={ui.className("report-13-200", "rv-open")}
                        data-native-key="report-13-200"
                      >
                        {ui.text("report-13-201", "Open report ›")}
                      </span>
                    </div>
                  </div>
                  <div
                    className={ui.className("report-13-202", "v7libi")}
                    data-q={
                      "tasks open and finished tasks by status, priority and assignee — overdue work first. tasks shared by two or more people are listed once."
                    }
                    data-native-key="report-13-202"
                    onClick={(event) => ui.activate("report-13-202", event)}
                  >
                    <div className={ui.className("report-13-203", "n")} data-native-key="report-13-203">
                      {ui.text("report-13-204", "03")}
                    </div>
                    <div className={ui.className("report-13-205", "b")} data-native-key="report-13-205">
                      <b data-native-key="report-13-206">{ui.text("report-13-207", "Tasks")}</b>
                      <small data-native-key="report-13-208">
                        {ui.text(
                          "report-13-209",
                          "Open and finished tasks by status, priority and assignee — overdue work first. Tasks shared by two or more people are listed once.",
                        )}
                      </small>
                      <span
                        className={ui.className("report-13-210", "rv-open")}
                        data-native-key="report-13-210"
                      >
                        {ui.text("report-13-211", "Open report ›")}
                      </span>
                    </div>
                  </div>
                  <div
                    className={ui.className("report-13-212", "v7libi")}
                    data-q={
                      "team performance one row per field member per month: leads, wins, visits, distance, tasks, follow-up discipline, attendance and grid score."
                    }
                    data-native-key="report-13-212"
                    onClick={(event) => ui.activate("report-13-212", event)}
                  >
                    <div className={ui.className("report-13-213", "n")} data-native-key="report-13-213">
                      {ui.text("report-13-214", "04")}
                    </div>
                    <div className={ui.className("report-13-215", "b")} data-native-key="report-13-215">
                      <b data-native-key="report-13-216">{ui.text("report-13-217", "Team performance")}</b>
                      <small data-native-key="report-13-218">
                        {ui.text(
                          "report-13-219",
                          "One row per field member per month: leads, wins, visits, distance, tasks, follow-up discipline, attendance and Grid score.",
                        )}
                      </small>
                      <span
                        className={ui.className("report-13-220", "rv-open")}
                        data-native-key="report-13-220"
                      >
                        {ui.text("report-13-221", "Open report ›")}
                      </span>
                    </div>
                  </div>
                  <div
                    className={ui.className("report-13-222", "v7libi")}
                    data-q={
                      "field day report each field member’s day: office check-in, travel, customer visits and unplanned stops, with time on site and distance."
                    }
                    data-native-key="report-13-222"
                    onClick={(event) => ui.activate("report-13-222", event)}
                  >
                    <div className={ui.className("report-13-223", "n")} data-native-key="report-13-223">
                      {ui.text("report-13-224", "05")}
                    </div>
                    <div className={ui.className("report-13-225", "b")} data-native-key="report-13-225">
                      <b data-native-key="report-13-226">{ui.text("report-13-227", "Field day report")}</b>
                      <small data-native-key="report-13-228">
                        {ui.text(
                          "report-13-229",
                          "Each field member’s day: office check-in, travel, customer visits and unplanned stops, with time on site and distance.",
                        )}
                      </small>
                      <span
                        className={ui.className("report-13-230", "rv-open")}
                        data-native-key="report-13-230"
                      >
                        {ui.text("report-13-231", "Open report ›")}
                      </span>
                    </div>
                  </div>
                  <div
                    className={ui.className("report-13-232", "v7libi")}
                    data-q={
                      "site check-ins every check-in and check-out at a customer site: who, where, how long, how far from the site pin, and what came of it."
                    }
                    data-native-key="report-13-232"
                    onClick={(event) => ui.activate("report-13-232", event)}
                  >
                    <div className={ui.className("report-13-233", "n")} data-native-key="report-13-233">
                      {ui.text("report-13-234", "06")}
                    </div>
                    <div className={ui.className("report-13-235", "b")} data-native-key="report-13-235">
                      <b data-native-key="report-13-236">{ui.text("report-13-237", "Site check-ins")}</b>
                      <small data-native-key="report-13-238">
                        {ui.text(
                          "report-13-239",
                          "Every check-in and check-out at a customer site: who, where, how long, how far from the site pin, and what came of it.",
                        )}
                      </small>
                      <span
                        className={ui.className("report-13-240", "rv-open")}
                        data-native-key="report-13-240"
                      >
                        {ui.text("report-13-241", "Open report ›")}
                      </span>
                    </div>
                  </div>
                  <div
                    className={ui.className("report-13-242", "v7libi")}
                    data-q={
                      "attendance daily status for every member — present, late, absent (marked by a manager when nobody checked in), leave, comp-off, week-off and holiday."
                    }
                    data-native-key="report-13-242"
                    onClick={(event) => ui.activate("report-13-242", event)}
                  >
                    <div className={ui.className("report-13-243", "n")} data-native-key="report-13-243">
                      {ui.text("report-13-244", "07")}
                    </div>
                    <div className={ui.className("report-13-245", "b")} data-native-key="report-13-245">
                      <b data-native-key="report-13-246">{ui.text("report-13-247", "Attendance")}</b>
                      <small data-native-key="report-13-248">
                        {ui.text(
                          "report-13-249",
                          "Daily status for every member — present, late, absent (marked by a manager when nobody checked in), leave, comp-off, week-off and holiday.",
                        )}
                      </small>
                      <span
                        className={ui.className("report-13-250", "rv-open")}
                        data-native-key="report-13-250"
                      >
                        {ui.text("report-13-251", "Open report ›")}
                      </span>
                    </div>
                  </div>
                  <div
                    className={ui.className("report-13-252", "v7libi")}
                    data-q={
                      "leave & comp-off leave requests by type, person and month, the comp-off ledger (earned on a week-off or holiday, approved by the manager, never expires) and balances."
                    }
                    data-native-key="report-13-252"
                    onClick={(event) => ui.activate("report-13-252", event)}
                  >
                    <div className={ui.className("report-13-253", "n")} data-native-key="report-13-253">
                      {ui.text("report-13-254", "08")}
                    </div>
                    <div className={ui.className("report-13-255", "b")} data-native-key="report-13-255">
                      <b data-native-key="report-13-256">{ui.text("report-13-257", "Leave & comp-off")}</b>
                      <small data-native-key="report-13-258">
                        {ui.text(
                          "report-13-259",
                          "Leave requests by type, person and month, the comp-off ledger (earned on a week-off or holiday, approved by the manager, never expires) and balances.",
                        )}
                      </small>
                      <span
                        className={ui.className("report-13-260", "rv-open")}
                        data-native-key="report-13-260"
                      >
                        {ui.text("report-13-261", "Open report ›")}
                      </span>
                    </div>
                  </div>
                  <div
                    className={ui.className("report-13-262", "v7libi")}
                    data-q={
                      "vendor price comparison every item quoted by two or more vendors: l1, l2, l3, the spread above l1 and what picking l1 saves per unit."
                    }
                    data-native-key="report-13-262"
                    onClick={(event) => ui.activate("report-13-262", event)}
                  >
                    <div className={ui.className("report-13-263", "n")} data-native-key="report-13-263">
                      {ui.text("report-13-264", "09")}
                    </div>
                    <div className={ui.className("report-13-265", "b")} data-native-key="report-13-265">
                      <b data-native-key="report-13-266">
                        {ui.text("report-13-267", "Vendor price comparison")}
                      </b>
                      <small data-native-key="report-13-268">
                        {ui.text(
                          "report-13-269",
                          "Every item quoted by two or more vendors: L1, L2, L3, the spread above L1 and what picking L1 saves per unit.",
                        )}
                      </small>
                      <span
                        className={ui.className("report-13-270", "rv-open")}
                        data-native-key="report-13-270"
                      >
                        {ui.text("report-13-271", "Open report ›")}
                      </span>
                    </div>
                  </div>
                  <div
                    className={ui.className("report-13-272", "v7libi")}
                    data-q={
                      "purchase orders every po raised from a vendor quote: value by month, category and vendor, delivery status and on-time delivery."
                    }
                    data-native-key="report-13-272"
                    onClick={(event) => ui.activate("report-13-272", event)}
                  >
                    <div className={ui.className("report-13-273", "n")} data-native-key="report-13-273">
                      {ui.text("report-13-274", "10")}
                    </div>
                    <div className={ui.className("report-13-275", "b")} data-native-key="report-13-275">
                      <b data-native-key="report-13-276">{ui.text("report-13-277", "Purchase orders")}</b>
                      <small data-native-key="report-13-278">
                        {ui.text(
                          "report-13-279",
                          "Every PO raised from a vendor quote: value by month, category and vendor, delivery status and on-time delivery.",
                        )}
                      </small>
                      <span
                        className={ui.className("report-13-280", "rv-open")}
                        data-native-key="report-13-280"
                      >
                        {ui.text("report-13-281", "Open report ›")}
                      </span>
                    </div>
                  </div>
                  <div
                    className={ui.className("report-13-282", "v7libi")}
                    data-q={
                      "proposals every proposal from the proposal builder with the price basis it used, so a september proposal shows september’s lpg and fuel prices."
                    }
                    data-native-key="report-13-282"
                    onClick={(event) => ui.activate("report-13-282", event)}
                  >
                    <div className={ui.className("report-13-283", "n")} data-native-key="report-13-283">
                      {ui.text("report-13-284", "11")}
                    </div>
                    <div className={ui.className("report-13-285", "b")} data-native-key="report-13-285">
                      <b data-native-key="report-13-286">{ui.text("report-13-287", "Proposals")}</b>
                      <small data-native-key="report-13-288">
                        {ui.text(
                          "report-13-289",
                          "Every proposal from the Proposal Builder with the price basis it used, so a September proposal shows September’s LPG and fuel prices.",
                        )}
                      </small>
                      <span
                        className={ui.className("report-13-290", "rv-open")}
                        data-native-key="report-13-290"
                      >
                        {ui.text("report-13-291", "Open report ›")}
                      </span>
                    </div>
                  </div>
                  <div
                    className={ui.className("report-13-292", "v7libi")}
                    data-q={
                      "system activity who did what in grid: creates, updates, deletes, restores, approvals, check-ins, settings and price-basis changes, from web and phone."
                    }
                    data-native-key="report-13-292"
                    onClick={(event) => ui.activate("report-13-292", event)}
                  >
                    <div className={ui.className("report-13-293", "n")} data-native-key="report-13-293">
                      {ui.text("report-13-294", "12")}
                    </div>
                    <div className={ui.className("report-13-295", "b")} data-native-key="report-13-295">
                      <b data-native-key="report-13-296">{ui.text("report-13-297", "System activity")}</b>
                      <small data-native-key="report-13-298">
                        {ui.text(
                          "report-13-299",
                          "Who did what in Grid: creates, updates, deletes, restores, approvals, check-ins, settings and price-basis changes, from web and phone.",
                        )}
                      </small>
                      <span
                        className={ui.className("report-13-300", "rv-open")}
                        data-native-key="report-13-300"
                      >
                        {ui.text("report-13-301", "Open report ›")}
                      </span>
                    </div>
                  </div>
                  <div
                    className={ui.className("report-13-302", "v7libi")}
                    data-q={
                      "price basis history every price-basis record with the dates it applies from and until — kept on the 1st of each month and whenever an admin changes a price — and which record each month’s reports used."
                    }
                    data-native-key="report-13-302"
                    onClick={(event) => ui.activate("report-13-302", event)}
                  >
                    <div className={ui.className("report-13-303", "n")} data-native-key="report-13-303">
                      {ui.text("report-13-304", "13")}
                    </div>
                    <div className={ui.className("report-13-305", "b")} data-native-key="report-13-305">
                      <b data-native-key="report-13-306">{ui.text("report-13-307", "Price basis history")}</b>
                      <small data-native-key="report-13-308">
                        {ui.text(
                          "report-13-309",
                          "Every price-basis record with the dates it applies from and until — kept on the 1st of each month and whenever an admin changes a price — and which record each month’s reports used.",
                        )}
                      </small>
                      <span
                        className={ui.className("report-13-310", "rv-open")}
                        data-native-key="report-13-310"
                      >
                        {ui.text("report-13-311", "Open report ›")}
                      </span>
                    </div>
                  </div>
                  <div
                    className={ui.className("report-13-312", "v7libi")}
                    data-q={
                      "retail business refills cylinder refills to the supplying retail business customers — kg and revenue per month, customer and cylinder size, priced from the month’s price basis."
                    }
                    data-native-key="report-13-312"
                    onClick={(event) => ui.activate("report-13-312", event)}
                  >
                    <div className={ui.className("report-13-313", "n")} data-native-key="report-13-313">
                      {ui.text("report-13-314", "14")}
                    </div>
                    <div className={ui.className("report-13-315", "b")} data-native-key="report-13-315">
                      <b data-native-key="report-13-316">
                        {ui.text("report-13-317", "Retail Business refills")}
                      </b>
                      <small data-native-key="report-13-318">
                        {ui.text(
                          "report-13-319",
                          "Cylinder refills to the supplying Retail Business customers — kg and revenue per month, customer and cylinder size, priced from the month’s price basis.",
                        )}
                      </small>
                      <span
                        className={ui.className("report-13-320", "rv-open")}
                        data-native-key="report-13-320"
                      >
                        {ui.text("report-13-321", "Open report ›")}
                      </span>
                    </div>
                  </div>
                  <div
                    className={ui.className("report-13-322", "v7libi")}
                    data-q={
                      "retail business leads every retail lead, one row per cylinder line: existing brand and vendor, what they pay today, our offer, deal value and priority."
                    }
                    data-native-key="report-13-322"
                    onClick={(event) => ui.activate("report-13-322", event)}
                  >
                    <div className={ui.className("report-13-323", "n")} data-native-key="report-13-323">
                      {ui.text("report-13-324", "15")}
                    </div>
                    <div className={ui.className("report-13-325", "b")} data-native-key="report-13-325">
                      <b data-native-key="report-13-326">
                        {ui.text("report-13-327", "Retail Business leads")}
                      </b>
                      <small data-native-key="report-13-328">
                        {ui.text(
                          "report-13-329",
                          "Every retail lead, one row per cylinder line: existing brand and vendor, what they pay today, our offer, deal value and priority.",
                        )}
                      </small>
                      <span
                        className={ui.className("report-13-330", "rv-open")}
                        data-native-key="report-13-330"
                      >
                        {ui.text("report-13-331", "Open report ›")}
                      </span>
                    </div>
                  </div>
                  <div
                    className={ui.className("report-13-332", "v7libi")}
                    data-q={
                      "saas / teaas pipeline every saas/teaas lead: equipment by industry, heat load, today’s fuel bill, the teaas bill at the quoted tariff, the customer saving and contract value."
                    }
                    data-native-key="report-13-332"
                    onClick={(event) => ui.activate("report-13-332", event)}
                  >
                    <div className={ui.className("report-13-333", "n")} data-native-key="report-13-333">
                      {ui.text("report-13-334", "16")}
                    </div>
                    <div className={ui.className("report-13-335", "b")} data-native-key="report-13-335">
                      <b data-native-key="report-13-336">
                        {ui.text("report-13-337", "SAAS / TEaaS pipeline")}
                      </b>
                      <small data-native-key="report-13-338">
                        {ui.text(
                          "report-13-339",
                          "Every SAAS/TEaaS lead: equipment by industry, heat load, today’s fuel bill, the TEaaS bill at the quoted tariff, the customer saving and contract value.",
                        )}
                      </small>
                      <span
                        className={ui.className("report-13-340", "rv-open")}
                        data-native-key="report-13-340"
                      >
                        {ui.text("report-13-341", "Open report ›")}
                      </span>
                    </div>
                  </div>
                  <div
                    className={ui.className("report-13-342", "v7libi")}
                    data-adm={"1"}
                    hidden={true}
                    data-q={
                      "retail margin (admin only) admin only — do not share with managers or members. margin per cylinder line after the discount we offer, and the margin that sets each retail score."
                    }
                    data-native-key="report-13-342"
                    onClick={(event) => ui.activate("report-13-342", event)}
                  >
                    <div className={ui.className("report-13-343", "n")} data-native-key="report-13-343">
                      {ui.text("report-13-344", "17")}
                    </div>
                    <div className={ui.className("report-13-345", "b")} data-native-key="report-13-345">
                      <b data-native-key="report-13-346">
                        {ui.text("report-13-347", "Retail margin (Admin only)")}
                      </b>
                      <small data-native-key="report-13-348">
                        {ui.text(
                          "report-13-349",
                          "ADMIN ONLY — do not share with Managers or Members. Margin per cylinder line after the discount we offer, and the margin that sets each retail score.",
                        )}
                      </small>
                      <span
                        className={ui.className("report-13-350", "rv-open")}
                        data-native-key="report-13-350"
                      >
                        {ui.text("report-13-351", "Open report ›")}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
              <div
                className={ui.className("report-13-352", "rc-filters")}
                data-rvd={""}
                style={{ display: "none" }}
                data-native-key="report-13-352"
                onClick={(event) => ui.activate("report-13-352", event)}
              >
                {ui.text("report-13-353", "\n    ")}
                <label data-native-key="report-13-354">
                  {ui.text("report-13-355", "Date range")}
                  <select
                    className={ui.className("report-13-356", "select")}
                    id={"rptRange"}
                    data-native-key="report-13-356"
                    value={ui.value("report-13-356", "6")}
                    onChange={(event) => ui.change("report-13-356", event.target.value, event)}
                  >
                    <option data-native-key="report-13-357">{ui.text("report-13-358", "Today")}</option>
                    <option data-native-key="report-13-359">{ui.text("report-13-360", "Yesterday")}</option>
                    <option data-native-key="report-13-361">{ui.text("report-13-362", "Last week")}</option>
                    <option data-native-key="report-13-363">
                      {ui.text("report-13-364", "Last 3 months")}
                    </option>
                    <option data-native-key="report-13-365">
                      {ui.text("report-13-366", "Last 6 months")}
                    </option>
                    <option data-native-key="report-13-367">
                      {ui.text("report-13-368", "Last 12 months")}
                    </option>
                    <option data-native-key="report-13-369">
                      {ui.text("report-13-370", "Custom dates…")}
                    </option>
                  </select>
                </label>
                <span
                  className={ui.className("report-13-371", "rc-custom")}
                  id={"rptCustom"}
                  hidden={true}
                  data-native-key="report-13-371"
                >
                  <label data-native-key="report-13-372">
                    {ui.text("report-13-373", "From")}
                    <input
                      type={"date"}
                      className={ui.className("report-13-374", "select")}
                      id={"rptFrom"}
                      min={"2026-06-01"}
                      max={"2026-12-03"}
                      data-native-key="report-13-374"
                      value={ui.value("report-13-374", "2026-11-01")}
                      onChange={(event) => ui.change("report-13-374", event.target.value, event)}
                    />
                  </label>
                  <label data-native-key="report-13-375">
                    {ui.text("report-13-376", "To")}
                    <input
                      type={"date"}
                      className={ui.className("report-13-377", "select")}
                      id={"rptTo"}
                      min={"2026-06-01"}
                      max={"2026-12-03"}
                      data-native-key="report-13-377"
                      value={ui.value("report-13-377", "2026-12-03")}
                      onChange={(event) => ui.change("report-13-377", event.target.value, event)}
                    />
                  </label>
                  <button
                    type={"button"}
                    className={ui.className("report-13-378", "btn")}
                    id={"rptApply"}
                    data-native-key="report-13-378"
                    onClick={(event) => ui.activate("report-13-378", event)}
                  >
                    {ui.text("report-13-379", "Apply")}
                  </button>
                </span>
                {ui.text("report-13-380", "\n    ")}
                <label data-native-key="report-13-381">
                  {ui.text("report-13-382", "State")}
                  <select
                    className={ui.className("report-13-383", "select")}
                    id={"rptState"}
                    data-native-key="report-13-383"
                    value={ui.value("report-13-383", "all")}
                    onChange={(event) => ui.change("report-13-383", event.target.value, event)}
                  >
                    <option data-native-key="report-13-384">{ui.text("report-13-385", "All states")}</option>
                    <option data-native-key="report-13-386">{ui.text("report-13-387", "Telangana")}</option>
                    <option data-native-key="report-13-388">
                      {ui.text("report-13-389", "Andhra Pradesh")}
                    </option>
                    <option data-native-key="report-13-390">{ui.text("report-13-391", "Karnataka")}</option>
                    <option data-native-key="report-13-392">{ui.text("report-13-393", "Odisha")}</option>
                    <option data-native-key="report-13-394">{ui.text("report-13-395", "Maharashtra")}</option>
                  </select>
                </label>
                {ui.text("report-13-396", "\n    ")}
                <label data-native-key="report-13-397">
                  {ui.text("report-13-398", "Sales engineer")}
                  <select
                    className={ui.className("report-13-399", "select")}
                    id={"rptOwner"}
                    style={{ minWidth: "210px" }}
                    data-native-key="report-13-399"
                    value={ui.value("report-13-399", "all")}
                    onChange={(event) => ui.change("report-13-399", event.target.value, event)}
                  >
                    <option data-native-key="report-13-400">
                      {ui.text("report-13-401", "All engineers")}
                    </option>
                    <option data-native-key="report-13-402">
                      {ui.text("report-13-403", "Akshay · Telangana")}
                    </option>
                    <option data-native-key="report-13-404">
                      {ui.text("report-13-405", "Amit Patil · Maharashtra")}
                    </option>
                    <option data-native-key="report-13-406">
                      {ui.text("report-13-407", "Anil · Telangana")}
                    </option>
                    <option data-native-key="report-13-408">
                      {ui.text("report-13-409", "Bijay Nayak · Odisha")}
                    </option>
                    <option data-native-key="report-13-410">
                      {ui.text("report-13-411", "Dhiraj · Telangana")}
                    </option>
                    <option data-native-key="report-13-412">
                      {ui.text("report-13-413", "Naveen Kumar S · Telangana")}
                    </option>
                    <option data-native-key="report-13-414">
                      {ui.text("report-13-415", "Priya · Telangana")}
                    </option>
                    <option data-native-key="report-13-416">
                      {ui.text("report-13-417", "Ravi Kumar · Telangana")}
                    </option>
                    <option data-native-key="report-13-418">
                      {ui.text("report-13-419", "Ravi Teja · Karnataka")}
                    </option>
                    <option data-native-key="report-13-420">
                      {ui.text("report-13-421", "Sneha Verma · Telangana")}
                    </option>
                  </select>
                </label>
                {ui.text("report-13-422", "\n    ")}
                <span
                  className={ui.className("report-13-423", "rc-scope")}
                  id={"rptScope"}
                  data-native-key="report-13-423"
                >
                  {ui.text("report-13-424", "All engineers · Jun 26 – Nov 26 (last 6 full months)")}
                </span>
                <span style={{ flex: "1" }} data-native-key="report-13-425"></span>
                {ui.text("report-13-426", "\n    ")}
                <button
                  type={"button"}
                  className={ui.className("report-13-427", "btn")}
                  data-export={"xlsx"}
                  data-native-key="report-13-427"
                  onClick={(event) => ui.activate("report-13-427", event)}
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
                    data-native-key="report-13-428"
                  >
                    <path d={"M12 3v12M6 11l6 6 6-6M4 21h16"} data-native-key="report-13-429"></path>
                  </svg>
                  {ui.text("report-13-430", " Download Excel")}
                </button>
                <button
                  type={"button"}
                  className={ui.className("report-13-431", "btn")}
                  data-export={"pdf"}
                  data-native-key="report-13-431"
                  onClick={(event) => ui.activate("report-13-431", event)}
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
                    data-native-key="report-13-432"
                  >
                    <path d={"M6 2h8l6 6v14H6z"} data-native-key="report-13-433"></path>
                    <path d={"M14 2v6h6M9 13h6M9 17h6"} data-native-key="report-13-434"></path>
                  </svg>
                  {ui.text("report-13-435", " Download PDF")}
                </button>
                <span className={ui.className("report-13-436", "mk")} data-native-key="report-13-436">
                  {ui.text("report-13-437", "1")}
                </span>
                {ui.text("report-13-438", "\n  ")}
              </div>
              {ui.text("report-13-439", "\n  ")}
              <div
                className={ui.className("report-13-440", "rc-toast")}
                id={"rptToast"}
                hidden={true}
                data-rvd={""}
                style={{ display: "none" }}
                data-native-key="report-13-440"
                onClick={(event) => ui.activate("report-13-440", event)}
              ></div>
              {ui.text("report-13-441", "\n  ")}
              <div
                className={ui.className("report-13-442", "rc-kpis")}
                id={"rkRow"}
                data-rvd={""}
                style={{ display: "none" }}
                data-native-key="report-13-442"
                onClick={(event) => ui.activate("report-13-442", event)}
              >
                <div className={ui.className("report-13-443", "rk")} data-native-key="report-13-443">
                  <div className={ui.className("report-13-444", "l")} data-native-key="report-13-444">
                    {ui.text("report-13-445", "Leads created")}
                  </div>
                  <div className={ui.className("report-13-446", "v")} data-native-key="report-13-446">
                    {ui.text("report-13-447", "53")}
                  </div>
                  <div className={ui.className("report-13-448", "s")} data-native-key="report-13-448">
                    <span className={ui.className("report-13-449", "dl")} data-native-key="report-13-449">
                      {ui.text("report-13-450", "no earlier period")}
                    </span>
                  </div>
                  <svg
                    viewBox={"0 0 84 28"}
                    width={"84"}
                    height={"28"}
                    className={ui.className("report-13-451", "kpi-sp")}
                    data-native-key="report-13-451"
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
                      data-native-key="report-13-452"
                    ></polyline>
                    <circle
                      cx={"82"}
                      cy={"10.454545454545453"}
                      r={"3.5"}
                      fill={"#1B5E3F"}
                      stroke={"#fff"}
                      strokeWidth={"2"}
                      data-native-key="report-13-453"
                    ></circle>
                  </svg>
                </div>
                <div className={ui.className("report-13-454", "rk")} data-native-key="report-13-454">
                  <div className={ui.className("report-13-455", "l")} data-native-key="report-13-455">
                    {ui.text("report-13-456", "Proposals sent")}
                  </div>
                  <div className={ui.className("report-13-457", "v")} data-native-key="report-13-457">
                    {ui.text("report-13-458", "26")}
                  </div>
                  <div className={ui.className("report-13-459", "s")} data-native-key="report-13-459">
                    <span className={ui.className("report-13-460", "dl")} data-native-key="report-13-460">
                      {ui.text("report-13-461", "no earlier period")}
                    </span>
                  </div>
                  <svg
                    viewBox={"0 0 84 28"}
                    width={"84"}
                    height={"28"}
                    className={ui.className("report-13-462", "kpi-sp")}
                    data-native-key="report-13-462"
                  >
                    <polyline
                      points={"2,25 18,22.5 34,15 50,10 66,7.5 82,5"}
                      fill={"none"}
                      stroke={"#9A958A"}
                      strokeWidth={"2"}
                      strokeLinecap={"round"}
                      strokeLinejoin={"round"}
                      data-native-key="report-13-463"
                    ></polyline>
                    <circle
                      cx={"82"}
                      cy={"5"}
                      r={"3.5"}
                      fill={"#1B5E3F"}
                      stroke={"#fff"}
                      strokeWidth={"2"}
                      data-native-key="report-13-464"
                    ></circle>
                  </svg>
                </div>
                <div className={ui.className("report-13-465", "rk")} data-native-key="report-13-465">
                  <div className={ui.className("report-13-466", "l")} data-native-key="report-13-466">
                    {ui.text("report-13-467", "Won")}
                  </div>
                  <div className={ui.className("report-13-468", "v")} data-native-key="report-13-468">
                    {ui.text("report-13-469", "11")}
                  </div>
                  <div className={ui.className("report-13-470", "s")} data-native-key="report-13-470">
                    <span className={ui.className("report-13-471", "dl")} data-native-key="report-13-471">
                      {ui.text("report-13-472", "no earlier period")}
                    </span>
                  </div>
                  <svg
                    viewBox={"0 0 84 28"}
                    width={"84"}
                    height={"28"}
                    className={ui.className("report-13-473", "kpi-sp")}
                    data-native-key="report-13-473"
                  >
                    <polyline
                      points={"2,25 18,20 34,15 50,5 66,5 82,25"}
                      fill={"none"}
                      stroke={"#9A958A"}
                      strokeWidth={"2"}
                      strokeLinecap={"round"}
                      strokeLinejoin={"round"}
                      data-native-key="report-13-474"
                    ></polyline>
                    <circle
                      cx={"82"}
                      cy={"25"}
                      r={"3.5"}
                      fill={"#1B5E3F"}
                      stroke={"#fff"}
                      strokeWidth={"2"}
                      data-native-key="report-13-475"
                    ></circle>
                  </svg>
                </div>
                <div className={ui.className("report-13-476", "rk")} data-native-key="report-13-476">
                  <div className={ui.className("report-13-477", "l")} data-native-key="report-13-477">
                    {ui.text("report-13-478", "Win rate")}
                  </div>
                  <div className={ui.className("report-13-479", "v")} data-native-key="report-13-479">
                    {ui.text("report-13-480", "42 %")}
                  </div>
                  <div className={ui.className("report-13-481", "s")} data-native-key="report-13-481">
                    <span className={ui.className("report-13-482", "dl")} data-native-key="report-13-482">
                      {ui.text("report-13-483", "of proposals sent in the range")}
                    </span>
                  </div>
                  <svg
                    viewBox={"0 0 84 28"}
                    width={"84"}
                    height={"28"}
                    className={ui.className("report-13-484", "kpi-sp")}
                    data-native-key="report-13-484"
                  >
                    <polyline
                      points={"2,25 18,5 34,5 50,8.333333333333329 66,22.142857142857142 82,25"}
                      fill={"none"}
                      stroke={"#9A958A"}
                      strokeWidth={"2"}
                      strokeLinecap={"round"}
                      strokeLinejoin={"round"}
                      data-native-key="report-13-485"
                    ></polyline>
                    <circle
                      cx={"82"}
                      cy={"25"}
                      r={"3.5"}
                      fill={"#1B5E3F"}
                      stroke={"#fff"}
                      strokeWidth={"2"}
                      data-native-key="report-13-486"
                    ></circle>
                  </svg>
                </div>
                <div className={ui.className("report-13-487", "rk")} data-native-key="report-13-487">
                  <div className={ui.className("report-13-488", "l")} data-native-key="report-13-488">
                    {ui.text("report-13-489", "Saving pipeline / yr")}
                  </div>
                  <div className={ui.className("report-13-490", "v")} data-native-key="report-13-490">
                    {ui.text("report-13-491", "₹63.0 Cr")}
                  </div>
                  <div className={ui.className("report-13-492", "s")} data-native-key="report-13-492">
                    <span className={ui.className("report-13-493", "dl")} data-native-key="report-13-493">
                      {ui.text("report-13-494", "no earlier period")}
                    </span>
                  </div>
                  <svg
                    viewBox={"0 0 84 28"}
                    width={"84"}
                    height={"28"}
                    className={ui.className("report-13-495", "kpi-sp")}
                    data-native-key="report-13-495"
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
                      data-native-key="report-13-496"
                    ></polyline>
                    <circle
                      cx={"82"}
                      cy={"5"}
                      r={"3.5"}
                      fill={"#1B5E3F"}
                      stroke={"#fff"}
                      strokeWidth={"2"}
                      data-native-key="report-13-497"
                    ></circle>
                  </svg>
                </div>
                <div className={ui.className("report-13-498", "rk")} data-native-key="report-13-498">
                  <div className={ui.className("report-13-499", "l")} data-native-key="report-13-499">
                    {ui.text("report-13-500", "Visits")}
                  </div>
                  <div className={ui.className("report-13-501", "v")} data-native-key="report-13-501">
                    {ui.text("report-13-502", "2,846")}
                  </div>
                  <div className={ui.className("report-13-503", "s")} data-native-key="report-13-503">
                    <span className={ui.className("report-13-504", "dl")} data-native-key="report-13-504">
                      {ui.text("report-13-505", "no earlier period")}
                    </span>
                  </div>
                  <svg
                    viewBox={"0 0 84 28"}
                    width={"84"}
                    height={"28"}
                    className={ui.className("report-13-506", "kpi-sp")}
                    data-native-key="report-13-506"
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
                      data-native-key="report-13-507"
                    ></polyline>
                    <circle
                      cx={"82"}
                      cy={"6.535353535353536"}
                      r={"3.5"}
                      fill={"#1B5E3F"}
                      stroke={"#fff"}
                      strokeWidth={"2"}
                      data-native-key="report-13-508"
                    ></circle>
                  </svg>
                </div>
                <div className={ui.className("report-13-509", "rk")} data-native-key="report-13-509">
                  <div className={ui.className("report-13-510", "l")} data-native-key="report-13-510">
                    {ui.text("report-13-511", "Days to proposal")}
                  </div>
                  <div className={ui.className("report-13-512", "v")} data-native-key="report-13-512">
                    {ui.text("report-13-513", "46.8 d")}
                  </div>
                  <div className={ui.className("report-13-514", "s")} data-native-key="report-13-514">
                    <span className={ui.className("report-13-515", "dl")} data-native-key="report-13-515">
                      {ui.text("report-13-516", "average, created → proposal sent")}
                    </span>
                  </div>
                  <svg
                    viewBox={"0 0 84 28"}
                    width={"84"}
                    height={"28"}
                    className={ui.className("report-13-517", "kpi-sp")}
                    data-native-key="report-13-517"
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
                      data-native-key="report-13-518"
                    ></polyline>
                    <circle
                      cx={"82"}
                      cy={"12.406355594284813"}
                      r={"3.5"}
                      fill={"#1B5E3F"}
                      stroke={"#fff"}
                      strokeWidth={"2"}
                      data-native-key="report-13-519"
                    ></circle>
                  </svg>
                </div>
              </div>
              {ui.text("report-13-520", "\n\n  ")}
              <div
                className={ui.className("report-13-521", "rc-sec v11box")}
                data-rvd={""}
                style={{ display: "none" }}
                data-native-key="report-13-521"
                onClick={(event) => ui.activate("report-13-521", event)}
              >
                <h3
                  className={ui.className("report-13-522", "v11h")}
                  aria-expanded={"true"}
                  tabIndex={"0"}
                  data-native-key="report-13-522"
                  onClick={(event) => ui.fold("report-13-522", event)}
                >
                  {ui.text("report-13-523", "Sales pipeline")}
                  <button
                    type={"button"}
                    className={ui.className("report-13-524", "v11chev")}
                    aria-label={"Fold or open this box"}
                    tabIndex={"-1"}
                    data-native-key="report-13-524"
                    onClick={(event) => ui.activate("report-13-524", event)}
                  ></button>
                </h3>
                <span data-native-key="report-13-525">
                  {ui.text("report-13-526", "From new lead to won — the Leads module")}
                </span>
              </div>
              {ui.text("report-13-527", "\n  ")}
              <div
                className={ui.className("report-13-528", "rc-grid")}
                data-rvd={""}
                style={{ display: "none" }}
                data-native-key="report-13-528"
                onClick={(event) => ui.activate("report-13-528", event)}
              >
                {ui.text("report-13-529", "\n    ")}
                <div
                  className={ui.className("report-13-530", "rc-card v11box")}
                  data-chart={"trend"}
                  style={{}}
                  data-native-key="report-13-530"
                  onClick={(event) => ui.activate("report-13-530", event)}
                >
                  {ui.text("report-13-531", "\n  ")}
                  <div
                    className={ui.className("report-13-532", "rc-h v11h")}
                    aria-expanded={"true"}
                    tabIndex={"0"}
                    data-native-key="report-13-532"
                    onClick={(event) => ui.fold("report-13-532", event)}
                  >
                    <div data-native-key="report-13-533">
                      <h4
                        data-native-key="report-13-534"
                        onClick={(event) => ui.fold("report-13-534", event)}
                      >
                        {ui.text("report-13-535", "Leads created and won, by month")}
                        <span className={ui.className("report-13-536", "mk")} data-native-key="report-13-536">
                          {ui.text("report-13-537", "2")}
                        </span>
                      </h4>
                      <div className={ui.className("report-13-538", "sub")} data-native-key="report-13-538">
                        {ui.text(
                          "report-13-539",
                          "Won leads are the accent; leads created is the context line",
                        )}
                      </div>
                    </div>
                    {ui.text("report-13-540", "\n    ")}
                    <div
                      className={ui.className("report-13-541", "rc-tools")}
                      data-native-key="report-13-541"
                    >
                      <button
                        type={"button"}
                        data-view={"chart"}
                        className={ui.className("report-13-542", "on")}
                        data-native-key="report-13-542"
                        onClick={(event) => ui.activate("report-13-542", event)}
                      >
                        {ui.text("report-13-543", "Chart")}
                      </button>
                      <button
                        type={"button"}
                        data-view={"table"}
                        data-native-key="report-13-544"
                        onClick={(event) => ui.activate("report-13-544", event)}
                      >
                        {ui.text("report-13-545", "Table")}
                      </button>
                      <button
                        type={"button"}
                        data-csv={""}
                        title={"Download this chart's data as CSV"}
                        data-native-key="report-13-546"
                        onClick={(event) => ui.activate("report-13-546", event)}
                      >
                        {ui.text("report-13-547", "CSV")}
                      </button>
                    </div>
                    <button
                      type={"button"}
                      className={ui.className("report-13-548", "v11chev")}
                      aria-label={"Fold or open this box"}
                      tabIndex={"-1"}
                      data-native-key="report-13-548"
                      onClick={(event) => ui.activate("report-13-548", event)}
                    ></button>
                  </div>
                  {ui.text("report-13-549", "\n  ")}
                  <div className={ui.className("report-13-550", "rc-plot")} data-native-key="report-13-550">
                    <div
                      className={ui.className("report-13-551", "rc-legend")}
                      data-native-key="report-13-551"
                    >
                      <span data-native-key="report-13-552">
                        <i
                          style={{ background: "#9A958A", height: "2px", width: "14px", borderRadius: "1px" }}
                          data-native-key="report-13-553"
                        ></i>
                        {ui.text("report-13-554", "Leads created")}
                      </span>
                      <span data-native-key="report-13-555">
                        <i
                          style={{ background: "#1B5E3F", height: "2px", width: "14px", borderRadius: "1px" }}
                          data-native-key="report-13-556"
                        ></i>
                        {ui.text("report-13-557", "Won")}
                      </span>
                    </div>
                    <svg
                      viewBox={"0 0 560 236"}
                      width={"100%"}
                      role={"img"}
                      style={{ display: "block", overflow: "visible", fontFamily: "var(--font-body)" }}
                      data-native-key="report-13-558"
                      onClick={(event) => ui.activate("report-13-558", event)}
                    >
                      <line
                        x1={"38"}
                        x2={"502"}
                        y1={"208"}
                        y2={"208"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-13-559"
                      ></line>
                      <text
                        x={"30"}
                        y={"212"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="report-13-560"
                      >
                        {ui.text("report-13-561", "0")}
                      </text>
                      <line
                        x1={"38"}
                        x2={"502"}
                        y1={"159.5"}
                        y2={"159.5"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-13-562"
                      ></line>
                      <text
                        x={"30"}
                        y={"163.5"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="report-13-563"
                      >
                        {ui.text("report-13-564", "5")}
                      </text>
                      <line
                        x1={"38"}
                        x2={"502"}
                        y1={"111"}
                        y2={"111"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-13-565"
                      ></line>
                      <text
                        x={"30"}
                        y={"115"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="report-13-566"
                      >
                        {ui.text("report-13-567", "10")}
                      </text>
                      <line
                        x1={"38"}
                        x2={"502"}
                        y1={"62.5"}
                        y2={"62.5"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-13-568"
                      ></line>
                      <text
                        x={"30"}
                        y={"66.5"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="report-13-569"
                      >
                        {ui.text("report-13-570", "15")}
                      </text>
                      <line
                        x1={"38"}
                        x2={"502"}
                        y1={"14"}
                        y2={"14"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-13-571"
                      ></line>
                      <text
                        x={"30"}
                        y={"18"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="report-13-572"
                      >
                        {ui.text("report-13-573", "20")}
                      </text>
                      <text
                        x={"38"}
                        y={"228"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-13-574"
                      >
                        {ui.text("report-13-575", "Jun 26")}
                      </text>
                      <text
                        x={"130.8"}
                        y={"228"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-13-576"
                      >
                        {ui.text("report-13-577", "Jul 26")}
                      </text>
                      <text
                        x={"223.6"}
                        y={"228"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-13-578"
                      >
                        {ui.text("report-13-579", "Aug 26")}
                      </text>
                      <text
                        x={"316.4"}
                        y={"228"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-13-580"
                      >
                        {ui.text("report-13-581", "Sep 26")}
                      </text>
                      <text
                        x={"409.2"}
                        y={"228"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-13-582"
                      >
                        {ui.text("report-13-583", "Oct 26")}
                      </text>
                      <text
                        x={"502"}
                        y={"228"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-13-584"
                      >
                        {ui.text("report-13-585", "Nov 26")}
                      </text>
                      <polyline
                        points={"38,169.2 130.8,111 223.6,111 316.4,111 409.2,101.3 502,130.39999999999998"}
                        fill={"none"}
                        stroke={"#9A958A"}
                        strokeWidth={"2"}
                        strokeLinejoin={"round"}
                        strokeLinecap={"round"}
                        data-native-key="report-13-586"
                      ></polyline>
                      <circle
                        cx={"502"}
                        cy={"130.39999999999998"}
                        r={"4"}
                        fill={"#9A958A"}
                        stroke={"#FFFFFF"}
                        strokeWidth={"2"}
                        data-native-key="report-13-587"
                      ></circle>
                      <text
                        x={"511"}
                        y={"134.39999999999998"}
                        fontSize={"11"}
                        fill={"#1F2421"}
                        textAnchor={"start"}
                        fontWeight={"600"}
                        data-native-key="report-13-588"
                      >
                        {ui.text("report-13-589", "8")}
                      </text>
                      <polyline
                        points={"38,208 130.8,198.3 223.6,188.6 316.4,169.2 409.2,169.2 502,208"}
                        fill={"none"}
                        stroke={"#1B5E3F"}
                        strokeWidth={"2"}
                        strokeLinejoin={"round"}
                        strokeLinecap={"round"}
                        data-native-key="report-13-590"
                      ></polyline>
                      <circle
                        cx={"502"}
                        cy={"208"}
                        r={"4"}
                        fill={"#1B5E3F"}
                        stroke={"#FFFFFF"}
                        strokeWidth={"2"}
                        data-native-key="report-13-591"
                      ></circle>
                      <text
                        x={"511"}
                        y={"212"}
                        fontSize={"11"}
                        fill={"#1F2421"}
                        textAnchor={"start"}
                        fontWeight={"600"}
                        data-native-key="report-13-592"
                      >
                        {ui.text("report-13-593", "0")}
                      </text>
                      <line
                        className={ui.className("report-13-594", "xh")}
                        x1={"0"}
                        x2={"0"}
                        y1={"14"}
                        y2={"208"}
                        stroke={"#8A847C"}
                        strokeWidth={"1"}
                        style={{ display: "none" }}
                        data-native-key="report-13-594"
                      ></line>
                      <g className={ui.className("report-13-595", "xd")} data-native-key="report-13-595"></g>
                      <rect
                        className={ui.className("report-13-596", "xhit")}
                        x={"38"}
                        y={"14"}
                        width={"464"}
                        height={"194"}
                        fill={"transparent"}
                        data-native-key="report-13-596"
                      ></rect>
                    </svg>
                  </div>
                  <div
                    className={ui.className("report-13-597", "rc-table")}
                    hidden={true}
                    data-native-key="report-13-597"
                  >
                    <table data-native-key="report-13-598">
                      <thead data-native-key="report-13-599">
                        <tr
                          data-native-key="report-13-600"
                          onClick={(event) => ui.activate("report-13-600", event)}
                        >
                          <th
                            className={ui.className("report-13-601", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Month"}
                            aria-sort={"none"}
                            data-native-key="report-13-601"
                            onClick={(event) => ui.activate("report-13-601", event)}
                          >
                            {ui.text("report-13-602", "Month")}
                          </th>
                          <th
                            className={ui.className("report-13-603", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Leads created"}
                            aria-sort={"none"}
                            data-native-key="report-13-603"
                            onClick={(event) => ui.activate("report-13-603", event)}
                          >
                            {ui.text("report-13-604", "Leads created")}
                          </th>
                          <th
                            className={ui.className("report-13-605", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Won"}
                            aria-sort={"none"}
                            data-native-key="report-13-605"
                            onClick={(event) => ui.activate("report-13-605", event)}
                          >
                            {ui.text("report-13-606", "Won")}
                          </th>
                        </tr>
                      </thead>
                      <tbody data-native-key="report-13-607">
                        {ui.rows(
                          "report-13-607",
                          <>
                            {ui.visible("report-13-608") && (
                              <tr
                                data-native-key="report-13-608"
                                onClick={(event) => ui.activate("report-13-608", event)}
                              >
                                <td data-native-key="report-13-609">{ui.text("report-13-610", "Jun 26")}</td>
                                <td data-native-key="report-13-611">{ui.text("report-13-612", "4")}</td>
                                <td data-native-key="report-13-613">{ui.text("report-13-614", "0")}</td>
                              </tr>
                            )}
                            {ui.visible("report-13-615") && (
                              <tr
                                data-native-key="report-13-615"
                                onClick={(event) => ui.activate("report-13-615", event)}
                              >
                                <td data-native-key="report-13-616">{ui.text("report-13-617", "Jul 26")}</td>
                                <td data-native-key="report-13-618">{ui.text("report-13-619", "10")}</td>
                                <td data-native-key="report-13-620">{ui.text("report-13-621", "1")}</td>
                              </tr>
                            )}
                            {ui.visible("report-13-622") && (
                              <tr
                                data-native-key="report-13-622"
                                onClick={(event) => ui.activate("report-13-622", event)}
                              >
                                <td data-native-key="report-13-623">{ui.text("report-13-624", "Aug 26")}</td>
                                <td data-native-key="report-13-625">{ui.text("report-13-626", "10")}</td>
                                <td data-native-key="report-13-627">{ui.text("report-13-628", "2")}</td>
                              </tr>
                            )}
                            {ui.visible("report-13-629") && (
                              <tr
                                data-native-key="report-13-629"
                                onClick={(event) => ui.activate("report-13-629", event)}
                              >
                                <td data-native-key="report-13-630">{ui.text("report-13-631", "Sep 26")}</td>
                                <td data-native-key="report-13-632">{ui.text("report-13-633", "10")}</td>
                                <td data-native-key="report-13-634">{ui.text("report-13-635", "4")}</td>
                              </tr>
                            )}
                            {ui.visible("report-13-636") && (
                              <tr
                                data-native-key="report-13-636"
                                onClick={(event) => ui.activate("report-13-636", event)}
                              >
                                <td data-native-key="report-13-637">{ui.text("report-13-638", "Oct 26")}</td>
                                <td data-native-key="report-13-639">{ui.text("report-13-640", "11")}</td>
                                <td data-native-key="report-13-641">{ui.text("report-13-642", "4")}</td>
                              </tr>
                            )}
                            {ui.visible("report-13-643") && (
                              <tr
                                data-native-key="report-13-643"
                                onClick={(event) => ui.activate("report-13-643", event)}
                              >
                                <td data-native-key="report-13-644">{ui.text("report-13-645", "Nov 26")}</td>
                                <td data-native-key="report-13-646">{ui.text("report-13-647", "8")}</td>
                                <td data-native-key="report-13-648">{ui.text("report-13-649", "0")}</td>
                              </tr>
                            )}
                          </>,
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
                {ui.text("report-13-650", "\n    ")}
                <div
                  className={ui.className("report-13-651", "rc-card v11box")}
                  data-chart={"funnel"}
                  style={{}}
                  data-native-key="report-13-651"
                  onClick={(event) => ui.activate("report-13-651", event)}
                >
                  {ui.text("report-13-652", "\n  ")}
                  <div
                    className={ui.className("report-13-653", "rc-h v11h")}
                    aria-expanded={"true"}
                    tabIndex={"0"}
                    data-native-key="report-13-653"
                    onClick={(event) => ui.fold("report-13-653", event)}
                  >
                    <div data-native-key="report-13-654">
                      <h4
                        data-native-key="report-13-655"
                        onClick={(event) => ui.fold("report-13-655", event)}
                      >
                        {ui.text("report-13-656", "Pipeline funnel")}
                        <span className={ui.className("report-13-657", "mk")} data-native-key="report-13-657">
                          {ui.text("report-13-658", "3")}
                        </span>
                      </h4>
                      <div className={ui.className("report-13-659", "sub")} data-native-key="report-13-659">
                        {ui.text(
                          "report-13-660",
                          "Leads that reached each stage, and the drop from the stage before",
                        )}
                      </div>
                    </div>
                    {ui.text("report-13-661", "\n    ")}
                    <div
                      className={ui.className("report-13-662", "rc-tools")}
                      data-native-key="report-13-662"
                    >
                      <button
                        type={"button"}
                        data-view={"chart"}
                        className={ui.className("report-13-663", "on")}
                        data-native-key="report-13-663"
                        onClick={(event) => ui.activate("report-13-663", event)}
                      >
                        {ui.text("report-13-664", "Chart")}
                      </button>
                      <button
                        type={"button"}
                        data-view={"table"}
                        data-native-key="report-13-665"
                        onClick={(event) => ui.activate("report-13-665", event)}
                      >
                        {ui.text("report-13-666", "Table")}
                      </button>
                      <button
                        type={"button"}
                        data-csv={""}
                        title={"Download this chart's data as CSV"}
                        data-native-key="report-13-667"
                        onClick={(event) => ui.activate("report-13-667", event)}
                      >
                        {ui.text("report-13-668", "CSV")}
                      </button>
                    </div>
                    <button
                      type={"button"}
                      className={ui.className("report-13-669", "v11chev")}
                      aria-label={"Fold or open this box"}
                      tabIndex={"-1"}
                      data-native-key="report-13-669"
                      onClick={(event) => ui.activate("report-13-669", event)}
                    ></button>
                  </div>
                  {ui.text("report-13-670", "\n  ")}
                  <div className={ui.className("report-13-671", "rc-plot")} data-native-key="report-13-671">
                    <svg
                      viewBox={"0 0 560 186"}
                      width={"100%"}
                      role={"img"}
                      style={{ display: "block", overflow: "visible", fontFamily: "var(--font-body)" }}
                      data-native-key="report-13-672"
                      onClick={(event) => ui.activate("report-13-672", event)}
                    >
                      <g
                        className={ui.className("report-13-673", "mk")}
                        tabIndex={"0"}
                        data-tv={"53"}
                        data-tn={"all leads created in the range"}
                        data-tt={"New"}
                        data-tc={"#86b59c"}
                        data-native-key="report-13-673"
                        onClick={(event) => ui.activate("report-13-673", event)}
                      >
                        <rect
                          x={"0"}
                          y={"3"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-13-674"
                        ></rect>
                        <text
                          x={"0"}
                          y={"20"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-13-675"
                        >
                          {ui.text("report-13-676", "New")}
                        </text>
                        <path
                          d={"M158 6h129.56a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-129.56z"}
                          fill={"#86b59c"}
                          data-native-key="report-13-677"
                        ></path>
                        <text
                          x={"299.56"}
                          y={"20"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-13-678"
                        >
                          {ui.text("report-13-679", "53")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-13-680", "mk")}
                        tabIndex={"0"}
                        data-tv={"47"}
                        data-tn={"89 % of previous stage · 89 % of new leads"}
                        data-tt={"Contacted"}
                        data-tc={"#68a083"}
                        data-native-key="report-13-680"
                        onClick={(event) => ui.activate("report-13-680", event)}
                      >
                        <rect
                          x={"0"}
                          y={"33"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-13-681"
                        ></rect>
                        <text
                          x={"0"}
                          y={"50"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-13-682"
                        >
                          {ui.text("report-13-683", "Contacted")}
                        </text>
                        <path
                          d={"M158 36h114.44a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-114.44z"}
                          fill={"#68a083"}
                          data-native-key="report-13-684"
                        ></path>
                        <text
                          x={"284.44"}
                          y={"50"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-13-685"
                        >
                          {ui.text("report-13-686", "47")}
                        </text>
                        <text
                          x={"304.44"}
                          y={"50"}
                          fontSize={"10.5"}
                          fill={"#8A847C"}
                          textAnchor={"start"}
                          data-native-key="report-13-687"
                        >
                          {ui.text("report-13-688", "· 89 % of previous")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-13-689", "mk")}
                        tabIndex={"0"}
                        data-tv={"39"}
                        data-tn={"83 % of previous stage · 74 % of new leads"}
                        data-tt={"Qualified"}
                        data-tc={"#4a8a69"}
                        data-native-key="report-13-689"
                        onClick={(event) => ui.activate("report-13-689", event)}
                      >
                        <rect
                          x={"0"}
                          y={"63"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-13-690"
                        ></rect>
                        <text
                          x={"0"}
                          y={"80"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-13-691"
                        >
                          {ui.text("report-13-692", "Qualified")}
                        </text>
                        <path
                          d={"M158 66h94.28a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-94.28z"}
                          fill={"#4a8a69"}
                          data-native-key="report-13-693"
                        ></path>
                        <text
                          x={"264.28"}
                          y={"80"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-13-694"
                        >
                          {ui.text("report-13-695", "39")}
                        </text>
                        <text
                          x={"284.28"}
                          y={"80"}
                          fontSize={"10.5"}
                          fill={"#8A847C"}
                          textAnchor={"start"}
                          data-native-key="report-13-696"
                        >
                          {ui.text("report-13-697", "· 83 % of previous")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-13-698", "mk")}
                        tabIndex={"0"}
                        data-tv={"34"}
                        data-tn={"87 % of previous stage · 64 % of new leads"}
                        data-tt={"Site survey"}
                        data-tc={"#2f7051"}
                        data-native-key="report-13-698"
                        onClick={(event) => ui.activate("report-13-698", event)}
                      >
                        <rect
                          x={"0"}
                          y={"93"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-13-699"
                        ></rect>
                        <text
                          x={"0"}
                          y={"110"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-13-700"
                        >
                          {ui.text("report-13-701", "Site survey")}
                        </text>
                        <path
                          d={"M158 96h81.68a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-81.68z"}
                          fill={"#2f7051"}
                          data-native-key="report-13-702"
                        ></path>
                        <text
                          x={"251.68"}
                          y={"110"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-13-703"
                        >
                          {ui.text("report-13-704", "34")}
                        </text>
                        <text
                          x={"271.68"}
                          y={"110"}
                          fontSize={"10.5"}
                          fill={"#8A847C"}
                          textAnchor={"start"}
                          data-native-key="report-13-705"
                        >
                          {ui.text("report-13-706", "· 87 % of previous")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-13-707", "mk")}
                        tabIndex={"0"}
                        data-tv={"28"}
                        data-tn={"82 % of previous stage · 53 % of new leads"}
                        data-tt={"Proposal & negotiation"}
                        data-tc={"#1b5e3f"}
                        data-native-key="report-13-707"
                        onClick={(event) => ui.activate("report-13-707", event)}
                      >
                        <rect
                          x={"0"}
                          y={"123"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-13-708"
                        ></rect>
                        <text
                          x={"0"}
                          y={"140"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-13-709"
                        >
                          {ui.text("report-13-710", "Proposal & negotiation")}
                        </text>
                        <path
                          d={"M158 126h66.56a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-66.56z"}
                          fill={"#1b5e3f"}
                          data-native-key="report-13-711"
                        ></path>
                        <text
                          x={"236.56"}
                          y={"140"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-13-712"
                        >
                          {ui.text("report-13-713", "28")}
                        </text>
                        <text
                          x={"256.56"}
                          y={"140"}
                          fontSize={"10.5"}
                          fill={"#8A847C"}
                          textAnchor={"start"}
                          data-native-key="report-13-714"
                        >
                          {ui.text("report-13-715", "· 82 % of previous")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-13-716", "mk")}
                        tabIndex={"0"}
                        data-tv={"11"}
                        data-tn={"39 % of previous stage · 21 % of new leads"}
                        data-tt={"Won"}
                        data-tc={"#0f3d27"}
                        data-native-key="report-13-716"
                        onClick={(event) => ui.activate("report-13-716", event)}
                      >
                        <rect
                          x={"0"}
                          y={"153"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-13-717"
                        ></rect>
                        <text
                          x={"0"}
                          y={"170"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-13-718"
                        >
                          {ui.text("report-13-719", "Won")}
                        </text>
                        <path
                          d={"M158 156h23.72a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-23.72z"}
                          fill={"#0f3d27"}
                          data-native-key="report-13-720"
                        ></path>
                        <text
                          x={"193.72"}
                          y={"170"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-13-721"
                        >
                          {ui.text("report-13-722", "11")}
                        </text>
                        <text
                          x={"213.72"}
                          y={"170"}
                          fontSize={"10.5"}
                          fill={"#8A847C"}
                          textAnchor={"start"}
                          data-native-key="report-13-723"
                        >
                          {ui.text("report-13-724", "· 39 % of previous")}
                        </text>
                      </g>
                    </svg>
                  </div>
                  <div
                    className={ui.className("report-13-725", "rc-table")}
                    hidden={true}
                    data-native-key="report-13-725"
                  >
                    <table data-native-key="report-13-726">
                      <thead data-native-key="report-13-727">
                        <tr
                          data-native-key="report-13-728"
                          onClick={(event) => ui.activate("report-13-728", event)}
                        >
                          <th
                            className={ui.className("report-13-729", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Stage reached"}
                            aria-sort={"none"}
                            data-native-key="report-13-729"
                            onClick={(event) => ui.activate("report-13-729", event)}
                          >
                            {ui.text("report-13-730", "Stage reached")}
                          </th>
                          <th
                            className={ui.className("report-13-731", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Leads"}
                            aria-sort={"none"}
                            data-native-key="report-13-731"
                            onClick={(event) => ui.activate("report-13-731", event)}
                          >
                            {ui.text("report-13-732", "Leads")}
                          </th>
                        </tr>
                      </thead>
                      <tbody data-native-key="report-13-733">
                        {ui.rows(
                          "report-13-733",
                          <>
                            {ui.visible("report-13-734") && (
                              <tr
                                data-native-key="report-13-734"
                                onClick={(event) => ui.activate("report-13-734", event)}
                              >
                                <td data-native-key="report-13-735">{ui.text("report-13-736", "New")}</td>
                                <td data-native-key="report-13-737">{ui.text("report-13-738", "53")}</td>
                              </tr>
                            )}
                            {ui.visible("report-13-739") && (
                              <tr
                                data-native-key="report-13-739"
                                onClick={(event) => ui.activate("report-13-739", event)}
                              >
                                <td data-native-key="report-13-740">
                                  {ui.text("report-13-741", "Contacted")}
                                </td>
                                <td data-native-key="report-13-742">{ui.text("report-13-743", "47")}</td>
                              </tr>
                            )}
                            {ui.visible("report-13-744") && (
                              <tr
                                data-native-key="report-13-744"
                                onClick={(event) => ui.activate("report-13-744", event)}
                              >
                                <td data-native-key="report-13-745">
                                  {ui.text("report-13-746", "Qualified")}
                                </td>
                                <td data-native-key="report-13-747">{ui.text("report-13-748", "39")}</td>
                              </tr>
                            )}
                            {ui.visible("report-13-749") && (
                              <tr
                                data-native-key="report-13-749"
                                onClick={(event) => ui.activate("report-13-749", event)}
                              >
                                <td data-native-key="report-13-750">
                                  {ui.text("report-13-751", "Site survey")}
                                </td>
                                <td data-native-key="report-13-752">{ui.text("report-13-753", "34")}</td>
                              </tr>
                            )}
                            {ui.visible("report-13-754") && (
                              <tr
                                data-native-key="report-13-754"
                                onClick={(event) => ui.activate("report-13-754", event)}
                              >
                                <td data-native-key="report-13-755">
                                  {ui.text("report-13-756", "Proposal & negotiation")}
                                </td>
                                <td data-native-key="report-13-757">{ui.text("report-13-758", "28")}</td>
                              </tr>
                            )}
                            {ui.visible("report-13-759") && (
                              <tr
                                data-native-key="report-13-759"
                                onClick={(event) => ui.activate("report-13-759", event)}
                              >
                                <td data-native-key="report-13-760">{ui.text("report-13-761", "Won")}</td>
                                <td data-native-key="report-13-762">{ui.text("report-13-763", "11")}</td>
                              </tr>
                            )}
                          </>,
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
                {ui.text("report-13-764", "\n  ")}
              </div>
              {ui.text("report-13-765", "\n\n  ")}
              <div
                className={ui.className("report-13-766", "rc-sec v11box")}
                data-rvd={""}
                style={{ display: "none" }}
                data-native-key="report-13-766"
                onClick={(event) => ui.activate("report-13-766", event)}
              >
                <h3
                  className={ui.className("report-13-767", "v11h")}
                  aria-expanded={"true"}
                  tabIndex={"0"}
                  data-native-key="report-13-767"
                  onClick={(event) => ui.fold("report-13-767", event)}
                >
                  {ui.text("report-13-768", "Where the leads come from")}
                  <button
                    type={"button"}
                    className={ui.className("report-13-769", "v11chev")}
                    aria-label={"Fold or open this box"}
                    tabIndex={"-1"}
                    data-native-key="report-13-769"
                    onClick={(event) => ui.activate("report-13-769", event)}
                  ></button>
                </h3>
                <span data-native-key="report-13-770">
                  {ui.text("report-13-771", "Fuel, plant type and source")}
                </span>
              </div>
              {ui.text("report-13-772", "\n  ")}
              <div
                className={ui.className("report-13-773", "rc-grid")}
                data-rvd={""}
                style={{ display: "none" }}
                data-native-key="report-13-773"
                onClick={(event) => ui.activate("report-13-773", event)}
              >
                {ui.text("report-13-774", "\n    ")}
                <div
                  className={ui.className("report-13-775", "rc-card v11box")}
                  data-chart={"fuel"}
                  style={{}}
                  data-native-key="report-13-775"
                  onClick={(event) => ui.activate("report-13-775", event)}
                >
                  {ui.text("report-13-776", "\n  ")}
                  <div
                    className={ui.className("report-13-777", "rc-h v11h")}
                    aria-expanded={"true"}
                    tabIndex={"0"}
                    data-native-key="report-13-777"
                    onClick={(event) => ui.fold("report-13-777", event)}
                  >
                    <div data-native-key="report-13-778">
                      <h4
                        data-native-key="report-13-779"
                        onClick={(event) => ui.fold("report-13-779", event)}
                      >
                        {ui.text("report-13-780", "Leads by current fuel")}
                        <span className={ui.className("report-13-781", "mk")} data-native-key="report-13-781">
                          {ui.text("report-13-782", "4")}
                        </span>
                      </h4>
                      <div className={ui.className("report-13-783", "sub")} data-native-key="report-13-783">
                        {ui.text("report-13-784", "Tells sales which fuel switch is most common")}
                      </div>
                    </div>
                    {ui.text("report-13-785", "\n    ")}
                    <div
                      className={ui.className("report-13-786", "rc-tools")}
                      data-native-key="report-13-786"
                    >
                      <button
                        type={"button"}
                        data-view={"chart"}
                        className={ui.className("report-13-787", "on")}
                        data-native-key="report-13-787"
                        onClick={(event) => ui.activate("report-13-787", event)}
                      >
                        {ui.text("report-13-788", "Chart")}
                      </button>
                      <button
                        type={"button"}
                        data-view={"table"}
                        data-native-key="report-13-789"
                        onClick={(event) => ui.activate("report-13-789", event)}
                      >
                        {ui.text("report-13-790", "Table")}
                      </button>
                      <button
                        type={"button"}
                        data-csv={""}
                        title={"Download this chart's data as CSV"}
                        data-native-key="report-13-791"
                        onClick={(event) => ui.activate("report-13-791", event)}
                      >
                        {ui.text("report-13-792", "CSV")}
                      </button>
                    </div>
                    <button
                      type={"button"}
                      className={ui.className("report-13-793", "v11chev")}
                      aria-label={"Fold or open this box"}
                      tabIndex={"-1"}
                      data-native-key="report-13-793"
                      onClick={(event) => ui.activate("report-13-793", event)}
                    ></button>
                  </div>
                  {ui.text("report-13-794", "\n  ")}
                  <div className={ui.className("report-13-795", "rc-plot")} data-native-key="report-13-795">
                    <svg
                      viewBox={"0 0 560 216"}
                      width={"100%"}
                      role={"img"}
                      style={{ display: "block", overflow: "visible", fontFamily: "var(--font-body)" }}
                      data-native-key="report-13-796"
                      onClick={(event) => ui.activate("report-13-796", event)}
                    >
                      <g
                        className={ui.className("report-13-797", "mk")}
                        tabIndex={"0"}
                        data-tv={"11"}
                        data-tn={"leads created in the range"}
                        data-tt={"Already on LPG"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-13-797"
                        onClick={(event) => ui.activate("report-13-797", event)}
                      >
                        <rect
                          x={"0"}
                          y={"3"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-13-798"
                        ></rect>
                        <text
                          x={"0"}
                          y={"20"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-13-799"
                        >
                          {ui.text("report-13-800", "Already on LPG")}
                        </text>
                        <path
                          d={"M130 6h186.3a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-186.3z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-13-801"
                        ></path>
                        <text
                          x={"328.3"}
                          y={"20"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-13-802"
                        >
                          {ui.text("report-13-803", "11")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-13-804", "mk")}
                        tabIndex={"0"}
                        data-tv={"10"}
                        data-tn={"leads created in the range"}
                        data-tt={"LDO"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-13-804"
                        onClick={(event) => ui.activate("report-13-804", event)}
                      >
                        <rect
                          x={"0"}
                          y={"33"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-13-805"
                        ></rect>
                        <text
                          x={"0"}
                          y={"50"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-13-806"
                        >
                          {ui.text("report-13-807", "LDO")}
                        </text>
                        <path
                          d={"M130 36h169a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-169z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-13-808"
                        ></path>
                        <text
                          x={"311"}
                          y={"50"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-13-809"
                        >
                          {ui.text("report-13-810", "10")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-13-811", "mk")}
                        tabIndex={"0"}
                        data-tv={"10"}
                        data-tn={"leads created in the range"}
                        data-tt={"Furnace oil"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-13-811"
                        onClick={(event) => ui.activate("report-13-811", event)}
                      >
                        <rect
                          x={"0"}
                          y={"63"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-13-812"
                        ></rect>
                        <text
                          x={"0"}
                          y={"80"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-13-813"
                        >
                          {ui.text("report-13-814", "Furnace oil")}
                        </text>
                        <path
                          d={"M130 66h169a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-169z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-13-815"
                        ></path>
                        <text
                          x={"311"}
                          y={"80"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-13-816"
                        >
                          {ui.text("report-13-817", "10")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-13-818", "mk")}
                        tabIndex={"0"}
                        data-tv={"10"}
                        data-tn={"leads created in the range"}
                        data-tt={"LPG cylinders"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-13-818"
                        onClick={(event) => ui.activate("report-13-818", event)}
                      >
                        <rect
                          x={"0"}
                          y={"93"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-13-819"
                        ></rect>
                        <text
                          x={"0"}
                          y={"110"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-13-820"
                        >
                          {ui.text("report-13-821", "LPG cylinders")}
                        </text>
                        <path
                          d={"M130 96h169a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-169z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-13-822"
                        ></path>
                        <text
                          x={"311"}
                          y={"110"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-13-823"
                        >
                          {ui.text("report-13-824", "10")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-13-825", "mk")}
                        tabIndex={"0"}
                        data-tv={"6"}
                        data-tn={"leads created in the range"}
                        data-tt={"HSD / diesel"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-13-825"
                        onClick={(event) => ui.activate("report-13-825", event)}
                      >
                        <rect
                          x={"0"}
                          y={"123"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-13-826"
                        ></rect>
                        <text
                          x={"0"}
                          y={"140"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-13-827"
                        >
                          {ui.text("report-13-828", "HSD / diesel")}
                        </text>
                        <path
                          d={"M130 126h99.8a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-99.8z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-13-829"
                        ></path>
                        <text
                          x={"241.8"}
                          y={"140"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-13-830"
                        >
                          {ui.text("report-13-831", "6")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-13-832", "mk")}
                        tabIndex={"0"}
                        data-tv={"3"}
                        data-tn={"leads created in the range"}
                        data-tt={"Coal"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-13-832"
                        onClick={(event) => ui.activate("report-13-832", event)}
                      >
                        <rect
                          x={"0"}
                          y={"153"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-13-833"
                        ></rect>
                        <text
                          x={"0"}
                          y={"170"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-13-834"
                        >
                          {ui.text("report-13-835", "Coal")}
                        </text>
                        <path
                          d={"M130 156h47.9a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-47.9z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-13-836"
                        ></path>
                        <text
                          x={"189.9"}
                          y={"170"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-13-837"
                        >
                          {ui.text("report-13-838", "3")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-13-839", "mk")}
                        tabIndex={"0"}
                        data-tv={"3"}
                        data-tn={"leads created in the range"}
                        data-tt={"To confirm"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-13-839"
                        onClick={(event) => ui.activate("report-13-839", event)}
                      >
                        <rect
                          x={"0"}
                          y={"183"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-13-840"
                        ></rect>
                        <text
                          x={"0"}
                          y={"200"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-13-841"
                        >
                          {ui.text("report-13-842", "To confirm")}
                        </text>
                        <path
                          d={"M130 186h47.9a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-47.9z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-13-843"
                        ></path>
                        <text
                          x={"189.9"}
                          y={"200"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-13-844"
                        >
                          {ui.text("report-13-845", "3")}
                        </text>
                      </g>
                    </svg>
                  </div>
                  <div
                    className={ui.className("report-13-846", "rc-table")}
                    hidden={true}
                    data-native-key="report-13-846"
                  >
                    <table data-native-key="report-13-847">
                      <thead data-native-key="report-13-848">
                        <tr
                          data-native-key="report-13-849"
                          onClick={(event) => ui.activate("report-13-849", event)}
                        >
                          <th
                            className={ui.className("report-13-850", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Current fuel"}
                            aria-sort={"none"}
                            data-native-key="report-13-850"
                            onClick={(event) => ui.activate("report-13-850", event)}
                          >
                            {ui.text("report-13-851", "Current fuel")}
                          </th>
                          <th
                            className={ui.className("report-13-852", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Leads"}
                            aria-sort={"none"}
                            data-native-key="report-13-852"
                            onClick={(event) => ui.activate("report-13-852", event)}
                          >
                            {ui.text("report-13-853", "Leads")}
                          </th>
                        </tr>
                      </thead>
                      <tbody data-native-key="report-13-854">
                        {ui.rows(
                          "report-13-854",
                          <>
                            {ui.visible("report-13-855") && (
                              <tr
                                data-native-key="report-13-855"
                                onClick={(event) => ui.activate("report-13-855", event)}
                              >
                                <td data-native-key="report-13-856">
                                  {ui.text("report-13-857", "Already on LPG")}
                                </td>
                                <td data-native-key="report-13-858">{ui.text("report-13-859", "11")}</td>
                              </tr>
                            )}
                            {ui.visible("report-13-860") && (
                              <tr
                                data-native-key="report-13-860"
                                onClick={(event) => ui.activate("report-13-860", event)}
                              >
                                <td data-native-key="report-13-861">{ui.text("report-13-862", "LDO")}</td>
                                <td data-native-key="report-13-863">{ui.text("report-13-864", "10")}</td>
                              </tr>
                            )}
                            {ui.visible("report-13-865") && (
                              <tr
                                data-native-key="report-13-865"
                                onClick={(event) => ui.activate("report-13-865", event)}
                              >
                                <td data-native-key="report-13-866">
                                  {ui.text("report-13-867", "Furnace oil")}
                                </td>
                                <td data-native-key="report-13-868">{ui.text("report-13-869", "10")}</td>
                              </tr>
                            )}
                            {ui.visible("report-13-870") && (
                              <tr
                                data-native-key="report-13-870"
                                onClick={(event) => ui.activate("report-13-870", event)}
                              >
                                <td data-native-key="report-13-871">
                                  {ui.text("report-13-872", "LPG cylinders")}
                                </td>
                                <td data-native-key="report-13-873">{ui.text("report-13-874", "10")}</td>
                              </tr>
                            )}
                            {ui.visible("report-13-875") && (
                              <tr
                                data-native-key="report-13-875"
                                onClick={(event) => ui.activate("report-13-875", event)}
                              >
                                <td data-native-key="report-13-876">
                                  {ui.text("report-13-877", "HSD / diesel")}
                                </td>
                                <td data-native-key="report-13-878">{ui.text("report-13-879", "6")}</td>
                              </tr>
                            )}
                            {ui.visible("report-13-880") && (
                              <tr
                                data-native-key="report-13-880"
                                onClick={(event) => ui.activate("report-13-880", event)}
                              >
                                <td data-native-key="report-13-881">{ui.text("report-13-882", "Coal")}</td>
                                <td data-native-key="report-13-883">{ui.text("report-13-884", "3")}</td>
                              </tr>
                            )}
                            {ui.visible("report-13-885") && (
                              <tr
                                data-native-key="report-13-885"
                                onClick={(event) => ui.activate("report-13-885", event)}
                              >
                                <td data-native-key="report-13-886">
                                  {ui.text("report-13-887", "To confirm")}
                                </td>
                                <td data-native-key="report-13-888">{ui.text("report-13-889", "3")}</td>
                              </tr>
                            )}
                          </>,
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
                {ui.text("report-13-890", "\n    ")}
                <div
                  className={ui.className("report-13-891", "rc-card v11box")}
                  data-chart={"plant"}
                  style={{}}
                  data-native-key="report-13-891"
                  onClick={(event) => ui.activate("report-13-891", event)}
                >
                  {ui.text("report-13-892", "\n  ")}
                  <div
                    className={ui.className("report-13-893", "rc-h v11h")}
                    aria-expanded={"true"}
                    tabIndex={"0"}
                    data-native-key="report-13-893"
                    onClick={(event) => ui.fold("report-13-893", event)}
                  >
                    <div data-native-key="report-13-894">
                      <h4
                        data-native-key="report-13-895"
                        onClick={(event) => ui.fold("report-13-895", event)}
                      >
                        {ui.text("report-13-896", "Leads by plant type")}
                        <span className={ui.className("report-13-897", "mk")} data-native-key="report-13-897">
                          {ui.text("report-13-898", "4")}
                        </span>
                      </h4>
                      <div className={ui.className("report-13-899", "sub")} data-native-key="report-13-899">
                        {ui.text("report-13-900", "From the plant-type master")}
                      </div>
                    </div>
                    {ui.text("report-13-901", "\n    ")}
                    <div
                      className={ui.className("report-13-902", "rc-tools")}
                      data-native-key="report-13-902"
                    >
                      <button
                        type={"button"}
                        data-view={"chart"}
                        className={ui.className("report-13-903", "on")}
                        data-native-key="report-13-903"
                        onClick={(event) => ui.activate("report-13-903", event)}
                      >
                        {ui.text("report-13-904", "Chart")}
                      </button>
                      <button
                        type={"button"}
                        data-view={"table"}
                        data-native-key="report-13-905"
                        onClick={(event) => ui.activate("report-13-905", event)}
                      >
                        {ui.text("report-13-906", "Table")}
                      </button>
                      <button
                        type={"button"}
                        data-csv={""}
                        title={"Download this chart's data as CSV"}
                        data-native-key="report-13-907"
                        onClick={(event) => ui.activate("report-13-907", event)}
                      >
                        {ui.text("report-13-908", "CSV")}
                      </button>
                    </div>
                    <button
                      type={"button"}
                      className={ui.className("report-13-909", "v11chev")}
                      aria-label={"Fold or open this box"}
                      tabIndex={"-1"}
                      data-native-key="report-13-909"
                      onClick={(event) => ui.activate("report-13-909", event)}
                    ></button>
                  </div>
                  {ui.text("report-13-910", "\n  ")}
                  <div className={ui.className("report-13-911", "rc-plot")} data-native-key="report-13-911">
                    <svg
                      viewBox={"0 0 560 276"}
                      width={"100%"}
                      role={"img"}
                      style={{ display: "block", overflow: "visible", fontFamily: "var(--font-body)" }}
                      data-native-key="report-13-912"
                      onClick={(event) => ui.activate("report-13-912", event)}
                    >
                      <g
                        className={ui.className("report-13-913", "mk")}
                        tabIndex={"0"}
                        data-tv={"18"}
                        data-tn={"leads created in the range"}
                        data-tt={"Hotels, hospitals & laundries"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-13-913"
                        onClick={(event) => ui.activate("report-13-913", event)}
                      >
                        <rect
                          x={"0"}
                          y={"3"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-13-914"
                        ></rect>
                        <text
                          x={"0"}
                          y={"20"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-13-915"
                        >
                          {ui.text("report-13-916", "Hotels, hospitals & laundr…")}
                        </text>
                        <path
                          d={"M168 6h273.2a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-273.2z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-13-917"
                        ></path>
                        <text
                          x={"453.2"}
                          y={"20"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-13-918"
                        >
                          {ui.text("report-13-919", "18")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-13-920", "mk")}
                        tabIndex={"0"}
                        data-tv={"5"}
                        data-tn={"leads created in the range"}
                        data-tt={"Asphalt / hot mix plants"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-13-920"
                        onClick={(event) => ui.activate("report-13-920", event)}
                      >
                        <rect
                          x={"0"}
                          y={"33"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-13-921"
                        ></rect>
                        <text
                          x={"0"}
                          y={"50"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-13-922"
                        >
                          {ui.text("report-13-923", "Asphalt / hot mix plants")}
                        </text>
                        <path
                          d={"M168 36h73a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-73z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-13-924"
                        ></path>
                        <text
                          x={"253"}
                          y={"50"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-13-925"
                        >
                          {ui.text("report-13-926", "5")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-13-927", "mk")}
                        tabIndex={"0"}
                        data-tv={"4"}
                        data-tn={"leads created in the range"}
                        data-tt={"Agro processing (rice, spices, tea, seeds)"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-13-927"
                        onClick={(event) => ui.activate("report-13-927", event)}
                      >
                        <rect
                          x={"0"}
                          y={"63"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-13-928"
                        ></rect>
                        <text
                          x={"0"}
                          y={"80"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-13-929"
                        >
                          {ui.text("report-13-930", "Agro processing (rice, spi…")}
                        </text>
                        <path
                          d={"M168 66h57.6a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-57.6z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-13-931"
                        ></path>
                        <text
                          x={"237.6"}
                          y={"80"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-13-932"
                        >
                          {ui.text("report-13-933", "4")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-13-934", "mk")}
                        tabIndex={"0"}
                        data-tv={"3"}
                        data-tn={"leads created in the range"}
                        data-tt={"Chemicals, dyes & paints"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-13-934"
                        onClick={(event) => ui.activate("report-13-934", event)}
                      >
                        <rect
                          x={"0"}
                          y={"93"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-13-935"
                        ></rect>
                        <text
                          x={"0"}
                          y={"110"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-13-936"
                        >
                          {ui.text("report-13-937", "Chemicals, dyes & paints")}
                        </text>
                        <path
                          d={
                            "M168 96h42.199999999999996a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-42.199999999999996z"
                          }
                          fill={"#1B5E3F"}
                          data-native-key="report-13-938"
                        ></path>
                        <text
                          x={"222.2"}
                          y={"110"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-13-939"
                        >
                          {ui.text("report-13-940", "3")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-13-941", "mk")}
                        tabIndex={"0"}
                        data-tv={"3"}
                        data-tn={"leads created in the range"}
                        data-tt={"Pharma & bulk drugs"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-13-941"
                        onClick={(event) => ui.activate("report-13-941", event)}
                      >
                        <rect
                          x={"0"}
                          y={"123"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-13-942"
                        ></rect>
                        <text
                          x={"0"}
                          y={"140"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-13-943"
                        >
                          {ui.text("report-13-944", "Pharma & bulk drugs")}
                        </text>
                        <path
                          d={
                            "M168 126h42.199999999999996a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-42.199999999999996z"
                          }
                          fill={"#1B5E3F"}
                          data-native-key="report-13-945"
                        ></path>
                        <text
                          x={"222.2"}
                          y={"140"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-13-946"
                        >
                          {ui.text("report-13-947", "3")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-13-948", "mk")}
                        tabIndex={"0"}
                        data-tv={"3"}
                        data-tn={"leads created in the range"}
                        data-tt={"Food processing"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-13-948"
                        onClick={(event) => ui.activate("report-13-948", event)}
                      >
                        <rect
                          x={"0"}
                          y={"153"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-13-949"
                        ></rect>
                        <text
                          x={"0"}
                          y={"170"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-13-950"
                        >
                          {ui.text("report-13-951", "Food processing")}
                        </text>
                        <path
                          d={
                            "M168 156h42.199999999999996a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-42.199999999999996z"
                          }
                          fill={"#1B5E3F"}
                          data-native-key="report-13-952"
                        ></path>
                        <text
                          x={"222.2"}
                          y={"170"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-13-953"
                        >
                          {ui.text("report-13-954", "3")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-13-955", "mk")}
                        tabIndex={"0"}
                        data-tv={"2"}
                        data-tn={"leads created in the range"}
                        data-tt={"Aluminium & non-ferrous"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-13-955"
                        onClick={(event) => ui.activate("report-13-955", event)}
                      >
                        <rect
                          x={"0"}
                          y={"183"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-13-956"
                        ></rect>
                        <text
                          x={"0"}
                          y={"200"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-13-957"
                        >
                          {ui.text("report-13-958", "Aluminium & non-ferrous")}
                        </text>
                        <path
                          d={"M168 186h26.8a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-26.8z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-13-959"
                        ></path>
                        <text
                          x={"206.8"}
                          y={"200"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-13-960"
                        >
                          {ui.text("report-13-961", "2")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-13-962", "mk")}
                        tabIndex={"0"}
                        data-tv={"2"}
                        data-tn={"leads created in the range"}
                        data-tt={"Forging & heat treatment"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-13-962"
                        onClick={(event) => ui.activate("report-13-962", event)}
                      >
                        <rect
                          x={"0"}
                          y={"213"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-13-963"
                        ></rect>
                        <text
                          x={"0"}
                          y={"230"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-13-964"
                        >
                          {ui.text("report-13-965", "Forging & heat treatment")}
                        </text>
                        <path
                          d={"M168 216h26.8a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-26.8z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-13-966"
                        ></path>
                        <text
                          x={"206.8"}
                          y={"230"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-13-967"
                        >
                          {ui.text("report-13-968", "2")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-13-969", "mk")}
                        tabIndex={"0"}
                        data-tv={"13"}
                        data-tn={"leads created in the range"}
                        data-tt={"Other plant types"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-13-969"
                        onClick={(event) => ui.activate("report-13-969", event)}
                      >
                        <rect
                          x={"0"}
                          y={"243"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-13-970"
                        ></rect>
                        <text
                          x={"0"}
                          y={"260"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-13-971"
                        >
                          {ui.text("report-13-972", "Other plant types")}
                        </text>
                        <path
                          d={
                            "M168 246h196.20000000000002a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-196.20000000000002z"
                          }
                          fill={"#1B5E3F"}
                          data-native-key="report-13-973"
                        ></path>
                        <text
                          x={"376.20000000000005"}
                          y={"260"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-13-974"
                        >
                          {ui.text("report-13-975", "13")}
                        </text>
                      </g>
                    </svg>
                  </div>
                  <div
                    className={ui.className("report-13-976", "rc-table")}
                    hidden={true}
                    data-native-key="report-13-976"
                  >
                    <table data-native-key="report-13-977">
                      <thead data-native-key="report-13-978">
                        <tr
                          data-native-key="report-13-979"
                          onClick={(event) => ui.activate("report-13-979", event)}
                        >
                          <th
                            className={ui.className("report-13-980", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Plant type"}
                            aria-sort={"none"}
                            data-native-key="report-13-980"
                            onClick={(event) => ui.activate("report-13-980", event)}
                          >
                            {ui.text("report-13-981", "Plant type")}
                          </th>
                          <th
                            className={ui.className("report-13-982", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Leads"}
                            aria-sort={"none"}
                            data-native-key="report-13-982"
                            onClick={(event) => ui.activate("report-13-982", event)}
                          >
                            {ui.text("report-13-983", "Leads")}
                          </th>
                        </tr>
                      </thead>
                      <tbody data-native-key="report-13-984">
                        {ui.rows(
                          "report-13-984",
                          <>
                            {ui.visible("report-13-985") && (
                              <tr
                                data-native-key="report-13-985"
                                onClick={(event) => ui.activate("report-13-985", event)}
                              >
                                <td data-native-key="report-13-986">
                                  {ui.text("report-13-987", "Hotels, hospitals & laundries")}
                                </td>
                                <td data-native-key="report-13-988">{ui.text("report-13-989", "18")}</td>
                              </tr>
                            )}
                            {ui.visible("report-13-990") && (
                              <tr
                                data-native-key="report-13-990"
                                onClick={(event) => ui.activate("report-13-990", event)}
                              >
                                <td data-native-key="report-13-991">
                                  {ui.text("report-13-992", "Asphalt / hot mix plants")}
                                </td>
                                <td data-native-key="report-13-993">{ui.text("report-13-994", "5")}</td>
                              </tr>
                            )}
                            {ui.visible("report-13-995") && (
                              <tr
                                data-native-key="report-13-995"
                                onClick={(event) => ui.activate("report-13-995", event)}
                              >
                                <td data-native-key="report-13-996">
                                  {ui.text("report-13-997", "Agro processing (rice, spices, tea, seeds)")}
                                </td>
                                <td data-native-key="report-13-998">{ui.text("report-13-999", "4")}</td>
                              </tr>
                            )}
                            {ui.visible("report-13-1000") && (
                              <tr
                                data-native-key="report-13-1000"
                                onClick={(event) => ui.activate("report-13-1000", event)}
                              >
                                <td data-native-key="report-13-1001">
                                  {ui.text("report-13-1002", "Chemicals, dyes & paints")}
                                </td>
                                <td data-native-key="report-13-1003">{ui.text("report-13-1004", "3")}</td>
                              </tr>
                            )}
                            {ui.visible("report-13-1005") && (
                              <tr
                                data-native-key="report-13-1005"
                                onClick={(event) => ui.activate("report-13-1005", event)}
                              >
                                <td data-native-key="report-13-1006">
                                  {ui.text("report-13-1007", "Pharma & bulk drugs")}
                                </td>
                                <td data-native-key="report-13-1008">{ui.text("report-13-1009", "3")}</td>
                              </tr>
                            )}
                            {ui.visible("report-13-1010") && (
                              <tr
                                data-native-key="report-13-1010"
                                onClick={(event) => ui.activate("report-13-1010", event)}
                              >
                                <td data-native-key="report-13-1011">
                                  {ui.text("report-13-1012", "Food processing")}
                                </td>
                                <td data-native-key="report-13-1013">{ui.text("report-13-1014", "3")}</td>
                              </tr>
                            )}
                            {ui.visible("report-13-1015") && (
                              <tr
                                data-native-key="report-13-1015"
                                onClick={(event) => ui.activate("report-13-1015", event)}
                              >
                                <td data-native-key="report-13-1016">
                                  {ui.text("report-13-1017", "Aluminium & non-ferrous")}
                                </td>
                                <td data-native-key="report-13-1018">{ui.text("report-13-1019", "2")}</td>
                              </tr>
                            )}
                            {ui.visible("report-13-1020") && (
                              <tr
                                data-native-key="report-13-1020"
                                onClick={(event) => ui.activate("report-13-1020", event)}
                              >
                                <td data-native-key="report-13-1021">
                                  {ui.text("report-13-1022", "Forging & heat treatment")}
                                </td>
                                <td data-native-key="report-13-1023">{ui.text("report-13-1024", "2")}</td>
                              </tr>
                            )}
                            {ui.visible("report-13-1025") && (
                              <tr
                                data-native-key="report-13-1025"
                                onClick={(event) => ui.activate("report-13-1025", event)}
                              >
                                <td data-native-key="report-13-1026">
                                  {ui.text("report-13-1027", "Other plant types")}
                                </td>
                                <td data-native-key="report-13-1028">{ui.text("report-13-1029", "13")}</td>
                              </tr>
                            )}
                          </>,
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
                {ui.text("report-13-1030", "\n  ")}
              </div>
              {ui.text("report-13-1031", "\n  ")}
              <div
                className={ui.className("report-13-1032", "rc-grid one")}
                data-rvd={""}
                style={{ display: "none" }}
                data-native-key="report-13-1032"
                onClick={(event) => ui.activate("report-13-1032", event)}
              >
                {ui.text("report-13-1033", "\n    ")}
                <div
                  className={ui.className("report-13-1034", "rc-card v11box")}
                  data-chart={"source"}
                  style={{}}
                  data-native-key="report-13-1034"
                  onClick={(event) => ui.activate("report-13-1034", event)}
                >
                  {ui.text("report-13-1035", "\n  ")}
                  <div
                    className={ui.className("report-13-1036", "rc-h v11h")}
                    aria-expanded={"true"}
                    tabIndex={"0"}
                    data-native-key="report-13-1036"
                    onClick={(event) => ui.fold("report-13-1036", event)}
                  >
                    <div data-native-key="report-13-1037">
                      <h4
                        data-native-key="report-13-1038"
                        onClick={(event) => ui.fold("report-13-1038", event)}
                      >
                        {ui.text("report-13-1039", "Leads by source")}
                        <span
                          className={ui.className("report-13-1040", "mk")}
                          data-native-key="report-13-1040"
                        >
                          {ui.text("report-13-1041", "4")}
                        </span>
                      </h4>
                      <div className={ui.className("report-13-1042", "sub")} data-native-key="report-13-1042">
                        {ui.text("report-13-1043", "Share of all leads created in the range")}
                      </div>
                    </div>
                    {ui.text("report-13-1044", "\n    ")}
                    <div
                      className={ui.className("report-13-1045", "rc-tools")}
                      data-native-key="report-13-1045"
                    >
                      <button
                        type={"button"}
                        data-view={"chart"}
                        className={ui.className("report-13-1046", "on")}
                        data-native-key="report-13-1046"
                        onClick={(event) => ui.activate("report-13-1046", event)}
                      >
                        {ui.text("report-13-1047", "Chart")}
                      </button>
                      <button
                        type={"button"}
                        data-view={"table"}
                        data-native-key="report-13-1048"
                        onClick={(event) => ui.activate("report-13-1048", event)}
                      >
                        {ui.text("report-13-1049", "Table")}
                      </button>
                      <button
                        type={"button"}
                        data-csv={""}
                        title={"Download this chart's data as CSV"}
                        data-native-key="report-13-1050"
                        onClick={(event) => ui.activate("report-13-1050", event)}
                      >
                        {ui.text("report-13-1051", "CSV")}
                      </button>
                    </div>
                    <button
                      type={"button"}
                      className={ui.className("report-13-1052", "v11chev")}
                      aria-label={"Fold or open this box"}
                      tabIndex={"-1"}
                      data-native-key="report-13-1052"
                      onClick={(event) => ui.activate("report-13-1052", event)}
                    ></button>
                  </div>
                  {ui.text("report-13-1053", "\n  ")}
                  <div className={ui.className("report-13-1054", "rc-plot")} data-native-key="report-13-1054">
                    <div
                      className={ui.className("report-13-1055", "rc-legend")}
                      data-native-key="report-13-1055"
                    >
                      <span data-native-key="report-13-1056">
                        <i style={{ background: "#2a78d6" }} data-native-key="report-13-1057"></i>
                        {ui.text("report-13-1058", "Tender / award list · 12")}
                      </span>
                      <span data-native-key="report-13-1059">
                        <i style={{ background: "#eb6834" }} data-native-key="report-13-1060"></i>
                        {ui.text("report-13-1061", "Referral · 19")}
                      </span>
                      <span data-native-key="report-13-1062">
                        <i style={{ background: "#1baf7a" }} data-native-key="report-13-1063"></i>
                        {ui.text("report-13-1064", "Cold outreach · 13")}
                      </span>
                      <span data-native-key="report-13-1065">
                        <i style={{ background: "#eda100" }} data-native-key="report-13-1066"></i>
                        {ui.text("report-13-1067", "Website / inbound · 6")}
                      </span>
                      <span data-native-key="report-13-1068">
                        <i style={{ background: "#8a847c" }} data-native-key="report-13-1069"></i>
                        {ui.text("report-13-1070", "Other · 3")}
                      </span>
                    </div>
                    <svg
                      viewBox={"0 0 1000 62"}
                      width={"100%"}
                      role={"img"}
                      style={{ display: "block", overflow: "visible", fontFamily: "var(--font-body)" }}
                      data-native-key="report-13-1071"
                      onClick={(event) => ui.activate("report-13-1071", event)}
                    >
                      <g
                        className={ui.className("report-13-1072", "mk")}
                        tabIndex={"0"}
                        data-tv={"12 leads · 23 %"}
                        data-tn={"of leads created"}
                        data-tt={"Tender / award list"}
                        data-tc={"#2a78d6"}
                        data-native-key="report-13-1072"
                        onClick={(event) => ui.activate("report-13-1072", event)}
                      >
                        <rect
                          x={"0"}
                          y={"10"}
                          width={"224.41509433962264"}
                          height={"30"}
                          rx={"3"}
                          fill={"#2a78d6"}
                          data-native-key="report-13-1073"
                        ></rect>
                        <text
                          x={"112.20754716981132"}
                          y={"30"}
                          fontSize={"11"}
                          fill={"#fff"}
                          textAnchor={"middle"}
                          fontWeight={"700"}
                          data-native-key="report-13-1074"
                        >
                          {ui.text("report-13-1075", "23 %")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-13-1076", "mk")}
                        tabIndex={"0"}
                        data-tv={"19 leads · 36 %"}
                        data-tn={"of leads created"}
                        data-tt={"Referral"}
                        data-tc={"#eb6834"}
                        data-native-key="report-13-1076"
                        onClick={(event) => ui.activate("report-13-1076", event)}
                      >
                        <rect
                          x={"226.41509433962264"}
                          y={"10"}
                          width={"356.49056603773585"}
                          height={"30"}
                          rx={"3"}
                          fill={"#eb6834"}
                          data-native-key="report-13-1077"
                        ></rect>
                        <text
                          x={"404.66037735849056"}
                          y={"30"}
                          fontSize={"11"}
                          fill={"#fff"}
                          textAnchor={"middle"}
                          fontWeight={"700"}
                          data-native-key="report-13-1078"
                        >
                          {ui.text("report-13-1079", "36 %")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-13-1080", "mk")}
                        tabIndex={"0"}
                        data-tv={"13 leads · 25 %"}
                        data-tn={"of leads created"}
                        data-tt={"Cold outreach"}
                        data-tc={"#1baf7a"}
                        data-native-key="report-13-1080"
                        onClick={(event) => ui.activate("report-13-1080", event)}
                      >
                        <rect
                          x={"584.9056603773585"}
                          y={"10"}
                          width={"243.28301886792454"}
                          height={"30"}
                          rx={"3"}
                          fill={"#1baf7a"}
                          data-native-key="report-13-1081"
                        ></rect>
                        <text
                          x={"706.5471698113207"}
                          y={"30"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"700"}
                          data-native-key="report-13-1082"
                        >
                          {ui.text("report-13-1083", "25 %")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-13-1084", "mk")}
                        tabIndex={"0"}
                        data-tv={"6 leads · 11 %"}
                        data-tn={"of leads created"}
                        data-tt={"Website / inbound"}
                        data-tc={"#eda100"}
                        data-native-key="report-13-1084"
                        onClick={(event) => ui.activate("report-13-1084", event)}
                      >
                        <rect
                          x={"830.188679245283"}
                          y={"10"}
                          width={"111.20754716981132"}
                          height={"30"}
                          rx={"3"}
                          fill={"#eda100"}
                          data-native-key="report-13-1085"
                        ></rect>
                        <text
                          x={"885.7924528301886"}
                          y={"30"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"700"}
                          data-native-key="report-13-1086"
                        >
                          {ui.text("report-13-1087", "11 %")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-13-1088", "mk")}
                        tabIndex={"0"}
                        data-tv={"3 leads · 6 %"}
                        data-tn={"of leads created"}
                        data-tt={"Other"}
                        data-tc={"#8a847c"}
                        data-native-key="report-13-1088"
                        onClick={(event) => ui.activate("report-13-1088", event)}
                      >
                        <rect
                          x={"943.3962264150942"}
                          y={"10"}
                          width={"56.60377358490566"}
                          height={"30"}
                          rx={"3"}
                          fill={"#8a847c"}
                          data-native-key="report-13-1089"
                        ></rect>
                        <text
                          x={"971.6981132075471"}
                          y={"30"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"700"}
                          data-native-key="report-13-1090"
                        >
                          {ui.text("report-13-1091", "6 %")}
                        </text>
                      </g>
                      <text
                        x={"0"}
                        y={"56"}
                        fontSize={"10"}
                        fill={"#8A847C"}
                        textAnchor={"start"}
                        data-native-key="report-13-1092"
                      >
                        {ui.text("report-13-1093", "0 %")}
                      </text>
                      <text
                        x={"1000"}
                        y={"56"}
                        fontSize={"10"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="report-13-1094"
                      >
                        {ui.text("report-13-1095", "100 %")}
                      </text>
                    </svg>
                  </div>
                  <div
                    className={ui.className("report-13-1096", "rc-table")}
                    hidden={true}
                    data-native-key="report-13-1096"
                  >
                    <table data-native-key="report-13-1097">
                      <thead data-native-key="report-13-1098">
                        <tr
                          data-native-key="report-13-1099"
                          onClick={(event) => ui.activate("report-13-1099", event)}
                        >
                          <th
                            className={ui.className("report-13-1100", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Lead source"}
                            aria-sort={"none"}
                            data-native-key="report-13-1100"
                            onClick={(event) => ui.activate("report-13-1100", event)}
                          >
                            {ui.text("report-13-1101", "Lead source")}
                          </th>
                          <th
                            className={ui.className("report-13-1102", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Leads"}
                            aria-sort={"none"}
                            data-native-key="report-13-1102"
                            onClick={(event) => ui.activate("report-13-1102", event)}
                          >
                            {ui.text("report-13-1103", "Leads")}
                          </th>
                          <th
                            className={ui.className("report-13-1104", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Share"}
                            aria-sort={"none"}
                            data-native-key="report-13-1104"
                            onClick={(event) => ui.activate("report-13-1104", event)}
                          >
                            {ui.text("report-13-1105", "Share")}
                          </th>
                        </tr>
                      </thead>
                      <tbody data-native-key="report-13-1106">
                        {ui.rows(
                          "report-13-1106",
                          <>
                            {ui.visible("report-13-1107") && (
                              <tr
                                data-native-key="report-13-1107"
                                onClick={(event) => ui.activate("report-13-1107", event)}
                              >
                                <td data-native-key="report-13-1108">
                                  {ui.text("report-13-1109", "Tender / award list")}
                                </td>
                                <td data-native-key="report-13-1110">{ui.text("report-13-1111", "12")}</td>
                                <td data-native-key="report-13-1112">{ui.text("report-13-1113", "23 %")}</td>
                              </tr>
                            )}
                            {ui.visible("report-13-1114") && (
                              <tr
                                data-native-key="report-13-1114"
                                onClick={(event) => ui.activate("report-13-1114", event)}
                              >
                                <td data-native-key="report-13-1115">
                                  {ui.text("report-13-1116", "Referral")}
                                </td>
                                <td data-native-key="report-13-1117">{ui.text("report-13-1118", "19")}</td>
                                <td data-native-key="report-13-1119">{ui.text("report-13-1120", "36 %")}</td>
                              </tr>
                            )}
                            {ui.visible("report-13-1121") && (
                              <tr
                                data-native-key="report-13-1121"
                                onClick={(event) => ui.activate("report-13-1121", event)}
                              >
                                <td data-native-key="report-13-1122">
                                  {ui.text("report-13-1123", "Cold outreach")}
                                </td>
                                <td data-native-key="report-13-1124">{ui.text("report-13-1125", "13")}</td>
                                <td data-native-key="report-13-1126">{ui.text("report-13-1127", "25 %")}</td>
                              </tr>
                            )}
                            {ui.visible("report-13-1128") && (
                              <tr
                                data-native-key="report-13-1128"
                                onClick={(event) => ui.activate("report-13-1128", event)}
                              >
                                <td data-native-key="report-13-1129">
                                  {ui.text("report-13-1130", "Website / inbound")}
                                </td>
                                <td data-native-key="report-13-1131">{ui.text("report-13-1132", "6")}</td>
                                <td data-native-key="report-13-1133">{ui.text("report-13-1134", "11 %")}</td>
                              </tr>
                            )}
                            {ui.visible("report-13-1135") && (
                              <tr
                                data-native-key="report-13-1135"
                                onClick={(event) => ui.activate("report-13-1135", event)}
                              >
                                <td data-native-key="report-13-1136">{ui.text("report-13-1137", "Other")}</td>
                                <td data-native-key="report-13-1138">{ui.text("report-13-1139", "3")}</td>
                                <td data-native-key="report-13-1140">{ui.text("report-13-1141", "6 %")}</td>
                              </tr>
                            )}
                          </>,
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
                {ui.text("report-13-1142", "\n  ")}
              </div>
              {ui.text("report-13-1143", "\n\n  ")}
              <div
                className={ui.className("report-13-1144", "rc-sec v11box")}
                data-rvd={""}
                style={{ display: "none" }}
                data-native-key="report-13-1144"
                onClick={(event) => ui.activate("report-13-1144", event)}
              >
                <h3
                  className={ui.className("report-13-1145", "v11h")}
                  aria-expanded={"true"}
                  tabIndex={"0"}
                  data-native-key="report-13-1145"
                  onClick={(event) => ui.fold("report-13-1145", event)}
                >
                  {ui.text("report-13-1146", "Savings & impact")}
                  <button
                    type={"button"}
                    className={ui.className("report-13-1147", "v11chev")}
                    aria-label={"Fold or open this box"}
                    tabIndex={"-1"}
                    data-native-key="report-13-1147"
                    onClick={(event) => ui.activate("report-13-1147", event)}
                  ></button>
                </h3>
                <span data-native-key="report-13-1148">
                  {ui.text("report-13-1149", "What the pipeline is worth to the customer")}
                </span>
              </div>
              {ui.text("report-13-1150", "\n  ")}
              <div
                className={ui.className("report-13-1151", "rc-grid")}
                data-rvd={""}
                style={{ display: "none" }}
                data-native-key="report-13-1151"
                onClick={(event) => ui.activate("report-13-1151", event)}
              >
                {ui.text("report-13-1152", "\n    ")}
                <div
                  className={ui.className("report-13-1153", "rc-card v11box")}
                  data-chart={"saveStage"}
                  style={{}}
                  data-native-key="report-13-1153"
                  onClick={(event) => ui.activate("report-13-1153", event)}
                >
                  {ui.text("report-13-1154", "\n  ")}
                  <div
                    className={ui.className("report-13-1155", "rc-h v11h")}
                    aria-expanded={"true"}
                    tabIndex={"0"}
                    data-native-key="report-13-1155"
                    onClick={(event) => ui.fold("report-13-1155", event)}
                  >
                    <div data-native-key="report-13-1156">
                      <h4
                        data-native-key="report-13-1157"
                        onClick={(event) => ui.fold("report-13-1157", event)}
                      >
                        {ui.text("report-13-1158", "Customer saving by stage")}
                        <span
                          className={ui.className("report-13-1159", "mk")}
                          data-native-key="report-13-1159"
                        >
                          {ui.text("report-13-1160", "5")}
                        </span>
                      </h4>
                      <div className={ui.className("report-13-1161", "sub")} data-native-key="report-13-1161">
                        {ui.text(
                          "report-13-1162",
                          "Estimated saving on today's fuel bill, ₹ Cr per year — from the same estimate engine as the lead page",
                        )}
                      </div>
                    </div>
                    {ui.text("report-13-1163", "\n    ")}
                    <div
                      className={ui.className("report-13-1164", "rc-tools")}
                      data-native-key="report-13-1164"
                    >
                      <button
                        type={"button"}
                        data-view={"chart"}
                        className={ui.className("report-13-1165", "on")}
                        data-native-key="report-13-1165"
                        onClick={(event) => ui.activate("report-13-1165", event)}
                      >
                        {ui.text("report-13-1166", "Chart")}
                      </button>
                      <button
                        type={"button"}
                        data-view={"table"}
                        data-native-key="report-13-1167"
                        onClick={(event) => ui.activate("report-13-1167", event)}
                      >
                        {ui.text("report-13-1168", "Table")}
                      </button>
                      <button
                        type={"button"}
                        data-csv={""}
                        title={"Download this chart's data as CSV"}
                        data-native-key="report-13-1169"
                        onClick={(event) => ui.activate("report-13-1169", event)}
                      >
                        {ui.text("report-13-1170", "CSV")}
                      </button>
                    </div>
                    <button
                      type={"button"}
                      className={ui.className("report-13-1171", "v11chev")}
                      aria-label={"Fold or open this box"}
                      tabIndex={"-1"}
                      data-native-key="report-13-1171"
                      onClick={(event) => ui.activate("report-13-1171", event)}
                    ></button>
                  </div>
                  {ui.text("report-13-1172", "\n  ")}
                  <div className={ui.className("report-13-1173", "rc-plot")} data-native-key="report-13-1173">
                    <svg
                      viewBox={"0 0 560 224"}
                      width={"100%"}
                      role={"img"}
                      style={{ display: "block", overflow: "visible", fontFamily: "var(--font-body)" }}
                      data-native-key="report-13-1174"
                      onClick={(event) => ui.activate("report-13-1174", event)}
                    >
                      <line
                        x1={"40"}
                        x2={"550"}
                        y1={"198"}
                        y2={"198"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-13-1175"
                      ></line>
                      <text
                        x={"32"}
                        y={"202"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="report-13-1176"
                      >
                        {ui.text("report-13-1177", "0")}
                      </text>
                      <line
                        x1={"40"}
                        x2={"550"}
                        y1={"154"}
                        y2={"154"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-13-1178"
                      ></line>
                      <text
                        x={"32"}
                        y={"158"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="report-13-1179"
                      >
                        {ui.text("report-13-1180", "12.5")}
                      </text>
                      <line
                        x1={"40"}
                        x2={"550"}
                        y1={"110"}
                        y2={"110"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-13-1181"
                      ></line>
                      <text
                        x={"32"}
                        y={"114"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="report-13-1182"
                      >
                        {ui.text("report-13-1183", "25")}
                      </text>
                      <line
                        x1={"40"}
                        x2={"550"}
                        y1={"66"}
                        y2={"66"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-13-1184"
                      ></line>
                      <text
                        x={"32"}
                        y={"70"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="report-13-1185"
                      >
                        {ui.text("report-13-1186", "37.5")}
                      </text>
                      <line
                        x1={"40"}
                        x2={"550"}
                        y1={"22"}
                        y2={"22"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-13-1187"
                      ></line>
                      <text
                        x={"32"}
                        y={"26"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="report-13-1188"
                      >
                        {ui.text("report-13-1189", "50")}
                      </text>
                      <g
                        className={ui.className("report-13-1190", "mk")}
                        tabIndex={"0"}
                        data-tv={"2.79 Cr / yr"}
                        data-tn={"customer saving / year, leads created in the range"}
                        data-tt={"New"}
                        data-tc={"#86b59c"}
                        data-native-key="report-13-1190"
                        onClick={(event) => ui.activate("report-13-1190", event)}
                      >
                        <rect
                          x={"40"}
                          y={"22"}
                          width={"85"}
                          height={"202"}
                          fill={"transparent"}
                          data-native-key="report-13-1191"
                        ></rect>
                        <path
                          d={"M70.5 198v-5.8208a4 4 0 0 1 4 -4h16a4 4 0 0 1 4 4v5.8208z"}
                          fill={"#86b59c"}
                          data-native-key="report-13-1192"
                        ></path>
                      </g>
                      <text
                        x={"82.5"}
                        y={"216"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-13-1193"
                      >
                        {ui.text("report-13-1194", "New")}
                      </text>
                      <g
                        className={ui.className("report-13-1195", "mk")}
                        tabIndex={"0"}
                        data-tv={"3.97 Cr / yr"}
                        data-tn={"customer saving / year, leads created in the range"}
                        data-tt={"Contacted"}
                        data-tc={"#68a083"}
                        data-native-key="report-13-1195"
                        onClick={(event) => ui.activate("report-13-1195", event)}
                      >
                        <rect
                          x={"125"}
                          y={"22"}
                          width={"85"}
                          height={"202"}
                          fill={"transparent"}
                          data-native-key="report-13-1196"
                        ></rect>
                        <path
                          d={"M155.5 198v-9.9744a4 4 0 0 1 4 -4h16a4 4 0 0 1 4 4v9.9744z"}
                          fill={"#68a083"}
                          data-native-key="report-13-1197"
                        ></path>
                      </g>
                      <text
                        x={"167.5"}
                        y={"216"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-13-1198"
                      >
                        {ui.text("report-13-1199", "Contacted")}
                      </text>
                      <g
                        className={ui.className("report-13-1200", "mk")}
                        tabIndex={"0"}
                        data-tv={"1.27 Cr / yr"}
                        data-tn={"customer saving / year, leads created in the range"}
                        data-tt={"Qualified"}
                        data-tc={"#4a8a69"}
                        data-native-key="report-13-1200"
                        onClick={(event) => ui.activate("report-13-1200", event)}
                      >
                        <rect
                          x={"210"}
                          y={"22"}
                          width={"85"}
                          height={"202"}
                          fill={"transparent"}
                          data-native-key="report-13-1201"
                        ></rect>
                        <path
                          d={
                            "M240.5 198v-2.2352a2.2352 2.2352 0 0 1 2.2352 -2.2352h19.529600000000002a2.2352 2.2352 0 0 1 2.2352 2.2352v2.2352z"
                          }
                          fill={"#4a8a69"}
                          data-native-key="report-13-1202"
                        ></path>
                      </g>
                      <text
                        x={"252.5"}
                        y={"216"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-13-1203"
                      >
                        {ui.text("report-13-1204", "Qualified")}
                      </text>
                      <g
                        className={ui.className("report-13-1205", "mk")}
                        tabIndex={"0"}
                        data-tv={"10.29 Cr / yr"}
                        data-tn={"customer saving / year, leads created in the range"}
                        data-tt={"Site survey"}
                        data-tc={"#2f7051"}
                        data-native-key="report-13-1205"
                        onClick={(event) => ui.activate("report-13-1205", event)}
                      >
                        <rect
                          x={"295"}
                          y={"22"}
                          width={"85"}
                          height={"202"}
                          fill={"transparent"}
                          data-native-key="report-13-1206"
                        ></rect>
                        <path
                          d={"M325.5 198v-32.2208a4 4 0 0 1 4 -4h16a4 4 0 0 1 4 4v32.2208z"}
                          fill={"#2f7051"}
                          data-native-key="report-13-1207"
                        ></path>
                      </g>
                      <text
                        x={"337.5"}
                        y={"216"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-13-1208"
                      >
                        {ui.text("report-13-1209", "Site survey")}
                      </text>
                      <g
                        className={ui.className("report-13-1210", "mk")}
                        tabIndex={"0"}
                        data-tv={"40.56 Cr / yr"}
                        data-tn={"customer saving / year, leads created in the range"}
                        data-tt={"Proposal & neg."}
                        data-tc={"#1b5e3f"}
                        data-native-key="report-13-1210"
                        onClick={(event) => ui.activate("report-13-1210", event)}
                      >
                        <rect
                          x={"380"}
                          y={"22"}
                          width={"85"}
                          height={"202"}
                          fill={"transparent"}
                          data-native-key="report-13-1211"
                        ></rect>
                        <path
                          d={"M410.5 198v-138.7712a4 4 0 0 1 4 -4h16a4 4 0 0 1 4 4v138.7712z"}
                          fill={"#1b5e3f"}
                          data-native-key="report-13-1212"
                        ></path>
                      </g>
                      <text
                        x={"422.5"}
                        y={"49.22880000000001"}
                        fontSize={"11"}
                        fill={"#1F2421"}
                        textAnchor={"middle"}
                        fontWeight={"600"}
                        data-native-key="report-13-1213"
                      >
                        {ui.text("report-13-1214", "40.56")}
                      </text>
                      <text
                        x={"422.5"}
                        y={"216"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-13-1215"
                      >
                        {ui.text("report-13-1216", "Proposal & neg.")}
                      </text>
                      <g
                        className={ui.className("report-13-1217", "mk")}
                        tabIndex={"0"}
                        data-tv={"4.14 Cr / yr"}
                        data-tn={"customer saving / year, leads created in the range"}
                        data-tt={"Won"}
                        data-tc={"#0f3d27"}
                        data-native-key="report-13-1217"
                        onClick={(event) => ui.activate("report-13-1217", event)}
                      >
                        <rect
                          x={"465"}
                          y={"22"}
                          width={"85"}
                          height={"202"}
                          fill={"transparent"}
                          data-native-key="report-13-1218"
                        ></rect>
                        <path
                          d={
                            "M495.5 198v-10.572799999999999a4 4 0 0 1 4 -4h16a4 4 0 0 1 4 4v10.572799999999999z"
                          }
                          fill={"#0f3d27"}
                          data-native-key="report-13-1219"
                        ></path>
                      </g>
                      <text
                        x={"507.5"}
                        y={"177.4272"}
                        fontSize={"11"}
                        fill={"#1F2421"}
                        textAnchor={"middle"}
                        fontWeight={"600"}
                        data-native-key="report-13-1220"
                      >
                        {ui.text("report-13-1221", "4.14")}
                      </text>
                      <text
                        x={"507.5"}
                        y={"216"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-13-1222"
                      >
                        {ui.text("report-13-1223", "Won")}
                      </text>
                    </svg>
                  </div>
                  <div
                    className={ui.className("report-13-1224", "rc-table")}
                    hidden={true}
                    data-native-key="report-13-1224"
                  >
                    <table data-native-key="report-13-1225">
                      <thead data-native-key="report-13-1226">
                        <tr
                          data-native-key="report-13-1227"
                          onClick={(event) => ui.activate("report-13-1227", event)}
                        >
                          <th
                            className={ui.className("report-13-1228", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Stage today"}
                            aria-sort={"none"}
                            data-native-key="report-13-1228"
                            onClick={(event) => ui.activate("report-13-1228", event)}
                          >
                            {ui.text("report-13-1229", "Stage today")}
                          </th>
                          <th
                            className={ui.className("report-13-1230", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Saving ₹ Cr / year"}
                            aria-sort={"none"}
                            data-native-key="report-13-1230"
                            onClick={(event) => ui.activate("report-13-1230", event)}
                          >
                            {ui.text("report-13-1231", "Saving ₹ Cr / year")}
                          </th>
                        </tr>
                      </thead>
                      <tbody data-native-key="report-13-1232">
                        {ui.rows(
                          "report-13-1232",
                          <>
                            {ui.visible("report-13-1233") && (
                              <tr
                                data-native-key="report-13-1233"
                                onClick={(event) => ui.activate("report-13-1233", event)}
                              >
                                <td data-native-key="report-13-1234">{ui.text("report-13-1235", "New")}</td>
                                <td data-native-key="report-13-1236">
                                  {ui.text("report-13-1237", "2.79 Cr / yr")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-13-1238") && (
                              <tr
                                data-native-key="report-13-1238"
                                onClick={(event) => ui.activate("report-13-1238", event)}
                              >
                                <td data-native-key="report-13-1239">
                                  {ui.text("report-13-1240", "Contacted")}
                                </td>
                                <td data-native-key="report-13-1241">
                                  {ui.text("report-13-1242", "3.97 Cr / yr")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-13-1243") && (
                              <tr
                                data-native-key="report-13-1243"
                                onClick={(event) => ui.activate("report-13-1243", event)}
                              >
                                <td data-native-key="report-13-1244">
                                  {ui.text("report-13-1245", "Qualified")}
                                </td>
                                <td data-native-key="report-13-1246">
                                  {ui.text("report-13-1247", "1.27 Cr / yr")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-13-1248") && (
                              <tr
                                data-native-key="report-13-1248"
                                onClick={(event) => ui.activate("report-13-1248", event)}
                              >
                                <td data-native-key="report-13-1249">
                                  {ui.text("report-13-1250", "Site survey")}
                                </td>
                                <td data-native-key="report-13-1251">
                                  {ui.text("report-13-1252", "10.29 Cr / yr")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-13-1253") && (
                              <tr
                                data-native-key="report-13-1253"
                                onClick={(event) => ui.activate("report-13-1253", event)}
                              >
                                <td data-native-key="report-13-1254">
                                  {ui.text("report-13-1255", "Proposal & neg.")}
                                </td>
                                <td data-native-key="report-13-1256">
                                  {ui.text("report-13-1257", "40.56 Cr / yr")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-13-1258") && (
                              <tr
                                data-native-key="report-13-1258"
                                onClick={(event) => ui.activate("report-13-1258", event)}
                              >
                                <td data-native-key="report-13-1259">{ui.text("report-13-1260", "Won")}</td>
                                <td data-native-key="report-13-1261">
                                  {ui.text("report-13-1262", "4.14 Cr / yr")}
                                </td>
                              </tr>
                            )}
                          </>,
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
                {ui.text("report-13-1263", "\n    ")}
                <div
                  className={ui.className("report-13-1264", "rc-card v11box")}
                  data-chart={"lpg"}
                  style={{}}
                  data-native-key="report-13-1264"
                  onClick={(event) => ui.activate("report-13-1264", event)}
                >
                  {ui.text("report-13-1265", "\n  ")}
                  <div
                    className={ui.className("report-13-1266", "rc-h v11h")}
                    aria-expanded={"true"}
                    tabIndex={"0"}
                    data-native-key="report-13-1266"
                    onClick={(event) => ui.fold("report-13-1266", event)}
                  >
                    <div data-native-key="report-13-1267">
                      <h4
                        data-native-key="report-13-1268"
                        onClick={(event) => ui.fold("report-13-1268", event)}
                      >
                        {ui.text("report-13-1269", "LPG volume committed by won leads")}
                        <span
                          className={ui.className("report-13-1270", "mk")}
                          data-native-key="report-13-1270"
                        >
                          {ui.text("report-13-1271", "5")}
                        </span>
                      </h4>
                      <div className={ui.className("report-13-1272", "sub")} data-native-key="report-13-1272">
                        {ui.text(
                          "report-13-1273",
                          "Cumulative, tonnes per month · industrial bulk and retail cylinders",
                        )}
                      </div>
                    </div>
                    {ui.text("report-13-1274", "\n    ")}
                    <div
                      className={ui.className("report-13-1275", "rc-tools")}
                      data-native-key="report-13-1275"
                    >
                      <button
                        type={"button"}
                        data-view={"chart"}
                        className={ui.className("report-13-1276", "on")}
                        data-native-key="report-13-1276"
                        onClick={(event) => ui.activate("report-13-1276", event)}
                      >
                        {ui.text("report-13-1277", "Chart")}
                      </button>
                      <button
                        type={"button"}
                        data-view={"table"}
                        data-native-key="report-13-1278"
                        onClick={(event) => ui.activate("report-13-1278", event)}
                      >
                        {ui.text("report-13-1279", "Table")}
                      </button>
                      <button
                        type={"button"}
                        data-csv={""}
                        title={"Download this chart's data as CSV"}
                        data-native-key="report-13-1280"
                        onClick={(event) => ui.activate("report-13-1280", event)}
                      >
                        {ui.text("report-13-1281", "CSV")}
                      </button>
                    </div>
                    <button
                      type={"button"}
                      className={ui.className("report-13-1282", "v11chev")}
                      aria-label={"Fold or open this box"}
                      tabIndex={"-1"}
                      data-native-key="report-13-1282"
                      onClick={(event) => ui.activate("report-13-1282", event)}
                    ></button>
                  </div>
                  {ui.text("report-13-1283", "\n  ")}
                  <div className={ui.className("report-13-1284", "rc-plot")} data-native-key="report-13-1284">
                    <svg
                      viewBox={"0 0 560 236"}
                      width={"100%"}
                      role={"img"}
                      style={{ display: "block", overflow: "visible", fontFamily: "var(--font-body)" }}
                      data-native-key="report-13-1285"
                      onClick={(event) => ui.activate("report-13-1285", event)}
                    >
                      <line
                        x1={"38"}
                        x2={"502"}
                        y1={"208"}
                        y2={"208"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-13-1286"
                      ></line>
                      <text
                        x={"30"}
                        y={"212"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="report-13-1287"
                      >
                        {ui.text("report-13-1288", "0")}
                      </text>
                      <line
                        x1={"38"}
                        x2={"502"}
                        y1={"159.5"}
                        y2={"159.5"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-13-1289"
                      ></line>
                      <text
                        x={"30"}
                        y={"163.5"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="report-13-1290"
                      >
                        {ui.text("report-13-1291", "125")}
                      </text>
                      <line
                        x1={"38"}
                        x2={"502"}
                        y1={"111"}
                        y2={"111"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-13-1292"
                      ></line>
                      <text
                        x={"30"}
                        y={"115"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="report-13-1293"
                      >
                        {ui.text("report-13-1294", "250")}
                      </text>
                      <line
                        x1={"38"}
                        x2={"502"}
                        y1={"62.5"}
                        y2={"62.5"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-13-1295"
                      ></line>
                      <text
                        x={"30"}
                        y={"66.5"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="report-13-1296"
                      >
                        {ui.text("report-13-1297", "375")}
                      </text>
                      <line
                        x1={"38"}
                        x2={"502"}
                        y1={"14"}
                        y2={"14"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-13-1298"
                      ></line>
                      <text
                        x={"30"}
                        y={"18"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="report-13-1299"
                      >
                        {ui.text("report-13-1300", "500")}
                      </text>
                      <text
                        x={"38"}
                        y={"228"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-13-1301"
                      >
                        {ui.text("report-13-1302", "Jun 26")}
                      </text>
                      <text
                        x={"130.8"}
                        y={"228"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-13-1303"
                      >
                        {ui.text("report-13-1304", "Jul 26")}
                      </text>
                      <text
                        x={"223.6"}
                        y={"228"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-13-1305"
                      >
                        {ui.text("report-13-1306", "Aug 26")}
                      </text>
                      <text
                        x={"316.4"}
                        y={"228"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-13-1307"
                      >
                        {ui.text("report-13-1308", "Sep 26")}
                      </text>
                      <text
                        x={"409.2"}
                        y={"228"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-13-1309"
                      >
                        {ui.text("report-13-1310", "Oct 26")}
                      </text>
                      <text
                        x={"502"}
                        y={"228"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-13-1311"
                      >
                        {ui.text("report-13-1312", "Nov 26")}
                      </text>
                      <polygon
                        points={
                          "38,208 38,208 130.8,176.96 223.6,95.48 316.4,94.3548 409.2,93.152 502,93.152 502,208"
                        }
                        fill={"#1B5E3F"}
                        opacity={".1"}
                        data-native-key="report-13-1313"
                      ></polygon>
                      <polyline
                        points={"38,208 130.8,176.96 223.6,95.48 316.4,94.3548 409.2,93.152 502,93.152"}
                        fill={"none"}
                        stroke={"#1B5E3F"}
                        strokeWidth={"2"}
                        strokeLinejoin={"round"}
                        strokeLinecap={"round"}
                        data-native-key="report-13-1314"
                      ></polyline>
                      <circle
                        cx={"502"}
                        cy={"93.152"}
                        r={"4"}
                        fill={"#1B5E3F"}
                        stroke={"#FFFFFF"}
                        strokeWidth={"2"}
                        data-native-key="report-13-1315"
                      ></circle>
                      <text
                        x={"511"}
                        y={"97.152"}
                        fontSize={"11"}
                        fill={"#1F2421"}
                        textAnchor={"start"}
                        fontWeight={"600"}
                        data-native-key="report-13-1316"
                      >
                        {ui.text("report-13-1317", "296")}
                      </text>
                      <line
                        className={ui.className("report-13-1318", "xh")}
                        x1={"0"}
                        x2={"0"}
                        y1={"14"}
                        y2={"208"}
                        stroke={"#8A847C"}
                        strokeWidth={"1"}
                        style={{ display: "none" }}
                        data-native-key="report-13-1318"
                      ></line>
                      <g
                        className={ui.className("report-13-1319", "xd")}
                        data-native-key="report-13-1319"
                      ></g>
                      <rect
                        className={ui.className("report-13-1320", "xhit")}
                        x={"38"}
                        y={"14"}
                        width={"464"}
                        height={"194"}
                        fill={"transparent"}
                        data-native-key="report-13-1320"
                      ></rect>
                    </svg>
                  </div>
                  <div
                    className={ui.className("report-13-1321", "rc-table")}
                    hidden={true}
                    data-native-key="report-13-1321"
                  >
                    <table data-native-key="report-13-1322">
                      <thead data-native-key="report-13-1323">
                        <tr
                          data-native-key="report-13-1324"
                          onClick={(event) => ui.activate("report-13-1324", event)}
                        >
                          <th
                            className={ui.className("report-13-1325", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Month"}
                            aria-sort={"none"}
                            data-native-key="report-13-1325"
                            onClick={(event) => ui.activate("report-13-1325", event)}
                          >
                            {ui.text("report-13-1326", "Month")}
                          </th>
                          <th
                            className={ui.className("report-13-1327", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Committed LPG, tonnes / month (cumulative)"}
                            aria-sort={"none"}
                            data-native-key="report-13-1327"
                            onClick={(event) => ui.activate("report-13-1327", event)}
                          >
                            {ui.text("report-13-1328", "Committed LPG, tonnes / month (cumulative)")}
                          </th>
                        </tr>
                      </thead>
                      <tbody data-native-key="report-13-1329">
                        {ui.rows(
                          "report-13-1329",
                          <>
                            {ui.visible("report-13-1330") && (
                              <tr
                                data-native-key="report-13-1330"
                                onClick={(event) => ui.activate("report-13-1330", event)}
                              >
                                <td data-native-key="report-13-1331">
                                  {ui.text("report-13-1332", "Jun 26")}
                                </td>
                                <td data-native-key="report-13-1333">{ui.text("report-13-1334", "0")}</td>
                              </tr>
                            )}
                            {ui.visible("report-13-1335") && (
                              <tr
                                data-native-key="report-13-1335"
                                onClick={(event) => ui.activate("report-13-1335", event)}
                              >
                                <td data-native-key="report-13-1336">
                                  {ui.text("report-13-1337", "Jul 26")}
                                </td>
                                <td data-native-key="report-13-1338">{ui.text("report-13-1339", "80")}</td>
                              </tr>
                            )}
                            {ui.visible("report-13-1340") && (
                              <tr
                                data-native-key="report-13-1340"
                                onClick={(event) => ui.activate("report-13-1340", event)}
                              >
                                <td data-native-key="report-13-1341">
                                  {ui.text("report-13-1342", "Aug 26")}
                                </td>
                                <td data-native-key="report-13-1343">{ui.text("report-13-1344", "290")}</td>
                              </tr>
                            )}
                            {ui.visible("report-13-1345") && (
                              <tr
                                data-native-key="report-13-1345"
                                onClick={(event) => ui.activate("report-13-1345", event)}
                              >
                                <td data-native-key="report-13-1346">
                                  {ui.text("report-13-1347", "Sep 26")}
                                </td>
                                <td data-native-key="report-13-1348">{ui.text("report-13-1349", "292.9")}</td>
                              </tr>
                            )}
                            {ui.visible("report-13-1350") && (
                              <tr
                                data-native-key="report-13-1350"
                                onClick={(event) => ui.activate("report-13-1350", event)}
                              >
                                <td data-native-key="report-13-1351">
                                  {ui.text("report-13-1352", "Oct 26")}
                                </td>
                                <td data-native-key="report-13-1353">{ui.text("report-13-1354", "296")}</td>
                              </tr>
                            )}
                            {ui.visible("report-13-1355") && (
                              <tr
                                data-native-key="report-13-1355"
                                onClick={(event) => ui.activate("report-13-1355", event)}
                              >
                                <td data-native-key="report-13-1356">
                                  {ui.text("report-13-1357", "Nov 26")}
                                </td>
                                <td data-native-key="report-13-1358">{ui.text("report-13-1359", "296")}</td>
                              </tr>
                            )}
                          </>,
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
                {ui.text("report-13-1360", "\n  ")}
              </div>
              <div
                className={ui.className("report-13-1361", "card v7pbr")}
                data-rvd={""}
                style={{ display: "none" }}
                data-native-key="report-13-1361"
                onClick={(event) => ui.activate("report-13-1361", event)}
              >
                <div
                  className={ui.className("report-13-1362", "rc-h")}
                  data-native-key="report-13-1362"
                  onClick={(event) => ui.fold("report-13-1362", event)}
                >
                  <div data-native-key="report-13-1363">
                    <h4
                      data-native-key="report-13-1364"
                      onClick={(event) => ui.fold("report-13-1364", event)}
                    >
                      {ui.text("report-13-1365", "Price basis used by these reports")}
                      <span className={ui.className("report-13-1366", "mk")} data-native-key="report-13-1366">
                        {ui.text("report-13-1367", "5")}
                      </span>
                    </h4>
                    <div className={ui.className("report-13-1368", "sub")} data-native-key="report-13-1368">
                      {ui.text(
                        "report-13-1369",
                        "Savings, scores and estimates for each month use the prices recorded in Priority parameters for that month — never today’s price applied backwards. A change in the middle of a month applies from its date.",
                      )}
                    </div>
                  </div>
                  <div
                    className={ui.className("report-13-1370", "rc-tools")}
                    data-native-key="report-13-1370"
                  >
                    <button
                      type={"button"}
                      className={ui.className("report-13-1371", "v7pbgo")}
                      data-native-key="report-13-1371"
                      onClick={(event) => ui.activate("report-13-1371", event)}
                    >
                      {ui.text("report-13-1372", "Open price history")}
                    </button>
                  </div>
                </div>
                <div className={ui.className("report-13-1373", "tablewrap")} data-native-key="report-13-1373">
                  <table className={ui.className("report-13-1374", "v7pbt")} data-native-key="report-13-1374">
                    <thead data-native-key="report-13-1375">
                      <tr
                        data-native-key="report-13-1376"
                        onClick={(event) => ui.activate("report-13-1376", event)}
                      >
                        <th
                          className={ui.className("report-13-1377", "gs-h")}
                          tabIndex={"0"}
                          title={"Sort by Month"}
                          aria-sort={"none"}
                          data-native-key="report-13-1377"
                          onClick={(event) => ui.activate("report-13-1377", event)}
                        >
                          {ui.text("report-13-1378", "Month")}
                        </th>
                        <th
                          className={ui.className("report-13-1379", "r gs-h")}
                          tabIndex={"0"}
                          title={"Sort by LPG ₹/kg"}
                          aria-sort={"none"}
                          data-native-key="report-13-1379"
                          onClick={(event) => ui.activate("report-13-1379", event)}
                        >
                          {ui.text("report-13-1380", "LPG ₹/kg")}
                        </th>
                        <th
                          style={{ width: "28%" }}
                          data-native-key="report-13-1381"
                          onClick={(event) => ui.activate("report-13-1381", event)}
                        ></th>
                        <th
                          className={ui.className("report-13-1382", "r gs-h")}
                          tabIndex={"0"}
                          title={"Sort by LDO ₹/L"}
                          aria-sort={"none"}
                          data-native-key="report-13-1382"
                          onClick={(event) => ui.activate("report-13-1382", event)}
                        >
                          {ui.text("report-13-1383", "LDO ₹/L")}
                        </th>
                        <th
                          className={ui.className("report-13-1384", "r gs-h")}
                          tabIndex={"0"}
                          title={"Sort by FO ₹/L"}
                          aria-sort={"none"}
                          data-native-key="report-13-1384"
                          onClick={(event) => ui.activate("report-13-1384", event)}
                        >
                          {ui.text("report-13-1385", "FO ₹/L")}
                        </th>
                        <th
                          className={ui.className("report-13-1386", "r gs-h")}
                          tabIndex={"0"}
                          title={"Sort by HSD ₹/L"}
                          aria-sort={"none"}
                          data-native-key="report-13-1386"
                          onClick={(event) => ui.activate("report-13-1386", event)}
                        >
                          {ui.text("report-13-1387", "HSD ₹/L")}
                        </th>
                        <th
                          className={ui.className("report-13-1388", "gs-h")}
                          tabIndex={"0"}
                          title={"Sort by Records"}
                          aria-sort={"none"}
                          data-native-key="report-13-1388"
                          onClick={(event) => ui.activate("report-13-1388", event)}
                        >
                          {ui.text("report-13-1389", "Records")}
                        </th>
                      </tr>
                    </thead>
                    <tbody data-native-key="report-13-1390">
                      {ui.rows(
                        "report-13-1390",
                        <>
                          {ui.visible("report-13-1391") && (
                            <tr
                              data-native-key="report-13-1391"
                              onClick={(event) => ui.activate("report-13-1391", event)}
                            >
                              <td
                                className={ui.className("report-13-1392", "nowrap")}
                                data-native-key="report-13-1392"
                              >
                                <b data-native-key="report-13-1393">
                                  {ui.text("report-13-1394", "Jul-2026")}
                                </b>
                              </td>
                              <td
                                className={ui.className("report-13-1395", "r mono")}
                                data-native-key="report-13-1395"
                              >
                                {ui.text("report-13-1396", "128.40")}
                              </td>
                              <td data-native-key="report-13-1397">
                                <span
                                  className={ui.className("report-13-1398", "v7bar")}
                                  style={{ width: "23%" }}
                                  data-native-key="report-13-1398"
                                ></span>
                              </td>
                              <td
                                className={ui.className("report-13-1399", "r mono")}
                                data-native-key="report-13-1399"
                              >
                                {ui.text("report-13-1400", "104.50")}
                              </td>
                              <td
                                className={ui.className("report-13-1401", "r mono")}
                                data-native-key="report-13-1401"
                              >
                                {ui.text("report-13-1402", "71.20")}
                              </td>
                              <td
                                className={ui.className("report-13-1403", "r mono")}
                                data-native-key="report-13-1403"
                              >
                                {ui.text("report-13-1404", "94.10")}
                              </td>
                              <td data-native-key="report-13-1405">
                                {ui.text("report-13-1406", "1 record")}
                              </td>
                            </tr>
                          )}
                          {ui.visible("report-13-1407") && (
                            <tr
                              data-native-key="report-13-1407"
                              onClick={(event) => ui.activate("report-13-1407", event)}
                            >
                              <td
                                className={ui.className("report-13-1408", "nowrap")}
                                data-native-key="report-13-1408"
                              >
                                <b data-native-key="report-13-1409">
                                  {ui.text("report-13-1410", "Aug-2026")}
                                </b>
                              </td>
                              <td
                                className={ui.className("report-13-1411", "r mono")}
                                data-native-key="report-13-1411"
                              >
                                {ui.text("report-13-1412", "130.15")}
                              </td>
                              <td data-native-key="report-13-1413">
                                <span
                                  className={ui.className("report-13-1414", "v7bar")}
                                  style={{ width: "43%" }}
                                  data-native-key="report-13-1414"
                                ></span>
                              </td>
                              <td
                                className={ui.className("report-13-1415", "r mono")}
                                data-native-key="report-13-1415"
                              >
                                {ui.text("report-13-1416", "105.80")}
                              </td>
                              <td
                                className={ui.className("report-13-1417", "r mono")}
                                data-native-key="report-13-1417"
                              >
                                {ui.text("report-13-1418", "72.00")}
                              </td>
                              <td
                                className={ui.className("report-13-1419", "r mono")}
                                data-native-key="report-13-1419"
                              >
                                {ui.text("report-13-1420", "94.60")}
                              </td>
                              <td data-native-key="report-13-1421">
                                {ui.text("report-13-1422", "1 record")}
                              </td>
                            </tr>
                          )}
                          {ui.visible("report-13-1423") && (
                            <tr
                              data-native-key="report-13-1423"
                              onClick={(event) => ui.activate("report-13-1423", event)}
                            >
                              <td
                                className={ui.className("report-13-1424", "nowrap")}
                                data-native-key="report-13-1424"
                              >
                                <b data-native-key="report-13-1425">
                                  {ui.text("report-13-1426", "Sep-2026")}
                                </b>
                              </td>
                              <td
                                className={ui.className("report-13-1427", "r mono")}
                                data-native-key="report-13-1427"
                              >
                                {ui.text("report-13-1428", "133.63")}
                              </td>
                              <td data-native-key="report-13-1429">
                                <span
                                  className={ui.className("report-13-1430", "v7bar")}
                                  style={{ width: "83%" }}
                                  data-native-key="report-13-1430"
                                ></span>
                              </td>
                              <td
                                className={ui.className("report-13-1431", "r mono")}
                                data-native-key="report-13-1431"
                              >
                                {ui.text("report-13-1432", "107.00")}
                              </td>
                              <td
                                className={ui.className("report-13-1433", "r mono")}
                                data-native-key="report-13-1433"
                              >
                                {ui.text("report-13-1434", "73.30")}
                              </td>
                              <td
                                className={ui.className("report-13-1435", "r mono")}
                                data-native-key="report-13-1435"
                              >
                                {ui.text("report-13-1436", "95.65")}
                              </td>
                              <td data-native-key="report-13-1437">
                                {ui.text("report-13-1438", "1 record")}
                              </td>
                            </tr>
                          )}
                          {ui.visible("report-13-1439") && (
                            <tr
                              data-native-key="report-13-1439"
                              onClick={(event) => ui.activate("report-13-1439", event)}
                            >
                              <td
                                className={ui.className("report-13-1440", "nowrap")}
                                data-native-key="report-13-1440"
                              >
                                <b data-native-key="report-13-1441">
                                  {ui.text("report-13-1442", "Oct-2026")}
                                </b>
                              </td>
                              <td
                                className={ui.className("report-13-1443", "r mono")}
                                data-native-key="report-13-1443"
                              >
                                {ui.text("report-13-1444", "135.10")}
                              </td>
                              <td data-native-key="report-13-1445">
                                <span
                                  className={ui.className("report-13-1446", "v7bar")}
                                  style={{ width: "100%" }}
                                  data-native-key="report-13-1446"
                                ></span>
                              </td>
                              <td
                                className={ui.className("report-13-1447", "r mono")}
                                data-native-key="report-13-1447"
                              >
                                {ui.text("report-13-1448", "108.20")}
                              </td>
                              <td
                                className={ui.className("report-13-1449", "r mono")}
                                data-native-key="report-13-1449"
                              >
                                {ui.text("report-13-1450", "73.90")}
                              </td>
                              <td
                                className={ui.className("report-13-1451", "r mono")}
                                data-native-key="report-13-1451"
                              >
                                {ui.text("report-13-1452", "96.10")}
                              </td>
                              <td data-native-key="report-13-1453">
                                {ui.text("report-13-1454", "1 record")}
                              </td>
                            </tr>
                          )}
                          {ui.visible("report-13-1455") && (
                            <tr
                              data-native-key="report-13-1455"
                              onClick={(event) => ui.activate("report-13-1455", event)}
                            >
                              <td
                                className={ui.className("report-13-1456", "nowrap")}
                                data-native-key="report-13-1456"
                              >
                                <b data-native-key="report-13-1457">
                                  {ui.text("report-13-1458", "Nov-2026")}
                                </b>
                              </td>
                              <td
                                className={ui.className("report-13-1459", "r mono")}
                                data-native-key="report-13-1459"
                              >
                                {ui.text("report-13-1460", "131.85")}
                              </td>
                              <td data-native-key="report-13-1461">
                                <span
                                  className={ui.className("report-13-1462", "v7bar")}
                                  style={{ width: "63%" }}
                                  data-native-key="report-13-1462"
                                ></span>
                              </td>
                              <td
                                className={ui.className("report-13-1463", "r mono")}
                                data-native-key="report-13-1463"
                              >
                                <s
                                  className={ui.className("report-13-1464", "muted")}
                                  data-native-key="report-13-1464"
                                >
                                  {ui.text("report-13-1465", "109.00")}
                                </s>
                                {ui.text("report-13-1466", " 111.50")}
                              </td>
                              <td
                                className={ui.className("report-13-1467", "r mono")}
                                data-native-key="report-13-1467"
                              >
                                {ui.text("report-13-1468", "74.40")}
                              </td>
                              <td
                                className={ui.className("report-13-1469", "r mono")}
                                data-native-key="report-13-1469"
                              >
                                {ui.text("report-13-1470", "96.40")}
                              </td>
                              <td data-native-key="report-13-1471">
                                {ui.text("report-13-1472", "2 records ")}
                                <span
                                  className={ui.className("report-13-1473", "pill warn")}
                                  data-native-key="report-13-1473"
                                >
                                  {ui.text("report-13-1474", "changed 16-Nov")}
                                </span>
                              </td>
                            </tr>
                          )}
                          {ui.visible("report-13-1475") && (
                            <tr
                              data-native-key="report-13-1475"
                              onClick={(event) => ui.activate("report-13-1475", event)}
                            >
                              <td
                                className={ui.className("report-13-1476", "nowrap")}
                                data-native-key="report-13-1476"
                              >
                                <b data-native-key="report-13-1477">
                                  {ui.text("report-13-1478", "Dec-2026")}
                                </b>
                              </td>
                              <td
                                className={ui.className("report-13-1479", "r mono")}
                                data-native-key="report-13-1479"
                              >
                                {ui.text("report-13-1480", "129.70")}
                              </td>
                              <td data-native-key="report-13-1481">
                                <span
                                  className={ui.className("report-13-1482", "v7bar")}
                                  style={{ width: "38%" }}
                                  data-native-key="report-13-1482"
                                ></span>
                              </td>
                              <td
                                className={ui.className("report-13-1483", "r mono")}
                                data-native-key="report-13-1483"
                              >
                                {ui.text("report-13-1484", "111.50")}
                              </td>
                              <td
                                className={ui.className("report-13-1485", "r mono")}
                                data-native-key="report-13-1485"
                              >
                                {ui.text("report-13-1486", "74.80")}
                              </td>
                              <td
                                className={ui.className("report-13-1487", "r mono")}
                                data-native-key="report-13-1487"
                              >
                                {ui.text("report-13-1488", "96.90")}
                              </td>
                              <td data-native-key="report-13-1489">
                                {ui.text("report-13-1490", "1 record")}
                              </td>
                            </tr>
                          )}
                        </>,
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
              {ui.text("report-13-1491", "\n\n  ")}
              <div
                className={ui.className("report-13-1492", "rc-sec v11box")}
                data-rvd={""}
                style={{ display: "none" }}
                data-native-key="report-13-1492"
                onClick={(event) => ui.activate("report-13-1492", event)}
              >
                <h3
                  className={ui.className("report-13-1493", "v11h")}
                  aria-expanded={"true"}
                  tabIndex={"0"}
                  data-native-key="report-13-1493"
                  onClick={(event) => ui.fold("report-13-1493", event)}
                >
                  {ui.text("report-13-1494", "Field activity")}
                  <button
                    type={"button"}
                    className={ui.className("report-13-1495", "v11chev")}
                    aria-label={"Fold or open this box"}
                    tabIndex={"-1"}
                    data-native-key="report-13-1495"
                    onClick={(event) => ui.activate("report-13-1495", event)}
                  ></button>
                </h3>
                <span data-native-key="report-13-1496">
                  {ui.text("report-13-1497", "Site visits from check-in / check-out")}
                </span>
              </div>
              {ui.text("report-13-1498", "\n  ")}
              <div
                className={ui.className("report-13-1499", "rc-grid")}
                data-rvd={""}
                style={{ display: "none" }}
                data-native-key="report-13-1499"
                onClick={(event) => ui.activate("report-13-1499", event)}
              >
                {ui.text("report-13-1500", "\n    ")}
                <div
                  className={ui.className("report-13-1501", "rc-card v11box")}
                  data-chart={"visits"}
                  style={{}}
                  data-native-key="report-13-1501"
                  onClick={(event) => ui.activate("report-13-1501", event)}
                >
                  {ui.text("report-13-1502", "\n  ")}
                  <div
                    className={ui.className("report-13-1503", "rc-h v11h")}
                    aria-expanded={"true"}
                    tabIndex={"0"}
                    data-native-key="report-13-1503"
                    onClick={(event) => ui.fold("report-13-1503", event)}
                  >
                    <div data-native-key="report-13-1504">
                      <h4
                        data-native-key="report-13-1505"
                        onClick={(event) => ui.fold("report-13-1505", event)}
                      >
                        {ui.text("report-13-1506", "Visits per month")}
                        <span
                          className={ui.className("report-13-1507", "mk")}
                          data-native-key="report-13-1507"
                        >
                          {ui.text("report-13-1508", "6")}
                        </span>
                      </h4>
                      <div className={ui.className("report-13-1509", "sub")} data-native-key="report-13-1509">
                        {ui.text(
                          "report-13-1510",
                          "Site visits and online meetings recorded in Field Activity",
                        )}
                      </div>
                    </div>
                    {ui.text("report-13-1511", "\n    ")}
                    <div
                      className={ui.className("report-13-1512", "rc-tools")}
                      data-native-key="report-13-1512"
                    >
                      <button
                        type={"button"}
                        data-view={"chart"}
                        className={ui.className("report-13-1513", "on")}
                        data-native-key="report-13-1513"
                        onClick={(event) => ui.activate("report-13-1513", event)}
                      >
                        {ui.text("report-13-1514", "Chart")}
                      </button>
                      <button
                        type={"button"}
                        data-view={"table"}
                        data-native-key="report-13-1515"
                        onClick={(event) => ui.activate("report-13-1515", event)}
                      >
                        {ui.text("report-13-1516", "Table")}
                      </button>
                      <button
                        type={"button"}
                        data-csv={""}
                        title={"Download this chart's data as CSV"}
                        data-native-key="report-13-1517"
                        onClick={(event) => ui.activate("report-13-1517", event)}
                      >
                        {ui.text("report-13-1518", "CSV")}
                      </button>
                    </div>
                    <button
                      type={"button"}
                      className={ui.className("report-13-1519", "v11chev")}
                      aria-label={"Fold or open this box"}
                      tabIndex={"-1"}
                      data-native-key="report-13-1519"
                      onClick={(event) => ui.activate("report-13-1519", event)}
                    ></button>
                  </div>
                  {ui.text("report-13-1520", "\n  ")}
                  <div className={ui.className("report-13-1521", "rc-plot")} data-native-key="report-13-1521">
                    <svg
                      viewBox={"0 0 560 224"}
                      width={"100%"}
                      role={"img"}
                      style={{ display: "block", overflow: "visible", fontFamily: "var(--font-body)" }}
                      data-native-key="report-13-1522"
                      onClick={(event) => ui.activate("report-13-1522", event)}
                    >
                      <line
                        x1={"40"}
                        x2={"550"}
                        y1={"198"}
                        y2={"198"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-13-1523"
                      ></line>
                      <text
                        x={"32"}
                        y={"202"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="report-13-1524"
                      >
                        {ui.text("report-13-1525", "0")}
                      </text>
                      <line
                        x1={"40"}
                        x2={"550"}
                        y1={"154"}
                        y2={"154"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-13-1526"
                      ></line>
                      <text
                        x={"32"}
                        y={"158"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="report-13-1527"
                      >
                        {ui.text("report-13-1528", "250")}
                      </text>
                      <line
                        x1={"40"}
                        x2={"550"}
                        y1={"110"}
                        y2={"110"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-13-1529"
                      ></line>
                      <text
                        x={"32"}
                        y={"114"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="report-13-1530"
                      >
                        {ui.text("report-13-1531", "500")}
                      </text>
                      <line
                        x1={"40"}
                        x2={"550"}
                        y1={"66"}
                        y2={"66"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-13-1532"
                      ></line>
                      <text
                        x={"32"}
                        y={"70"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="report-13-1533"
                      >
                        {ui.text("report-13-1534", "750")}
                      </text>
                      <line
                        x1={"40"}
                        x2={"550"}
                        y1={"22"}
                        y2={"22"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-13-1535"
                      ></line>
                      <text
                        x={"32"}
                        y={"26"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="report-13-1536"
                      >
                        {ui.text("report-13-1537", "1,000")}
                      </text>
                      <g
                        className={ui.className("report-13-1538", "mk")}
                        tabIndex={"0"}
                        data-tv={"471"}
                        data-tn={"visits recorded in Field Activity"}
                        data-tt={"Jun 26"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-13-1538"
                        onClick={(event) => ui.activate("report-13-1538", event)}
                      >
                        <rect
                          x={"40"}
                          y={"22"}
                          width={"85"}
                          height={"202"}
                          fill={"transparent"}
                          data-native-key="report-13-1539"
                        ></rect>
                        <path
                          d={"M70.5 198v-78.896a4 4 0 0 1 4 -4h16a4 4 0 0 1 4 4v78.896z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-13-1540"
                        ></path>
                      </g>
                      <text
                        x={"82.5"}
                        y={"216"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-13-1541"
                      >
                        {ui.text("report-13-1542", "Jun 26")}
                      </text>
                      <g
                        className={ui.className("report-13-1543", "mk")}
                        tabIndex={"0"}
                        data-tv={"495"}
                        data-tn={"visits recorded in Field Activity"}
                        data-tt={"Jul 26"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-13-1543"
                        onClick={(event) => ui.activate("report-13-1543", event)}
                      >
                        <rect
                          x={"125"}
                          y={"22"}
                          width={"85"}
                          height={"202"}
                          fill={"transparent"}
                          data-native-key="report-13-1544"
                        ></rect>
                        <path
                          d={"M155.5 198v-83.12a4 4 0 0 1 4 -4h16a4 4 0 0 1 4 4v83.12z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-13-1545"
                        ></path>
                      </g>
                      <text
                        x={"167.5"}
                        y={"104.88"}
                        fontSize={"11"}
                        fill={"#1F2421"}
                        textAnchor={"middle"}
                        fontWeight={"600"}
                        data-native-key="report-13-1546"
                      >
                        {ui.text("report-13-1547", "495")}
                      </text>
                      <text
                        x={"167.5"}
                        y={"216"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-13-1548"
                      >
                        {ui.text("report-13-1549", "Jul 26")}
                      </text>
                      <g
                        className={ui.className("report-13-1550", "mk")}
                        tabIndex={"0"}
                        data-tv={"478"}
                        data-tn={"visits recorded in Field Activity"}
                        data-tt={"Aug 26"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-13-1550"
                        onClick={(event) => ui.activate("report-13-1550", event)}
                      >
                        <rect
                          x={"210"}
                          y={"22"}
                          width={"85"}
                          height={"202"}
                          fill={"transparent"}
                          data-native-key="report-13-1551"
                        ></rect>
                        <path
                          d={"M240.5 198v-80.128a4 4 0 0 1 4 -4h16a4 4 0 0 1 4 4v80.128z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-13-1552"
                        ></path>
                      </g>
                      <text
                        x={"252.5"}
                        y={"216"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-13-1553"
                      >
                        {ui.text("report-13-1554", "Aug 26")}
                      </text>
                      <g
                        className={ui.className("report-13-1555", "mk")}
                        tabIndex={"0"}
                        data-tv={"471"}
                        data-tn={"visits recorded in Field Activity"}
                        data-tt={"Sep 26"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-13-1555"
                        onClick={(event) => ui.activate("report-13-1555", event)}
                      >
                        <rect
                          x={"295"}
                          y={"22"}
                          width={"85"}
                          height={"202"}
                          fill={"transparent"}
                          data-native-key="report-13-1556"
                        ></rect>
                        <path
                          d={"M325.5 198v-78.896a4 4 0 0 1 4 -4h16a4 4 0 0 1 4 4v78.896z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-13-1557"
                        ></path>
                      </g>
                      <text
                        x={"337.5"}
                        y={"216"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-13-1558"
                      >
                        {ui.text("report-13-1559", "Sep 26")}
                      </text>
                      <g
                        className={ui.className("report-13-1560", "mk")}
                        tabIndex={"0"}
                        data-tv={"474"}
                        data-tn={"visits recorded in Field Activity"}
                        data-tt={"Oct 26"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-13-1560"
                        onClick={(event) => ui.activate("report-13-1560", event)}
                      >
                        <rect
                          x={"380"}
                          y={"22"}
                          width={"85"}
                          height={"202"}
                          fill={"transparent"}
                          data-native-key="report-13-1561"
                        ></rect>
                        <path
                          d={
                            "M410.5 198v-79.42399999999999a4 4 0 0 1 4 -4h16a4 4 0 0 1 4 4v79.42399999999999z"
                          }
                          fill={"#1B5E3F"}
                          data-native-key="report-13-1562"
                        ></path>
                      </g>
                      <text
                        x={"422.5"}
                        y={"216"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-13-1563"
                      >
                        {ui.text("report-13-1564", "Oct 26")}
                      </text>
                      <g
                        className={ui.className("report-13-1565", "mk")}
                        tabIndex={"0"}
                        data-tv={"457"}
                        data-tn={"visits recorded in Field Activity"}
                        data-tt={"Nov 26"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-13-1565"
                        onClick={(event) => ui.activate("report-13-1565", event)}
                      >
                        <rect
                          x={"465"}
                          y={"22"}
                          width={"85"}
                          height={"202"}
                          fill={"transparent"}
                          data-native-key="report-13-1566"
                        ></rect>
                        <path
                          d={"M495.5 198v-76.432a4 4 0 0 1 4 -4h16a4 4 0 0 1 4 4v76.432z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-13-1567"
                        ></path>
                      </g>
                      <text
                        x={"507.5"}
                        y={"111.568"}
                        fontSize={"11"}
                        fill={"#1F2421"}
                        textAnchor={"middle"}
                        fontWeight={"600"}
                        data-native-key="report-13-1568"
                      >
                        {ui.text("report-13-1569", "457")}
                      </text>
                      <text
                        x={"507.5"}
                        y={"216"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-13-1570"
                      >
                        {ui.text("report-13-1571", "Nov 26")}
                      </text>
                    </svg>
                  </div>
                  <div
                    className={ui.className("report-13-1572", "rc-table")}
                    hidden={true}
                    data-native-key="report-13-1572"
                  >
                    <table data-native-key="report-13-1573">
                      <thead data-native-key="report-13-1574">
                        <tr
                          data-native-key="report-13-1575"
                          onClick={(event) => ui.activate("report-13-1575", event)}
                        >
                          <th
                            className={ui.className("report-13-1576", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Month"}
                            aria-sort={"none"}
                            data-native-key="report-13-1576"
                            onClick={(event) => ui.activate("report-13-1576", event)}
                          >
                            {ui.text("report-13-1577", "Month")}
                          </th>
                          <th
                            className={ui.className("report-13-1578", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Visits"}
                            aria-sort={"none"}
                            data-native-key="report-13-1578"
                            onClick={(event) => ui.activate("report-13-1578", event)}
                          >
                            {ui.text("report-13-1579", "Visits")}
                          </th>
                        </tr>
                      </thead>
                      <tbody data-native-key="report-13-1580">
                        {ui.rows(
                          "report-13-1580",
                          <>
                            {ui.visible("report-13-1581") && (
                              <tr
                                data-native-key="report-13-1581"
                                onClick={(event) => ui.activate("report-13-1581", event)}
                              >
                                <td data-native-key="report-13-1582">
                                  {ui.text("report-13-1583", "Jun 26")}
                                </td>
                                <td data-native-key="report-13-1584">{ui.text("report-13-1585", "471")}</td>
                              </tr>
                            )}
                            {ui.visible("report-13-1586") && (
                              <tr
                                data-native-key="report-13-1586"
                                onClick={(event) => ui.activate("report-13-1586", event)}
                              >
                                <td data-native-key="report-13-1587">
                                  {ui.text("report-13-1588", "Jul 26")}
                                </td>
                                <td data-native-key="report-13-1589">{ui.text("report-13-1590", "495")}</td>
                              </tr>
                            )}
                            {ui.visible("report-13-1591") && (
                              <tr
                                data-native-key="report-13-1591"
                                onClick={(event) => ui.activate("report-13-1591", event)}
                              >
                                <td data-native-key="report-13-1592">
                                  {ui.text("report-13-1593", "Aug 26")}
                                </td>
                                <td data-native-key="report-13-1594">{ui.text("report-13-1595", "478")}</td>
                              </tr>
                            )}
                            {ui.visible("report-13-1596") && (
                              <tr
                                data-native-key="report-13-1596"
                                onClick={(event) => ui.activate("report-13-1596", event)}
                              >
                                <td data-native-key="report-13-1597">
                                  {ui.text("report-13-1598", "Sep 26")}
                                </td>
                                <td data-native-key="report-13-1599">{ui.text("report-13-1600", "471")}</td>
                              </tr>
                            )}
                            {ui.visible("report-13-1601") && (
                              <tr
                                data-native-key="report-13-1601"
                                onClick={(event) => ui.activate("report-13-1601", event)}
                              >
                                <td data-native-key="report-13-1602">
                                  {ui.text("report-13-1603", "Oct 26")}
                                </td>
                                <td data-native-key="report-13-1604">{ui.text("report-13-1605", "474")}</td>
                              </tr>
                            )}
                            {ui.visible("report-13-1606") && (
                              <tr
                                data-native-key="report-13-1606"
                                onClick={(event) => ui.activate("report-13-1606", event)}
                              >
                                <td data-native-key="report-13-1607">
                                  {ui.text("report-13-1608", "Nov 26")}
                                </td>
                                <td data-native-key="report-13-1609">{ui.text("report-13-1610", "457")}</td>
                              </tr>
                            )}
                          </>,
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
                {ui.text("report-13-1611", "\n    ")}
                <div
                  className={ui.className("report-13-1612", "rc-card v11box")}
                  data-chart={"outcome"}
                  style={{}}
                  data-native-key="report-13-1612"
                  onClick={(event) => ui.activate("report-13-1612", event)}
                >
                  {ui.text("report-13-1613", "\n  ")}
                  <div
                    className={ui.className("report-13-1614", "rc-h v11h")}
                    aria-expanded={"true"}
                    tabIndex={"0"}
                    data-native-key="report-13-1614"
                    onClick={(event) => ui.fold("report-13-1614", event)}
                  >
                    <div data-native-key="report-13-1615">
                      <h4
                        data-native-key="report-13-1616"
                        onClick={(event) => ui.fold("report-13-1616", event)}
                      >
                        {ui.text("report-13-1617", "Visit outcomes")}
                        <span
                          className={ui.className("report-13-1618", "mk")}
                          data-native-key="report-13-1618"
                        >
                          {ui.text("report-13-1619", "6")}
                        </span>
                      </h4>
                      <div className={ui.className("report-13-1620", "sub")} data-native-key="report-13-1620">
                        {ui.text("report-13-1621", "What engineers recorded at check-out")}
                      </div>
                    </div>
                    {ui.text("report-13-1622", "\n    ")}
                    <div
                      className={ui.className("report-13-1623", "rc-tools")}
                      data-native-key="report-13-1623"
                    >
                      <button
                        type={"button"}
                        data-view={"chart"}
                        className={ui.className("report-13-1624", "on")}
                        data-native-key="report-13-1624"
                        onClick={(event) => ui.activate("report-13-1624", event)}
                      >
                        {ui.text("report-13-1625", "Chart")}
                      </button>
                      <button
                        type={"button"}
                        data-view={"table"}
                        data-native-key="report-13-1626"
                        onClick={(event) => ui.activate("report-13-1626", event)}
                      >
                        {ui.text("report-13-1627", "Table")}
                      </button>
                      <button
                        type={"button"}
                        data-csv={""}
                        title={"Download this chart's data as CSV"}
                        data-native-key="report-13-1628"
                        onClick={(event) => ui.activate("report-13-1628", event)}
                      >
                        {ui.text("report-13-1629", "CSV")}
                      </button>
                    </div>
                    <button
                      type={"button"}
                      className={ui.className("report-13-1630", "v11chev")}
                      aria-label={"Fold or open this box"}
                      tabIndex={"-1"}
                      data-native-key="report-13-1630"
                      onClick={(event) => ui.activate("report-13-1630", event)}
                    ></button>
                  </div>
                  {ui.text("report-13-1631", "\n  ")}
                  <div className={ui.className("report-13-1632", "rc-plot")} data-native-key="report-13-1632">
                    <svg
                      viewBox={"0 0 560 336"}
                      width={"100%"}
                      role={"img"}
                      style={{ display: "block", overflow: "visible", fontFamily: "var(--font-body)" }}
                      data-native-key="report-13-1633"
                      onClick={(event) => ui.activate("report-13-1633", event)}
                    >
                      <g
                        className={ui.className("report-13-1634", "mk")}
                        tabIndex={"0"}
                        data-tv={"667"}
                        data-tn={"visits in the range"}
                        data-tt={"Refill / order booked"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-13-1634"
                        onClick={(event) => ui.activate("report-13-1634", event)}
                      >
                        <rect
                          x={"0"}
                          y={"3"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-13-1635"
                        ></rect>
                        <text
                          x={"0"}
                          y={"20"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-13-1636"
                        >
                          {ui.text("report-13-1637", "Refill / order booked")}
                        </text>
                        <path
                          d={"M160 6h206.77200000000002a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-206.77200000000002z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-13-1638"
                        ></path>
                        <text
                          x={"378.77200000000005"}
                          y={"20"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-13-1639"
                        >
                          {ui.text("report-13-1640", "667")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-13-1641", "mk")}
                        tabIndex={"0"}
                        data-tv={"569"}
                        data-tn={"visits in the range"}
                        data-tt={"Follow-up fixed"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-13-1641"
                        onClick={(event) => ui.activate("report-13-1641", event)}
                      >
                        <rect
                          x={"0"}
                          y={"33"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-13-1642"
                        ></rect>
                        <text
                          x={"0"}
                          y={"50"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-13-1643"
                        >
                          {ui.text("report-13-1644", "Follow-up fixed")}
                        </text>
                        <path
                          d={
                            "M160 36h175.80399999999997a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-175.80399999999997z"
                          }
                          fill={"#1B5E3F"}
                          data-native-key="report-13-1645"
                        ></path>
                        <text
                          x={"347.804"}
                          y={"50"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-13-1646"
                        >
                          {ui.text("report-13-1647", "569")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-13-1648", "mk")}
                        tabIndex={"0"}
                        data-tv={"430"}
                        data-tn={"visits in the range"}
                        data-tt={"Service check done"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-13-1648"
                        onClick={(event) => ui.activate("report-13-1648", event)}
                      >
                        <rect
                          x={"0"}
                          y={"63"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-13-1649"
                        ></rect>
                        <text
                          x={"0"}
                          y={"80"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-13-1650"
                        >
                          {ui.text("report-13-1651", "Service check done")}
                        </text>
                        <path
                          d={"M160 66h131.88a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-131.88z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-13-1652"
                        ></path>
                        <text
                          x={"303.88"}
                          y={"80"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-13-1653"
                        >
                          {ui.text("report-13-1654", "430")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-13-1655", "mk")}
                        tabIndex={"0"}
                        data-tv={"249"}
                        data-tn={"visits in the range"}
                        data-tt={"Interested"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-13-1655"
                        onClick={(event) => ui.activate("report-13-1655", event)}
                      >
                        <rect
                          x={"0"}
                          y={"93"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-13-1656"
                        ></rect>
                        <text
                          x={"0"}
                          y={"110"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-13-1657"
                        >
                          {ui.text("report-13-1658", "Interested")}
                        </text>
                        <path
                          d={"M160 96h74.684a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-74.684z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-13-1659"
                        ></path>
                        <text
                          x={"246.684"}
                          y={"110"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-13-1660"
                        >
                          {ui.text("report-13-1661", "249")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-13-1662", "mk")}
                        tabIndex={"0"}
                        data-tv={"243"}
                        data-tn={"visits in the range"}
                        data-tt={"Decision maker away"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-13-1662"
                        onClick={(event) => ui.activate("report-13-1662", event)}
                      >
                        <rect
                          x={"0"}
                          y={"123"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-13-1663"
                        ></rect>
                        <text
                          x={"0"}
                          y={"140"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-13-1664"
                        >
                          {ui.text("report-13-1665", "Decision maker away")}
                        </text>
                        <path
                          d={"M160 126h72.788a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-72.788z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-13-1666"
                        ></path>
                        <text
                          x={"244.788"}
                          y={"140"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-13-1667"
                        >
                          {ui.text("report-13-1668", "243")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-13-1669", "mk")}
                        tabIndex={"0"}
                        data-tv={"190"}
                        data-tn={"visits in the range"}
                        data-tt={"Complaint noted"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-13-1669"
                        onClick={(event) => ui.activate("report-13-1669", event)}
                      >
                        <rect
                          x={"0"}
                          y={"153"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-13-1670"
                        ></rect>
                        <text
                          x={"0"}
                          y={"170"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-13-1671"
                        >
                          {ui.text("report-13-1672", "Complaint noted")}
                        </text>
                        <path
                          d={"M160 156h56.04a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-56.04z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-13-1673"
                        ></path>
                        <text
                          x={"228.04"}
                          y={"170"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-13-1674"
                        >
                          {ui.text("report-13-1675", "190")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-13-1676", "mk")}
                        tabIndex={"0"}
                        data-tv={"159"}
                        data-tn={"visits in the range"}
                        data-tt={"Not interested"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-13-1676"
                        onClick={(event) => ui.activate("report-13-1676", event)}
                      >
                        <rect
                          x={"0"}
                          y={"183"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-13-1677"
                        ></rect>
                        <text
                          x={"0"}
                          y={"200"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-13-1678"
                        >
                          {ui.text("report-13-1679", "Not interested")}
                        </text>
                        <path
                          d={"M160 186h46.244a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-46.244z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-13-1680"
                        ></path>
                        <text
                          x={"218.244"}
                          y={"200"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-13-1681"
                        >
                          {ui.text("report-13-1682", "159")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-13-1683", "mk")}
                        tabIndex={"0"}
                        data-tv={"131"}
                        data-tn={"visits in the range"}
                        data-tt={"Asked for proposal"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-13-1683"
                        onClick={(event) => ui.activate("report-13-1683", event)}
                      >
                        <rect
                          x={"0"}
                          y={"213"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-13-1684"
                        ></rect>
                        <text
                          x={"0"}
                          y={"230"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-13-1685"
                        >
                          {ui.text("report-13-1686", "Asked for proposal")}
                        </text>
                        <path
                          d={"M160 216h37.396a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-37.396z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-13-1687"
                        ></path>
                        <text
                          x={"209.39600000000002"}
                          y={"230"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-13-1688"
                        >
                          {ui.text("report-13-1689", "131")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-13-1690", "mk")}
                        tabIndex={"0"}
                        data-tv={"95"}
                        data-tn={"visits in the range"}
                        data-tt={"Quote shared"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-13-1690"
                        onClick={(event) => ui.activate("report-13-1690", event)}
                      >
                        <rect
                          x={"0"}
                          y={"243"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-13-1691"
                        ></rect>
                        <text
                          x={"0"}
                          y={"260"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-13-1692"
                        >
                          {ui.text("report-13-1693", "Quote shared")}
                        </text>
                        <path
                          d={"M160 246h26.02a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-26.02z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-13-1694"
                        ></path>
                        <text
                          x={"198.02"}
                          y={"260"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-13-1695"
                        >
                          {ui.text("report-13-1696", "95")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-13-1697", "mk")}
                        tabIndex={"0"}
                        data-tv={"90"}
                        data-tn={"visits in the range"}
                        data-tt={"Trial agreed"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-13-1697"
                        onClick={(event) => ui.activate("report-13-1697", event)}
                      >
                        <rect
                          x={"0"}
                          y={"273"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-13-1698"
                        ></rect>
                        <text
                          x={"0"}
                          y={"290"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-13-1699"
                        >
                          {ui.text("report-13-1700", "Trial agreed")}
                        </text>
                        <path
                          d={
                            "M160 276h24.439999999999998a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-24.439999999999998z"
                          }
                          fill={"#1B5E3F"}
                          data-native-key="report-13-1701"
                        ></path>
                        <text
                          x={"196.44"}
                          y={"290"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-13-1702"
                        >
                          {ui.text("report-13-1703", "90")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-13-1704", "mk")}
                        tabIndex={"0"}
                        data-tv={"23"}
                        data-tn={"visits in the range"}
                        data-tt={"Price negotiated"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-13-1704"
                        onClick={(event) => ui.activate("report-13-1704", event)}
                      >
                        <rect
                          x={"0"}
                          y={"303"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-13-1705"
                        ></rect>
                        <text
                          x={"0"}
                          y={"320"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-13-1706"
                        >
                          {ui.text("report-13-1707", "Price negotiated")}
                        </text>
                        <path
                          d={
                            "M160 306h3.634a3.634 3.634 0 0 1 3.634 3.634v10.732a3.634 3.634 0 0 1 -3.634 3.634h-3.634z"
                          }
                          fill={"#1B5E3F"}
                          data-native-key="report-13-1708"
                        ></path>
                        <text
                          x={"175.268"}
                          y={"320"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-13-1709"
                        >
                          {ui.text("report-13-1710", "23")}
                        </text>
                      </g>
                    </svg>
                  </div>
                  <div
                    className={ui.className("report-13-1711", "rc-table")}
                    hidden={true}
                    data-native-key="report-13-1711"
                  >
                    <table data-native-key="report-13-1712">
                      <thead data-native-key="report-13-1713">
                        <tr
                          data-native-key="report-13-1714"
                          onClick={(event) => ui.activate("report-13-1714", event)}
                        >
                          <th
                            className={ui.className("report-13-1715", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Visit outcome"}
                            aria-sort={"none"}
                            data-native-key="report-13-1715"
                            onClick={(event) => ui.activate("report-13-1715", event)}
                          >
                            {ui.text("report-13-1716", "Visit outcome")}
                          </th>
                          <th
                            className={ui.className("report-13-1717", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Visits"}
                            aria-sort={"none"}
                            data-native-key="report-13-1717"
                            onClick={(event) => ui.activate("report-13-1717", event)}
                          >
                            {ui.text("report-13-1718", "Visits")}
                          </th>
                        </tr>
                      </thead>
                      <tbody data-native-key="report-13-1719">
                        {ui.rows(
                          "report-13-1719",
                          <>
                            {ui.visible("report-13-1720") && (
                              <tr
                                data-native-key="report-13-1720"
                                onClick={(event) => ui.activate("report-13-1720", event)}
                              >
                                <td data-native-key="report-13-1721">
                                  {ui.text("report-13-1722", "Refill / order booked")}
                                </td>
                                <td data-native-key="report-13-1723">{ui.text("report-13-1724", "667")}</td>
                              </tr>
                            )}
                            {ui.visible("report-13-1725") && (
                              <tr
                                data-native-key="report-13-1725"
                                onClick={(event) => ui.activate("report-13-1725", event)}
                              >
                                <td data-native-key="report-13-1726">
                                  {ui.text("report-13-1727", "Follow-up fixed")}
                                </td>
                                <td data-native-key="report-13-1728">{ui.text("report-13-1729", "569")}</td>
                              </tr>
                            )}
                            {ui.visible("report-13-1730") && (
                              <tr
                                data-native-key="report-13-1730"
                                onClick={(event) => ui.activate("report-13-1730", event)}
                              >
                                <td data-native-key="report-13-1731">
                                  {ui.text("report-13-1732", "Service check done")}
                                </td>
                                <td data-native-key="report-13-1733">{ui.text("report-13-1734", "430")}</td>
                              </tr>
                            )}
                            {ui.visible("report-13-1735") && (
                              <tr
                                data-native-key="report-13-1735"
                                onClick={(event) => ui.activate("report-13-1735", event)}
                              >
                                <td data-native-key="report-13-1736">
                                  {ui.text("report-13-1737", "Interested")}
                                </td>
                                <td data-native-key="report-13-1738">{ui.text("report-13-1739", "249")}</td>
                              </tr>
                            )}
                            {ui.visible("report-13-1740") && (
                              <tr
                                data-native-key="report-13-1740"
                                onClick={(event) => ui.activate("report-13-1740", event)}
                              >
                                <td data-native-key="report-13-1741">
                                  {ui.text("report-13-1742", "Decision maker away")}
                                </td>
                                <td data-native-key="report-13-1743">{ui.text("report-13-1744", "243")}</td>
                              </tr>
                            )}
                            {ui.visible("report-13-1745") && (
                              <tr
                                data-native-key="report-13-1745"
                                onClick={(event) => ui.activate("report-13-1745", event)}
                              >
                                <td data-native-key="report-13-1746">
                                  {ui.text("report-13-1747", "Complaint noted")}
                                </td>
                                <td data-native-key="report-13-1748">{ui.text("report-13-1749", "190")}</td>
                              </tr>
                            )}
                            {ui.visible("report-13-1750") && (
                              <tr
                                data-native-key="report-13-1750"
                                onClick={(event) => ui.activate("report-13-1750", event)}
                              >
                                <td data-native-key="report-13-1751">
                                  {ui.text("report-13-1752", "Not interested")}
                                </td>
                                <td data-native-key="report-13-1753">{ui.text("report-13-1754", "159")}</td>
                              </tr>
                            )}
                            {ui.visible("report-13-1755") && (
                              <tr
                                data-native-key="report-13-1755"
                                onClick={(event) => ui.activate("report-13-1755", event)}
                              >
                                <td data-native-key="report-13-1756">
                                  {ui.text("report-13-1757", "Asked for proposal")}
                                </td>
                                <td data-native-key="report-13-1758">{ui.text("report-13-1759", "131")}</td>
                              </tr>
                            )}
                            {ui.visible("report-13-1760") && (
                              <tr
                                data-native-key="report-13-1760"
                                onClick={(event) => ui.activate("report-13-1760", event)}
                              >
                                <td data-native-key="report-13-1761">
                                  {ui.text("report-13-1762", "Quote shared")}
                                </td>
                                <td data-native-key="report-13-1763">{ui.text("report-13-1764", "95")}</td>
                              </tr>
                            )}
                            {ui.visible("report-13-1765") && (
                              <tr
                                data-native-key="report-13-1765"
                                onClick={(event) => ui.activate("report-13-1765", event)}
                              >
                                <td data-native-key="report-13-1766">
                                  {ui.text("report-13-1767", "Trial agreed")}
                                </td>
                                <td data-native-key="report-13-1768">{ui.text("report-13-1769", "90")}</td>
                              </tr>
                            )}
                            {ui.visible("report-13-1770") && (
                              <tr
                                data-native-key="report-13-1770"
                                onClick={(event) => ui.activate("report-13-1770", event)}
                              >
                                <td data-native-key="report-13-1771">
                                  {ui.text("report-13-1772", "Price negotiated")}
                                </td>
                                <td data-native-key="report-13-1773">{ui.text("report-13-1774", "23")}</td>
                              </tr>
                            )}
                          </>,
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
                {ui.text("report-13-1775", "\n    ")}
                <div
                  className={ui.className("report-13-1776", "rc-card v11box")}
                  data-chart={"engineer"}
                  style={{}}
                  data-native-key="report-13-1776"
                  onClick={(event) => ui.activate("report-13-1776", event)}
                >
                  {ui.text("report-13-1777", "\n  ")}
                  <div
                    className={ui.className("report-13-1778", "rc-h v11h")}
                    aria-expanded={"true"}
                    tabIndex={"0"}
                    data-native-key="report-13-1778"
                    onClick={(event) => ui.fold("report-13-1778", event)}
                  >
                    <div data-native-key="report-13-1779">
                      <h4
                        data-native-key="report-13-1780"
                        onClick={(event) => ui.fold("report-13-1780", event)}
                      >
                        {ui.text("report-13-1781", "Visits by engineer")}
                        <span
                          className={ui.className("report-13-1782", "mk")}
                          data-native-key="report-13-1782"
                        >
                          {ui.text("report-13-1783", "6")}
                        </span>
                      </h4>
                      <div className={ui.className("report-13-1784", "sub")} data-native-key="report-13-1784">
                        {ui.text(
                          "report-13-1785",
                          "With the share of check-ins made inside the 200 m site radius",
                        )}
                      </div>
                    </div>
                    {ui.text("report-13-1786", "\n    ")}
                    <div
                      className={ui.className("report-13-1787", "rc-tools")}
                      data-native-key="report-13-1787"
                    >
                      <button
                        type={"button"}
                        data-view={"chart"}
                        className={ui.className("report-13-1788", "on")}
                        data-native-key="report-13-1788"
                        onClick={(event) => ui.activate("report-13-1788", event)}
                      >
                        {ui.text("report-13-1789", "Chart")}
                      </button>
                      <button
                        type={"button"}
                        data-view={"table"}
                        data-native-key="report-13-1790"
                        onClick={(event) => ui.activate("report-13-1790", event)}
                      >
                        {ui.text("report-13-1791", "Table")}
                      </button>
                      <button
                        type={"button"}
                        data-csv={""}
                        title={"Download this chart's data as CSV"}
                        data-native-key="report-13-1792"
                        onClick={(event) => ui.activate("report-13-1792", event)}
                      >
                        {ui.text("report-13-1793", "CSV")}
                      </button>
                    </div>
                    <button
                      type={"button"}
                      className={ui.className("report-13-1794", "v11chev")}
                      aria-label={"Fold or open this box"}
                      tabIndex={"-1"}
                      data-native-key="report-13-1794"
                      onClick={(event) => ui.activate("report-13-1794", event)}
                    ></button>
                  </div>
                  {ui.text("report-13-1795", "\n  ")}
                  <div className={ui.className("report-13-1796", "rc-plot")} data-native-key="report-13-1796">
                    <svg
                      viewBox={"0 0 560 186"}
                      width={"100%"}
                      role={"img"}
                      style={{ display: "block", overflow: "visible", fontFamily: "var(--font-body)" }}
                      data-native-key="report-13-1797"
                      onClick={(event) => ui.activate("report-13-1797", event)}
                    >
                      <g
                        className={ui.className("report-13-1798", "mk")}
                        tabIndex={"0"}
                        data-tv={"528"}
                        data-tn={"87 % of site check-ins inside the 200 m radius (432 of 495)"}
                        data-tt={"Akshay"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-13-1798"
                        onClick={(event) => ui.activate("report-13-1798", event)}
                      >
                        <rect
                          x={"0"}
                          y={"3"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-13-1799"
                        ></rect>
                        <text
                          x={"0"}
                          y={"20"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-13-1800"
                        >
                          {ui.text("report-13-1801", "Akshay")}
                        </text>
                        <path
                          d={"M130 6h101.60000000000001a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-101.60000000000001z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-13-1802"
                        ></path>
                        <text
                          x={"243.60000000000002"}
                          y={"20"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-13-1803"
                        >
                          {ui.text("report-13-1804", "528 visits")}
                        </text>
                        <text
                          x={"319.6"}
                          y={"20"}
                          fontSize={"10.5"}
                          fill={"#8A847C"}
                          textAnchor={"start"}
                          data-native-key="report-13-1805"
                        >
                          {ui.text("report-13-1806", "· 87 % of check-ins inside radius")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-13-1807", "mk")}
                        tabIndex={"0"}
                        data-tv={"519"}
                        data-tn={"90 % of site check-ins inside the 200 m radius (433 of 479)"}
                        data-tt={"Sneha Verma"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-13-1807"
                        onClick={(event) => ui.activate("report-13-1807", event)}
                      >
                        <rect
                          x={"0"}
                          y={"33"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-13-1808"
                        ></rect>
                        <text
                          x={"0"}
                          y={"50"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-13-1809"
                        >
                          {ui.text("report-13-1810", "Sneha Verma")}
                        </text>
                        <path
                          d={"M130 36h99.8a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-99.8z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-13-1811"
                        ></path>
                        <text
                          x={"241.8"}
                          y={"50"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-13-1812"
                        >
                          {ui.text("report-13-1813", "519 visits")}
                        </text>
                        <text
                          x={"317.8"}
                          y={"50"}
                          fontSize={"10.5"}
                          fill={"#8A847C"}
                          textAnchor={"start"}
                          data-native-key="report-13-1814"
                        >
                          {ui.text("report-13-1815", "· 90 % of check-ins inside radius")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-13-1816", "mk")}
                        tabIndex={"0"}
                        data-tv={"511"}
                        data-tn={"87 % of site check-ins inside the 200 m radius (401 of 462)"}
                        data-tt={"Ravi Kumar"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-13-1816"
                        onClick={(event) => ui.activate("report-13-1816", event)}
                      >
                        <rect
                          x={"0"}
                          y={"63"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-13-1817"
                        ></rect>
                        <text
                          x={"0"}
                          y={"80"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-13-1818"
                        >
                          {ui.text("report-13-1819", "Ravi Kumar")}
                        </text>
                        <path
                          d={"M130 66h98.2a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-98.2z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-13-1820"
                        ></path>
                        <text
                          x={"240.2"}
                          y={"80"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-13-1821"
                        >
                          {ui.text("report-13-1822", "511 visits")}
                        </text>
                        <text
                          x={"316.2"}
                          y={"80"}
                          fontSize={"10.5"}
                          fill={"#8A847C"}
                          textAnchor={"start"}
                          data-native-key="report-13-1823"
                        >
                          {ui.text("report-13-1824", "· 87 % of check-ins inside radius")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-13-1825", "mk")}
                        tabIndex={"0"}
                        data-tv={"507"}
                        data-tn={"85 % of site check-ins inside the 200 m radius (401 of 474)"}
                        data-tt={"Priya"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-13-1825"
                        onClick={(event) => ui.activate("report-13-1825", event)}
                      >
                        <rect
                          x={"0"}
                          y={"93"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-13-1826"
                        ></rect>
                        <text
                          x={"0"}
                          y={"110"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-13-1827"
                        >
                          {ui.text("report-13-1828", "Priya")}
                        </text>
                        <path
                          d={"M130 96h97.4a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-97.4z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-13-1829"
                        ></path>
                        <text
                          x={"239.4"}
                          y={"110"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-13-1830"
                        >
                          {ui.text("report-13-1831", "507 visits")}
                        </text>
                        <text
                          x={"315.4"}
                          y={"110"}
                          fontSize={"10.5"}
                          fill={"#8A847C"}
                          textAnchor={"start"}
                          data-native-key="report-13-1832"
                        >
                          {ui.text("report-13-1833", "· 85 % of check-ins inside radius")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-13-1834", "mk")}
                        tabIndex={"0"}
                        data-tv={"487"}
                        data-tn={"87 % of site check-ins inside the 200 m radius (398 of 456)"}
                        data-tt={"Amit Patil"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-13-1834"
                        onClick={(event) => ui.activate("report-13-1834", event)}
                      >
                        <rect
                          x={"0"}
                          y={"123"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-13-1835"
                        ></rect>
                        <text
                          x={"0"}
                          y={"140"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-13-1836"
                        >
                          {ui.text("report-13-1837", "Amit Patil")}
                        </text>
                        <path
                          d={"M130 126h93.39999999999999a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-93.39999999999999z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-13-1838"
                        ></path>
                        <text
                          x={"235.39999999999998"}
                          y={"140"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-13-1839"
                        >
                          {ui.text("report-13-1840", "487 visits")}
                        </text>
                        <text
                          x={"311.4"}
                          y={"140"}
                          fontSize={"10.5"}
                          fill={"#8A847C"}
                          textAnchor={"start"}
                          data-native-key="report-13-1841"
                        >
                          {ui.text("report-13-1842", "· 87 % of check-ins inside radius")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-13-1843", "mk")}
                        tabIndex={"0"}
                        data-tv={"294"}
                        data-tn={"86 % of site check-ins inside the 200 m radius (227 of 264)"}
                        data-tt={"Anil"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-13-1843"
                        onClick={(event) => ui.activate("report-13-1843", event)}
                      >
                        <rect
                          x={"0"}
                          y={"153"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-13-1844"
                        ></rect>
                        <text
                          x={"0"}
                          y={"170"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-13-1845"
                        >
                          {ui.text("report-13-1846", "Anil")}
                        </text>
                        <path
                          d={"M130 156h54.8a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-54.8z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-13-1847"
                        ></path>
                        <text
                          x={"196.8"}
                          y={"170"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-13-1848"
                        >
                          {ui.text("report-13-1849", "294 visits")}
                        </text>
                        <text
                          x={"272.8"}
                          y={"170"}
                          fontSize={"10.5"}
                          fill={"#8A847C"}
                          textAnchor={"start"}
                          data-native-key="report-13-1850"
                        >
                          {ui.text("report-13-1851", "· 86 % of check-ins inside radius")}
                        </text>
                      </g>
                    </svg>
                  </div>
                  <div
                    className={ui.className("report-13-1852", "rc-table")}
                    hidden={true}
                    data-native-key="report-13-1852"
                  >
                    <table data-native-key="report-13-1853">
                      <thead data-native-key="report-13-1854">
                        <tr
                          data-native-key="report-13-1855"
                          onClick={(event) => ui.activate("report-13-1855", event)}
                        >
                          <th
                            className={ui.className("report-13-1856", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Engineer"}
                            aria-sort={"none"}
                            data-native-key="report-13-1856"
                            onClick={(event) => ui.activate("report-13-1856", event)}
                          >
                            {ui.text("report-13-1857", "Engineer")}
                          </th>
                          <th
                            className={ui.className("report-13-1858", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Visits"}
                            aria-sort={"none"}
                            data-native-key="report-13-1858"
                            onClick={(event) => ui.activate("report-13-1858", event)}
                          >
                            {ui.text("report-13-1859", "Visits")}
                          </th>
                          <th
                            className={ui.className("report-13-1860", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Site check-ins inside 200 m"}
                            aria-sort={"none"}
                            data-native-key="report-13-1860"
                            onClick={(event) => ui.activate("report-13-1860", event)}
                          >
                            {ui.text("report-13-1861", "Site check-ins inside 200 m")}
                          </th>
                        </tr>
                      </thead>
                      <tbody data-native-key="report-13-1862">
                        {ui.rows(
                          "report-13-1862",
                          <>
                            {ui.visible("report-13-1863") && (
                              <tr
                                data-native-key="report-13-1863"
                                onClick={(event) => ui.activate("report-13-1863", event)}
                              >
                                <td data-native-key="report-13-1864">
                                  {ui.text("report-13-1865", "Akshay")}
                                </td>
                                <td data-native-key="report-13-1866">{ui.text("report-13-1867", "528")}</td>
                                <td data-native-key="report-13-1868">
                                  {ui.text("report-13-1869", "87 % of check-ins inside radius")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-13-1870") && (
                              <tr
                                data-native-key="report-13-1870"
                                onClick={(event) => ui.activate("report-13-1870", event)}
                              >
                                <td data-native-key="report-13-1871">
                                  {ui.text("report-13-1872", "Sneha Verma")}
                                </td>
                                <td data-native-key="report-13-1873">{ui.text("report-13-1874", "519")}</td>
                                <td data-native-key="report-13-1875">
                                  {ui.text("report-13-1876", "90 % of check-ins inside radius")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-13-1877") && (
                              <tr
                                data-native-key="report-13-1877"
                                onClick={(event) => ui.activate("report-13-1877", event)}
                              >
                                <td data-native-key="report-13-1878">
                                  {ui.text("report-13-1879", "Ravi Kumar")}
                                </td>
                                <td data-native-key="report-13-1880">{ui.text("report-13-1881", "511")}</td>
                                <td data-native-key="report-13-1882">
                                  {ui.text("report-13-1883", "87 % of check-ins inside radius")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-13-1884") && (
                              <tr
                                data-native-key="report-13-1884"
                                onClick={(event) => ui.activate("report-13-1884", event)}
                              >
                                <td data-native-key="report-13-1885">{ui.text("report-13-1886", "Priya")}</td>
                                <td data-native-key="report-13-1887">{ui.text("report-13-1888", "507")}</td>
                                <td data-native-key="report-13-1889">
                                  {ui.text("report-13-1890", "85 % of check-ins inside radius")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-13-1891") && (
                              <tr
                                data-native-key="report-13-1891"
                                onClick={(event) => ui.activate("report-13-1891", event)}
                              >
                                <td data-native-key="report-13-1892">
                                  {ui.text("report-13-1893", "Amit Patil")}
                                </td>
                                <td data-native-key="report-13-1894">{ui.text("report-13-1895", "487")}</td>
                                <td data-native-key="report-13-1896">
                                  {ui.text("report-13-1897", "87 % of check-ins inside radius")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-13-1898") && (
                              <tr
                                data-native-key="report-13-1898"
                                onClick={(event) => ui.activate("report-13-1898", event)}
                              >
                                <td data-native-key="report-13-1899">{ui.text("report-13-1900", "Anil")}</td>
                                <td data-native-key="report-13-1901">{ui.text("report-13-1902", "294")}</td>
                                <td data-native-key="report-13-1903">
                                  {ui.text("report-13-1904", "86 % of check-ins inside radius")}
                                </td>
                              </tr>
                            )}
                          </>,
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
                {ui.text("report-13-1905", "\n    ")}
                <div
                  className={ui.className("report-13-1906", "rc-card v11box")}
                  data-chart={"heat"}
                  style={{}}
                  data-native-key="report-13-1906"
                  onClick={(event) => ui.activate("report-13-1906", event)}
                >
                  {ui.text("report-13-1907", "\n  ")}
                  <div
                    className={ui.className("report-13-1908", "rc-h v11h")}
                    aria-expanded={"true"}
                    tabIndex={"0"}
                    data-native-key="report-13-1908"
                    onClick={(event) => ui.fold("report-13-1908", event)}
                  >
                    <div data-native-key="report-13-1909">
                      <h4
                        data-native-key="report-13-1910"
                        onClick={(event) => ui.fold("report-13-1910", event)}
                      >
                        {ui.text("report-13-1911", "When visits happen")}
                        <span
                          className={ui.className("report-13-1912", "mk")}
                          data-native-key="report-13-1912"
                        >
                          {ui.text("report-13-1913", "6")}
                        </span>
                      </h4>
                      <div className={ui.className("report-13-1914", "sub")} data-native-key="report-13-1914">
                        {ui.text("report-13-1915", "Visits by weekday and time of day")}
                      </div>
                    </div>
                    {ui.text("report-13-1916", "\n    ")}
                    <div
                      className={ui.className("report-13-1917", "rc-tools")}
                      data-native-key="report-13-1917"
                    >
                      <button
                        type={"button"}
                        data-view={"chart"}
                        className={ui.className("report-13-1918", "on")}
                        data-native-key="report-13-1918"
                        onClick={(event) => ui.activate("report-13-1918", event)}
                      >
                        {ui.text("report-13-1919", "Chart")}
                      </button>
                      <button
                        type={"button"}
                        data-view={"table"}
                        data-native-key="report-13-1920"
                        onClick={(event) => ui.activate("report-13-1920", event)}
                      >
                        {ui.text("report-13-1921", "Table")}
                      </button>
                      <button
                        type={"button"}
                        data-csv={""}
                        title={"Download this chart's data as CSV"}
                        data-native-key="report-13-1922"
                        onClick={(event) => ui.activate("report-13-1922", event)}
                      >
                        {ui.text("report-13-1923", "CSV")}
                      </button>
                    </div>
                    <button
                      type={"button"}
                      className={ui.className("report-13-1924", "v11chev")}
                      aria-label={"Fold or open this box"}
                      tabIndex={"-1"}
                      data-native-key="report-13-1924"
                      onClick={(event) => ui.activate("report-13-1924", event)}
                    ></button>
                  </div>
                  {ui.text("report-13-1925", "\n  ")}
                  <div className={ui.className("report-13-1926", "rc-plot")} data-native-key="report-13-1926">
                    <svg
                      viewBox={"0 0 560 220"}
                      width={"100%"}
                      role={"img"}
                      style={{ display: "block", overflow: "visible", fontFamily: "var(--font-body)" }}
                      data-native-key="report-13-1927"
                      onClick={(event) => ui.activate("report-13-1927", event)}
                    >
                      <text
                        x={"95.6"}
                        y={"12"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-13-1928"
                      >
                        {ui.text("report-13-1929", "8–10")}
                      </text>
                      <text
                        x={"198.79999999999998"}
                        y={"12"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-13-1930"
                      >
                        {ui.text("report-13-1931", "10–12")}
                      </text>
                      <text
                        x={"302"}
                        y={"12"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-13-1932"
                      >
                        {ui.text("report-13-1933", "12–2")}
                      </text>
                      <text
                        x={"405.20000000000005"}
                        y={"12"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-13-1934"
                      >
                        {ui.text("report-13-1935", "2–4")}
                      </text>
                      <text
                        x={"508.40000000000003"}
                        y={"12"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-13-1936"
                      >
                        {ui.text("report-13-1937", "4–6")}
                      </text>
                      <text
                        x={"0"}
                        y={"42"}
                        fontSize={"11.5"}
                        fill={"#1F2421"}
                        textAnchor={"start"}
                        data-native-key="report-13-1938"
                      >
                        {ui.text("report-13-1939", "Mon")}
                      </text>
                      <g
                        className={ui.className("report-13-1940", "mk")}
                        tabIndex={"0"}
                        data-tv={"30 visits"}
                        data-tn={"8–10 h"}
                        data-tt={"Mon"}
                        data-tc={"#c3dccf"}
                        data-native-key="report-13-1940"
                        onClick={(event) => ui.activate("report-13-1940", event)}
                      >
                        <rect
                          x={"45"}
                          y={"23"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#c3dccf"}
                          data-native-key="report-13-1941"
                        ></rect>
                        <text
                          x={"95.6"}
                          y={"42"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-13-1942"
                        >
                          {ui.text("report-13-1943", "30")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-13-1944", "mk")}
                        tabIndex={"0"}
                        data-tv={"237 visits"}
                        data-tn={"10–12 h"}
                        data-tt={"Mon"}
                        data-tc={"#0f3d27"}
                        data-native-key="report-13-1944"
                        onClick={(event) => ui.activate("report-13-1944", event)}
                      >
                        <rect
                          x={"148.2"}
                          y={"23"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#0f3d27"}
                          data-native-key="report-13-1945"
                        ></rect>
                        <text
                          x={"198.79999999999998"}
                          y={"42"}
                          fontSize={"11"}
                          fill={"#fff"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-13-1946"
                        >
                          {ui.text("report-13-1947", "237")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-13-1948", "mk")}
                        tabIndex={"0"}
                        data-tv={"150 visits"}
                        data-tn={"12–2 h"}
                        data-tt={"Mon"}
                        data-tc={"#3f8663"}
                        data-native-key="report-13-1948"
                        onClick={(event) => ui.activate("report-13-1948", event)}
                      >
                        <rect
                          x={"251.4"}
                          y={"23"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#3f8663"}
                          data-native-key="report-13-1949"
                        ></rect>
                        <text
                          x={"302"}
                          y={"42"}
                          fontSize={"11"}
                          fill={"#fff"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-13-1950"
                        >
                          {ui.text("report-13-1951", "150")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-13-1952", "mk")}
                        tabIndex={"0"}
                        data-tv={"69 visits"}
                        data-tn={"2–4 h"}
                        data-tt={"Mon"}
                        data-tc={"#98c2ab"}
                        data-native-key="report-13-1952"
                        onClick={(event) => ui.activate("report-13-1952", event)}
                      >
                        <rect
                          x={"354.6"}
                          y={"23"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#98c2ab"}
                          data-native-key="report-13-1953"
                        ></rect>
                        <text
                          x={"405.20000000000005"}
                          y={"42"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-13-1954"
                        >
                          {ui.text("report-13-1955", "69")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-13-1956", "mk")}
                        tabIndex={"0"}
                        data-tv={"0 visits"}
                        data-tn={"4–6 h"}
                        data-tt={"Mon"}
                        data-tc={"#e6efea"}
                        data-native-key="report-13-1956"
                        onClick={(event) => ui.activate("report-13-1956", event)}
                      >
                        <rect
                          x={"457.8"}
                          y={"23"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#e6efea"}
                          data-native-key="report-13-1957"
                        ></rect>
                        <text
                          x={"508.40000000000003"}
                          y={"42"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-13-1958"
                        >
                          {ui.text("report-13-1959", "0")}
                        </text>
                      </g>
                      <text
                        x={"0"}
                        y={"74"}
                        fontSize={"11.5"}
                        fill={"#1F2421"}
                        textAnchor={"start"}
                        data-native-key="report-13-1960"
                      >
                        {ui.text("report-13-1961", "Tue")}
                      </text>
                      <g
                        className={ui.className("report-13-1962", "mk")}
                        tabIndex={"0"}
                        data-tv={"25 visits"}
                        data-tn={"8–10 h"}
                        data-tt={"Tue"}
                        data-tc={"#c3dccf"}
                        data-native-key="report-13-1962"
                        onClick={(event) => ui.activate("report-13-1962", event)}
                      >
                        <rect
                          x={"45"}
                          y={"55"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#c3dccf"}
                          data-native-key="report-13-1963"
                        ></rect>
                        <text
                          x={"95.6"}
                          y={"74"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-13-1964"
                        >
                          {ui.text("report-13-1965", "25")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-13-1966", "mk")}
                        tabIndex={"0"}
                        data-tv={"236 visits"}
                        data-tn={"10–12 h"}
                        data-tt={"Tue"}
                        data-tc={"#0f3d27"}
                        data-native-key="report-13-1966"
                        onClick={(event) => ui.activate("report-13-1966", event)}
                      >
                        <rect
                          x={"148.2"}
                          y={"55"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#0f3d27"}
                          data-native-key="report-13-1967"
                        ></rect>
                        <text
                          x={"198.79999999999998"}
                          y={"74"}
                          fontSize={"11"}
                          fill={"#fff"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-13-1968"
                        >
                          {ui.text("report-13-1969", "236")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-13-1970", "mk")}
                        tabIndex={"0"}
                        data-tv={"148 visits"}
                        data-tn={"12–2 h"}
                        data-tt={"Tue"}
                        data-tc={"#3f8663"}
                        data-native-key="report-13-1970"
                        onClick={(event) => ui.activate("report-13-1970", event)}
                      >
                        <rect
                          x={"251.4"}
                          y={"55"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#3f8663"}
                          data-native-key="report-13-1971"
                        ></rect>
                        <text
                          x={"302"}
                          y={"74"}
                          fontSize={"11"}
                          fill={"#fff"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-13-1972"
                        >
                          {ui.text("report-13-1973", "148")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-13-1974", "mk")}
                        tabIndex={"0"}
                        data-tv={"58 visits"}
                        data-tn={"2–4 h"}
                        data-tt={"Tue"}
                        data-tc={"#98c2ab"}
                        data-native-key="report-13-1974"
                        onClick={(event) => ui.activate("report-13-1974", event)}
                      >
                        <rect
                          x={"354.6"}
                          y={"55"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#98c2ab"}
                          data-native-key="report-13-1975"
                        ></rect>
                        <text
                          x={"405.20000000000005"}
                          y={"74"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-13-1976"
                        >
                          {ui.text("report-13-1977", "58")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-13-1978", "mk")}
                        tabIndex={"0"}
                        data-tv={"1 visits"}
                        data-tn={"4–6 h"}
                        data-tt={"Tue"}
                        data-tc={"#c3dccf"}
                        data-native-key="report-13-1978"
                        onClick={(event) => ui.activate("report-13-1978", event)}
                      >
                        <rect
                          x={"457.8"}
                          y={"55"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#c3dccf"}
                          data-native-key="report-13-1979"
                        ></rect>
                        <text
                          x={"508.40000000000003"}
                          y={"74"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-13-1980"
                        >
                          {ui.text("report-13-1981", "1")}
                        </text>
                      </g>
                      <text
                        x={"0"}
                        y={"106"}
                        fontSize={"11.5"}
                        fill={"#1F2421"}
                        textAnchor={"start"}
                        data-native-key="report-13-1982"
                      >
                        {ui.text("report-13-1983", "Wed")}
                      </text>
                      <g
                        className={ui.className("report-13-1984", "mk")}
                        tabIndex={"0"}
                        data-tv={"28 visits"}
                        data-tn={"8–10 h"}
                        data-tt={"Wed"}
                        data-tc={"#c3dccf"}
                        data-native-key="report-13-1984"
                        onClick={(event) => ui.activate("report-13-1984", event)}
                      >
                        <rect
                          x={"45"}
                          y={"87"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#c3dccf"}
                          data-native-key="report-13-1985"
                        ></rect>
                        <text
                          x={"95.6"}
                          y={"106"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-13-1986"
                        >
                          {ui.text("report-13-1987", "28")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-13-1988", "mk")}
                        tabIndex={"0"}
                        data-tv={"235 visits"}
                        data-tn={"10–12 h"}
                        data-tt={"Wed"}
                        data-tc={"#0f3d27"}
                        data-native-key="report-13-1988"
                        onClick={(event) => ui.activate("report-13-1988", event)}
                      >
                        <rect
                          x={"148.2"}
                          y={"87"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#0f3d27"}
                          data-native-key="report-13-1989"
                        ></rect>
                        <text
                          x={"198.79999999999998"}
                          y={"106"}
                          fontSize={"11"}
                          fill={"#fff"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-13-1990"
                        >
                          {ui.text("report-13-1991", "235")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-13-1992", "mk")}
                        tabIndex={"0"}
                        data-tv={"153 visits"}
                        data-tn={"12–2 h"}
                        data-tt={"Wed"}
                        data-tc={"#3f8663"}
                        data-native-key="report-13-1992"
                        onClick={(event) => ui.activate("report-13-1992", event)}
                      >
                        <rect
                          x={"251.4"}
                          y={"87"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#3f8663"}
                          data-native-key="report-13-1993"
                        ></rect>
                        <text
                          x={"302"}
                          y={"106"}
                          fontSize={"11"}
                          fill={"#fff"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-13-1994"
                        >
                          {ui.text("report-13-1995", "153")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-13-1996", "mk")}
                        tabIndex={"0"}
                        data-tv={"63 visits"}
                        data-tn={"2–4 h"}
                        data-tt={"Wed"}
                        data-tc={"#98c2ab"}
                        data-native-key="report-13-1996"
                        onClick={(event) => ui.activate("report-13-1996", event)}
                      >
                        <rect
                          x={"354.6"}
                          y={"87"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#98c2ab"}
                          data-native-key="report-13-1997"
                        ></rect>
                        <text
                          x={"405.20000000000005"}
                          y={"106"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-13-1998"
                        >
                          {ui.text("report-13-1999", "63")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-13-2000", "mk")}
                        tabIndex={"0"}
                        data-tv={"0 visits"}
                        data-tn={"4–6 h"}
                        data-tt={"Wed"}
                        data-tc={"#e6efea"}
                        data-native-key="report-13-2000"
                        onClick={(event) => ui.activate("report-13-2000", event)}
                      >
                        <rect
                          x={"457.8"}
                          y={"87"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#e6efea"}
                          data-native-key="report-13-2001"
                        ></rect>
                        <text
                          x={"508.40000000000003"}
                          y={"106"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-13-2002"
                        >
                          {ui.text("report-13-2003", "0")}
                        </text>
                      </g>
                      <text
                        x={"0"}
                        y={"138"}
                        fontSize={"11.5"}
                        fill={"#1F2421"}
                        textAnchor={"start"}
                        data-native-key="report-13-2004"
                      >
                        {ui.text("report-13-2005", "Thu")}
                      </text>
                      <g
                        className={ui.className("report-13-2006", "mk")}
                        tabIndex={"0"}
                        data-tv={"28 visits"}
                        data-tn={"8–10 h"}
                        data-tt={"Thu"}
                        data-tc={"#c3dccf"}
                        data-native-key="report-13-2006"
                        onClick={(event) => ui.activate("report-13-2006", event)}
                      >
                        <rect
                          x={"45"}
                          y={"119"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#c3dccf"}
                          data-native-key="report-13-2007"
                        ></rect>
                        <text
                          x={"95.6"}
                          y={"138"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-13-2008"
                        >
                          {ui.text("report-13-2009", "28")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-13-2010", "mk")}
                        tabIndex={"0"}
                        data-tv={"232 visits"}
                        data-tn={"10–12 h"}
                        data-tt={"Thu"}
                        data-tc={"#0f3d27"}
                        data-native-key="report-13-2010"
                        onClick={(event) => ui.activate("report-13-2010", event)}
                      >
                        <rect
                          x={"148.2"}
                          y={"119"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#0f3d27"}
                          data-native-key="report-13-2011"
                        ></rect>
                        <text
                          x={"198.79999999999998"}
                          y={"138"}
                          fontSize={"11"}
                          fill={"#fff"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-13-2012"
                        >
                          {ui.text("report-13-2013", "232")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-13-2014", "mk")}
                        tabIndex={"0"}
                        data-tv={"147 visits"}
                        data-tn={"12–2 h"}
                        data-tt={"Thu"}
                        data-tc={"#3f8663"}
                        data-native-key="report-13-2014"
                        onClick={(event) => ui.activate("report-13-2014", event)}
                      >
                        <rect
                          x={"251.4"}
                          y={"119"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#3f8663"}
                          data-native-key="report-13-2015"
                        ></rect>
                        <text
                          x={"302"}
                          y={"138"}
                          fontSize={"11"}
                          fill={"#fff"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-13-2016"
                        >
                          {ui.text("report-13-2017", "147")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-13-2018", "mk")}
                        tabIndex={"0"}
                        data-tv={"68 visits"}
                        data-tn={"2–4 h"}
                        data-tt={"Thu"}
                        data-tc={"#98c2ab"}
                        data-native-key="report-13-2018"
                        onClick={(event) => ui.activate("report-13-2018", event)}
                      >
                        <rect
                          x={"354.6"}
                          y={"119"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#98c2ab"}
                          data-native-key="report-13-2019"
                        ></rect>
                        <text
                          x={"405.20000000000005"}
                          y={"138"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-13-2020"
                        >
                          {ui.text("report-13-2021", "68")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-13-2022", "mk")}
                        tabIndex={"0"}
                        data-tv={"0 visits"}
                        data-tn={"4–6 h"}
                        data-tt={"Thu"}
                        data-tc={"#e6efea"}
                        data-native-key="report-13-2022"
                        onClick={(event) => ui.activate("report-13-2022", event)}
                      >
                        <rect
                          x={"457.8"}
                          y={"119"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#e6efea"}
                          data-native-key="report-13-2023"
                        ></rect>
                        <text
                          x={"508.40000000000003"}
                          y={"138"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-13-2024"
                        >
                          {ui.text("report-13-2025", "0")}
                        </text>
                      </g>
                      <text
                        x={"0"}
                        y={"170"}
                        fontSize={"11.5"}
                        fill={"#1F2421"}
                        textAnchor={"start"}
                        data-native-key="report-13-2026"
                      >
                        {ui.text("report-13-2027", "Fri")}
                      </text>
                      <g
                        className={ui.className("report-13-2028", "mk")}
                        tabIndex={"0"}
                        data-tv={"18 visits"}
                        data-tn={"8–10 h"}
                        data-tt={"Fri"}
                        data-tc={"#c3dccf"}
                        data-native-key="report-13-2028"
                        onClick={(event) => ui.activate("report-13-2028", event)}
                      >
                        <rect
                          x={"45"}
                          y={"151"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#c3dccf"}
                          data-native-key="report-13-2029"
                        ></rect>
                        <text
                          x={"95.6"}
                          y={"170"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-13-2030"
                        >
                          {ui.text("report-13-2031", "18")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-13-2032", "mk")}
                        tabIndex={"0"}
                        data-tv={"238 visits"}
                        data-tn={"10–12 h"}
                        data-tt={"Fri"}
                        data-tc={"#0f3d27"}
                        data-native-key="report-13-2032"
                        onClick={(event) => ui.activate("report-13-2032", event)}
                      >
                        <rect
                          x={"148.2"}
                          y={"151"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#0f3d27"}
                          data-native-key="report-13-2033"
                        ></rect>
                        <text
                          x={"198.79999999999998"}
                          y={"170"}
                          fontSize={"11"}
                          fill={"#fff"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-13-2034"
                        >
                          {ui.text("report-13-2035", "238")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-13-2036", "mk")}
                        tabIndex={"0"}
                        data-tv={"150 visits"}
                        data-tn={"12–2 h"}
                        data-tt={"Fri"}
                        data-tc={"#3f8663"}
                        data-native-key="report-13-2036"
                        onClick={(event) => ui.activate("report-13-2036", event)}
                      >
                        <rect
                          x={"251.4"}
                          y={"151"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#3f8663"}
                          data-native-key="report-13-2037"
                        ></rect>
                        <text
                          x={"302"}
                          y={"170"}
                          fontSize={"11"}
                          fill={"#fff"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-13-2038"
                        >
                          {ui.text("report-13-2039", "150")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-13-2040", "mk")}
                        tabIndex={"0"}
                        data-tv={"68 visits"}
                        data-tn={"2–4 h"}
                        data-tt={"Fri"}
                        data-tc={"#98c2ab"}
                        data-native-key="report-13-2040"
                        onClick={(event) => ui.activate("report-13-2040", event)}
                      >
                        <rect
                          x={"354.6"}
                          y={"151"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#98c2ab"}
                          data-native-key="report-13-2041"
                        ></rect>
                        <text
                          x={"405.20000000000005"}
                          y={"170"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-13-2042"
                        >
                          {ui.text("report-13-2043", "68")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-13-2044", "mk")}
                        tabIndex={"0"}
                        data-tv={"0 visits"}
                        data-tn={"4–6 h"}
                        data-tt={"Fri"}
                        data-tc={"#e6efea"}
                        data-native-key="report-13-2044"
                        onClick={(event) => ui.activate("report-13-2044", event)}
                      >
                        <rect
                          x={"457.8"}
                          y={"151"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#e6efea"}
                          data-native-key="report-13-2045"
                        ></rect>
                        <text
                          x={"508.40000000000003"}
                          y={"170"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-13-2046"
                        >
                          {ui.text("report-13-2047", "0")}
                        </text>
                      </g>
                      <text
                        x={"0"}
                        y={"202"}
                        fontSize={"11.5"}
                        fill={"#1F2421"}
                        textAnchor={"start"}
                        data-native-key="report-13-2048"
                      >
                        {ui.text("report-13-2049", "Sat")}
                      </text>
                      <g
                        className={ui.className("report-13-2050", "mk")}
                        tabIndex={"0"}
                        data-tv={"19 visits"}
                        data-tn={"8–10 h"}
                        data-tt={"Sat"}
                        data-tc={"#c3dccf"}
                        data-native-key="report-13-2050"
                        onClick={(event) => ui.activate("report-13-2050", event)}
                      >
                        <rect
                          x={"45"}
                          y={"183"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#c3dccf"}
                          data-native-key="report-13-2051"
                        ></rect>
                        <text
                          x={"95.6"}
                          y={"202"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-13-2052"
                        >
                          {ui.text("report-13-2053", "19")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-13-2054", "mk")}
                        tabIndex={"0"}
                        data-tv={"236 visits"}
                        data-tn={"10–12 h"}
                        data-tt={"Sat"}
                        data-tc={"#0f3d27"}
                        data-native-key="report-13-2054"
                        onClick={(event) => ui.activate("report-13-2054", event)}
                      >
                        <rect
                          x={"148.2"}
                          y={"183"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#0f3d27"}
                          data-native-key="report-13-2055"
                        ></rect>
                        <text
                          x={"198.79999999999998"}
                          y={"202"}
                          fontSize={"11"}
                          fill={"#fff"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-13-2056"
                        >
                          {ui.text("report-13-2057", "236")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-13-2058", "mk")}
                        tabIndex={"0"}
                        data-tv={"149 visits"}
                        data-tn={"12–2 h"}
                        data-tt={"Sat"}
                        data-tc={"#3f8663"}
                        data-native-key="report-13-2058"
                        onClick={(event) => ui.activate("report-13-2058", event)}
                      >
                        <rect
                          x={"251.4"}
                          y={"183"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#3f8663"}
                          data-native-key="report-13-2059"
                        ></rect>
                        <text
                          x={"302"}
                          y={"202"}
                          fontSize={"11"}
                          fill={"#fff"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-13-2060"
                        >
                          {ui.text("report-13-2061", "149")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-13-2062", "mk")}
                        tabIndex={"0"}
                        data-tv={"60 visits"}
                        data-tn={"2–4 h"}
                        data-tt={"Sat"}
                        data-tc={"#98c2ab"}
                        data-native-key="report-13-2062"
                        onClick={(event) => ui.activate("report-13-2062", event)}
                      >
                        <rect
                          x={"354.6"}
                          y={"183"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#98c2ab"}
                          data-native-key="report-13-2063"
                        ></rect>
                        <text
                          x={"405.20000000000005"}
                          y={"202"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-13-2064"
                        >
                          {ui.text("report-13-2065", "60")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-13-2066", "mk")}
                        tabIndex={"0"}
                        data-tv={"0 visits"}
                        data-tn={"4–6 h"}
                        data-tt={"Sat"}
                        data-tc={"#e6efea"}
                        data-native-key="report-13-2066"
                        onClick={(event) => ui.activate("report-13-2066", event)}
                      >
                        <rect
                          x={"457.8"}
                          y={"183"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#e6efea"}
                          data-native-key="report-13-2067"
                        ></rect>
                        <text
                          x={"508.40000000000003"}
                          y={"202"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-13-2068"
                        >
                          {ui.text("report-13-2069", "0")}
                        </text>
                      </g>
                    </svg>
                    <div
                      className={ui.className("report-13-2070", "rc-scale")}
                      data-native-key="report-13-2070"
                    >
                      <span data-native-key="report-13-2071">{ui.text("report-13-2072", "fewer")}</span>
                      <i style={{ background: "#e6efea" }} data-native-key="report-13-2073"></i>
                      <i style={{ background: "#c3dccf" }} data-native-key="report-13-2074"></i>
                      <i style={{ background: "#98c2ab" }} data-native-key="report-13-2075"></i>
                      <i style={{ background: "#6ba587" }} data-native-key="report-13-2076"></i>
                      <i style={{ background: "#3f8663" }} data-native-key="report-13-2077"></i>
                      <i style={{ background: "#1b5e3f" }} data-native-key="report-13-2078"></i>
                      <i style={{ background: "#0f3d27" }} data-native-key="report-13-2079"></i>
                      <span data-native-key="report-13-2080">{ui.text("report-13-2081", "more visits")}</span>
                    </div>
                  </div>
                  <div
                    className={ui.className("report-13-2082", "rc-table")}
                    hidden={true}
                    data-native-key="report-13-2082"
                  >
                    <table data-native-key="report-13-2083">
                      <thead data-native-key="report-13-2084">
                        <tr
                          data-native-key="report-13-2085"
                          onClick={(event) => ui.activate("report-13-2085", event)}
                        >
                          <th
                            className={ui.className("report-13-2086", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Day"}
                            aria-sort={"none"}
                            data-native-key="report-13-2086"
                            onClick={(event) => ui.activate("report-13-2086", event)}
                          >
                            {ui.text("report-13-2087", "Day")}
                          </th>
                          <th
                            className={ui.className("report-13-2088", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by 8–10 h"}
                            aria-sort={"none"}
                            data-native-key="report-13-2088"
                            onClick={(event) => ui.activate("report-13-2088", event)}
                          >
                            {ui.text("report-13-2089", "8–10 h")}
                          </th>
                          <th
                            className={ui.className("report-13-2090", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by 10–12 h"}
                            aria-sort={"none"}
                            data-native-key="report-13-2090"
                            onClick={(event) => ui.activate("report-13-2090", event)}
                          >
                            {ui.text("report-13-2091", "10–12 h")}
                          </th>
                          <th
                            className={ui.className("report-13-2092", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by 12–2 h"}
                            aria-sort={"none"}
                            data-native-key="report-13-2092"
                            onClick={(event) => ui.activate("report-13-2092", event)}
                          >
                            {ui.text("report-13-2093", "12–2 h")}
                          </th>
                          <th
                            className={ui.className("report-13-2094", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by 2–4 h"}
                            aria-sort={"none"}
                            data-native-key="report-13-2094"
                            onClick={(event) => ui.activate("report-13-2094", event)}
                          >
                            {ui.text("report-13-2095", "2–4 h")}
                          </th>
                          <th
                            className={ui.className("report-13-2096", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by 4–6 h"}
                            aria-sort={"none"}
                            data-native-key="report-13-2096"
                            onClick={(event) => ui.activate("report-13-2096", event)}
                          >
                            {ui.text("report-13-2097", "4–6 h")}
                          </th>
                        </tr>
                      </thead>
                      <tbody data-native-key="report-13-2098">
                        {ui.rows(
                          "report-13-2098",
                          <>
                            {ui.visible("report-13-2099") && (
                              <tr
                                data-native-key="report-13-2099"
                                onClick={(event) => ui.activate("report-13-2099", event)}
                              >
                                <td data-native-key="report-13-2100">{ui.text("report-13-2101", "Mon")}</td>
                                <td data-native-key="report-13-2102">{ui.text("report-13-2103", "30")}</td>
                                <td data-native-key="report-13-2104">{ui.text("report-13-2105", "237")}</td>
                                <td data-native-key="report-13-2106">{ui.text("report-13-2107", "150")}</td>
                                <td data-native-key="report-13-2108">{ui.text("report-13-2109", "69")}</td>
                                <td data-native-key="report-13-2110">{ui.text("report-13-2111", "0")}</td>
                              </tr>
                            )}
                            {ui.visible("report-13-2112") && (
                              <tr
                                data-native-key="report-13-2112"
                                onClick={(event) => ui.activate("report-13-2112", event)}
                              >
                                <td data-native-key="report-13-2113">{ui.text("report-13-2114", "Tue")}</td>
                                <td data-native-key="report-13-2115">{ui.text("report-13-2116", "25")}</td>
                                <td data-native-key="report-13-2117">{ui.text("report-13-2118", "236")}</td>
                                <td data-native-key="report-13-2119">{ui.text("report-13-2120", "148")}</td>
                                <td data-native-key="report-13-2121">{ui.text("report-13-2122", "58")}</td>
                                <td data-native-key="report-13-2123">{ui.text("report-13-2124", "1")}</td>
                              </tr>
                            )}
                            {ui.visible("report-13-2125") && (
                              <tr
                                data-native-key="report-13-2125"
                                onClick={(event) => ui.activate("report-13-2125", event)}
                              >
                                <td data-native-key="report-13-2126">{ui.text("report-13-2127", "Wed")}</td>
                                <td data-native-key="report-13-2128">{ui.text("report-13-2129", "28")}</td>
                                <td data-native-key="report-13-2130">{ui.text("report-13-2131", "235")}</td>
                                <td data-native-key="report-13-2132">{ui.text("report-13-2133", "153")}</td>
                                <td data-native-key="report-13-2134">{ui.text("report-13-2135", "63")}</td>
                                <td data-native-key="report-13-2136">{ui.text("report-13-2137", "0")}</td>
                              </tr>
                            )}
                            {ui.visible("report-13-2138") && (
                              <tr
                                data-native-key="report-13-2138"
                                onClick={(event) => ui.activate("report-13-2138", event)}
                              >
                                <td data-native-key="report-13-2139">{ui.text("report-13-2140", "Thu")}</td>
                                <td data-native-key="report-13-2141">{ui.text("report-13-2142", "28")}</td>
                                <td data-native-key="report-13-2143">{ui.text("report-13-2144", "232")}</td>
                                <td data-native-key="report-13-2145">{ui.text("report-13-2146", "147")}</td>
                                <td data-native-key="report-13-2147">{ui.text("report-13-2148", "68")}</td>
                                <td data-native-key="report-13-2149">{ui.text("report-13-2150", "0")}</td>
                              </tr>
                            )}
                            {ui.visible("report-13-2151") && (
                              <tr
                                data-native-key="report-13-2151"
                                onClick={(event) => ui.activate("report-13-2151", event)}
                              >
                                <td data-native-key="report-13-2152">{ui.text("report-13-2153", "Fri")}</td>
                                <td data-native-key="report-13-2154">{ui.text("report-13-2155", "18")}</td>
                                <td data-native-key="report-13-2156">{ui.text("report-13-2157", "238")}</td>
                                <td data-native-key="report-13-2158">{ui.text("report-13-2159", "150")}</td>
                                <td data-native-key="report-13-2160">{ui.text("report-13-2161", "68")}</td>
                                <td data-native-key="report-13-2162">{ui.text("report-13-2163", "0")}</td>
                              </tr>
                            )}
                            {ui.visible("report-13-2164") && (
                              <tr
                                data-native-key="report-13-2164"
                                onClick={(event) => ui.activate("report-13-2164", event)}
                              >
                                <td data-native-key="report-13-2165">{ui.text("report-13-2166", "Sat")}</td>
                                <td data-native-key="report-13-2167">{ui.text("report-13-2168", "19")}</td>
                                <td data-native-key="report-13-2169">{ui.text("report-13-2170", "236")}</td>
                                <td data-native-key="report-13-2171">{ui.text("report-13-2172", "149")}</td>
                                <td data-native-key="report-13-2173">{ui.text("report-13-2174", "60")}</td>
                                <td data-native-key="report-13-2175">{ui.text("report-13-2176", "0")}</td>
                              </tr>
                            )}
                          </>,
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
                {ui.text("report-13-2177", "\n  ")}
              </div>
              {ui.text("report-13-2178", "\n\n  ")}
              <div
                className={ui.className("report-13-2179", "rc-sec v11box")}
                data-rvd={""}
                style={{ display: "none" }}
                data-native-key="report-13-2179"
                onClick={(event) => ui.activate("report-13-2179", event)}
              >
                <h3
                  className={ui.className("report-13-2180", "v11h")}
                  aria-expanded={"true"}
                  tabIndex={"0"}
                  data-native-key="report-13-2180"
                  onClick={(event) => ui.fold("report-13-2180", event)}
                >
                  {ui.text("report-13-2181", "Vendors & procurement")}
                  <button
                    type={"button"}
                    className={ui.className("report-13-2182", "v11chev")}
                    aria-label={"Fold or open this box"}
                    tabIndex={"-1"}
                    data-native-key="report-13-2182"
                    onClick={(event) => ui.activate("report-13-2182", event)}
                  ></button>
                </h3>
                <span data-native-key="report-13-2183">
                  {ui.text("report-13-2184", "The Vendors module")}
                </span>
              </div>
              {ui.text("report-13-2185", "\n  ")}
              <div
                className={ui.className("report-13-2186", "rc-grid")}
                data-rvd={""}
                style={{ display: "none" }}
                data-native-key="report-13-2186"
                onClick={(event) => ui.activate("report-13-2186", event)}
              >
                {ui.text("report-13-2187", "\n    ")}
                <div
                  className={ui.className("report-13-2188", "rc-card v11box")}
                  data-chart={"vcat"}
                  style={{}}
                  data-native-key="report-13-2188"
                  onClick={(event) => ui.activate("report-13-2188", event)}
                >
                  {ui.text("report-13-2189", "\n  ")}
                  <div
                    className={ui.className("report-13-2190", "rc-h v11h")}
                    aria-expanded={"true"}
                    tabIndex={"0"}
                    data-native-key="report-13-2190"
                    onClick={(event) => ui.fold("report-13-2190", event)}
                  >
                    <div data-native-key="report-13-2191">
                      <h4
                        data-native-key="report-13-2192"
                        onClick={(event) => ui.fold("report-13-2192", event)}
                      >
                        {ui.text("report-13-2193", "Vendors by item category")}
                        <span
                          className={ui.className("report-13-2194", "mk")}
                          data-native-key="report-13-2194"
                        >
                          {ui.text("report-13-2195", "7")}
                        </span>
                      </h4>
                      <div className={ui.className("report-13-2196", "sub")} data-native-key="report-13-2196">
                        {ui.text("report-13-2197", "Active vendors that supply each category — top 10")}
                      </div>
                    </div>
                    {ui.text("report-13-2198", "\n    ")}
                    <div
                      className={ui.className("report-13-2199", "rc-tools")}
                      data-native-key="report-13-2199"
                    >
                      <button
                        type={"button"}
                        data-view={"chart"}
                        className={ui.className("report-13-2200", "on")}
                        data-native-key="report-13-2200"
                        onClick={(event) => ui.activate("report-13-2200", event)}
                      >
                        {ui.text("report-13-2201", "Chart")}
                      </button>
                      <button
                        type={"button"}
                        data-view={"table"}
                        data-native-key="report-13-2202"
                        onClick={(event) => ui.activate("report-13-2202", event)}
                      >
                        {ui.text("report-13-2203", "Table")}
                      </button>
                      <button
                        type={"button"}
                        data-csv={""}
                        title={"Download this chart's data as CSV"}
                        data-native-key="report-13-2204"
                        onClick={(event) => ui.activate("report-13-2204", event)}
                      >
                        {ui.text("report-13-2205", "CSV")}
                      </button>
                    </div>
                    <button
                      type={"button"}
                      className={ui.className("report-13-2206", "v11chev")}
                      aria-label={"Fold or open this box"}
                      tabIndex={"-1"}
                      data-native-key="report-13-2206"
                      onClick={(event) => ui.activate("report-13-2206", event)}
                    ></button>
                  </div>
                  {ui.text("report-13-2207", "\n  ")}
                  <div className={ui.className("report-13-2208", "rc-plot")} data-native-key="report-13-2208">
                    <svg
                      viewBox={"0 0 560 306"}
                      width={"100%"}
                      role={"img"}
                      style={{ display: "block", overflow: "visible", fontFamily: "var(--font-body)" }}
                      data-native-key="report-13-2209"
                      onClick={(event) => ui.activate("report-13-2209", event)}
                    >
                      <g
                        className={ui.className("report-13-2210", "mk")}
                        tabIndex={"0"}
                        data-tv={"4"}
                        data-tn={"active vendors supplying this category"}
                        data-tt={"Pipes & fittings"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-13-2210"
                        onClick={(event) => ui.activate("report-13-2210", event)}
                      >
                        <rect
                          x={"0"}
                          y={"3"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-13-2211"
                        ></rect>
                        <text
                          x={"0"}
                          y={"20"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-13-2212"
                        >
                          {ui.text("report-13-2213", "Pipes & fittings")}
                        </text>
                        <path
                          d={"M168 6h242.4a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-242.4z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-13-2214"
                        ></path>
                        <text
                          x={"422.4"}
                          y={"20"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-13-2215"
                        >
                          {ui.text("report-13-2216", "4")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-13-2217", "mk")}
                        tabIndex={"0"}
                        data-tv={"3"}
                        data-tn={"active vendors supplying this category"}
                        data-tt={"Valves"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-13-2217"
                        onClick={(event) => ui.activate("report-13-2217", event)}
                      >
                        <rect
                          x={"0"}
                          y={"33"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-13-2218"
                        ></rect>
                        <text
                          x={"0"}
                          y={"50"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-13-2219"
                        >
                          {ui.text("report-13-2220", "Valves")}
                        </text>
                        <path
                          d={
                            "M168 36h180.79999999999998a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-180.79999999999998z"
                          }
                          fill={"#1B5E3F"}
                          data-native-key="report-13-2221"
                        ></path>
                        <text
                          x={"360.79999999999995"}
                          y={"50"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-13-2222"
                        >
                          {ui.text("report-13-2223", "3")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-13-2224", "mk")}
                        tabIndex={"0"}
                        data-tv={"2"}
                        data-tn={"active vendors supplying this category"}
                        data-tt={"Burners"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-13-2224"
                        onClick={(event) => ui.activate("report-13-2224", event)}
                      >
                        <rect
                          x={"0"}
                          y={"63"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-13-2225"
                        ></rect>
                        <text
                          x={"0"}
                          y={"80"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-13-2226"
                        >
                          {ui.text("report-13-2227", "Burners")}
                        </text>
                        <path
                          d={"M168 66h119.2a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-119.2z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-13-2228"
                        ></path>
                        <text
                          x={"299.2"}
                          y={"80"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-13-2229"
                        >
                          {ui.text("report-13-2230", "2")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-13-2231", "mk")}
                        tabIndex={"0"}
                        data-tv={"2"}
                        data-tn={"active vendors supplying this category"}
                        data-tt={"Regulators"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-13-2231"
                        onClick={(event) => ui.activate("report-13-2231", event)}
                      >
                        <rect
                          x={"0"}
                          y={"93"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-13-2232"
                        ></rect>
                        <text
                          x={"0"}
                          y={"110"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-13-2233"
                        >
                          {ui.text("report-13-2234", "Regulators")}
                        </text>
                        <path
                          d={"M168 96h119.2a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-119.2z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-13-2235"
                        ></path>
                        <text
                          x={"299.2"}
                          y={"110"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-13-2236"
                        >
                          {ui.text("report-13-2237", "2")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-13-2238", "mk")}
                        tabIndex={"0"}
                        data-tv={"2"}
                        data-tn={"active vendors supplying this category"}
                        data-tt={"Filters & strainers"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-13-2238"
                        onClick={(event) => ui.activate("report-13-2238", event)}
                      >
                        <rect
                          x={"0"}
                          y={"123"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-13-2239"
                        ></rect>
                        <text
                          x={"0"}
                          y={"140"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-13-2240"
                        >
                          {ui.text("report-13-2241", "Filters & strainers")}
                        </text>
                        <path
                          d={"M168 126h119.2a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-119.2z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-13-2242"
                        ></path>
                        <text
                          x={"299.2"}
                          y={"140"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-13-2243"
                        >
                          {ui.text("report-13-2244", "2")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-13-2245", "mk")}
                        tabIndex={"0"}
                        data-tv={"2"}
                        data-tn={"active vendors supplying this category"}
                        data-tt={"Vaporisers"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-13-2245"
                        onClick={(event) => ui.activate("report-13-2245", event)}
                      >
                        <rect
                          x={"0"}
                          y={"153"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-13-2246"
                        ></rect>
                        <text
                          x={"0"}
                          y={"170"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-13-2247"
                        >
                          {ui.text("report-13-2248", "Vaporisers")}
                        </text>
                        <path
                          d={"M168 156h119.2a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-119.2z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-13-2249"
                        ></path>
                        <text
                          x={"299.2"}
                          y={"170"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-13-2250"
                        >
                          {ui.text("report-13-2251", "2")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-13-2252", "mk")}
                        tabIndex={"0"}
                        data-tv={"2"}
                        data-tn={"active vendors supplying this category"}
                        data-tt={"Cylinders & LPG"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-13-2252"
                        onClick={(event) => ui.activate("report-13-2252", event)}
                      >
                        <rect
                          x={"0"}
                          y={"183"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-13-2253"
                        ></rect>
                        <text
                          x={"0"}
                          y={"200"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-13-2254"
                        >
                          {ui.text("report-13-2255", "Cylinders & LPG")}
                        </text>
                        <path
                          d={"M168 186h119.2a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-119.2z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-13-2256"
                        ></path>
                        <text
                          x={"299.2"}
                          y={"200"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-13-2257"
                        >
                          {ui.text("report-13-2258", "2")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-13-2259", "mk")}
                        tabIndex={"0"}
                        data-tv={"2"}
                        data-tn={"active vendors supplying this category"}
                        data-tt={"Civil & fabrication"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-13-2259"
                        onClick={(event) => ui.activate("report-13-2259", event)}
                      >
                        <rect
                          x={"0"}
                          y={"213"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-13-2260"
                        ></rect>
                        <text
                          x={"0"}
                          y={"230"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-13-2261"
                        >
                          {ui.text("report-13-2262", "Civil & fabrication")}
                        </text>
                        <path
                          d={"M168 216h119.2a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-119.2z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-13-2263"
                        ></path>
                        <text
                          x={"299.2"}
                          y={"230"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-13-2264"
                        >
                          {ui.text("report-13-2265", "2")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-13-2266", "mk")}
                        tabIndex={"0"}
                        data-tv={"1"}
                        data-tn={"active vendors supplying this category"}
                        data-tt={"Electrical & cables"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-13-2266"
                        onClick={(event) => ui.activate("report-13-2266", event)}
                      >
                        <rect
                          x={"0"}
                          y={"243"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-13-2267"
                        ></rect>
                        <text
                          x={"0"}
                          y={"260"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-13-2268"
                        >
                          {ui.text("report-13-2269", "Electrical & cables")}
                        </text>
                        <path
                          d={"M168 246h57.6a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-57.6z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-13-2270"
                        ></path>
                        <text
                          x={"237.6"}
                          y={"260"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-13-2271"
                        >
                          {ui.text("report-13-2272", "1")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-13-2273", "mk")}
                        tabIndex={"0"}
                        data-tv={"1"}
                        data-tn={"active vendors supplying this category"}
                        data-tt={"Gauges & instruments"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-13-2273"
                        onClick={(event) => ui.activate("report-13-2273", event)}
                      >
                        <rect
                          x={"0"}
                          y={"273"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-13-2274"
                        ></rect>
                        <text
                          x={"0"}
                          y={"290"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-13-2275"
                        >
                          {ui.text("report-13-2276", "Gauges & instruments")}
                        </text>
                        <path
                          d={"M168 276h57.6a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-57.6z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-13-2277"
                        ></path>
                        <text
                          x={"237.6"}
                          y={"290"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-13-2278"
                        >
                          {ui.text("report-13-2279", "1")}
                        </text>
                      </g>
                    </svg>
                  </div>
                  <div
                    className={ui.className("report-13-2280", "rc-table")}
                    hidden={true}
                    data-native-key="report-13-2280"
                  >
                    <table data-native-key="report-13-2281">
                      <thead data-native-key="report-13-2282">
                        <tr
                          data-native-key="report-13-2283"
                          onClick={(event) => ui.activate("report-13-2283", event)}
                        >
                          <th
                            className={ui.className("report-13-2284", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Category"}
                            aria-sort={"none"}
                            data-native-key="report-13-2284"
                            onClick={(event) => ui.activate("report-13-2284", event)}
                          >
                            {ui.text("report-13-2285", "Category")}
                          </th>
                          <th
                            className={ui.className("report-13-2286", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Vendors"}
                            aria-sort={"none"}
                            data-native-key="report-13-2286"
                            onClick={(event) => ui.activate("report-13-2286", event)}
                          >
                            {ui.text("report-13-2287", "Vendors")}
                          </th>
                        </tr>
                      </thead>
                      <tbody data-native-key="report-13-2288">
                        {ui.rows(
                          "report-13-2288",
                          <>
                            {ui.visible("report-13-2289") && (
                              <tr
                                data-native-key="report-13-2289"
                                onClick={(event) => ui.activate("report-13-2289", event)}
                              >
                                <td data-native-key="report-13-2290">
                                  {ui.text("report-13-2291", "Pipes & fittings")}
                                </td>
                                <td data-native-key="report-13-2292">{ui.text("report-13-2293", "4")}</td>
                              </tr>
                            )}
                            {ui.visible("report-13-2294") && (
                              <tr
                                data-native-key="report-13-2294"
                                onClick={(event) => ui.activate("report-13-2294", event)}
                              >
                                <td data-native-key="report-13-2295">
                                  {ui.text("report-13-2296", "Valves")}
                                </td>
                                <td data-native-key="report-13-2297">{ui.text("report-13-2298", "3")}</td>
                              </tr>
                            )}
                            {ui.visible("report-13-2299") && (
                              <tr
                                data-native-key="report-13-2299"
                                onClick={(event) => ui.activate("report-13-2299", event)}
                              >
                                <td data-native-key="report-13-2300">
                                  {ui.text("report-13-2301", "Burners")}
                                </td>
                                <td data-native-key="report-13-2302">{ui.text("report-13-2303", "2")}</td>
                              </tr>
                            )}
                            {ui.visible("report-13-2304") && (
                              <tr
                                data-native-key="report-13-2304"
                                onClick={(event) => ui.activate("report-13-2304", event)}
                              >
                                <td data-native-key="report-13-2305">
                                  {ui.text("report-13-2306", "Regulators")}
                                </td>
                                <td data-native-key="report-13-2307">{ui.text("report-13-2308", "2")}</td>
                              </tr>
                            )}
                            {ui.visible("report-13-2309") && (
                              <tr
                                data-native-key="report-13-2309"
                                onClick={(event) => ui.activate("report-13-2309", event)}
                              >
                                <td data-native-key="report-13-2310">
                                  {ui.text("report-13-2311", "Filters & strainers")}
                                </td>
                                <td data-native-key="report-13-2312">{ui.text("report-13-2313", "2")}</td>
                              </tr>
                            )}
                            {ui.visible("report-13-2314") && (
                              <tr
                                data-native-key="report-13-2314"
                                onClick={(event) => ui.activate("report-13-2314", event)}
                              >
                                <td data-native-key="report-13-2315">
                                  {ui.text("report-13-2316", "Vaporisers")}
                                </td>
                                <td data-native-key="report-13-2317">{ui.text("report-13-2318", "2")}</td>
                              </tr>
                            )}
                            {ui.visible("report-13-2319") && (
                              <tr
                                data-native-key="report-13-2319"
                                onClick={(event) => ui.activate("report-13-2319", event)}
                              >
                                <td data-native-key="report-13-2320">
                                  {ui.text("report-13-2321", "Cylinders & LPG")}
                                </td>
                                <td data-native-key="report-13-2322">{ui.text("report-13-2323", "2")}</td>
                              </tr>
                            )}
                            {ui.visible("report-13-2324") && (
                              <tr
                                data-native-key="report-13-2324"
                                onClick={(event) => ui.activate("report-13-2324", event)}
                              >
                                <td data-native-key="report-13-2325">
                                  {ui.text("report-13-2326", "Civil & fabrication")}
                                </td>
                                <td data-native-key="report-13-2327">{ui.text("report-13-2328", "2")}</td>
                              </tr>
                            )}
                            {ui.visible("report-13-2329") && (
                              <tr
                                data-native-key="report-13-2329"
                                onClick={(event) => ui.activate("report-13-2329", event)}
                              >
                                <td data-native-key="report-13-2330">
                                  {ui.text("report-13-2331", "Electrical & cables")}
                                </td>
                                <td data-native-key="report-13-2332">{ui.text("report-13-2333", "1")}</td>
                              </tr>
                            )}
                            {ui.visible("report-13-2334") && (
                              <tr
                                data-native-key="report-13-2334"
                                onClick={(event) => ui.activate("report-13-2334", event)}
                              >
                                <td data-native-key="report-13-2335">
                                  {ui.text("report-13-2336", "Gauges & instruments")}
                                </td>
                                <td data-native-key="report-13-2337">{ui.text("report-13-2338", "1")}</td>
                              </tr>
                            )}
                          </>,
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
                {ui.text("report-13-2339", "\n    ")}
                <div
                  className={ui.className("report-13-2340", "rc-card v11box")}
                  data-chart={"cover"}
                  style={{}}
                  data-native-key="report-13-2340"
                  onClick={(event) => ui.activate("report-13-2340", event)}
                >
                  {ui.text("report-13-2341", "\n  ")}
                  <div
                    className={ui.className("report-13-2342", "rc-h v11h")}
                    aria-expanded={"true"}
                    tabIndex={"0"}
                    data-native-key="report-13-2342"
                    onClick={(event) => ui.fold("report-13-2342", event)}
                  >
                    <div data-native-key="report-13-2343">
                      <h4
                        data-native-key="report-13-2344"
                        onClick={(event) => ui.fold("report-13-2344", event)}
                      >
                        {ui.text("report-13-2345", "BOQ coverage")}
                        <span
                          className={ui.className("report-13-2346", "mk")}
                          data-native-key="report-13-2346"
                        >
                          {ui.text("report-13-2347", "7")}
                        </span>
                      </h4>
                      <div className={ui.className("report-13-2348", "sub")} data-native-key="report-13-2348">
                        {ui.text(
                          "report-13-2349",
                          "Heads of the standard installation BOQ that have an active vendor",
                        )}
                      </div>
                    </div>
                    {ui.text("report-13-2350", "\n    ")}
                    <div
                      className={ui.className("report-13-2351", "rc-tools")}
                      data-native-key="report-13-2351"
                    >
                      <button
                        type={"button"}
                        data-view={"chart"}
                        className={ui.className("report-13-2352", "on")}
                        data-native-key="report-13-2352"
                        onClick={(event) => ui.activate("report-13-2352", event)}
                      >
                        {ui.text("report-13-2353", "Chart")}
                      </button>
                      <button
                        type={"button"}
                        data-view={"table"}
                        data-native-key="report-13-2354"
                        onClick={(event) => ui.activate("report-13-2354", event)}
                      >
                        {ui.text("report-13-2355", "Table")}
                      </button>
                      <button
                        type={"button"}
                        data-csv={""}
                        title={"Download this chart's data as CSV"}
                        data-native-key="report-13-2356"
                        onClick={(event) => ui.activate("report-13-2356", event)}
                      >
                        {ui.text("report-13-2357", "CSV")}
                      </button>
                    </div>
                    <button
                      type={"button"}
                      className={ui.className("report-13-2358", "v11chev")}
                      aria-label={"Fold or open this box"}
                      tabIndex={"-1"}
                      data-native-key="report-13-2358"
                      onClick={(event) => ui.activate("report-13-2358", event)}
                    ></button>
                  </div>
                  {ui.text("report-13-2359", "\n  ")}
                  <div className={ui.className("report-13-2360", "rc-plot")} data-native-key="report-13-2360">
                    <div
                      className={ui.className("report-13-2361", "rc-meter")}
                      data-native-key="report-13-2361"
                    >
                      <div
                        className={ui.className("report-13-2362", "m-top")}
                        data-native-key="report-13-2362"
                      >
                        <b data-native-key="report-13-2363">{ui.text("report-13-2364", "9 of 13")}</b>
                        {ui.text("report-13-2365", " heads have an active vendor")}
                        <span data-native-key="report-13-2366">{ui.text("report-13-2367", "69 %")}</span>
                      </div>
                      <div
                        className={ui.className("report-13-2368", "m-track")}
                        data-native-key="report-13-2368"
                      >
                        <i style={{ width: "69.23076923076923%" }} data-native-key="report-13-2369"></i>
                      </div>
                      <div
                        className={ui.className("report-13-2370", "m-note")}
                        data-native-key="report-13-2370"
                      >
                        {ui.text(
                          "report-13-2371",
                          "Without an active vendor: Thermal insulation · Instrumentation & telemetry · Civil & foundation · Commissioning gases. Add a vendor from the Vendors list to close the gap.",
                        )}
                      </div>
                    </div>
                  </div>
                  <div
                    className={ui.className("report-13-2372", "rc-table")}
                    hidden={true}
                    data-native-key="report-13-2372"
                  >
                    <table data-native-key="report-13-2373">
                      <thead data-native-key="report-13-2374">
                        <tr
                          data-native-key="report-13-2375"
                          onClick={(event) => ui.activate("report-13-2375", event)}
                        >
                          <th
                            className={ui.className("report-13-2376", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Measure"}
                            aria-sort={"none"}
                            data-native-key="report-13-2376"
                            onClick={(event) => ui.activate("report-13-2376", event)}
                          >
                            {ui.text("report-13-2377", "Measure")}
                          </th>
                          <th
                            className={ui.className("report-13-2378", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Value"}
                            aria-sort={"none"}
                            data-native-key="report-13-2378"
                            onClick={(event) => ui.activate("report-13-2378", event)}
                          >
                            {ui.text("report-13-2379", "Value")}
                          </th>
                        </tr>
                      </thead>
                      <tbody data-native-key="report-13-2380">
                        {ui.rows(
                          "report-13-2380",
                          <>
                            {ui.visible("report-13-2381") && (
                              <tr
                                data-native-key="report-13-2381"
                                onClick={(event) => ui.activate("report-13-2381", event)}
                              >
                                <td data-native-key="report-13-2382">
                                  {ui.text("report-13-2383", "Heads with an active vendor")}
                                </td>
                                <td data-native-key="report-13-2384">{ui.text("report-13-2385", "9")}</td>
                              </tr>
                            )}
                            {ui.visible("report-13-2386") && (
                              <tr
                                data-native-key="report-13-2386"
                                onClick={(event) => ui.activate("report-13-2386", event)}
                              >
                                <td data-native-key="report-13-2387">
                                  {ui.text("report-13-2388", "Heads in the BOQ")}
                                </td>
                                <td data-native-key="report-13-2389">{ui.text("report-13-2390", "13")}</td>
                              </tr>
                            )}
                            {ui.visible("report-13-2391") && (
                              <tr
                                data-native-key="report-13-2391"
                                onClick={(event) => ui.activate("report-13-2391", event)}
                              >
                                <td data-native-key="report-13-2392">
                                  {ui.text("report-13-2393", "Coverage")}
                                </td>
                                <td data-native-key="report-13-2394">{ui.text("report-13-2395", "69 %")}</td>
                              </tr>
                            )}
                          </>,
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
                {ui.text("report-13-2396", "\n  ")}
              </div>
              {ui.text("report-13-2397", "\n  ")}
              <div
                className={ui.className("report-13-2398", "rc-grid one")}
                data-rvd={""}
                style={{ display: "none" }}
                data-native-key="report-13-2398"
                onClick={(event) => ui.activate("report-13-2398", event)}
              >
                {ui.text("report-13-2399", "\n    ")}
                <div
                  className={ui.className("report-13-2400", "rc-card v11box")}
                  data-chart={"spread"}
                  style={{}}
                  data-native-key="report-13-2400"
                  onClick={(event) => ui.activate("report-13-2400", event)}
                >
                  {ui.text("report-13-2401", "\n  ")}
                  <div
                    className={ui.className("report-13-2402", "rc-h v11h")}
                    aria-expanded={"true"}
                    tabIndex={"0"}
                    data-native-key="report-13-2402"
                    onClick={(event) => ui.fold("report-13-2402", event)}
                  >
                    <div data-native-key="report-13-2403">
                      <h4
                        data-native-key="report-13-2404"
                        onClick={(event) => ui.fold("report-13-2404", event)}
                      >
                        {ui.text("report-13-2405", "Price spread between quotes")}
                        <span
                          className={ui.className("report-13-2406", "mk")}
                          data-native-key="report-13-2406"
                        >
                          {ui.text("report-13-2407", "7")}
                        </span>
                      </h4>
                      <div className={ui.className("report-13-2408", "sub")} data-native-key="report-13-2408">
                        {ui.text(
                          "report-13-2409",
                          "How far the highest quote sits above L1 — the saving from picking L1",
                        )}
                      </div>
                    </div>
                    {ui.text("report-13-2410", "\n    ")}
                    <div
                      className={ui.className("report-13-2411", "rc-tools")}
                      data-native-key="report-13-2411"
                    >
                      <button
                        type={"button"}
                        data-view={"chart"}
                        className={ui.className("report-13-2412", "on")}
                        data-native-key="report-13-2412"
                        onClick={(event) => ui.activate("report-13-2412", event)}
                      >
                        {ui.text("report-13-2413", "Chart")}
                      </button>
                      <button
                        type={"button"}
                        data-view={"table"}
                        data-native-key="report-13-2414"
                        onClick={(event) => ui.activate("report-13-2414", event)}
                      >
                        {ui.text("report-13-2415", "Table")}
                      </button>
                      <button
                        type={"button"}
                        data-csv={""}
                        title={"Download this chart's data as CSV"}
                        data-native-key="report-13-2416"
                        onClick={(event) => ui.activate("report-13-2416", event)}
                      >
                        {ui.text("report-13-2417", "CSV")}
                      </button>
                    </div>
                    <button
                      type={"button"}
                      className={ui.className("report-13-2418", "v11chev")}
                      aria-label={"Fold or open this box"}
                      tabIndex={"-1"}
                      data-native-key="report-13-2418"
                      onClick={(event) => ui.activate("report-13-2418", event)}
                    ></button>
                  </div>
                  {ui.text("report-13-2419", "\n  ")}
                  <div className={ui.className("report-13-2420", "rc-plot")} data-native-key="report-13-2420">
                    <div
                      className={ui.className("report-13-2421", "rc-legend")}
                      data-native-key="report-13-2421"
                    >
                      <span data-native-key="report-13-2422">
                        <i style={{ background: "#1B5E3F" }} data-native-key="report-13-2423"></i>
                        {ui.text("report-13-2424", "L1 (lowest quote)")}
                      </span>
                      <span data-native-key="report-13-2425">
                        <i style={{ background: "#86b59c" }} data-native-key="report-13-2426"></i>
                        {ui.text("report-13-2427", "Highest quote")}
                      </span>
                    </div>
                    <svg
                      viewBox={"0 0 1000 234"}
                      width={"100%"}
                      role={"img"}
                      style={{ display: "block", overflow: "visible", fontFamily: "var(--font-body)" }}
                      data-native-key="report-13-2428"
                      onClick={(event) => ui.activate("report-13-2428", event)}
                    >
                      <line
                        x1={"230"}
                        x2={"230"}
                        y1={"16"}
                        y2={"228"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-13-2429"
                      ></line>
                      <text
                        x={"230"}
                        y={"10"}
                        fontSize={"10"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-13-2430"
                      >
                        {ui.text("report-13-2431", "L1")}
                      </text>
                      <line
                        x1={"350"}
                        x2={"350"}
                        y1={"16"}
                        y2={"228"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-13-2432"
                      ></line>
                      <text
                        x={"350"}
                        y={"10"}
                        fontSize={"10"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-13-2433"
                      >
                        {ui.text("report-13-2434", "+10 %")}
                      </text>
                      <line
                        x1={"470"}
                        x2={"470"}
                        y1={"16"}
                        y2={"228"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-13-2435"
                      ></line>
                      <text
                        x={"470"}
                        y={"10"}
                        fontSize={"10"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-13-2436"
                      >
                        {ui.text("report-13-2437", "+20 %")}
                      </text>
                      <line
                        x1={"590"}
                        x2={"590"}
                        y1={"16"}
                        y2={"228"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-13-2438"
                      ></line>
                      <text
                        x={"590"}
                        y={"10"}
                        fontSize={"10"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-13-2439"
                      >
                        {ui.text("report-13-2440", "+30 %")}
                      </text>
                      <line
                        x1={"710"}
                        x2={"710"}
                        y1={"16"}
                        y2={"228"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-13-2441"
                      ></line>
                      <text
                        x={"710"}
                        y={"10"}
                        fontSize={"10"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-13-2442"
                      >
                        {ui.text("report-13-2443", "+40 %")}
                      </text>
                      <line
                        x1={"830"}
                        x2={"830"}
                        y1={"16"}
                        y2={"228"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-13-2444"
                      ></line>
                      <text
                        x={"830"}
                        y={"10"}
                        fontSize={"10"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-13-2445"
                      >
                        {ui.text("report-13-2446", "+50 %")}
                      </text>
                      <g
                        className={ui.className("report-13-2447", "mk")}
                        tabIndex={"0"}
                        data-tv={"+35 % above L1"}
                        data-tn={"L1 ₹18,400 · highest ₹24,900"}
                        data-tt={"Gas filter DN50"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-13-2447"
                        onClick={(event) => ui.activate("report-13-2447", event)}
                      >
                        <rect
                          x={"0"}
                          y={"18"}
                          width={"1000"}
                          height={"34"}
                          fill={"transparent"}
                          data-native-key="report-13-2448"
                        ></rect>
                        <text
                          x={"0"}
                          y={"38"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-13-2449"
                        >
                          {ui.text("report-13-2450", "Gas filter DN50")}
                        </text>
                        <line
                          x1={"230"}
                          x2={"650"}
                          y1={"34"}
                          y2={"34"}
                          stroke={"#86b59c"}
                          strokeWidth={"2"}
                          data-native-key="report-13-2451"
                        ></line>
                        <circle
                          cx={"230"}
                          cy={"34"}
                          r={"5"}
                          fill={"#1B5E3F"}
                          stroke={"#fff"}
                          strokeWidth={"2"}
                          data-native-key="report-13-2452"
                        ></circle>
                        <circle
                          cx={"650"}
                          cy={"34"}
                          r={"5"}
                          fill={"#86b59c"}
                          stroke={"#fff"}
                          strokeWidth={"2"}
                          data-native-key="report-13-2453"
                        ></circle>
                        <text
                          x={"662"}
                          y={"38"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-13-2454"
                        >
                          {ui.text("report-13-2455", "₹6,500 saved / unit")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-13-2456", "mk")}
                        tabIndex={"0"}
                        data-tv={"+42 % above L1"}
                        data-tn={"L1 ₹3,150 · highest ₹4,480"}
                        data-tt={"Ball valve DN50"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-13-2456"
                        onClick={(event) => ui.activate("report-13-2456", event)}
                      >
                        <rect
                          x={"0"}
                          y={"52"}
                          width={"1000"}
                          height={"34"}
                          fill={"transparent"}
                          data-native-key="report-13-2457"
                        ></rect>
                        <text
                          x={"0"}
                          y={"72"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-13-2458"
                        >
                          {ui.text("report-13-2459", "Ball valve DN50")}
                        </text>
                        <line
                          x1={"230"}
                          x2={"734"}
                          y1={"68"}
                          y2={"68"}
                          stroke={"#86b59c"}
                          strokeWidth={"2"}
                          data-native-key="report-13-2460"
                        ></line>
                        <circle
                          cx={"230"}
                          cy={"68"}
                          r={"5"}
                          fill={"#1B5E3F"}
                          stroke={"#fff"}
                          strokeWidth={"2"}
                          data-native-key="report-13-2461"
                        ></circle>
                        <circle
                          cx={"734"}
                          cy={"68"}
                          r={"5"}
                          fill={"#86b59c"}
                          stroke={"#fff"}
                          strokeWidth={"2"}
                          data-native-key="report-13-2462"
                        ></circle>
                        <text
                          x={"746"}
                          y={"72"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-13-2463"
                        >
                          {ui.text("report-13-2464", "₹1,330 saved / unit")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-13-2465", "mk")}
                        tabIndex={"0"}
                        data-tv={"+25 % above L1"}
                        data-tn={"L1 ₹9,800 · highest ₹12,250"}
                        data-tt={"Regulator 2 bar"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-13-2465"
                        onClick={(event) => ui.activate("report-13-2465", event)}
                      >
                        <rect
                          x={"0"}
                          y={"86"}
                          width={"1000"}
                          height={"34"}
                          fill={"transparent"}
                          data-native-key="report-13-2466"
                        ></rect>
                        <text
                          x={"0"}
                          y={"106"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-13-2467"
                        >
                          {ui.text("report-13-2468", "Regulator 2 bar")}
                        </text>
                        <line
                          x1={"230"}
                          x2={"530"}
                          y1={"102"}
                          y2={"102"}
                          stroke={"#86b59c"}
                          strokeWidth={"2"}
                          data-native-key="report-13-2469"
                        ></line>
                        <circle
                          cx={"230"}
                          cy={"102"}
                          r={"5"}
                          fill={"#1B5E3F"}
                          stroke={"#fff"}
                          strokeWidth={"2"}
                          data-native-key="report-13-2470"
                        ></circle>
                        <circle
                          cx={"530"}
                          cy={"102"}
                          r={"5"}
                          fill={"#86b59c"}
                          stroke={"#fff"}
                          strokeWidth={"2"}
                          data-native-key="report-13-2471"
                        ></circle>
                        <text
                          x={"542"}
                          y={"106"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-13-2472"
                        >
                          {ui.text("report-13-2473", "₹2,450 saved / unit")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-13-2474", "mk")}
                        tabIndex={"0"}
                        data-tv={"+22 % above L1"}
                        data-tn={"L1 ₹1,68,000 · highest ₹2,05,000"}
                        data-tt={"Gas train DN80"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-13-2474"
                        onClick={(event) => ui.activate("report-13-2474", event)}
                      >
                        <rect
                          x={"0"}
                          y={"120"}
                          width={"1000"}
                          height={"34"}
                          fill={"transparent"}
                          data-native-key="report-13-2475"
                        ></rect>
                        <text
                          x={"0"}
                          y={"140"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-13-2476"
                        >
                          {ui.text("report-13-2477", "Gas train DN80")}
                        </text>
                        <line
                          x1={"230"}
                          x2={"494"}
                          y1={"136"}
                          y2={"136"}
                          stroke={"#86b59c"}
                          strokeWidth={"2"}
                          data-native-key="report-13-2478"
                        ></line>
                        <circle
                          cx={"230"}
                          cy={"136"}
                          r={"5"}
                          fill={"#1B5E3F"}
                          stroke={"#fff"}
                          strokeWidth={"2"}
                          data-native-key="report-13-2479"
                        ></circle>
                        <circle
                          cx={"494"}
                          cy={"136"}
                          r={"5"}
                          fill={"#86b59c"}
                          stroke={"#fff"}
                          strokeWidth={"2"}
                          data-native-key="report-13-2480"
                        ></circle>
                        <text
                          x={"506"}
                          y={"140"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-13-2481"
                        >
                          {ui.text("report-13-2482", "₹37,000 saved / unit")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-13-2483", "mk")}
                        tabIndex={"0"}
                        data-tv={"+24 % above L1"}
                        data-tn={"L1 ₹268 · highest ₹331"}
                        data-tt={"MS pipe 1"}
                        c={""}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-13-2483"
                        onClick={(event) => ui.activate("report-13-2483", event)}
                      >
                        <rect
                          x={"0"}
                          y={"154"}
                          width={"1000"}
                          height={"34"}
                          fill={"transparent"}
                          data-native-key="report-13-2484"
                        ></rect>
                        <text
                          x={"0"}
                          y={"174"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-13-2485"
                        >
                          {ui.text("report-13-2486", 'MS pipe 1" C class (per m)')}
                        </text>
                        <line
                          x1={"230"}
                          x2={"518"}
                          y1={"170"}
                          y2={"170"}
                          stroke={"#86b59c"}
                          strokeWidth={"2"}
                          data-native-key="report-13-2487"
                        ></line>
                        <circle
                          cx={"230"}
                          cy={"170"}
                          r={"5"}
                          fill={"#1B5E3F"}
                          stroke={"#fff"}
                          strokeWidth={"2"}
                          data-native-key="report-13-2488"
                        ></circle>
                        <circle
                          cx={"518"}
                          cy={"170"}
                          r={"5"}
                          fill={"#86b59c"}
                          stroke={"#fff"}
                          strokeWidth={"2"}
                          data-native-key="report-13-2489"
                        ></circle>
                        <text
                          x={"530"}
                          y={"174"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-13-2490"
                        >
                          {ui.text("report-13-2491", "₹63 saved / unit")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-13-2492", "mk")}
                        tabIndex={"0"}
                        data-tv={"+18 % above L1"}
                        data-tn={"L1 ₹3,42,000 · highest ₹4,05,000"}
                        data-tt={"Vaporiser 150 kg/hr"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-13-2492"
                        onClick={(event) => ui.activate("report-13-2492", event)}
                      >
                        <rect
                          x={"0"}
                          y={"188"}
                          width={"1000"}
                          height={"34"}
                          fill={"transparent"}
                          data-native-key="report-13-2493"
                        ></rect>
                        <text
                          x={"0"}
                          y={"208"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-13-2494"
                        >
                          {ui.text("report-13-2495", "Vaporiser 150 kg/hr")}
                        </text>
                        <line
                          x1={"230"}
                          x2={"446"}
                          y1={"204"}
                          y2={"204"}
                          stroke={"#86b59c"}
                          strokeWidth={"2"}
                          data-native-key="report-13-2496"
                        ></line>
                        <circle
                          cx={"230"}
                          cy={"204"}
                          r={"5"}
                          fill={"#1B5E3F"}
                          stroke={"#fff"}
                          strokeWidth={"2"}
                          data-native-key="report-13-2497"
                        ></circle>
                        <circle
                          cx={"446"}
                          cy={"204"}
                          r={"5"}
                          fill={"#86b59c"}
                          stroke={"#fff"}
                          strokeWidth={"2"}
                          data-native-key="report-13-2498"
                        ></circle>
                        <text
                          x={"458"}
                          y={"208"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-13-2499"
                        >
                          {ui.text("report-13-2500", "₹63,000 saved / unit")}
                        </text>
                      </g>
                    </svg>
                  </div>
                  <div
                    className={ui.className("report-13-2501", "rc-table")}
                    hidden={true}
                    data-native-key="report-13-2501"
                  >
                    <table data-native-key="report-13-2502">
                      <thead data-native-key="report-13-2503">
                        <tr
                          data-native-key="report-13-2504"
                          onClick={(event) => ui.activate("report-13-2504", event)}
                        >
                          <th
                            className={ui.className("report-13-2505", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Item"}
                            aria-sort={"none"}
                            data-native-key="report-13-2505"
                            onClick={(event) => ui.activate("report-13-2505", event)}
                          >
                            {ui.text("report-13-2506", "Item")}
                          </th>
                          <th
                            className={ui.className("report-13-2507", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by L1 ₹"}
                            aria-sort={"none"}
                            data-native-key="report-13-2507"
                            onClick={(event) => ui.activate("report-13-2507", event)}
                          >
                            {ui.text("report-13-2508", "L1 ₹")}
                          </th>
                          <th
                            className={ui.className("report-13-2509", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Highest ₹"}
                            aria-sort={"none"}
                            data-native-key="report-13-2509"
                            onClick={(event) => ui.activate("report-13-2509", event)}
                          >
                            {ui.text("report-13-2510", "Highest ₹")}
                          </th>
                          <th
                            className={ui.className("report-13-2511", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Spread"}
                            aria-sort={"none"}
                            data-native-key="report-13-2511"
                            onClick={(event) => ui.activate("report-13-2511", event)}
                          >
                            {ui.text("report-13-2512", "Spread")}
                          </th>
                        </tr>
                      </thead>
                      <tbody data-native-key="report-13-2513">
                        {ui.rows(
                          "report-13-2513",
                          <>
                            {ui.visible("report-13-2514") && (
                              <tr
                                data-native-key="report-13-2514"
                                onClick={(event) => ui.activate("report-13-2514", event)}
                              >
                                <td data-native-key="report-13-2515">
                                  {ui.text("report-13-2516", "Gas filter DN50")}
                                </td>
                                <td data-native-key="report-13-2517">
                                  {ui.text("report-13-2518", "18,400")}
                                </td>
                                <td data-native-key="report-13-2519">
                                  {ui.text("report-13-2520", "24,900")}
                                </td>
                                <td data-native-key="report-13-2521">{ui.text("report-13-2522", "+35 %")}</td>
                              </tr>
                            )}
                            {ui.visible("report-13-2523") && (
                              <tr
                                data-native-key="report-13-2523"
                                onClick={(event) => ui.activate("report-13-2523", event)}
                              >
                                <td data-native-key="report-13-2524">
                                  {ui.text("report-13-2525", "Ball valve DN50")}
                                </td>
                                <td data-native-key="report-13-2526">{ui.text("report-13-2527", "3,150")}</td>
                                <td data-native-key="report-13-2528">{ui.text("report-13-2529", "4,480")}</td>
                                <td data-native-key="report-13-2530">{ui.text("report-13-2531", "+42 %")}</td>
                              </tr>
                            )}
                            {ui.visible("report-13-2532") && (
                              <tr
                                data-native-key="report-13-2532"
                                onClick={(event) => ui.activate("report-13-2532", event)}
                              >
                                <td data-native-key="report-13-2533">
                                  {ui.text("report-13-2534", "Regulator 2 bar")}
                                </td>
                                <td data-native-key="report-13-2535">{ui.text("report-13-2536", "9,800")}</td>
                                <td data-native-key="report-13-2537">
                                  {ui.text("report-13-2538", "12,250")}
                                </td>
                                <td data-native-key="report-13-2539">{ui.text("report-13-2540", "+25 %")}</td>
                              </tr>
                            )}
                            {ui.visible("report-13-2541") && (
                              <tr
                                data-native-key="report-13-2541"
                                onClick={(event) => ui.activate("report-13-2541", event)}
                              >
                                <td data-native-key="report-13-2542">
                                  {ui.text("report-13-2543", "Gas train DN80")}
                                </td>
                                <td data-native-key="report-13-2544">
                                  {ui.text("report-13-2545", "1,68,000")}
                                </td>
                                <td data-native-key="report-13-2546">
                                  {ui.text("report-13-2547", "2,05,000")}
                                </td>
                                <td data-native-key="report-13-2548">{ui.text("report-13-2549", "+22 %")}</td>
                              </tr>
                            )}
                            {ui.visible("report-13-2550") && (
                              <tr
                                data-native-key="report-13-2550"
                                onClick={(event) => ui.activate("report-13-2550", event)}
                              >
                                <td data-native-key="report-13-2551">
                                  {ui.text("report-13-2552", 'MS pipe 1" C class (per m)')}
                                </td>
                                <td data-native-key="report-13-2553">{ui.text("report-13-2554", "268")}</td>
                                <td data-native-key="report-13-2555">{ui.text("report-13-2556", "331")}</td>
                                <td data-native-key="report-13-2557">{ui.text("report-13-2558", "+24 %")}</td>
                              </tr>
                            )}
                            {ui.visible("report-13-2559") && (
                              <tr
                                data-native-key="report-13-2559"
                                onClick={(event) => ui.activate("report-13-2559", event)}
                              >
                                <td data-native-key="report-13-2560">
                                  {ui.text("report-13-2561", "Vaporiser 150 kg/hr")}
                                </td>
                                <td data-native-key="report-13-2562">
                                  {ui.text("report-13-2563", "3,42,000")}
                                </td>
                                <td data-native-key="report-13-2564">
                                  {ui.text("report-13-2565", "4,05,000")}
                                </td>
                                <td data-native-key="report-13-2566">{ui.text("report-13-2567", "+18 %")}</td>
                              </tr>
                            )}
                          </>,
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
                {ui.text("report-13-2568", "\n  ")}
              </div>
              {ui.text("report-13-2569", "\n")}
              <div className={ui.className("report-13-2570", "rv")} data-native-key="report-13-2570">
                <div className={ui.className("report-13-2571", "rv-hero")} data-native-key="report-13-2571">
                  <button
                    type={"button"}
                    className={ui.className("report-13-2572", "rv-back")}
                    data-rv={"back"}
                    data-native-key="report-13-2572"
                    onClick={(event) => ui.activate("report-13-2572", event)}
                  >
                    {ui.text("report-13-2573", "‹ All reports")}
                  </button>
                  <div className={ui.className("report-13-2574", "rv-hrow")} data-native-key="report-13-2574">
                    <div
                      className={ui.className("report-13-2575", "rv-htxt")}
                      data-native-key="report-13-2575"
                    >
                      <span
                        className={ui.className("report-13-2576", "rv-no")}
                        data-native-key="report-13-2576"
                      >
                        {ui.text("report-13-2577", "REPORT 13")}
                      </span>
                      <h2
                        data-native-key="report-13-2578"
                        onClick={(event) => ui.fold("report-13-2578", event)}
                      >
                        {ui.text("report-13-2579", "Price basis history")}
                      </h2>
                      <p data-native-key="report-13-2580">
                        {ui.text(
                          "report-13-2581",
                          "Every price-basis record with the dates it applies from and until — kept on the 1st of each month and whenever an admin changes a price — and which record each month’s reports used.",
                        )}
                      </p>
                    </div>
                    <div className={ui.className("report-13-2582", "rv-dl")} data-native-key="report-13-2582">
                      <button
                        type={"button"}
                        className={ui.className("report-13-2583", "x")}
                        data-rv={"xlsx"}
                        data-native-key="report-13-2583"
                        onClick={(event) => ui.activate("report-13-2583", event)}
                      >
                        {ui.text("report-13-2584", "⬇ Excel")}
                      </button>
                      <button
                        type={"button"}
                        className={ui.className("report-13-2585", "p")}
                        data-rv={"pdf"}
                        data-native-key="report-13-2585"
                        onClick={(event) => ui.activate("report-13-2585", event)}
                      >
                        {ui.text("report-13-2586", "⬇ PDF")}
                      </button>
                    </div>
                  </div>
                </div>
                <div
                  className={ui.className("report-13-2587", "card rv-ctl")}
                  data-native-key="report-13-2587"
                >
                  <label data-native-key="report-13-2588">
                    {ui.text("report-13-2589", "Period")}
                    <select
                      className={ui.className("report-13-2590", "select")}
                      data-rv={"p"}
                      data-native-key="report-13-2590"
                      value={ui.value("report-13-2590", "all")}
                      onChange={(event) => ui.change("report-13-2590", event.target.value, event)}
                    >
                      <option data-native-key="report-13-2591">
                        {ui.text("report-13-2592", "Whole report")}
                      </option>
                      <option data-native-key="report-13-2593">{ui.text("report-13-2594", "Today")}</option>
                      <option data-native-key="report-13-2595">
                        {ui.text("report-13-2596", "Yesterday")}
                      </option>
                      <option data-native-key="report-13-2597">
                        {ui.text("report-13-2598", "This week")}
                      </option>
                      <option data-native-key="report-13-2599">
                        {ui.text("report-13-2600", "Last week")}
                      </option>
                      <option data-native-key="report-13-2601">
                        {ui.text("report-13-2602", "This month")}
                      </option>
                      <option data-native-key="report-13-2603">
                        {ui.text("report-13-2604", "Last month")}
                      </option>
                      <option data-native-key="report-13-2605">
                        {ui.text("report-13-2606", "Last 3 months")}
                      </option>
                      <option data-native-key="report-13-2607">
                        {ui.text("report-13-2608", "Custom dates…")}
                      </option>
                    </select>
                  </label>
                  <label data-native-key="report-13-2609">
                    {ui.text("report-13-2610", "Type")}
                    <select
                      className={ui.className("report-13-2611", "select")}
                      data-rvf={"kind"}
                      data-native-key="report-13-2611"
                      value={ui.value("report-13-2611", "")}
                      onChange={(event) => ui.change("report-13-2611", event.target.value, event)}
                    >
                      <option data-native-key="report-13-2612">{ui.text("report-13-2613", "All")}</option>
                      <option data-native-key="report-13-2614">
                        {ui.text("report-13-2615", "Admin change")}
                      </option>
                      <option data-native-key="report-13-2616">{ui.text("report-13-2617", "Monthly")}</option>
                    </select>
                  </label>
                  <label data-native-key="report-13-2618">
                    {ui.text("report-13-2619", "By")}
                    <select
                      className={ui.className("report-13-2620", "select")}
                      data-rvf={"by"}
                      data-native-key="report-13-2620"
                      value={ui.value("report-13-2620", "")}
                      onChange={(event) => ui.change("report-13-2620", event.target.value, event)}
                    >
                      <option data-native-key="report-13-2621">{ui.text("report-13-2622", "All")}</option>
                      <option data-native-key="report-13-2623">
                        {ui.text("report-13-2624", "Rajender Reddy")}
                      </option>
                    </select>
                  </label>
                  <button
                    type={"button"}
                    className={ui.className("report-13-2625", "btn")}
                    data-rv={"reset"}
                    data-native-key="report-13-2625"
                    onClick={(event) => ui.activate("report-13-2625", event)}
                  >
                    {ui.text("report-13-2626", "Reset")}
                  </button>
                  <div
                    className={ui.className("report-13-2627", "rv-scope")}
                    data-native-key="report-13-2627"
                  >
                    <b data-native-key="report-13-2628">
                      {ui.text("report-13-2629", "Records from 01-Jul-2026 to 03-Dec-2026")}
                    </b>
                    {ui.text("report-13-2630", " · No filters (everything) · 7 of 7 rows")}
                    <span
                      className={ui.className("report-13-2631", "rv-hint")}
                      data-native-key="report-13-2631"
                    >
                      {ui.text("report-13-2632", "Click any bar, slice or number to see the rows behind it")}
                    </span>
                  </div>
                </div>
                <div className={ui.className("report-13-2633", "rv-tiles")} data-native-key="report-13-2633">
                  <div
                    className={ui.className("report-13-2634", "rv-tile")}
                    data-kpi={"0"}
                    title={"Click to see the rows behind Records"}
                    style={{ "--a": "#1B5E3F", "--t": "#E6F0EA" }}
                    data-native-key="report-13-2634"
                    onClick={(event) => ui.activate("report-13-2634", event)}
                  >
                    <div className={ui.className("report-13-2635", "l")} data-native-key="report-13-2635">
                      {ui.text("report-13-2636", "Records")}
                    </div>
                    <div className={ui.className("report-13-2637", "v")} data-native-key="report-13-2637">
                      {ui.text("report-13-2638", "7")}
                    </div>
                    <div
                      className={ui.className("report-13-2639", "s")}
                      data-native-key="report-13-2639"
                    ></div>
                  </div>
                  <div
                    className={ui.className("report-13-2640", "rv-tile")}
                    data-kpi={"1"}
                    title={"Click to see the rows behind Admin changes"}
                    style={{ "--a": "#C08A1E", "--t": "#FBF1DC" }}
                    data-native-key="report-13-2640"
                    onClick={(event) => ui.activate("report-13-2640", event)}
                  >
                    <div className={ui.className("report-13-2641", "l")} data-native-key="report-13-2641">
                      {ui.text("report-13-2642", "Admin changes")}
                    </div>
                    <div className={ui.className("report-13-2643", "v")} data-native-key="report-13-2643">
                      {ui.text("report-13-2644", "1")}
                    </div>
                    <div className={ui.className("report-13-2645", "s")} data-native-key="report-13-2645">
                      {ui.text("report-13-2646", "between monthly records")}
                    </div>
                  </div>
                  <div
                    className={ui.className("report-13-2647", "rv-tile")}
                    data-kpi={"2"}
                    title={"Click to see the rows behind Average LPG ₹/kg"}
                    style={{ "--a": "#B5462B", "--t": "#F8E5DF" }}
                    data-native-key="report-13-2647"
                    onClick={(event) => ui.activate("report-13-2647", event)}
                  >
                    <div className={ui.className("report-13-2648", "l")} data-native-key="report-13-2648">
                      {ui.text("report-13-2649", "Average LPG ₹/kg")}
                    </div>
                    <div className={ui.className("report-13-2650", "v")} data-native-key="report-13-2650">
                      {ui.text("report-13-2651", "₹131.53")}
                    </div>
                    <div
                      className={ui.className("report-13-2652", "s")}
                      data-native-key="report-13-2652"
                    ></div>
                  </div>
                  <div
                    className={ui.className("report-13-2653", "rv-tile")}
                    data-kpi={"3"}
                    title={"Click to see the rows behind Average LDO ₹/L"}
                    style={{ "--a": "#2F5D8A", "--t": "#E3EBF4" }}
                    data-native-key="report-13-2653"
                    onClick={(event) => ui.activate("report-13-2653", event)}
                  >
                    <div className={ui.className("report-13-2654", "l")} data-native-key="report-13-2654">
                      {ui.text("report-13-2655", "Average LDO ₹/L")}
                    </div>
                    <div className={ui.className("report-13-2656", "v")} data-native-key="report-13-2656">
                      {ui.text("report-13-2657", "₹108.21")}
                    </div>
                    <div
                      className={ui.className("report-13-2658", "s")}
                      data-native-key="report-13-2658"
                    ></div>
                  </div>
                </div>
                <div className={ui.className("report-13-2659", "rv-bd")} data-native-key="report-13-2659">
                  <div
                    className={ui.className("report-13-2660", "rv-card")}
                    style={{ "--a": "#1B5E3F" }}
                    data-native-key="report-13-2660"
                  >
                    <h4
                      data-native-key="report-13-2661"
                      onClick={(event) => ui.fold("report-13-2661", event)}
                    >
                      {ui.text("report-13-2662", "Records by type")}
                    </h4>
                    <div className={ui.className("report-13-2663", "sub")} data-native-key="report-13-2663">
                      {ui.text("report-13-2664", "Count of rows")}
                    </div>
                    <svg
                      viewBox={"0 0 540 190"}
                      width={"100%"}
                      role={"img"}
                      style={{ display: "block", fontFamily: "inherit", overflow: "visible" }}
                      data-native-key="report-13-2665"
                      onClick={(event) => ui.activate("report-13-2665", event)}
                    >
                      <path
                        className={ui.className("report-13-2666", "dd")}
                        data-dd={"0"}
                        data-cat={"Monthly"}
                        d={"M92.00 12.00 A80 80 0 1 1 29.45 42.12 L52.91 60.83 A50 50 0 1 0 92.00 42.00 Z"}
                        fill={"#1B5E3F"}
                        stroke={"#fff"}
                        strokeWidth={"2"}
                        data-native-key="report-13-2666"
                        onClick={(event) => ui.activate("report-13-2666", event)}
                      ></path>
                      <path
                        className={ui.className("report-13-2668", "dd")}
                        data-dd={"0"}
                        data-cat={"Admin change"}
                        d={"M29.45 42.12 A80 80 0 0 1 92.00 12.00 L92.00 42.00 A50 50 0 0 0 52.91 60.83 Z"}
                        fill={"#C08A1E"}
                        stroke={"#fff"}
                        strokeWidth={"2"}
                        data-native-key="report-13-2668"
                        onClick={(event) => ui.activate("report-13-2668", event)}
                      ></path>
                      <text
                        x={"92"}
                        y={"90"}
                        fontSize={"20"}
                        fill={"#1F2421"}
                        textAnchor={"middle"}
                        fontWeight={"700"}
                        data-native-key="report-13-2670"
                      >
                        {ui.text("report-13-2671", "7")}
                      </text>
                      <text
                        x={"92"}
                        y={"108"}
                        fontSize={"10.5"}
                        fill={"#5E6A63"}
                        textAnchor={"middle"}
                        data-native-key="report-13-2672"
                      >
                        {ui.text("report-13-2673", "total")}
                      </text>
                      <g
                        className={ui.className("report-13-2674", "dd")}
                        data-dd={"0"}
                        data-cat={"Monthly"}
                        data-native-key="report-13-2674"
                        onClick={(event) => ui.activate("report-13-2674", event)}
                      >
                        <rect
                          x={"204"}
                          y={"7"}
                          width={"322"}
                          height={"21"}
                          fill={"transparent"}
                          data-native-key="report-13-2675"
                        ></rect>
                        <rect
                          x={"210"}
                          y={"12"}
                          width={"12"}
                          height={"12"}
                          rx={"3"}
                          fill={"#1B5E3F"}
                          data-native-key="report-13-2676"
                        ></rect>
                        <text
                          x={"230"}
                          y={"22"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-13-2677"
                        >
                          {ui.text("report-13-2678", "Monthly")}
                        </text>
                        <text
                          x={"520"}
                          y={"22"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"end"}
                          fontWeight={"600"}
                          data-native-key="report-13-2679"
                        >
                          {ui.text("report-13-2680", "6  ·  86%")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-13-2681", "dd")}
                        data-dd={"0"}
                        data-cat={"Admin change"}
                        data-native-key="report-13-2681"
                        onClick={(event) => ui.activate("report-13-2681", event)}
                      >
                        <rect
                          x={"204"}
                          y={"29"}
                          width={"322"}
                          height={"21"}
                          fill={"transparent"}
                          data-native-key="report-13-2682"
                        ></rect>
                        <rect
                          x={"210"}
                          y={"34"}
                          width={"12"}
                          height={"12"}
                          rx={"3"}
                          fill={"#C08A1E"}
                          data-native-key="report-13-2683"
                        ></rect>
                        <text
                          x={"230"}
                          y={"44"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-13-2684"
                        >
                          {ui.text("report-13-2685", "Admin change")}
                        </text>
                        <text
                          x={"520"}
                          y={"44"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"end"}
                          fontWeight={"600"}
                          data-native-key="report-13-2686"
                        >
                          {ui.text("report-13-2687", "1  ·  14%")}
                        </text>
                      </g>
                    </svg>
                  </div>
                </div>
                <div
                  className={ui.className("report-13-2688", "rv-card rv-rows")}
                  style={{ "--a": "#2F5D8A" }}
                  data-native-key="report-13-2688"
                >
                  <h4 data-native-key="report-13-2689" onClick={(event) => ui.fold("report-13-2689", event)}>
                    {ui.text("report-13-2690", "All rows")}
                  </h4>
                  <div className={ui.className("report-13-2691", "sub")} data-native-key="report-13-2691">
                    {ui.text(
                      "report-13-2692",
                      "Exactly what the Excel Data sheet holds · click a lead to open it · source: Priority parameters › Price basis history (web and phone)",
                    )}
                  </div>
                  <div className={ui.className("report-13-2693", "rv-tbl")} data-native-key="report-13-2693">
                    <table
                      className={ui.className("report-13-2694", "rv-t")}
                      data-native-key="report-13-2694"
                    >
                      <thead data-native-key="report-13-2695">
                        <tr
                          data-native-key="report-13-2696"
                          onClick={(event) => ui.activate("report-13-2696", event)}
                        >
                          <th
                            className={ui.className("report-13-2697", "gs-h stk")}
                            data-rvs={"id"}
                            tabIndex={"0"}
                            title={"Sort by Record"}
                            aria-sort={"none"}
                            data-native-key="report-13-2697"
                            onClick={(event) => ui.activate("report-13-2697", event)}
                          >
                            {ui.text("report-13-2698", "Record")}
                          </th>
                          <th
                            className={ui.className("report-13-2699", "gs-h stk stk2")}
                            data-rvs={"eff"}
                            tabIndex={"0"}
                            title={"Sort by Applies from"}
                            aria-sort={"none"}
                            style={{ left: "0px" }}
                            data-native-key="report-13-2699"
                            onClick={(event) => ui.activate("report-13-2699", event)}
                          >
                            {ui.text("report-13-2700", "Applies from")}
                          </th>
                          <th
                            className={ui.className("report-13-2701", "gs-h")}
                            data-rvs={"to"}
                            tabIndex={"0"}
                            title={"Sort by Applies until"}
                            aria-sort={"none"}
                            data-native-key="report-13-2701"
                            onClick={(event) => ui.activate("report-13-2701", event)}
                          >
                            {ui.text("report-13-2702", "Applies until")}
                          </th>
                          <th
                            className={ui.className("report-13-2703", "gs-h")}
                            data-rvs={"how"}
                            tabIndex={"0"}
                            title={"Sort by Until"}
                            aria-sort={"none"}
                            data-native-key="report-13-2703"
                            onClick={(event) => ui.activate("report-13-2703", event)}
                          >
                            {ui.text("report-13-2704", "Until")}
                          </th>
                          <th
                            className={ui.className("report-13-2705", "gs-h")}
                            data-rvs={"m"}
                            tabIndex={"0"}
                            title={"Sort by Month"}
                            aria-sort={"none"}
                            data-native-key="report-13-2705"
                            onClick={(event) => ui.activate("report-13-2705", event)}
                          >
                            {ui.text("report-13-2706", "Month")}
                          </th>
                          <th
                            className={ui.className("report-13-2707", "r gs-h")}
                            data-rvs={"lpg"}
                            tabIndex={"0"}
                            title={"Sort by LPG ₹/kg"}
                            aria-sort={"none"}
                            data-native-key="report-13-2707"
                            onClick={(event) => ui.activate("report-13-2707", event)}
                          >
                            {ui.text("report-13-2708", "LPG ₹/kg")}
                          </th>
                          <th
                            className={ui.className("report-13-2709", "r gs-h")}
                            data-rvs={"netoff"}
                            tabIndex={"0"}
                            title={"Sort by Net-off ₹/kg"}
                            aria-sort={"none"}
                            data-native-key="report-13-2709"
                            onClick={(event) => ui.activate("report-13-2709", event)}
                          >
                            {ui.text("report-13-2710", "Net-off ₹/kg")}
                          </th>
                          <th
                            className={ui.className("report-13-2711", "r gs-h")}
                            data-rvs={"tr"}
                            tabIndex={"0"}
                            title={"Sort by Transport ₹/L"}
                            aria-sort={"none"}
                            data-native-key="report-13-2711"
                            onClick={(event) => ui.activate("report-13-2711", event)}
                          >
                            {ui.text("report-13-2712", "Transport ₹/L")}
                          </th>
                          <th
                            className={ui.className("report-13-2713", "r gs-h")}
                            data-rvs={"mt"}
                            tabIndex={"0"}
                            title={"Sort by Maintenance"}
                            aria-sort={"none"}
                            data-native-key="report-13-2713"
                            onClick={(event) => ui.activate("report-13-2713", event)}
                          >
                            {ui.text("report-13-2714", "Maintenance")}
                          </th>
                          <th
                            className={ui.className("report-13-2715", "r gs-h")}
                            data-rvs={"FO"}
                            tabIndex={"0"}
                            title={"Sort by FO ₹/L"}
                            aria-sort={"none"}
                            data-native-key="report-13-2715"
                            onClick={(event) => ui.activate("report-13-2715", event)}
                          >
                            {ui.text("report-13-2716", "FO ₹/L")}
                          </th>
                          <th
                            className={ui.className("report-13-2717", "r gs-h")}
                            data-rvs={"LDO"}
                            tabIndex={"0"}
                            title={"Sort by LDO ₹/L"}
                            aria-sort={"none"}
                            data-native-key="report-13-2717"
                            onClick={(event) => ui.activate("report-13-2717", event)}
                          >
                            {ui.text("report-13-2718", "LDO ₹/L")}
                          </th>
                          <th
                            className={ui.className("report-13-2719", "r gs-h")}
                            data-rvs={"HSD"}
                            tabIndex={"0"}
                            title={"Sort by HSD ₹/L"}
                            aria-sort={"none"}
                            data-native-key="report-13-2719"
                            onClick={(event) => ui.activate("report-13-2719", event)}
                          >
                            {ui.text("report-13-2720", "HSD ₹/L")}
                          </th>
                          <th
                            className={ui.className("report-13-2721", "r gs-h")}
                            data-rvs={"TPO"}
                            tabIndex={"0"}
                            title={"Sort by Tyre oil ₹/L"}
                            aria-sort={"none"}
                            data-native-key="report-13-2721"
                            onClick={(event) => ui.activate("report-13-2721", event)}
                          >
                            {ui.text("report-13-2722", "Tyre oil ₹/L")}
                          </th>
                          <th
                            className={ui.className("report-13-2723", "r gs-h")}
                            data-rvs={"COAL"}
                            tabIndex={"0"}
                            title={"Sort by Coal ₹/kg"}
                            aria-sort={"none"}
                            data-native-key="report-13-2723"
                            onClick={(event) => ui.activate("report-13-2723", event)}
                          >
                            {ui.text("report-13-2724", "Coal ₹/kg")}
                          </th>
                          <th
                            className={ui.className("report-13-2725", "r gs-h")}
                            data-rvs={"ch"}
                            tabIndex={"0"}
                            title={"Sort by LPG change"}
                            aria-sort={"none"}
                            data-native-key="report-13-2725"
                            onClick={(event) => ui.activate("report-13-2725", event)}
                          >
                            {ui.text("report-13-2726", "LPG change")}
                          </th>
                          <th
                            className={ui.className("report-13-2727", "gs-h")}
                            data-rvs={"kind"}
                            tabIndex={"0"}
                            title={"Sort by Type"}
                            aria-sort={"none"}
                            data-native-key="report-13-2727"
                            onClick={(event) => ui.activate("report-13-2727", event)}
                          >
                            {ui.text("report-13-2728", "Type")}
                          </th>
                          <th
                            className={ui.className("report-13-2729", "w gs-h")}
                            data-rvs={"why"}
                            tabIndex={"0"}
                            title={"Sort by Why"}
                            aria-sort={"none"}
                            data-native-key="report-13-2729"
                            onClick={(event) => ui.activate("report-13-2729", event)}
                          >
                            {ui.text("report-13-2730", "Why")}
                          </th>
                          <th
                            className={ui.className("report-13-2731", "gs-h")}
                            data-rvs={"by"}
                            tabIndex={"0"}
                            title={"Sort by By"}
                            aria-sort={"none"}
                            data-native-key="report-13-2731"
                            onClick={(event) => ui.activate("report-13-2731", event)}
                          >
                            {ui.text("report-13-2732", "By")}
                          </th>
                          <th
                            className={ui.className("report-13-2733", "gs-h")}
                            data-rvs={"at"}
                            tabIndex={"0"}
                            title={"Sort by Recorded"}
                            aria-sort={"none"}
                            data-native-key="report-13-2733"
                            onClick={(event) => ui.activate("report-13-2733", event)}
                          >
                            {ui.text("report-13-2734", "Recorded")}
                          </th>
                        </tr>
                      </thead>
                      <tbody data-native-key="report-13-2735">
                        {ui.rows(
                          "report-13-2735",
                          <>
                            {ui.visible("report-13-2736") && (
                              <tr
                                data-native-key="report-13-2736"
                                onClick={(event) => ui.activate("report-13-2736", event)}
                              >
                                <td
                                  className={ui.className("report-13-2737", "stk")}
                                  data-native-key="report-13-2737"
                                >
                                  {ui.text("report-13-2738", "PB-007")}
                                </td>
                                <td
                                  className={ui.className("report-13-2739", "stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-13-2739"
                                >
                                  {ui.text("report-13-2740", "01-Jul-2026")}
                                </td>
                                <td data-native-key="report-13-2741">
                                  {ui.text("report-13-2742", "31-Jul-2026")}
                                </td>
                                <td data-native-key="report-13-2743">
                                  {ui.text("report-13-2744", "Until the next record")}
                                </td>
                                <td data-native-key="report-13-2745">
                                  {ui.text("report-13-2746", "Jul-2026")}
                                </td>
                                <td
                                  className={ui.className("report-13-2747", "r num")}
                                  data-native-key="report-13-2747"
                                >
                                  {ui.text("report-13-2748", "₹128.40")}
                                </td>
                                <td
                                  className={ui.className("report-13-2749", "r num")}
                                  data-native-key="report-13-2749"
                                >
                                  {ui.text("report-13-2750", "₹12.00")}
                                </td>
                                <td
                                  className={ui.className("report-13-2751", "r num")}
                                  data-native-key="report-13-2751"
                                >
                                  {ui.text("report-13-2752", "₹2.30")}
                                </td>
                                <td
                                  className={ui.className("report-13-2753", "r num")}
                                  data-native-key="report-13-2753"
                                >
                                  {ui.text("report-13-2754", "1.0%")}
                                </td>
                                <td
                                  className={ui.className("report-13-2755", "r num")}
                                  data-native-key="report-13-2755"
                                >
                                  {ui.text("report-13-2756", "₹71.20")}
                                </td>
                                <td
                                  className={ui.className("report-13-2757", "r num")}
                                  data-native-key="report-13-2757"
                                >
                                  {ui.text("report-13-2758", "₹104.50")}
                                </td>
                                <td
                                  className={ui.className("report-13-2759", "r num")}
                                  data-native-key="report-13-2759"
                                >
                                  {ui.text("report-13-2760", "₹94.10")}
                                </td>
                                <td
                                  className={ui.className("report-13-2761", "r num")}
                                  data-native-key="report-13-2761"
                                >
                                  {ui.text("report-13-2762", "₹56.00")}
                                </td>
                                <td
                                  className={ui.className("report-13-2763", "r num")}
                                  data-native-key="report-13-2763"
                                >
                                  {ui.text("report-13-2764", "₹8.80")}
                                </td>
                                <td
                                  className={ui.className("report-13-2765", "r num")}
                                  data-native-key="report-13-2765"
                                >
                                  {ui.text("report-13-2766", "0.0%")}
                                </td>
                                <td data-native-key="report-13-2767">
                                  {ui.text("report-13-2768", "Monthly")}
                                </td>
                                <td
                                  className={ui.className("report-13-2769", "w")}
                                  data-native-key="report-13-2769"
                                >
                                  {ui.text("report-13-2770", "Monthly · HPCL notified price")}
                                </td>
                                <td data-native-key="report-13-2771">
                                  {ui.text("report-13-2772", "Rajender Reddy")}
                                </td>
                                <td data-native-key="report-13-2773">
                                  {ui.text("report-13-2774", "01-Jul 10:05")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-13-2775") && (
                              <tr
                                data-native-key="report-13-2775"
                                onClick={(event) => ui.activate("report-13-2775", event)}
                              >
                                <td
                                  className={ui.className("report-13-2776", "stk")}
                                  data-native-key="report-13-2776"
                                >
                                  {ui.text("report-13-2777", "PB-008")}
                                </td>
                                <td
                                  className={ui.className("report-13-2778", "stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-13-2778"
                                >
                                  {ui.text("report-13-2779", "01-Aug-2026")}
                                </td>
                                <td data-native-key="report-13-2780">
                                  {ui.text("report-13-2781", "31-Aug-2026")}
                                </td>
                                <td data-native-key="report-13-2782">
                                  {ui.text("report-13-2783", "Until the next record")}
                                </td>
                                <td data-native-key="report-13-2784">
                                  {ui.text("report-13-2785", "Aug-2026")}
                                </td>
                                <td
                                  className={ui.className("report-13-2786", "r num")}
                                  data-native-key="report-13-2786"
                                >
                                  {ui.text("report-13-2787", "₹130.15")}
                                </td>
                                <td
                                  className={ui.className("report-13-2788", "r num")}
                                  data-native-key="report-13-2788"
                                >
                                  {ui.text("report-13-2789", "₹12.00")}
                                </td>
                                <td
                                  className={ui.className("report-13-2790", "r num")}
                                  data-native-key="report-13-2790"
                                >
                                  {ui.text("report-13-2791", "₹2.30")}
                                </td>
                                <td
                                  className={ui.className("report-13-2792", "r num")}
                                  data-native-key="report-13-2792"
                                >
                                  {ui.text("report-13-2793", "1.0%")}
                                </td>
                                <td
                                  className={ui.className("report-13-2794", "r num")}
                                  data-native-key="report-13-2794"
                                >
                                  {ui.text("report-13-2795", "₹72.00")}
                                </td>
                                <td
                                  className={ui.className("report-13-2796", "r num")}
                                  data-native-key="report-13-2796"
                                >
                                  {ui.text("report-13-2797", "₹105.80")}
                                </td>
                                <td
                                  className={ui.className("report-13-2798", "r num")}
                                  data-native-key="report-13-2798"
                                >
                                  {ui.text("report-13-2799", "₹94.60")}
                                </td>
                                <td
                                  className={ui.className("report-13-2800", "r num")}
                                  data-native-key="report-13-2800"
                                >
                                  {ui.text("report-13-2801", "₹57.00")}
                                </td>
                                <td
                                  className={ui.className("report-13-2802", "r num")}
                                  data-native-key="report-13-2802"
                                >
                                  {ui.text("report-13-2803", "₹8.80")}
                                </td>
                                <td
                                  className={ui.className("report-13-2804", "r num")}
                                  data-native-key="report-13-2804"
                                >
                                  {ui.text("report-13-2805", "1.4%")}
                                </td>
                                <td data-native-key="report-13-2806">
                                  {ui.text("report-13-2807", "Monthly")}
                                </td>
                                <td
                                  className={ui.className("report-13-2808", "w")}
                                  data-native-key="report-13-2808"
                                >
                                  {ui.text("report-13-2809", "Monthly · HPCL notified price")}
                                </td>
                                <td data-native-key="report-13-2810">
                                  {ui.text("report-13-2811", "Rajender Reddy")}
                                </td>
                                <td data-native-key="report-13-2812">
                                  {ui.text("report-13-2813", "01-Aug 09:50")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-13-2814") && (
                              <tr
                                data-native-key="report-13-2814"
                                onClick={(event) => ui.activate("report-13-2814", event)}
                              >
                                <td
                                  className={ui.className("report-13-2815", "stk")}
                                  data-native-key="report-13-2815"
                                >
                                  {ui.text("report-13-2816", "PB-009")}
                                </td>
                                <td
                                  className={ui.className("report-13-2817", "stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-13-2817"
                                >
                                  {ui.text("report-13-2818", "01-Sep-2026")}
                                </td>
                                <td data-native-key="report-13-2819">
                                  {ui.text("report-13-2820", "30-Sep-2026")}
                                </td>
                                <td data-native-key="report-13-2821">
                                  {ui.text("report-13-2822", "Until the next record")}
                                </td>
                                <td data-native-key="report-13-2823">
                                  {ui.text("report-13-2824", "Sep-2026")}
                                </td>
                                <td
                                  className={ui.className("report-13-2825", "r num")}
                                  data-native-key="report-13-2825"
                                >
                                  {ui.text("report-13-2826", "₹133.63")}
                                </td>
                                <td
                                  className={ui.className("report-13-2827", "r num")}
                                  data-native-key="report-13-2827"
                                >
                                  {ui.text("report-13-2828", "₹12.00")}
                                </td>
                                <td
                                  className={ui.className("report-13-2829", "r num")}
                                  data-native-key="report-13-2829"
                                >
                                  {ui.text("report-13-2830", "₹2.36")}
                                </td>
                                <td
                                  className={ui.className("report-13-2831", "r num")}
                                  data-native-key="report-13-2831"
                                >
                                  {ui.text("report-13-2832", "1.0%")}
                                </td>
                                <td
                                  className={ui.className("report-13-2833", "r num")}
                                  data-native-key="report-13-2833"
                                >
                                  {ui.text("report-13-2834", "₹73.30")}
                                </td>
                                <td
                                  className={ui.className("report-13-2835", "r num")}
                                  data-native-key="report-13-2835"
                                >
                                  {ui.text("report-13-2836", "₹107.00")}
                                </td>
                                <td
                                  className={ui.className("report-13-2837", "r num")}
                                  data-native-key="report-13-2837"
                                >
                                  {ui.text("report-13-2838", "₹95.65")}
                                </td>
                                <td
                                  className={ui.className("report-13-2839", "r num")}
                                  data-native-key="report-13-2839"
                                >
                                  {ui.text("report-13-2840", "₹58.00")}
                                </td>
                                <td
                                  className={ui.className("report-13-2841", "r num")}
                                  data-native-key="report-13-2841"
                                >
                                  {ui.text("report-13-2842", "₹9.00")}
                                </td>
                                <td
                                  className={ui.className("report-13-2843", "r num")}
                                  data-native-key="report-13-2843"
                                >
                                  {ui.text("report-13-2844", "2.7%")}
                                </td>
                                <td data-native-key="report-13-2845">
                                  {ui.text("report-13-2846", "Monthly")}
                                </td>
                                <td
                                  className={ui.className("report-13-2847", "w")}
                                  data-native-key="report-13-2847"
                                >
                                  {ui.text("report-13-2848", "Monthly · HPCL notified price")}
                                </td>
                                <td data-native-key="report-13-2849">
                                  {ui.text("report-13-2850", "Rajender Reddy")}
                                </td>
                                <td data-native-key="report-13-2851">
                                  {ui.text("report-13-2852", "01-Sep 10:20")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-13-2853") && (
                              <tr
                                data-native-key="report-13-2853"
                                onClick={(event) => ui.activate("report-13-2853", event)}
                              >
                                <td
                                  className={ui.className("report-13-2854", "stk")}
                                  data-native-key="report-13-2854"
                                >
                                  {ui.text("report-13-2855", "PB-010")}
                                </td>
                                <td
                                  className={ui.className("report-13-2856", "stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-13-2856"
                                >
                                  {ui.text("report-13-2857", "01-Oct-2026")}
                                </td>
                                <td data-native-key="report-13-2858">
                                  {ui.text("report-13-2859", "31-Oct-2026")}
                                </td>
                                <td data-native-key="report-13-2860">
                                  {ui.text("report-13-2861", "Until the next record")}
                                </td>
                                <td data-native-key="report-13-2862">
                                  {ui.text("report-13-2863", "Oct-2026")}
                                </td>
                                <td
                                  className={ui.className("report-13-2864", "r num")}
                                  data-native-key="report-13-2864"
                                >
                                  {ui.text("report-13-2865", "₹135.10")}
                                </td>
                                <td
                                  className={ui.className("report-13-2866", "r num")}
                                  data-native-key="report-13-2866"
                                >
                                  {ui.text("report-13-2867", "₹12.00")}
                                </td>
                                <td
                                  className={ui.className("report-13-2868", "r num")}
                                  data-native-key="report-13-2868"
                                >
                                  {ui.text("report-13-2869", "₹2.36")}
                                </td>
                                <td
                                  className={ui.className("report-13-2870", "r num")}
                                  data-native-key="report-13-2870"
                                >
                                  {ui.text("report-13-2871", "1.0%")}
                                </td>
                                <td
                                  className={ui.className("report-13-2872", "r num")}
                                  data-native-key="report-13-2872"
                                >
                                  {ui.text("report-13-2873", "₹73.90")}
                                </td>
                                <td
                                  className={ui.className("report-13-2874", "r num")}
                                  data-native-key="report-13-2874"
                                >
                                  {ui.text("report-13-2875", "₹108.20")}
                                </td>
                                <td
                                  className={ui.className("report-13-2876", "r num")}
                                  data-native-key="report-13-2876"
                                >
                                  {ui.text("report-13-2877", "₹96.10")}
                                </td>
                                <td
                                  className={ui.className("report-13-2878", "r num")}
                                  data-native-key="report-13-2878"
                                >
                                  {ui.text("report-13-2879", "₹58.00")}
                                </td>
                                <td
                                  className={ui.className("report-13-2880", "r num")}
                                  data-native-key="report-13-2880"
                                >
                                  {ui.text("report-13-2881", "₹9.00")}
                                </td>
                                <td
                                  className={ui.className("report-13-2882", "r num")}
                                  data-native-key="report-13-2882"
                                >
                                  {ui.text("report-13-2883", "1.1%")}
                                </td>
                                <td data-native-key="report-13-2884">
                                  {ui.text("report-13-2885", "Monthly")}
                                </td>
                                <td
                                  className={ui.className("report-13-2886", "w")}
                                  data-native-key="report-13-2886"
                                >
                                  {ui.text("report-13-2887", "Monthly · HPCL notified price")}
                                </td>
                                <td data-native-key="report-13-2888">
                                  {ui.text("report-13-2889", "Rajender Reddy")}
                                </td>
                                <td data-native-key="report-13-2890">
                                  {ui.text("report-13-2891", "01-Oct 09:40")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-13-2892") && (
                              <tr
                                data-native-key="report-13-2892"
                                onClick={(event) => ui.activate("report-13-2892", event)}
                              >
                                <td
                                  className={ui.className("report-13-2893", "stk")}
                                  data-native-key="report-13-2893"
                                >
                                  {ui.text("report-13-2894", "PB-011")}
                                </td>
                                <td
                                  className={ui.className("report-13-2895", "stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-13-2895"
                                >
                                  {ui.text("report-13-2896", "01-Nov-2026")}
                                </td>
                                <td data-native-key="report-13-2897">
                                  {ui.text("report-13-2898", "15-Nov-2026")}
                                </td>
                                <td data-native-key="report-13-2899">
                                  {ui.text("report-13-2900", "Until the next record")}
                                </td>
                                <td data-native-key="report-13-2901">
                                  {ui.text("report-13-2902", "Nov-2026")}
                                </td>
                                <td
                                  className={ui.className("report-13-2903", "r num")}
                                  data-native-key="report-13-2903"
                                >
                                  {ui.text("report-13-2904", "₹131.85")}
                                </td>
                                <td
                                  className={ui.className("report-13-2905", "r num")}
                                  data-native-key="report-13-2905"
                                >
                                  {ui.text("report-13-2906", "₹12.00")}
                                </td>
                                <td
                                  className={ui.className("report-13-2907", "r num")}
                                  data-native-key="report-13-2907"
                                >
                                  {ui.text("report-13-2908", "₹2.40")}
                                </td>
                                <td
                                  className={ui.className("report-13-2909", "r num")}
                                  data-native-key="report-13-2909"
                                >
                                  {ui.text("report-13-2910", "1.0%")}
                                </td>
                                <td
                                  className={ui.className("report-13-2911", "r num")}
                                  data-native-key="report-13-2911"
                                >
                                  {ui.text("report-13-2912", "₹74.40")}
                                </td>
                                <td
                                  className={ui.className("report-13-2913", "r num")}
                                  data-native-key="report-13-2913"
                                >
                                  {ui.text("report-13-2914", "₹109.00")}
                                </td>
                                <td
                                  className={ui.className("report-13-2915", "r num")}
                                  data-native-key="report-13-2915"
                                >
                                  {ui.text("report-13-2916", "₹96.40")}
                                </td>
                                <td
                                  className={ui.className("report-13-2917", "r num")}
                                  data-native-key="report-13-2917"
                                >
                                  {ui.text("report-13-2918", "₹59.00")}
                                </td>
                                <td
                                  className={ui.className("report-13-2919", "r num")}
                                  data-native-key="report-13-2919"
                                >
                                  {ui.text("report-13-2920", "₹9.20")}
                                </td>
                                <td
                                  className={ui.className("report-13-2921", "r num neg")}
                                  data-native-key="report-13-2921"
                                >
                                  {ui.text("report-13-2922", "-2.4%")}
                                </td>
                                <td data-native-key="report-13-2923">
                                  {ui.text("report-13-2924", "Monthly")}
                                </td>
                                <td
                                  className={ui.className("report-13-2925", "w")}
                                  data-native-key="report-13-2925"
                                >
                                  {ui.text("report-13-2926", "Monthly · HPCL notified price")}
                                </td>
                                <td data-native-key="report-13-2927">
                                  {ui.text("report-13-2928", "Rajender Reddy")}
                                </td>
                                <td data-native-key="report-13-2929">
                                  {ui.text("report-13-2930", "01-Nov 10:10")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-13-2931") && (
                              <tr
                                data-native-key="report-13-2931"
                                onClick={(event) => ui.activate("report-13-2931", event)}
                              >
                                <td
                                  className={ui.className("report-13-2932", "stk")}
                                  data-native-key="report-13-2932"
                                >
                                  {ui.text("report-13-2933", "PB-012")}
                                </td>
                                <td
                                  className={ui.className("report-13-2934", "stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-13-2934"
                                >
                                  {ui.text("report-13-2935", "16-Nov-2026")}
                                </td>
                                <td data-native-key="report-13-2936">
                                  {ui.text("report-13-2937", "30-Nov-2026")}
                                </td>
                                <td data-native-key="report-13-2938">
                                  {ui.text("report-13-2939", "Until the next record")}
                                </td>
                                <td data-native-key="report-13-2940">
                                  {ui.text("report-13-2941", "Nov-2026")}
                                </td>
                                <td
                                  className={ui.className("report-13-2942", "r num")}
                                  data-native-key="report-13-2942"
                                >
                                  {ui.text("report-13-2943", "₹131.85")}
                                </td>
                                <td
                                  className={ui.className("report-13-2944", "r num")}
                                  data-native-key="report-13-2944"
                                >
                                  {ui.text("report-13-2945", "₹12.00")}
                                </td>
                                <td
                                  className={ui.className("report-13-2946", "r num")}
                                  data-native-key="report-13-2946"
                                >
                                  {ui.text("report-13-2947", "₹2.40")}
                                </td>
                                <td
                                  className={ui.className("report-13-2948", "r num")}
                                  data-native-key="report-13-2948"
                                >
                                  {ui.text("report-13-2949", "1.0%")}
                                </td>
                                <td
                                  className={ui.className("report-13-2950", "r num")}
                                  data-native-key="report-13-2950"
                                >
                                  {ui.text("report-13-2951", "₹74.40")}
                                </td>
                                <td
                                  className={ui.className("report-13-2952", "r num")}
                                  data-native-key="report-13-2952"
                                >
                                  {ui.text("report-13-2953", "₹111.50")}
                                </td>
                                <td
                                  className={ui.className("report-13-2954", "r num")}
                                  data-native-key="report-13-2954"
                                >
                                  {ui.text("report-13-2955", "₹96.40")}
                                </td>
                                <td
                                  className={ui.className("report-13-2956", "r num")}
                                  data-native-key="report-13-2956"
                                >
                                  {ui.text("report-13-2957", "₹59.00")}
                                </td>
                                <td
                                  className={ui.className("report-13-2958", "r num")}
                                  data-native-key="report-13-2958"
                                >
                                  {ui.text("report-13-2959", "₹9.20")}
                                </td>
                                <td
                                  className={ui.className("report-13-2960", "r num")}
                                  data-native-key="report-13-2960"
                                >
                                  {ui.text("report-13-2961", "0.0%")}
                                </td>
                                <td data-native-key="report-13-2962">
                                  {ui.text("report-13-2963", "Admin change")}
                                </td>
                                <td
                                  className={ui.className("report-13-2964", "w")}
                                  data-native-key="report-13-2964"
                                >
                                  {ui.text(
                                    "report-13-2965",
                                    "Changed by admin · LDO up ₹2.50/L after the refinery revision",
                                  )}
                                </td>
                                <td data-native-key="report-13-2966">
                                  {ui.text("report-13-2967", "Rajender Reddy")}
                                </td>
                                <td data-native-key="report-13-2968">
                                  {ui.text("report-13-2969", "16-Nov 15:30")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-13-2970") && (
                              <tr
                                data-native-key="report-13-2970"
                                onClick={(event) => ui.activate("report-13-2970", event)}
                              >
                                <td
                                  className={ui.className("report-13-2971", "stk")}
                                  data-native-key="report-13-2971"
                                >
                                  {ui.text("report-13-2972", "PB-013")}
                                </td>
                                <td
                                  className={ui.className("report-13-2973", "stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-13-2973"
                                >
                                  {ui.text("report-13-2974", "01-Dec-2026")}
                                </td>
                                <td data-native-key="report-13-2975"></td>
                                <td data-native-key="report-13-2976">
                                  {ui.text("report-13-2977", "Until changed")}
                                </td>
                                <td data-native-key="report-13-2978">
                                  {ui.text("report-13-2979", "Dec-2026")}
                                </td>
                                <td
                                  className={ui.className("report-13-2980", "r num")}
                                  data-native-key="report-13-2980"
                                >
                                  {ui.text("report-13-2981", "₹129.70")}
                                </td>
                                <td
                                  className={ui.className("report-13-2982", "r num")}
                                  data-native-key="report-13-2982"
                                >
                                  {ui.text("report-13-2983", "₹12.00")}
                                </td>
                                <td
                                  className={ui.className("report-13-2984", "r num")}
                                  data-native-key="report-13-2984"
                                >
                                  {ui.text("report-13-2985", "₹2.40")}
                                </td>
                                <td
                                  className={ui.className("report-13-2986", "r num")}
                                  data-native-key="report-13-2986"
                                >
                                  {ui.text("report-13-2987", "1.0%")}
                                </td>
                                <td
                                  className={ui.className("report-13-2988", "r num")}
                                  data-native-key="report-13-2988"
                                >
                                  {ui.text("report-13-2989", "₹74.80")}
                                </td>
                                <td
                                  className={ui.className("report-13-2990", "r num")}
                                  data-native-key="report-13-2990"
                                >
                                  {ui.text("report-13-2991", "₹111.50")}
                                </td>
                                <td
                                  className={ui.className("report-13-2992", "r num")}
                                  data-native-key="report-13-2992"
                                >
                                  {ui.text("report-13-2993", "₹96.90")}
                                </td>
                                <td
                                  className={ui.className("report-13-2994", "r num")}
                                  data-native-key="report-13-2994"
                                >
                                  {ui.text("report-13-2995", "₹59.00")}
                                </td>
                                <td
                                  className={ui.className("report-13-2996", "r num")}
                                  data-native-key="report-13-2996"
                                >
                                  {ui.text("report-13-2997", "₹9.20")}
                                </td>
                                <td
                                  className={ui.className("report-13-2998", "r num neg")}
                                  data-native-key="report-13-2998"
                                >
                                  {ui.text("report-13-2999", "-1.6%")}
                                </td>
                                <td data-native-key="report-13-3000">
                                  {ui.text("report-13-3001", "Monthly")}
                                </td>
                                <td
                                  className={ui.className("report-13-3002", "w")}
                                  data-native-key="report-13-3002"
                                >
                                  {ui.text("report-13-3003", "Monthly · HPCL notified price")}
                                </td>
                                <td data-native-key="report-13-3004">
                                  {ui.text("report-13-3005", "Rajender Reddy")}
                                </td>
                                <td data-native-key="report-13-3006">
                                  {ui.text("report-13-3007", "01-Dec 09:55")}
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
                  className={ui.className("report-13-3008", "rv-card")}
                  style={{ "--a": "#2F5D8A" }}
                  data-native-key="report-13-3008"
                >
                  <h4 data-native-key="report-13-3009" onClick={(event) => ui.fold("report-13-3009", event)}>
                    {ui.text("report-13-3010", "LPG and liquid fuels, record by record")}
                  </h4>
                  <div className={ui.className("report-13-3011", "sub")} data-native-key="report-13-3011">
                    {ui.text(
                      "report-13-3012",
                      "₹ per kg for LPG, ₹ per litre for the liquid fuels · not tied to the period",
                    )}
                  </div>
                  <div className={ui.className("report-13-3013", "rv-tbl")} data-native-key="report-13-3013">
                    <table
                      className={ui.className("report-13-3014", "rv-t")}
                      data-native-key="report-13-3014"
                    >
                      <thead data-native-key="report-13-3015">
                        <tr
                          data-native-key="report-13-3016"
                          onClick={(event) => ui.activate("report-13-3016", event)}
                        >
                          <th
                            className={ui.className("report-13-3017", "stk")}
                            data-native-key="report-13-3017"
                            onClick={(event) => ui.activate("report-13-3017", event)}
                          >
                            {ui.text("report-13-3018", "In force from")}
                          </th>
                          <th
                            className={ui.className("report-13-3019", "stk stk2")}
                            style={{ left: "0px" }}
                            data-native-key="report-13-3019"
                            onClick={(event) => ui.activate("report-13-3019", event)}
                          >
                            {ui.text("report-13-3020", "Record")}
                          </th>
                          <th
                            className={ui.className("report-13-3021", "r")}
                            data-native-key="report-13-3021"
                            onClick={(event) => ui.activate("report-13-3021", event)}
                          >
                            {ui.text("report-13-3022", "LPG ₹/kg")}
                          </th>
                          <th
                            className={ui.className("report-13-3023", "r")}
                            data-native-key="report-13-3023"
                            onClick={(event) => ui.activate("report-13-3023", event)}
                          >
                            {ui.text("report-13-3024", "LDO ₹/L")}
                          </th>
                          <th
                            className={ui.className("report-13-3025", "r")}
                            data-native-key="report-13-3025"
                            onClick={(event) => ui.activate("report-13-3025", event)}
                          >
                            {ui.text("report-13-3026", "HSD ₹/L")}
                          </th>
                          <th
                            className={ui.className("report-13-3027", "r")}
                            data-native-key="report-13-3027"
                            onClick={(event) => ui.activate("report-13-3027", event)}
                          >
                            {ui.text("report-13-3028", "FO ₹/L")}
                          </th>
                          <th
                            className={ui.className("report-13-3029", "r")}
                            data-native-key="report-13-3029"
                            onClick={(event) => ui.activate("report-13-3029", event)}
                          >
                            {ui.text("report-13-3030", "Tyre oil ₹/L")}
                          </th>
                        </tr>
                      </thead>
                      <tbody data-native-key="report-13-3031">
                        {ui.rows(
                          "report-13-3031",
                          <>
                            {ui.visible("report-13-3032") && (
                              <tr
                                data-native-key="report-13-3032"
                                onClick={(event) => ui.activate("report-13-3032", event)}
                              >
                                <td
                                  className={ui.className("report-13-3033", "stk")}
                                  data-native-key="report-13-3033"
                                >
                                  {ui.text("report-13-3034", "01-Jul-2026")}
                                </td>
                                <td
                                  className={ui.className("report-13-3035", "stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-13-3035"
                                >
                                  {ui.text("report-13-3036", "PB-007")}
                                </td>
                                <td
                                  className={ui.className("report-13-3037", "r num")}
                                  data-native-key="report-13-3037"
                                >
                                  {ui.text("report-13-3038", "₹128.40")}
                                </td>
                                <td
                                  className={ui.className("report-13-3039", "r num")}
                                  data-native-key="report-13-3039"
                                >
                                  {ui.text("report-13-3040", "₹104.50")}
                                </td>
                                <td
                                  className={ui.className("report-13-3041", "r num")}
                                  data-native-key="report-13-3041"
                                >
                                  {ui.text("report-13-3042", "₹94.10")}
                                </td>
                                <td
                                  className={ui.className("report-13-3043", "r num")}
                                  data-native-key="report-13-3043"
                                >
                                  {ui.text("report-13-3044", "₹71.20")}
                                </td>
                                <td
                                  className={ui.className("report-13-3045", "r num")}
                                  data-native-key="report-13-3045"
                                >
                                  {ui.text("report-13-3046", "₹56.00")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-13-3047") && (
                              <tr
                                data-native-key="report-13-3047"
                                onClick={(event) => ui.activate("report-13-3047", event)}
                              >
                                <td
                                  className={ui.className("report-13-3048", "stk")}
                                  data-native-key="report-13-3048"
                                >
                                  {ui.text("report-13-3049", "01-Aug-2026")}
                                </td>
                                <td
                                  className={ui.className("report-13-3050", "stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-13-3050"
                                >
                                  {ui.text("report-13-3051", "PB-008")}
                                </td>
                                <td
                                  className={ui.className("report-13-3052", "r num")}
                                  data-native-key="report-13-3052"
                                >
                                  {ui.text("report-13-3053", "₹130.15")}
                                </td>
                                <td
                                  className={ui.className("report-13-3054", "r num")}
                                  data-native-key="report-13-3054"
                                >
                                  {ui.text("report-13-3055", "₹105.80")}
                                </td>
                                <td
                                  className={ui.className("report-13-3056", "r num")}
                                  data-native-key="report-13-3056"
                                >
                                  {ui.text("report-13-3057", "₹94.60")}
                                </td>
                                <td
                                  className={ui.className("report-13-3058", "r num")}
                                  data-native-key="report-13-3058"
                                >
                                  {ui.text("report-13-3059", "₹72.00")}
                                </td>
                                <td
                                  className={ui.className("report-13-3060", "r num")}
                                  data-native-key="report-13-3060"
                                >
                                  {ui.text("report-13-3061", "₹57.00")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-13-3062") && (
                              <tr
                                data-native-key="report-13-3062"
                                onClick={(event) => ui.activate("report-13-3062", event)}
                              >
                                <td
                                  className={ui.className("report-13-3063", "stk")}
                                  data-native-key="report-13-3063"
                                >
                                  {ui.text("report-13-3064", "01-Sep-2026")}
                                </td>
                                <td
                                  className={ui.className("report-13-3065", "stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-13-3065"
                                >
                                  {ui.text("report-13-3066", "PB-009")}
                                </td>
                                <td
                                  className={ui.className("report-13-3067", "r num")}
                                  data-native-key="report-13-3067"
                                >
                                  {ui.text("report-13-3068", "₹133.63")}
                                </td>
                                <td
                                  className={ui.className("report-13-3069", "r num")}
                                  data-native-key="report-13-3069"
                                >
                                  {ui.text("report-13-3070", "₹107.00")}
                                </td>
                                <td
                                  className={ui.className("report-13-3071", "r num")}
                                  data-native-key="report-13-3071"
                                >
                                  {ui.text("report-13-3072", "₹95.65")}
                                </td>
                                <td
                                  className={ui.className("report-13-3073", "r num")}
                                  data-native-key="report-13-3073"
                                >
                                  {ui.text("report-13-3074", "₹73.30")}
                                </td>
                                <td
                                  className={ui.className("report-13-3075", "r num")}
                                  data-native-key="report-13-3075"
                                >
                                  {ui.text("report-13-3076", "₹58.00")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-13-3077") && (
                              <tr
                                data-native-key="report-13-3077"
                                onClick={(event) => ui.activate("report-13-3077", event)}
                              >
                                <td
                                  className={ui.className("report-13-3078", "stk")}
                                  data-native-key="report-13-3078"
                                >
                                  {ui.text("report-13-3079", "01-Oct-2026")}
                                </td>
                                <td
                                  className={ui.className("report-13-3080", "stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-13-3080"
                                >
                                  {ui.text("report-13-3081", "PB-010")}
                                </td>
                                <td
                                  className={ui.className("report-13-3082", "r num")}
                                  data-native-key="report-13-3082"
                                >
                                  {ui.text("report-13-3083", "₹135.10")}
                                </td>
                                <td
                                  className={ui.className("report-13-3084", "r num")}
                                  data-native-key="report-13-3084"
                                >
                                  {ui.text("report-13-3085", "₹108.20")}
                                </td>
                                <td
                                  className={ui.className("report-13-3086", "r num")}
                                  data-native-key="report-13-3086"
                                >
                                  {ui.text("report-13-3087", "₹96.10")}
                                </td>
                                <td
                                  className={ui.className("report-13-3088", "r num")}
                                  data-native-key="report-13-3088"
                                >
                                  {ui.text("report-13-3089", "₹73.90")}
                                </td>
                                <td
                                  className={ui.className("report-13-3090", "r num")}
                                  data-native-key="report-13-3090"
                                >
                                  {ui.text("report-13-3091", "₹58.00")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-13-3092") && (
                              <tr
                                data-native-key="report-13-3092"
                                onClick={(event) => ui.activate("report-13-3092", event)}
                              >
                                <td
                                  className={ui.className("report-13-3093", "stk")}
                                  data-native-key="report-13-3093"
                                >
                                  {ui.text("report-13-3094", "01-Nov-2026")}
                                </td>
                                <td
                                  className={ui.className("report-13-3095", "stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-13-3095"
                                >
                                  {ui.text("report-13-3096", "PB-011")}
                                </td>
                                <td
                                  className={ui.className("report-13-3097", "r num")}
                                  data-native-key="report-13-3097"
                                >
                                  {ui.text("report-13-3098", "₹131.85")}
                                </td>
                                <td
                                  className={ui.className("report-13-3099", "r num")}
                                  data-native-key="report-13-3099"
                                >
                                  {ui.text("report-13-3100", "₹109.00")}
                                </td>
                                <td
                                  className={ui.className("report-13-3101", "r num")}
                                  data-native-key="report-13-3101"
                                >
                                  {ui.text("report-13-3102", "₹96.40")}
                                </td>
                                <td
                                  className={ui.className("report-13-3103", "r num")}
                                  data-native-key="report-13-3103"
                                >
                                  {ui.text("report-13-3104", "₹74.40")}
                                </td>
                                <td
                                  className={ui.className("report-13-3105", "r num")}
                                  data-native-key="report-13-3105"
                                >
                                  {ui.text("report-13-3106", "₹59.00")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-13-3107") && (
                              <tr
                                data-native-key="report-13-3107"
                                onClick={(event) => ui.activate("report-13-3107", event)}
                              >
                                <td
                                  className={ui.className("report-13-3108", "stk")}
                                  data-native-key="report-13-3108"
                                >
                                  {ui.text("report-13-3109", "16-Nov-2026")}
                                </td>
                                <td
                                  className={ui.className("report-13-3110", "stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-13-3110"
                                >
                                  {ui.text("report-13-3111", "PB-012")}
                                </td>
                                <td
                                  className={ui.className("report-13-3112", "r num")}
                                  data-native-key="report-13-3112"
                                >
                                  {ui.text("report-13-3113", "₹131.85")}
                                </td>
                                <td
                                  className={ui.className("report-13-3114", "r num")}
                                  data-native-key="report-13-3114"
                                >
                                  {ui.text("report-13-3115", "₹111.50")}
                                </td>
                                <td
                                  className={ui.className("report-13-3116", "r num")}
                                  data-native-key="report-13-3116"
                                >
                                  {ui.text("report-13-3117", "₹96.40")}
                                </td>
                                <td
                                  className={ui.className("report-13-3118", "r num")}
                                  data-native-key="report-13-3118"
                                >
                                  {ui.text("report-13-3119", "₹74.40")}
                                </td>
                                <td
                                  className={ui.className("report-13-3120", "r num")}
                                  data-native-key="report-13-3120"
                                >
                                  {ui.text("report-13-3121", "₹59.00")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-13-3122") && (
                              <tr
                                data-native-key="report-13-3122"
                                onClick={(event) => ui.activate("report-13-3122", event)}
                              >
                                <td
                                  className={ui.className("report-13-3123", "stk")}
                                  data-native-key="report-13-3123"
                                >
                                  {ui.text("report-13-3124", "01-Dec-2026")}
                                </td>
                                <td
                                  className={ui.className("report-13-3125", "stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-13-3125"
                                >
                                  {ui.text("report-13-3126", "PB-013")}
                                </td>
                                <td
                                  className={ui.className("report-13-3127", "r num")}
                                  data-native-key="report-13-3127"
                                >
                                  {ui.text("report-13-3128", "₹129.70")}
                                </td>
                                <td
                                  className={ui.className("report-13-3129", "r num")}
                                  data-native-key="report-13-3129"
                                >
                                  {ui.text("report-13-3130", "₹111.50")}
                                </td>
                                <td
                                  className={ui.className("report-13-3131", "r num")}
                                  data-native-key="report-13-3131"
                                >
                                  {ui.text("report-13-3132", "₹96.90")}
                                </td>
                                <td
                                  className={ui.className("report-13-3133", "r num")}
                                  data-native-key="report-13-3133"
                                >
                                  {ui.text("report-13-3134", "₹74.80")}
                                </td>
                                <td
                                  className={ui.className("report-13-3135", "r num")}
                                  data-native-key="report-13-3135"
                                >
                                  {ui.text("report-13-3136", "₹59.00")}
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
                  className={ui.className("report-13-3137", "rv-card")}
                  style={{ "--a": "#6B4E8C" }}
                  data-native-key="report-13-3137"
                >
                  <h4 data-native-key="report-13-3138" onClick={(event) => ui.fold("report-13-3138", event)}>
                    {ui.text("report-13-3139", "Which record each month’s reports use")}
                  </h4>
                  <div className={ui.className("report-13-3140", "sub")} data-native-key="report-13-3140">
                    {ui.text(
                      "report-13-3141",
                      "The record in force on the last day of the month (today for December). A second record in a month applies from its date. · not tied to the period",
                    )}
                  </div>
                  <div className={ui.className("report-13-3142", "rv-tbl")} data-native-key="report-13-3142">
                    <table
                      className={ui.className("report-13-3143", "rv-t")}
                      data-native-key="report-13-3143"
                    >
                      <thead data-native-key="report-13-3144">
                        <tr
                          data-native-key="report-13-3145"
                          onClick={(event) => ui.activate("report-13-3145", event)}
                        >
                          <th
                            className={ui.className("report-13-3146", "stk")}
                            data-native-key="report-13-3146"
                            onClick={(event) => ui.activate("report-13-3146", event)}
                          >
                            {ui.text("report-13-3147", "Month")}
                          </th>
                          <th
                            className={ui.className("report-13-3148", "stk stk2")}
                            style={{ left: "0px" }}
                            data-native-key="report-13-3148"
                            onClick={(event) => ui.activate("report-13-3148", event)}
                          >
                            {ui.text("report-13-3149", "Record on the 1st")}
                          </th>
                          <th
                            data-native-key="report-13-3150"
                            onClick={(event) => ui.activate("report-13-3150", event)}
                          >
                            {ui.text("report-13-3151", "Record at month end")}
                          </th>
                          <th
                            className={ui.className("report-13-3152", "r")}
                            data-native-key="report-13-3152"
                            onClick={(event) => ui.activate("report-13-3152", event)}
                          >
                            {ui.text("report-13-3153", "LPG ₹/kg")}
                          </th>
                          <th
                            className={ui.className("report-13-3154", "r")}
                            data-native-key="report-13-3154"
                            onClick={(event) => ui.activate("report-13-3154", event)}
                          >
                            {ui.text("report-13-3155", "LDO ₹/L")}
                          </th>
                          <th
                            className={ui.className("report-13-3156", "r")}
                            data-native-key="report-13-3156"
                            onClick={(event) => ui.activate("report-13-3156", event)}
                          >
                            {ui.text("report-13-3157", "FO ₹/L")}
                          </th>
                          <th
                            className={ui.className("report-13-3158", "r")}
                            data-native-key="report-13-3158"
                            onClick={(event) => ui.activate("report-13-3158", event)}
                          >
                            {ui.text("report-13-3159", "HSD ₹/L")}
                          </th>
                          <th
                            className={ui.className("report-13-3160", "r")}
                            data-native-key="report-13-3160"
                            onClick={(event) => ui.activate("report-13-3160", event)}
                          >
                            {ui.text("report-13-3161", "Records in month")}
                          </th>
                          <th
                            data-native-key="report-13-3162"
                            onClick={(event) => ui.activate("report-13-3162", event)}
                          >
                            {ui.text("report-13-3163", "Changed mid-month")}
                          </th>
                        </tr>
                      </thead>
                      <tbody data-native-key="report-13-3164">
                        {ui.rows(
                          "report-13-3164",
                          <>
                            {ui.visible("report-13-3165") && (
                              <tr
                                data-native-key="report-13-3165"
                                onClick={(event) => ui.activate("report-13-3165", event)}
                              >
                                <td
                                  className={ui.className("report-13-3166", "stk")}
                                  data-native-key="report-13-3166"
                                >
                                  {ui.text("report-13-3167", "Jul-2026")}
                                </td>
                                <td
                                  className={ui.className("report-13-3168", "stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-13-3168"
                                >
                                  {ui.text("report-13-3169", "PB-007")}
                                </td>
                                <td data-native-key="report-13-3170">
                                  {ui.text("report-13-3171", "PB-007")}
                                </td>
                                <td
                                  className={ui.className("report-13-3172", "r num")}
                                  data-native-key="report-13-3172"
                                >
                                  {ui.text("report-13-3173", "₹128.40")}
                                </td>
                                <td
                                  className={ui.className("report-13-3174", "r num")}
                                  data-native-key="report-13-3174"
                                >
                                  {ui.text("report-13-3175", "₹104.50")}
                                </td>
                                <td
                                  className={ui.className("report-13-3176", "r num")}
                                  data-native-key="report-13-3176"
                                >
                                  {ui.text("report-13-3177", "₹71.20")}
                                </td>
                                <td
                                  className={ui.className("report-13-3178", "r num")}
                                  data-native-key="report-13-3178"
                                >
                                  {ui.text("report-13-3179", "₹94.10")}
                                </td>
                                <td
                                  className={ui.className("report-13-3180", "r num")}
                                  data-native-key="report-13-3180"
                                >
                                  {ui.text("report-13-3181", "1")}
                                </td>
                                <td data-native-key="report-13-3182">{ui.text("report-13-3183", "No")}</td>
                              </tr>
                            )}
                            {ui.visible("report-13-3184") && (
                              <tr
                                data-native-key="report-13-3184"
                                onClick={(event) => ui.activate("report-13-3184", event)}
                              >
                                <td
                                  className={ui.className("report-13-3185", "stk")}
                                  data-native-key="report-13-3185"
                                >
                                  {ui.text("report-13-3186", "Aug-2026")}
                                </td>
                                <td
                                  className={ui.className("report-13-3187", "stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-13-3187"
                                >
                                  {ui.text("report-13-3188", "PB-008")}
                                </td>
                                <td data-native-key="report-13-3189">
                                  {ui.text("report-13-3190", "PB-008")}
                                </td>
                                <td
                                  className={ui.className("report-13-3191", "r num")}
                                  data-native-key="report-13-3191"
                                >
                                  {ui.text("report-13-3192", "₹130.15")}
                                </td>
                                <td
                                  className={ui.className("report-13-3193", "r num")}
                                  data-native-key="report-13-3193"
                                >
                                  {ui.text("report-13-3194", "₹105.80")}
                                </td>
                                <td
                                  className={ui.className("report-13-3195", "r num")}
                                  data-native-key="report-13-3195"
                                >
                                  {ui.text("report-13-3196", "₹72.00")}
                                </td>
                                <td
                                  className={ui.className("report-13-3197", "r num")}
                                  data-native-key="report-13-3197"
                                >
                                  {ui.text("report-13-3198", "₹94.60")}
                                </td>
                                <td
                                  className={ui.className("report-13-3199", "r num")}
                                  data-native-key="report-13-3199"
                                >
                                  {ui.text("report-13-3200", "1")}
                                </td>
                                <td data-native-key="report-13-3201">{ui.text("report-13-3202", "No")}</td>
                              </tr>
                            )}
                            {ui.visible("report-13-3203") && (
                              <tr
                                data-native-key="report-13-3203"
                                onClick={(event) => ui.activate("report-13-3203", event)}
                              >
                                <td
                                  className={ui.className("report-13-3204", "stk")}
                                  data-native-key="report-13-3204"
                                >
                                  {ui.text("report-13-3205", "Sep-2026")}
                                </td>
                                <td
                                  className={ui.className("report-13-3206", "stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-13-3206"
                                >
                                  {ui.text("report-13-3207", "PB-009")}
                                </td>
                                <td data-native-key="report-13-3208">
                                  {ui.text("report-13-3209", "PB-009")}
                                </td>
                                <td
                                  className={ui.className("report-13-3210", "r num")}
                                  data-native-key="report-13-3210"
                                >
                                  {ui.text("report-13-3211", "₹133.63")}
                                </td>
                                <td
                                  className={ui.className("report-13-3212", "r num")}
                                  data-native-key="report-13-3212"
                                >
                                  {ui.text("report-13-3213", "₹107.00")}
                                </td>
                                <td
                                  className={ui.className("report-13-3214", "r num")}
                                  data-native-key="report-13-3214"
                                >
                                  {ui.text("report-13-3215", "₹73.30")}
                                </td>
                                <td
                                  className={ui.className("report-13-3216", "r num")}
                                  data-native-key="report-13-3216"
                                >
                                  {ui.text("report-13-3217", "₹95.65")}
                                </td>
                                <td
                                  className={ui.className("report-13-3218", "r num")}
                                  data-native-key="report-13-3218"
                                >
                                  {ui.text("report-13-3219", "1")}
                                </td>
                                <td data-native-key="report-13-3220">{ui.text("report-13-3221", "No")}</td>
                              </tr>
                            )}
                            {ui.visible("report-13-3222") && (
                              <tr
                                data-native-key="report-13-3222"
                                onClick={(event) => ui.activate("report-13-3222", event)}
                              >
                                <td
                                  className={ui.className("report-13-3223", "stk")}
                                  data-native-key="report-13-3223"
                                >
                                  {ui.text("report-13-3224", "Oct-2026")}
                                </td>
                                <td
                                  className={ui.className("report-13-3225", "stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-13-3225"
                                >
                                  {ui.text("report-13-3226", "PB-010")}
                                </td>
                                <td data-native-key="report-13-3227">
                                  {ui.text("report-13-3228", "PB-010")}
                                </td>
                                <td
                                  className={ui.className("report-13-3229", "r num")}
                                  data-native-key="report-13-3229"
                                >
                                  {ui.text("report-13-3230", "₹135.10")}
                                </td>
                                <td
                                  className={ui.className("report-13-3231", "r num")}
                                  data-native-key="report-13-3231"
                                >
                                  {ui.text("report-13-3232", "₹108.20")}
                                </td>
                                <td
                                  className={ui.className("report-13-3233", "r num")}
                                  data-native-key="report-13-3233"
                                >
                                  {ui.text("report-13-3234", "₹73.90")}
                                </td>
                                <td
                                  className={ui.className("report-13-3235", "r num")}
                                  data-native-key="report-13-3235"
                                >
                                  {ui.text("report-13-3236", "₹96.10")}
                                </td>
                                <td
                                  className={ui.className("report-13-3237", "r num")}
                                  data-native-key="report-13-3237"
                                >
                                  {ui.text("report-13-3238", "1")}
                                </td>
                                <td data-native-key="report-13-3239">{ui.text("report-13-3240", "No")}</td>
                              </tr>
                            )}
                            {ui.visible("report-13-3241") && (
                              <tr
                                data-native-key="report-13-3241"
                                onClick={(event) => ui.activate("report-13-3241", event)}
                              >
                                <td
                                  className={ui.className("report-13-3242", "stk")}
                                  data-native-key="report-13-3242"
                                >
                                  {ui.text("report-13-3243", "Nov-2026")}
                                </td>
                                <td
                                  className={ui.className("report-13-3244", "stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-13-3244"
                                >
                                  {ui.text("report-13-3245", "PB-011")}
                                </td>
                                <td data-native-key="report-13-3246">
                                  {ui.text("report-13-3247", "PB-012")}
                                </td>
                                <td
                                  className={ui.className("report-13-3248", "r num")}
                                  data-native-key="report-13-3248"
                                >
                                  {ui.text("report-13-3249", "₹131.85")}
                                </td>
                                <td
                                  className={ui.className("report-13-3250", "r num")}
                                  data-native-key="report-13-3250"
                                >
                                  {ui.text("report-13-3251", "₹111.50")}
                                </td>
                                <td
                                  className={ui.className("report-13-3252", "r num")}
                                  data-native-key="report-13-3252"
                                >
                                  {ui.text("report-13-3253", "₹74.40")}
                                </td>
                                <td
                                  className={ui.className("report-13-3254", "r num")}
                                  data-native-key="report-13-3254"
                                >
                                  {ui.text("report-13-3255", "₹96.40")}
                                </td>
                                <td
                                  className={ui.className("report-13-3256", "r num")}
                                  data-native-key="report-13-3256"
                                >
                                  {ui.text("report-13-3257", "2")}
                                </td>
                                <td data-native-key="report-13-3258">{ui.text("report-13-3259", "Yes")}</td>
                              </tr>
                            )}
                            {ui.visible("report-13-3260") && (
                              <tr
                                data-native-key="report-13-3260"
                                onClick={(event) => ui.activate("report-13-3260", event)}
                              >
                                <td
                                  className={ui.className("report-13-3261", "stk")}
                                  data-native-key="report-13-3261"
                                >
                                  {ui.text("report-13-3262", "Dec-2026")}
                                </td>
                                <td
                                  className={ui.className("report-13-3263", "stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-13-3263"
                                >
                                  {ui.text("report-13-3264", "PB-013")}
                                </td>
                                <td data-native-key="report-13-3265">
                                  {ui.text("report-13-3266", "PB-013")}
                                </td>
                                <td
                                  className={ui.className("report-13-3267", "r num")}
                                  data-native-key="report-13-3267"
                                >
                                  {ui.text("report-13-3268", "₹129.70")}
                                </td>
                                <td
                                  className={ui.className("report-13-3269", "r num")}
                                  data-native-key="report-13-3269"
                                >
                                  {ui.text("report-13-3270", "₹111.50")}
                                </td>
                                <td
                                  className={ui.className("report-13-3271", "r num")}
                                  data-native-key="report-13-3271"
                                >
                                  {ui.text("report-13-3272", "₹74.80")}
                                </td>
                                <td
                                  className={ui.className("report-13-3273", "r num")}
                                  data-native-key="report-13-3273"
                                >
                                  {ui.text("report-13-3274", "₹96.90")}
                                </td>
                                <td
                                  className={ui.className("report-13-3275", "r num")}
                                  data-native-key="report-13-3275"
                                >
                                  {ui.text("report-13-3276", "1")}
                                </td>
                                <td data-native-key="report-13-3277">{ui.text("report-13-3278", "No")}</td>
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
        {ui.text("report-13-3280", "\n")}
        <div
          className={ui.className("report-13-3281", "rc-tip")}
          hidden={true}
          data-native-key="report-13-3281"
        ></div>
      </section>
    </div>
  );
}
