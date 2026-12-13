// Native JSX migrated from the supplied Grid design. No HTML parser or runtime scripts.
export default function Report15Screen({ ui }) {
  return (
    <div className="native-document native-outer" data-native-screen="report-15">
      <section
        className={ui.className("report-15-1", "mockup-section active")}
        id={"reports"}
        data-native-key="report-15-1"
      >
        <div className={ui.className("report-15-2", "app-shell")} data-native-key="report-15-2">
          <aside className={ui.className("report-15-3", "app-side")} data-native-key="report-15-3">
            {ui.text("report-15-4", "\n  ")}
            <a
              className={ui.className("report-15-5", "brand")}
              href={"#overview"}
              title={"Back to the overview"}
              data-native-key="report-15-5"
              onClick={(event) => ui.activate("report-15-5", event)}
            >
              <span
                className={ui.className("report-15-6", "brand-logo")}
                role={"img"}
                aria-label={"Clear Energy"}
                data-native-key="report-15-6"
                onClick={(event) => ui.activate("report-15-6", event)}
              ></span>
            </a>
            {ui.text("report-15-7", "\n  ")}
            <nav className={ui.className("report-15-8", "app-nav")} data-native-key="report-15-8">
              {ui.text("report-15-9", "\n    ")}
              <div className={ui.className("report-15-10", "nav-group")} data-native-key="report-15-10">
                <a
                  className={ui.className("report-15-11", "nav-item")}
                  href={"#today"}
                  data-v4tab={"today"}
                  title={"Opens web tab 21 · Today"}
                  data-native-key="report-15-11"
                  onClick={(event) => ui.activate("report-15-11", event)}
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
                    data-native-key="report-15-12"
                  >
                    <circle cx={"12"} cy={"12"} r={"10"} data-native-key="report-15-13"></circle>
                    <path d={"M12 6v6l4 2"} data-native-key="report-15-14"></path>
                  </svg>
                  {ui.text("report-15-15", "Today ")}
                  <span
                    className={ui.className("report-15-16", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="report-15-16"
                  >
                    {ui.text("report-15-17", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("report-15-18", "nav-item")}
                  href={"#dashboard"}
                  data-v4tab={"dashboard"}
                  title={"Opens web tab 22 · Dashboard"}
                  data-native-key="report-15-18"
                  onClick={(event) => ui.activate("report-15-18", event)}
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
                    data-native-key="report-15-19"
                  >
                    <rect x={"3"} y={"3"} width={"7"} height={"7"} data-native-key="report-15-20"></rect>
                    <rect x={"14"} y={"3"} width={"7"} height={"7"} data-native-key="report-15-21"></rect>
                    <rect x={"3"} y={"14"} width={"7"} height={"7"} data-native-key="report-15-22"></rect>
                    <rect x={"14"} y={"14"} width={"7"} height={"7"} data-native-key="report-15-23"></rect>
                  </svg>
                  {ui.text("report-15-24", "Dashboard ")}
                  <span
                    className={ui.className("report-15-25", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="report-15-25"
                  >
                    {ui.text("report-15-26", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("report-15-27", "nav-item")}
                  href={"#task-filters"}
                  data-v4tab={"task-filters"}
                  title={"Opens web tab 15 · Task filters"}
                  data-native-key="report-15-27"
                  onClick={(event) => ui.activate("report-15-27", event)}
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
                    data-native-key="report-15-28"
                  >
                    <rect
                      x={"3"}
                      y={"3"}
                      width={"18"}
                      height={"18"}
                      rx={"2"}
                      data-native-key="report-15-29"
                    ></rect>
                    <path d={"M9 11l2 2 4-4"} data-native-key="report-15-30"></path>
                  </svg>
                  {ui.text("report-15-31", "Tasks")}
                  <span
                    className={ui.className("report-15-32", "cnt")}
                    data-v6cnt={"task-filters"}
                    data-native-key="report-15-32"
                    onClick={(event) => ui.activate("report-15-32", event)}
                  >
                    {ui.text("report-15-33", "11")}
                  </span>
                </a>
                <a
                  className={ui.className("report-15-34", "nav-item")}
                  href={"#leads"}
                  data-v4tab={"leads"}
                  title={"Opens web tab 1 · Leads grid"}
                  data-native-key="report-15-34"
                  onClick={(event) => ui.activate("report-15-34", event)}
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
                    data-native-key="report-15-35"
                  >
                    <path d={"M3 3v18h18M7 14l4-4 4 4 5-5"} data-native-key="report-15-36"></path>
                  </svg>
                  {ui.text("report-15-37", "Leads")}
                  <span
                    className={ui.className("report-15-38", "cnt")}
                    data-v6cnt={"leads"}
                    data-native-key="report-15-38"
                    onClick={(event) => ui.activate("report-15-38", event)}
                  >
                    {ui.text("report-15-39", "26")}
                  </span>
                </a>
                <a
                  className={ui.className("report-15-40", "nav-item")}
                  href={"#vendors"}
                  data-v4tab={"vendors"}
                  title={"Opens web tab 4 · Vendors"}
                  data-native-key="report-15-40"
                  onClick={(event) => ui.activate("report-15-40", event)}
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
                    data-native-key="report-15-41"
                  >
                    <path d={"M3 7h11v8H3zM14 10h4l3 3v2h-7z"} data-native-key="report-15-42"></path>
                    <circle cx={"7"} cy={"17"} r={"2"} data-native-key="report-15-43"></circle>
                    <circle cx={"17"} cy={"17"} r={"2"} data-native-key="report-15-44"></circle>
                  </svg>
                  {ui.text("report-15-45", "Vendors")}
                  <span
                    className={ui.className("report-15-46", "cnt")}
                    data-v6cnt={"vendors"}
                    data-native-key="report-15-46"
                    onClick={(event) => ui.activate("report-15-46", event)}
                  >
                    {ui.text("report-15-47", "11")}
                  </span>
                </a>
                <a
                  className={ui.className("report-15-48", "nav-item")}
                  href={"#inventory"}
                  data-v4tab={"inventory"}
                  title={"Opens web tab 24 · Inventory"}
                  data-native-key="report-15-48"
                  onClick={(event) => ui.activate("report-15-48", event)}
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
                    data-native-key="report-15-49"
                  >
                    <path d={"M21 8l-9-5-9 5v8l9 5 9-5z"} data-native-key="report-15-50"></path>
                    <path d={"M3 8l9 5 9-5M12 13v8"} data-native-key="report-15-51"></path>
                  </svg>
                  {ui.text("report-15-52", "Inventory ")}
                  <span
                    className={ui.className("report-15-53", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="report-15-53"
                  >
                    {ui.text("report-15-54", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("report-15-55", "nav-item")}
                  href={"#people"}
                  data-v4tab={"people"}
                  title={"Opens web tab 23 · People"}
                  data-native-key="report-15-55"
                  onClick={(event) => ui.activate("report-15-55", event)}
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
                    data-native-key="report-15-56"
                  >
                    <circle cx={"9"} cy={"7"} r={"4"} data-native-key="report-15-57"></circle>
                    <path
                      d={"M2 21v-2a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v2"}
                      data-native-key="report-15-58"
                    ></path>
                  </svg>
                  {ui.text("report-15-59", "People ")}
                  <span
                    className={ui.className("report-15-60", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="report-15-60"
                  >
                    {ui.text("report-15-61", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("report-15-62", "nav-item")}
                  href={"#leave-appeals"}
                  data-v4tab={"leave-appeals"}
                  title={"Opens web tab 18 · Leave appeals"}
                  data-native-key="report-15-62"
                  onClick={(event) => ui.activate("report-15-62", event)}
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
                    data-native-key="report-15-63"
                  >
                    <rect
                      x={"3"}
                      y={"5"}
                      width={"18"}
                      height={"16"}
                      rx={"2"}
                      data-native-key="report-15-64"
                    ></rect>
                    <path d={"M3 10h18M8 3v4M16 3v4M9 15l2 2 4-4"} data-native-key="report-15-65"></path>
                  </svg>
                  {ui.text("report-15-66", "Leave ")}
                  <span
                    className={ui.className("report-15-67", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="report-15-67"
                  >
                    {ui.text("report-15-68", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("report-15-69", "nav-item")}
                  href={"#field-activity"}
                  data-v4tab={"field-activity"}
                  title={"Opens tab 13 · Field Activity"}
                  data-native-key="report-15-69"
                  onClick={(event) => ui.activate("report-15-69", event)}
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
                    data-native-key="report-15-70"
                  >
                    <circle cx={"12"} cy={"10"} r={"3"} data-native-key="report-15-71"></circle>
                    <path
                      d={"M12 2a8 8 0 0 0-8 8c0 6 8 12 8 12s8-6 8-12a8 8 0 0 0-8-8z"}
                      data-native-key="report-15-72"
                    ></path>
                  </svg>
                  {ui.text("report-15-73", "Field Activity")}
                </a>
                <a
                  className={ui.className("report-15-74", "nav-item")}
                  href={"#announcements"}
                  data-v4tab={"announcements"}
                  title={"Opens web tab 19 · Announcements"}
                  data-native-key="report-15-74"
                  onClick={(event) => ui.activate("report-15-74", event)}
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
                    data-native-key="report-15-75"
                  >
                    <path
                      d={
                        "M3 11v2a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1zM15 8.5a5 5 0 0 1 0 7M18 6a8.5 8.5 0 0 1 0 12"
                      }
                      data-native-key="report-15-76"
                    ></path>
                  </svg>
                  {ui.text("report-15-77", "Announcements ")}
                  <span
                    className={ui.className("report-15-78", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="report-15-78"
                  >
                    {ui.text("report-15-79", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("report-15-80", "nav-item active")}
                  href={"#reports"}
                  data-v4tab={"reports"}
                  title={"Opens web tab 10 · Reports & analytics"}
                  data-native-key="report-15-80"
                  onClick={(event) => ui.activate("report-15-80", event)}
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
                    data-native-key="report-15-81"
                  >
                    <path d={"M3 3v18h18"} data-native-key="report-15-82"></path>
                    <rect x={"7"} y={"13"} width={"3"} height={"5"} data-native-key="report-15-83"></rect>
                    <rect x={"12"} y={"9"} width={"3"} height={"9"} data-native-key="report-15-84"></rect>
                    <rect x={"17"} y={"6"} width={"3"} height={"12"} data-native-key="report-15-85"></rect>
                  </svg>
                  {ui.text("report-15-86", "Reports")}
                </a>
              </div>
              {ui.text("report-15-87", "\n    ")}
              <div className={ui.className("report-15-88", "nav-group")} data-native-key="report-15-88">
                <h6 data-native-key="report-15-89">{ui.text("report-15-90", "Admin")}</h6>
                <a
                  className={ui.className("report-15-91", "nav-item")}
                  href={"#priority"}
                  data-v4tab={"priority"}
                  title={"Opens web tab 9 · Priority parameters"}
                  data-native-key="report-15-91"
                  onClick={(event) => ui.activate("report-15-91", event)}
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
                    data-native-key="report-15-92"
                  >
                    <path
                      d={"M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"}
                      data-native-key="report-15-93"
                    ></path>
                  </svg>
                  {ui.text("report-15-94", "Priority parameters")}
                </a>
                <a
                  className={ui.className("report-15-95", "nav-item")}
                  href={"#masters"}
                  data-v4tab={"masters"}
                  title={"Opens web tab 11 · Masters"}
                  data-native-key="report-15-95"
                  onClick={(event) => ui.activate("report-15-95", event)}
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
                    data-native-key="report-15-96"
                  >
                    <ellipse cx={"12"} cy={"5"} rx={"8"} ry={"3"} data-native-key="report-15-97"></ellipse>
                    <path
                      d={"M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"}
                      data-native-key="report-15-98"
                    ></path>
                  </svg>
                  {ui.text("report-15-99", "Masters")}
                  <span
                    className={ui.className("report-15-100", "cnt v10cnt")}
                    title={"2 new items waiting for approval"}
                    data-native-key="report-15-100"
                  >
                    {ui.text("report-15-101", "2")}
                  </span>
                </a>
                <a
                  className={ui.className("report-15-102", "nav-item")}
                  href={"#reporting-timings"}
                  data-v4tab={"reporting-timings:roles"}
                  title={"Opens web tab 20 · Settings › Roles & permissions"}
                  data-native-key="report-15-102"
                  onClick={(event) => ui.activate("report-15-102", event)}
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
                    data-native-key="report-15-103"
                  >
                    <path
                      d={"M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"}
                      data-native-key="report-15-104"
                    ></path>
                    <path d={"M9 12l2 2 4-4"} data-native-key="report-15-105"></path>
                  </svg>
                  {ui.text("report-15-106", "Users & permissions")}
                </a>
                <a
                  className={ui.className("report-15-107", "nav-item")}
                  href={"#reporting-timings"}
                  data-v4tab={"reporting-timings:offices"}
                  title={"Opens web tab 20 · Settings › Offices"}
                  data-native-key="report-15-107"
                  onClick={(event) => ui.activate("report-15-107", event)}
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
                    data-native-key="report-15-108"
                  >
                    <path
                      d={"M4 21V5l8-3v19M12 8h8v13M2 21h20M8 9h.01M8 13h.01M8 17h.01M16 12h.01M16 16h.01"}
                      data-native-key="report-15-109"
                    ></path>
                  </svg>
                  {ui.text("report-15-110", "Offices")}
                </a>
                <a
                  className={ui.className("report-15-111", "nav-item")}
                  href={"#system-activity"}
                  data-v4tab={"system-activity"}
                  title={"Opens web tab 14 · System Activity"}
                  data-native-key="report-15-111"
                  onClick={(event) => ui.activate("report-15-111", event)}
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
                    data-native-key="report-15-112"
                  >
                    <path d={"M3 12h4l3-8 4 16 3-8h4"} data-native-key="report-15-113"></path>
                  </svg>
                  {ui.text("report-15-114", "System activity ")}
                  <span
                    className={ui.className("report-15-115", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="report-15-115"
                  >
                    {ui.text("report-15-116", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("report-15-117", "nav-item")}
                  href={"#reporting-timings"}
                  data-v4tab={"reporting-timings:timings"}
                  title={"Opens web tab 20 · Settings › Reporting timings"}
                  data-native-key="report-15-117"
                  onClick={(event) => ui.activate("report-15-117", event)}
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
                    data-native-key="report-15-118"
                  >
                    <circle cx={"12"} cy={"13"} r={"8"} data-native-key="report-15-119"></circle>
                    <path d={"M12 9v4l2 2M10 2h4"} data-native-key="report-15-120"></path>
                  </svg>
                  {ui.text("report-15-121", "Reporting timings ")}
                  <span
                    className={ui.className("report-15-122", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="report-15-122"
                  >
                    {ui.text("report-15-123", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("report-15-124", "nav-item")}
                  href={"#reporting-timings"}
                  data-v4tab={"reporting-timings:general"}
                  title={"Opens web tab 20 · Settings › General"}
                  data-native-key="report-15-124"
                  onClick={(event) => ui.activate("report-15-124", event)}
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
                    data-native-key="report-15-125"
                  >
                    <circle cx={"12"} cy={"12"} r={"3"} data-native-key="report-15-126"></circle>
                    <path
                      d={
                        "M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1 7 17M17 7l2.1-2.1"
                      }
                      data-native-key="report-15-127"
                    ></path>
                  </svg>
                  {ui.text("report-15-128", "Settings")}
                </a>
                <a
                  className={ui.className("report-15-129", "nav-item")}
                  href={"#task-filters"}
                  data-v4tab={"task-filters:trash"}
                  title={"Opens web tab 15 · Admin › Trash"}
                  data-native-key="report-15-129"
                  onClick={(event) => ui.activate("report-15-129", event)}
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
                    data-native-key="report-15-130"
                  >
                    <path
                      d={"M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14M10 11v6M14 11v6"}
                      data-native-key="report-15-131"
                    ></path>
                  </svg>
                  {ui.text("report-15-132", "Trash ")}
                  <span
                    className={ui.className("report-15-133", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="report-15-133"
                  >
                    {ui.text("report-15-134", "new")}
                  </span>
                </a>
              </div>
              {ui.text("report-15-135", "\n  ")}
            </nav>
            {ui.text("report-15-136", "\n  ")}
            <div
              className={ui.className("report-15-137", "side-foot v5me")}
              role={"button"}
              tabIndex={"0"}
              aria-haspopup={"menu"}
              title={"Account · profile, help, sign out"}
              data-native-key="report-15-137"
              onClick={(event) => ui.account(event)}
            >
              <div className={ui.className("report-15-138", "avatar")} data-native-key="report-15-138">
                {ui.identity("initials")}
              </div>
              <div data-native-key="report-15-140">
                <div className={ui.className("report-15-141", "ws-name")} data-native-key="report-15-141">
                  {ui.identity("name")}
                </div>
                <div className={ui.className("report-15-143", "ws-meta")} data-native-key="report-15-143">
                  {ui.identity("meta")}
                </div>
              </div>
            </div>
            {ui.text("report-15-145", "\n")}
          </aside>
          <div className={ui.className("report-15-146", "app-main")} data-native-key="report-15-146">
            <div className={ui.className("report-15-147", "topbar")} data-native-key="report-15-147">
              <div data-native-key="report-15-148">
                <div className={ui.className("report-15-149", "crumb")} data-native-key="report-15-149">
                  <a
                    href={"#"}
                    className={ui.className("report-15-150", "rv-crumb")}
                    data-native-key="report-15-150"
                    onClick={(event) => ui.activate("report-15-150", event)}
                  >
                    {ui.text("report-15-151", "Reports")}
                  </a>
                  {ui.text("report-15-152", " › ")}
                  <b data-native-key="report-15-153">
                    {ui.text("report-15-154", "Report 15 · Retail Business leads")}
                  </b>
                </div>
                <h1 data-native-key="report-15-155">{ui.heading("report-15-156", "Reports & analytics")}</h1>
              </div>
              <span
                className={ui.className("report-15-157", "badge cr")}
                style={{ marginLeft: "12px" }}
                data-native-key="report-15-157"
              >
                {ui.text("report-15-158", "Sample data")}
              </span>
              <div
                className={ui.className("report-15-159", "cmdk")}
                role={"button"}
                tabIndex={"0"}
                title={"Search · ⌘K"}
                data-native-key="report-15-159"
                onClick={(event) => ui.activate("report-15-159", event)}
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
                  data-native-key="report-15-160"
                >
                  <circle cx={"11"} cy={"11"} r={"7"} data-native-key="report-15-161"></circle>
                  <path d={"M20 20l-3.5-3.5"} data-native-key="report-15-162"></path>
                </svg>
                {ui.text("report-15-163", " Search leads, tasks, vendors… ")}
                <kbd data-native-key="report-15-164">{ui.text("report-15-165", "⌘K")}</kbd>
              </div>
            </div>
            {ui.text("report-15-166", "\n")}
            <div className={ui.className("report-15-167", "content rpt")} data-native-key="report-15-167">
              {ui.text("report-15-168", "\n  ")}
              <div
                className={ui.className("report-15-169", "card v7lib")}
                data-rvd={""}
                style={{ display: "none" }}
                data-native-key="report-15-169"
                onClick={(event) => ui.activate("report-15-169", event)}
              >
                <div className={ui.className("report-15-170", "v7libh")} data-native-key="report-15-170">
                  <div data-native-key="report-15-171">
                    <h3 data-native-key="report-15-172" onClick={(event) => ui.fold("report-15-172", event)}>
                      {ui.text("report-15-173", "Report library ")}
                      <small data-native-key="report-15-174">
                        <span
                          className={ui.className("report-15-175", "v12rn")}
                          data-native-key="report-15-175"
                        >
                          {ui.text("report-15-176", "16")}
                        </span>
                        {ui.text(
                          "report-15-177",
                          " reports · open one, pick the period, download Excel or PDF",
                        )}
                      </small>
                    </h3>
                    <div
                      className={ui.className("report-15-178", "muted")}
                      style={{ fontSize: "12px" }}
                      data-native-key="report-15-178"
                    >
                      {ui.text(
                        "report-15-179",
                        "Open a report to pick the period and filters, see its figures, charts and every row — then download Excel or PDF of exactly that.",
                      )}
                    </div>
                  </div>
                  <input
                    type={"search"}
                    className={ui.className("report-15-180", "v7libq")}
                    placeholder={"Find a report…"}
                    data-native-key="report-15-180"
                    value={ui.value("report-15-180", "")}
                    onChange={(event) => ui.change("report-15-180", event.target.value, event)}
                  />
                </div>
                <div className={ui.className("report-15-181", "v7libg")} data-native-key="report-15-181">
                  <div
                    className={ui.className("report-15-182", "v7libi")}
                    data-q={
                      "lead pipeline every industrial, retail business and saas/teaas lead by stage, owner, fuel and state — with lpg volume and customer saving at each month’s price basis."
                    }
                    data-native-key="report-15-182"
                    onClick={(event) => ui.activate("report-15-182", event)}
                  >
                    <div className={ui.className("report-15-183", "n")} data-native-key="report-15-183">
                      {ui.text("report-15-184", "01")}
                    </div>
                    <div className={ui.className("report-15-185", "b")} data-native-key="report-15-185">
                      <b data-native-key="report-15-186">{ui.text("report-15-187", "Lead pipeline")}</b>
                      <small data-native-key="report-15-188">
                        {ui.text(
                          "report-15-189",
                          "Every Industrial, Retail Business and SAAS/TEaaS lead by stage, owner, fuel and state — with LPG volume and customer saving at each month’s price basis.",
                        )}
                      </small>
                      <span
                        className={ui.className("report-15-190", "rv-open")}
                        data-native-key="report-15-190"
                      >
                        {ui.text("report-15-191", "Open report ›")}
                      </span>
                    </div>
                  </div>
                  <div
                    className={ui.className("report-15-192", "v7libi")}
                    data-q={
                      "lead follow-ups every follow-up the cadence asked for: done on time, done late, overdue now or coming up — by owner, month and channel."
                    }
                    data-native-key="report-15-192"
                    onClick={(event) => ui.activate("report-15-192", event)}
                  >
                    <div className={ui.className("report-15-193", "n")} data-native-key="report-15-193">
                      {ui.text("report-15-194", "02")}
                    </div>
                    <div className={ui.className("report-15-195", "b")} data-native-key="report-15-195">
                      <b data-native-key="report-15-196">{ui.text("report-15-197", "Lead follow-ups")}</b>
                      <small data-native-key="report-15-198">
                        {ui.text(
                          "report-15-199",
                          "Every follow-up the cadence asked for: done on time, done late, overdue now or coming up — by owner, month and channel.",
                        )}
                      </small>
                      <span
                        className={ui.className("report-15-200", "rv-open")}
                        data-native-key="report-15-200"
                      >
                        {ui.text("report-15-201", "Open report ›")}
                      </span>
                    </div>
                  </div>
                  <div
                    className={ui.className("report-15-202", "v7libi")}
                    data-q={
                      "tasks open and finished tasks by status, priority and assignee — overdue work first. tasks shared by two or more people are listed once."
                    }
                    data-native-key="report-15-202"
                    onClick={(event) => ui.activate("report-15-202", event)}
                  >
                    <div className={ui.className("report-15-203", "n")} data-native-key="report-15-203">
                      {ui.text("report-15-204", "03")}
                    </div>
                    <div className={ui.className("report-15-205", "b")} data-native-key="report-15-205">
                      <b data-native-key="report-15-206">{ui.text("report-15-207", "Tasks")}</b>
                      <small data-native-key="report-15-208">
                        {ui.text(
                          "report-15-209",
                          "Open and finished tasks by status, priority and assignee — overdue work first. Tasks shared by two or more people are listed once.",
                        )}
                      </small>
                      <span
                        className={ui.className("report-15-210", "rv-open")}
                        data-native-key="report-15-210"
                      >
                        {ui.text("report-15-211", "Open report ›")}
                      </span>
                    </div>
                  </div>
                  <div
                    className={ui.className("report-15-212", "v7libi")}
                    data-q={
                      "team performance one row per field member per month: leads, wins, visits, distance, tasks, follow-up discipline, attendance and grid score."
                    }
                    data-native-key="report-15-212"
                    onClick={(event) => ui.activate("report-15-212", event)}
                  >
                    <div className={ui.className("report-15-213", "n")} data-native-key="report-15-213">
                      {ui.text("report-15-214", "04")}
                    </div>
                    <div className={ui.className("report-15-215", "b")} data-native-key="report-15-215">
                      <b data-native-key="report-15-216">{ui.text("report-15-217", "Team performance")}</b>
                      <small data-native-key="report-15-218">
                        {ui.text(
                          "report-15-219",
                          "One row per field member per month: leads, wins, visits, distance, tasks, follow-up discipline, attendance and Grid score.",
                        )}
                      </small>
                      <span
                        className={ui.className("report-15-220", "rv-open")}
                        data-native-key="report-15-220"
                      >
                        {ui.text("report-15-221", "Open report ›")}
                      </span>
                    </div>
                  </div>
                  <div
                    className={ui.className("report-15-222", "v7libi")}
                    data-q={
                      "field day report each field member’s day: office check-in, travel, customer visits and unplanned stops, with time on site and distance."
                    }
                    data-native-key="report-15-222"
                    onClick={(event) => ui.activate("report-15-222", event)}
                  >
                    <div className={ui.className("report-15-223", "n")} data-native-key="report-15-223">
                      {ui.text("report-15-224", "05")}
                    </div>
                    <div className={ui.className("report-15-225", "b")} data-native-key="report-15-225">
                      <b data-native-key="report-15-226">{ui.text("report-15-227", "Field day report")}</b>
                      <small data-native-key="report-15-228">
                        {ui.text(
                          "report-15-229",
                          "Each field member’s day: office check-in, travel, customer visits and unplanned stops, with time on site and distance.",
                        )}
                      </small>
                      <span
                        className={ui.className("report-15-230", "rv-open")}
                        data-native-key="report-15-230"
                      >
                        {ui.text("report-15-231", "Open report ›")}
                      </span>
                    </div>
                  </div>
                  <div
                    className={ui.className("report-15-232", "v7libi")}
                    data-q={
                      "site check-ins every check-in and check-out at a customer site: who, where, how long, how far from the site pin, and what came of it."
                    }
                    data-native-key="report-15-232"
                    onClick={(event) => ui.activate("report-15-232", event)}
                  >
                    <div className={ui.className("report-15-233", "n")} data-native-key="report-15-233">
                      {ui.text("report-15-234", "06")}
                    </div>
                    <div className={ui.className("report-15-235", "b")} data-native-key="report-15-235">
                      <b data-native-key="report-15-236">{ui.text("report-15-237", "Site check-ins")}</b>
                      <small data-native-key="report-15-238">
                        {ui.text(
                          "report-15-239",
                          "Every check-in and check-out at a customer site: who, where, how long, how far from the site pin, and what came of it.",
                        )}
                      </small>
                      <span
                        className={ui.className("report-15-240", "rv-open")}
                        data-native-key="report-15-240"
                      >
                        {ui.text("report-15-241", "Open report ›")}
                      </span>
                    </div>
                  </div>
                  <div
                    className={ui.className("report-15-242", "v7libi")}
                    data-q={
                      "attendance daily status for every member — present, late, absent (marked by a manager when nobody checked in), leave, comp-off, week-off and holiday."
                    }
                    data-native-key="report-15-242"
                    onClick={(event) => ui.activate("report-15-242", event)}
                  >
                    <div className={ui.className("report-15-243", "n")} data-native-key="report-15-243">
                      {ui.text("report-15-244", "07")}
                    </div>
                    <div className={ui.className("report-15-245", "b")} data-native-key="report-15-245">
                      <b data-native-key="report-15-246">{ui.text("report-15-247", "Attendance")}</b>
                      <small data-native-key="report-15-248">
                        {ui.text(
                          "report-15-249",
                          "Daily status for every member — present, late, absent (marked by a manager when nobody checked in), leave, comp-off, week-off and holiday.",
                        )}
                      </small>
                      <span
                        className={ui.className("report-15-250", "rv-open")}
                        data-native-key="report-15-250"
                      >
                        {ui.text("report-15-251", "Open report ›")}
                      </span>
                    </div>
                  </div>
                  <div
                    className={ui.className("report-15-252", "v7libi")}
                    data-q={
                      "leave & comp-off leave requests by type, person and month, the comp-off ledger (earned on a week-off or holiday, approved by the manager, never expires) and balances."
                    }
                    data-native-key="report-15-252"
                    onClick={(event) => ui.activate("report-15-252", event)}
                  >
                    <div className={ui.className("report-15-253", "n")} data-native-key="report-15-253">
                      {ui.text("report-15-254", "08")}
                    </div>
                    <div className={ui.className("report-15-255", "b")} data-native-key="report-15-255">
                      <b data-native-key="report-15-256">{ui.text("report-15-257", "Leave & comp-off")}</b>
                      <small data-native-key="report-15-258">
                        {ui.text(
                          "report-15-259",
                          "Leave requests by type, person and month, the comp-off ledger (earned on a week-off or holiday, approved by the manager, never expires) and balances.",
                        )}
                      </small>
                      <span
                        className={ui.className("report-15-260", "rv-open")}
                        data-native-key="report-15-260"
                      >
                        {ui.text("report-15-261", "Open report ›")}
                      </span>
                    </div>
                  </div>
                  <div
                    className={ui.className("report-15-262", "v7libi")}
                    data-q={
                      "vendor price comparison every item quoted by two or more vendors: l1, l2, l3, the spread above l1 and what picking l1 saves per unit."
                    }
                    data-native-key="report-15-262"
                    onClick={(event) => ui.activate("report-15-262", event)}
                  >
                    <div className={ui.className("report-15-263", "n")} data-native-key="report-15-263">
                      {ui.text("report-15-264", "09")}
                    </div>
                    <div className={ui.className("report-15-265", "b")} data-native-key="report-15-265">
                      <b data-native-key="report-15-266">
                        {ui.text("report-15-267", "Vendor price comparison")}
                      </b>
                      <small data-native-key="report-15-268">
                        {ui.text(
                          "report-15-269",
                          "Every item quoted by two or more vendors: L1, L2, L3, the spread above L1 and what picking L1 saves per unit.",
                        )}
                      </small>
                      <span
                        className={ui.className("report-15-270", "rv-open")}
                        data-native-key="report-15-270"
                      >
                        {ui.text("report-15-271", "Open report ›")}
                      </span>
                    </div>
                  </div>
                  <div
                    className={ui.className("report-15-272", "v7libi")}
                    data-q={
                      "purchase orders every po raised from a vendor quote: value by month, category and vendor, delivery status and on-time delivery."
                    }
                    data-native-key="report-15-272"
                    onClick={(event) => ui.activate("report-15-272", event)}
                  >
                    <div className={ui.className("report-15-273", "n")} data-native-key="report-15-273">
                      {ui.text("report-15-274", "10")}
                    </div>
                    <div className={ui.className("report-15-275", "b")} data-native-key="report-15-275">
                      <b data-native-key="report-15-276">{ui.text("report-15-277", "Purchase orders")}</b>
                      <small data-native-key="report-15-278">
                        {ui.text(
                          "report-15-279",
                          "Every PO raised from a vendor quote: value by month, category and vendor, delivery status and on-time delivery.",
                        )}
                      </small>
                      <span
                        className={ui.className("report-15-280", "rv-open")}
                        data-native-key="report-15-280"
                      >
                        {ui.text("report-15-281", "Open report ›")}
                      </span>
                    </div>
                  </div>
                  <div
                    className={ui.className("report-15-282", "v7libi")}
                    data-q={
                      "proposals every proposal from the proposal builder with the price basis it used, so a september proposal shows september’s lpg and fuel prices."
                    }
                    data-native-key="report-15-282"
                    onClick={(event) => ui.activate("report-15-282", event)}
                  >
                    <div className={ui.className("report-15-283", "n")} data-native-key="report-15-283">
                      {ui.text("report-15-284", "11")}
                    </div>
                    <div className={ui.className("report-15-285", "b")} data-native-key="report-15-285">
                      <b data-native-key="report-15-286">{ui.text("report-15-287", "Proposals")}</b>
                      <small data-native-key="report-15-288">
                        {ui.text(
                          "report-15-289",
                          "Every proposal from the Proposal Builder with the price basis it used, so a September proposal shows September’s LPG and fuel prices.",
                        )}
                      </small>
                      <span
                        className={ui.className("report-15-290", "rv-open")}
                        data-native-key="report-15-290"
                      >
                        {ui.text("report-15-291", "Open report ›")}
                      </span>
                    </div>
                  </div>
                  <div
                    className={ui.className("report-15-292", "v7libi")}
                    data-q={
                      "system activity who did what in grid: creates, updates, deletes, restores, approvals, check-ins, settings and price-basis changes, from web and phone."
                    }
                    data-native-key="report-15-292"
                    onClick={(event) => ui.activate("report-15-292", event)}
                  >
                    <div className={ui.className("report-15-293", "n")} data-native-key="report-15-293">
                      {ui.text("report-15-294", "12")}
                    </div>
                    <div className={ui.className("report-15-295", "b")} data-native-key="report-15-295">
                      <b data-native-key="report-15-296">{ui.text("report-15-297", "System activity")}</b>
                      <small data-native-key="report-15-298">
                        {ui.text(
                          "report-15-299",
                          "Who did what in Grid: creates, updates, deletes, restores, approvals, check-ins, settings and price-basis changes, from web and phone.",
                        )}
                      </small>
                      <span
                        className={ui.className("report-15-300", "rv-open")}
                        data-native-key="report-15-300"
                      >
                        {ui.text("report-15-301", "Open report ›")}
                      </span>
                    </div>
                  </div>
                  <div
                    className={ui.className("report-15-302", "v7libi")}
                    data-q={
                      "price basis history every price-basis record with the dates it applies from and until — kept on the 1st of each month and whenever an admin changes a price — and which record each month’s reports used."
                    }
                    data-native-key="report-15-302"
                    onClick={(event) => ui.activate("report-15-302", event)}
                  >
                    <div className={ui.className("report-15-303", "n")} data-native-key="report-15-303">
                      {ui.text("report-15-304", "13")}
                    </div>
                    <div className={ui.className("report-15-305", "b")} data-native-key="report-15-305">
                      <b data-native-key="report-15-306">{ui.text("report-15-307", "Price basis history")}</b>
                      <small data-native-key="report-15-308">
                        {ui.text(
                          "report-15-309",
                          "Every price-basis record with the dates it applies from and until — kept on the 1st of each month and whenever an admin changes a price — and which record each month’s reports used.",
                        )}
                      </small>
                      <span
                        className={ui.className("report-15-310", "rv-open")}
                        data-native-key="report-15-310"
                      >
                        {ui.text("report-15-311", "Open report ›")}
                      </span>
                    </div>
                  </div>
                  <div
                    className={ui.className("report-15-312", "v7libi")}
                    data-q={
                      "retail business refills cylinder refills to the supplying retail business customers — kg and revenue per month, customer and cylinder size, priced from the month’s price basis."
                    }
                    data-native-key="report-15-312"
                    onClick={(event) => ui.activate("report-15-312", event)}
                  >
                    <div className={ui.className("report-15-313", "n")} data-native-key="report-15-313">
                      {ui.text("report-15-314", "14")}
                    </div>
                    <div className={ui.className("report-15-315", "b")} data-native-key="report-15-315">
                      <b data-native-key="report-15-316">
                        {ui.text("report-15-317", "Retail Business refills")}
                      </b>
                      <small data-native-key="report-15-318">
                        {ui.text(
                          "report-15-319",
                          "Cylinder refills to the supplying Retail Business customers — kg and revenue per month, customer and cylinder size, priced from the month’s price basis.",
                        )}
                      </small>
                      <span
                        className={ui.className("report-15-320", "rv-open")}
                        data-native-key="report-15-320"
                      >
                        {ui.text("report-15-321", "Open report ›")}
                      </span>
                    </div>
                  </div>
                  <div
                    className={ui.className("report-15-322", "v7libi")}
                    data-q={
                      "retail business leads every retail lead, one row per cylinder line: existing brand and vendor, what they pay today, our offer, deal value and priority."
                    }
                    data-native-key="report-15-322"
                    onClick={(event) => ui.activate("report-15-322", event)}
                  >
                    <div className={ui.className("report-15-323", "n")} data-native-key="report-15-323">
                      {ui.text("report-15-324", "15")}
                    </div>
                    <div className={ui.className("report-15-325", "b")} data-native-key="report-15-325">
                      <b data-native-key="report-15-326">
                        {ui.text("report-15-327", "Retail Business leads")}
                      </b>
                      <small data-native-key="report-15-328">
                        {ui.text(
                          "report-15-329",
                          "Every retail lead, one row per cylinder line: existing brand and vendor, what they pay today, our offer, deal value and priority.",
                        )}
                      </small>
                      <span
                        className={ui.className("report-15-330", "rv-open")}
                        data-native-key="report-15-330"
                      >
                        {ui.text("report-15-331", "Open report ›")}
                      </span>
                    </div>
                  </div>
                  <div
                    className={ui.className("report-15-332", "v7libi")}
                    data-q={
                      "saas / teaas pipeline every saas/teaas lead: equipment by industry, heat load, today’s fuel bill, the teaas bill at the quoted tariff, the customer saving and contract value."
                    }
                    data-native-key="report-15-332"
                    onClick={(event) => ui.activate("report-15-332", event)}
                  >
                    <div className={ui.className("report-15-333", "n")} data-native-key="report-15-333">
                      {ui.text("report-15-334", "16")}
                    </div>
                    <div className={ui.className("report-15-335", "b")} data-native-key="report-15-335">
                      <b data-native-key="report-15-336">
                        {ui.text("report-15-337", "SAAS / TEaaS pipeline")}
                      </b>
                      <small data-native-key="report-15-338">
                        {ui.text(
                          "report-15-339",
                          "Every SAAS/TEaaS lead: equipment by industry, heat load, today’s fuel bill, the TEaaS bill at the quoted tariff, the customer saving and contract value.",
                        )}
                      </small>
                      <span
                        className={ui.className("report-15-340", "rv-open")}
                        data-native-key="report-15-340"
                      >
                        {ui.text("report-15-341", "Open report ›")}
                      </span>
                    </div>
                  </div>
                  <div
                    className={ui.className("report-15-342", "v7libi")}
                    data-adm={"1"}
                    hidden={true}
                    data-q={
                      "retail margin (admin only) admin only — do not share with managers or members. margin per cylinder line after the discount we offer, and the margin that sets each retail score."
                    }
                    data-native-key="report-15-342"
                    onClick={(event) => ui.activate("report-15-342", event)}
                  >
                    <div className={ui.className("report-15-343", "n")} data-native-key="report-15-343">
                      {ui.text("report-15-344", "17")}
                    </div>
                    <div className={ui.className("report-15-345", "b")} data-native-key="report-15-345">
                      <b data-native-key="report-15-346">
                        {ui.text("report-15-347", "Retail margin (Admin only)")}
                      </b>
                      <small data-native-key="report-15-348">
                        {ui.text(
                          "report-15-349",
                          "ADMIN ONLY — do not share with Managers or Members. Margin per cylinder line after the discount we offer, and the margin that sets each retail score.",
                        )}
                      </small>
                      <span
                        className={ui.className("report-15-350", "rv-open")}
                        data-native-key="report-15-350"
                      >
                        {ui.text("report-15-351", "Open report ›")}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
              <div
                className={ui.className("report-15-352", "rc-filters")}
                data-rvd={""}
                style={{ display: "none" }}
                data-native-key="report-15-352"
                onClick={(event) => ui.activate("report-15-352", event)}
              >
                {ui.text("report-15-353", "\n    ")}
                <label data-native-key="report-15-354">
                  {ui.text("report-15-355", "Date range")}
                  <select
                    className={ui.className("report-15-356", "select")}
                    id={"rptRange"}
                    data-native-key="report-15-356"
                    value={ui.value("report-15-356", "6")}
                    onChange={(event) => ui.change("report-15-356", event.target.value, event)}
                  >
                    <option data-native-key="report-15-357">{ui.text("report-15-358", "Today")}</option>
                    <option data-native-key="report-15-359">{ui.text("report-15-360", "Yesterday")}</option>
                    <option data-native-key="report-15-361">{ui.text("report-15-362", "Last week")}</option>
                    <option data-native-key="report-15-363">
                      {ui.text("report-15-364", "Last 3 months")}
                    </option>
                    <option data-native-key="report-15-365">
                      {ui.text("report-15-366", "Last 6 months")}
                    </option>
                    <option data-native-key="report-15-367">
                      {ui.text("report-15-368", "Last 12 months")}
                    </option>
                    <option data-native-key="report-15-369">
                      {ui.text("report-15-370", "Custom dates…")}
                    </option>
                  </select>
                </label>
                <span
                  className={ui.className("report-15-371", "rc-custom")}
                  id={"rptCustom"}
                  hidden={true}
                  data-native-key="report-15-371"
                >
                  <label data-native-key="report-15-372">
                    {ui.text("report-15-373", "From")}
                    <input
                      type={"date"}
                      className={ui.className("report-15-374", "select")}
                      id={"rptFrom"}
                      min={"2026-06-01"}
                      max={"2026-12-03"}
                      data-native-key="report-15-374"
                      value={ui.value("report-15-374", "2026-11-01")}
                      onChange={(event) => ui.change("report-15-374", event.target.value, event)}
                    />
                  </label>
                  <label data-native-key="report-15-375">
                    {ui.text("report-15-376", "To")}
                    <input
                      type={"date"}
                      className={ui.className("report-15-377", "select")}
                      id={"rptTo"}
                      min={"2026-06-01"}
                      max={"2026-12-03"}
                      data-native-key="report-15-377"
                      value={ui.value("report-15-377", "2026-12-03")}
                      onChange={(event) => ui.change("report-15-377", event.target.value, event)}
                    />
                  </label>
                  <button
                    type={"button"}
                    className={ui.className("report-15-378", "btn")}
                    id={"rptApply"}
                    data-native-key="report-15-378"
                    onClick={(event) => ui.activate("report-15-378", event)}
                  >
                    {ui.text("report-15-379", "Apply")}
                  </button>
                </span>
                {ui.text("report-15-380", "\n    ")}
                <label data-native-key="report-15-381">
                  {ui.text("report-15-382", "State")}
                  <select
                    className={ui.className("report-15-383", "select")}
                    id={"rptState"}
                    data-native-key="report-15-383"
                    value={ui.value("report-15-383", "all")}
                    onChange={(event) => ui.change("report-15-383", event.target.value, event)}
                  >
                    <option data-native-key="report-15-384">{ui.text("report-15-385", "All states")}</option>
                    <option data-native-key="report-15-386">{ui.text("report-15-387", "Telangana")}</option>
                    <option data-native-key="report-15-388">
                      {ui.text("report-15-389", "Andhra Pradesh")}
                    </option>
                    <option data-native-key="report-15-390">{ui.text("report-15-391", "Karnataka")}</option>
                    <option data-native-key="report-15-392">{ui.text("report-15-393", "Odisha")}</option>
                    <option data-native-key="report-15-394">{ui.text("report-15-395", "Maharashtra")}</option>
                  </select>
                </label>
                {ui.text("report-15-396", "\n    ")}
                <label data-native-key="report-15-397">
                  {ui.text("report-15-398", "Sales engineer")}
                  <select
                    className={ui.className("report-15-399", "select")}
                    id={"rptOwner"}
                    style={{ minWidth: "210px" }}
                    data-native-key="report-15-399"
                    value={ui.value("report-15-399", "all")}
                    onChange={(event) => ui.change("report-15-399", event.target.value, event)}
                  >
                    <option data-native-key="report-15-400">
                      {ui.text("report-15-401", "All engineers")}
                    </option>
                    <option data-native-key="report-15-402">
                      {ui.text("report-15-403", "Akshay · Telangana")}
                    </option>
                    <option data-native-key="report-15-404">
                      {ui.text("report-15-405", "Amit Patil · Maharashtra")}
                    </option>
                    <option data-native-key="report-15-406">
                      {ui.text("report-15-407", "Anil · Telangana")}
                    </option>
                    <option data-native-key="report-15-408">
                      {ui.text("report-15-409", "Bijay Nayak · Odisha")}
                    </option>
                    <option data-native-key="report-15-410">
                      {ui.text("report-15-411", "Dhiraj · Telangana")}
                    </option>
                    <option data-native-key="report-15-412">
                      {ui.text("report-15-413", "Naveen Kumar S · Telangana")}
                    </option>
                    <option data-native-key="report-15-414">
                      {ui.text("report-15-415", "Priya · Telangana")}
                    </option>
                    <option data-native-key="report-15-416">
                      {ui.text("report-15-417", "Ravi Kumar · Telangana")}
                    </option>
                    <option data-native-key="report-15-418">
                      {ui.text("report-15-419", "Ravi Teja · Karnataka")}
                    </option>
                    <option data-native-key="report-15-420">
                      {ui.text("report-15-421", "Sneha Verma · Telangana")}
                    </option>
                  </select>
                </label>
                {ui.text("report-15-422", "\n    ")}
                <span
                  className={ui.className("report-15-423", "rc-scope")}
                  id={"rptScope"}
                  data-native-key="report-15-423"
                >
                  {ui.text("report-15-424", "All engineers · Jun 26 – Nov 26 (last 6 full months)")}
                </span>
                <span style={{ flex: "1" }} data-native-key="report-15-425"></span>
                {ui.text("report-15-426", "\n    ")}
                <button
                  type={"button"}
                  className={ui.className("report-15-427", "btn")}
                  data-export={"xlsx"}
                  data-native-key="report-15-427"
                  onClick={(event) => ui.activate("report-15-427", event)}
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
                    data-native-key="report-15-428"
                  >
                    <path d={"M12 3v12M6 11l6 6 6-6M4 21h16"} data-native-key="report-15-429"></path>
                  </svg>
                  {ui.text("report-15-430", " Download Excel")}
                </button>
                <button
                  type={"button"}
                  className={ui.className("report-15-431", "btn")}
                  data-export={"pdf"}
                  data-native-key="report-15-431"
                  onClick={(event) => ui.activate("report-15-431", event)}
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
                    data-native-key="report-15-432"
                  >
                    <path d={"M6 2h8l6 6v14H6z"} data-native-key="report-15-433"></path>
                    <path d={"M14 2v6h6M9 13h6M9 17h6"} data-native-key="report-15-434"></path>
                  </svg>
                  {ui.text("report-15-435", " Download PDF")}
                </button>
                <span className={ui.className("report-15-436", "mk")} data-native-key="report-15-436">
                  {ui.text("report-15-437", "1")}
                </span>
                {ui.text("report-15-438", "\n  ")}
              </div>
              {ui.text("report-15-439", "\n  ")}
              <div
                className={ui.className("report-15-440", "rc-toast")}
                id={"rptToast"}
                hidden={true}
                data-rvd={""}
                style={{ display: "none" }}
                data-native-key="report-15-440"
                onClick={(event) => ui.activate("report-15-440", event)}
              ></div>
              {ui.text("report-15-441", "\n  ")}
              <div
                className={ui.className("report-15-442", "rc-kpis")}
                id={"rkRow"}
                data-rvd={""}
                style={{ display: "none" }}
                data-native-key="report-15-442"
                onClick={(event) => ui.activate("report-15-442", event)}
              >
                <div className={ui.className("report-15-443", "rk")} data-native-key="report-15-443">
                  <div className={ui.className("report-15-444", "l")} data-native-key="report-15-444">
                    {ui.text("report-15-445", "Leads created")}
                  </div>
                  <div className={ui.className("report-15-446", "v")} data-native-key="report-15-446">
                    {ui.text("report-15-447", "53")}
                  </div>
                  <div className={ui.className("report-15-448", "s")} data-native-key="report-15-448">
                    <span className={ui.className("report-15-449", "dl")} data-native-key="report-15-449">
                      {ui.text("report-15-450", "no earlier period")}
                    </span>
                  </div>
                  <svg
                    viewBox={"0 0 84 28"}
                    width={"84"}
                    height={"28"}
                    className={ui.className("report-15-451", "kpi-sp")}
                    data-native-key="report-15-451"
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
                      data-native-key="report-15-452"
                    ></polyline>
                    <circle
                      cx={"82"}
                      cy={"10.454545454545453"}
                      r={"3.5"}
                      fill={"#1B5E3F"}
                      stroke={"#fff"}
                      strokeWidth={"2"}
                      data-native-key="report-15-453"
                    ></circle>
                  </svg>
                </div>
                <div className={ui.className("report-15-454", "rk")} data-native-key="report-15-454">
                  <div className={ui.className("report-15-455", "l")} data-native-key="report-15-455">
                    {ui.text("report-15-456", "Proposals sent")}
                  </div>
                  <div className={ui.className("report-15-457", "v")} data-native-key="report-15-457">
                    {ui.text("report-15-458", "26")}
                  </div>
                  <div className={ui.className("report-15-459", "s")} data-native-key="report-15-459">
                    <span className={ui.className("report-15-460", "dl")} data-native-key="report-15-460">
                      {ui.text("report-15-461", "no earlier period")}
                    </span>
                  </div>
                  <svg
                    viewBox={"0 0 84 28"}
                    width={"84"}
                    height={"28"}
                    className={ui.className("report-15-462", "kpi-sp")}
                    data-native-key="report-15-462"
                  >
                    <polyline
                      points={"2,25 18,22.5 34,15 50,10 66,7.5 82,5"}
                      fill={"none"}
                      stroke={"#9A958A"}
                      strokeWidth={"2"}
                      strokeLinecap={"round"}
                      strokeLinejoin={"round"}
                      data-native-key="report-15-463"
                    ></polyline>
                    <circle
                      cx={"82"}
                      cy={"5"}
                      r={"3.5"}
                      fill={"#1B5E3F"}
                      stroke={"#fff"}
                      strokeWidth={"2"}
                      data-native-key="report-15-464"
                    ></circle>
                  </svg>
                </div>
                <div className={ui.className("report-15-465", "rk")} data-native-key="report-15-465">
                  <div className={ui.className("report-15-466", "l")} data-native-key="report-15-466">
                    {ui.text("report-15-467", "Won")}
                  </div>
                  <div className={ui.className("report-15-468", "v")} data-native-key="report-15-468">
                    {ui.text("report-15-469", "11")}
                  </div>
                  <div className={ui.className("report-15-470", "s")} data-native-key="report-15-470">
                    <span className={ui.className("report-15-471", "dl")} data-native-key="report-15-471">
                      {ui.text("report-15-472", "no earlier period")}
                    </span>
                  </div>
                  <svg
                    viewBox={"0 0 84 28"}
                    width={"84"}
                    height={"28"}
                    className={ui.className("report-15-473", "kpi-sp")}
                    data-native-key="report-15-473"
                  >
                    <polyline
                      points={"2,25 18,20 34,15 50,5 66,5 82,25"}
                      fill={"none"}
                      stroke={"#9A958A"}
                      strokeWidth={"2"}
                      strokeLinecap={"round"}
                      strokeLinejoin={"round"}
                      data-native-key="report-15-474"
                    ></polyline>
                    <circle
                      cx={"82"}
                      cy={"25"}
                      r={"3.5"}
                      fill={"#1B5E3F"}
                      stroke={"#fff"}
                      strokeWidth={"2"}
                      data-native-key="report-15-475"
                    ></circle>
                  </svg>
                </div>
                <div className={ui.className("report-15-476", "rk")} data-native-key="report-15-476">
                  <div className={ui.className("report-15-477", "l")} data-native-key="report-15-477">
                    {ui.text("report-15-478", "Win rate")}
                  </div>
                  <div className={ui.className("report-15-479", "v")} data-native-key="report-15-479">
                    {ui.text("report-15-480", "42 %")}
                  </div>
                  <div className={ui.className("report-15-481", "s")} data-native-key="report-15-481">
                    <span className={ui.className("report-15-482", "dl")} data-native-key="report-15-482">
                      {ui.text("report-15-483", "of proposals sent in the range")}
                    </span>
                  </div>
                  <svg
                    viewBox={"0 0 84 28"}
                    width={"84"}
                    height={"28"}
                    className={ui.className("report-15-484", "kpi-sp")}
                    data-native-key="report-15-484"
                  >
                    <polyline
                      points={"2,25 18,5 34,5 50,8.333333333333329 66,22.142857142857142 82,25"}
                      fill={"none"}
                      stroke={"#9A958A"}
                      strokeWidth={"2"}
                      strokeLinecap={"round"}
                      strokeLinejoin={"round"}
                      data-native-key="report-15-485"
                    ></polyline>
                    <circle
                      cx={"82"}
                      cy={"25"}
                      r={"3.5"}
                      fill={"#1B5E3F"}
                      stroke={"#fff"}
                      strokeWidth={"2"}
                      data-native-key="report-15-486"
                    ></circle>
                  </svg>
                </div>
                <div className={ui.className("report-15-487", "rk")} data-native-key="report-15-487">
                  <div className={ui.className("report-15-488", "l")} data-native-key="report-15-488">
                    {ui.text("report-15-489", "Saving pipeline / yr")}
                  </div>
                  <div className={ui.className("report-15-490", "v")} data-native-key="report-15-490">
                    {ui.text("report-15-491", "₹63.0 Cr")}
                  </div>
                  <div className={ui.className("report-15-492", "s")} data-native-key="report-15-492">
                    <span className={ui.className("report-15-493", "dl")} data-native-key="report-15-493">
                      {ui.text("report-15-494", "no earlier period")}
                    </span>
                  </div>
                  <svg
                    viewBox={"0 0 84 28"}
                    width={"84"}
                    height={"28"}
                    className={ui.className("report-15-495", "kpi-sp")}
                    data-native-key="report-15-495"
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
                      data-native-key="report-15-496"
                    ></polyline>
                    <circle
                      cx={"82"}
                      cy={"5"}
                      r={"3.5"}
                      fill={"#1B5E3F"}
                      stroke={"#fff"}
                      strokeWidth={"2"}
                      data-native-key="report-15-497"
                    ></circle>
                  </svg>
                </div>
                <div className={ui.className("report-15-498", "rk")} data-native-key="report-15-498">
                  <div className={ui.className("report-15-499", "l")} data-native-key="report-15-499">
                    {ui.text("report-15-500", "Visits")}
                  </div>
                  <div className={ui.className("report-15-501", "v")} data-native-key="report-15-501">
                    {ui.text("report-15-502", "2,846")}
                  </div>
                  <div className={ui.className("report-15-503", "s")} data-native-key="report-15-503">
                    <span className={ui.className("report-15-504", "dl")} data-native-key="report-15-504">
                      {ui.text("report-15-505", "no earlier period")}
                    </span>
                  </div>
                  <svg
                    viewBox={"0 0 84 28"}
                    width={"84"}
                    height={"28"}
                    className={ui.className("report-15-506", "kpi-sp")}
                    data-native-key="report-15-506"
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
                      data-native-key="report-15-507"
                    ></polyline>
                    <circle
                      cx={"82"}
                      cy={"6.535353535353536"}
                      r={"3.5"}
                      fill={"#1B5E3F"}
                      stroke={"#fff"}
                      strokeWidth={"2"}
                      data-native-key="report-15-508"
                    ></circle>
                  </svg>
                </div>
                <div className={ui.className("report-15-509", "rk")} data-native-key="report-15-509">
                  <div className={ui.className("report-15-510", "l")} data-native-key="report-15-510">
                    {ui.text("report-15-511", "Days to proposal")}
                  </div>
                  <div className={ui.className("report-15-512", "v")} data-native-key="report-15-512">
                    {ui.text("report-15-513", "46.8 d")}
                  </div>
                  <div className={ui.className("report-15-514", "s")} data-native-key="report-15-514">
                    <span className={ui.className("report-15-515", "dl")} data-native-key="report-15-515">
                      {ui.text("report-15-516", "average, created → proposal sent")}
                    </span>
                  </div>
                  <svg
                    viewBox={"0 0 84 28"}
                    width={"84"}
                    height={"28"}
                    className={ui.className("report-15-517", "kpi-sp")}
                    data-native-key="report-15-517"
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
                      data-native-key="report-15-518"
                    ></polyline>
                    <circle
                      cx={"82"}
                      cy={"12.406355594284813"}
                      r={"3.5"}
                      fill={"#1B5E3F"}
                      stroke={"#fff"}
                      strokeWidth={"2"}
                      data-native-key="report-15-519"
                    ></circle>
                  </svg>
                </div>
              </div>
              {ui.text("report-15-520", "\n\n  ")}
              <div
                className={ui.className("report-15-521", "rc-sec v11box")}
                data-rvd={""}
                style={{ display: "none" }}
                data-native-key="report-15-521"
                onClick={(event) => ui.activate("report-15-521", event)}
              >
                <h3
                  className={ui.className("report-15-522", "v11h")}
                  aria-expanded={"true"}
                  tabIndex={"0"}
                  data-native-key="report-15-522"
                  onClick={(event) => ui.fold("report-15-522", event)}
                >
                  {ui.text("report-15-523", "Sales pipeline")}
                  <button
                    type={"button"}
                    className={ui.className("report-15-524", "v11chev")}
                    aria-label={"Fold or open this box"}
                    tabIndex={"-1"}
                    data-native-key="report-15-524"
                    onClick={(event) => ui.activate("report-15-524", event)}
                  ></button>
                </h3>
                <span data-native-key="report-15-525">
                  {ui.text("report-15-526", "From new lead to won — the Leads module")}
                </span>
              </div>
              {ui.text("report-15-527", "\n  ")}
              <div
                className={ui.className("report-15-528", "rc-grid")}
                data-rvd={""}
                style={{ display: "none" }}
                data-native-key="report-15-528"
                onClick={(event) => ui.activate("report-15-528", event)}
              >
                {ui.text("report-15-529", "\n    ")}
                <div
                  className={ui.className("report-15-530", "rc-card v11box")}
                  data-chart={"trend"}
                  style={{}}
                  data-native-key="report-15-530"
                  onClick={(event) => ui.activate("report-15-530", event)}
                >
                  {ui.text("report-15-531", "\n  ")}
                  <div
                    className={ui.className("report-15-532", "rc-h v11h")}
                    aria-expanded={"true"}
                    tabIndex={"0"}
                    data-native-key="report-15-532"
                    onClick={(event) => ui.fold("report-15-532", event)}
                  >
                    <div data-native-key="report-15-533">
                      <h4
                        data-native-key="report-15-534"
                        onClick={(event) => ui.fold("report-15-534", event)}
                      >
                        {ui.text("report-15-535", "Leads created and won, by month")}
                        <span className={ui.className("report-15-536", "mk")} data-native-key="report-15-536">
                          {ui.text("report-15-537", "2")}
                        </span>
                      </h4>
                      <div className={ui.className("report-15-538", "sub")} data-native-key="report-15-538">
                        {ui.text(
                          "report-15-539",
                          "Won leads are the accent; leads created is the context line",
                        )}
                      </div>
                    </div>
                    {ui.text("report-15-540", "\n    ")}
                    <div
                      className={ui.className("report-15-541", "rc-tools")}
                      data-native-key="report-15-541"
                    >
                      <button
                        type={"button"}
                        data-view={"chart"}
                        className={ui.className("report-15-542", "on")}
                        data-native-key="report-15-542"
                        onClick={(event) => ui.activate("report-15-542", event)}
                      >
                        {ui.text("report-15-543", "Chart")}
                      </button>
                      <button
                        type={"button"}
                        data-view={"table"}
                        data-native-key="report-15-544"
                        onClick={(event) => ui.activate("report-15-544", event)}
                      >
                        {ui.text("report-15-545", "Table")}
                      </button>
                      <button
                        type={"button"}
                        data-csv={""}
                        title={"Download this chart's data as CSV"}
                        data-native-key="report-15-546"
                        onClick={(event) => ui.activate("report-15-546", event)}
                      >
                        {ui.text("report-15-547", "CSV")}
                      </button>
                    </div>
                    <button
                      type={"button"}
                      className={ui.className("report-15-548", "v11chev")}
                      aria-label={"Fold or open this box"}
                      tabIndex={"-1"}
                      data-native-key="report-15-548"
                      onClick={(event) => ui.activate("report-15-548", event)}
                    ></button>
                  </div>
                  {ui.text("report-15-549", "\n  ")}
                  <div className={ui.className("report-15-550", "rc-plot")} data-native-key="report-15-550">
                    <div
                      className={ui.className("report-15-551", "rc-legend")}
                      data-native-key="report-15-551"
                    >
                      <span data-native-key="report-15-552">
                        <i
                          style={{ background: "#9A958A", height: "2px", width: "14px", borderRadius: "1px" }}
                          data-native-key="report-15-553"
                        ></i>
                        {ui.text("report-15-554", "Leads created")}
                      </span>
                      <span data-native-key="report-15-555">
                        <i
                          style={{ background: "#1B5E3F", height: "2px", width: "14px", borderRadius: "1px" }}
                          data-native-key="report-15-556"
                        ></i>
                        {ui.text("report-15-557", "Won")}
                      </span>
                    </div>
                    <svg
                      viewBox={"0 0 560 236"}
                      width={"100%"}
                      role={"img"}
                      style={{ display: "block", overflow: "visible", fontFamily: "var(--font-body)" }}
                      data-native-key="report-15-558"
                      onClick={(event) => ui.activate("report-15-558", event)}
                    >
                      <line
                        x1={"38"}
                        x2={"502"}
                        y1={"208"}
                        y2={"208"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-15-559"
                      ></line>
                      <text
                        x={"30"}
                        y={"212"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="report-15-560"
                      >
                        {ui.text("report-15-561", "0")}
                      </text>
                      <line
                        x1={"38"}
                        x2={"502"}
                        y1={"159.5"}
                        y2={"159.5"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-15-562"
                      ></line>
                      <text
                        x={"30"}
                        y={"163.5"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="report-15-563"
                      >
                        {ui.text("report-15-564", "5")}
                      </text>
                      <line
                        x1={"38"}
                        x2={"502"}
                        y1={"111"}
                        y2={"111"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-15-565"
                      ></line>
                      <text
                        x={"30"}
                        y={"115"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="report-15-566"
                      >
                        {ui.text("report-15-567", "10")}
                      </text>
                      <line
                        x1={"38"}
                        x2={"502"}
                        y1={"62.5"}
                        y2={"62.5"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-15-568"
                      ></line>
                      <text
                        x={"30"}
                        y={"66.5"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="report-15-569"
                      >
                        {ui.text("report-15-570", "15")}
                      </text>
                      <line
                        x1={"38"}
                        x2={"502"}
                        y1={"14"}
                        y2={"14"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-15-571"
                      ></line>
                      <text
                        x={"30"}
                        y={"18"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="report-15-572"
                      >
                        {ui.text("report-15-573", "20")}
                      </text>
                      <text
                        x={"38"}
                        y={"228"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-15-574"
                      >
                        {ui.text("report-15-575", "Jun 26")}
                      </text>
                      <text
                        x={"130.8"}
                        y={"228"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-15-576"
                      >
                        {ui.text("report-15-577", "Jul 26")}
                      </text>
                      <text
                        x={"223.6"}
                        y={"228"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-15-578"
                      >
                        {ui.text("report-15-579", "Aug 26")}
                      </text>
                      <text
                        x={"316.4"}
                        y={"228"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-15-580"
                      >
                        {ui.text("report-15-581", "Sep 26")}
                      </text>
                      <text
                        x={"409.2"}
                        y={"228"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-15-582"
                      >
                        {ui.text("report-15-583", "Oct 26")}
                      </text>
                      <text
                        x={"502"}
                        y={"228"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-15-584"
                      >
                        {ui.text("report-15-585", "Nov 26")}
                      </text>
                      <polyline
                        points={"38,169.2 130.8,111 223.6,111 316.4,111 409.2,101.3 502,130.39999999999998"}
                        fill={"none"}
                        stroke={"#9A958A"}
                        strokeWidth={"2"}
                        strokeLinejoin={"round"}
                        strokeLinecap={"round"}
                        data-native-key="report-15-586"
                      ></polyline>
                      <circle
                        cx={"502"}
                        cy={"130.39999999999998"}
                        r={"4"}
                        fill={"#9A958A"}
                        stroke={"#FFFFFF"}
                        strokeWidth={"2"}
                        data-native-key="report-15-587"
                      ></circle>
                      <text
                        x={"511"}
                        y={"134.39999999999998"}
                        fontSize={"11"}
                        fill={"#1F2421"}
                        textAnchor={"start"}
                        fontWeight={"600"}
                        data-native-key="report-15-588"
                      >
                        {ui.text("report-15-589", "8")}
                      </text>
                      <polyline
                        points={"38,208 130.8,198.3 223.6,188.6 316.4,169.2 409.2,169.2 502,208"}
                        fill={"none"}
                        stroke={"#1B5E3F"}
                        strokeWidth={"2"}
                        strokeLinejoin={"round"}
                        strokeLinecap={"round"}
                        data-native-key="report-15-590"
                      ></polyline>
                      <circle
                        cx={"502"}
                        cy={"208"}
                        r={"4"}
                        fill={"#1B5E3F"}
                        stroke={"#FFFFFF"}
                        strokeWidth={"2"}
                        data-native-key="report-15-591"
                      ></circle>
                      <text
                        x={"511"}
                        y={"212"}
                        fontSize={"11"}
                        fill={"#1F2421"}
                        textAnchor={"start"}
                        fontWeight={"600"}
                        data-native-key="report-15-592"
                      >
                        {ui.text("report-15-593", "0")}
                      </text>
                      <line
                        className={ui.className("report-15-594", "xh")}
                        x1={"0"}
                        x2={"0"}
                        y1={"14"}
                        y2={"208"}
                        stroke={"#8A847C"}
                        strokeWidth={"1"}
                        style={{ display: "none" }}
                        data-native-key="report-15-594"
                      ></line>
                      <g className={ui.className("report-15-595", "xd")} data-native-key="report-15-595"></g>
                      <rect
                        className={ui.className("report-15-596", "xhit")}
                        x={"38"}
                        y={"14"}
                        width={"464"}
                        height={"194"}
                        fill={"transparent"}
                        data-native-key="report-15-596"
                      ></rect>
                    </svg>
                  </div>
                  <div
                    className={ui.className("report-15-597", "rc-table")}
                    hidden={true}
                    data-native-key="report-15-597"
                  >
                    <table data-native-key="report-15-598">
                      <thead data-native-key="report-15-599">
                        <tr
                          data-native-key="report-15-600"
                          onClick={(event) => ui.activate("report-15-600", event)}
                        >
                          <th
                            className={ui.className("report-15-601", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Month"}
                            aria-sort={"none"}
                            data-native-key="report-15-601"
                            onClick={(event) => ui.activate("report-15-601", event)}
                          >
                            {ui.text("report-15-602", "Month")}
                          </th>
                          <th
                            className={ui.className("report-15-603", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Leads created"}
                            aria-sort={"none"}
                            data-native-key="report-15-603"
                            onClick={(event) => ui.activate("report-15-603", event)}
                          >
                            {ui.text("report-15-604", "Leads created")}
                          </th>
                          <th
                            className={ui.className("report-15-605", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Won"}
                            aria-sort={"none"}
                            data-native-key="report-15-605"
                            onClick={(event) => ui.activate("report-15-605", event)}
                          >
                            {ui.text("report-15-606", "Won")}
                          </th>
                        </tr>
                      </thead>
                      <tbody data-native-key="report-15-607">
                        {ui.rows(
                          "report-15-607",
                          <>
                            {ui.visible("report-15-608") && (
                              <tr
                                data-native-key="report-15-608"
                                onClick={(event) => ui.activate("report-15-608", event)}
                              >
                                <td data-native-key="report-15-609">{ui.text("report-15-610", "Jun 26")}</td>
                                <td data-native-key="report-15-611">{ui.text("report-15-612", "4")}</td>
                                <td data-native-key="report-15-613">{ui.text("report-15-614", "0")}</td>
                              </tr>
                            )}
                            {ui.visible("report-15-615") && (
                              <tr
                                data-native-key="report-15-615"
                                onClick={(event) => ui.activate("report-15-615", event)}
                              >
                                <td data-native-key="report-15-616">{ui.text("report-15-617", "Jul 26")}</td>
                                <td data-native-key="report-15-618">{ui.text("report-15-619", "10")}</td>
                                <td data-native-key="report-15-620">{ui.text("report-15-621", "1")}</td>
                              </tr>
                            )}
                            {ui.visible("report-15-622") && (
                              <tr
                                data-native-key="report-15-622"
                                onClick={(event) => ui.activate("report-15-622", event)}
                              >
                                <td data-native-key="report-15-623">{ui.text("report-15-624", "Aug 26")}</td>
                                <td data-native-key="report-15-625">{ui.text("report-15-626", "10")}</td>
                                <td data-native-key="report-15-627">{ui.text("report-15-628", "2")}</td>
                              </tr>
                            )}
                            {ui.visible("report-15-629") && (
                              <tr
                                data-native-key="report-15-629"
                                onClick={(event) => ui.activate("report-15-629", event)}
                              >
                                <td data-native-key="report-15-630">{ui.text("report-15-631", "Sep 26")}</td>
                                <td data-native-key="report-15-632">{ui.text("report-15-633", "10")}</td>
                                <td data-native-key="report-15-634">{ui.text("report-15-635", "4")}</td>
                              </tr>
                            )}
                            {ui.visible("report-15-636") && (
                              <tr
                                data-native-key="report-15-636"
                                onClick={(event) => ui.activate("report-15-636", event)}
                              >
                                <td data-native-key="report-15-637">{ui.text("report-15-638", "Oct 26")}</td>
                                <td data-native-key="report-15-639">{ui.text("report-15-640", "11")}</td>
                                <td data-native-key="report-15-641">{ui.text("report-15-642", "4")}</td>
                              </tr>
                            )}
                            {ui.visible("report-15-643") && (
                              <tr
                                data-native-key="report-15-643"
                                onClick={(event) => ui.activate("report-15-643", event)}
                              >
                                <td data-native-key="report-15-644">{ui.text("report-15-645", "Nov 26")}</td>
                                <td data-native-key="report-15-646">{ui.text("report-15-647", "8")}</td>
                                <td data-native-key="report-15-648">{ui.text("report-15-649", "0")}</td>
                              </tr>
                            )}
                          </>,
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
                {ui.text("report-15-650", "\n    ")}
                <div
                  className={ui.className("report-15-651", "rc-card v11box")}
                  data-chart={"funnel"}
                  style={{}}
                  data-native-key="report-15-651"
                  onClick={(event) => ui.activate("report-15-651", event)}
                >
                  {ui.text("report-15-652", "\n  ")}
                  <div
                    className={ui.className("report-15-653", "rc-h v11h")}
                    aria-expanded={"true"}
                    tabIndex={"0"}
                    data-native-key="report-15-653"
                    onClick={(event) => ui.fold("report-15-653", event)}
                  >
                    <div data-native-key="report-15-654">
                      <h4
                        data-native-key="report-15-655"
                        onClick={(event) => ui.fold("report-15-655", event)}
                      >
                        {ui.text("report-15-656", "Pipeline funnel")}
                        <span className={ui.className("report-15-657", "mk")} data-native-key="report-15-657">
                          {ui.text("report-15-658", "3")}
                        </span>
                      </h4>
                      <div className={ui.className("report-15-659", "sub")} data-native-key="report-15-659">
                        {ui.text(
                          "report-15-660",
                          "Leads that reached each stage, and the drop from the stage before",
                        )}
                      </div>
                    </div>
                    {ui.text("report-15-661", "\n    ")}
                    <div
                      className={ui.className("report-15-662", "rc-tools")}
                      data-native-key="report-15-662"
                    >
                      <button
                        type={"button"}
                        data-view={"chart"}
                        className={ui.className("report-15-663", "on")}
                        data-native-key="report-15-663"
                        onClick={(event) => ui.activate("report-15-663", event)}
                      >
                        {ui.text("report-15-664", "Chart")}
                      </button>
                      <button
                        type={"button"}
                        data-view={"table"}
                        data-native-key="report-15-665"
                        onClick={(event) => ui.activate("report-15-665", event)}
                      >
                        {ui.text("report-15-666", "Table")}
                      </button>
                      <button
                        type={"button"}
                        data-csv={""}
                        title={"Download this chart's data as CSV"}
                        data-native-key="report-15-667"
                        onClick={(event) => ui.activate("report-15-667", event)}
                      >
                        {ui.text("report-15-668", "CSV")}
                      </button>
                    </div>
                    <button
                      type={"button"}
                      className={ui.className("report-15-669", "v11chev")}
                      aria-label={"Fold or open this box"}
                      tabIndex={"-1"}
                      data-native-key="report-15-669"
                      onClick={(event) => ui.activate("report-15-669", event)}
                    ></button>
                  </div>
                  {ui.text("report-15-670", "\n  ")}
                  <div className={ui.className("report-15-671", "rc-plot")} data-native-key="report-15-671">
                    <svg
                      viewBox={"0 0 560 186"}
                      width={"100%"}
                      role={"img"}
                      style={{ display: "block", overflow: "visible", fontFamily: "var(--font-body)" }}
                      data-native-key="report-15-672"
                      onClick={(event) => ui.activate("report-15-672", event)}
                    >
                      <g
                        className={ui.className("report-15-673", "mk")}
                        tabIndex={"0"}
                        data-tv={"53"}
                        data-tn={"all leads created in the range"}
                        data-tt={"New"}
                        data-tc={"#86b59c"}
                        data-native-key="report-15-673"
                        onClick={(event) => ui.activate("report-15-673", event)}
                      >
                        <rect
                          x={"0"}
                          y={"3"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-15-674"
                        ></rect>
                        <text
                          x={"0"}
                          y={"20"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-15-675"
                        >
                          {ui.text("report-15-676", "New")}
                        </text>
                        <path
                          d={"M158 6h129.56a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-129.56z"}
                          fill={"#86b59c"}
                          data-native-key="report-15-677"
                        ></path>
                        <text
                          x={"299.56"}
                          y={"20"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-15-678"
                        >
                          {ui.text("report-15-679", "53")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-15-680", "mk")}
                        tabIndex={"0"}
                        data-tv={"47"}
                        data-tn={"89 % of previous stage · 89 % of new leads"}
                        data-tt={"Contacted"}
                        data-tc={"#68a083"}
                        data-native-key="report-15-680"
                        onClick={(event) => ui.activate("report-15-680", event)}
                      >
                        <rect
                          x={"0"}
                          y={"33"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-15-681"
                        ></rect>
                        <text
                          x={"0"}
                          y={"50"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-15-682"
                        >
                          {ui.text("report-15-683", "Contacted")}
                        </text>
                        <path
                          d={"M158 36h114.44a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-114.44z"}
                          fill={"#68a083"}
                          data-native-key="report-15-684"
                        ></path>
                        <text
                          x={"284.44"}
                          y={"50"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-15-685"
                        >
                          {ui.text("report-15-686", "47")}
                        </text>
                        <text
                          x={"304.44"}
                          y={"50"}
                          fontSize={"10.5"}
                          fill={"#8A847C"}
                          textAnchor={"start"}
                          data-native-key="report-15-687"
                        >
                          {ui.text("report-15-688", "· 89 % of previous")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-15-689", "mk")}
                        tabIndex={"0"}
                        data-tv={"39"}
                        data-tn={"83 % of previous stage · 74 % of new leads"}
                        data-tt={"Qualified"}
                        data-tc={"#4a8a69"}
                        data-native-key="report-15-689"
                        onClick={(event) => ui.activate("report-15-689", event)}
                      >
                        <rect
                          x={"0"}
                          y={"63"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-15-690"
                        ></rect>
                        <text
                          x={"0"}
                          y={"80"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-15-691"
                        >
                          {ui.text("report-15-692", "Qualified")}
                        </text>
                        <path
                          d={"M158 66h94.28a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-94.28z"}
                          fill={"#4a8a69"}
                          data-native-key="report-15-693"
                        ></path>
                        <text
                          x={"264.28"}
                          y={"80"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-15-694"
                        >
                          {ui.text("report-15-695", "39")}
                        </text>
                        <text
                          x={"284.28"}
                          y={"80"}
                          fontSize={"10.5"}
                          fill={"#8A847C"}
                          textAnchor={"start"}
                          data-native-key="report-15-696"
                        >
                          {ui.text("report-15-697", "· 83 % of previous")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-15-698", "mk")}
                        tabIndex={"0"}
                        data-tv={"34"}
                        data-tn={"87 % of previous stage · 64 % of new leads"}
                        data-tt={"Site survey"}
                        data-tc={"#2f7051"}
                        data-native-key="report-15-698"
                        onClick={(event) => ui.activate("report-15-698", event)}
                      >
                        <rect
                          x={"0"}
                          y={"93"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-15-699"
                        ></rect>
                        <text
                          x={"0"}
                          y={"110"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-15-700"
                        >
                          {ui.text("report-15-701", "Site survey")}
                        </text>
                        <path
                          d={"M158 96h81.68a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-81.68z"}
                          fill={"#2f7051"}
                          data-native-key="report-15-702"
                        ></path>
                        <text
                          x={"251.68"}
                          y={"110"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-15-703"
                        >
                          {ui.text("report-15-704", "34")}
                        </text>
                        <text
                          x={"271.68"}
                          y={"110"}
                          fontSize={"10.5"}
                          fill={"#8A847C"}
                          textAnchor={"start"}
                          data-native-key="report-15-705"
                        >
                          {ui.text("report-15-706", "· 87 % of previous")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-15-707", "mk")}
                        tabIndex={"0"}
                        data-tv={"28"}
                        data-tn={"82 % of previous stage · 53 % of new leads"}
                        data-tt={"Proposal & negotiation"}
                        data-tc={"#1b5e3f"}
                        data-native-key="report-15-707"
                        onClick={(event) => ui.activate("report-15-707", event)}
                      >
                        <rect
                          x={"0"}
                          y={"123"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-15-708"
                        ></rect>
                        <text
                          x={"0"}
                          y={"140"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-15-709"
                        >
                          {ui.text("report-15-710", "Proposal & negotiation")}
                        </text>
                        <path
                          d={"M158 126h66.56a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-66.56z"}
                          fill={"#1b5e3f"}
                          data-native-key="report-15-711"
                        ></path>
                        <text
                          x={"236.56"}
                          y={"140"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-15-712"
                        >
                          {ui.text("report-15-713", "28")}
                        </text>
                        <text
                          x={"256.56"}
                          y={"140"}
                          fontSize={"10.5"}
                          fill={"#8A847C"}
                          textAnchor={"start"}
                          data-native-key="report-15-714"
                        >
                          {ui.text("report-15-715", "· 82 % of previous")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-15-716", "mk")}
                        tabIndex={"0"}
                        data-tv={"11"}
                        data-tn={"39 % of previous stage · 21 % of new leads"}
                        data-tt={"Won"}
                        data-tc={"#0f3d27"}
                        data-native-key="report-15-716"
                        onClick={(event) => ui.activate("report-15-716", event)}
                      >
                        <rect
                          x={"0"}
                          y={"153"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-15-717"
                        ></rect>
                        <text
                          x={"0"}
                          y={"170"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-15-718"
                        >
                          {ui.text("report-15-719", "Won")}
                        </text>
                        <path
                          d={"M158 156h23.72a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-23.72z"}
                          fill={"#0f3d27"}
                          data-native-key="report-15-720"
                        ></path>
                        <text
                          x={"193.72"}
                          y={"170"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-15-721"
                        >
                          {ui.text("report-15-722", "11")}
                        </text>
                        <text
                          x={"213.72"}
                          y={"170"}
                          fontSize={"10.5"}
                          fill={"#8A847C"}
                          textAnchor={"start"}
                          data-native-key="report-15-723"
                        >
                          {ui.text("report-15-724", "· 39 % of previous")}
                        </text>
                      </g>
                    </svg>
                  </div>
                  <div
                    className={ui.className("report-15-725", "rc-table")}
                    hidden={true}
                    data-native-key="report-15-725"
                  >
                    <table data-native-key="report-15-726">
                      <thead data-native-key="report-15-727">
                        <tr
                          data-native-key="report-15-728"
                          onClick={(event) => ui.activate("report-15-728", event)}
                        >
                          <th
                            className={ui.className("report-15-729", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Stage reached"}
                            aria-sort={"none"}
                            data-native-key="report-15-729"
                            onClick={(event) => ui.activate("report-15-729", event)}
                          >
                            {ui.text("report-15-730", "Stage reached")}
                          </th>
                          <th
                            className={ui.className("report-15-731", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Leads"}
                            aria-sort={"none"}
                            data-native-key="report-15-731"
                            onClick={(event) => ui.activate("report-15-731", event)}
                          >
                            {ui.text("report-15-732", "Leads")}
                          </th>
                        </tr>
                      </thead>
                      <tbody data-native-key="report-15-733">
                        {ui.rows(
                          "report-15-733",
                          <>
                            {ui.visible("report-15-734") && (
                              <tr
                                data-native-key="report-15-734"
                                onClick={(event) => ui.activate("report-15-734", event)}
                              >
                                <td data-native-key="report-15-735">{ui.text("report-15-736", "New")}</td>
                                <td data-native-key="report-15-737">{ui.text("report-15-738", "53")}</td>
                              </tr>
                            )}
                            {ui.visible("report-15-739") && (
                              <tr
                                data-native-key="report-15-739"
                                onClick={(event) => ui.activate("report-15-739", event)}
                              >
                                <td data-native-key="report-15-740">
                                  {ui.text("report-15-741", "Contacted")}
                                </td>
                                <td data-native-key="report-15-742">{ui.text("report-15-743", "47")}</td>
                              </tr>
                            )}
                            {ui.visible("report-15-744") && (
                              <tr
                                data-native-key="report-15-744"
                                onClick={(event) => ui.activate("report-15-744", event)}
                              >
                                <td data-native-key="report-15-745">
                                  {ui.text("report-15-746", "Qualified")}
                                </td>
                                <td data-native-key="report-15-747">{ui.text("report-15-748", "39")}</td>
                              </tr>
                            )}
                            {ui.visible("report-15-749") && (
                              <tr
                                data-native-key="report-15-749"
                                onClick={(event) => ui.activate("report-15-749", event)}
                              >
                                <td data-native-key="report-15-750">
                                  {ui.text("report-15-751", "Site survey")}
                                </td>
                                <td data-native-key="report-15-752">{ui.text("report-15-753", "34")}</td>
                              </tr>
                            )}
                            {ui.visible("report-15-754") && (
                              <tr
                                data-native-key="report-15-754"
                                onClick={(event) => ui.activate("report-15-754", event)}
                              >
                                <td data-native-key="report-15-755">
                                  {ui.text("report-15-756", "Proposal & negotiation")}
                                </td>
                                <td data-native-key="report-15-757">{ui.text("report-15-758", "28")}</td>
                              </tr>
                            )}
                            {ui.visible("report-15-759") && (
                              <tr
                                data-native-key="report-15-759"
                                onClick={(event) => ui.activate("report-15-759", event)}
                              >
                                <td data-native-key="report-15-760">{ui.text("report-15-761", "Won")}</td>
                                <td data-native-key="report-15-762">{ui.text("report-15-763", "11")}</td>
                              </tr>
                            )}
                          </>,
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
                {ui.text("report-15-764", "\n  ")}
              </div>
              {ui.text("report-15-765", "\n\n  ")}
              <div
                className={ui.className("report-15-766", "rc-sec v11box")}
                data-rvd={""}
                style={{ display: "none" }}
                data-native-key="report-15-766"
                onClick={(event) => ui.activate("report-15-766", event)}
              >
                <h3
                  className={ui.className("report-15-767", "v11h")}
                  aria-expanded={"true"}
                  tabIndex={"0"}
                  data-native-key="report-15-767"
                  onClick={(event) => ui.fold("report-15-767", event)}
                >
                  {ui.text("report-15-768", "Where the leads come from")}
                  <button
                    type={"button"}
                    className={ui.className("report-15-769", "v11chev")}
                    aria-label={"Fold or open this box"}
                    tabIndex={"-1"}
                    data-native-key="report-15-769"
                    onClick={(event) => ui.activate("report-15-769", event)}
                  ></button>
                </h3>
                <span data-native-key="report-15-770">
                  {ui.text("report-15-771", "Fuel, plant type and source")}
                </span>
              </div>
              {ui.text("report-15-772", "\n  ")}
              <div
                className={ui.className("report-15-773", "rc-grid")}
                data-rvd={""}
                style={{ display: "none" }}
                data-native-key="report-15-773"
                onClick={(event) => ui.activate("report-15-773", event)}
              >
                {ui.text("report-15-774", "\n    ")}
                <div
                  className={ui.className("report-15-775", "rc-card v11box")}
                  data-chart={"fuel"}
                  style={{}}
                  data-native-key="report-15-775"
                  onClick={(event) => ui.activate("report-15-775", event)}
                >
                  {ui.text("report-15-776", "\n  ")}
                  <div
                    className={ui.className("report-15-777", "rc-h v11h")}
                    aria-expanded={"true"}
                    tabIndex={"0"}
                    data-native-key="report-15-777"
                    onClick={(event) => ui.fold("report-15-777", event)}
                  >
                    <div data-native-key="report-15-778">
                      <h4
                        data-native-key="report-15-779"
                        onClick={(event) => ui.fold("report-15-779", event)}
                      >
                        {ui.text("report-15-780", "Leads by current fuel")}
                        <span className={ui.className("report-15-781", "mk")} data-native-key="report-15-781">
                          {ui.text("report-15-782", "4")}
                        </span>
                      </h4>
                      <div className={ui.className("report-15-783", "sub")} data-native-key="report-15-783">
                        {ui.text("report-15-784", "Tells sales which fuel switch is most common")}
                      </div>
                    </div>
                    {ui.text("report-15-785", "\n    ")}
                    <div
                      className={ui.className("report-15-786", "rc-tools")}
                      data-native-key="report-15-786"
                    >
                      <button
                        type={"button"}
                        data-view={"chart"}
                        className={ui.className("report-15-787", "on")}
                        data-native-key="report-15-787"
                        onClick={(event) => ui.activate("report-15-787", event)}
                      >
                        {ui.text("report-15-788", "Chart")}
                      </button>
                      <button
                        type={"button"}
                        data-view={"table"}
                        data-native-key="report-15-789"
                        onClick={(event) => ui.activate("report-15-789", event)}
                      >
                        {ui.text("report-15-790", "Table")}
                      </button>
                      <button
                        type={"button"}
                        data-csv={""}
                        title={"Download this chart's data as CSV"}
                        data-native-key="report-15-791"
                        onClick={(event) => ui.activate("report-15-791", event)}
                      >
                        {ui.text("report-15-792", "CSV")}
                      </button>
                    </div>
                    <button
                      type={"button"}
                      className={ui.className("report-15-793", "v11chev")}
                      aria-label={"Fold or open this box"}
                      tabIndex={"-1"}
                      data-native-key="report-15-793"
                      onClick={(event) => ui.activate("report-15-793", event)}
                    ></button>
                  </div>
                  {ui.text("report-15-794", "\n  ")}
                  <div className={ui.className("report-15-795", "rc-plot")} data-native-key="report-15-795">
                    <svg
                      viewBox={"0 0 560 216"}
                      width={"100%"}
                      role={"img"}
                      style={{ display: "block", overflow: "visible", fontFamily: "var(--font-body)" }}
                      data-native-key="report-15-796"
                      onClick={(event) => ui.activate("report-15-796", event)}
                    >
                      <g
                        className={ui.className("report-15-797", "mk")}
                        tabIndex={"0"}
                        data-tv={"11"}
                        data-tn={"leads created in the range"}
                        data-tt={"Already on LPG"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-15-797"
                        onClick={(event) => ui.activate("report-15-797", event)}
                      >
                        <rect
                          x={"0"}
                          y={"3"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-15-798"
                        ></rect>
                        <text
                          x={"0"}
                          y={"20"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-15-799"
                        >
                          {ui.text("report-15-800", "Already on LPG")}
                        </text>
                        <path
                          d={"M130 6h186.3a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-186.3z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-15-801"
                        ></path>
                        <text
                          x={"328.3"}
                          y={"20"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-15-802"
                        >
                          {ui.text("report-15-803", "11")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-15-804", "mk")}
                        tabIndex={"0"}
                        data-tv={"10"}
                        data-tn={"leads created in the range"}
                        data-tt={"LDO"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-15-804"
                        onClick={(event) => ui.activate("report-15-804", event)}
                      >
                        <rect
                          x={"0"}
                          y={"33"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-15-805"
                        ></rect>
                        <text
                          x={"0"}
                          y={"50"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-15-806"
                        >
                          {ui.text("report-15-807", "LDO")}
                        </text>
                        <path
                          d={"M130 36h169a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-169z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-15-808"
                        ></path>
                        <text
                          x={"311"}
                          y={"50"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-15-809"
                        >
                          {ui.text("report-15-810", "10")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-15-811", "mk")}
                        tabIndex={"0"}
                        data-tv={"10"}
                        data-tn={"leads created in the range"}
                        data-tt={"Furnace oil"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-15-811"
                        onClick={(event) => ui.activate("report-15-811", event)}
                      >
                        <rect
                          x={"0"}
                          y={"63"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-15-812"
                        ></rect>
                        <text
                          x={"0"}
                          y={"80"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-15-813"
                        >
                          {ui.text("report-15-814", "Furnace oil")}
                        </text>
                        <path
                          d={"M130 66h169a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-169z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-15-815"
                        ></path>
                        <text
                          x={"311"}
                          y={"80"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-15-816"
                        >
                          {ui.text("report-15-817", "10")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-15-818", "mk")}
                        tabIndex={"0"}
                        data-tv={"10"}
                        data-tn={"leads created in the range"}
                        data-tt={"LPG cylinders"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-15-818"
                        onClick={(event) => ui.activate("report-15-818", event)}
                      >
                        <rect
                          x={"0"}
                          y={"93"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-15-819"
                        ></rect>
                        <text
                          x={"0"}
                          y={"110"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-15-820"
                        >
                          {ui.text("report-15-821", "LPG cylinders")}
                        </text>
                        <path
                          d={"M130 96h169a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-169z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-15-822"
                        ></path>
                        <text
                          x={"311"}
                          y={"110"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-15-823"
                        >
                          {ui.text("report-15-824", "10")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-15-825", "mk")}
                        tabIndex={"0"}
                        data-tv={"6"}
                        data-tn={"leads created in the range"}
                        data-tt={"HSD / diesel"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-15-825"
                        onClick={(event) => ui.activate("report-15-825", event)}
                      >
                        <rect
                          x={"0"}
                          y={"123"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-15-826"
                        ></rect>
                        <text
                          x={"0"}
                          y={"140"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-15-827"
                        >
                          {ui.text("report-15-828", "HSD / diesel")}
                        </text>
                        <path
                          d={"M130 126h99.8a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-99.8z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-15-829"
                        ></path>
                        <text
                          x={"241.8"}
                          y={"140"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-15-830"
                        >
                          {ui.text("report-15-831", "6")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-15-832", "mk")}
                        tabIndex={"0"}
                        data-tv={"3"}
                        data-tn={"leads created in the range"}
                        data-tt={"Coal"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-15-832"
                        onClick={(event) => ui.activate("report-15-832", event)}
                      >
                        <rect
                          x={"0"}
                          y={"153"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-15-833"
                        ></rect>
                        <text
                          x={"0"}
                          y={"170"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-15-834"
                        >
                          {ui.text("report-15-835", "Coal")}
                        </text>
                        <path
                          d={"M130 156h47.9a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-47.9z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-15-836"
                        ></path>
                        <text
                          x={"189.9"}
                          y={"170"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-15-837"
                        >
                          {ui.text("report-15-838", "3")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-15-839", "mk")}
                        tabIndex={"0"}
                        data-tv={"3"}
                        data-tn={"leads created in the range"}
                        data-tt={"To confirm"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-15-839"
                        onClick={(event) => ui.activate("report-15-839", event)}
                      >
                        <rect
                          x={"0"}
                          y={"183"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-15-840"
                        ></rect>
                        <text
                          x={"0"}
                          y={"200"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-15-841"
                        >
                          {ui.text("report-15-842", "To confirm")}
                        </text>
                        <path
                          d={"M130 186h47.9a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-47.9z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-15-843"
                        ></path>
                        <text
                          x={"189.9"}
                          y={"200"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-15-844"
                        >
                          {ui.text("report-15-845", "3")}
                        </text>
                      </g>
                    </svg>
                  </div>
                  <div
                    className={ui.className("report-15-846", "rc-table")}
                    hidden={true}
                    data-native-key="report-15-846"
                  >
                    <table data-native-key="report-15-847">
                      <thead data-native-key="report-15-848">
                        <tr
                          data-native-key="report-15-849"
                          onClick={(event) => ui.activate("report-15-849", event)}
                        >
                          <th
                            className={ui.className("report-15-850", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Current fuel"}
                            aria-sort={"none"}
                            data-native-key="report-15-850"
                            onClick={(event) => ui.activate("report-15-850", event)}
                          >
                            {ui.text("report-15-851", "Current fuel")}
                          </th>
                          <th
                            className={ui.className("report-15-852", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Leads"}
                            aria-sort={"none"}
                            data-native-key="report-15-852"
                            onClick={(event) => ui.activate("report-15-852", event)}
                          >
                            {ui.text("report-15-853", "Leads")}
                          </th>
                        </tr>
                      </thead>
                      <tbody data-native-key="report-15-854">
                        {ui.rows(
                          "report-15-854",
                          <>
                            {ui.visible("report-15-855") && (
                              <tr
                                data-native-key="report-15-855"
                                onClick={(event) => ui.activate("report-15-855", event)}
                              >
                                <td data-native-key="report-15-856">
                                  {ui.text("report-15-857", "Already on LPG")}
                                </td>
                                <td data-native-key="report-15-858">{ui.text("report-15-859", "11")}</td>
                              </tr>
                            )}
                            {ui.visible("report-15-860") && (
                              <tr
                                data-native-key="report-15-860"
                                onClick={(event) => ui.activate("report-15-860", event)}
                              >
                                <td data-native-key="report-15-861">{ui.text("report-15-862", "LDO")}</td>
                                <td data-native-key="report-15-863">{ui.text("report-15-864", "10")}</td>
                              </tr>
                            )}
                            {ui.visible("report-15-865") && (
                              <tr
                                data-native-key="report-15-865"
                                onClick={(event) => ui.activate("report-15-865", event)}
                              >
                                <td data-native-key="report-15-866">
                                  {ui.text("report-15-867", "Furnace oil")}
                                </td>
                                <td data-native-key="report-15-868">{ui.text("report-15-869", "10")}</td>
                              </tr>
                            )}
                            {ui.visible("report-15-870") && (
                              <tr
                                data-native-key="report-15-870"
                                onClick={(event) => ui.activate("report-15-870", event)}
                              >
                                <td data-native-key="report-15-871">
                                  {ui.text("report-15-872", "LPG cylinders")}
                                </td>
                                <td data-native-key="report-15-873">{ui.text("report-15-874", "10")}</td>
                              </tr>
                            )}
                            {ui.visible("report-15-875") && (
                              <tr
                                data-native-key="report-15-875"
                                onClick={(event) => ui.activate("report-15-875", event)}
                              >
                                <td data-native-key="report-15-876">
                                  {ui.text("report-15-877", "HSD / diesel")}
                                </td>
                                <td data-native-key="report-15-878">{ui.text("report-15-879", "6")}</td>
                              </tr>
                            )}
                            {ui.visible("report-15-880") && (
                              <tr
                                data-native-key="report-15-880"
                                onClick={(event) => ui.activate("report-15-880", event)}
                              >
                                <td data-native-key="report-15-881">{ui.text("report-15-882", "Coal")}</td>
                                <td data-native-key="report-15-883">{ui.text("report-15-884", "3")}</td>
                              </tr>
                            )}
                            {ui.visible("report-15-885") && (
                              <tr
                                data-native-key="report-15-885"
                                onClick={(event) => ui.activate("report-15-885", event)}
                              >
                                <td data-native-key="report-15-886">
                                  {ui.text("report-15-887", "To confirm")}
                                </td>
                                <td data-native-key="report-15-888">{ui.text("report-15-889", "3")}</td>
                              </tr>
                            )}
                          </>,
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
                {ui.text("report-15-890", "\n    ")}
                <div
                  className={ui.className("report-15-891", "rc-card v11box")}
                  data-chart={"plant"}
                  style={{}}
                  data-native-key="report-15-891"
                  onClick={(event) => ui.activate("report-15-891", event)}
                >
                  {ui.text("report-15-892", "\n  ")}
                  <div
                    className={ui.className("report-15-893", "rc-h v11h")}
                    aria-expanded={"true"}
                    tabIndex={"0"}
                    data-native-key="report-15-893"
                    onClick={(event) => ui.fold("report-15-893", event)}
                  >
                    <div data-native-key="report-15-894">
                      <h4
                        data-native-key="report-15-895"
                        onClick={(event) => ui.fold("report-15-895", event)}
                      >
                        {ui.text("report-15-896", "Leads by plant type")}
                        <span className={ui.className("report-15-897", "mk")} data-native-key="report-15-897">
                          {ui.text("report-15-898", "4")}
                        </span>
                      </h4>
                      <div className={ui.className("report-15-899", "sub")} data-native-key="report-15-899">
                        {ui.text("report-15-900", "From the plant-type master")}
                      </div>
                    </div>
                    {ui.text("report-15-901", "\n    ")}
                    <div
                      className={ui.className("report-15-902", "rc-tools")}
                      data-native-key="report-15-902"
                    >
                      <button
                        type={"button"}
                        data-view={"chart"}
                        className={ui.className("report-15-903", "on")}
                        data-native-key="report-15-903"
                        onClick={(event) => ui.activate("report-15-903", event)}
                      >
                        {ui.text("report-15-904", "Chart")}
                      </button>
                      <button
                        type={"button"}
                        data-view={"table"}
                        data-native-key="report-15-905"
                        onClick={(event) => ui.activate("report-15-905", event)}
                      >
                        {ui.text("report-15-906", "Table")}
                      </button>
                      <button
                        type={"button"}
                        data-csv={""}
                        title={"Download this chart's data as CSV"}
                        data-native-key="report-15-907"
                        onClick={(event) => ui.activate("report-15-907", event)}
                      >
                        {ui.text("report-15-908", "CSV")}
                      </button>
                    </div>
                    <button
                      type={"button"}
                      className={ui.className("report-15-909", "v11chev")}
                      aria-label={"Fold or open this box"}
                      tabIndex={"-1"}
                      data-native-key="report-15-909"
                      onClick={(event) => ui.activate("report-15-909", event)}
                    ></button>
                  </div>
                  {ui.text("report-15-910", "\n  ")}
                  <div className={ui.className("report-15-911", "rc-plot")} data-native-key="report-15-911">
                    <svg
                      viewBox={"0 0 560 276"}
                      width={"100%"}
                      role={"img"}
                      style={{ display: "block", overflow: "visible", fontFamily: "var(--font-body)" }}
                      data-native-key="report-15-912"
                      onClick={(event) => ui.activate("report-15-912", event)}
                    >
                      <g
                        className={ui.className("report-15-913", "mk")}
                        tabIndex={"0"}
                        data-tv={"18"}
                        data-tn={"leads created in the range"}
                        data-tt={"Hotels, hospitals & laundries"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-15-913"
                        onClick={(event) => ui.activate("report-15-913", event)}
                      >
                        <rect
                          x={"0"}
                          y={"3"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-15-914"
                        ></rect>
                        <text
                          x={"0"}
                          y={"20"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-15-915"
                        >
                          {ui.text("report-15-916", "Hotels, hospitals & laundr…")}
                        </text>
                        <path
                          d={"M168 6h273.2a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-273.2z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-15-917"
                        ></path>
                        <text
                          x={"453.2"}
                          y={"20"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-15-918"
                        >
                          {ui.text("report-15-919", "18")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-15-920", "mk")}
                        tabIndex={"0"}
                        data-tv={"5"}
                        data-tn={"leads created in the range"}
                        data-tt={"Asphalt / hot mix plants"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-15-920"
                        onClick={(event) => ui.activate("report-15-920", event)}
                      >
                        <rect
                          x={"0"}
                          y={"33"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-15-921"
                        ></rect>
                        <text
                          x={"0"}
                          y={"50"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-15-922"
                        >
                          {ui.text("report-15-923", "Asphalt / hot mix plants")}
                        </text>
                        <path
                          d={"M168 36h73a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-73z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-15-924"
                        ></path>
                        <text
                          x={"253"}
                          y={"50"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-15-925"
                        >
                          {ui.text("report-15-926", "5")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-15-927", "mk")}
                        tabIndex={"0"}
                        data-tv={"4"}
                        data-tn={"leads created in the range"}
                        data-tt={"Agro processing (rice, spices, tea, seeds)"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-15-927"
                        onClick={(event) => ui.activate("report-15-927", event)}
                      >
                        <rect
                          x={"0"}
                          y={"63"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-15-928"
                        ></rect>
                        <text
                          x={"0"}
                          y={"80"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-15-929"
                        >
                          {ui.text("report-15-930", "Agro processing (rice, spi…")}
                        </text>
                        <path
                          d={"M168 66h57.6a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-57.6z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-15-931"
                        ></path>
                        <text
                          x={"237.6"}
                          y={"80"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-15-932"
                        >
                          {ui.text("report-15-933", "4")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-15-934", "mk")}
                        tabIndex={"0"}
                        data-tv={"3"}
                        data-tn={"leads created in the range"}
                        data-tt={"Chemicals, dyes & paints"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-15-934"
                        onClick={(event) => ui.activate("report-15-934", event)}
                      >
                        <rect
                          x={"0"}
                          y={"93"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-15-935"
                        ></rect>
                        <text
                          x={"0"}
                          y={"110"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-15-936"
                        >
                          {ui.text("report-15-937", "Chemicals, dyes & paints")}
                        </text>
                        <path
                          d={
                            "M168 96h42.199999999999996a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-42.199999999999996z"
                          }
                          fill={"#1B5E3F"}
                          data-native-key="report-15-938"
                        ></path>
                        <text
                          x={"222.2"}
                          y={"110"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-15-939"
                        >
                          {ui.text("report-15-940", "3")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-15-941", "mk")}
                        tabIndex={"0"}
                        data-tv={"3"}
                        data-tn={"leads created in the range"}
                        data-tt={"Pharma & bulk drugs"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-15-941"
                        onClick={(event) => ui.activate("report-15-941", event)}
                      >
                        <rect
                          x={"0"}
                          y={"123"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-15-942"
                        ></rect>
                        <text
                          x={"0"}
                          y={"140"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-15-943"
                        >
                          {ui.text("report-15-944", "Pharma & bulk drugs")}
                        </text>
                        <path
                          d={
                            "M168 126h42.199999999999996a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-42.199999999999996z"
                          }
                          fill={"#1B5E3F"}
                          data-native-key="report-15-945"
                        ></path>
                        <text
                          x={"222.2"}
                          y={"140"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-15-946"
                        >
                          {ui.text("report-15-947", "3")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-15-948", "mk")}
                        tabIndex={"0"}
                        data-tv={"3"}
                        data-tn={"leads created in the range"}
                        data-tt={"Food processing"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-15-948"
                        onClick={(event) => ui.activate("report-15-948", event)}
                      >
                        <rect
                          x={"0"}
                          y={"153"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-15-949"
                        ></rect>
                        <text
                          x={"0"}
                          y={"170"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-15-950"
                        >
                          {ui.text("report-15-951", "Food processing")}
                        </text>
                        <path
                          d={
                            "M168 156h42.199999999999996a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-42.199999999999996z"
                          }
                          fill={"#1B5E3F"}
                          data-native-key="report-15-952"
                        ></path>
                        <text
                          x={"222.2"}
                          y={"170"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-15-953"
                        >
                          {ui.text("report-15-954", "3")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-15-955", "mk")}
                        tabIndex={"0"}
                        data-tv={"2"}
                        data-tn={"leads created in the range"}
                        data-tt={"Aluminium & non-ferrous"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-15-955"
                        onClick={(event) => ui.activate("report-15-955", event)}
                      >
                        <rect
                          x={"0"}
                          y={"183"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-15-956"
                        ></rect>
                        <text
                          x={"0"}
                          y={"200"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-15-957"
                        >
                          {ui.text("report-15-958", "Aluminium & non-ferrous")}
                        </text>
                        <path
                          d={"M168 186h26.8a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-26.8z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-15-959"
                        ></path>
                        <text
                          x={"206.8"}
                          y={"200"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-15-960"
                        >
                          {ui.text("report-15-961", "2")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-15-962", "mk")}
                        tabIndex={"0"}
                        data-tv={"2"}
                        data-tn={"leads created in the range"}
                        data-tt={"Forging & heat treatment"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-15-962"
                        onClick={(event) => ui.activate("report-15-962", event)}
                      >
                        <rect
                          x={"0"}
                          y={"213"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-15-963"
                        ></rect>
                        <text
                          x={"0"}
                          y={"230"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-15-964"
                        >
                          {ui.text("report-15-965", "Forging & heat treatment")}
                        </text>
                        <path
                          d={"M168 216h26.8a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-26.8z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-15-966"
                        ></path>
                        <text
                          x={"206.8"}
                          y={"230"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-15-967"
                        >
                          {ui.text("report-15-968", "2")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-15-969", "mk")}
                        tabIndex={"0"}
                        data-tv={"13"}
                        data-tn={"leads created in the range"}
                        data-tt={"Other plant types"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-15-969"
                        onClick={(event) => ui.activate("report-15-969", event)}
                      >
                        <rect
                          x={"0"}
                          y={"243"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-15-970"
                        ></rect>
                        <text
                          x={"0"}
                          y={"260"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-15-971"
                        >
                          {ui.text("report-15-972", "Other plant types")}
                        </text>
                        <path
                          d={
                            "M168 246h196.20000000000002a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-196.20000000000002z"
                          }
                          fill={"#1B5E3F"}
                          data-native-key="report-15-973"
                        ></path>
                        <text
                          x={"376.20000000000005"}
                          y={"260"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-15-974"
                        >
                          {ui.text("report-15-975", "13")}
                        </text>
                      </g>
                    </svg>
                  </div>
                  <div
                    className={ui.className("report-15-976", "rc-table")}
                    hidden={true}
                    data-native-key="report-15-976"
                  >
                    <table data-native-key="report-15-977">
                      <thead data-native-key="report-15-978">
                        <tr
                          data-native-key="report-15-979"
                          onClick={(event) => ui.activate("report-15-979", event)}
                        >
                          <th
                            className={ui.className("report-15-980", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Plant type"}
                            aria-sort={"none"}
                            data-native-key="report-15-980"
                            onClick={(event) => ui.activate("report-15-980", event)}
                          >
                            {ui.text("report-15-981", "Plant type")}
                          </th>
                          <th
                            className={ui.className("report-15-982", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Leads"}
                            aria-sort={"none"}
                            data-native-key="report-15-982"
                            onClick={(event) => ui.activate("report-15-982", event)}
                          >
                            {ui.text("report-15-983", "Leads")}
                          </th>
                        </tr>
                      </thead>
                      <tbody data-native-key="report-15-984">
                        {ui.rows(
                          "report-15-984",
                          <>
                            {ui.visible("report-15-985") && (
                              <tr
                                data-native-key="report-15-985"
                                onClick={(event) => ui.activate("report-15-985", event)}
                              >
                                <td data-native-key="report-15-986">
                                  {ui.text("report-15-987", "Hotels, hospitals & laundries")}
                                </td>
                                <td data-native-key="report-15-988">{ui.text("report-15-989", "18")}</td>
                              </tr>
                            )}
                            {ui.visible("report-15-990") && (
                              <tr
                                data-native-key="report-15-990"
                                onClick={(event) => ui.activate("report-15-990", event)}
                              >
                                <td data-native-key="report-15-991">
                                  {ui.text("report-15-992", "Asphalt / hot mix plants")}
                                </td>
                                <td data-native-key="report-15-993">{ui.text("report-15-994", "5")}</td>
                              </tr>
                            )}
                            {ui.visible("report-15-995") && (
                              <tr
                                data-native-key="report-15-995"
                                onClick={(event) => ui.activate("report-15-995", event)}
                              >
                                <td data-native-key="report-15-996">
                                  {ui.text("report-15-997", "Agro processing (rice, spices, tea, seeds)")}
                                </td>
                                <td data-native-key="report-15-998">{ui.text("report-15-999", "4")}</td>
                              </tr>
                            )}
                            {ui.visible("report-15-1000") && (
                              <tr
                                data-native-key="report-15-1000"
                                onClick={(event) => ui.activate("report-15-1000", event)}
                              >
                                <td data-native-key="report-15-1001">
                                  {ui.text("report-15-1002", "Chemicals, dyes & paints")}
                                </td>
                                <td data-native-key="report-15-1003">{ui.text("report-15-1004", "3")}</td>
                              </tr>
                            )}
                            {ui.visible("report-15-1005") && (
                              <tr
                                data-native-key="report-15-1005"
                                onClick={(event) => ui.activate("report-15-1005", event)}
                              >
                                <td data-native-key="report-15-1006">
                                  {ui.text("report-15-1007", "Pharma & bulk drugs")}
                                </td>
                                <td data-native-key="report-15-1008">{ui.text("report-15-1009", "3")}</td>
                              </tr>
                            )}
                            {ui.visible("report-15-1010") && (
                              <tr
                                data-native-key="report-15-1010"
                                onClick={(event) => ui.activate("report-15-1010", event)}
                              >
                                <td data-native-key="report-15-1011">
                                  {ui.text("report-15-1012", "Food processing")}
                                </td>
                                <td data-native-key="report-15-1013">{ui.text("report-15-1014", "3")}</td>
                              </tr>
                            )}
                            {ui.visible("report-15-1015") && (
                              <tr
                                data-native-key="report-15-1015"
                                onClick={(event) => ui.activate("report-15-1015", event)}
                              >
                                <td data-native-key="report-15-1016">
                                  {ui.text("report-15-1017", "Aluminium & non-ferrous")}
                                </td>
                                <td data-native-key="report-15-1018">{ui.text("report-15-1019", "2")}</td>
                              </tr>
                            )}
                            {ui.visible("report-15-1020") && (
                              <tr
                                data-native-key="report-15-1020"
                                onClick={(event) => ui.activate("report-15-1020", event)}
                              >
                                <td data-native-key="report-15-1021">
                                  {ui.text("report-15-1022", "Forging & heat treatment")}
                                </td>
                                <td data-native-key="report-15-1023">{ui.text("report-15-1024", "2")}</td>
                              </tr>
                            )}
                            {ui.visible("report-15-1025") && (
                              <tr
                                data-native-key="report-15-1025"
                                onClick={(event) => ui.activate("report-15-1025", event)}
                              >
                                <td data-native-key="report-15-1026">
                                  {ui.text("report-15-1027", "Other plant types")}
                                </td>
                                <td data-native-key="report-15-1028">{ui.text("report-15-1029", "13")}</td>
                              </tr>
                            )}
                          </>,
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
                {ui.text("report-15-1030", "\n  ")}
              </div>
              {ui.text("report-15-1031", "\n  ")}
              <div
                className={ui.className("report-15-1032", "rc-grid one")}
                data-rvd={""}
                style={{ display: "none" }}
                data-native-key="report-15-1032"
                onClick={(event) => ui.activate("report-15-1032", event)}
              >
                {ui.text("report-15-1033", "\n    ")}
                <div
                  className={ui.className("report-15-1034", "rc-card v11box")}
                  data-chart={"source"}
                  style={{}}
                  data-native-key="report-15-1034"
                  onClick={(event) => ui.activate("report-15-1034", event)}
                >
                  {ui.text("report-15-1035", "\n  ")}
                  <div
                    className={ui.className("report-15-1036", "rc-h v11h")}
                    aria-expanded={"true"}
                    tabIndex={"0"}
                    data-native-key="report-15-1036"
                    onClick={(event) => ui.fold("report-15-1036", event)}
                  >
                    <div data-native-key="report-15-1037">
                      <h4
                        data-native-key="report-15-1038"
                        onClick={(event) => ui.fold("report-15-1038", event)}
                      >
                        {ui.text("report-15-1039", "Leads by source")}
                        <span
                          className={ui.className("report-15-1040", "mk")}
                          data-native-key="report-15-1040"
                        >
                          {ui.text("report-15-1041", "4")}
                        </span>
                      </h4>
                      <div className={ui.className("report-15-1042", "sub")} data-native-key="report-15-1042">
                        {ui.text("report-15-1043", "Share of all leads created in the range")}
                      </div>
                    </div>
                    {ui.text("report-15-1044", "\n    ")}
                    <div
                      className={ui.className("report-15-1045", "rc-tools")}
                      data-native-key="report-15-1045"
                    >
                      <button
                        type={"button"}
                        data-view={"chart"}
                        className={ui.className("report-15-1046", "on")}
                        data-native-key="report-15-1046"
                        onClick={(event) => ui.activate("report-15-1046", event)}
                      >
                        {ui.text("report-15-1047", "Chart")}
                      </button>
                      <button
                        type={"button"}
                        data-view={"table"}
                        data-native-key="report-15-1048"
                        onClick={(event) => ui.activate("report-15-1048", event)}
                      >
                        {ui.text("report-15-1049", "Table")}
                      </button>
                      <button
                        type={"button"}
                        data-csv={""}
                        title={"Download this chart's data as CSV"}
                        data-native-key="report-15-1050"
                        onClick={(event) => ui.activate("report-15-1050", event)}
                      >
                        {ui.text("report-15-1051", "CSV")}
                      </button>
                    </div>
                    <button
                      type={"button"}
                      className={ui.className("report-15-1052", "v11chev")}
                      aria-label={"Fold or open this box"}
                      tabIndex={"-1"}
                      data-native-key="report-15-1052"
                      onClick={(event) => ui.activate("report-15-1052", event)}
                    ></button>
                  </div>
                  {ui.text("report-15-1053", "\n  ")}
                  <div className={ui.className("report-15-1054", "rc-plot")} data-native-key="report-15-1054">
                    <div
                      className={ui.className("report-15-1055", "rc-legend")}
                      data-native-key="report-15-1055"
                    >
                      <span data-native-key="report-15-1056">
                        <i style={{ background: "#2a78d6" }} data-native-key="report-15-1057"></i>
                        {ui.text("report-15-1058", "Tender / award list · 12")}
                      </span>
                      <span data-native-key="report-15-1059">
                        <i style={{ background: "#eb6834" }} data-native-key="report-15-1060"></i>
                        {ui.text("report-15-1061", "Referral · 19")}
                      </span>
                      <span data-native-key="report-15-1062">
                        <i style={{ background: "#1baf7a" }} data-native-key="report-15-1063"></i>
                        {ui.text("report-15-1064", "Cold outreach · 13")}
                      </span>
                      <span data-native-key="report-15-1065">
                        <i style={{ background: "#eda100" }} data-native-key="report-15-1066"></i>
                        {ui.text("report-15-1067", "Website / inbound · 6")}
                      </span>
                      <span data-native-key="report-15-1068">
                        <i style={{ background: "#8a847c" }} data-native-key="report-15-1069"></i>
                        {ui.text("report-15-1070", "Other · 3")}
                      </span>
                    </div>
                    <svg
                      viewBox={"0 0 1000 62"}
                      width={"100%"}
                      role={"img"}
                      style={{ display: "block", overflow: "visible", fontFamily: "var(--font-body)" }}
                      data-native-key="report-15-1071"
                      onClick={(event) => ui.activate("report-15-1071", event)}
                    >
                      <g
                        className={ui.className("report-15-1072", "mk")}
                        tabIndex={"0"}
                        data-tv={"12 leads · 23 %"}
                        data-tn={"of leads created"}
                        data-tt={"Tender / award list"}
                        data-tc={"#2a78d6"}
                        data-native-key="report-15-1072"
                        onClick={(event) => ui.activate("report-15-1072", event)}
                      >
                        <rect
                          x={"0"}
                          y={"10"}
                          width={"224.41509433962264"}
                          height={"30"}
                          rx={"3"}
                          fill={"#2a78d6"}
                          data-native-key="report-15-1073"
                        ></rect>
                        <text
                          x={"112.20754716981132"}
                          y={"30"}
                          fontSize={"11"}
                          fill={"#fff"}
                          textAnchor={"middle"}
                          fontWeight={"700"}
                          data-native-key="report-15-1074"
                        >
                          {ui.text("report-15-1075", "23 %")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-15-1076", "mk")}
                        tabIndex={"0"}
                        data-tv={"19 leads · 36 %"}
                        data-tn={"of leads created"}
                        data-tt={"Referral"}
                        data-tc={"#eb6834"}
                        data-native-key="report-15-1076"
                        onClick={(event) => ui.activate("report-15-1076", event)}
                      >
                        <rect
                          x={"226.41509433962264"}
                          y={"10"}
                          width={"356.49056603773585"}
                          height={"30"}
                          rx={"3"}
                          fill={"#eb6834"}
                          data-native-key="report-15-1077"
                        ></rect>
                        <text
                          x={"404.66037735849056"}
                          y={"30"}
                          fontSize={"11"}
                          fill={"#fff"}
                          textAnchor={"middle"}
                          fontWeight={"700"}
                          data-native-key="report-15-1078"
                        >
                          {ui.text("report-15-1079", "36 %")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-15-1080", "mk")}
                        tabIndex={"0"}
                        data-tv={"13 leads · 25 %"}
                        data-tn={"of leads created"}
                        data-tt={"Cold outreach"}
                        data-tc={"#1baf7a"}
                        data-native-key="report-15-1080"
                        onClick={(event) => ui.activate("report-15-1080", event)}
                      >
                        <rect
                          x={"584.9056603773585"}
                          y={"10"}
                          width={"243.28301886792454"}
                          height={"30"}
                          rx={"3"}
                          fill={"#1baf7a"}
                          data-native-key="report-15-1081"
                        ></rect>
                        <text
                          x={"706.5471698113207"}
                          y={"30"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"700"}
                          data-native-key="report-15-1082"
                        >
                          {ui.text("report-15-1083", "25 %")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-15-1084", "mk")}
                        tabIndex={"0"}
                        data-tv={"6 leads · 11 %"}
                        data-tn={"of leads created"}
                        data-tt={"Website / inbound"}
                        data-tc={"#eda100"}
                        data-native-key="report-15-1084"
                        onClick={(event) => ui.activate("report-15-1084", event)}
                      >
                        <rect
                          x={"830.188679245283"}
                          y={"10"}
                          width={"111.20754716981132"}
                          height={"30"}
                          rx={"3"}
                          fill={"#eda100"}
                          data-native-key="report-15-1085"
                        ></rect>
                        <text
                          x={"885.7924528301886"}
                          y={"30"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"700"}
                          data-native-key="report-15-1086"
                        >
                          {ui.text("report-15-1087", "11 %")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-15-1088", "mk")}
                        tabIndex={"0"}
                        data-tv={"3 leads · 6 %"}
                        data-tn={"of leads created"}
                        data-tt={"Other"}
                        data-tc={"#8a847c"}
                        data-native-key="report-15-1088"
                        onClick={(event) => ui.activate("report-15-1088", event)}
                      >
                        <rect
                          x={"943.3962264150942"}
                          y={"10"}
                          width={"56.60377358490566"}
                          height={"30"}
                          rx={"3"}
                          fill={"#8a847c"}
                          data-native-key="report-15-1089"
                        ></rect>
                        <text
                          x={"971.6981132075471"}
                          y={"30"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"700"}
                          data-native-key="report-15-1090"
                        >
                          {ui.text("report-15-1091", "6 %")}
                        </text>
                      </g>
                      <text
                        x={"0"}
                        y={"56"}
                        fontSize={"10"}
                        fill={"#8A847C"}
                        textAnchor={"start"}
                        data-native-key="report-15-1092"
                      >
                        {ui.text("report-15-1093", "0 %")}
                      </text>
                      <text
                        x={"1000"}
                        y={"56"}
                        fontSize={"10"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="report-15-1094"
                      >
                        {ui.text("report-15-1095", "100 %")}
                      </text>
                    </svg>
                  </div>
                  <div
                    className={ui.className("report-15-1096", "rc-table")}
                    hidden={true}
                    data-native-key="report-15-1096"
                  >
                    <table data-native-key="report-15-1097">
                      <thead data-native-key="report-15-1098">
                        <tr
                          data-native-key="report-15-1099"
                          onClick={(event) => ui.activate("report-15-1099", event)}
                        >
                          <th
                            className={ui.className("report-15-1100", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Lead source"}
                            aria-sort={"none"}
                            data-native-key="report-15-1100"
                            onClick={(event) => ui.activate("report-15-1100", event)}
                          >
                            {ui.text("report-15-1101", "Lead source")}
                          </th>
                          <th
                            className={ui.className("report-15-1102", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Leads"}
                            aria-sort={"none"}
                            data-native-key="report-15-1102"
                            onClick={(event) => ui.activate("report-15-1102", event)}
                          >
                            {ui.text("report-15-1103", "Leads")}
                          </th>
                          <th
                            className={ui.className("report-15-1104", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Share"}
                            aria-sort={"none"}
                            data-native-key="report-15-1104"
                            onClick={(event) => ui.activate("report-15-1104", event)}
                          >
                            {ui.text("report-15-1105", "Share")}
                          </th>
                        </tr>
                      </thead>
                      <tbody data-native-key="report-15-1106">
                        {ui.rows(
                          "report-15-1106",
                          <>
                            {ui.visible("report-15-1107") && (
                              <tr
                                data-native-key="report-15-1107"
                                onClick={(event) => ui.activate("report-15-1107", event)}
                              >
                                <td data-native-key="report-15-1108">
                                  {ui.text("report-15-1109", "Tender / award list")}
                                </td>
                                <td data-native-key="report-15-1110">{ui.text("report-15-1111", "12")}</td>
                                <td data-native-key="report-15-1112">{ui.text("report-15-1113", "23 %")}</td>
                              </tr>
                            )}
                            {ui.visible("report-15-1114") && (
                              <tr
                                data-native-key="report-15-1114"
                                onClick={(event) => ui.activate("report-15-1114", event)}
                              >
                                <td data-native-key="report-15-1115">
                                  {ui.text("report-15-1116", "Referral")}
                                </td>
                                <td data-native-key="report-15-1117">{ui.text("report-15-1118", "19")}</td>
                                <td data-native-key="report-15-1119">{ui.text("report-15-1120", "36 %")}</td>
                              </tr>
                            )}
                            {ui.visible("report-15-1121") && (
                              <tr
                                data-native-key="report-15-1121"
                                onClick={(event) => ui.activate("report-15-1121", event)}
                              >
                                <td data-native-key="report-15-1122">
                                  {ui.text("report-15-1123", "Cold outreach")}
                                </td>
                                <td data-native-key="report-15-1124">{ui.text("report-15-1125", "13")}</td>
                                <td data-native-key="report-15-1126">{ui.text("report-15-1127", "25 %")}</td>
                              </tr>
                            )}
                            {ui.visible("report-15-1128") && (
                              <tr
                                data-native-key="report-15-1128"
                                onClick={(event) => ui.activate("report-15-1128", event)}
                              >
                                <td data-native-key="report-15-1129">
                                  {ui.text("report-15-1130", "Website / inbound")}
                                </td>
                                <td data-native-key="report-15-1131">{ui.text("report-15-1132", "6")}</td>
                                <td data-native-key="report-15-1133">{ui.text("report-15-1134", "11 %")}</td>
                              </tr>
                            )}
                            {ui.visible("report-15-1135") && (
                              <tr
                                data-native-key="report-15-1135"
                                onClick={(event) => ui.activate("report-15-1135", event)}
                              >
                                <td data-native-key="report-15-1136">{ui.text("report-15-1137", "Other")}</td>
                                <td data-native-key="report-15-1138">{ui.text("report-15-1139", "3")}</td>
                                <td data-native-key="report-15-1140">{ui.text("report-15-1141", "6 %")}</td>
                              </tr>
                            )}
                          </>,
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
                {ui.text("report-15-1142", "\n  ")}
              </div>
              {ui.text("report-15-1143", "\n\n  ")}
              <div
                className={ui.className("report-15-1144", "rc-sec v11box")}
                data-rvd={""}
                style={{ display: "none" }}
                data-native-key="report-15-1144"
                onClick={(event) => ui.activate("report-15-1144", event)}
              >
                <h3
                  className={ui.className("report-15-1145", "v11h")}
                  aria-expanded={"true"}
                  tabIndex={"0"}
                  data-native-key="report-15-1145"
                  onClick={(event) => ui.fold("report-15-1145", event)}
                >
                  {ui.text("report-15-1146", "Savings & impact")}
                  <button
                    type={"button"}
                    className={ui.className("report-15-1147", "v11chev")}
                    aria-label={"Fold or open this box"}
                    tabIndex={"-1"}
                    data-native-key="report-15-1147"
                    onClick={(event) => ui.activate("report-15-1147", event)}
                  ></button>
                </h3>
                <span data-native-key="report-15-1148">
                  {ui.text("report-15-1149", "What the pipeline is worth to the customer")}
                </span>
              </div>
              {ui.text("report-15-1150", "\n  ")}
              <div
                className={ui.className("report-15-1151", "rc-grid")}
                data-rvd={""}
                style={{ display: "none" }}
                data-native-key="report-15-1151"
                onClick={(event) => ui.activate("report-15-1151", event)}
              >
                {ui.text("report-15-1152", "\n    ")}
                <div
                  className={ui.className("report-15-1153", "rc-card v11box")}
                  data-chart={"saveStage"}
                  style={{}}
                  data-native-key="report-15-1153"
                  onClick={(event) => ui.activate("report-15-1153", event)}
                >
                  {ui.text("report-15-1154", "\n  ")}
                  <div
                    className={ui.className("report-15-1155", "rc-h v11h")}
                    aria-expanded={"true"}
                    tabIndex={"0"}
                    data-native-key="report-15-1155"
                    onClick={(event) => ui.fold("report-15-1155", event)}
                  >
                    <div data-native-key="report-15-1156">
                      <h4
                        data-native-key="report-15-1157"
                        onClick={(event) => ui.fold("report-15-1157", event)}
                      >
                        {ui.text("report-15-1158", "Customer saving by stage")}
                        <span
                          className={ui.className("report-15-1159", "mk")}
                          data-native-key="report-15-1159"
                        >
                          {ui.text("report-15-1160", "5")}
                        </span>
                      </h4>
                      <div className={ui.className("report-15-1161", "sub")} data-native-key="report-15-1161">
                        {ui.text(
                          "report-15-1162",
                          "Estimated saving on today's fuel bill, ₹ Cr per year — from the same estimate engine as the lead page",
                        )}
                      </div>
                    </div>
                    {ui.text("report-15-1163", "\n    ")}
                    <div
                      className={ui.className("report-15-1164", "rc-tools")}
                      data-native-key="report-15-1164"
                    >
                      <button
                        type={"button"}
                        data-view={"chart"}
                        className={ui.className("report-15-1165", "on")}
                        data-native-key="report-15-1165"
                        onClick={(event) => ui.activate("report-15-1165", event)}
                      >
                        {ui.text("report-15-1166", "Chart")}
                      </button>
                      <button
                        type={"button"}
                        data-view={"table"}
                        data-native-key="report-15-1167"
                        onClick={(event) => ui.activate("report-15-1167", event)}
                      >
                        {ui.text("report-15-1168", "Table")}
                      </button>
                      <button
                        type={"button"}
                        data-csv={""}
                        title={"Download this chart's data as CSV"}
                        data-native-key="report-15-1169"
                        onClick={(event) => ui.activate("report-15-1169", event)}
                      >
                        {ui.text("report-15-1170", "CSV")}
                      </button>
                    </div>
                    <button
                      type={"button"}
                      className={ui.className("report-15-1171", "v11chev")}
                      aria-label={"Fold or open this box"}
                      tabIndex={"-1"}
                      data-native-key="report-15-1171"
                      onClick={(event) => ui.activate("report-15-1171", event)}
                    ></button>
                  </div>
                  {ui.text("report-15-1172", "\n  ")}
                  <div className={ui.className("report-15-1173", "rc-plot")} data-native-key="report-15-1173">
                    <svg
                      viewBox={"0 0 560 224"}
                      width={"100%"}
                      role={"img"}
                      style={{ display: "block", overflow: "visible", fontFamily: "var(--font-body)" }}
                      data-native-key="report-15-1174"
                      onClick={(event) => ui.activate("report-15-1174", event)}
                    >
                      <line
                        x1={"40"}
                        x2={"550"}
                        y1={"198"}
                        y2={"198"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-15-1175"
                      ></line>
                      <text
                        x={"32"}
                        y={"202"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="report-15-1176"
                      >
                        {ui.text("report-15-1177", "0")}
                      </text>
                      <line
                        x1={"40"}
                        x2={"550"}
                        y1={"154"}
                        y2={"154"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-15-1178"
                      ></line>
                      <text
                        x={"32"}
                        y={"158"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="report-15-1179"
                      >
                        {ui.text("report-15-1180", "12.5")}
                      </text>
                      <line
                        x1={"40"}
                        x2={"550"}
                        y1={"110"}
                        y2={"110"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-15-1181"
                      ></line>
                      <text
                        x={"32"}
                        y={"114"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="report-15-1182"
                      >
                        {ui.text("report-15-1183", "25")}
                      </text>
                      <line
                        x1={"40"}
                        x2={"550"}
                        y1={"66"}
                        y2={"66"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-15-1184"
                      ></line>
                      <text
                        x={"32"}
                        y={"70"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="report-15-1185"
                      >
                        {ui.text("report-15-1186", "37.5")}
                      </text>
                      <line
                        x1={"40"}
                        x2={"550"}
                        y1={"22"}
                        y2={"22"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-15-1187"
                      ></line>
                      <text
                        x={"32"}
                        y={"26"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="report-15-1188"
                      >
                        {ui.text("report-15-1189", "50")}
                      </text>
                      <g
                        className={ui.className("report-15-1190", "mk")}
                        tabIndex={"0"}
                        data-tv={"2.79 Cr / yr"}
                        data-tn={"customer saving / year, leads created in the range"}
                        data-tt={"New"}
                        data-tc={"#86b59c"}
                        data-native-key="report-15-1190"
                        onClick={(event) => ui.activate("report-15-1190", event)}
                      >
                        <rect
                          x={"40"}
                          y={"22"}
                          width={"85"}
                          height={"202"}
                          fill={"transparent"}
                          data-native-key="report-15-1191"
                        ></rect>
                        <path
                          d={"M70.5 198v-5.8208a4 4 0 0 1 4 -4h16a4 4 0 0 1 4 4v5.8208z"}
                          fill={"#86b59c"}
                          data-native-key="report-15-1192"
                        ></path>
                      </g>
                      <text
                        x={"82.5"}
                        y={"216"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-15-1193"
                      >
                        {ui.text("report-15-1194", "New")}
                      </text>
                      <g
                        className={ui.className("report-15-1195", "mk")}
                        tabIndex={"0"}
                        data-tv={"3.97 Cr / yr"}
                        data-tn={"customer saving / year, leads created in the range"}
                        data-tt={"Contacted"}
                        data-tc={"#68a083"}
                        data-native-key="report-15-1195"
                        onClick={(event) => ui.activate("report-15-1195", event)}
                      >
                        <rect
                          x={"125"}
                          y={"22"}
                          width={"85"}
                          height={"202"}
                          fill={"transparent"}
                          data-native-key="report-15-1196"
                        ></rect>
                        <path
                          d={"M155.5 198v-9.9744a4 4 0 0 1 4 -4h16a4 4 0 0 1 4 4v9.9744z"}
                          fill={"#68a083"}
                          data-native-key="report-15-1197"
                        ></path>
                      </g>
                      <text
                        x={"167.5"}
                        y={"216"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-15-1198"
                      >
                        {ui.text("report-15-1199", "Contacted")}
                      </text>
                      <g
                        className={ui.className("report-15-1200", "mk")}
                        tabIndex={"0"}
                        data-tv={"1.27 Cr / yr"}
                        data-tn={"customer saving / year, leads created in the range"}
                        data-tt={"Qualified"}
                        data-tc={"#4a8a69"}
                        data-native-key="report-15-1200"
                        onClick={(event) => ui.activate("report-15-1200", event)}
                      >
                        <rect
                          x={"210"}
                          y={"22"}
                          width={"85"}
                          height={"202"}
                          fill={"transparent"}
                          data-native-key="report-15-1201"
                        ></rect>
                        <path
                          d={
                            "M240.5 198v-2.2352a2.2352 2.2352 0 0 1 2.2352 -2.2352h19.529600000000002a2.2352 2.2352 0 0 1 2.2352 2.2352v2.2352z"
                          }
                          fill={"#4a8a69"}
                          data-native-key="report-15-1202"
                        ></path>
                      </g>
                      <text
                        x={"252.5"}
                        y={"216"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-15-1203"
                      >
                        {ui.text("report-15-1204", "Qualified")}
                      </text>
                      <g
                        className={ui.className("report-15-1205", "mk")}
                        tabIndex={"0"}
                        data-tv={"10.29 Cr / yr"}
                        data-tn={"customer saving / year, leads created in the range"}
                        data-tt={"Site survey"}
                        data-tc={"#2f7051"}
                        data-native-key="report-15-1205"
                        onClick={(event) => ui.activate("report-15-1205", event)}
                      >
                        <rect
                          x={"295"}
                          y={"22"}
                          width={"85"}
                          height={"202"}
                          fill={"transparent"}
                          data-native-key="report-15-1206"
                        ></rect>
                        <path
                          d={"M325.5 198v-32.2208a4 4 0 0 1 4 -4h16a4 4 0 0 1 4 4v32.2208z"}
                          fill={"#2f7051"}
                          data-native-key="report-15-1207"
                        ></path>
                      </g>
                      <text
                        x={"337.5"}
                        y={"216"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-15-1208"
                      >
                        {ui.text("report-15-1209", "Site survey")}
                      </text>
                      <g
                        className={ui.className("report-15-1210", "mk")}
                        tabIndex={"0"}
                        data-tv={"40.56 Cr / yr"}
                        data-tn={"customer saving / year, leads created in the range"}
                        data-tt={"Proposal & neg."}
                        data-tc={"#1b5e3f"}
                        data-native-key="report-15-1210"
                        onClick={(event) => ui.activate("report-15-1210", event)}
                      >
                        <rect
                          x={"380"}
                          y={"22"}
                          width={"85"}
                          height={"202"}
                          fill={"transparent"}
                          data-native-key="report-15-1211"
                        ></rect>
                        <path
                          d={"M410.5 198v-138.7712a4 4 0 0 1 4 -4h16a4 4 0 0 1 4 4v138.7712z"}
                          fill={"#1b5e3f"}
                          data-native-key="report-15-1212"
                        ></path>
                      </g>
                      <text
                        x={"422.5"}
                        y={"49.22880000000001"}
                        fontSize={"11"}
                        fill={"#1F2421"}
                        textAnchor={"middle"}
                        fontWeight={"600"}
                        data-native-key="report-15-1213"
                      >
                        {ui.text("report-15-1214", "40.56")}
                      </text>
                      <text
                        x={"422.5"}
                        y={"216"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-15-1215"
                      >
                        {ui.text("report-15-1216", "Proposal & neg.")}
                      </text>
                      <g
                        className={ui.className("report-15-1217", "mk")}
                        tabIndex={"0"}
                        data-tv={"4.14 Cr / yr"}
                        data-tn={"customer saving / year, leads created in the range"}
                        data-tt={"Won"}
                        data-tc={"#0f3d27"}
                        data-native-key="report-15-1217"
                        onClick={(event) => ui.activate("report-15-1217", event)}
                      >
                        <rect
                          x={"465"}
                          y={"22"}
                          width={"85"}
                          height={"202"}
                          fill={"transparent"}
                          data-native-key="report-15-1218"
                        ></rect>
                        <path
                          d={
                            "M495.5 198v-10.572799999999999a4 4 0 0 1 4 -4h16a4 4 0 0 1 4 4v10.572799999999999z"
                          }
                          fill={"#0f3d27"}
                          data-native-key="report-15-1219"
                        ></path>
                      </g>
                      <text
                        x={"507.5"}
                        y={"177.4272"}
                        fontSize={"11"}
                        fill={"#1F2421"}
                        textAnchor={"middle"}
                        fontWeight={"600"}
                        data-native-key="report-15-1220"
                      >
                        {ui.text("report-15-1221", "4.14")}
                      </text>
                      <text
                        x={"507.5"}
                        y={"216"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-15-1222"
                      >
                        {ui.text("report-15-1223", "Won")}
                      </text>
                    </svg>
                  </div>
                  <div
                    className={ui.className("report-15-1224", "rc-table")}
                    hidden={true}
                    data-native-key="report-15-1224"
                  >
                    <table data-native-key="report-15-1225">
                      <thead data-native-key="report-15-1226">
                        <tr
                          data-native-key="report-15-1227"
                          onClick={(event) => ui.activate("report-15-1227", event)}
                        >
                          <th
                            className={ui.className("report-15-1228", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Stage today"}
                            aria-sort={"none"}
                            data-native-key="report-15-1228"
                            onClick={(event) => ui.activate("report-15-1228", event)}
                          >
                            {ui.text("report-15-1229", "Stage today")}
                          </th>
                          <th
                            className={ui.className("report-15-1230", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Saving ₹ Cr / year"}
                            aria-sort={"none"}
                            data-native-key="report-15-1230"
                            onClick={(event) => ui.activate("report-15-1230", event)}
                          >
                            {ui.text("report-15-1231", "Saving ₹ Cr / year")}
                          </th>
                        </tr>
                      </thead>
                      <tbody data-native-key="report-15-1232">
                        {ui.rows(
                          "report-15-1232",
                          <>
                            {ui.visible("report-15-1233") && (
                              <tr
                                data-native-key="report-15-1233"
                                onClick={(event) => ui.activate("report-15-1233", event)}
                              >
                                <td data-native-key="report-15-1234">{ui.text("report-15-1235", "New")}</td>
                                <td data-native-key="report-15-1236">
                                  {ui.text("report-15-1237", "2.79 Cr / yr")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-15-1238") && (
                              <tr
                                data-native-key="report-15-1238"
                                onClick={(event) => ui.activate("report-15-1238", event)}
                              >
                                <td data-native-key="report-15-1239">
                                  {ui.text("report-15-1240", "Contacted")}
                                </td>
                                <td data-native-key="report-15-1241">
                                  {ui.text("report-15-1242", "3.97 Cr / yr")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-15-1243") && (
                              <tr
                                data-native-key="report-15-1243"
                                onClick={(event) => ui.activate("report-15-1243", event)}
                              >
                                <td data-native-key="report-15-1244">
                                  {ui.text("report-15-1245", "Qualified")}
                                </td>
                                <td data-native-key="report-15-1246">
                                  {ui.text("report-15-1247", "1.27 Cr / yr")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-15-1248") && (
                              <tr
                                data-native-key="report-15-1248"
                                onClick={(event) => ui.activate("report-15-1248", event)}
                              >
                                <td data-native-key="report-15-1249">
                                  {ui.text("report-15-1250", "Site survey")}
                                </td>
                                <td data-native-key="report-15-1251">
                                  {ui.text("report-15-1252", "10.29 Cr / yr")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-15-1253") && (
                              <tr
                                data-native-key="report-15-1253"
                                onClick={(event) => ui.activate("report-15-1253", event)}
                              >
                                <td data-native-key="report-15-1254">
                                  {ui.text("report-15-1255", "Proposal & neg.")}
                                </td>
                                <td data-native-key="report-15-1256">
                                  {ui.text("report-15-1257", "40.56 Cr / yr")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-15-1258") && (
                              <tr
                                data-native-key="report-15-1258"
                                onClick={(event) => ui.activate("report-15-1258", event)}
                              >
                                <td data-native-key="report-15-1259">{ui.text("report-15-1260", "Won")}</td>
                                <td data-native-key="report-15-1261">
                                  {ui.text("report-15-1262", "4.14 Cr / yr")}
                                </td>
                              </tr>
                            )}
                          </>,
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
                {ui.text("report-15-1263", "\n    ")}
                <div
                  className={ui.className("report-15-1264", "rc-card v11box")}
                  data-chart={"lpg"}
                  style={{}}
                  data-native-key="report-15-1264"
                  onClick={(event) => ui.activate("report-15-1264", event)}
                >
                  {ui.text("report-15-1265", "\n  ")}
                  <div
                    className={ui.className("report-15-1266", "rc-h v11h")}
                    aria-expanded={"true"}
                    tabIndex={"0"}
                    data-native-key="report-15-1266"
                    onClick={(event) => ui.fold("report-15-1266", event)}
                  >
                    <div data-native-key="report-15-1267">
                      <h4
                        data-native-key="report-15-1268"
                        onClick={(event) => ui.fold("report-15-1268", event)}
                      >
                        {ui.text("report-15-1269", "LPG volume committed by won leads")}
                        <span
                          className={ui.className("report-15-1270", "mk")}
                          data-native-key="report-15-1270"
                        >
                          {ui.text("report-15-1271", "5")}
                        </span>
                      </h4>
                      <div className={ui.className("report-15-1272", "sub")} data-native-key="report-15-1272">
                        {ui.text(
                          "report-15-1273",
                          "Cumulative, tonnes per month · industrial bulk and retail cylinders",
                        )}
                      </div>
                    </div>
                    {ui.text("report-15-1274", "\n    ")}
                    <div
                      className={ui.className("report-15-1275", "rc-tools")}
                      data-native-key="report-15-1275"
                    >
                      <button
                        type={"button"}
                        data-view={"chart"}
                        className={ui.className("report-15-1276", "on")}
                        data-native-key="report-15-1276"
                        onClick={(event) => ui.activate("report-15-1276", event)}
                      >
                        {ui.text("report-15-1277", "Chart")}
                      </button>
                      <button
                        type={"button"}
                        data-view={"table"}
                        data-native-key="report-15-1278"
                        onClick={(event) => ui.activate("report-15-1278", event)}
                      >
                        {ui.text("report-15-1279", "Table")}
                      </button>
                      <button
                        type={"button"}
                        data-csv={""}
                        title={"Download this chart's data as CSV"}
                        data-native-key="report-15-1280"
                        onClick={(event) => ui.activate("report-15-1280", event)}
                      >
                        {ui.text("report-15-1281", "CSV")}
                      </button>
                    </div>
                    <button
                      type={"button"}
                      className={ui.className("report-15-1282", "v11chev")}
                      aria-label={"Fold or open this box"}
                      tabIndex={"-1"}
                      data-native-key="report-15-1282"
                      onClick={(event) => ui.activate("report-15-1282", event)}
                    ></button>
                  </div>
                  {ui.text("report-15-1283", "\n  ")}
                  <div className={ui.className("report-15-1284", "rc-plot")} data-native-key="report-15-1284">
                    <svg
                      viewBox={"0 0 560 236"}
                      width={"100%"}
                      role={"img"}
                      style={{ display: "block", overflow: "visible", fontFamily: "var(--font-body)" }}
                      data-native-key="report-15-1285"
                      onClick={(event) => ui.activate("report-15-1285", event)}
                    >
                      <line
                        x1={"38"}
                        x2={"502"}
                        y1={"208"}
                        y2={"208"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-15-1286"
                      ></line>
                      <text
                        x={"30"}
                        y={"212"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="report-15-1287"
                      >
                        {ui.text("report-15-1288", "0")}
                      </text>
                      <line
                        x1={"38"}
                        x2={"502"}
                        y1={"159.5"}
                        y2={"159.5"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-15-1289"
                      ></line>
                      <text
                        x={"30"}
                        y={"163.5"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="report-15-1290"
                      >
                        {ui.text("report-15-1291", "125")}
                      </text>
                      <line
                        x1={"38"}
                        x2={"502"}
                        y1={"111"}
                        y2={"111"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-15-1292"
                      ></line>
                      <text
                        x={"30"}
                        y={"115"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="report-15-1293"
                      >
                        {ui.text("report-15-1294", "250")}
                      </text>
                      <line
                        x1={"38"}
                        x2={"502"}
                        y1={"62.5"}
                        y2={"62.5"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-15-1295"
                      ></line>
                      <text
                        x={"30"}
                        y={"66.5"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="report-15-1296"
                      >
                        {ui.text("report-15-1297", "375")}
                      </text>
                      <line
                        x1={"38"}
                        x2={"502"}
                        y1={"14"}
                        y2={"14"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-15-1298"
                      ></line>
                      <text
                        x={"30"}
                        y={"18"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="report-15-1299"
                      >
                        {ui.text("report-15-1300", "500")}
                      </text>
                      <text
                        x={"38"}
                        y={"228"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-15-1301"
                      >
                        {ui.text("report-15-1302", "Jun 26")}
                      </text>
                      <text
                        x={"130.8"}
                        y={"228"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-15-1303"
                      >
                        {ui.text("report-15-1304", "Jul 26")}
                      </text>
                      <text
                        x={"223.6"}
                        y={"228"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-15-1305"
                      >
                        {ui.text("report-15-1306", "Aug 26")}
                      </text>
                      <text
                        x={"316.4"}
                        y={"228"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-15-1307"
                      >
                        {ui.text("report-15-1308", "Sep 26")}
                      </text>
                      <text
                        x={"409.2"}
                        y={"228"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-15-1309"
                      >
                        {ui.text("report-15-1310", "Oct 26")}
                      </text>
                      <text
                        x={"502"}
                        y={"228"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-15-1311"
                      >
                        {ui.text("report-15-1312", "Nov 26")}
                      </text>
                      <polygon
                        points={
                          "38,208 38,208 130.8,176.96 223.6,95.48 316.4,94.3548 409.2,93.152 502,93.152 502,208"
                        }
                        fill={"#1B5E3F"}
                        opacity={".1"}
                        data-native-key="report-15-1313"
                      ></polygon>
                      <polyline
                        points={"38,208 130.8,176.96 223.6,95.48 316.4,94.3548 409.2,93.152 502,93.152"}
                        fill={"none"}
                        stroke={"#1B5E3F"}
                        strokeWidth={"2"}
                        strokeLinejoin={"round"}
                        strokeLinecap={"round"}
                        data-native-key="report-15-1314"
                      ></polyline>
                      <circle
                        cx={"502"}
                        cy={"93.152"}
                        r={"4"}
                        fill={"#1B5E3F"}
                        stroke={"#FFFFFF"}
                        strokeWidth={"2"}
                        data-native-key="report-15-1315"
                      ></circle>
                      <text
                        x={"511"}
                        y={"97.152"}
                        fontSize={"11"}
                        fill={"#1F2421"}
                        textAnchor={"start"}
                        fontWeight={"600"}
                        data-native-key="report-15-1316"
                      >
                        {ui.text("report-15-1317", "296")}
                      </text>
                      <line
                        className={ui.className("report-15-1318", "xh")}
                        x1={"0"}
                        x2={"0"}
                        y1={"14"}
                        y2={"208"}
                        stroke={"#8A847C"}
                        strokeWidth={"1"}
                        style={{ display: "none" }}
                        data-native-key="report-15-1318"
                      ></line>
                      <g
                        className={ui.className("report-15-1319", "xd")}
                        data-native-key="report-15-1319"
                      ></g>
                      <rect
                        className={ui.className("report-15-1320", "xhit")}
                        x={"38"}
                        y={"14"}
                        width={"464"}
                        height={"194"}
                        fill={"transparent"}
                        data-native-key="report-15-1320"
                      ></rect>
                    </svg>
                  </div>
                  <div
                    className={ui.className("report-15-1321", "rc-table")}
                    hidden={true}
                    data-native-key="report-15-1321"
                  >
                    <table data-native-key="report-15-1322">
                      <thead data-native-key="report-15-1323">
                        <tr
                          data-native-key="report-15-1324"
                          onClick={(event) => ui.activate("report-15-1324", event)}
                        >
                          <th
                            className={ui.className("report-15-1325", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Month"}
                            aria-sort={"none"}
                            data-native-key="report-15-1325"
                            onClick={(event) => ui.activate("report-15-1325", event)}
                          >
                            {ui.text("report-15-1326", "Month")}
                          </th>
                          <th
                            className={ui.className("report-15-1327", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Committed LPG, tonnes / month (cumulative)"}
                            aria-sort={"none"}
                            data-native-key="report-15-1327"
                            onClick={(event) => ui.activate("report-15-1327", event)}
                          >
                            {ui.text("report-15-1328", "Committed LPG, tonnes / month (cumulative)")}
                          </th>
                        </tr>
                      </thead>
                      <tbody data-native-key="report-15-1329">
                        {ui.rows(
                          "report-15-1329",
                          <>
                            {ui.visible("report-15-1330") && (
                              <tr
                                data-native-key="report-15-1330"
                                onClick={(event) => ui.activate("report-15-1330", event)}
                              >
                                <td data-native-key="report-15-1331">
                                  {ui.text("report-15-1332", "Jun 26")}
                                </td>
                                <td data-native-key="report-15-1333">{ui.text("report-15-1334", "0")}</td>
                              </tr>
                            )}
                            {ui.visible("report-15-1335") && (
                              <tr
                                data-native-key="report-15-1335"
                                onClick={(event) => ui.activate("report-15-1335", event)}
                              >
                                <td data-native-key="report-15-1336">
                                  {ui.text("report-15-1337", "Jul 26")}
                                </td>
                                <td data-native-key="report-15-1338">{ui.text("report-15-1339", "80")}</td>
                              </tr>
                            )}
                            {ui.visible("report-15-1340") && (
                              <tr
                                data-native-key="report-15-1340"
                                onClick={(event) => ui.activate("report-15-1340", event)}
                              >
                                <td data-native-key="report-15-1341">
                                  {ui.text("report-15-1342", "Aug 26")}
                                </td>
                                <td data-native-key="report-15-1343">{ui.text("report-15-1344", "290")}</td>
                              </tr>
                            )}
                            {ui.visible("report-15-1345") && (
                              <tr
                                data-native-key="report-15-1345"
                                onClick={(event) => ui.activate("report-15-1345", event)}
                              >
                                <td data-native-key="report-15-1346">
                                  {ui.text("report-15-1347", "Sep 26")}
                                </td>
                                <td data-native-key="report-15-1348">{ui.text("report-15-1349", "292.9")}</td>
                              </tr>
                            )}
                            {ui.visible("report-15-1350") && (
                              <tr
                                data-native-key="report-15-1350"
                                onClick={(event) => ui.activate("report-15-1350", event)}
                              >
                                <td data-native-key="report-15-1351">
                                  {ui.text("report-15-1352", "Oct 26")}
                                </td>
                                <td data-native-key="report-15-1353">{ui.text("report-15-1354", "296")}</td>
                              </tr>
                            )}
                            {ui.visible("report-15-1355") && (
                              <tr
                                data-native-key="report-15-1355"
                                onClick={(event) => ui.activate("report-15-1355", event)}
                              >
                                <td data-native-key="report-15-1356">
                                  {ui.text("report-15-1357", "Nov 26")}
                                </td>
                                <td data-native-key="report-15-1358">{ui.text("report-15-1359", "296")}</td>
                              </tr>
                            )}
                          </>,
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
                {ui.text("report-15-1360", "\n  ")}
              </div>
              <div
                className={ui.className("report-15-1361", "card v7pbr")}
                data-rvd={""}
                style={{ display: "none" }}
                data-native-key="report-15-1361"
                onClick={(event) => ui.activate("report-15-1361", event)}
              >
                <div
                  className={ui.className("report-15-1362", "rc-h")}
                  data-native-key="report-15-1362"
                  onClick={(event) => ui.fold("report-15-1362", event)}
                >
                  <div data-native-key="report-15-1363">
                    <h4
                      data-native-key="report-15-1364"
                      onClick={(event) => ui.fold("report-15-1364", event)}
                    >
                      {ui.text("report-15-1365", "Price basis used by these reports")}
                      <span className={ui.className("report-15-1366", "mk")} data-native-key="report-15-1366">
                        {ui.text("report-15-1367", "5")}
                      </span>
                    </h4>
                    <div className={ui.className("report-15-1368", "sub")} data-native-key="report-15-1368">
                      {ui.text(
                        "report-15-1369",
                        "Savings, scores and estimates for each month use the prices recorded in Priority parameters for that month — never today’s price applied backwards. A change in the middle of a month applies from its date.",
                      )}
                    </div>
                  </div>
                  <div
                    className={ui.className("report-15-1370", "rc-tools")}
                    data-native-key="report-15-1370"
                  >
                    <button
                      type={"button"}
                      className={ui.className("report-15-1371", "v7pbgo")}
                      data-native-key="report-15-1371"
                      onClick={(event) => ui.activate("report-15-1371", event)}
                    >
                      {ui.text("report-15-1372", "Open price history")}
                    </button>
                  </div>
                </div>
                <div className={ui.className("report-15-1373", "tablewrap")} data-native-key="report-15-1373">
                  <table className={ui.className("report-15-1374", "v7pbt")} data-native-key="report-15-1374">
                    <thead data-native-key="report-15-1375">
                      <tr
                        data-native-key="report-15-1376"
                        onClick={(event) => ui.activate("report-15-1376", event)}
                      >
                        <th
                          className={ui.className("report-15-1377", "gs-h")}
                          tabIndex={"0"}
                          title={"Sort by Month"}
                          aria-sort={"none"}
                          data-native-key="report-15-1377"
                          onClick={(event) => ui.activate("report-15-1377", event)}
                        >
                          {ui.text("report-15-1378", "Month")}
                        </th>
                        <th
                          className={ui.className("report-15-1379", "r gs-h")}
                          tabIndex={"0"}
                          title={"Sort by LPG ₹/kg"}
                          aria-sort={"none"}
                          data-native-key="report-15-1379"
                          onClick={(event) => ui.activate("report-15-1379", event)}
                        >
                          {ui.text("report-15-1380", "LPG ₹/kg")}
                        </th>
                        <th
                          style={{ width: "28%" }}
                          data-native-key="report-15-1381"
                          onClick={(event) => ui.activate("report-15-1381", event)}
                        ></th>
                        <th
                          className={ui.className("report-15-1382", "r gs-h")}
                          tabIndex={"0"}
                          title={"Sort by LDO ₹/L"}
                          aria-sort={"none"}
                          data-native-key="report-15-1382"
                          onClick={(event) => ui.activate("report-15-1382", event)}
                        >
                          {ui.text("report-15-1383", "LDO ₹/L")}
                        </th>
                        <th
                          className={ui.className("report-15-1384", "r gs-h")}
                          tabIndex={"0"}
                          title={"Sort by FO ₹/L"}
                          aria-sort={"none"}
                          data-native-key="report-15-1384"
                          onClick={(event) => ui.activate("report-15-1384", event)}
                        >
                          {ui.text("report-15-1385", "FO ₹/L")}
                        </th>
                        <th
                          className={ui.className("report-15-1386", "r gs-h")}
                          tabIndex={"0"}
                          title={"Sort by HSD ₹/L"}
                          aria-sort={"none"}
                          data-native-key="report-15-1386"
                          onClick={(event) => ui.activate("report-15-1386", event)}
                        >
                          {ui.text("report-15-1387", "HSD ₹/L")}
                        </th>
                        <th
                          className={ui.className("report-15-1388", "gs-h")}
                          tabIndex={"0"}
                          title={"Sort by Records"}
                          aria-sort={"none"}
                          data-native-key="report-15-1388"
                          onClick={(event) => ui.activate("report-15-1388", event)}
                        >
                          {ui.text("report-15-1389", "Records")}
                        </th>
                      </tr>
                    </thead>
                    <tbody data-native-key="report-15-1390">
                      {ui.rows(
                        "report-15-1390",
                        <>
                          {ui.visible("report-15-1391") && (
                            <tr
                              data-native-key="report-15-1391"
                              onClick={(event) => ui.activate("report-15-1391", event)}
                            >
                              <td
                                className={ui.className("report-15-1392", "nowrap")}
                                data-native-key="report-15-1392"
                              >
                                <b data-native-key="report-15-1393">
                                  {ui.text("report-15-1394", "Jul-2026")}
                                </b>
                              </td>
                              <td
                                className={ui.className("report-15-1395", "r mono")}
                                data-native-key="report-15-1395"
                              >
                                {ui.text("report-15-1396", "128.40")}
                              </td>
                              <td data-native-key="report-15-1397">
                                <span
                                  className={ui.className("report-15-1398", "v7bar")}
                                  style={{ width: "23%" }}
                                  data-native-key="report-15-1398"
                                ></span>
                              </td>
                              <td
                                className={ui.className("report-15-1399", "r mono")}
                                data-native-key="report-15-1399"
                              >
                                {ui.text("report-15-1400", "104.50")}
                              </td>
                              <td
                                className={ui.className("report-15-1401", "r mono")}
                                data-native-key="report-15-1401"
                              >
                                {ui.text("report-15-1402", "71.20")}
                              </td>
                              <td
                                className={ui.className("report-15-1403", "r mono")}
                                data-native-key="report-15-1403"
                              >
                                {ui.text("report-15-1404", "94.10")}
                              </td>
                              <td data-native-key="report-15-1405">
                                {ui.text("report-15-1406", "1 record")}
                              </td>
                            </tr>
                          )}
                          {ui.visible("report-15-1407") && (
                            <tr
                              data-native-key="report-15-1407"
                              onClick={(event) => ui.activate("report-15-1407", event)}
                            >
                              <td
                                className={ui.className("report-15-1408", "nowrap")}
                                data-native-key="report-15-1408"
                              >
                                <b data-native-key="report-15-1409">
                                  {ui.text("report-15-1410", "Aug-2026")}
                                </b>
                              </td>
                              <td
                                className={ui.className("report-15-1411", "r mono")}
                                data-native-key="report-15-1411"
                              >
                                {ui.text("report-15-1412", "130.15")}
                              </td>
                              <td data-native-key="report-15-1413">
                                <span
                                  className={ui.className("report-15-1414", "v7bar")}
                                  style={{ width: "43%" }}
                                  data-native-key="report-15-1414"
                                ></span>
                              </td>
                              <td
                                className={ui.className("report-15-1415", "r mono")}
                                data-native-key="report-15-1415"
                              >
                                {ui.text("report-15-1416", "105.80")}
                              </td>
                              <td
                                className={ui.className("report-15-1417", "r mono")}
                                data-native-key="report-15-1417"
                              >
                                {ui.text("report-15-1418", "72.00")}
                              </td>
                              <td
                                className={ui.className("report-15-1419", "r mono")}
                                data-native-key="report-15-1419"
                              >
                                {ui.text("report-15-1420", "94.60")}
                              </td>
                              <td data-native-key="report-15-1421">
                                {ui.text("report-15-1422", "1 record")}
                              </td>
                            </tr>
                          )}
                          {ui.visible("report-15-1423") && (
                            <tr
                              data-native-key="report-15-1423"
                              onClick={(event) => ui.activate("report-15-1423", event)}
                            >
                              <td
                                className={ui.className("report-15-1424", "nowrap")}
                                data-native-key="report-15-1424"
                              >
                                <b data-native-key="report-15-1425">
                                  {ui.text("report-15-1426", "Sep-2026")}
                                </b>
                              </td>
                              <td
                                className={ui.className("report-15-1427", "r mono")}
                                data-native-key="report-15-1427"
                              >
                                {ui.text("report-15-1428", "133.63")}
                              </td>
                              <td data-native-key="report-15-1429">
                                <span
                                  className={ui.className("report-15-1430", "v7bar")}
                                  style={{ width: "83%" }}
                                  data-native-key="report-15-1430"
                                ></span>
                              </td>
                              <td
                                className={ui.className("report-15-1431", "r mono")}
                                data-native-key="report-15-1431"
                              >
                                {ui.text("report-15-1432", "107.00")}
                              </td>
                              <td
                                className={ui.className("report-15-1433", "r mono")}
                                data-native-key="report-15-1433"
                              >
                                {ui.text("report-15-1434", "73.30")}
                              </td>
                              <td
                                className={ui.className("report-15-1435", "r mono")}
                                data-native-key="report-15-1435"
                              >
                                {ui.text("report-15-1436", "95.65")}
                              </td>
                              <td data-native-key="report-15-1437">
                                {ui.text("report-15-1438", "1 record")}
                              </td>
                            </tr>
                          )}
                          {ui.visible("report-15-1439") && (
                            <tr
                              data-native-key="report-15-1439"
                              onClick={(event) => ui.activate("report-15-1439", event)}
                            >
                              <td
                                className={ui.className("report-15-1440", "nowrap")}
                                data-native-key="report-15-1440"
                              >
                                <b data-native-key="report-15-1441">
                                  {ui.text("report-15-1442", "Oct-2026")}
                                </b>
                              </td>
                              <td
                                className={ui.className("report-15-1443", "r mono")}
                                data-native-key="report-15-1443"
                              >
                                {ui.text("report-15-1444", "135.10")}
                              </td>
                              <td data-native-key="report-15-1445">
                                <span
                                  className={ui.className("report-15-1446", "v7bar")}
                                  style={{ width: "100%" }}
                                  data-native-key="report-15-1446"
                                ></span>
                              </td>
                              <td
                                className={ui.className("report-15-1447", "r mono")}
                                data-native-key="report-15-1447"
                              >
                                {ui.text("report-15-1448", "108.20")}
                              </td>
                              <td
                                className={ui.className("report-15-1449", "r mono")}
                                data-native-key="report-15-1449"
                              >
                                {ui.text("report-15-1450", "73.90")}
                              </td>
                              <td
                                className={ui.className("report-15-1451", "r mono")}
                                data-native-key="report-15-1451"
                              >
                                {ui.text("report-15-1452", "96.10")}
                              </td>
                              <td data-native-key="report-15-1453">
                                {ui.text("report-15-1454", "1 record")}
                              </td>
                            </tr>
                          )}
                          {ui.visible("report-15-1455") && (
                            <tr
                              data-native-key="report-15-1455"
                              onClick={(event) => ui.activate("report-15-1455", event)}
                            >
                              <td
                                className={ui.className("report-15-1456", "nowrap")}
                                data-native-key="report-15-1456"
                              >
                                <b data-native-key="report-15-1457">
                                  {ui.text("report-15-1458", "Nov-2026")}
                                </b>
                              </td>
                              <td
                                className={ui.className("report-15-1459", "r mono")}
                                data-native-key="report-15-1459"
                              >
                                {ui.text("report-15-1460", "131.85")}
                              </td>
                              <td data-native-key="report-15-1461">
                                <span
                                  className={ui.className("report-15-1462", "v7bar")}
                                  style={{ width: "63%" }}
                                  data-native-key="report-15-1462"
                                ></span>
                              </td>
                              <td
                                className={ui.className("report-15-1463", "r mono")}
                                data-native-key="report-15-1463"
                              >
                                <s
                                  className={ui.className("report-15-1464", "muted")}
                                  data-native-key="report-15-1464"
                                >
                                  {ui.text("report-15-1465", "109.00")}
                                </s>
                                {ui.text("report-15-1466", " 111.50")}
                              </td>
                              <td
                                className={ui.className("report-15-1467", "r mono")}
                                data-native-key="report-15-1467"
                              >
                                {ui.text("report-15-1468", "74.40")}
                              </td>
                              <td
                                className={ui.className("report-15-1469", "r mono")}
                                data-native-key="report-15-1469"
                              >
                                {ui.text("report-15-1470", "96.40")}
                              </td>
                              <td data-native-key="report-15-1471">
                                {ui.text("report-15-1472", "2 records ")}
                                <span
                                  className={ui.className("report-15-1473", "pill warn")}
                                  data-native-key="report-15-1473"
                                >
                                  {ui.text("report-15-1474", "changed 16-Nov")}
                                </span>
                              </td>
                            </tr>
                          )}
                          {ui.visible("report-15-1475") && (
                            <tr
                              data-native-key="report-15-1475"
                              onClick={(event) => ui.activate("report-15-1475", event)}
                            >
                              <td
                                className={ui.className("report-15-1476", "nowrap")}
                                data-native-key="report-15-1476"
                              >
                                <b data-native-key="report-15-1477">
                                  {ui.text("report-15-1478", "Dec-2026")}
                                </b>
                              </td>
                              <td
                                className={ui.className("report-15-1479", "r mono")}
                                data-native-key="report-15-1479"
                              >
                                {ui.text("report-15-1480", "129.70")}
                              </td>
                              <td data-native-key="report-15-1481">
                                <span
                                  className={ui.className("report-15-1482", "v7bar")}
                                  style={{ width: "38%" }}
                                  data-native-key="report-15-1482"
                                ></span>
                              </td>
                              <td
                                className={ui.className("report-15-1483", "r mono")}
                                data-native-key="report-15-1483"
                              >
                                {ui.text("report-15-1484", "111.50")}
                              </td>
                              <td
                                className={ui.className("report-15-1485", "r mono")}
                                data-native-key="report-15-1485"
                              >
                                {ui.text("report-15-1486", "74.80")}
                              </td>
                              <td
                                className={ui.className("report-15-1487", "r mono")}
                                data-native-key="report-15-1487"
                              >
                                {ui.text("report-15-1488", "96.90")}
                              </td>
                              <td data-native-key="report-15-1489">
                                {ui.text("report-15-1490", "1 record")}
                              </td>
                            </tr>
                          )}
                        </>,
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
              {ui.text("report-15-1491", "\n\n  ")}
              <div
                className={ui.className("report-15-1492", "rc-sec v11box")}
                data-rvd={""}
                style={{ display: "none" }}
                data-native-key="report-15-1492"
                onClick={(event) => ui.activate("report-15-1492", event)}
              >
                <h3
                  className={ui.className("report-15-1493", "v11h")}
                  aria-expanded={"true"}
                  tabIndex={"0"}
                  data-native-key="report-15-1493"
                  onClick={(event) => ui.fold("report-15-1493", event)}
                >
                  {ui.text("report-15-1494", "Field activity")}
                  <button
                    type={"button"}
                    className={ui.className("report-15-1495", "v11chev")}
                    aria-label={"Fold or open this box"}
                    tabIndex={"-1"}
                    data-native-key="report-15-1495"
                    onClick={(event) => ui.activate("report-15-1495", event)}
                  ></button>
                </h3>
                <span data-native-key="report-15-1496">
                  {ui.text("report-15-1497", "Site visits from check-in / check-out")}
                </span>
              </div>
              {ui.text("report-15-1498", "\n  ")}
              <div
                className={ui.className("report-15-1499", "rc-grid")}
                data-rvd={""}
                style={{ display: "none" }}
                data-native-key="report-15-1499"
                onClick={(event) => ui.activate("report-15-1499", event)}
              >
                {ui.text("report-15-1500", "\n    ")}
                <div
                  className={ui.className("report-15-1501", "rc-card v11box")}
                  data-chart={"visits"}
                  style={{}}
                  data-native-key="report-15-1501"
                  onClick={(event) => ui.activate("report-15-1501", event)}
                >
                  {ui.text("report-15-1502", "\n  ")}
                  <div
                    className={ui.className("report-15-1503", "rc-h v11h")}
                    aria-expanded={"true"}
                    tabIndex={"0"}
                    data-native-key="report-15-1503"
                    onClick={(event) => ui.fold("report-15-1503", event)}
                  >
                    <div data-native-key="report-15-1504">
                      <h4
                        data-native-key="report-15-1505"
                        onClick={(event) => ui.fold("report-15-1505", event)}
                      >
                        {ui.text("report-15-1506", "Visits per month")}
                        <span
                          className={ui.className("report-15-1507", "mk")}
                          data-native-key="report-15-1507"
                        >
                          {ui.text("report-15-1508", "6")}
                        </span>
                      </h4>
                      <div className={ui.className("report-15-1509", "sub")} data-native-key="report-15-1509">
                        {ui.text(
                          "report-15-1510",
                          "Site visits and online meetings recorded in Field Activity",
                        )}
                      </div>
                    </div>
                    {ui.text("report-15-1511", "\n    ")}
                    <div
                      className={ui.className("report-15-1512", "rc-tools")}
                      data-native-key="report-15-1512"
                    >
                      <button
                        type={"button"}
                        data-view={"chart"}
                        className={ui.className("report-15-1513", "on")}
                        data-native-key="report-15-1513"
                        onClick={(event) => ui.activate("report-15-1513", event)}
                      >
                        {ui.text("report-15-1514", "Chart")}
                      </button>
                      <button
                        type={"button"}
                        data-view={"table"}
                        data-native-key="report-15-1515"
                        onClick={(event) => ui.activate("report-15-1515", event)}
                      >
                        {ui.text("report-15-1516", "Table")}
                      </button>
                      <button
                        type={"button"}
                        data-csv={""}
                        title={"Download this chart's data as CSV"}
                        data-native-key="report-15-1517"
                        onClick={(event) => ui.activate("report-15-1517", event)}
                      >
                        {ui.text("report-15-1518", "CSV")}
                      </button>
                    </div>
                    <button
                      type={"button"}
                      className={ui.className("report-15-1519", "v11chev")}
                      aria-label={"Fold or open this box"}
                      tabIndex={"-1"}
                      data-native-key="report-15-1519"
                      onClick={(event) => ui.activate("report-15-1519", event)}
                    ></button>
                  </div>
                  {ui.text("report-15-1520", "\n  ")}
                  <div className={ui.className("report-15-1521", "rc-plot")} data-native-key="report-15-1521">
                    <svg
                      viewBox={"0 0 560 224"}
                      width={"100%"}
                      role={"img"}
                      style={{ display: "block", overflow: "visible", fontFamily: "var(--font-body)" }}
                      data-native-key="report-15-1522"
                      onClick={(event) => ui.activate("report-15-1522", event)}
                    >
                      <line
                        x1={"40"}
                        x2={"550"}
                        y1={"198"}
                        y2={"198"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-15-1523"
                      ></line>
                      <text
                        x={"32"}
                        y={"202"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="report-15-1524"
                      >
                        {ui.text("report-15-1525", "0")}
                      </text>
                      <line
                        x1={"40"}
                        x2={"550"}
                        y1={"154"}
                        y2={"154"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-15-1526"
                      ></line>
                      <text
                        x={"32"}
                        y={"158"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="report-15-1527"
                      >
                        {ui.text("report-15-1528", "250")}
                      </text>
                      <line
                        x1={"40"}
                        x2={"550"}
                        y1={"110"}
                        y2={"110"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-15-1529"
                      ></line>
                      <text
                        x={"32"}
                        y={"114"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="report-15-1530"
                      >
                        {ui.text("report-15-1531", "500")}
                      </text>
                      <line
                        x1={"40"}
                        x2={"550"}
                        y1={"66"}
                        y2={"66"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-15-1532"
                      ></line>
                      <text
                        x={"32"}
                        y={"70"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="report-15-1533"
                      >
                        {ui.text("report-15-1534", "750")}
                      </text>
                      <line
                        x1={"40"}
                        x2={"550"}
                        y1={"22"}
                        y2={"22"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-15-1535"
                      ></line>
                      <text
                        x={"32"}
                        y={"26"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="report-15-1536"
                      >
                        {ui.text("report-15-1537", "1,000")}
                      </text>
                      <g
                        className={ui.className("report-15-1538", "mk")}
                        tabIndex={"0"}
                        data-tv={"471"}
                        data-tn={"visits recorded in Field Activity"}
                        data-tt={"Jun 26"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-15-1538"
                        onClick={(event) => ui.activate("report-15-1538", event)}
                      >
                        <rect
                          x={"40"}
                          y={"22"}
                          width={"85"}
                          height={"202"}
                          fill={"transparent"}
                          data-native-key="report-15-1539"
                        ></rect>
                        <path
                          d={"M70.5 198v-78.896a4 4 0 0 1 4 -4h16a4 4 0 0 1 4 4v78.896z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-15-1540"
                        ></path>
                      </g>
                      <text
                        x={"82.5"}
                        y={"216"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-15-1541"
                      >
                        {ui.text("report-15-1542", "Jun 26")}
                      </text>
                      <g
                        className={ui.className("report-15-1543", "mk")}
                        tabIndex={"0"}
                        data-tv={"495"}
                        data-tn={"visits recorded in Field Activity"}
                        data-tt={"Jul 26"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-15-1543"
                        onClick={(event) => ui.activate("report-15-1543", event)}
                      >
                        <rect
                          x={"125"}
                          y={"22"}
                          width={"85"}
                          height={"202"}
                          fill={"transparent"}
                          data-native-key="report-15-1544"
                        ></rect>
                        <path
                          d={"M155.5 198v-83.12a4 4 0 0 1 4 -4h16a4 4 0 0 1 4 4v83.12z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-15-1545"
                        ></path>
                      </g>
                      <text
                        x={"167.5"}
                        y={"104.88"}
                        fontSize={"11"}
                        fill={"#1F2421"}
                        textAnchor={"middle"}
                        fontWeight={"600"}
                        data-native-key="report-15-1546"
                      >
                        {ui.text("report-15-1547", "495")}
                      </text>
                      <text
                        x={"167.5"}
                        y={"216"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-15-1548"
                      >
                        {ui.text("report-15-1549", "Jul 26")}
                      </text>
                      <g
                        className={ui.className("report-15-1550", "mk")}
                        tabIndex={"0"}
                        data-tv={"478"}
                        data-tn={"visits recorded in Field Activity"}
                        data-tt={"Aug 26"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-15-1550"
                        onClick={(event) => ui.activate("report-15-1550", event)}
                      >
                        <rect
                          x={"210"}
                          y={"22"}
                          width={"85"}
                          height={"202"}
                          fill={"transparent"}
                          data-native-key="report-15-1551"
                        ></rect>
                        <path
                          d={"M240.5 198v-80.128a4 4 0 0 1 4 -4h16a4 4 0 0 1 4 4v80.128z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-15-1552"
                        ></path>
                      </g>
                      <text
                        x={"252.5"}
                        y={"216"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-15-1553"
                      >
                        {ui.text("report-15-1554", "Aug 26")}
                      </text>
                      <g
                        className={ui.className("report-15-1555", "mk")}
                        tabIndex={"0"}
                        data-tv={"471"}
                        data-tn={"visits recorded in Field Activity"}
                        data-tt={"Sep 26"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-15-1555"
                        onClick={(event) => ui.activate("report-15-1555", event)}
                      >
                        <rect
                          x={"295"}
                          y={"22"}
                          width={"85"}
                          height={"202"}
                          fill={"transparent"}
                          data-native-key="report-15-1556"
                        ></rect>
                        <path
                          d={"M325.5 198v-78.896a4 4 0 0 1 4 -4h16a4 4 0 0 1 4 4v78.896z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-15-1557"
                        ></path>
                      </g>
                      <text
                        x={"337.5"}
                        y={"216"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-15-1558"
                      >
                        {ui.text("report-15-1559", "Sep 26")}
                      </text>
                      <g
                        className={ui.className("report-15-1560", "mk")}
                        tabIndex={"0"}
                        data-tv={"474"}
                        data-tn={"visits recorded in Field Activity"}
                        data-tt={"Oct 26"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-15-1560"
                        onClick={(event) => ui.activate("report-15-1560", event)}
                      >
                        <rect
                          x={"380"}
                          y={"22"}
                          width={"85"}
                          height={"202"}
                          fill={"transparent"}
                          data-native-key="report-15-1561"
                        ></rect>
                        <path
                          d={
                            "M410.5 198v-79.42399999999999a4 4 0 0 1 4 -4h16a4 4 0 0 1 4 4v79.42399999999999z"
                          }
                          fill={"#1B5E3F"}
                          data-native-key="report-15-1562"
                        ></path>
                      </g>
                      <text
                        x={"422.5"}
                        y={"216"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-15-1563"
                      >
                        {ui.text("report-15-1564", "Oct 26")}
                      </text>
                      <g
                        className={ui.className("report-15-1565", "mk")}
                        tabIndex={"0"}
                        data-tv={"457"}
                        data-tn={"visits recorded in Field Activity"}
                        data-tt={"Nov 26"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-15-1565"
                        onClick={(event) => ui.activate("report-15-1565", event)}
                      >
                        <rect
                          x={"465"}
                          y={"22"}
                          width={"85"}
                          height={"202"}
                          fill={"transparent"}
                          data-native-key="report-15-1566"
                        ></rect>
                        <path
                          d={"M495.5 198v-76.432a4 4 0 0 1 4 -4h16a4 4 0 0 1 4 4v76.432z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-15-1567"
                        ></path>
                      </g>
                      <text
                        x={"507.5"}
                        y={"111.568"}
                        fontSize={"11"}
                        fill={"#1F2421"}
                        textAnchor={"middle"}
                        fontWeight={"600"}
                        data-native-key="report-15-1568"
                      >
                        {ui.text("report-15-1569", "457")}
                      </text>
                      <text
                        x={"507.5"}
                        y={"216"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-15-1570"
                      >
                        {ui.text("report-15-1571", "Nov 26")}
                      </text>
                    </svg>
                  </div>
                  <div
                    className={ui.className("report-15-1572", "rc-table")}
                    hidden={true}
                    data-native-key="report-15-1572"
                  >
                    <table data-native-key="report-15-1573">
                      <thead data-native-key="report-15-1574">
                        <tr
                          data-native-key="report-15-1575"
                          onClick={(event) => ui.activate("report-15-1575", event)}
                        >
                          <th
                            className={ui.className("report-15-1576", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Month"}
                            aria-sort={"none"}
                            data-native-key="report-15-1576"
                            onClick={(event) => ui.activate("report-15-1576", event)}
                          >
                            {ui.text("report-15-1577", "Month")}
                          </th>
                          <th
                            className={ui.className("report-15-1578", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Visits"}
                            aria-sort={"none"}
                            data-native-key="report-15-1578"
                            onClick={(event) => ui.activate("report-15-1578", event)}
                          >
                            {ui.text("report-15-1579", "Visits")}
                          </th>
                        </tr>
                      </thead>
                      <tbody data-native-key="report-15-1580">
                        {ui.rows(
                          "report-15-1580",
                          <>
                            {ui.visible("report-15-1581") && (
                              <tr
                                data-native-key="report-15-1581"
                                onClick={(event) => ui.activate("report-15-1581", event)}
                              >
                                <td data-native-key="report-15-1582">
                                  {ui.text("report-15-1583", "Jun 26")}
                                </td>
                                <td data-native-key="report-15-1584">{ui.text("report-15-1585", "471")}</td>
                              </tr>
                            )}
                            {ui.visible("report-15-1586") && (
                              <tr
                                data-native-key="report-15-1586"
                                onClick={(event) => ui.activate("report-15-1586", event)}
                              >
                                <td data-native-key="report-15-1587">
                                  {ui.text("report-15-1588", "Jul 26")}
                                </td>
                                <td data-native-key="report-15-1589">{ui.text("report-15-1590", "495")}</td>
                              </tr>
                            )}
                            {ui.visible("report-15-1591") && (
                              <tr
                                data-native-key="report-15-1591"
                                onClick={(event) => ui.activate("report-15-1591", event)}
                              >
                                <td data-native-key="report-15-1592">
                                  {ui.text("report-15-1593", "Aug 26")}
                                </td>
                                <td data-native-key="report-15-1594">{ui.text("report-15-1595", "478")}</td>
                              </tr>
                            )}
                            {ui.visible("report-15-1596") && (
                              <tr
                                data-native-key="report-15-1596"
                                onClick={(event) => ui.activate("report-15-1596", event)}
                              >
                                <td data-native-key="report-15-1597">
                                  {ui.text("report-15-1598", "Sep 26")}
                                </td>
                                <td data-native-key="report-15-1599">{ui.text("report-15-1600", "471")}</td>
                              </tr>
                            )}
                            {ui.visible("report-15-1601") && (
                              <tr
                                data-native-key="report-15-1601"
                                onClick={(event) => ui.activate("report-15-1601", event)}
                              >
                                <td data-native-key="report-15-1602">
                                  {ui.text("report-15-1603", "Oct 26")}
                                </td>
                                <td data-native-key="report-15-1604">{ui.text("report-15-1605", "474")}</td>
                              </tr>
                            )}
                            {ui.visible("report-15-1606") && (
                              <tr
                                data-native-key="report-15-1606"
                                onClick={(event) => ui.activate("report-15-1606", event)}
                              >
                                <td data-native-key="report-15-1607">
                                  {ui.text("report-15-1608", "Nov 26")}
                                </td>
                                <td data-native-key="report-15-1609">{ui.text("report-15-1610", "457")}</td>
                              </tr>
                            )}
                          </>,
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
                {ui.text("report-15-1611", "\n    ")}
                <div
                  className={ui.className("report-15-1612", "rc-card v11box")}
                  data-chart={"outcome"}
                  style={{}}
                  data-native-key="report-15-1612"
                  onClick={(event) => ui.activate("report-15-1612", event)}
                >
                  {ui.text("report-15-1613", "\n  ")}
                  <div
                    className={ui.className("report-15-1614", "rc-h v11h")}
                    aria-expanded={"true"}
                    tabIndex={"0"}
                    data-native-key="report-15-1614"
                    onClick={(event) => ui.fold("report-15-1614", event)}
                  >
                    <div data-native-key="report-15-1615">
                      <h4
                        data-native-key="report-15-1616"
                        onClick={(event) => ui.fold("report-15-1616", event)}
                      >
                        {ui.text("report-15-1617", "Visit outcomes")}
                        <span
                          className={ui.className("report-15-1618", "mk")}
                          data-native-key="report-15-1618"
                        >
                          {ui.text("report-15-1619", "6")}
                        </span>
                      </h4>
                      <div className={ui.className("report-15-1620", "sub")} data-native-key="report-15-1620">
                        {ui.text("report-15-1621", "What engineers recorded at check-out")}
                      </div>
                    </div>
                    {ui.text("report-15-1622", "\n    ")}
                    <div
                      className={ui.className("report-15-1623", "rc-tools")}
                      data-native-key="report-15-1623"
                    >
                      <button
                        type={"button"}
                        data-view={"chart"}
                        className={ui.className("report-15-1624", "on")}
                        data-native-key="report-15-1624"
                        onClick={(event) => ui.activate("report-15-1624", event)}
                      >
                        {ui.text("report-15-1625", "Chart")}
                      </button>
                      <button
                        type={"button"}
                        data-view={"table"}
                        data-native-key="report-15-1626"
                        onClick={(event) => ui.activate("report-15-1626", event)}
                      >
                        {ui.text("report-15-1627", "Table")}
                      </button>
                      <button
                        type={"button"}
                        data-csv={""}
                        title={"Download this chart's data as CSV"}
                        data-native-key="report-15-1628"
                        onClick={(event) => ui.activate("report-15-1628", event)}
                      >
                        {ui.text("report-15-1629", "CSV")}
                      </button>
                    </div>
                    <button
                      type={"button"}
                      className={ui.className("report-15-1630", "v11chev")}
                      aria-label={"Fold or open this box"}
                      tabIndex={"-1"}
                      data-native-key="report-15-1630"
                      onClick={(event) => ui.activate("report-15-1630", event)}
                    ></button>
                  </div>
                  {ui.text("report-15-1631", "\n  ")}
                  <div className={ui.className("report-15-1632", "rc-plot")} data-native-key="report-15-1632">
                    <svg
                      viewBox={"0 0 560 336"}
                      width={"100%"}
                      role={"img"}
                      style={{ display: "block", overflow: "visible", fontFamily: "var(--font-body)" }}
                      data-native-key="report-15-1633"
                      onClick={(event) => ui.activate("report-15-1633", event)}
                    >
                      <g
                        className={ui.className("report-15-1634", "mk")}
                        tabIndex={"0"}
                        data-tv={"667"}
                        data-tn={"visits in the range"}
                        data-tt={"Refill / order booked"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-15-1634"
                        onClick={(event) => ui.activate("report-15-1634", event)}
                      >
                        <rect
                          x={"0"}
                          y={"3"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-15-1635"
                        ></rect>
                        <text
                          x={"0"}
                          y={"20"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-15-1636"
                        >
                          {ui.text("report-15-1637", "Refill / order booked")}
                        </text>
                        <path
                          d={"M160 6h206.77200000000002a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-206.77200000000002z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-15-1638"
                        ></path>
                        <text
                          x={"378.77200000000005"}
                          y={"20"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-15-1639"
                        >
                          {ui.text("report-15-1640", "667")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-15-1641", "mk")}
                        tabIndex={"0"}
                        data-tv={"569"}
                        data-tn={"visits in the range"}
                        data-tt={"Follow-up fixed"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-15-1641"
                        onClick={(event) => ui.activate("report-15-1641", event)}
                      >
                        <rect
                          x={"0"}
                          y={"33"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-15-1642"
                        ></rect>
                        <text
                          x={"0"}
                          y={"50"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-15-1643"
                        >
                          {ui.text("report-15-1644", "Follow-up fixed")}
                        </text>
                        <path
                          d={
                            "M160 36h175.80399999999997a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-175.80399999999997z"
                          }
                          fill={"#1B5E3F"}
                          data-native-key="report-15-1645"
                        ></path>
                        <text
                          x={"347.804"}
                          y={"50"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-15-1646"
                        >
                          {ui.text("report-15-1647", "569")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-15-1648", "mk")}
                        tabIndex={"0"}
                        data-tv={"430"}
                        data-tn={"visits in the range"}
                        data-tt={"Service check done"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-15-1648"
                        onClick={(event) => ui.activate("report-15-1648", event)}
                      >
                        <rect
                          x={"0"}
                          y={"63"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-15-1649"
                        ></rect>
                        <text
                          x={"0"}
                          y={"80"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-15-1650"
                        >
                          {ui.text("report-15-1651", "Service check done")}
                        </text>
                        <path
                          d={"M160 66h131.88a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-131.88z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-15-1652"
                        ></path>
                        <text
                          x={"303.88"}
                          y={"80"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-15-1653"
                        >
                          {ui.text("report-15-1654", "430")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-15-1655", "mk")}
                        tabIndex={"0"}
                        data-tv={"249"}
                        data-tn={"visits in the range"}
                        data-tt={"Interested"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-15-1655"
                        onClick={(event) => ui.activate("report-15-1655", event)}
                      >
                        <rect
                          x={"0"}
                          y={"93"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-15-1656"
                        ></rect>
                        <text
                          x={"0"}
                          y={"110"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-15-1657"
                        >
                          {ui.text("report-15-1658", "Interested")}
                        </text>
                        <path
                          d={"M160 96h74.684a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-74.684z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-15-1659"
                        ></path>
                        <text
                          x={"246.684"}
                          y={"110"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-15-1660"
                        >
                          {ui.text("report-15-1661", "249")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-15-1662", "mk")}
                        tabIndex={"0"}
                        data-tv={"243"}
                        data-tn={"visits in the range"}
                        data-tt={"Decision maker away"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-15-1662"
                        onClick={(event) => ui.activate("report-15-1662", event)}
                      >
                        <rect
                          x={"0"}
                          y={"123"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-15-1663"
                        ></rect>
                        <text
                          x={"0"}
                          y={"140"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-15-1664"
                        >
                          {ui.text("report-15-1665", "Decision maker away")}
                        </text>
                        <path
                          d={"M160 126h72.788a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-72.788z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-15-1666"
                        ></path>
                        <text
                          x={"244.788"}
                          y={"140"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-15-1667"
                        >
                          {ui.text("report-15-1668", "243")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-15-1669", "mk")}
                        tabIndex={"0"}
                        data-tv={"190"}
                        data-tn={"visits in the range"}
                        data-tt={"Complaint noted"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-15-1669"
                        onClick={(event) => ui.activate("report-15-1669", event)}
                      >
                        <rect
                          x={"0"}
                          y={"153"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-15-1670"
                        ></rect>
                        <text
                          x={"0"}
                          y={"170"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-15-1671"
                        >
                          {ui.text("report-15-1672", "Complaint noted")}
                        </text>
                        <path
                          d={"M160 156h56.04a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-56.04z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-15-1673"
                        ></path>
                        <text
                          x={"228.04"}
                          y={"170"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-15-1674"
                        >
                          {ui.text("report-15-1675", "190")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-15-1676", "mk")}
                        tabIndex={"0"}
                        data-tv={"159"}
                        data-tn={"visits in the range"}
                        data-tt={"Not interested"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-15-1676"
                        onClick={(event) => ui.activate("report-15-1676", event)}
                      >
                        <rect
                          x={"0"}
                          y={"183"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-15-1677"
                        ></rect>
                        <text
                          x={"0"}
                          y={"200"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-15-1678"
                        >
                          {ui.text("report-15-1679", "Not interested")}
                        </text>
                        <path
                          d={"M160 186h46.244a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-46.244z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-15-1680"
                        ></path>
                        <text
                          x={"218.244"}
                          y={"200"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-15-1681"
                        >
                          {ui.text("report-15-1682", "159")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-15-1683", "mk")}
                        tabIndex={"0"}
                        data-tv={"131"}
                        data-tn={"visits in the range"}
                        data-tt={"Asked for proposal"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-15-1683"
                        onClick={(event) => ui.activate("report-15-1683", event)}
                      >
                        <rect
                          x={"0"}
                          y={"213"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-15-1684"
                        ></rect>
                        <text
                          x={"0"}
                          y={"230"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-15-1685"
                        >
                          {ui.text("report-15-1686", "Asked for proposal")}
                        </text>
                        <path
                          d={"M160 216h37.396a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-37.396z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-15-1687"
                        ></path>
                        <text
                          x={"209.39600000000002"}
                          y={"230"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-15-1688"
                        >
                          {ui.text("report-15-1689", "131")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-15-1690", "mk")}
                        tabIndex={"0"}
                        data-tv={"95"}
                        data-tn={"visits in the range"}
                        data-tt={"Quote shared"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-15-1690"
                        onClick={(event) => ui.activate("report-15-1690", event)}
                      >
                        <rect
                          x={"0"}
                          y={"243"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-15-1691"
                        ></rect>
                        <text
                          x={"0"}
                          y={"260"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-15-1692"
                        >
                          {ui.text("report-15-1693", "Quote shared")}
                        </text>
                        <path
                          d={"M160 246h26.02a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-26.02z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-15-1694"
                        ></path>
                        <text
                          x={"198.02"}
                          y={"260"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-15-1695"
                        >
                          {ui.text("report-15-1696", "95")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-15-1697", "mk")}
                        tabIndex={"0"}
                        data-tv={"90"}
                        data-tn={"visits in the range"}
                        data-tt={"Trial agreed"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-15-1697"
                        onClick={(event) => ui.activate("report-15-1697", event)}
                      >
                        <rect
                          x={"0"}
                          y={"273"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-15-1698"
                        ></rect>
                        <text
                          x={"0"}
                          y={"290"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-15-1699"
                        >
                          {ui.text("report-15-1700", "Trial agreed")}
                        </text>
                        <path
                          d={
                            "M160 276h24.439999999999998a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-24.439999999999998z"
                          }
                          fill={"#1B5E3F"}
                          data-native-key="report-15-1701"
                        ></path>
                        <text
                          x={"196.44"}
                          y={"290"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-15-1702"
                        >
                          {ui.text("report-15-1703", "90")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-15-1704", "mk")}
                        tabIndex={"0"}
                        data-tv={"23"}
                        data-tn={"visits in the range"}
                        data-tt={"Price negotiated"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-15-1704"
                        onClick={(event) => ui.activate("report-15-1704", event)}
                      >
                        <rect
                          x={"0"}
                          y={"303"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-15-1705"
                        ></rect>
                        <text
                          x={"0"}
                          y={"320"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-15-1706"
                        >
                          {ui.text("report-15-1707", "Price negotiated")}
                        </text>
                        <path
                          d={
                            "M160 306h3.634a3.634 3.634 0 0 1 3.634 3.634v10.732a3.634 3.634 0 0 1 -3.634 3.634h-3.634z"
                          }
                          fill={"#1B5E3F"}
                          data-native-key="report-15-1708"
                        ></path>
                        <text
                          x={"175.268"}
                          y={"320"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-15-1709"
                        >
                          {ui.text("report-15-1710", "23")}
                        </text>
                      </g>
                    </svg>
                  </div>
                  <div
                    className={ui.className("report-15-1711", "rc-table")}
                    hidden={true}
                    data-native-key="report-15-1711"
                  >
                    <table data-native-key="report-15-1712">
                      <thead data-native-key="report-15-1713">
                        <tr
                          data-native-key="report-15-1714"
                          onClick={(event) => ui.activate("report-15-1714", event)}
                        >
                          <th
                            className={ui.className("report-15-1715", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Visit outcome"}
                            aria-sort={"none"}
                            data-native-key="report-15-1715"
                            onClick={(event) => ui.activate("report-15-1715", event)}
                          >
                            {ui.text("report-15-1716", "Visit outcome")}
                          </th>
                          <th
                            className={ui.className("report-15-1717", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Visits"}
                            aria-sort={"none"}
                            data-native-key="report-15-1717"
                            onClick={(event) => ui.activate("report-15-1717", event)}
                          >
                            {ui.text("report-15-1718", "Visits")}
                          </th>
                        </tr>
                      </thead>
                      <tbody data-native-key="report-15-1719">
                        {ui.rows(
                          "report-15-1719",
                          <>
                            {ui.visible("report-15-1720") && (
                              <tr
                                data-native-key="report-15-1720"
                                onClick={(event) => ui.activate("report-15-1720", event)}
                              >
                                <td data-native-key="report-15-1721">
                                  {ui.text("report-15-1722", "Refill / order booked")}
                                </td>
                                <td data-native-key="report-15-1723">{ui.text("report-15-1724", "667")}</td>
                              </tr>
                            )}
                            {ui.visible("report-15-1725") && (
                              <tr
                                data-native-key="report-15-1725"
                                onClick={(event) => ui.activate("report-15-1725", event)}
                              >
                                <td data-native-key="report-15-1726">
                                  {ui.text("report-15-1727", "Follow-up fixed")}
                                </td>
                                <td data-native-key="report-15-1728">{ui.text("report-15-1729", "569")}</td>
                              </tr>
                            )}
                            {ui.visible("report-15-1730") && (
                              <tr
                                data-native-key="report-15-1730"
                                onClick={(event) => ui.activate("report-15-1730", event)}
                              >
                                <td data-native-key="report-15-1731">
                                  {ui.text("report-15-1732", "Service check done")}
                                </td>
                                <td data-native-key="report-15-1733">{ui.text("report-15-1734", "430")}</td>
                              </tr>
                            )}
                            {ui.visible("report-15-1735") && (
                              <tr
                                data-native-key="report-15-1735"
                                onClick={(event) => ui.activate("report-15-1735", event)}
                              >
                                <td data-native-key="report-15-1736">
                                  {ui.text("report-15-1737", "Interested")}
                                </td>
                                <td data-native-key="report-15-1738">{ui.text("report-15-1739", "249")}</td>
                              </tr>
                            )}
                            {ui.visible("report-15-1740") && (
                              <tr
                                data-native-key="report-15-1740"
                                onClick={(event) => ui.activate("report-15-1740", event)}
                              >
                                <td data-native-key="report-15-1741">
                                  {ui.text("report-15-1742", "Decision maker away")}
                                </td>
                                <td data-native-key="report-15-1743">{ui.text("report-15-1744", "243")}</td>
                              </tr>
                            )}
                            {ui.visible("report-15-1745") && (
                              <tr
                                data-native-key="report-15-1745"
                                onClick={(event) => ui.activate("report-15-1745", event)}
                              >
                                <td data-native-key="report-15-1746">
                                  {ui.text("report-15-1747", "Complaint noted")}
                                </td>
                                <td data-native-key="report-15-1748">{ui.text("report-15-1749", "190")}</td>
                              </tr>
                            )}
                            {ui.visible("report-15-1750") && (
                              <tr
                                data-native-key="report-15-1750"
                                onClick={(event) => ui.activate("report-15-1750", event)}
                              >
                                <td data-native-key="report-15-1751">
                                  {ui.text("report-15-1752", "Not interested")}
                                </td>
                                <td data-native-key="report-15-1753">{ui.text("report-15-1754", "159")}</td>
                              </tr>
                            )}
                            {ui.visible("report-15-1755") && (
                              <tr
                                data-native-key="report-15-1755"
                                onClick={(event) => ui.activate("report-15-1755", event)}
                              >
                                <td data-native-key="report-15-1756">
                                  {ui.text("report-15-1757", "Asked for proposal")}
                                </td>
                                <td data-native-key="report-15-1758">{ui.text("report-15-1759", "131")}</td>
                              </tr>
                            )}
                            {ui.visible("report-15-1760") && (
                              <tr
                                data-native-key="report-15-1760"
                                onClick={(event) => ui.activate("report-15-1760", event)}
                              >
                                <td data-native-key="report-15-1761">
                                  {ui.text("report-15-1762", "Quote shared")}
                                </td>
                                <td data-native-key="report-15-1763">{ui.text("report-15-1764", "95")}</td>
                              </tr>
                            )}
                            {ui.visible("report-15-1765") && (
                              <tr
                                data-native-key="report-15-1765"
                                onClick={(event) => ui.activate("report-15-1765", event)}
                              >
                                <td data-native-key="report-15-1766">
                                  {ui.text("report-15-1767", "Trial agreed")}
                                </td>
                                <td data-native-key="report-15-1768">{ui.text("report-15-1769", "90")}</td>
                              </tr>
                            )}
                            {ui.visible("report-15-1770") && (
                              <tr
                                data-native-key="report-15-1770"
                                onClick={(event) => ui.activate("report-15-1770", event)}
                              >
                                <td data-native-key="report-15-1771">
                                  {ui.text("report-15-1772", "Price negotiated")}
                                </td>
                                <td data-native-key="report-15-1773">{ui.text("report-15-1774", "23")}</td>
                              </tr>
                            )}
                          </>,
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
                {ui.text("report-15-1775", "\n    ")}
                <div
                  className={ui.className("report-15-1776", "rc-card v11box")}
                  data-chart={"engineer"}
                  style={{}}
                  data-native-key="report-15-1776"
                  onClick={(event) => ui.activate("report-15-1776", event)}
                >
                  {ui.text("report-15-1777", "\n  ")}
                  <div
                    className={ui.className("report-15-1778", "rc-h v11h")}
                    aria-expanded={"true"}
                    tabIndex={"0"}
                    data-native-key="report-15-1778"
                    onClick={(event) => ui.fold("report-15-1778", event)}
                  >
                    <div data-native-key="report-15-1779">
                      <h4
                        data-native-key="report-15-1780"
                        onClick={(event) => ui.fold("report-15-1780", event)}
                      >
                        {ui.text("report-15-1781", "Visits by engineer")}
                        <span
                          className={ui.className("report-15-1782", "mk")}
                          data-native-key="report-15-1782"
                        >
                          {ui.text("report-15-1783", "6")}
                        </span>
                      </h4>
                      <div className={ui.className("report-15-1784", "sub")} data-native-key="report-15-1784">
                        {ui.text(
                          "report-15-1785",
                          "With the share of check-ins made inside the 200 m site radius",
                        )}
                      </div>
                    </div>
                    {ui.text("report-15-1786", "\n    ")}
                    <div
                      className={ui.className("report-15-1787", "rc-tools")}
                      data-native-key="report-15-1787"
                    >
                      <button
                        type={"button"}
                        data-view={"chart"}
                        className={ui.className("report-15-1788", "on")}
                        data-native-key="report-15-1788"
                        onClick={(event) => ui.activate("report-15-1788", event)}
                      >
                        {ui.text("report-15-1789", "Chart")}
                      </button>
                      <button
                        type={"button"}
                        data-view={"table"}
                        data-native-key="report-15-1790"
                        onClick={(event) => ui.activate("report-15-1790", event)}
                      >
                        {ui.text("report-15-1791", "Table")}
                      </button>
                      <button
                        type={"button"}
                        data-csv={""}
                        title={"Download this chart's data as CSV"}
                        data-native-key="report-15-1792"
                        onClick={(event) => ui.activate("report-15-1792", event)}
                      >
                        {ui.text("report-15-1793", "CSV")}
                      </button>
                    </div>
                    <button
                      type={"button"}
                      className={ui.className("report-15-1794", "v11chev")}
                      aria-label={"Fold or open this box"}
                      tabIndex={"-1"}
                      data-native-key="report-15-1794"
                      onClick={(event) => ui.activate("report-15-1794", event)}
                    ></button>
                  </div>
                  {ui.text("report-15-1795", "\n  ")}
                  <div className={ui.className("report-15-1796", "rc-plot")} data-native-key="report-15-1796">
                    <svg
                      viewBox={"0 0 560 186"}
                      width={"100%"}
                      role={"img"}
                      style={{ display: "block", overflow: "visible", fontFamily: "var(--font-body)" }}
                      data-native-key="report-15-1797"
                      onClick={(event) => ui.activate("report-15-1797", event)}
                    >
                      <g
                        className={ui.className("report-15-1798", "mk")}
                        tabIndex={"0"}
                        data-tv={"528"}
                        data-tn={"87 % of site check-ins inside the 200 m radius (432 of 495)"}
                        data-tt={"Akshay"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-15-1798"
                        onClick={(event) => ui.activate("report-15-1798", event)}
                      >
                        <rect
                          x={"0"}
                          y={"3"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-15-1799"
                        ></rect>
                        <text
                          x={"0"}
                          y={"20"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-15-1800"
                        >
                          {ui.text("report-15-1801", "Akshay")}
                        </text>
                        <path
                          d={"M130 6h101.60000000000001a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-101.60000000000001z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-15-1802"
                        ></path>
                        <text
                          x={"243.60000000000002"}
                          y={"20"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-15-1803"
                        >
                          {ui.text("report-15-1804", "528 visits")}
                        </text>
                        <text
                          x={"319.6"}
                          y={"20"}
                          fontSize={"10.5"}
                          fill={"#8A847C"}
                          textAnchor={"start"}
                          data-native-key="report-15-1805"
                        >
                          {ui.text("report-15-1806", "· 87 % of check-ins inside radius")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-15-1807", "mk")}
                        tabIndex={"0"}
                        data-tv={"519"}
                        data-tn={"90 % of site check-ins inside the 200 m radius (433 of 479)"}
                        data-tt={"Sneha Verma"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-15-1807"
                        onClick={(event) => ui.activate("report-15-1807", event)}
                      >
                        <rect
                          x={"0"}
                          y={"33"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-15-1808"
                        ></rect>
                        <text
                          x={"0"}
                          y={"50"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-15-1809"
                        >
                          {ui.text("report-15-1810", "Sneha Verma")}
                        </text>
                        <path
                          d={"M130 36h99.8a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-99.8z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-15-1811"
                        ></path>
                        <text
                          x={"241.8"}
                          y={"50"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-15-1812"
                        >
                          {ui.text("report-15-1813", "519 visits")}
                        </text>
                        <text
                          x={"317.8"}
                          y={"50"}
                          fontSize={"10.5"}
                          fill={"#8A847C"}
                          textAnchor={"start"}
                          data-native-key="report-15-1814"
                        >
                          {ui.text("report-15-1815", "· 90 % of check-ins inside radius")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-15-1816", "mk")}
                        tabIndex={"0"}
                        data-tv={"511"}
                        data-tn={"87 % of site check-ins inside the 200 m radius (401 of 462)"}
                        data-tt={"Ravi Kumar"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-15-1816"
                        onClick={(event) => ui.activate("report-15-1816", event)}
                      >
                        <rect
                          x={"0"}
                          y={"63"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-15-1817"
                        ></rect>
                        <text
                          x={"0"}
                          y={"80"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-15-1818"
                        >
                          {ui.text("report-15-1819", "Ravi Kumar")}
                        </text>
                        <path
                          d={"M130 66h98.2a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-98.2z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-15-1820"
                        ></path>
                        <text
                          x={"240.2"}
                          y={"80"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-15-1821"
                        >
                          {ui.text("report-15-1822", "511 visits")}
                        </text>
                        <text
                          x={"316.2"}
                          y={"80"}
                          fontSize={"10.5"}
                          fill={"#8A847C"}
                          textAnchor={"start"}
                          data-native-key="report-15-1823"
                        >
                          {ui.text("report-15-1824", "· 87 % of check-ins inside radius")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-15-1825", "mk")}
                        tabIndex={"0"}
                        data-tv={"507"}
                        data-tn={"85 % of site check-ins inside the 200 m radius (401 of 474)"}
                        data-tt={"Priya"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-15-1825"
                        onClick={(event) => ui.activate("report-15-1825", event)}
                      >
                        <rect
                          x={"0"}
                          y={"93"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-15-1826"
                        ></rect>
                        <text
                          x={"0"}
                          y={"110"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-15-1827"
                        >
                          {ui.text("report-15-1828", "Priya")}
                        </text>
                        <path
                          d={"M130 96h97.4a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-97.4z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-15-1829"
                        ></path>
                        <text
                          x={"239.4"}
                          y={"110"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-15-1830"
                        >
                          {ui.text("report-15-1831", "507 visits")}
                        </text>
                        <text
                          x={"315.4"}
                          y={"110"}
                          fontSize={"10.5"}
                          fill={"#8A847C"}
                          textAnchor={"start"}
                          data-native-key="report-15-1832"
                        >
                          {ui.text("report-15-1833", "· 85 % of check-ins inside radius")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-15-1834", "mk")}
                        tabIndex={"0"}
                        data-tv={"487"}
                        data-tn={"87 % of site check-ins inside the 200 m radius (398 of 456)"}
                        data-tt={"Amit Patil"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-15-1834"
                        onClick={(event) => ui.activate("report-15-1834", event)}
                      >
                        <rect
                          x={"0"}
                          y={"123"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-15-1835"
                        ></rect>
                        <text
                          x={"0"}
                          y={"140"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-15-1836"
                        >
                          {ui.text("report-15-1837", "Amit Patil")}
                        </text>
                        <path
                          d={"M130 126h93.39999999999999a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-93.39999999999999z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-15-1838"
                        ></path>
                        <text
                          x={"235.39999999999998"}
                          y={"140"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-15-1839"
                        >
                          {ui.text("report-15-1840", "487 visits")}
                        </text>
                        <text
                          x={"311.4"}
                          y={"140"}
                          fontSize={"10.5"}
                          fill={"#8A847C"}
                          textAnchor={"start"}
                          data-native-key="report-15-1841"
                        >
                          {ui.text("report-15-1842", "· 87 % of check-ins inside radius")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-15-1843", "mk")}
                        tabIndex={"0"}
                        data-tv={"294"}
                        data-tn={"86 % of site check-ins inside the 200 m radius (227 of 264)"}
                        data-tt={"Anil"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-15-1843"
                        onClick={(event) => ui.activate("report-15-1843", event)}
                      >
                        <rect
                          x={"0"}
                          y={"153"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-15-1844"
                        ></rect>
                        <text
                          x={"0"}
                          y={"170"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-15-1845"
                        >
                          {ui.text("report-15-1846", "Anil")}
                        </text>
                        <path
                          d={"M130 156h54.8a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-54.8z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-15-1847"
                        ></path>
                        <text
                          x={"196.8"}
                          y={"170"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-15-1848"
                        >
                          {ui.text("report-15-1849", "294 visits")}
                        </text>
                        <text
                          x={"272.8"}
                          y={"170"}
                          fontSize={"10.5"}
                          fill={"#8A847C"}
                          textAnchor={"start"}
                          data-native-key="report-15-1850"
                        >
                          {ui.text("report-15-1851", "· 86 % of check-ins inside radius")}
                        </text>
                      </g>
                    </svg>
                  </div>
                  <div
                    className={ui.className("report-15-1852", "rc-table")}
                    hidden={true}
                    data-native-key="report-15-1852"
                  >
                    <table data-native-key="report-15-1853">
                      <thead data-native-key="report-15-1854">
                        <tr
                          data-native-key="report-15-1855"
                          onClick={(event) => ui.activate("report-15-1855", event)}
                        >
                          <th
                            className={ui.className("report-15-1856", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Engineer"}
                            aria-sort={"none"}
                            data-native-key="report-15-1856"
                            onClick={(event) => ui.activate("report-15-1856", event)}
                          >
                            {ui.text("report-15-1857", "Engineer")}
                          </th>
                          <th
                            className={ui.className("report-15-1858", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Visits"}
                            aria-sort={"none"}
                            data-native-key="report-15-1858"
                            onClick={(event) => ui.activate("report-15-1858", event)}
                          >
                            {ui.text("report-15-1859", "Visits")}
                          </th>
                          <th
                            className={ui.className("report-15-1860", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Site check-ins inside 200 m"}
                            aria-sort={"none"}
                            data-native-key="report-15-1860"
                            onClick={(event) => ui.activate("report-15-1860", event)}
                          >
                            {ui.text("report-15-1861", "Site check-ins inside 200 m")}
                          </th>
                        </tr>
                      </thead>
                      <tbody data-native-key="report-15-1862">
                        {ui.rows(
                          "report-15-1862",
                          <>
                            {ui.visible("report-15-1863") && (
                              <tr
                                data-native-key="report-15-1863"
                                onClick={(event) => ui.activate("report-15-1863", event)}
                              >
                                <td data-native-key="report-15-1864">
                                  {ui.text("report-15-1865", "Akshay")}
                                </td>
                                <td data-native-key="report-15-1866">{ui.text("report-15-1867", "528")}</td>
                                <td data-native-key="report-15-1868">
                                  {ui.text("report-15-1869", "87 % of check-ins inside radius")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-15-1870") && (
                              <tr
                                data-native-key="report-15-1870"
                                onClick={(event) => ui.activate("report-15-1870", event)}
                              >
                                <td data-native-key="report-15-1871">
                                  {ui.text("report-15-1872", "Sneha Verma")}
                                </td>
                                <td data-native-key="report-15-1873">{ui.text("report-15-1874", "519")}</td>
                                <td data-native-key="report-15-1875">
                                  {ui.text("report-15-1876", "90 % of check-ins inside radius")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-15-1877") && (
                              <tr
                                data-native-key="report-15-1877"
                                onClick={(event) => ui.activate("report-15-1877", event)}
                              >
                                <td data-native-key="report-15-1878">
                                  {ui.text("report-15-1879", "Ravi Kumar")}
                                </td>
                                <td data-native-key="report-15-1880">{ui.text("report-15-1881", "511")}</td>
                                <td data-native-key="report-15-1882">
                                  {ui.text("report-15-1883", "87 % of check-ins inside radius")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-15-1884") && (
                              <tr
                                data-native-key="report-15-1884"
                                onClick={(event) => ui.activate("report-15-1884", event)}
                              >
                                <td data-native-key="report-15-1885">{ui.text("report-15-1886", "Priya")}</td>
                                <td data-native-key="report-15-1887">{ui.text("report-15-1888", "507")}</td>
                                <td data-native-key="report-15-1889">
                                  {ui.text("report-15-1890", "85 % of check-ins inside radius")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-15-1891") && (
                              <tr
                                data-native-key="report-15-1891"
                                onClick={(event) => ui.activate("report-15-1891", event)}
                              >
                                <td data-native-key="report-15-1892">
                                  {ui.text("report-15-1893", "Amit Patil")}
                                </td>
                                <td data-native-key="report-15-1894">{ui.text("report-15-1895", "487")}</td>
                                <td data-native-key="report-15-1896">
                                  {ui.text("report-15-1897", "87 % of check-ins inside radius")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-15-1898") && (
                              <tr
                                data-native-key="report-15-1898"
                                onClick={(event) => ui.activate("report-15-1898", event)}
                              >
                                <td data-native-key="report-15-1899">{ui.text("report-15-1900", "Anil")}</td>
                                <td data-native-key="report-15-1901">{ui.text("report-15-1902", "294")}</td>
                                <td data-native-key="report-15-1903">
                                  {ui.text("report-15-1904", "86 % of check-ins inside radius")}
                                </td>
                              </tr>
                            )}
                          </>,
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
                {ui.text("report-15-1905", "\n    ")}
                <div
                  className={ui.className("report-15-1906", "rc-card v11box")}
                  data-chart={"heat"}
                  style={{}}
                  data-native-key="report-15-1906"
                  onClick={(event) => ui.activate("report-15-1906", event)}
                >
                  {ui.text("report-15-1907", "\n  ")}
                  <div
                    className={ui.className("report-15-1908", "rc-h v11h")}
                    aria-expanded={"true"}
                    tabIndex={"0"}
                    data-native-key="report-15-1908"
                    onClick={(event) => ui.fold("report-15-1908", event)}
                  >
                    <div data-native-key="report-15-1909">
                      <h4
                        data-native-key="report-15-1910"
                        onClick={(event) => ui.fold("report-15-1910", event)}
                      >
                        {ui.text("report-15-1911", "When visits happen")}
                        <span
                          className={ui.className("report-15-1912", "mk")}
                          data-native-key="report-15-1912"
                        >
                          {ui.text("report-15-1913", "6")}
                        </span>
                      </h4>
                      <div className={ui.className("report-15-1914", "sub")} data-native-key="report-15-1914">
                        {ui.text("report-15-1915", "Visits by weekday and time of day")}
                      </div>
                    </div>
                    {ui.text("report-15-1916", "\n    ")}
                    <div
                      className={ui.className("report-15-1917", "rc-tools")}
                      data-native-key="report-15-1917"
                    >
                      <button
                        type={"button"}
                        data-view={"chart"}
                        className={ui.className("report-15-1918", "on")}
                        data-native-key="report-15-1918"
                        onClick={(event) => ui.activate("report-15-1918", event)}
                      >
                        {ui.text("report-15-1919", "Chart")}
                      </button>
                      <button
                        type={"button"}
                        data-view={"table"}
                        data-native-key="report-15-1920"
                        onClick={(event) => ui.activate("report-15-1920", event)}
                      >
                        {ui.text("report-15-1921", "Table")}
                      </button>
                      <button
                        type={"button"}
                        data-csv={""}
                        title={"Download this chart's data as CSV"}
                        data-native-key="report-15-1922"
                        onClick={(event) => ui.activate("report-15-1922", event)}
                      >
                        {ui.text("report-15-1923", "CSV")}
                      </button>
                    </div>
                    <button
                      type={"button"}
                      className={ui.className("report-15-1924", "v11chev")}
                      aria-label={"Fold or open this box"}
                      tabIndex={"-1"}
                      data-native-key="report-15-1924"
                      onClick={(event) => ui.activate("report-15-1924", event)}
                    ></button>
                  </div>
                  {ui.text("report-15-1925", "\n  ")}
                  <div className={ui.className("report-15-1926", "rc-plot")} data-native-key="report-15-1926">
                    <svg
                      viewBox={"0 0 560 220"}
                      width={"100%"}
                      role={"img"}
                      style={{ display: "block", overflow: "visible", fontFamily: "var(--font-body)" }}
                      data-native-key="report-15-1927"
                      onClick={(event) => ui.activate("report-15-1927", event)}
                    >
                      <text
                        x={"95.6"}
                        y={"12"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-15-1928"
                      >
                        {ui.text("report-15-1929", "8–10")}
                      </text>
                      <text
                        x={"198.79999999999998"}
                        y={"12"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-15-1930"
                      >
                        {ui.text("report-15-1931", "10–12")}
                      </text>
                      <text
                        x={"302"}
                        y={"12"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-15-1932"
                      >
                        {ui.text("report-15-1933", "12–2")}
                      </text>
                      <text
                        x={"405.20000000000005"}
                        y={"12"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-15-1934"
                      >
                        {ui.text("report-15-1935", "2–4")}
                      </text>
                      <text
                        x={"508.40000000000003"}
                        y={"12"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-15-1936"
                      >
                        {ui.text("report-15-1937", "4–6")}
                      </text>
                      <text
                        x={"0"}
                        y={"42"}
                        fontSize={"11.5"}
                        fill={"#1F2421"}
                        textAnchor={"start"}
                        data-native-key="report-15-1938"
                      >
                        {ui.text("report-15-1939", "Mon")}
                      </text>
                      <g
                        className={ui.className("report-15-1940", "mk")}
                        tabIndex={"0"}
                        data-tv={"30 visits"}
                        data-tn={"8–10 h"}
                        data-tt={"Mon"}
                        data-tc={"#c3dccf"}
                        data-native-key="report-15-1940"
                        onClick={(event) => ui.activate("report-15-1940", event)}
                      >
                        <rect
                          x={"45"}
                          y={"23"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#c3dccf"}
                          data-native-key="report-15-1941"
                        ></rect>
                        <text
                          x={"95.6"}
                          y={"42"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-15-1942"
                        >
                          {ui.text("report-15-1943", "30")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-15-1944", "mk")}
                        tabIndex={"0"}
                        data-tv={"237 visits"}
                        data-tn={"10–12 h"}
                        data-tt={"Mon"}
                        data-tc={"#0f3d27"}
                        data-native-key="report-15-1944"
                        onClick={(event) => ui.activate("report-15-1944", event)}
                      >
                        <rect
                          x={"148.2"}
                          y={"23"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#0f3d27"}
                          data-native-key="report-15-1945"
                        ></rect>
                        <text
                          x={"198.79999999999998"}
                          y={"42"}
                          fontSize={"11"}
                          fill={"#fff"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-15-1946"
                        >
                          {ui.text("report-15-1947", "237")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-15-1948", "mk")}
                        tabIndex={"0"}
                        data-tv={"150 visits"}
                        data-tn={"12–2 h"}
                        data-tt={"Mon"}
                        data-tc={"#3f8663"}
                        data-native-key="report-15-1948"
                        onClick={(event) => ui.activate("report-15-1948", event)}
                      >
                        <rect
                          x={"251.4"}
                          y={"23"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#3f8663"}
                          data-native-key="report-15-1949"
                        ></rect>
                        <text
                          x={"302"}
                          y={"42"}
                          fontSize={"11"}
                          fill={"#fff"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-15-1950"
                        >
                          {ui.text("report-15-1951", "150")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-15-1952", "mk")}
                        tabIndex={"0"}
                        data-tv={"69 visits"}
                        data-tn={"2–4 h"}
                        data-tt={"Mon"}
                        data-tc={"#98c2ab"}
                        data-native-key="report-15-1952"
                        onClick={(event) => ui.activate("report-15-1952", event)}
                      >
                        <rect
                          x={"354.6"}
                          y={"23"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#98c2ab"}
                          data-native-key="report-15-1953"
                        ></rect>
                        <text
                          x={"405.20000000000005"}
                          y={"42"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-15-1954"
                        >
                          {ui.text("report-15-1955", "69")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-15-1956", "mk")}
                        tabIndex={"0"}
                        data-tv={"0 visits"}
                        data-tn={"4–6 h"}
                        data-tt={"Mon"}
                        data-tc={"#e6efea"}
                        data-native-key="report-15-1956"
                        onClick={(event) => ui.activate("report-15-1956", event)}
                      >
                        <rect
                          x={"457.8"}
                          y={"23"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#e6efea"}
                          data-native-key="report-15-1957"
                        ></rect>
                        <text
                          x={"508.40000000000003"}
                          y={"42"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-15-1958"
                        >
                          {ui.text("report-15-1959", "0")}
                        </text>
                      </g>
                      <text
                        x={"0"}
                        y={"74"}
                        fontSize={"11.5"}
                        fill={"#1F2421"}
                        textAnchor={"start"}
                        data-native-key="report-15-1960"
                      >
                        {ui.text("report-15-1961", "Tue")}
                      </text>
                      <g
                        className={ui.className("report-15-1962", "mk")}
                        tabIndex={"0"}
                        data-tv={"25 visits"}
                        data-tn={"8–10 h"}
                        data-tt={"Tue"}
                        data-tc={"#c3dccf"}
                        data-native-key="report-15-1962"
                        onClick={(event) => ui.activate("report-15-1962", event)}
                      >
                        <rect
                          x={"45"}
                          y={"55"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#c3dccf"}
                          data-native-key="report-15-1963"
                        ></rect>
                        <text
                          x={"95.6"}
                          y={"74"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-15-1964"
                        >
                          {ui.text("report-15-1965", "25")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-15-1966", "mk")}
                        tabIndex={"0"}
                        data-tv={"236 visits"}
                        data-tn={"10–12 h"}
                        data-tt={"Tue"}
                        data-tc={"#0f3d27"}
                        data-native-key="report-15-1966"
                        onClick={(event) => ui.activate("report-15-1966", event)}
                      >
                        <rect
                          x={"148.2"}
                          y={"55"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#0f3d27"}
                          data-native-key="report-15-1967"
                        ></rect>
                        <text
                          x={"198.79999999999998"}
                          y={"74"}
                          fontSize={"11"}
                          fill={"#fff"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-15-1968"
                        >
                          {ui.text("report-15-1969", "236")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-15-1970", "mk")}
                        tabIndex={"0"}
                        data-tv={"148 visits"}
                        data-tn={"12–2 h"}
                        data-tt={"Tue"}
                        data-tc={"#3f8663"}
                        data-native-key="report-15-1970"
                        onClick={(event) => ui.activate("report-15-1970", event)}
                      >
                        <rect
                          x={"251.4"}
                          y={"55"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#3f8663"}
                          data-native-key="report-15-1971"
                        ></rect>
                        <text
                          x={"302"}
                          y={"74"}
                          fontSize={"11"}
                          fill={"#fff"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-15-1972"
                        >
                          {ui.text("report-15-1973", "148")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-15-1974", "mk")}
                        tabIndex={"0"}
                        data-tv={"58 visits"}
                        data-tn={"2–4 h"}
                        data-tt={"Tue"}
                        data-tc={"#98c2ab"}
                        data-native-key="report-15-1974"
                        onClick={(event) => ui.activate("report-15-1974", event)}
                      >
                        <rect
                          x={"354.6"}
                          y={"55"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#98c2ab"}
                          data-native-key="report-15-1975"
                        ></rect>
                        <text
                          x={"405.20000000000005"}
                          y={"74"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-15-1976"
                        >
                          {ui.text("report-15-1977", "58")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-15-1978", "mk")}
                        tabIndex={"0"}
                        data-tv={"1 visits"}
                        data-tn={"4–6 h"}
                        data-tt={"Tue"}
                        data-tc={"#c3dccf"}
                        data-native-key="report-15-1978"
                        onClick={(event) => ui.activate("report-15-1978", event)}
                      >
                        <rect
                          x={"457.8"}
                          y={"55"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#c3dccf"}
                          data-native-key="report-15-1979"
                        ></rect>
                        <text
                          x={"508.40000000000003"}
                          y={"74"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-15-1980"
                        >
                          {ui.text("report-15-1981", "1")}
                        </text>
                      </g>
                      <text
                        x={"0"}
                        y={"106"}
                        fontSize={"11.5"}
                        fill={"#1F2421"}
                        textAnchor={"start"}
                        data-native-key="report-15-1982"
                      >
                        {ui.text("report-15-1983", "Wed")}
                      </text>
                      <g
                        className={ui.className("report-15-1984", "mk")}
                        tabIndex={"0"}
                        data-tv={"28 visits"}
                        data-tn={"8–10 h"}
                        data-tt={"Wed"}
                        data-tc={"#c3dccf"}
                        data-native-key="report-15-1984"
                        onClick={(event) => ui.activate("report-15-1984", event)}
                      >
                        <rect
                          x={"45"}
                          y={"87"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#c3dccf"}
                          data-native-key="report-15-1985"
                        ></rect>
                        <text
                          x={"95.6"}
                          y={"106"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-15-1986"
                        >
                          {ui.text("report-15-1987", "28")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-15-1988", "mk")}
                        tabIndex={"0"}
                        data-tv={"235 visits"}
                        data-tn={"10–12 h"}
                        data-tt={"Wed"}
                        data-tc={"#0f3d27"}
                        data-native-key="report-15-1988"
                        onClick={(event) => ui.activate("report-15-1988", event)}
                      >
                        <rect
                          x={"148.2"}
                          y={"87"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#0f3d27"}
                          data-native-key="report-15-1989"
                        ></rect>
                        <text
                          x={"198.79999999999998"}
                          y={"106"}
                          fontSize={"11"}
                          fill={"#fff"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-15-1990"
                        >
                          {ui.text("report-15-1991", "235")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-15-1992", "mk")}
                        tabIndex={"0"}
                        data-tv={"153 visits"}
                        data-tn={"12–2 h"}
                        data-tt={"Wed"}
                        data-tc={"#3f8663"}
                        data-native-key="report-15-1992"
                        onClick={(event) => ui.activate("report-15-1992", event)}
                      >
                        <rect
                          x={"251.4"}
                          y={"87"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#3f8663"}
                          data-native-key="report-15-1993"
                        ></rect>
                        <text
                          x={"302"}
                          y={"106"}
                          fontSize={"11"}
                          fill={"#fff"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-15-1994"
                        >
                          {ui.text("report-15-1995", "153")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-15-1996", "mk")}
                        tabIndex={"0"}
                        data-tv={"63 visits"}
                        data-tn={"2–4 h"}
                        data-tt={"Wed"}
                        data-tc={"#98c2ab"}
                        data-native-key="report-15-1996"
                        onClick={(event) => ui.activate("report-15-1996", event)}
                      >
                        <rect
                          x={"354.6"}
                          y={"87"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#98c2ab"}
                          data-native-key="report-15-1997"
                        ></rect>
                        <text
                          x={"405.20000000000005"}
                          y={"106"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-15-1998"
                        >
                          {ui.text("report-15-1999", "63")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-15-2000", "mk")}
                        tabIndex={"0"}
                        data-tv={"0 visits"}
                        data-tn={"4–6 h"}
                        data-tt={"Wed"}
                        data-tc={"#e6efea"}
                        data-native-key="report-15-2000"
                        onClick={(event) => ui.activate("report-15-2000", event)}
                      >
                        <rect
                          x={"457.8"}
                          y={"87"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#e6efea"}
                          data-native-key="report-15-2001"
                        ></rect>
                        <text
                          x={"508.40000000000003"}
                          y={"106"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-15-2002"
                        >
                          {ui.text("report-15-2003", "0")}
                        </text>
                      </g>
                      <text
                        x={"0"}
                        y={"138"}
                        fontSize={"11.5"}
                        fill={"#1F2421"}
                        textAnchor={"start"}
                        data-native-key="report-15-2004"
                      >
                        {ui.text("report-15-2005", "Thu")}
                      </text>
                      <g
                        className={ui.className("report-15-2006", "mk")}
                        tabIndex={"0"}
                        data-tv={"28 visits"}
                        data-tn={"8–10 h"}
                        data-tt={"Thu"}
                        data-tc={"#c3dccf"}
                        data-native-key="report-15-2006"
                        onClick={(event) => ui.activate("report-15-2006", event)}
                      >
                        <rect
                          x={"45"}
                          y={"119"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#c3dccf"}
                          data-native-key="report-15-2007"
                        ></rect>
                        <text
                          x={"95.6"}
                          y={"138"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-15-2008"
                        >
                          {ui.text("report-15-2009", "28")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-15-2010", "mk")}
                        tabIndex={"0"}
                        data-tv={"232 visits"}
                        data-tn={"10–12 h"}
                        data-tt={"Thu"}
                        data-tc={"#0f3d27"}
                        data-native-key="report-15-2010"
                        onClick={(event) => ui.activate("report-15-2010", event)}
                      >
                        <rect
                          x={"148.2"}
                          y={"119"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#0f3d27"}
                          data-native-key="report-15-2011"
                        ></rect>
                        <text
                          x={"198.79999999999998"}
                          y={"138"}
                          fontSize={"11"}
                          fill={"#fff"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-15-2012"
                        >
                          {ui.text("report-15-2013", "232")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-15-2014", "mk")}
                        tabIndex={"0"}
                        data-tv={"147 visits"}
                        data-tn={"12–2 h"}
                        data-tt={"Thu"}
                        data-tc={"#3f8663"}
                        data-native-key="report-15-2014"
                        onClick={(event) => ui.activate("report-15-2014", event)}
                      >
                        <rect
                          x={"251.4"}
                          y={"119"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#3f8663"}
                          data-native-key="report-15-2015"
                        ></rect>
                        <text
                          x={"302"}
                          y={"138"}
                          fontSize={"11"}
                          fill={"#fff"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-15-2016"
                        >
                          {ui.text("report-15-2017", "147")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-15-2018", "mk")}
                        tabIndex={"0"}
                        data-tv={"68 visits"}
                        data-tn={"2–4 h"}
                        data-tt={"Thu"}
                        data-tc={"#98c2ab"}
                        data-native-key="report-15-2018"
                        onClick={(event) => ui.activate("report-15-2018", event)}
                      >
                        <rect
                          x={"354.6"}
                          y={"119"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#98c2ab"}
                          data-native-key="report-15-2019"
                        ></rect>
                        <text
                          x={"405.20000000000005"}
                          y={"138"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-15-2020"
                        >
                          {ui.text("report-15-2021", "68")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-15-2022", "mk")}
                        tabIndex={"0"}
                        data-tv={"0 visits"}
                        data-tn={"4–6 h"}
                        data-tt={"Thu"}
                        data-tc={"#e6efea"}
                        data-native-key="report-15-2022"
                        onClick={(event) => ui.activate("report-15-2022", event)}
                      >
                        <rect
                          x={"457.8"}
                          y={"119"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#e6efea"}
                          data-native-key="report-15-2023"
                        ></rect>
                        <text
                          x={"508.40000000000003"}
                          y={"138"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-15-2024"
                        >
                          {ui.text("report-15-2025", "0")}
                        </text>
                      </g>
                      <text
                        x={"0"}
                        y={"170"}
                        fontSize={"11.5"}
                        fill={"#1F2421"}
                        textAnchor={"start"}
                        data-native-key="report-15-2026"
                      >
                        {ui.text("report-15-2027", "Fri")}
                      </text>
                      <g
                        className={ui.className("report-15-2028", "mk")}
                        tabIndex={"0"}
                        data-tv={"18 visits"}
                        data-tn={"8–10 h"}
                        data-tt={"Fri"}
                        data-tc={"#c3dccf"}
                        data-native-key="report-15-2028"
                        onClick={(event) => ui.activate("report-15-2028", event)}
                      >
                        <rect
                          x={"45"}
                          y={"151"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#c3dccf"}
                          data-native-key="report-15-2029"
                        ></rect>
                        <text
                          x={"95.6"}
                          y={"170"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-15-2030"
                        >
                          {ui.text("report-15-2031", "18")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-15-2032", "mk")}
                        tabIndex={"0"}
                        data-tv={"238 visits"}
                        data-tn={"10–12 h"}
                        data-tt={"Fri"}
                        data-tc={"#0f3d27"}
                        data-native-key="report-15-2032"
                        onClick={(event) => ui.activate("report-15-2032", event)}
                      >
                        <rect
                          x={"148.2"}
                          y={"151"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#0f3d27"}
                          data-native-key="report-15-2033"
                        ></rect>
                        <text
                          x={"198.79999999999998"}
                          y={"170"}
                          fontSize={"11"}
                          fill={"#fff"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-15-2034"
                        >
                          {ui.text("report-15-2035", "238")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-15-2036", "mk")}
                        tabIndex={"0"}
                        data-tv={"150 visits"}
                        data-tn={"12–2 h"}
                        data-tt={"Fri"}
                        data-tc={"#3f8663"}
                        data-native-key="report-15-2036"
                        onClick={(event) => ui.activate("report-15-2036", event)}
                      >
                        <rect
                          x={"251.4"}
                          y={"151"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#3f8663"}
                          data-native-key="report-15-2037"
                        ></rect>
                        <text
                          x={"302"}
                          y={"170"}
                          fontSize={"11"}
                          fill={"#fff"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-15-2038"
                        >
                          {ui.text("report-15-2039", "150")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-15-2040", "mk")}
                        tabIndex={"0"}
                        data-tv={"68 visits"}
                        data-tn={"2–4 h"}
                        data-tt={"Fri"}
                        data-tc={"#98c2ab"}
                        data-native-key="report-15-2040"
                        onClick={(event) => ui.activate("report-15-2040", event)}
                      >
                        <rect
                          x={"354.6"}
                          y={"151"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#98c2ab"}
                          data-native-key="report-15-2041"
                        ></rect>
                        <text
                          x={"405.20000000000005"}
                          y={"170"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-15-2042"
                        >
                          {ui.text("report-15-2043", "68")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-15-2044", "mk")}
                        tabIndex={"0"}
                        data-tv={"0 visits"}
                        data-tn={"4–6 h"}
                        data-tt={"Fri"}
                        data-tc={"#e6efea"}
                        data-native-key="report-15-2044"
                        onClick={(event) => ui.activate("report-15-2044", event)}
                      >
                        <rect
                          x={"457.8"}
                          y={"151"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#e6efea"}
                          data-native-key="report-15-2045"
                        ></rect>
                        <text
                          x={"508.40000000000003"}
                          y={"170"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-15-2046"
                        >
                          {ui.text("report-15-2047", "0")}
                        </text>
                      </g>
                      <text
                        x={"0"}
                        y={"202"}
                        fontSize={"11.5"}
                        fill={"#1F2421"}
                        textAnchor={"start"}
                        data-native-key="report-15-2048"
                      >
                        {ui.text("report-15-2049", "Sat")}
                      </text>
                      <g
                        className={ui.className("report-15-2050", "mk")}
                        tabIndex={"0"}
                        data-tv={"19 visits"}
                        data-tn={"8–10 h"}
                        data-tt={"Sat"}
                        data-tc={"#c3dccf"}
                        data-native-key="report-15-2050"
                        onClick={(event) => ui.activate("report-15-2050", event)}
                      >
                        <rect
                          x={"45"}
                          y={"183"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#c3dccf"}
                          data-native-key="report-15-2051"
                        ></rect>
                        <text
                          x={"95.6"}
                          y={"202"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-15-2052"
                        >
                          {ui.text("report-15-2053", "19")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-15-2054", "mk")}
                        tabIndex={"0"}
                        data-tv={"236 visits"}
                        data-tn={"10–12 h"}
                        data-tt={"Sat"}
                        data-tc={"#0f3d27"}
                        data-native-key="report-15-2054"
                        onClick={(event) => ui.activate("report-15-2054", event)}
                      >
                        <rect
                          x={"148.2"}
                          y={"183"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#0f3d27"}
                          data-native-key="report-15-2055"
                        ></rect>
                        <text
                          x={"198.79999999999998"}
                          y={"202"}
                          fontSize={"11"}
                          fill={"#fff"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-15-2056"
                        >
                          {ui.text("report-15-2057", "236")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-15-2058", "mk")}
                        tabIndex={"0"}
                        data-tv={"149 visits"}
                        data-tn={"12–2 h"}
                        data-tt={"Sat"}
                        data-tc={"#3f8663"}
                        data-native-key="report-15-2058"
                        onClick={(event) => ui.activate("report-15-2058", event)}
                      >
                        <rect
                          x={"251.4"}
                          y={"183"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#3f8663"}
                          data-native-key="report-15-2059"
                        ></rect>
                        <text
                          x={"302"}
                          y={"202"}
                          fontSize={"11"}
                          fill={"#fff"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-15-2060"
                        >
                          {ui.text("report-15-2061", "149")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-15-2062", "mk")}
                        tabIndex={"0"}
                        data-tv={"60 visits"}
                        data-tn={"2–4 h"}
                        data-tt={"Sat"}
                        data-tc={"#98c2ab"}
                        data-native-key="report-15-2062"
                        onClick={(event) => ui.activate("report-15-2062", event)}
                      >
                        <rect
                          x={"354.6"}
                          y={"183"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#98c2ab"}
                          data-native-key="report-15-2063"
                        ></rect>
                        <text
                          x={"405.20000000000005"}
                          y={"202"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-15-2064"
                        >
                          {ui.text("report-15-2065", "60")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-15-2066", "mk")}
                        tabIndex={"0"}
                        data-tv={"0 visits"}
                        data-tn={"4–6 h"}
                        data-tt={"Sat"}
                        data-tc={"#e6efea"}
                        data-native-key="report-15-2066"
                        onClick={(event) => ui.activate("report-15-2066", event)}
                      >
                        <rect
                          x={"457.8"}
                          y={"183"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#e6efea"}
                          data-native-key="report-15-2067"
                        ></rect>
                        <text
                          x={"508.40000000000003"}
                          y={"202"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-15-2068"
                        >
                          {ui.text("report-15-2069", "0")}
                        </text>
                      </g>
                    </svg>
                    <div
                      className={ui.className("report-15-2070", "rc-scale")}
                      data-native-key="report-15-2070"
                    >
                      <span data-native-key="report-15-2071">{ui.text("report-15-2072", "fewer")}</span>
                      <i style={{ background: "#e6efea" }} data-native-key="report-15-2073"></i>
                      <i style={{ background: "#c3dccf" }} data-native-key="report-15-2074"></i>
                      <i style={{ background: "#98c2ab" }} data-native-key="report-15-2075"></i>
                      <i style={{ background: "#6ba587" }} data-native-key="report-15-2076"></i>
                      <i style={{ background: "#3f8663" }} data-native-key="report-15-2077"></i>
                      <i style={{ background: "#1b5e3f" }} data-native-key="report-15-2078"></i>
                      <i style={{ background: "#0f3d27" }} data-native-key="report-15-2079"></i>
                      <span data-native-key="report-15-2080">{ui.text("report-15-2081", "more visits")}</span>
                    </div>
                  </div>
                  <div
                    className={ui.className("report-15-2082", "rc-table")}
                    hidden={true}
                    data-native-key="report-15-2082"
                  >
                    <table data-native-key="report-15-2083">
                      <thead data-native-key="report-15-2084">
                        <tr
                          data-native-key="report-15-2085"
                          onClick={(event) => ui.activate("report-15-2085", event)}
                        >
                          <th
                            className={ui.className("report-15-2086", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Day"}
                            aria-sort={"none"}
                            data-native-key="report-15-2086"
                            onClick={(event) => ui.activate("report-15-2086", event)}
                          >
                            {ui.text("report-15-2087", "Day")}
                          </th>
                          <th
                            className={ui.className("report-15-2088", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by 8–10 h"}
                            aria-sort={"none"}
                            data-native-key="report-15-2088"
                            onClick={(event) => ui.activate("report-15-2088", event)}
                          >
                            {ui.text("report-15-2089", "8–10 h")}
                          </th>
                          <th
                            className={ui.className("report-15-2090", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by 10–12 h"}
                            aria-sort={"none"}
                            data-native-key="report-15-2090"
                            onClick={(event) => ui.activate("report-15-2090", event)}
                          >
                            {ui.text("report-15-2091", "10–12 h")}
                          </th>
                          <th
                            className={ui.className("report-15-2092", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by 12–2 h"}
                            aria-sort={"none"}
                            data-native-key="report-15-2092"
                            onClick={(event) => ui.activate("report-15-2092", event)}
                          >
                            {ui.text("report-15-2093", "12–2 h")}
                          </th>
                          <th
                            className={ui.className("report-15-2094", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by 2–4 h"}
                            aria-sort={"none"}
                            data-native-key="report-15-2094"
                            onClick={(event) => ui.activate("report-15-2094", event)}
                          >
                            {ui.text("report-15-2095", "2–4 h")}
                          </th>
                          <th
                            className={ui.className("report-15-2096", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by 4–6 h"}
                            aria-sort={"none"}
                            data-native-key="report-15-2096"
                            onClick={(event) => ui.activate("report-15-2096", event)}
                          >
                            {ui.text("report-15-2097", "4–6 h")}
                          </th>
                        </tr>
                      </thead>
                      <tbody data-native-key="report-15-2098">
                        {ui.rows(
                          "report-15-2098",
                          <>
                            {ui.visible("report-15-2099") && (
                              <tr
                                data-native-key="report-15-2099"
                                onClick={(event) => ui.activate("report-15-2099", event)}
                              >
                                <td data-native-key="report-15-2100">{ui.text("report-15-2101", "Mon")}</td>
                                <td data-native-key="report-15-2102">{ui.text("report-15-2103", "30")}</td>
                                <td data-native-key="report-15-2104">{ui.text("report-15-2105", "237")}</td>
                                <td data-native-key="report-15-2106">{ui.text("report-15-2107", "150")}</td>
                                <td data-native-key="report-15-2108">{ui.text("report-15-2109", "69")}</td>
                                <td data-native-key="report-15-2110">{ui.text("report-15-2111", "0")}</td>
                              </tr>
                            )}
                            {ui.visible("report-15-2112") && (
                              <tr
                                data-native-key="report-15-2112"
                                onClick={(event) => ui.activate("report-15-2112", event)}
                              >
                                <td data-native-key="report-15-2113">{ui.text("report-15-2114", "Tue")}</td>
                                <td data-native-key="report-15-2115">{ui.text("report-15-2116", "25")}</td>
                                <td data-native-key="report-15-2117">{ui.text("report-15-2118", "236")}</td>
                                <td data-native-key="report-15-2119">{ui.text("report-15-2120", "148")}</td>
                                <td data-native-key="report-15-2121">{ui.text("report-15-2122", "58")}</td>
                                <td data-native-key="report-15-2123">{ui.text("report-15-2124", "1")}</td>
                              </tr>
                            )}
                            {ui.visible("report-15-2125") && (
                              <tr
                                data-native-key="report-15-2125"
                                onClick={(event) => ui.activate("report-15-2125", event)}
                              >
                                <td data-native-key="report-15-2126">{ui.text("report-15-2127", "Wed")}</td>
                                <td data-native-key="report-15-2128">{ui.text("report-15-2129", "28")}</td>
                                <td data-native-key="report-15-2130">{ui.text("report-15-2131", "235")}</td>
                                <td data-native-key="report-15-2132">{ui.text("report-15-2133", "153")}</td>
                                <td data-native-key="report-15-2134">{ui.text("report-15-2135", "63")}</td>
                                <td data-native-key="report-15-2136">{ui.text("report-15-2137", "0")}</td>
                              </tr>
                            )}
                            {ui.visible("report-15-2138") && (
                              <tr
                                data-native-key="report-15-2138"
                                onClick={(event) => ui.activate("report-15-2138", event)}
                              >
                                <td data-native-key="report-15-2139">{ui.text("report-15-2140", "Thu")}</td>
                                <td data-native-key="report-15-2141">{ui.text("report-15-2142", "28")}</td>
                                <td data-native-key="report-15-2143">{ui.text("report-15-2144", "232")}</td>
                                <td data-native-key="report-15-2145">{ui.text("report-15-2146", "147")}</td>
                                <td data-native-key="report-15-2147">{ui.text("report-15-2148", "68")}</td>
                                <td data-native-key="report-15-2149">{ui.text("report-15-2150", "0")}</td>
                              </tr>
                            )}
                            {ui.visible("report-15-2151") && (
                              <tr
                                data-native-key="report-15-2151"
                                onClick={(event) => ui.activate("report-15-2151", event)}
                              >
                                <td data-native-key="report-15-2152">{ui.text("report-15-2153", "Fri")}</td>
                                <td data-native-key="report-15-2154">{ui.text("report-15-2155", "18")}</td>
                                <td data-native-key="report-15-2156">{ui.text("report-15-2157", "238")}</td>
                                <td data-native-key="report-15-2158">{ui.text("report-15-2159", "150")}</td>
                                <td data-native-key="report-15-2160">{ui.text("report-15-2161", "68")}</td>
                                <td data-native-key="report-15-2162">{ui.text("report-15-2163", "0")}</td>
                              </tr>
                            )}
                            {ui.visible("report-15-2164") && (
                              <tr
                                data-native-key="report-15-2164"
                                onClick={(event) => ui.activate("report-15-2164", event)}
                              >
                                <td data-native-key="report-15-2165">{ui.text("report-15-2166", "Sat")}</td>
                                <td data-native-key="report-15-2167">{ui.text("report-15-2168", "19")}</td>
                                <td data-native-key="report-15-2169">{ui.text("report-15-2170", "236")}</td>
                                <td data-native-key="report-15-2171">{ui.text("report-15-2172", "149")}</td>
                                <td data-native-key="report-15-2173">{ui.text("report-15-2174", "60")}</td>
                                <td data-native-key="report-15-2175">{ui.text("report-15-2176", "0")}</td>
                              </tr>
                            )}
                          </>,
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
                {ui.text("report-15-2177", "\n  ")}
              </div>
              {ui.text("report-15-2178", "\n\n  ")}
              <div
                className={ui.className("report-15-2179", "rc-sec v11box")}
                data-rvd={""}
                style={{ display: "none" }}
                data-native-key="report-15-2179"
                onClick={(event) => ui.activate("report-15-2179", event)}
              >
                <h3
                  className={ui.className("report-15-2180", "v11h")}
                  aria-expanded={"true"}
                  tabIndex={"0"}
                  data-native-key="report-15-2180"
                  onClick={(event) => ui.fold("report-15-2180", event)}
                >
                  {ui.text("report-15-2181", "Vendors & procurement")}
                  <button
                    type={"button"}
                    className={ui.className("report-15-2182", "v11chev")}
                    aria-label={"Fold or open this box"}
                    tabIndex={"-1"}
                    data-native-key="report-15-2182"
                    onClick={(event) => ui.activate("report-15-2182", event)}
                  ></button>
                </h3>
                <span data-native-key="report-15-2183">
                  {ui.text("report-15-2184", "The Vendors module")}
                </span>
              </div>
              {ui.text("report-15-2185", "\n  ")}
              <div
                className={ui.className("report-15-2186", "rc-grid")}
                data-rvd={""}
                style={{ display: "none" }}
                data-native-key="report-15-2186"
                onClick={(event) => ui.activate("report-15-2186", event)}
              >
                {ui.text("report-15-2187", "\n    ")}
                <div
                  className={ui.className("report-15-2188", "rc-card v11box")}
                  data-chart={"vcat"}
                  style={{}}
                  data-native-key="report-15-2188"
                  onClick={(event) => ui.activate("report-15-2188", event)}
                >
                  {ui.text("report-15-2189", "\n  ")}
                  <div
                    className={ui.className("report-15-2190", "rc-h v11h")}
                    aria-expanded={"true"}
                    tabIndex={"0"}
                    data-native-key="report-15-2190"
                    onClick={(event) => ui.fold("report-15-2190", event)}
                  >
                    <div data-native-key="report-15-2191">
                      <h4
                        data-native-key="report-15-2192"
                        onClick={(event) => ui.fold("report-15-2192", event)}
                      >
                        {ui.text("report-15-2193", "Vendors by item category")}
                        <span
                          className={ui.className("report-15-2194", "mk")}
                          data-native-key="report-15-2194"
                        >
                          {ui.text("report-15-2195", "7")}
                        </span>
                      </h4>
                      <div className={ui.className("report-15-2196", "sub")} data-native-key="report-15-2196">
                        {ui.text("report-15-2197", "Active vendors that supply each category — top 10")}
                      </div>
                    </div>
                    {ui.text("report-15-2198", "\n    ")}
                    <div
                      className={ui.className("report-15-2199", "rc-tools")}
                      data-native-key="report-15-2199"
                    >
                      <button
                        type={"button"}
                        data-view={"chart"}
                        className={ui.className("report-15-2200", "on")}
                        data-native-key="report-15-2200"
                        onClick={(event) => ui.activate("report-15-2200", event)}
                      >
                        {ui.text("report-15-2201", "Chart")}
                      </button>
                      <button
                        type={"button"}
                        data-view={"table"}
                        data-native-key="report-15-2202"
                        onClick={(event) => ui.activate("report-15-2202", event)}
                      >
                        {ui.text("report-15-2203", "Table")}
                      </button>
                      <button
                        type={"button"}
                        data-csv={""}
                        title={"Download this chart's data as CSV"}
                        data-native-key="report-15-2204"
                        onClick={(event) => ui.activate("report-15-2204", event)}
                      >
                        {ui.text("report-15-2205", "CSV")}
                      </button>
                    </div>
                    <button
                      type={"button"}
                      className={ui.className("report-15-2206", "v11chev")}
                      aria-label={"Fold or open this box"}
                      tabIndex={"-1"}
                      data-native-key="report-15-2206"
                      onClick={(event) => ui.activate("report-15-2206", event)}
                    ></button>
                  </div>
                  {ui.text("report-15-2207", "\n  ")}
                  <div className={ui.className("report-15-2208", "rc-plot")} data-native-key="report-15-2208">
                    <svg
                      viewBox={"0 0 560 306"}
                      width={"100%"}
                      role={"img"}
                      style={{ display: "block", overflow: "visible", fontFamily: "var(--font-body)" }}
                      data-native-key="report-15-2209"
                      onClick={(event) => ui.activate("report-15-2209", event)}
                    >
                      <g
                        className={ui.className("report-15-2210", "mk")}
                        tabIndex={"0"}
                        data-tv={"4"}
                        data-tn={"active vendors supplying this category"}
                        data-tt={"Pipes & fittings"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-15-2210"
                        onClick={(event) => ui.activate("report-15-2210", event)}
                      >
                        <rect
                          x={"0"}
                          y={"3"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-15-2211"
                        ></rect>
                        <text
                          x={"0"}
                          y={"20"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-15-2212"
                        >
                          {ui.text("report-15-2213", "Pipes & fittings")}
                        </text>
                        <path
                          d={"M168 6h242.4a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-242.4z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-15-2214"
                        ></path>
                        <text
                          x={"422.4"}
                          y={"20"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-15-2215"
                        >
                          {ui.text("report-15-2216", "4")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-15-2217", "mk")}
                        tabIndex={"0"}
                        data-tv={"3"}
                        data-tn={"active vendors supplying this category"}
                        data-tt={"Valves"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-15-2217"
                        onClick={(event) => ui.activate("report-15-2217", event)}
                      >
                        <rect
                          x={"0"}
                          y={"33"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-15-2218"
                        ></rect>
                        <text
                          x={"0"}
                          y={"50"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-15-2219"
                        >
                          {ui.text("report-15-2220", "Valves")}
                        </text>
                        <path
                          d={
                            "M168 36h180.79999999999998a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-180.79999999999998z"
                          }
                          fill={"#1B5E3F"}
                          data-native-key="report-15-2221"
                        ></path>
                        <text
                          x={"360.79999999999995"}
                          y={"50"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-15-2222"
                        >
                          {ui.text("report-15-2223", "3")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-15-2224", "mk")}
                        tabIndex={"0"}
                        data-tv={"2"}
                        data-tn={"active vendors supplying this category"}
                        data-tt={"Burners"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-15-2224"
                        onClick={(event) => ui.activate("report-15-2224", event)}
                      >
                        <rect
                          x={"0"}
                          y={"63"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-15-2225"
                        ></rect>
                        <text
                          x={"0"}
                          y={"80"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-15-2226"
                        >
                          {ui.text("report-15-2227", "Burners")}
                        </text>
                        <path
                          d={"M168 66h119.2a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-119.2z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-15-2228"
                        ></path>
                        <text
                          x={"299.2"}
                          y={"80"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-15-2229"
                        >
                          {ui.text("report-15-2230", "2")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-15-2231", "mk")}
                        tabIndex={"0"}
                        data-tv={"2"}
                        data-tn={"active vendors supplying this category"}
                        data-tt={"Regulators"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-15-2231"
                        onClick={(event) => ui.activate("report-15-2231", event)}
                      >
                        <rect
                          x={"0"}
                          y={"93"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-15-2232"
                        ></rect>
                        <text
                          x={"0"}
                          y={"110"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-15-2233"
                        >
                          {ui.text("report-15-2234", "Regulators")}
                        </text>
                        <path
                          d={"M168 96h119.2a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-119.2z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-15-2235"
                        ></path>
                        <text
                          x={"299.2"}
                          y={"110"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-15-2236"
                        >
                          {ui.text("report-15-2237", "2")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-15-2238", "mk")}
                        tabIndex={"0"}
                        data-tv={"2"}
                        data-tn={"active vendors supplying this category"}
                        data-tt={"Filters & strainers"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-15-2238"
                        onClick={(event) => ui.activate("report-15-2238", event)}
                      >
                        <rect
                          x={"0"}
                          y={"123"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-15-2239"
                        ></rect>
                        <text
                          x={"0"}
                          y={"140"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-15-2240"
                        >
                          {ui.text("report-15-2241", "Filters & strainers")}
                        </text>
                        <path
                          d={"M168 126h119.2a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-119.2z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-15-2242"
                        ></path>
                        <text
                          x={"299.2"}
                          y={"140"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-15-2243"
                        >
                          {ui.text("report-15-2244", "2")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-15-2245", "mk")}
                        tabIndex={"0"}
                        data-tv={"2"}
                        data-tn={"active vendors supplying this category"}
                        data-tt={"Vaporisers"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-15-2245"
                        onClick={(event) => ui.activate("report-15-2245", event)}
                      >
                        <rect
                          x={"0"}
                          y={"153"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-15-2246"
                        ></rect>
                        <text
                          x={"0"}
                          y={"170"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-15-2247"
                        >
                          {ui.text("report-15-2248", "Vaporisers")}
                        </text>
                        <path
                          d={"M168 156h119.2a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-119.2z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-15-2249"
                        ></path>
                        <text
                          x={"299.2"}
                          y={"170"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-15-2250"
                        >
                          {ui.text("report-15-2251", "2")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-15-2252", "mk")}
                        tabIndex={"0"}
                        data-tv={"2"}
                        data-tn={"active vendors supplying this category"}
                        data-tt={"Cylinders & LPG"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-15-2252"
                        onClick={(event) => ui.activate("report-15-2252", event)}
                      >
                        <rect
                          x={"0"}
                          y={"183"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-15-2253"
                        ></rect>
                        <text
                          x={"0"}
                          y={"200"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-15-2254"
                        >
                          {ui.text("report-15-2255", "Cylinders & LPG")}
                        </text>
                        <path
                          d={"M168 186h119.2a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-119.2z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-15-2256"
                        ></path>
                        <text
                          x={"299.2"}
                          y={"200"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-15-2257"
                        >
                          {ui.text("report-15-2258", "2")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-15-2259", "mk")}
                        tabIndex={"0"}
                        data-tv={"2"}
                        data-tn={"active vendors supplying this category"}
                        data-tt={"Civil & fabrication"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-15-2259"
                        onClick={(event) => ui.activate("report-15-2259", event)}
                      >
                        <rect
                          x={"0"}
                          y={"213"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-15-2260"
                        ></rect>
                        <text
                          x={"0"}
                          y={"230"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-15-2261"
                        >
                          {ui.text("report-15-2262", "Civil & fabrication")}
                        </text>
                        <path
                          d={"M168 216h119.2a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-119.2z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-15-2263"
                        ></path>
                        <text
                          x={"299.2"}
                          y={"230"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-15-2264"
                        >
                          {ui.text("report-15-2265", "2")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-15-2266", "mk")}
                        tabIndex={"0"}
                        data-tv={"1"}
                        data-tn={"active vendors supplying this category"}
                        data-tt={"Electrical & cables"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-15-2266"
                        onClick={(event) => ui.activate("report-15-2266", event)}
                      >
                        <rect
                          x={"0"}
                          y={"243"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-15-2267"
                        ></rect>
                        <text
                          x={"0"}
                          y={"260"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-15-2268"
                        >
                          {ui.text("report-15-2269", "Electrical & cables")}
                        </text>
                        <path
                          d={"M168 246h57.6a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-57.6z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-15-2270"
                        ></path>
                        <text
                          x={"237.6"}
                          y={"260"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-15-2271"
                        >
                          {ui.text("report-15-2272", "1")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-15-2273", "mk")}
                        tabIndex={"0"}
                        data-tv={"1"}
                        data-tn={"active vendors supplying this category"}
                        data-tt={"Gauges & instruments"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-15-2273"
                        onClick={(event) => ui.activate("report-15-2273", event)}
                      >
                        <rect
                          x={"0"}
                          y={"273"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-15-2274"
                        ></rect>
                        <text
                          x={"0"}
                          y={"290"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-15-2275"
                        >
                          {ui.text("report-15-2276", "Gauges & instruments")}
                        </text>
                        <path
                          d={"M168 276h57.6a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-57.6z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-15-2277"
                        ></path>
                        <text
                          x={"237.6"}
                          y={"290"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-15-2278"
                        >
                          {ui.text("report-15-2279", "1")}
                        </text>
                      </g>
                    </svg>
                  </div>
                  <div
                    className={ui.className("report-15-2280", "rc-table")}
                    hidden={true}
                    data-native-key="report-15-2280"
                  >
                    <table data-native-key="report-15-2281">
                      <thead data-native-key="report-15-2282">
                        <tr
                          data-native-key="report-15-2283"
                          onClick={(event) => ui.activate("report-15-2283", event)}
                        >
                          <th
                            className={ui.className("report-15-2284", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Category"}
                            aria-sort={"none"}
                            data-native-key="report-15-2284"
                            onClick={(event) => ui.activate("report-15-2284", event)}
                          >
                            {ui.text("report-15-2285", "Category")}
                          </th>
                          <th
                            className={ui.className("report-15-2286", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Vendors"}
                            aria-sort={"none"}
                            data-native-key="report-15-2286"
                            onClick={(event) => ui.activate("report-15-2286", event)}
                          >
                            {ui.text("report-15-2287", "Vendors")}
                          </th>
                        </tr>
                      </thead>
                      <tbody data-native-key="report-15-2288">
                        {ui.rows(
                          "report-15-2288",
                          <>
                            {ui.visible("report-15-2289") && (
                              <tr
                                data-native-key="report-15-2289"
                                onClick={(event) => ui.activate("report-15-2289", event)}
                              >
                                <td data-native-key="report-15-2290">
                                  {ui.text("report-15-2291", "Pipes & fittings")}
                                </td>
                                <td data-native-key="report-15-2292">{ui.text("report-15-2293", "4")}</td>
                              </tr>
                            )}
                            {ui.visible("report-15-2294") && (
                              <tr
                                data-native-key="report-15-2294"
                                onClick={(event) => ui.activate("report-15-2294", event)}
                              >
                                <td data-native-key="report-15-2295">
                                  {ui.text("report-15-2296", "Valves")}
                                </td>
                                <td data-native-key="report-15-2297">{ui.text("report-15-2298", "3")}</td>
                              </tr>
                            )}
                            {ui.visible("report-15-2299") && (
                              <tr
                                data-native-key="report-15-2299"
                                onClick={(event) => ui.activate("report-15-2299", event)}
                              >
                                <td data-native-key="report-15-2300">
                                  {ui.text("report-15-2301", "Burners")}
                                </td>
                                <td data-native-key="report-15-2302">{ui.text("report-15-2303", "2")}</td>
                              </tr>
                            )}
                            {ui.visible("report-15-2304") && (
                              <tr
                                data-native-key="report-15-2304"
                                onClick={(event) => ui.activate("report-15-2304", event)}
                              >
                                <td data-native-key="report-15-2305">
                                  {ui.text("report-15-2306", "Regulators")}
                                </td>
                                <td data-native-key="report-15-2307">{ui.text("report-15-2308", "2")}</td>
                              </tr>
                            )}
                            {ui.visible("report-15-2309") && (
                              <tr
                                data-native-key="report-15-2309"
                                onClick={(event) => ui.activate("report-15-2309", event)}
                              >
                                <td data-native-key="report-15-2310">
                                  {ui.text("report-15-2311", "Filters & strainers")}
                                </td>
                                <td data-native-key="report-15-2312">{ui.text("report-15-2313", "2")}</td>
                              </tr>
                            )}
                            {ui.visible("report-15-2314") && (
                              <tr
                                data-native-key="report-15-2314"
                                onClick={(event) => ui.activate("report-15-2314", event)}
                              >
                                <td data-native-key="report-15-2315">
                                  {ui.text("report-15-2316", "Vaporisers")}
                                </td>
                                <td data-native-key="report-15-2317">{ui.text("report-15-2318", "2")}</td>
                              </tr>
                            )}
                            {ui.visible("report-15-2319") && (
                              <tr
                                data-native-key="report-15-2319"
                                onClick={(event) => ui.activate("report-15-2319", event)}
                              >
                                <td data-native-key="report-15-2320">
                                  {ui.text("report-15-2321", "Cylinders & LPG")}
                                </td>
                                <td data-native-key="report-15-2322">{ui.text("report-15-2323", "2")}</td>
                              </tr>
                            )}
                            {ui.visible("report-15-2324") && (
                              <tr
                                data-native-key="report-15-2324"
                                onClick={(event) => ui.activate("report-15-2324", event)}
                              >
                                <td data-native-key="report-15-2325">
                                  {ui.text("report-15-2326", "Civil & fabrication")}
                                </td>
                                <td data-native-key="report-15-2327">{ui.text("report-15-2328", "2")}</td>
                              </tr>
                            )}
                            {ui.visible("report-15-2329") && (
                              <tr
                                data-native-key="report-15-2329"
                                onClick={(event) => ui.activate("report-15-2329", event)}
                              >
                                <td data-native-key="report-15-2330">
                                  {ui.text("report-15-2331", "Electrical & cables")}
                                </td>
                                <td data-native-key="report-15-2332">{ui.text("report-15-2333", "1")}</td>
                              </tr>
                            )}
                            {ui.visible("report-15-2334") && (
                              <tr
                                data-native-key="report-15-2334"
                                onClick={(event) => ui.activate("report-15-2334", event)}
                              >
                                <td data-native-key="report-15-2335">
                                  {ui.text("report-15-2336", "Gauges & instruments")}
                                </td>
                                <td data-native-key="report-15-2337">{ui.text("report-15-2338", "1")}</td>
                              </tr>
                            )}
                          </>,
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
                {ui.text("report-15-2339", "\n    ")}
                <div
                  className={ui.className("report-15-2340", "rc-card v11box")}
                  data-chart={"cover"}
                  style={{}}
                  data-native-key="report-15-2340"
                  onClick={(event) => ui.activate("report-15-2340", event)}
                >
                  {ui.text("report-15-2341", "\n  ")}
                  <div
                    className={ui.className("report-15-2342", "rc-h v11h")}
                    aria-expanded={"true"}
                    tabIndex={"0"}
                    data-native-key="report-15-2342"
                    onClick={(event) => ui.fold("report-15-2342", event)}
                  >
                    <div data-native-key="report-15-2343">
                      <h4
                        data-native-key="report-15-2344"
                        onClick={(event) => ui.fold("report-15-2344", event)}
                      >
                        {ui.text("report-15-2345", "BOQ coverage")}
                        <span
                          className={ui.className("report-15-2346", "mk")}
                          data-native-key="report-15-2346"
                        >
                          {ui.text("report-15-2347", "7")}
                        </span>
                      </h4>
                      <div className={ui.className("report-15-2348", "sub")} data-native-key="report-15-2348">
                        {ui.text(
                          "report-15-2349",
                          "Heads of the standard installation BOQ that have an active vendor",
                        )}
                      </div>
                    </div>
                    {ui.text("report-15-2350", "\n    ")}
                    <div
                      className={ui.className("report-15-2351", "rc-tools")}
                      data-native-key="report-15-2351"
                    >
                      <button
                        type={"button"}
                        data-view={"chart"}
                        className={ui.className("report-15-2352", "on")}
                        data-native-key="report-15-2352"
                        onClick={(event) => ui.activate("report-15-2352", event)}
                      >
                        {ui.text("report-15-2353", "Chart")}
                      </button>
                      <button
                        type={"button"}
                        data-view={"table"}
                        data-native-key="report-15-2354"
                        onClick={(event) => ui.activate("report-15-2354", event)}
                      >
                        {ui.text("report-15-2355", "Table")}
                      </button>
                      <button
                        type={"button"}
                        data-csv={""}
                        title={"Download this chart's data as CSV"}
                        data-native-key="report-15-2356"
                        onClick={(event) => ui.activate("report-15-2356", event)}
                      >
                        {ui.text("report-15-2357", "CSV")}
                      </button>
                    </div>
                    <button
                      type={"button"}
                      className={ui.className("report-15-2358", "v11chev")}
                      aria-label={"Fold or open this box"}
                      tabIndex={"-1"}
                      data-native-key="report-15-2358"
                      onClick={(event) => ui.activate("report-15-2358", event)}
                    ></button>
                  </div>
                  {ui.text("report-15-2359", "\n  ")}
                  <div className={ui.className("report-15-2360", "rc-plot")} data-native-key="report-15-2360">
                    <div
                      className={ui.className("report-15-2361", "rc-meter")}
                      data-native-key="report-15-2361"
                    >
                      <div
                        className={ui.className("report-15-2362", "m-top")}
                        data-native-key="report-15-2362"
                      >
                        <b data-native-key="report-15-2363">{ui.text("report-15-2364", "9 of 13")}</b>
                        {ui.text("report-15-2365", " heads have an active vendor")}
                        <span data-native-key="report-15-2366">{ui.text("report-15-2367", "69 %")}</span>
                      </div>
                      <div
                        className={ui.className("report-15-2368", "m-track")}
                        data-native-key="report-15-2368"
                      >
                        <i style={{ width: "69.23076923076923%" }} data-native-key="report-15-2369"></i>
                      </div>
                      <div
                        className={ui.className("report-15-2370", "m-note")}
                        data-native-key="report-15-2370"
                      >
                        {ui.text(
                          "report-15-2371",
                          "Without an active vendor: Thermal insulation · Instrumentation & telemetry · Civil & foundation · Commissioning gases. Add a vendor from the Vendors list to close the gap.",
                        )}
                      </div>
                    </div>
                  </div>
                  <div
                    className={ui.className("report-15-2372", "rc-table")}
                    hidden={true}
                    data-native-key="report-15-2372"
                  >
                    <table data-native-key="report-15-2373">
                      <thead data-native-key="report-15-2374">
                        <tr
                          data-native-key="report-15-2375"
                          onClick={(event) => ui.activate("report-15-2375", event)}
                        >
                          <th
                            className={ui.className("report-15-2376", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Measure"}
                            aria-sort={"none"}
                            data-native-key="report-15-2376"
                            onClick={(event) => ui.activate("report-15-2376", event)}
                          >
                            {ui.text("report-15-2377", "Measure")}
                          </th>
                          <th
                            className={ui.className("report-15-2378", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Value"}
                            aria-sort={"none"}
                            data-native-key="report-15-2378"
                            onClick={(event) => ui.activate("report-15-2378", event)}
                          >
                            {ui.text("report-15-2379", "Value")}
                          </th>
                        </tr>
                      </thead>
                      <tbody data-native-key="report-15-2380">
                        {ui.rows(
                          "report-15-2380",
                          <>
                            {ui.visible("report-15-2381") && (
                              <tr
                                data-native-key="report-15-2381"
                                onClick={(event) => ui.activate("report-15-2381", event)}
                              >
                                <td data-native-key="report-15-2382">
                                  {ui.text("report-15-2383", "Heads with an active vendor")}
                                </td>
                                <td data-native-key="report-15-2384">{ui.text("report-15-2385", "9")}</td>
                              </tr>
                            )}
                            {ui.visible("report-15-2386") && (
                              <tr
                                data-native-key="report-15-2386"
                                onClick={(event) => ui.activate("report-15-2386", event)}
                              >
                                <td data-native-key="report-15-2387">
                                  {ui.text("report-15-2388", "Heads in the BOQ")}
                                </td>
                                <td data-native-key="report-15-2389">{ui.text("report-15-2390", "13")}</td>
                              </tr>
                            )}
                            {ui.visible("report-15-2391") && (
                              <tr
                                data-native-key="report-15-2391"
                                onClick={(event) => ui.activate("report-15-2391", event)}
                              >
                                <td data-native-key="report-15-2392">
                                  {ui.text("report-15-2393", "Coverage")}
                                </td>
                                <td data-native-key="report-15-2394">{ui.text("report-15-2395", "69 %")}</td>
                              </tr>
                            )}
                          </>,
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
                {ui.text("report-15-2396", "\n  ")}
              </div>
              {ui.text("report-15-2397", "\n  ")}
              <div
                className={ui.className("report-15-2398", "rc-grid one")}
                data-rvd={""}
                style={{ display: "none" }}
                data-native-key="report-15-2398"
                onClick={(event) => ui.activate("report-15-2398", event)}
              >
                {ui.text("report-15-2399", "\n    ")}
                <div
                  className={ui.className("report-15-2400", "rc-card v11box")}
                  data-chart={"spread"}
                  style={{}}
                  data-native-key="report-15-2400"
                  onClick={(event) => ui.activate("report-15-2400", event)}
                >
                  {ui.text("report-15-2401", "\n  ")}
                  <div
                    className={ui.className("report-15-2402", "rc-h v11h")}
                    aria-expanded={"true"}
                    tabIndex={"0"}
                    data-native-key="report-15-2402"
                    onClick={(event) => ui.fold("report-15-2402", event)}
                  >
                    <div data-native-key="report-15-2403">
                      <h4
                        data-native-key="report-15-2404"
                        onClick={(event) => ui.fold("report-15-2404", event)}
                      >
                        {ui.text("report-15-2405", "Price spread between quotes")}
                        <span
                          className={ui.className("report-15-2406", "mk")}
                          data-native-key="report-15-2406"
                        >
                          {ui.text("report-15-2407", "7")}
                        </span>
                      </h4>
                      <div className={ui.className("report-15-2408", "sub")} data-native-key="report-15-2408">
                        {ui.text(
                          "report-15-2409",
                          "How far the highest quote sits above L1 — the saving from picking L1",
                        )}
                      </div>
                    </div>
                    {ui.text("report-15-2410", "\n    ")}
                    <div
                      className={ui.className("report-15-2411", "rc-tools")}
                      data-native-key="report-15-2411"
                    >
                      <button
                        type={"button"}
                        data-view={"chart"}
                        className={ui.className("report-15-2412", "on")}
                        data-native-key="report-15-2412"
                        onClick={(event) => ui.activate("report-15-2412", event)}
                      >
                        {ui.text("report-15-2413", "Chart")}
                      </button>
                      <button
                        type={"button"}
                        data-view={"table"}
                        data-native-key="report-15-2414"
                        onClick={(event) => ui.activate("report-15-2414", event)}
                      >
                        {ui.text("report-15-2415", "Table")}
                      </button>
                      <button
                        type={"button"}
                        data-csv={""}
                        title={"Download this chart's data as CSV"}
                        data-native-key="report-15-2416"
                        onClick={(event) => ui.activate("report-15-2416", event)}
                      >
                        {ui.text("report-15-2417", "CSV")}
                      </button>
                    </div>
                    <button
                      type={"button"}
                      className={ui.className("report-15-2418", "v11chev")}
                      aria-label={"Fold or open this box"}
                      tabIndex={"-1"}
                      data-native-key="report-15-2418"
                      onClick={(event) => ui.activate("report-15-2418", event)}
                    ></button>
                  </div>
                  {ui.text("report-15-2419", "\n  ")}
                  <div className={ui.className("report-15-2420", "rc-plot")} data-native-key="report-15-2420">
                    <div
                      className={ui.className("report-15-2421", "rc-legend")}
                      data-native-key="report-15-2421"
                    >
                      <span data-native-key="report-15-2422">
                        <i style={{ background: "#1B5E3F" }} data-native-key="report-15-2423"></i>
                        {ui.text("report-15-2424", "L1 (lowest quote)")}
                      </span>
                      <span data-native-key="report-15-2425">
                        <i style={{ background: "#86b59c" }} data-native-key="report-15-2426"></i>
                        {ui.text("report-15-2427", "Highest quote")}
                      </span>
                    </div>
                    <svg
                      viewBox={"0 0 1000 234"}
                      width={"100%"}
                      role={"img"}
                      style={{ display: "block", overflow: "visible", fontFamily: "var(--font-body)" }}
                      data-native-key="report-15-2428"
                      onClick={(event) => ui.activate("report-15-2428", event)}
                    >
                      <line
                        x1={"230"}
                        x2={"230"}
                        y1={"16"}
                        y2={"228"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-15-2429"
                      ></line>
                      <text
                        x={"230"}
                        y={"10"}
                        fontSize={"10"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-15-2430"
                      >
                        {ui.text("report-15-2431", "L1")}
                      </text>
                      <line
                        x1={"350"}
                        x2={"350"}
                        y1={"16"}
                        y2={"228"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-15-2432"
                      ></line>
                      <text
                        x={"350"}
                        y={"10"}
                        fontSize={"10"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-15-2433"
                      >
                        {ui.text("report-15-2434", "+10 %")}
                      </text>
                      <line
                        x1={"470"}
                        x2={"470"}
                        y1={"16"}
                        y2={"228"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-15-2435"
                      ></line>
                      <text
                        x={"470"}
                        y={"10"}
                        fontSize={"10"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-15-2436"
                      >
                        {ui.text("report-15-2437", "+20 %")}
                      </text>
                      <line
                        x1={"590"}
                        x2={"590"}
                        y1={"16"}
                        y2={"228"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-15-2438"
                      ></line>
                      <text
                        x={"590"}
                        y={"10"}
                        fontSize={"10"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-15-2439"
                      >
                        {ui.text("report-15-2440", "+30 %")}
                      </text>
                      <line
                        x1={"710"}
                        x2={"710"}
                        y1={"16"}
                        y2={"228"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-15-2441"
                      ></line>
                      <text
                        x={"710"}
                        y={"10"}
                        fontSize={"10"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-15-2442"
                      >
                        {ui.text("report-15-2443", "+40 %")}
                      </text>
                      <line
                        x1={"830"}
                        x2={"830"}
                        y1={"16"}
                        y2={"228"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-15-2444"
                      ></line>
                      <text
                        x={"830"}
                        y={"10"}
                        fontSize={"10"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-15-2445"
                      >
                        {ui.text("report-15-2446", "+50 %")}
                      </text>
                      <g
                        className={ui.className("report-15-2447", "mk")}
                        tabIndex={"0"}
                        data-tv={"+35 % above L1"}
                        data-tn={"L1 ₹18,400 · highest ₹24,900"}
                        data-tt={"Gas filter DN50"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-15-2447"
                        onClick={(event) => ui.activate("report-15-2447", event)}
                      >
                        <rect
                          x={"0"}
                          y={"18"}
                          width={"1000"}
                          height={"34"}
                          fill={"transparent"}
                          data-native-key="report-15-2448"
                        ></rect>
                        <text
                          x={"0"}
                          y={"38"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-15-2449"
                        >
                          {ui.text("report-15-2450", "Gas filter DN50")}
                        </text>
                        <line
                          x1={"230"}
                          x2={"650"}
                          y1={"34"}
                          y2={"34"}
                          stroke={"#86b59c"}
                          strokeWidth={"2"}
                          data-native-key="report-15-2451"
                        ></line>
                        <circle
                          cx={"230"}
                          cy={"34"}
                          r={"5"}
                          fill={"#1B5E3F"}
                          stroke={"#fff"}
                          strokeWidth={"2"}
                          data-native-key="report-15-2452"
                        ></circle>
                        <circle
                          cx={"650"}
                          cy={"34"}
                          r={"5"}
                          fill={"#86b59c"}
                          stroke={"#fff"}
                          strokeWidth={"2"}
                          data-native-key="report-15-2453"
                        ></circle>
                        <text
                          x={"662"}
                          y={"38"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-15-2454"
                        >
                          {ui.text("report-15-2455", "₹6,500 saved / unit")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-15-2456", "mk")}
                        tabIndex={"0"}
                        data-tv={"+42 % above L1"}
                        data-tn={"L1 ₹3,150 · highest ₹4,480"}
                        data-tt={"Ball valve DN50"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-15-2456"
                        onClick={(event) => ui.activate("report-15-2456", event)}
                      >
                        <rect
                          x={"0"}
                          y={"52"}
                          width={"1000"}
                          height={"34"}
                          fill={"transparent"}
                          data-native-key="report-15-2457"
                        ></rect>
                        <text
                          x={"0"}
                          y={"72"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-15-2458"
                        >
                          {ui.text("report-15-2459", "Ball valve DN50")}
                        </text>
                        <line
                          x1={"230"}
                          x2={"734"}
                          y1={"68"}
                          y2={"68"}
                          stroke={"#86b59c"}
                          strokeWidth={"2"}
                          data-native-key="report-15-2460"
                        ></line>
                        <circle
                          cx={"230"}
                          cy={"68"}
                          r={"5"}
                          fill={"#1B5E3F"}
                          stroke={"#fff"}
                          strokeWidth={"2"}
                          data-native-key="report-15-2461"
                        ></circle>
                        <circle
                          cx={"734"}
                          cy={"68"}
                          r={"5"}
                          fill={"#86b59c"}
                          stroke={"#fff"}
                          strokeWidth={"2"}
                          data-native-key="report-15-2462"
                        ></circle>
                        <text
                          x={"746"}
                          y={"72"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-15-2463"
                        >
                          {ui.text("report-15-2464", "₹1,330 saved / unit")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-15-2465", "mk")}
                        tabIndex={"0"}
                        data-tv={"+25 % above L1"}
                        data-tn={"L1 ₹9,800 · highest ₹12,250"}
                        data-tt={"Regulator 2 bar"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-15-2465"
                        onClick={(event) => ui.activate("report-15-2465", event)}
                      >
                        <rect
                          x={"0"}
                          y={"86"}
                          width={"1000"}
                          height={"34"}
                          fill={"transparent"}
                          data-native-key="report-15-2466"
                        ></rect>
                        <text
                          x={"0"}
                          y={"106"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-15-2467"
                        >
                          {ui.text("report-15-2468", "Regulator 2 bar")}
                        </text>
                        <line
                          x1={"230"}
                          x2={"530"}
                          y1={"102"}
                          y2={"102"}
                          stroke={"#86b59c"}
                          strokeWidth={"2"}
                          data-native-key="report-15-2469"
                        ></line>
                        <circle
                          cx={"230"}
                          cy={"102"}
                          r={"5"}
                          fill={"#1B5E3F"}
                          stroke={"#fff"}
                          strokeWidth={"2"}
                          data-native-key="report-15-2470"
                        ></circle>
                        <circle
                          cx={"530"}
                          cy={"102"}
                          r={"5"}
                          fill={"#86b59c"}
                          stroke={"#fff"}
                          strokeWidth={"2"}
                          data-native-key="report-15-2471"
                        ></circle>
                        <text
                          x={"542"}
                          y={"106"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-15-2472"
                        >
                          {ui.text("report-15-2473", "₹2,450 saved / unit")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-15-2474", "mk")}
                        tabIndex={"0"}
                        data-tv={"+22 % above L1"}
                        data-tn={"L1 ₹1,68,000 · highest ₹2,05,000"}
                        data-tt={"Gas train DN80"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-15-2474"
                        onClick={(event) => ui.activate("report-15-2474", event)}
                      >
                        <rect
                          x={"0"}
                          y={"120"}
                          width={"1000"}
                          height={"34"}
                          fill={"transparent"}
                          data-native-key="report-15-2475"
                        ></rect>
                        <text
                          x={"0"}
                          y={"140"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-15-2476"
                        >
                          {ui.text("report-15-2477", "Gas train DN80")}
                        </text>
                        <line
                          x1={"230"}
                          x2={"494"}
                          y1={"136"}
                          y2={"136"}
                          stroke={"#86b59c"}
                          strokeWidth={"2"}
                          data-native-key="report-15-2478"
                        ></line>
                        <circle
                          cx={"230"}
                          cy={"136"}
                          r={"5"}
                          fill={"#1B5E3F"}
                          stroke={"#fff"}
                          strokeWidth={"2"}
                          data-native-key="report-15-2479"
                        ></circle>
                        <circle
                          cx={"494"}
                          cy={"136"}
                          r={"5"}
                          fill={"#86b59c"}
                          stroke={"#fff"}
                          strokeWidth={"2"}
                          data-native-key="report-15-2480"
                        ></circle>
                        <text
                          x={"506"}
                          y={"140"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-15-2481"
                        >
                          {ui.text("report-15-2482", "₹37,000 saved / unit")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-15-2483", "mk")}
                        tabIndex={"0"}
                        data-tv={"+24 % above L1"}
                        data-tn={"L1 ₹268 · highest ₹331"}
                        data-tt={"MS pipe 1"}
                        c={""}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-15-2483"
                        onClick={(event) => ui.activate("report-15-2483", event)}
                      >
                        <rect
                          x={"0"}
                          y={"154"}
                          width={"1000"}
                          height={"34"}
                          fill={"transparent"}
                          data-native-key="report-15-2484"
                        ></rect>
                        <text
                          x={"0"}
                          y={"174"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-15-2485"
                        >
                          {ui.text("report-15-2486", 'MS pipe 1" C class (per m)')}
                        </text>
                        <line
                          x1={"230"}
                          x2={"518"}
                          y1={"170"}
                          y2={"170"}
                          stroke={"#86b59c"}
                          strokeWidth={"2"}
                          data-native-key="report-15-2487"
                        ></line>
                        <circle
                          cx={"230"}
                          cy={"170"}
                          r={"5"}
                          fill={"#1B5E3F"}
                          stroke={"#fff"}
                          strokeWidth={"2"}
                          data-native-key="report-15-2488"
                        ></circle>
                        <circle
                          cx={"518"}
                          cy={"170"}
                          r={"5"}
                          fill={"#86b59c"}
                          stroke={"#fff"}
                          strokeWidth={"2"}
                          data-native-key="report-15-2489"
                        ></circle>
                        <text
                          x={"530"}
                          y={"174"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-15-2490"
                        >
                          {ui.text("report-15-2491", "₹63 saved / unit")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-15-2492", "mk")}
                        tabIndex={"0"}
                        data-tv={"+18 % above L1"}
                        data-tn={"L1 ₹3,42,000 · highest ₹4,05,000"}
                        data-tt={"Vaporiser 150 kg/hr"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-15-2492"
                        onClick={(event) => ui.activate("report-15-2492", event)}
                      >
                        <rect
                          x={"0"}
                          y={"188"}
                          width={"1000"}
                          height={"34"}
                          fill={"transparent"}
                          data-native-key="report-15-2493"
                        ></rect>
                        <text
                          x={"0"}
                          y={"208"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-15-2494"
                        >
                          {ui.text("report-15-2495", "Vaporiser 150 kg/hr")}
                        </text>
                        <line
                          x1={"230"}
                          x2={"446"}
                          y1={"204"}
                          y2={"204"}
                          stroke={"#86b59c"}
                          strokeWidth={"2"}
                          data-native-key="report-15-2496"
                        ></line>
                        <circle
                          cx={"230"}
                          cy={"204"}
                          r={"5"}
                          fill={"#1B5E3F"}
                          stroke={"#fff"}
                          strokeWidth={"2"}
                          data-native-key="report-15-2497"
                        ></circle>
                        <circle
                          cx={"446"}
                          cy={"204"}
                          r={"5"}
                          fill={"#86b59c"}
                          stroke={"#fff"}
                          strokeWidth={"2"}
                          data-native-key="report-15-2498"
                        ></circle>
                        <text
                          x={"458"}
                          y={"208"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-15-2499"
                        >
                          {ui.text("report-15-2500", "₹63,000 saved / unit")}
                        </text>
                      </g>
                    </svg>
                  </div>
                  <div
                    className={ui.className("report-15-2501", "rc-table")}
                    hidden={true}
                    data-native-key="report-15-2501"
                  >
                    <table data-native-key="report-15-2502">
                      <thead data-native-key="report-15-2503">
                        <tr
                          data-native-key="report-15-2504"
                          onClick={(event) => ui.activate("report-15-2504", event)}
                        >
                          <th
                            className={ui.className("report-15-2505", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Item"}
                            aria-sort={"none"}
                            data-native-key="report-15-2505"
                            onClick={(event) => ui.activate("report-15-2505", event)}
                          >
                            {ui.text("report-15-2506", "Item")}
                          </th>
                          <th
                            className={ui.className("report-15-2507", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by L1 ₹"}
                            aria-sort={"none"}
                            data-native-key="report-15-2507"
                            onClick={(event) => ui.activate("report-15-2507", event)}
                          >
                            {ui.text("report-15-2508", "L1 ₹")}
                          </th>
                          <th
                            className={ui.className("report-15-2509", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Highest ₹"}
                            aria-sort={"none"}
                            data-native-key="report-15-2509"
                            onClick={(event) => ui.activate("report-15-2509", event)}
                          >
                            {ui.text("report-15-2510", "Highest ₹")}
                          </th>
                          <th
                            className={ui.className("report-15-2511", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Spread"}
                            aria-sort={"none"}
                            data-native-key="report-15-2511"
                            onClick={(event) => ui.activate("report-15-2511", event)}
                          >
                            {ui.text("report-15-2512", "Spread")}
                          </th>
                        </tr>
                      </thead>
                      <tbody data-native-key="report-15-2513">
                        {ui.rows(
                          "report-15-2513",
                          <>
                            {ui.visible("report-15-2514") && (
                              <tr
                                data-native-key="report-15-2514"
                                onClick={(event) => ui.activate("report-15-2514", event)}
                              >
                                <td data-native-key="report-15-2515">
                                  {ui.text("report-15-2516", "Gas filter DN50")}
                                </td>
                                <td data-native-key="report-15-2517">
                                  {ui.text("report-15-2518", "18,400")}
                                </td>
                                <td data-native-key="report-15-2519">
                                  {ui.text("report-15-2520", "24,900")}
                                </td>
                                <td data-native-key="report-15-2521">{ui.text("report-15-2522", "+35 %")}</td>
                              </tr>
                            )}
                            {ui.visible("report-15-2523") && (
                              <tr
                                data-native-key="report-15-2523"
                                onClick={(event) => ui.activate("report-15-2523", event)}
                              >
                                <td data-native-key="report-15-2524">
                                  {ui.text("report-15-2525", "Ball valve DN50")}
                                </td>
                                <td data-native-key="report-15-2526">{ui.text("report-15-2527", "3,150")}</td>
                                <td data-native-key="report-15-2528">{ui.text("report-15-2529", "4,480")}</td>
                                <td data-native-key="report-15-2530">{ui.text("report-15-2531", "+42 %")}</td>
                              </tr>
                            )}
                            {ui.visible("report-15-2532") && (
                              <tr
                                data-native-key="report-15-2532"
                                onClick={(event) => ui.activate("report-15-2532", event)}
                              >
                                <td data-native-key="report-15-2533">
                                  {ui.text("report-15-2534", "Regulator 2 bar")}
                                </td>
                                <td data-native-key="report-15-2535">{ui.text("report-15-2536", "9,800")}</td>
                                <td data-native-key="report-15-2537">
                                  {ui.text("report-15-2538", "12,250")}
                                </td>
                                <td data-native-key="report-15-2539">{ui.text("report-15-2540", "+25 %")}</td>
                              </tr>
                            )}
                            {ui.visible("report-15-2541") && (
                              <tr
                                data-native-key="report-15-2541"
                                onClick={(event) => ui.activate("report-15-2541", event)}
                              >
                                <td data-native-key="report-15-2542">
                                  {ui.text("report-15-2543", "Gas train DN80")}
                                </td>
                                <td data-native-key="report-15-2544">
                                  {ui.text("report-15-2545", "1,68,000")}
                                </td>
                                <td data-native-key="report-15-2546">
                                  {ui.text("report-15-2547", "2,05,000")}
                                </td>
                                <td data-native-key="report-15-2548">{ui.text("report-15-2549", "+22 %")}</td>
                              </tr>
                            )}
                            {ui.visible("report-15-2550") && (
                              <tr
                                data-native-key="report-15-2550"
                                onClick={(event) => ui.activate("report-15-2550", event)}
                              >
                                <td data-native-key="report-15-2551">
                                  {ui.text("report-15-2552", 'MS pipe 1" C class (per m)')}
                                </td>
                                <td data-native-key="report-15-2553">{ui.text("report-15-2554", "268")}</td>
                                <td data-native-key="report-15-2555">{ui.text("report-15-2556", "331")}</td>
                                <td data-native-key="report-15-2557">{ui.text("report-15-2558", "+24 %")}</td>
                              </tr>
                            )}
                            {ui.visible("report-15-2559") && (
                              <tr
                                data-native-key="report-15-2559"
                                onClick={(event) => ui.activate("report-15-2559", event)}
                              >
                                <td data-native-key="report-15-2560">
                                  {ui.text("report-15-2561", "Vaporiser 150 kg/hr")}
                                </td>
                                <td data-native-key="report-15-2562">
                                  {ui.text("report-15-2563", "3,42,000")}
                                </td>
                                <td data-native-key="report-15-2564">
                                  {ui.text("report-15-2565", "4,05,000")}
                                </td>
                                <td data-native-key="report-15-2566">{ui.text("report-15-2567", "+18 %")}</td>
                              </tr>
                            )}
                          </>,
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
                {ui.text("report-15-2568", "\n  ")}
              </div>
              {ui.text("report-15-2569", "\n")}
              <div className={ui.className("report-15-2570", "rv")} data-native-key="report-15-2570">
                <div className={ui.className("report-15-2571", "rv-hero")} data-native-key="report-15-2571">
                  <button
                    type={"button"}
                    className={ui.className("report-15-2572", "rv-back")}
                    data-rv={"back"}
                    data-native-key="report-15-2572"
                    onClick={(event) => ui.activate("report-15-2572", event)}
                  >
                    {ui.text("report-15-2573", "‹ All reports")}
                  </button>
                  <div className={ui.className("report-15-2574", "rv-hrow")} data-native-key="report-15-2574">
                    <div
                      className={ui.className("report-15-2575", "rv-htxt")}
                      data-native-key="report-15-2575"
                    >
                      <span
                        className={ui.className("report-15-2576", "rv-no")}
                        data-native-key="report-15-2576"
                      >
                        {ui.text("report-15-2577", "REPORT 15")}
                      </span>
                      <h2
                        data-native-key="report-15-2578"
                        onClick={(event) => ui.fold("report-15-2578", event)}
                      >
                        {ui.text("report-15-2579", "Retail Business leads")}
                      </h2>
                      <p data-native-key="report-15-2580">
                        {ui.text(
                          "report-15-2581",
                          "Every retail lead, one row per cylinder line: existing brand and vendor, what they pay today, our offer, deal value and priority.",
                        )}
                      </p>
                    </div>
                    <div className={ui.className("report-15-2582", "rv-dl")} data-native-key="report-15-2582">
                      <button
                        type={"button"}
                        className={ui.className("report-15-2583", "x")}
                        data-rv={"xlsx"}
                        data-native-key="report-15-2583"
                        onClick={(event) => ui.activate("report-15-2583", event)}
                      >
                        {ui.text("report-15-2584", "⬇ Excel")}
                      </button>
                      <button
                        type={"button"}
                        className={ui.className("report-15-2585", "p")}
                        data-rv={"pdf"}
                        data-native-key="report-15-2585"
                        onClick={(event) => ui.activate("report-15-2585", event)}
                      >
                        {ui.text("report-15-2586", "⬇ PDF")}
                      </button>
                    </div>
                  </div>
                </div>
                <div
                  className={ui.className("report-15-2587", "card rv-ctl")}
                  data-native-key="report-15-2587"
                >
                  <label data-native-key="report-15-2588">
                    {ui.text("report-15-2589", "Owner")}
                    <select
                      className={ui.className("report-15-2590", "select")}
                      data-rvf={"owner"}
                      data-native-key="report-15-2590"
                      value={ui.value("report-15-2590", "")}
                      onChange={(event) => ui.change("report-15-2590", event.target.value, event)}
                    >
                      <option data-native-key="report-15-2591">{ui.text("report-15-2592", "All")}</option>
                      <option data-native-key="report-15-2593">{ui.text("report-15-2594", "Akshay")}</option>
                      <option data-native-key="report-15-2595">{ui.text("report-15-2596", "Dhiraj")}</option>
                      <option data-native-key="report-15-2597">
                        {ui.text("report-15-2598", "Naveen Kumar S")}
                      </option>
                      <option data-native-key="report-15-2599">
                        {ui.text("report-15-2600", "Ravi Kumar")}
                      </option>
                      <option data-native-key="report-15-2601">
                        {ui.text("report-15-2602", "Sneha Verma")}
                      </option>
                    </select>
                  </label>
                  <label data-native-key="report-15-2603">
                    {ui.text("report-15-2604", "Status")}
                    <select
                      className={ui.className("report-15-2605", "select")}
                      data-rvf={"status"}
                      data-native-key="report-15-2605"
                      value={ui.value("report-15-2605", "")}
                      onChange={(event) => ui.change("report-15-2605", event.target.value, event)}
                    >
                      <option data-native-key="report-15-2606">{ui.text("report-15-2607", "All")}</option>
                      <option data-native-key="report-15-2608">{ui.text("report-15-2609", "Open")}</option>
                      <option data-native-key="report-15-2610">
                        {ui.text("report-15-2611", "Supplying")}
                      </option>
                    </select>
                  </label>
                  <label data-native-key="report-15-2612">
                    {ui.text("report-15-2613", "Existing brand")}
                    <select
                      className={ui.className("report-15-2614", "select")}
                      data-rvf={"brand"}
                      data-native-key="report-15-2614"
                      value={ui.value("report-15-2614", "")}
                      onChange={(event) => ui.change("report-15-2614", event.target.value, event)}
                    >
                      <option data-native-key="report-15-2615">{ui.text("report-15-2616", "All")}</option>
                      <option data-native-key="report-15-2617">{ui.text("report-15-2618", "Bharat")}</option>
                      <option data-native-key="report-15-2619">{ui.text("report-15-2620", "Go Gas")}</option>
                      <option data-native-key="report-15-2621">{ui.text("report-15-2622", "HP")}</option>
                      <option data-native-key="report-15-2623">{ui.text("report-15-2624", "Indane")}</option>
                      <option data-native-key="report-15-2625">
                        {ui.text("report-15-2626", "Local refiller")}
                      </option>
                      <option data-native-key="report-15-2627">{ui.text("report-15-2628", "Pure")}</option>
                      <option data-native-key="report-15-2629">
                        {ui.text("report-15-2630", "Super Gas")}
                      </option>
                      <option data-native-key="report-15-2631">{ui.text("report-15-2632", "Total")}</option>
                    </select>
                  </label>
                  <button
                    type={"button"}
                    className={ui.className("report-15-2633", "btn")}
                    data-rv={"reset"}
                    data-native-key="report-15-2633"
                    onClick={(event) => ui.activate("report-15-2633", event)}
                  >
                    {ui.text("report-15-2634", "Reset")}
                  </button>
                  <div
                    className={ui.className("report-15-2635", "rv-scope")}
                    data-native-key="report-15-2635"
                  >
                    <b data-native-key="report-15-2636">
                      {ui.text("report-15-2637", "Status as on 03 Dec 2026 · not tied to a date")}
                    </b>
                    {ui.text("report-15-2638", " · No filters (everything) · 22 of 22 rows")}
                    <span
                      className={ui.className("report-15-2639", "rv-hint")}
                      data-native-key="report-15-2639"
                    >
                      {ui.text("report-15-2640", "Click any bar, slice or number to see the rows behind it")}
                    </span>
                  </div>
                </div>
                <div className={ui.className("report-15-2641", "rv-tiles")} data-native-key="report-15-2641">
                  <div
                    className={ui.className("report-15-2642", "rv-tile")}
                    data-kpi={"0"}
                    title={"Click to see the rows behind Retail leads"}
                    style={{ "--a": "#1B5E3F", "--t": "#E6F0EA" }}
                    data-native-key="report-15-2642"
                    onClick={(event) => ui.activate("report-15-2642", event)}
                  >
                    <div className={ui.className("report-15-2643", "l")} data-native-key="report-15-2643">
                      {ui.text("report-15-2644", "Retail leads")}
                    </div>
                    <div className={ui.className("report-15-2645", "v")} data-native-key="report-15-2645">
                      {ui.text("report-15-2646", "18")}
                    </div>
                    <div
                      className={ui.className("report-15-2647", "s")}
                      data-native-key="report-15-2647"
                    ></div>
                  </div>
                  <div
                    className={ui.className("report-15-2648", "rv-tile")}
                    data-kpi={"1"}
                    title={"Click to see the rows behind Open leads"}
                    style={{ "--a": "#C08A1E", "--t": "#FBF1DC" }}
                    data-native-key="report-15-2648"
                    onClick={(event) => ui.activate("report-15-2648", event)}
                  >
                    <div className={ui.className("report-15-2649", "l")} data-native-key="report-15-2649">
                      {ui.text("report-15-2650", "Open leads")}
                    </div>
                    <div className={ui.className("report-15-2651", "v")} data-native-key="report-15-2651">
                      {ui.text("report-15-2652", "10")}
                    </div>
                    <div
                      className={ui.className("report-15-2653", "s")}
                      data-native-key="report-15-2653"
                    ></div>
                  </div>
                  <div
                    className={ui.className("report-15-2654", "rv-tile")}
                    data-kpi={"2"}
                    title={"Click to see the rows behind Cylinders / month (open)"}
                    style={{ "--a": "#B5462B", "--t": "#F8E5DF" }}
                    data-native-key="report-15-2654"
                    onClick={(event) => ui.activate("report-15-2654", event)}
                  >
                    <div className={ui.className("report-15-2655", "l")} data-native-key="report-15-2655">
                      {ui.text("report-15-2656", "Cylinders / month (open)")}
                    </div>
                    <div className={ui.className("report-15-2657", "v")} data-native-key="report-15-2657">
                      {ui.text("report-15-2658", "3,642")}
                    </div>
                    <div
                      className={ui.className("report-15-2659", "s")}
                      data-native-key="report-15-2659"
                    ></div>
                  </div>
                  <div
                    className={ui.className("report-15-2660", "rv-tile")}
                    data-kpi={"3"}
                    title={"Click to see the rows behind Deal value / year (open)"}
                    style={{ "--a": "#23875A", "--t": "#E3F1E7" }}
                    data-native-key="report-15-2660"
                    onClick={(event) => ui.activate("report-15-2660", event)}
                  >
                    <div className={ui.className("report-15-2661", "l")} data-native-key="report-15-2661">
                      {ui.text("report-15-2662", "Deal value / year (open)")}
                    </div>
                    <div className={ui.className("report-15-2663", "v")} data-native-key="report-15-2663">
                      {ui.text("report-15-2664", "₹13.91 Cr")}
                    </div>
                    <div
                      className={ui.className("report-15-2665", "s")}
                      data-native-key="report-15-2665"
                    ></div>
                  </div>
                  <div
                    className={ui.className("report-15-2666", "rv-tile")}
                    data-kpi={"4"}
                    title={"Click to see the rows behind Supplying · cylinders / month"}
                    style={{ "--a": "#6B4E8C", "--t": "#EEE8F3" }}
                    data-native-key="report-15-2666"
                    onClick={(event) => ui.activate("report-15-2666", event)}
                  >
                    <div className={ui.className("report-15-2667", "l")} data-native-key="report-15-2667">
                      {ui.text("report-15-2668", "Supplying · cylinders / month")}
                    </div>
                    <div className={ui.className("report-15-2669", "v")} data-native-key="report-15-2669">
                      {ui.text("report-15-2670", "238")}
                    </div>
                    <div
                      className={ui.className("report-15-2671", "s")}
                      data-native-key="report-15-2671"
                    ></div>
                  </div>
                  <div
                    className={ui.className("report-15-2672", "rv-tile")}
                    data-kpi={"5"}
                    title={"Click to see the rows behind High priority leads"}
                    style={{ "--a": "#2E7D74", "--t": "#E2F0EE" }}
                    data-native-key="report-15-2672"
                    onClick={(event) => ui.activate("report-15-2672", event)}
                  >
                    <div className={ui.className("report-15-2673", "l")} data-native-key="report-15-2673">
                      {ui.text("report-15-2674", "High priority leads")}
                    </div>
                    <div className={ui.className("report-15-2675", "v")} data-native-key="report-15-2675">
                      {ui.text("report-15-2676", "1")}
                    </div>
                    <div
                      className={ui.className("report-15-2677", "s")}
                      data-native-key="report-15-2677"
                    ></div>
                  </div>
                </div>
                <div className={ui.className("report-15-2678", "rv-bd")} data-native-key="report-15-2678">
                  <div
                    className={ui.className("report-15-2679", "rv-card")}
                    style={{ "--a": "#1B5E3F" }}
                    data-native-key="report-15-2679"
                  >
                    <h4
                      data-native-key="report-15-2680"
                      onClick={(event) => ui.fold("report-15-2680", event)}
                    >
                      {ui.text("report-15-2681", "Cylinders a month by existing brand")}
                    </h4>
                    <div className={ui.className("report-15-2682", "sub")} data-native-key="report-15-2682">
                      {ui.text("report-15-2683", "Whose customers we are winning")}
                    </div>
                    <svg
                      viewBox={"0 0 560 212"}
                      width={"100%"}
                      role={"img"}
                      style={{ display: "block", fontFamily: "inherit", overflow: "visible" }}
                      data-native-key="report-15-2684"
                      onClick={(event) => ui.activate("report-15-2684", event)}
                    >
                      <g
                        className={ui.className("report-15-2685", "dd")}
                        data-dd={"0"}
                        data-cat={"Bharat"}
                        data-native-key="report-15-2685"
                        onClick={(event) => ui.activate("report-15-2685", event)}
                      >
                        <rect
                          x={"0"}
                          y={"4"}
                          width={"560"}
                          height={"24"}
                          fill={"transparent"}
                          data-native-key="report-15-2686"
                        ></rect>
                        <rect
                          x={"180"}
                          y={"7"}
                          width={"284"}
                          height={"16"}
                          rx={"4"}
                          fill={"#F4F1EA"}
                          data-native-key="report-15-2687"
                        ></rect>
                        <text
                          x={"0"}
                          y={"19"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-15-2688"
                        >
                          {ui.text("report-15-2689", "Bharat")}
                        </text>
                        <text
                          x={"560"}
                          y={"19"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"end"}
                          fontWeight={"700"}
                          data-native-key="report-15-2690"
                        >
                          {ui.text("report-15-2691", "1,240")}
                        </text>
                      </g>
                      <rect
                        className={ui.className("report-15-2692", "dd")}
                        data-dd={"0"}
                        data-cat={"Bharat"}
                        x={"180"}
                        y={"7"}
                        width={"284"}
                        height={"16"}
                        rx={"4"}
                        fill={"#1B5E3F"}
                        data-native-key="report-15-2692"
                        onClick={(event) => ui.activate("report-15-2692", event)}
                      ></rect>
                      <g
                        className={ui.className("report-15-2694", "dd")}
                        data-dd={"0"}
                        data-cat={"Go Gas"}
                        data-native-key="report-15-2694"
                        onClick={(event) => ui.activate("report-15-2694", event)}
                      >
                        <rect
                          x={"0"}
                          y={"30"}
                          width={"560"}
                          height={"24"}
                          fill={"transparent"}
                          data-native-key="report-15-2695"
                        ></rect>
                        <rect
                          x={"180"}
                          y={"33"}
                          width={"284"}
                          height={"16"}
                          rx={"4"}
                          fill={"#F4F1EA"}
                          data-native-key="report-15-2696"
                        ></rect>
                        <text
                          x={"0"}
                          y={"45"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-15-2697"
                        >
                          {ui.text("report-15-2698", "Go Gas")}
                        </text>
                        <text
                          x={"560"}
                          y={"45"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"end"}
                          fontWeight={"700"}
                          data-native-key="report-15-2699"
                        >
                          {ui.text("report-15-2700", "990")}
                        </text>
                      </g>
                      <rect
                        className={ui.className("report-15-2701", "dd")}
                        data-dd={"0"}
                        data-cat={"Go Gas"}
                        x={"180"}
                        y={"33"}
                        width={"226.74193548387095"}
                        height={"16"}
                        rx={"4"}
                        fill={"#1B5E3F"}
                        data-native-key="report-15-2701"
                        onClick={(event) => ui.activate("report-15-2701", event)}
                      ></rect>
                      <g
                        className={ui.className("report-15-2703", "dd")}
                        data-dd={"0"}
                        data-cat={"Indane"}
                        data-native-key="report-15-2703"
                        onClick={(event) => ui.activate("report-15-2703", event)}
                      >
                        <rect
                          x={"0"}
                          y={"56"}
                          width={"560"}
                          height={"24"}
                          fill={"transparent"}
                          data-native-key="report-15-2704"
                        ></rect>
                        <rect
                          x={"180"}
                          y={"59"}
                          width={"284"}
                          height={"16"}
                          rx={"4"}
                          fill={"#F4F1EA"}
                          data-native-key="report-15-2705"
                        ></rect>
                        <text
                          x={"0"}
                          y={"71"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-15-2706"
                        >
                          {ui.text("report-15-2707", "Indane")}
                        </text>
                        <text
                          x={"560"}
                          y={"71"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"end"}
                          fontWeight={"700"}
                          data-native-key="report-15-2708"
                        >
                          {ui.text("report-15-2709", "894")}
                        </text>
                      </g>
                      <rect
                        className={ui.className("report-15-2710", "dd")}
                        data-dd={"0"}
                        data-cat={"Indane"}
                        x={"180"}
                        y={"59"}
                        width={"204.75483870967741"}
                        height={"16"}
                        rx={"4"}
                        fill={"#1B5E3F"}
                        data-native-key="report-15-2710"
                        onClick={(event) => ui.activate("report-15-2710", event)}
                      ></rect>
                      <g
                        className={ui.className("report-15-2712", "dd")}
                        data-dd={"0"}
                        data-cat={"HP"}
                        data-native-key="report-15-2712"
                        onClick={(event) => ui.activate("report-15-2712", event)}
                      >
                        <rect
                          x={"0"}
                          y={"82"}
                          width={"560"}
                          height={"24"}
                          fill={"transparent"}
                          data-native-key="report-15-2713"
                        ></rect>
                        <rect
                          x={"180"}
                          y={"85"}
                          width={"284"}
                          height={"16"}
                          rx={"4"}
                          fill={"#F4F1EA"}
                          data-native-key="report-15-2714"
                        ></rect>
                        <text
                          x={"0"}
                          y={"97"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-15-2715"
                        >
                          {ui.text("report-15-2716", "HP")}
                        </text>
                        <text
                          x={"560"}
                          y={"97"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"end"}
                          fontWeight={"700"}
                          data-native-key="report-15-2717"
                        >
                          {ui.text("report-15-2718", "534")}
                        </text>
                      </g>
                      <rect
                        className={ui.className("report-15-2719", "dd")}
                        data-dd={"0"}
                        data-cat={"HP"}
                        x={"180"}
                        y={"85"}
                        width={"122.30322580645162"}
                        height={"16"}
                        rx={"4"}
                        fill={"#1B5E3F"}
                        data-native-key="report-15-2719"
                        onClick={(event) => ui.activate("report-15-2719", event)}
                      ></rect>
                      <g
                        className={ui.className("report-15-2721", "dd")}
                        data-dd={"0"}
                        data-cat={"Local refiller"}
                        data-native-key="report-15-2721"
                        onClick={(event) => ui.activate("report-15-2721", event)}
                      >
                        <rect
                          x={"0"}
                          y={"108"}
                          width={"560"}
                          height={"24"}
                          fill={"transparent"}
                          data-native-key="report-15-2722"
                        ></rect>
                        <rect
                          x={"180"}
                          y={"111"}
                          width={"284"}
                          height={"16"}
                          rx={"4"}
                          fill={"#F4F1EA"}
                          data-native-key="report-15-2723"
                        ></rect>
                        <text
                          x={"0"}
                          y={"123"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-15-2724"
                        >
                          {ui.text("report-15-2725", "Local refiller")}
                        </text>
                        <text
                          x={"560"}
                          y={"123"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"end"}
                          fontWeight={"700"}
                          data-native-key="report-15-2726"
                        >
                          {ui.text("report-15-2727", "134")}
                        </text>
                      </g>
                      <rect
                        className={ui.className("report-15-2728", "dd")}
                        data-dd={"0"}
                        data-cat={"Local refiller"}
                        x={"180"}
                        y={"111"}
                        width={"30.690322580645162"}
                        height={"16"}
                        rx={"4"}
                        fill={"#1B5E3F"}
                        data-native-key="report-15-2728"
                        onClick={(event) => ui.activate("report-15-2728", event)}
                      ></rect>
                      <g
                        className={ui.className("report-15-2730", "dd")}
                        data-dd={"0"}
                        data-cat={"Pure"}
                        data-native-key="report-15-2730"
                        onClick={(event) => ui.activate("report-15-2730", event)}
                      >
                        <rect
                          x={"0"}
                          y={"134"}
                          width={"560"}
                          height={"24"}
                          fill={"transparent"}
                          data-native-key="report-15-2731"
                        ></rect>
                        <rect
                          x={"180"}
                          y={"137"}
                          width={"284"}
                          height={"16"}
                          rx={"4"}
                          fill={"#F4F1EA"}
                          data-native-key="report-15-2732"
                        ></rect>
                        <text
                          x={"0"}
                          y={"149"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-15-2733"
                        >
                          {ui.text("report-15-2734", "Pure")}
                        </text>
                        <text
                          x={"560"}
                          y={"149"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"end"}
                          fontWeight={"700"}
                          data-native-key="report-15-2735"
                        >
                          {ui.text("report-15-2736", "30")}
                        </text>
                      </g>
                      <rect
                        className={ui.className("report-15-2737", "dd")}
                        data-dd={"0"}
                        data-cat={"Pure"}
                        x={"180"}
                        y={"137"}
                        width={"6.870967741935484"}
                        height={"16"}
                        rx={"4"}
                        fill={"#1B5E3F"}
                        data-native-key="report-15-2737"
                        onClick={(event) => ui.activate("report-15-2737", event)}
                      ></rect>
                      <g
                        className={ui.className("report-15-2739", "dd")}
                        data-dd={"0"}
                        data-cat={"Total"}
                        data-native-key="report-15-2739"
                        onClick={(event) => ui.activate("report-15-2739", event)}
                      >
                        <rect
                          x={"0"}
                          y={"160"}
                          width={"560"}
                          height={"24"}
                          fill={"transparent"}
                          data-native-key="report-15-2740"
                        ></rect>
                        <rect
                          x={"180"}
                          y={"163"}
                          width={"284"}
                          height={"16"}
                          rx={"4"}
                          fill={"#F4F1EA"}
                          data-native-key="report-15-2741"
                        ></rect>
                        <text
                          x={"0"}
                          y={"175"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-15-2742"
                        >
                          {ui.text("report-15-2743", "Total")}
                        </text>
                        <text
                          x={"560"}
                          y={"175"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"end"}
                          fontWeight={"700"}
                          data-native-key="report-15-2744"
                        >
                          {ui.text("report-15-2745", "30")}
                        </text>
                      </g>
                      <rect
                        className={ui.className("report-15-2746", "dd")}
                        data-dd={"0"}
                        data-cat={"Total"}
                        x={"180"}
                        y={"163"}
                        width={"6.870967741935484"}
                        height={"16"}
                        rx={"4"}
                        fill={"#1B5E3F"}
                        data-native-key="report-15-2746"
                        onClick={(event) => ui.activate("report-15-2746", event)}
                      ></rect>
                      <g
                        className={ui.className("report-15-2748", "dd")}
                        data-dd={"0"}
                        data-cat={"Super Gas"}
                        data-native-key="report-15-2748"
                        onClick={(event) => ui.activate("report-15-2748", event)}
                      >
                        <rect
                          x={"0"}
                          y={"186"}
                          width={"560"}
                          height={"24"}
                          fill={"transparent"}
                          data-native-key="report-15-2749"
                        ></rect>
                        <rect
                          x={"180"}
                          y={"189"}
                          width={"284"}
                          height={"16"}
                          rx={"4"}
                          fill={"#F4F1EA"}
                          data-native-key="report-15-2750"
                        ></rect>
                        <text
                          x={"0"}
                          y={"201"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-15-2751"
                        >
                          {ui.text("report-15-2752", "Super Gas")}
                        </text>
                        <text
                          x={"560"}
                          y={"201"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"end"}
                          fontWeight={"700"}
                          data-native-key="report-15-2753"
                        >
                          {ui.text("report-15-2754", "28")}
                        </text>
                      </g>
                      <rect
                        className={ui.className("report-15-2755", "dd")}
                        data-dd={"0"}
                        data-cat={"Super Gas"}
                        x={"180"}
                        y={"189"}
                        width={"6.412903225806451"}
                        height={"16"}
                        rx={"4"}
                        fill={"#1B5E3F"}
                        data-native-key="report-15-2755"
                        onClick={(event) => ui.activate("report-15-2755", event)}
                      ></rect>
                    </svg>
                  </div>
                  <div
                    className={ui.className("report-15-2757", "rv-card")}
                    style={{ "--a": "#C08A1E" }}
                    data-native-key="report-15-2757"
                  >
                    <h4
                      data-native-key="report-15-2758"
                      onClick={(event) => ui.fold("report-15-2758", event)}
                    >
                      {ui.text("report-15-2759", "Cylinders a month by type")}
                    </h4>
                    <div className={ui.className("report-15-2760", "sub")} data-native-key="report-15-2760">
                      {ui.text("report-15-2761", "Total cylinders / month")}
                    </div>
                    <svg
                      viewBox={"0 0 560 230"}
                      width={"100%"}
                      role={"img"}
                      style={{ display: "block", fontFamily: "inherit", overflow: "visible" }}
                      data-native-key="report-15-2762"
                      onClick={(event) => ui.activate("report-15-2762", event)}
                    >
                      <line
                        x1={"46"}
                        x2={"552"}
                        y1={"200"}
                        y2={"200"}
                        stroke={"#ECE6D8"}
                        data-native-key="report-15-2763"
                      ></line>
                      <text
                        x={"40"}
                        y={"204"}
                        fontSize={"10"}
                        fill={"#5E6A63"}
                        textAnchor={"end"}
                        data-native-key="report-15-2764"
                      >
                        {ui.text("report-15-2765", "0")}
                      </text>
                      <line
                        x1={"46"}
                        x2={"552"}
                        y1={"155.5"}
                        y2={"155.5"}
                        stroke={"#ECE6D8"}
                        data-native-key="report-15-2766"
                      ></line>
                      <text
                        x={"40"}
                        y={"159.5"}
                        fontSize={"10"}
                        fill={"#5E6A63"}
                        textAnchor={"end"}
                        data-native-key="report-15-2767"
                      >
                        {ui.text("report-15-2768", "625")}
                      </text>
                      <line
                        x1={"46"}
                        x2={"552"}
                        y1={"111"}
                        y2={"111"}
                        stroke={"#ECE6D8"}
                        data-native-key="report-15-2769"
                      ></line>
                      <text
                        x={"40"}
                        y={"115"}
                        fontSize={"10"}
                        fill={"#5E6A63"}
                        textAnchor={"end"}
                        data-native-key="report-15-2770"
                      >
                        {ui.text("report-15-2771", "1,250")}
                      </text>
                      <line
                        x1={"46"}
                        x2={"552"}
                        y1={"66.5"}
                        y2={"66.5"}
                        stroke={"#ECE6D8"}
                        data-native-key="report-15-2772"
                      ></line>
                      <text
                        x={"40"}
                        y={"70.5"}
                        fontSize={"10"}
                        fill={"#5E6A63"}
                        textAnchor={"end"}
                        data-native-key="report-15-2773"
                      >
                        {ui.text("report-15-2774", "1,875")}
                      </text>
                      <line
                        x1={"46"}
                        x2={"552"}
                        y1={"22"}
                        y2={"22"}
                        stroke={"#ECE6D8"}
                        data-native-key="report-15-2775"
                      ></line>
                      <text
                        x={"40"}
                        y={"26"}
                        fontSize={"10"}
                        fill={"#5E6A63"}
                        textAnchor={"end"}
                        data-native-key="report-15-2776"
                      >
                        {ui.text("report-15-2777", "2,500")}
                      </text>
                      <g
                        className={ui.className("report-15-2778", "dd")}
                        data-dd={"1"}
                        data-cat={"19 kg"}
                        data-native-key="report-15-2778"
                        onClick={(event) => ui.activate("report-15-2778", event)}
                      >
                        <rect
                          x={"46"}
                          y={"22"}
                          width={"253"}
                          height={"208"}
                          fill={"transparent"}
                          data-native-key="report-15-2779"
                        ></rect>
                        <text
                          x={"172.5"}
                          y={"220"}
                          fontSize={"10"}
                          fill={"#5E6A63"}
                          textAnchor={"middle"}
                          data-native-key="report-15-2780"
                        >
                          {ui.text("report-15-2781", "19 kg")}
                        </text>
                      </g>
                      <rect
                        className={ui.className("report-15-2782", "dd")}
                        data-dd={"1"}
                        data-cat={"19 kg"}
                        x={"155.5"}
                        y={"82.2352"}
                        width={"34"}
                        height={"117.7648"}
                        rx={"3"}
                        fill={"#C08A1E"}
                        data-native-key="report-15-2782"
                        onClick={(event) => ui.activate("report-15-2782", event)}
                      ></rect>
                      <g
                        className={ui.className("report-15-2784", "dd")}
                        data-dd={"1"}
                        data-cat={"19 kg"}
                        data-native-key="report-15-2784"
                        onClick={(event) => ui.activate("report-15-2784", event)}
                      >
                        <text
                          x={"172.5"}
                          y={"77.2352"}
                          fontSize={"10.5"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"700"}
                          data-native-key="report-15-2785"
                        >
                          {ui.text("report-15-2786", "1,654")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-15-2787", "dd")}
                        data-dd={"1"}
                        data-cat={"47.5 kg"}
                        data-native-key="report-15-2787"
                        onClick={(event) => ui.activate("report-15-2787", event)}
                      >
                        <rect
                          x={"299"}
                          y={"22"}
                          width={"253"}
                          height={"208"}
                          fill={"transparent"}
                          data-native-key="report-15-2788"
                        ></rect>
                        <text
                          x={"425.5"}
                          y={"220"}
                          fontSize={"10"}
                          fill={"#5E6A63"}
                          textAnchor={"middle"}
                          data-native-key="report-15-2789"
                        >
                          {ui.text("report-15-2790", "47.5 kg")}
                        </text>
                      </g>
                      <rect
                        className={ui.className("report-15-2791", "dd")}
                        data-dd={"1"}
                        data-cat={"47.5 kg"}
                        x={"408.5"}
                        y={"41.50880000000001"}
                        width={"34"}
                        height={"158.4912"}
                        rx={"3"}
                        fill={"#C08A1E"}
                        data-native-key="report-15-2791"
                        onClick={(event) => ui.activate("report-15-2791", event)}
                      ></rect>
                      <g
                        className={ui.className("report-15-2793", "dd")}
                        data-dd={"1"}
                        data-cat={"47.5 kg"}
                        data-native-key="report-15-2793"
                        onClick={(event) => ui.activate("report-15-2793", event)}
                      >
                        <text
                          x={"425.5"}
                          y={"36.50880000000001"}
                          fontSize={"10.5"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"700"}
                          data-native-key="report-15-2794"
                        >
                          {ui.text("report-15-2795", "2,226")}
                        </text>
                      </g>
                    </svg>
                  </div>
                  <div
                    className={ui.className("report-15-2796", "rv-card")}
                    style={{ "--a": "#B5462B" }}
                    data-native-key="report-15-2796"
                  >
                    <h4
                      data-native-key="report-15-2797"
                      onClick={(event) => ui.fold("report-15-2797", event)}
                    >
                      {ui.text("report-15-2798", "Deal value a year by stage")}
                    </h4>
                    <div className={ui.className("report-15-2799", "sub")} data-native-key="report-15-2799">
                      {ui.text("report-15-2800", "Cylinders × our price × 12")}
                    </div>
                    <svg
                      viewBox={"0 0 560 230"}
                      width={"100%"}
                      role={"img"}
                      style={{ display: "block", fontFamily: "inherit", overflow: "visible" }}
                      data-native-key="report-15-2801"
                      onClick={(event) => ui.activate("report-15-2801", event)}
                    >
                      <line
                        x1={"46"}
                        x2={"552"}
                        y1={"200"}
                        y2={"200"}
                        stroke={"#ECE6D8"}
                        data-native-key="report-15-2802"
                      ></line>
                      <text
                        x={"40"}
                        y={"204"}
                        fontSize={"10"}
                        fill={"#5E6A63"}
                        textAnchor={"end"}
                        data-native-key="report-15-2803"
                      >
                        {ui.text("report-15-2804", "₹0")}
                      </text>
                      <line
                        x1={"46"}
                        x2={"552"}
                        y1={"155.5"}
                        y2={"155.5"}
                        stroke={"#ECE6D8"}
                        data-native-key="report-15-2805"
                      ></line>
                      <text
                        x={"40"}
                        y={"159.5"}
                        fontSize={"10"}
                        fill={"#5E6A63"}
                        textAnchor={"end"}
                        data-native-key="report-15-2806"
                      >
                        {ui.text("report-15-2807", "₹2.5Cr")}
                      </text>
                      <line
                        x1={"46"}
                        x2={"552"}
                        y1={"111"}
                        y2={"111"}
                        stroke={"#ECE6D8"}
                        data-native-key="report-15-2808"
                      ></line>
                      <text
                        x={"40"}
                        y={"115"}
                        fontSize={"10"}
                        fill={"#5E6A63"}
                        textAnchor={"end"}
                        data-native-key="report-15-2809"
                      >
                        {ui.text("report-15-2810", "₹5.0Cr")}
                      </text>
                      <line
                        x1={"46"}
                        x2={"552"}
                        y1={"66.5"}
                        y2={"66.5"}
                        stroke={"#ECE6D8"}
                        data-native-key="report-15-2811"
                      ></line>
                      <text
                        x={"40"}
                        y={"70.5"}
                        fontSize={"10"}
                        fill={"#5E6A63"}
                        textAnchor={"end"}
                        data-native-key="report-15-2812"
                      >
                        {ui.text("report-15-2813", "₹7.5Cr")}
                      </text>
                      <line
                        x1={"46"}
                        x2={"552"}
                        y1={"22"}
                        y2={"22"}
                        stroke={"#ECE6D8"}
                        data-native-key="report-15-2814"
                      ></line>
                      <text
                        x={"40"}
                        y={"26"}
                        fontSize={"10"}
                        fill={"#5E6A63"}
                        textAnchor={"end"}
                        data-native-key="report-15-2815"
                      >
                        {ui.text("report-15-2816", "₹10.0Cr")}
                      </text>
                      <g
                        className={ui.className("report-15-2817", "dd")}
                        data-dd={"2"}
                        data-cat={"New"}
                        data-native-key="report-15-2817"
                        onClick={(event) => ui.activate("report-15-2817", event)}
                      >
                        <rect
                          x={"46"}
                          y={"22"}
                          width={"72.28571428571429"}
                          height={"208"}
                          fill={"transparent"}
                          data-native-key="report-15-2818"
                        ></rect>
                        <text
                          x={"82.14285714285714"}
                          y={"220"}
                          fontSize={"10"}
                          fill={"#5E6A63"}
                          textAnchor={"middle"}
                          data-native-key="report-15-2819"
                        >
                          {ui.text("report-15-2820", "New")}
                        </text>
                      </g>
                      <rect
                        className={ui.className("report-15-2821", "dd")}
                        data-dd={"2"}
                        data-cat={"New"}
                        x={"65.14285714285714"}
                        y={"199.7112128"}
                        width={"34"}
                        height={"0.2887872"}
                        rx={"3"}
                        fill={"#B5462B"}
                        data-native-key="report-15-2821"
                        onClick={(event) => ui.activate("report-15-2821", event)}
                      ></rect>
                      <g
                        className={ui.className("report-15-2823", "dd")}
                        data-dd={"2"}
                        data-cat={"New"}
                        data-native-key="report-15-2823"
                        onClick={(event) => ui.activate("report-15-2823", event)}
                      >
                        <text
                          x={"82.14285714285714"}
                          y={"194.7112128"}
                          fontSize={"10.5"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"700"}
                          data-native-key="report-15-2824"
                        >
                          {ui.text("report-15-2825", "₹1.6L")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-15-2826", "dd")}
                        data-dd={"2"}
                        data-cat={"Contacted"}
                        data-native-key="report-15-2826"
                        onClick={(event) => ui.activate("report-15-2826", event)}
                      >
                        <rect
                          x={"118.28571428571429"}
                          y={"22"}
                          width={"72.28571428571429"}
                          height={"208"}
                          fill={"transparent"}
                          data-native-key="report-15-2827"
                        ></rect>
                        <text
                          x={"154.42857142857144"}
                          y={"220"}
                          fontSize={"10"}
                          fill={"#5E6A63"}
                          textAnchor={"middle"}
                          data-native-key="report-15-2828"
                        >
                          {ui.text("report-15-2829", "Contacted")}
                        </text>
                      </g>
                      <rect
                        className={ui.className("report-15-2830", "dd")}
                        data-dd={"2"}
                        data-cat={"Contacted"}
                        x={"137.42857142857144"}
                        y={"199.105016"}
                        width={"34"}
                        height={"0.8949840000000001"}
                        rx={"3"}
                        fill={"#B5462B"}
                        data-native-key="report-15-2830"
                        onClick={(event) => ui.activate("report-15-2830", event)}
                      ></rect>
                      <g
                        className={ui.className("report-15-2832", "dd")}
                        data-dd={"2"}
                        data-cat={"Contacted"}
                        data-native-key="report-15-2832"
                        onClick={(event) => ui.activate("report-15-2832", event)}
                      >
                        <text
                          x={"154.42857142857144"}
                          y={"194.105016"}
                          fontSize={"10.5"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"700"}
                          data-native-key="report-15-2833"
                        >
                          {ui.text("report-15-2834", "₹5.0L")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-15-2835", "dd")}
                        data-dd={"2"}
                        data-cat={"Qualified"}
                        data-native-key="report-15-2835"
                        onClick={(event) => ui.activate("report-15-2835", event)}
                      >
                        <rect
                          x={"190.57142857142858"}
                          y={"22"}
                          width={"72.28571428571429"}
                          height={"208"}
                          fill={"transparent"}
                          data-native-key="report-15-2836"
                        ></rect>
                        <text
                          x={"226.71428571428572"}
                          y={"220"}
                          fontSize={"10"}
                          fill={"#5E6A63"}
                          textAnchor={"middle"}
                          data-native-key="report-15-2837"
                        >
                          {ui.text("report-15-2838", "Qualified")}
                        </text>
                      </g>
                      <rect
                        className={ui.className("report-15-2839", "dd")}
                        data-dd={"2"}
                        data-cat={"Qualified"}
                        x={"209.71428571428572"}
                        y={"156.4828448"}
                        width={"34"}
                        height={"43.517155200000005"}
                        rx={"3"}
                        fill={"#B5462B"}
                        data-native-key="report-15-2839"
                        onClick={(event) => ui.activate("report-15-2839", event)}
                      ></rect>
                      <g
                        className={ui.className("report-15-2841", "dd")}
                        data-dd={"2"}
                        data-cat={"Qualified"}
                        data-native-key="report-15-2841"
                        onClick={(event) => ui.activate("report-15-2841", event)}
                      >
                        <text
                          x={"226.71428571428572"}
                          y={"151.4828448"}
                          fontSize={"10.5"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"700"}
                          data-native-key="report-15-2842"
                        >
                          {ui.text("report-15-2843", "₹2.4Cr")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-15-2844", "dd")}
                        data-dd={"2"}
                        data-cat={"Site Survey"}
                        data-native-key="report-15-2844"
                        onClick={(event) => ui.activate("report-15-2844", event)}
                      >
                        <rect
                          x={"262.8571428571429"}
                          y={"22"}
                          width={"72.28571428571429"}
                          height={"208"}
                          fill={"transparent"}
                          data-native-key="report-15-2845"
                        ></rect>
                        <text
                          x={"299.00000000000006"}
                          y={"220"}
                          fontSize={"10"}
                          fill={"#5E6A63"}
                          textAnchor={"middle"}
                          data-native-key="report-15-2846"
                        >
                          {ui.text("report-15-2847", "Site Survey")}
                        </text>
                      </g>
                      <rect
                        className={ui.className("report-15-2848", "dd")}
                        data-dd={"2"}
                        data-cat={"Site Survey"}
                        x={"282.00000000000006"}
                        y={"197.6730416"}
                        width={"34"}
                        height={"2.3269584"}
                        rx={"3"}
                        fill={"#B5462B"}
                        data-native-key="report-15-2848"
                        onClick={(event) => ui.activate("report-15-2848", event)}
                      ></rect>
                      <g
                        className={ui.className("report-15-2850", "dd")}
                        data-dd={"2"}
                        data-cat={"Site Survey"}
                        data-native-key="report-15-2850"
                        onClick={(event) => ui.activate("report-15-2850", event)}
                      >
                        <text
                          x={"299.00000000000006"}
                          y={"192.6730416"}
                          fontSize={"10.5"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"700"}
                          data-native-key="report-15-2851"
                        >
                          {ui.text("report-15-2852", "₹13.1L")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-15-2853", "dd")}
                        data-dd={"2"}
                        data-cat={"Proposal Sent"}
                        data-native-key="report-15-2853"
                        onClick={(event) => ui.activate("report-15-2853", event)}
                      >
                        <rect
                          x={"335.14285714285717"}
                          y={"22"}
                          width={"72.28571428571429"}
                          height={"208"}
                          fill={"transparent"}
                          data-native-key="report-15-2854"
                        ></rect>
                        <text
                          x={"371.28571428571433"}
                          y={"220"}
                          fontSize={"10"}
                          fill={"#5E6A63"}
                          textAnchor={"middle"}
                          data-native-key="report-15-2855"
                        >
                          {ui.text("report-15-2856", "Proposal Se…")}
                        </text>
                      </g>
                      <rect
                        className={ui.className("report-15-2857", "dd")}
                        data-dd={"2"}
                        data-cat={"Proposal Sent"}
                        x={"354.28571428571433"}
                        y={"127.3272992"}
                        width={"34"}
                        height={"72.6727008"}
                        rx={"3"}
                        fill={"#B5462B"}
                        data-native-key="report-15-2857"
                        onClick={(event) => ui.activate("report-15-2857", event)}
                      ></rect>
                      <g
                        className={ui.className("report-15-2859", "dd")}
                        data-dd={"2"}
                        data-cat={"Proposal Sent"}
                        data-native-key="report-15-2859"
                        onClick={(event) => ui.activate("report-15-2859", event)}
                      >
                        <text
                          x={"371.28571428571433"}
                          y={"122.3272992"}
                          fontSize={"10.5"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"700"}
                          data-native-key="report-15-2860"
                        >
                          {ui.text("report-15-2861", "₹4.1Cr")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-15-2862", "dd")}
                        data-dd={"2"}
                        data-cat={"Negotiation"}
                        data-native-key="report-15-2862"
                        onClick={(event) => ui.activate("report-15-2862", event)}
                      >
                        <rect
                          x={"407.42857142857144"}
                          y={"22"}
                          width={"72.28571428571429"}
                          height={"208"}
                          fill={"transparent"}
                          data-native-key="report-15-2863"
                        ></rect>
                        <text
                          x={"443.5714285714286"}
                          y={"220"}
                          fontSize={"10"}
                          fill={"#5E6A63"}
                          textAnchor={"middle"}
                          data-native-key="report-15-2864"
                        >
                          {ui.text("report-15-2865", "Negotiation")}
                        </text>
                      </g>
                      <rect
                        className={ui.className("report-15-2866", "dd")}
                        data-dd={"2"}
                        data-cat={"Negotiation"}
                        x={"426.5714285714286"}
                        y={"72.13861279999999"}
                        width={"34"}
                        height={"127.86138720000001"}
                        rx={"3"}
                        fill={"#B5462B"}
                        data-native-key="report-15-2866"
                        onClick={(event) => ui.activate("report-15-2866", event)}
                      ></rect>
                      <g
                        className={ui.className("report-15-2868", "dd")}
                        data-dd={"2"}
                        data-cat={"Negotiation"}
                        data-native-key="report-15-2868"
                        onClick={(event) => ui.activate("report-15-2868", event)}
                      >
                        <text
                          x={"443.5714285714286"}
                          y={"67.13861279999999"}
                          fontSize={"10.5"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"700"}
                          data-native-key="report-15-2869"
                        >
                          {ui.text("report-15-2870", "₹7.2Cr")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-15-2871", "dd")}
                        data-dd={"2"}
                        data-cat={"Won"}
                        data-native-key="report-15-2871"
                        onClick={(event) => ui.activate("report-15-2871", event)}
                      >
                        <rect
                          x={"479.7142857142858"}
                          y={"22"}
                          width={"72.28571428571429"}
                          height={"208"}
                          fill={"transparent"}
                          data-native-key="report-15-2872"
                        ></rect>
                        <text
                          x={"515.8571428571429"}
                          y={"220"}
                          fontSize={"10"}
                          fill={"#5E6A63"}
                          textAnchor={"middle"}
                          data-native-key="report-15-2873"
                        >
                          {ui.text("report-15-2874", "Won")}
                        </text>
                      </g>
                      <rect
                        className={ui.className("report-15-2875", "dd")}
                        data-dd={"2"}
                        data-cat={"Won"}
                        x={"498.85714285714295"}
                        y={"188.6317808"}
                        width={"34"}
                        height={"11.3682192"}
                        rx={"3"}
                        fill={"#2E8B57"}
                        data-native-key="report-15-2875"
                        onClick={(event) => ui.activate("report-15-2875", event)}
                      ></rect>
                      <g
                        className={ui.className("report-15-2877", "dd")}
                        data-dd={"2"}
                        data-cat={"Won"}
                        data-native-key="report-15-2877"
                        onClick={(event) => ui.activate("report-15-2877", event)}
                      >
                        <text
                          x={"515.8571428571429"}
                          y={"183.6317808"}
                          fontSize={"10.5"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"700"}
                          data-native-key="report-15-2878"
                        >
                          {ui.text("report-15-2879", "₹63.9L")}
                        </text>
                      </g>
                    </svg>
                  </div>
                  <div
                    className={ui.className("report-15-2880", "rv-card")}
                    style={{ "--a": "#2F5D8A" }}
                    data-native-key="report-15-2880"
                  >
                    <h4
                      data-native-key="report-15-2881"
                      onClick={(event) => ui.fold("report-15-2881", event)}
                    >
                      {ui.text("report-15-2882", "Leads by business type")}
                    </h4>
                    <div className={ui.className("report-15-2883", "sub")} data-native-key="report-15-2883">
                      {ui.text("report-15-2884", "Retail leads per business type")}
                    </div>
                    <svg
                      viewBox={"0 0 560 238"}
                      width={"100%"}
                      role={"img"}
                      style={{ display: "block", fontFamily: "inherit", overflow: "visible" }}
                      data-native-key="report-15-2885"
                      onClick={(event) => ui.activate("report-15-2885", event)}
                    >
                      <g
                        className={ui.className("report-15-2886", "dd")}
                        data-dd={"3"}
                        data-cat={"Tiffin centre"}
                        data-native-key="report-15-2886"
                        onClick={(event) => ui.activate("report-15-2886", event)}
                      >
                        <rect
                          x={"0"}
                          y={"4"}
                          width={"560"}
                          height={"24"}
                          fill={"transparent"}
                          data-native-key="report-15-2887"
                        ></rect>
                        <rect
                          x={"180"}
                          y={"7"}
                          width={"284"}
                          height={"16"}
                          rx={"4"}
                          fill={"#F4F1EA"}
                          data-native-key="report-15-2888"
                        ></rect>
                        <text
                          x={"0"}
                          y={"19"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-15-2889"
                        >
                          {ui.text("report-15-2890", "Tiffin centre")}
                        </text>
                        <text
                          x={"560"}
                          y={"19"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"end"}
                          fontWeight={"700"}
                          data-native-key="report-15-2891"
                        >
                          {ui.text("report-15-2892", "3")}
                        </text>
                      </g>
                      <rect
                        className={ui.className("report-15-2893", "dd")}
                        data-dd={"3"}
                        data-cat={"Tiffin centre"}
                        x={"180"}
                        y={"7"}
                        width={"284"}
                        height={"16"}
                        rx={"4"}
                        fill={"#2F5D8A"}
                        data-native-key="report-15-2893"
                        onClick={(event) => ui.activate("report-15-2893", event)}
                      ></rect>
                      <g
                        className={ui.className("report-15-2895", "dd")}
                        data-dd={"3"}
                        data-cat={"Restaurant"}
                        data-native-key="report-15-2895"
                        onClick={(event) => ui.activate("report-15-2895", event)}
                      >
                        <rect
                          x={"0"}
                          y={"30"}
                          width={"560"}
                          height={"24"}
                          fill={"transparent"}
                          data-native-key="report-15-2896"
                        ></rect>
                        <rect
                          x={"180"}
                          y={"33"}
                          width={"284"}
                          height={"16"}
                          rx={"4"}
                          fill={"#F4F1EA"}
                          data-native-key="report-15-2897"
                        ></rect>
                        <text
                          x={"0"}
                          y={"45"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-15-2898"
                        >
                          {ui.text("report-15-2899", "Restaurant")}
                        </text>
                        <text
                          x={"560"}
                          y={"45"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"end"}
                          fontWeight={"700"}
                          data-native-key="report-15-2900"
                        >
                          {ui.text("report-15-2901", "3")}
                        </text>
                      </g>
                      <rect
                        className={ui.className("report-15-2902", "dd")}
                        data-dd={"3"}
                        data-cat={"Restaurant"}
                        x={"180"}
                        y={"33"}
                        width={"284"}
                        height={"16"}
                        rx={"4"}
                        fill={"#2F5D8A"}
                        data-native-key="report-15-2902"
                        onClick={(event) => ui.activate("report-15-2902", event)}
                      ></rect>
                      <g
                        className={ui.className("report-15-2904", "dd")}
                        data-dd={"3"}
                        data-cat={"Bakery"}
                        data-native-key="report-15-2904"
                        onClick={(event) => ui.activate("report-15-2904", event)}
                      >
                        <rect
                          x={"0"}
                          y={"56"}
                          width={"560"}
                          height={"24"}
                          fill={"transparent"}
                          data-native-key="report-15-2905"
                        ></rect>
                        <rect
                          x={"180"}
                          y={"59"}
                          width={"284"}
                          height={"16"}
                          rx={"4"}
                          fill={"#F4F1EA"}
                          data-native-key="report-15-2906"
                        ></rect>
                        <text
                          x={"0"}
                          y={"71"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-15-2907"
                        >
                          {ui.text("report-15-2908", "Bakery")}
                        </text>
                        <text
                          x={"560"}
                          y={"71"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"end"}
                          fontWeight={"700"}
                          data-native-key="report-15-2909"
                        >
                          {ui.text("report-15-2910", "3")}
                        </text>
                      </g>
                      <rect
                        className={ui.className("report-15-2911", "dd")}
                        data-dd={"3"}
                        data-cat={"Bakery"}
                        x={"180"}
                        y={"59"}
                        width={"284"}
                        height={"16"}
                        rx={"4"}
                        fill={"#2F5D8A"}
                        data-native-key="report-15-2911"
                        onClick={(event) => ui.activate("report-15-2911", event)}
                      ></rect>
                      <g
                        className={ui.className("report-15-2913", "dd")}
                        data-dd={"3"}
                        data-cat={"Hotel"}
                        data-native-key="report-15-2913"
                        onClick={(event) => ui.activate("report-15-2913", event)}
                      >
                        <rect
                          x={"0"}
                          y={"82"}
                          width={"560"}
                          height={"24"}
                          fill={"transparent"}
                          data-native-key="report-15-2914"
                        ></rect>
                        <rect
                          x={"180"}
                          y={"85"}
                          width={"284"}
                          height={"16"}
                          rx={"4"}
                          fill={"#F4F1EA"}
                          data-native-key="report-15-2915"
                        ></rect>
                        <text
                          x={"0"}
                          y={"97"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-15-2916"
                        >
                          {ui.text("report-15-2917", "Hotel")}
                        </text>
                        <text
                          x={"560"}
                          y={"97"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"end"}
                          fontWeight={"700"}
                          data-native-key="report-15-2918"
                        >
                          {ui.text("report-15-2919", "2")}
                        </text>
                      </g>
                      <rect
                        className={ui.className("report-15-2920", "dd")}
                        data-dd={"3"}
                        data-cat={"Hotel"}
                        x={"180"}
                        y={"85"}
                        width={"189.33333333333331"}
                        height={"16"}
                        rx={"4"}
                        fill={"#2F5D8A"}
                        data-native-key="report-15-2920"
                        onClick={(event) => ui.activate("report-15-2920", event)}
                      ></rect>
                      <g
                        className={ui.className("report-15-2922", "dd")}
                        data-dd={"3"}
                        data-cat={"Dhaba"}
                        data-native-key="report-15-2922"
                        onClick={(event) => ui.activate("report-15-2922", event)}
                      >
                        <rect
                          x={"0"}
                          y={"108"}
                          width={"560"}
                          height={"24"}
                          fill={"transparent"}
                          data-native-key="report-15-2923"
                        ></rect>
                        <rect
                          x={"180"}
                          y={"111"}
                          width={"284"}
                          height={"16"}
                          rx={"4"}
                          fill={"#F4F1EA"}
                          data-native-key="report-15-2924"
                        ></rect>
                        <text
                          x={"0"}
                          y={"123"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-15-2925"
                        >
                          {ui.text("report-15-2926", "Dhaba")}
                        </text>
                        <text
                          x={"560"}
                          y={"123"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"end"}
                          fontWeight={"700"}
                          data-native-key="report-15-2927"
                        >
                          {ui.text("report-15-2928", "2")}
                        </text>
                      </g>
                      <rect
                        className={ui.className("report-15-2929", "dd")}
                        data-dd={"3"}
                        data-cat={"Dhaba"}
                        x={"180"}
                        y={"111"}
                        width={"189.33333333333331"}
                        height={"16"}
                        rx={"4"}
                        fill={"#2F5D8A"}
                        data-native-key="report-15-2929"
                        onClick={(event) => ui.activate("report-15-2929", event)}
                      ></rect>
                      <g
                        className={ui.className("report-15-2931", "dd")}
                        data-dd={"3"}
                        data-cat={"Hospital"}
                        data-native-key="report-15-2931"
                        onClick={(event) => ui.activate("report-15-2931", event)}
                      >
                        <rect
                          x={"0"}
                          y={"134"}
                          width={"560"}
                          height={"24"}
                          fill={"transparent"}
                          data-native-key="report-15-2932"
                        ></rect>
                        <rect
                          x={"180"}
                          y={"137"}
                          width={"284"}
                          height={"16"}
                          rx={"4"}
                          fill={"#F4F1EA"}
                          data-native-key="report-15-2933"
                        ></rect>
                        <text
                          x={"0"}
                          y={"149"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-15-2934"
                        >
                          {ui.text("report-15-2935", "Hospital")}
                        </text>
                        <text
                          x={"560"}
                          y={"149"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"end"}
                          fontWeight={"700"}
                          data-native-key="report-15-2936"
                        >
                          {ui.text("report-15-2937", "2")}
                        </text>
                      </g>
                      <rect
                        className={ui.className("report-15-2938", "dd")}
                        data-dd={"3"}
                        data-cat={"Hospital"}
                        x={"180"}
                        y={"137"}
                        width={"189.33333333333331"}
                        height={"16"}
                        rx={"4"}
                        fill={"#2F5D8A"}
                        data-native-key="report-15-2938"
                        onClick={(event) => ui.activate("report-15-2938", event)}
                      ></rect>
                      <g
                        className={ui.className("report-15-2940", "dd")}
                        data-dd={"3"}
                        data-cat={"Industrial canteen"}
                        data-native-key="report-15-2940"
                        onClick={(event) => ui.activate("report-15-2940", event)}
                      >
                        <rect
                          x={"0"}
                          y={"160"}
                          width={"560"}
                          height={"24"}
                          fill={"transparent"}
                          data-native-key="report-15-2941"
                        ></rect>
                        <rect
                          x={"180"}
                          y={"163"}
                          width={"284"}
                          height={"16"}
                          rx={"4"}
                          fill={"#F4F1EA"}
                          data-native-key="report-15-2942"
                        ></rect>
                        <text
                          x={"0"}
                          y={"175"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-15-2943"
                        >
                          {ui.text("report-15-2944", "Industrial canteen")}
                        </text>
                        <text
                          x={"560"}
                          y={"175"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"end"}
                          fontWeight={"700"}
                          data-native-key="report-15-2945"
                        >
                          {ui.text("report-15-2946", "1")}
                        </text>
                      </g>
                      <rect
                        className={ui.className("report-15-2947", "dd")}
                        data-dd={"3"}
                        data-cat={"Industrial canteen"}
                        x={"180"}
                        y={"163"}
                        width={"94.66666666666666"}
                        height={"16"}
                        rx={"4"}
                        fill={"#2F5D8A"}
                        data-native-key="report-15-2947"
                        onClick={(event) => ui.activate("report-15-2947", event)}
                      ></rect>
                      <g
                        className={ui.className("report-15-2949", "dd")}
                        data-dd={"3"}
                        data-cat={"Hostel"}
                        data-native-key="report-15-2949"
                        onClick={(event) => ui.activate("report-15-2949", event)}
                      >
                        <rect
                          x={"0"}
                          y={"186"}
                          width={"560"}
                          height={"24"}
                          fill={"transparent"}
                          data-native-key="report-15-2950"
                        ></rect>
                        <rect
                          x={"180"}
                          y={"189"}
                          width={"284"}
                          height={"16"}
                          rx={"4"}
                          fill={"#F4F1EA"}
                          data-native-key="report-15-2951"
                        ></rect>
                        <text
                          x={"0"}
                          y={"201"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-15-2952"
                        >
                          {ui.text("report-15-2953", "Hostel")}
                        </text>
                        <text
                          x={"560"}
                          y={"201"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"end"}
                          fontWeight={"700"}
                          data-native-key="report-15-2954"
                        >
                          {ui.text("report-15-2955", "1")}
                        </text>
                      </g>
                      <rect
                        className={ui.className("report-15-2956", "dd")}
                        data-dd={"3"}
                        data-cat={"Hostel"}
                        x={"180"}
                        y={"189"}
                        width={"94.66666666666666"}
                        height={"16"}
                        rx={"4"}
                        fill={"#2F5D8A"}
                        data-native-key="report-15-2956"
                        onClick={(event) => ui.activate("report-15-2956", event)}
                      ></rect>
                      <g
                        className={ui.className("report-15-2958", "dd")}
                        data-dd={"3"}
                        data-cat={"Caterer"}
                        data-native-key="report-15-2958"
                        onClick={(event) => ui.activate("report-15-2958", event)}
                      >
                        <rect
                          x={"0"}
                          y={"212"}
                          width={"560"}
                          height={"24"}
                          fill={"transparent"}
                          data-native-key="report-15-2959"
                        ></rect>
                        <rect
                          x={"180"}
                          y={"215"}
                          width={"284"}
                          height={"16"}
                          rx={"4"}
                          fill={"#F4F1EA"}
                          data-native-key="report-15-2960"
                        ></rect>
                        <text
                          x={"0"}
                          y={"227"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-15-2961"
                        >
                          {ui.text("report-15-2962", "Caterer")}
                        </text>
                        <text
                          x={"560"}
                          y={"227"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"end"}
                          fontWeight={"700"}
                          data-native-key="report-15-2963"
                        >
                          {ui.text("report-15-2964", "1")}
                        </text>
                      </g>
                      <rect
                        className={ui.className("report-15-2965", "dd")}
                        data-dd={"3"}
                        data-cat={"Caterer"}
                        x={"180"}
                        y={"215"}
                        width={"94.66666666666666"}
                        height={"16"}
                        rx={"4"}
                        fill={"#2F5D8A"}
                        data-native-key="report-15-2965"
                        onClick={(event) => ui.activate("report-15-2965", event)}
                      ></rect>
                    </svg>
                  </div>
                  <div
                    className={ui.className("report-15-2967", "rv-card")}
                    style={{ "--a": "#6B4E8C" }}
                    data-native-key="report-15-2967"
                  >
                    <h4
                      data-native-key="report-15-2968"
                      onClick={(event) => ui.fold("report-15-2968", event)}
                    >
                      {ui.text("report-15-2969", "Deal value a year by owner")}
                    </h4>
                    <div className={ui.className("report-15-2970", "sub")} data-native-key="report-15-2970">
                      {ui.text("report-15-2971", "Total deal value ₹ / year")}
                    </div>
                    <svg
                      viewBox={"0 0 540 190"}
                      width={"100%"}
                      role={"img"}
                      style={{ display: "block", fontFamily: "inherit", overflow: "visible" }}
                      data-native-key="report-15-2972"
                      onClick={(event) => ui.activate("report-15-2972", event)}
                    >
                      <path
                        className={ui.className("report-15-2973", "dd")}
                        data-dd={"4"}
                        data-cat={"Akshay"}
                        d={"M92.00 12.00 A80 80 0 1 1 83.88 171.59 L86.92 141.74 A50 50 0 1 0 92.00 42.00 Z"}
                        fill={"#1B5E3F"}
                        stroke={"#fff"}
                        strokeWidth={"2"}
                        data-native-key="report-15-2973"
                        onClick={(event) => ui.activate("report-15-2973", event)}
                      ></path>
                      <path
                        className={ui.className("report-15-2975", "dd")}
                        data-dd={"4"}
                        data-cat={"Sneha Verma"}
                        d={"M83.88 171.59 A80 80 0 0 1 17.86 61.96 L45.66 73.22 A50 50 0 0 0 86.92 141.74 Z"}
                        fill={"#C08A1E"}
                        stroke={"#fff"}
                        strokeWidth={"2"}
                        data-native-key="report-15-2975"
                        onClick={(event) => ui.activate("report-15-2975", event)}
                      ></path>
                      <path
                        className={ui.className("report-15-2977", "dd")}
                        data-dd={"4"}
                        data-cat={"Naveen Kumar S"}
                        d={"M17.86 61.96 A80 80 0 0 1 86.70 12.18 L88.68 42.11 A50 50 0 0 0 45.66 73.22 Z"}
                        fill={"#2F5D8A"}
                        stroke={"#fff"}
                        strokeWidth={"2"}
                        data-native-key="report-15-2977"
                        onClick={(event) => ui.activate("report-15-2977", event)}
                      ></path>
                      <path
                        className={ui.className("report-15-2979", "dd")}
                        data-dd={"4"}
                        data-cat={"Ravi Kumar"}
                        d={"M86.70 12.18 A80 80 0 0 1 90.60 12.01 L91.12 42.01 A50 50 0 0 0 88.68 42.11 Z"}
                        fill={"#B5462B"}
                        stroke={"#fff"}
                        strokeWidth={"2"}
                        data-native-key="report-15-2979"
                        onClick={(event) => ui.activate("report-15-2979", event)}
                      ></path>
                      <path
                        className={ui.className("report-15-2981", "dd")}
                        data-dd={"4"}
                        data-cat={"Dhiraj"}
                        d={"M90.60 12.01 A80 80 0 0 1 92.00 12.00 L92.00 42.00 A50 50 0 0 0 91.12 42.01 Z"}
                        fill={"#6B4E8C"}
                        stroke={"#fff"}
                        strokeWidth={"2"}
                        data-native-key="report-15-2981"
                        onClick={(event) => ui.activate("report-15-2981", event)}
                      ></path>
                      <text
                        x={"92"}
                        y={"90"}
                        fontSize={"20"}
                        fill={"#1F2421"}
                        textAnchor={"middle"}
                        fontWeight={"700"}
                        data-native-key="report-15-2983"
                      >
                        {ui.text("report-15-2984", "₹14.5Cr")}
                      </text>
                      <text
                        x={"92"}
                        y={"108"}
                        fontSize={"10.5"}
                        fill={"#5E6A63"}
                        textAnchor={"middle"}
                        data-native-key="report-15-2985"
                      >
                        {ui.text("report-15-2986", "total")}
                      </text>
                      <g
                        className={ui.className("report-15-2987", "dd")}
                        data-dd={"4"}
                        data-cat={"Akshay"}
                        data-native-key="report-15-2987"
                        onClick={(event) => ui.activate("report-15-2987", event)}
                      >
                        <rect
                          x={"204"}
                          y={"7"}
                          width={"322"}
                          height={"21"}
                          fill={"transparent"}
                          data-native-key="report-15-2988"
                        ></rect>
                        <rect
                          x={"210"}
                          y={"12"}
                          width={"12"}
                          height={"12"}
                          rx={"3"}
                          fill={"#1B5E3F"}
                          data-native-key="report-15-2989"
                        ></rect>
                        <text
                          x={"230"}
                          y={"22"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-15-2990"
                        >
                          {ui.text("report-15-2991", "Akshay")}
                        </text>
                        <text
                          x={"520"}
                          y={"22"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"end"}
                          fontWeight={"600"}
                          data-native-key="report-15-2992"
                        >
                          {ui.text("report-15-2993", "₹7.5Cr  ·  52%")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-15-2994", "dd")}
                        data-dd={"4"}
                        data-cat={"Sneha Verma"}
                        data-native-key="report-15-2994"
                        onClick={(event) => ui.activate("report-15-2994", event)}
                      >
                        <rect
                          x={"204"}
                          y={"29"}
                          width={"322"}
                          height={"21"}
                          fill={"transparent"}
                          data-native-key="report-15-2995"
                        ></rect>
                        <rect
                          x={"210"}
                          y={"34"}
                          width={"12"}
                          height={"12"}
                          rx={"3"}
                          fill={"#C08A1E"}
                          data-native-key="report-15-2996"
                        ></rect>
                        <text
                          x={"230"}
                          y={"44"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-15-2997"
                        >
                          {ui.text("report-15-2998", "Sneha Verma")}
                        </text>
                        <text
                          x={"520"}
                          y={"44"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"end"}
                          fontWeight={"600"}
                          data-native-key="report-15-2999"
                        >
                          {ui.text("report-15-3000", "₹4.3Cr  ·  30%")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-15-3001", "dd")}
                        data-dd={"4"}
                        data-cat={"Naveen Kumar S"}
                        data-native-key="report-15-3001"
                        onClick={(event) => ui.activate("report-15-3001", event)}
                      >
                        <rect
                          x={"204"}
                          y={"51"}
                          width={"322"}
                          height={"21"}
                          fill={"transparent"}
                          data-native-key="report-15-3002"
                        ></rect>
                        <rect
                          x={"210"}
                          y={"56"}
                          width={"12"}
                          height={"12"}
                          rx={"3"}
                          fill={"#2F5D8A"}
                          data-native-key="report-15-3003"
                        ></rect>
                        <text
                          x={"230"}
                          y={"66"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-15-3004"
                        >
                          {ui.text("report-15-3005", "Naveen Kumar S")}
                        </text>
                        <text
                          x={"520"}
                          y={"66"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"end"}
                          fontWeight={"600"}
                          data-native-key="report-15-3006"
                        >
                          {ui.text("report-15-3007", "₹2.6Cr  ·  18%")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-15-3008", "dd")}
                        data-dd={"4"}
                        data-cat={"Ravi Kumar"}
                        data-native-key="report-15-3008"
                        onClick={(event) => ui.activate("report-15-3008", event)}
                      >
                        <rect
                          x={"204"}
                          y={"73"}
                          width={"322"}
                          height={"21"}
                          fill={"transparent"}
                          data-native-key="report-15-3009"
                        ></rect>
                        <rect
                          x={"210"}
                          y={"78"}
                          width={"12"}
                          height={"12"}
                          rx={"3"}
                          fill={"#B5462B"}
                          data-native-key="report-15-3010"
                        ></rect>
                        <text
                          x={"230"}
                          y={"88"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-15-3011"
                        >
                          {ui.text("report-15-3012", "Ravi Kumar")}
                        </text>
                        <text
                          x={"520"}
                          y={"88"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"end"}
                          fontWeight={"600"}
                          data-native-key="report-15-3013"
                        >
                          {ui.text("report-15-3014", "₹11.3L  ·  1%")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-15-3015", "dd")}
                        data-dd={"4"}
                        data-cat={"Dhiraj"}
                        data-native-key="report-15-3015"
                        onClick={(event) => ui.activate("report-15-3015", event)}
                      >
                        <rect
                          x={"204"}
                          y={"95"}
                          width={"322"}
                          height={"21"}
                          fill={"transparent"}
                          data-native-key="report-15-3016"
                        ></rect>
                        <rect
                          x={"210"}
                          y={"100"}
                          width={"12"}
                          height={"12"}
                          rx={"3"}
                          fill={"#6B4E8C"}
                          data-native-key="report-15-3017"
                        ></rect>
                        <text
                          x={"230"}
                          y={"110"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-15-3018"
                        >
                          {ui.text("report-15-3019", "Dhiraj")}
                        </text>
                        <text
                          x={"520"}
                          y={"110"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"end"}
                          fontWeight={"600"}
                          data-native-key="report-15-3020"
                        >
                          {ui.text("report-15-3021", "₹4.1L  ·  0%")}
                        </text>
                      </g>
                    </svg>
                  </div>
                </div>
                <div
                  className={ui.className("report-15-3022", "rv-card rv-rows")}
                  style={{ "--a": "#2F5D8A" }}
                  data-native-key="report-15-3022"
                >
                  <h4 data-native-key="report-15-3023" onClick={(event) => ui.fold("report-15-3023", event)}>
                    {ui.text("report-15-3024", "All rows")}
                  </h4>
                  <div className={ui.className("report-15-3025", "sub")} data-native-key="report-15-3025">
                    {ui.text(
                      "report-15-3026",
                      "Exactly what the Excel Data sheet holds · click a lead to open it · source: Leads › Retail Business tab and the retail lead form (cylinder lines)",
                    )}
                  </div>
                  <div className={ui.className("report-15-3027", "rv-tbl")} data-native-key="report-15-3027">
                    <table
                      className={ui.className("report-15-3028", "rv-t")}
                      data-native-key="report-15-3028"
                    >
                      <thead data-native-key="report-15-3029">
                        <tr
                          data-native-key="report-15-3030"
                          onClick={(event) => ui.activate("report-15-3030", event)}
                        >
                          <th
                            className={ui.className("report-15-3031", "gs-h stk")}
                            data-rvs={"id"}
                            tabIndex={"0"}
                            title={"Sort by Lead ID"}
                            aria-sort={"none"}
                            data-native-key="report-15-3031"
                            onClick={(event) => ui.activate("report-15-3031", event)}
                          >
                            {ui.text("report-15-3032", "Lead ID")}
                          </th>
                          <th
                            className={ui.className("report-15-3033", "w gs-h stk stk2")}
                            data-rvs={"n"}
                            tabIndex={"0"}
                            title={"Sort by Customer"}
                            aria-sort={"none"}
                            style={{ left: "0px" }}
                            data-native-key="report-15-3033"
                            onClick={(event) => ui.activate("report-15-3033", event)}
                          >
                            {ui.text("report-15-3034", "Customer")}
                          </th>
                          <th
                            className={ui.className("report-15-3035", "r gs-h")}
                            data-rvs={"line"}
                            tabIndex={"0"}
                            title={"Sort by Line"}
                            aria-sort={"none"}
                            data-native-key="report-15-3035"
                            onClick={(event) => ui.activate("report-15-3035", event)}
                          >
                            {ui.text("report-15-3036", "Line")}
                          </th>
                          <th
                            className={ui.className("report-15-3037", "r gs-h")}
                            data-rvs={"one"}
                            tabIndex={"0"}
                            title={"Sort by Lead count (1 on first line)"}
                            aria-sort={"none"}
                            data-native-key="report-15-3037"
                            onClick={(event) => ui.activate("report-15-3037", event)}
                          >
                            {ui.text("report-15-3038", "Lead count (1 on first line)")}
                          </th>
                          <th
                            className={ui.className("report-15-3039", "gs-h")}
                            data-rvs={"area"}
                            tabIndex={"0"}
                            title={"Sort by Area"}
                            aria-sort={"none"}
                            data-native-key="report-15-3039"
                            onClick={(event) => ui.activate("report-15-3039", event)}
                          >
                            {ui.text("report-15-3040", "Area")}
                          </th>
                          <th
                            className={ui.className("report-15-3041", "gs-h")}
                            data-rvs={"biz"}
                            tabIndex={"0"}
                            title={"Sort by Business"}
                            aria-sort={"none"}
                            data-native-key="report-15-3041"
                            onClick={(event) => ui.activate("report-15-3041", event)}
                          >
                            {ui.text("report-15-3042", "Business")}
                          </th>
                          <th
                            className={ui.className("report-15-3043", "gs-h")}
                            data-rvs={"owner"}
                            tabIndex={"0"}
                            title={"Sort by Owner"}
                            aria-sort={"none"}
                            data-native-key="report-15-3043"
                            onClick={(event) => ui.activate("report-15-3043", event)}
                          >
                            {ui.text("report-15-3044", "Owner")}
                          </th>
                          <th
                            className={ui.className("report-15-3045", "gs-h")}
                            data-rvs={"st"}
                            tabIndex={"0"}
                            title={"Sort by Stage"}
                            aria-sort={"none"}
                            data-native-key="report-15-3045"
                            onClick={(event) => ui.activate("report-15-3045", event)}
                          >
                            {ui.text("report-15-3046", "Stage")}
                          </th>
                          <th
                            className={ui.className("report-15-3047", "gs-h")}
                            data-rvs={"status"}
                            tabIndex={"0"}
                            title={"Sort by Status"}
                            aria-sort={"none"}
                            data-native-key="report-15-3047"
                            onClick={(event) => ui.activate("report-15-3047", event)}
                          >
                            {ui.text("report-15-3048", "Status")}
                          </th>
                          <th
                            className={ui.className("report-15-3049", "gs-h")}
                            data-rvs={"brand"}
                            tabIndex={"0"}
                            title={"Sort by Existing brand"}
                            aria-sort={"none"}
                            data-native-key="report-15-3049"
                            onClick={(event) => ui.activate("report-15-3049", event)}
                          >
                            {ui.text("report-15-3050", "Existing brand")}
                          </th>
                          <th
                            className={ui.className("report-15-3051", "w gs-h")}
                            data-rvs={"vendor"}
                            tabIndex={"0"}
                            title={"Sort by Existing vendor"}
                            aria-sort={"none"}
                            data-native-key="report-15-3051"
                            onClick={(event) => ui.activate("report-15-3051", event)}
                          >
                            {ui.text("report-15-3052", "Existing vendor")}
                          </th>
                          <th
                            className={ui.className("report-15-3053", "gs-h")}
                            data-rvs={"cyl"}
                            tabIndex={"0"}
                            title={"Sort by Cylinder"}
                            aria-sort={"none"}
                            data-native-key="report-15-3053"
                            onClick={(event) => ui.activate("report-15-3053", event)}
                          >
                            {ui.text("report-15-3054", "Cylinder")}
                          </th>
                          <th
                            className={ui.className("report-15-3055", "r gs-h")}
                            data-rvs={"qty"}
                            tabIndex={"0"}
                            title={"Sort by Cylinders / month"}
                            aria-sort={"none"}
                            data-native-key="report-15-3055"
                            onClick={(event) => ui.activate("report-15-3055", event)}
                          >
                            {ui.text("report-15-3056", "Cylinders / month")}
                          </th>
                          <th
                            className={ui.className("report-15-3057", "r gs-h")}
                            data-rvs={"cur"}
                            tabIndex={"0"}
                            title={"Sort by Their price ₹ incl. GST"}
                            aria-sort={"none"}
                            data-native-key="report-15-3057"
                            onClick={(event) => ui.activate("report-15-3057", event)}
                          >
                            {ui.text("report-15-3058", "Their price ₹ incl. GST")}
                          </th>
                          <th
                            className={ui.className("report-15-3059", "r gs-h")}
                            data-rvs={"cd"}
                            tabIndex={"0"}
                            title={"Sort by Their discount ₹/cyl"}
                            aria-sort={"none"}
                            data-native-key="report-15-3059"
                            onClick={(event) => ui.activate("report-15-3059", event)}
                          >
                            {ui.text("report-15-3060", "Their discount ₹/cyl")}
                          </th>
                          <th
                            className={ui.className("report-15-3061", "r gs-h")}
                            data-rvs={"our"}
                            tabIndex={"0"}
                            title={"Sort by Our price ₹ incl. GST"}
                            aria-sort={"none"}
                            data-native-key="report-15-3061"
                            onClick={(event) => ui.activate("report-15-3061", event)}
                          >
                            {ui.text("report-15-3062", "Our price ₹ incl. GST")}
                          </th>
                          <th
                            className={ui.className("report-15-3063", "r gs-h")}
                            data-rvs={"od"}
                            tabIndex={"0"}
                            title={"Sort by Discount we offer ₹/cyl"}
                            aria-sort={"none"}
                            data-native-key="report-15-3063"
                            onClick={(event) => ui.activate("report-15-3063", event)}
                          >
                            {ui.text("report-15-3064", "Discount we offer ₹/cyl")}
                          </th>
                          <th
                            className={ui.className("report-15-3065", "r gs-h")}
                            data-rvs={"dmo"}
                            tabIndex={"0"}
                            title={"Sort by Deal value ₹ / month"}
                            aria-sort={"none"}
                            data-native-key="report-15-3065"
                            onClick={(event) => ui.activate("report-15-3065", event)}
                          >
                            {ui.text("report-15-3066", "Deal value ₹ / month")}
                          </th>
                          <th
                            className={ui.className("report-15-3067", "r gs-h")}
                            data-rvs={"dyr"}
                            tabIndex={"0"}
                            title={"Sort by Deal value ₹ / year"}
                            aria-sort={"none"}
                            data-native-key="report-15-3067"
                            onClick={(event) => ui.activate("report-15-3067", event)}
                          >
                            {ui.text("report-15-3068", "Deal value ₹ / year")}
                          </th>
                          <th
                            className={ui.className("report-15-3069", "r gs-h")}
                            data-rvs={"score"}
                            tabIndex={"0"}
                            title={"Sort by Score"}
                            aria-sort={"none"}
                            data-native-key="report-15-3069"
                            onClick={(event) => ui.activate("report-15-3069", event)}
                          >
                            {ui.text("report-15-3070", "Score")}
                          </th>
                          <th
                            className={ui.className("report-15-3071", "gs-h")}
                            data-rvs={"band"}
                            tabIndex={"0"}
                            title={"Sort by Priority"}
                            aria-sort={"none"}
                            data-native-key="report-15-3071"
                            onClick={(event) => ui.activate("report-15-3071", event)}
                          >
                            {ui.text("report-15-3072", "Priority")}
                          </th>
                          <th
                            className={ui.className("report-15-3073", "gs-h")}
                            data-rvs={"fu"}
                            tabIndex={"0"}
                            title={"Sort by Next follow-up"}
                            aria-sort={"none"}
                            data-native-key="report-15-3073"
                            onClick={(event) => ui.activate("report-15-3073", event)}
                          >
                            {ui.text("report-15-3074", "Next follow-up")}
                          </th>
                        </tr>
                      </thead>
                      <tbody data-native-key="report-15-3075">
                        {ui.rows(
                          "report-15-3075",
                          <>
                            {ui.visible("report-15-3076") && (
                              <tr
                                data-lead={"L-0452"}
                                title={"Open L-0452"}
                                data-native-key="report-15-3076"
                                onClick={(event) => ui.activate("report-15-3076", event)}
                              >
                                <td
                                  className={ui.className("report-15-3077", "stk")}
                                  data-native-key="report-15-3077"
                                >
                                  {ui.text("report-15-3078", "L-0452")}
                                </td>
                                <td
                                  className={ui.className("report-15-3079", "w stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-15-3079"
                                >
                                  {ui.text("report-15-3080", "Hotel Minerva Grand")}
                                </td>
                                <td
                                  className={ui.className("report-15-3081", "r num")}
                                  data-native-key="report-15-3081"
                                >
                                  {ui.text("report-15-3082", "1")}
                                </td>
                                <td
                                  className={ui.className("report-15-3083", "r num")}
                                  data-native-key="report-15-3083"
                                >
                                  {ui.text("report-15-3084", "1")}
                                </td>
                                <td data-native-key="report-15-3085">
                                  {ui.text("report-15-3086", "Secunderabad")}
                                </td>
                                <td data-native-key="report-15-3087">{ui.text("report-15-3088", "Hotel")}</td>
                                <td data-native-key="report-15-3089">
                                  {ui.text("report-15-3090", "Akshay")}
                                </td>
                                <td data-native-key="report-15-3091">
                                  {ui.text("report-15-3092", "Negotiation")}
                                </td>
                                <td data-native-key="report-15-3093">
                                  <span
                                    className={ui.className("report-15-3094", "rv-pill")}
                                    style={{ background: "#E4ECF5", color: "#2F5D8A" }}
                                    data-native-key="report-15-3094"
                                  >
                                    {ui.text("report-15-3095", "Open")}
                                  </span>
                                </td>
                                <td data-native-key="report-15-3096">
                                  {ui.text("report-15-3097", "Indane")}
                                </td>
                                <td
                                  className={ui.className("report-15-3098", "w")}
                                  data-native-key="report-15-3098"
                                >
                                  {ui.text("report-15-3099", "Sri Sai Gas Agency")}
                                </td>
                                <td data-native-key="report-15-3100">{ui.text("report-15-3101", "19 kg")}</td>
                                <td
                                  className={ui.className("report-15-3102", "r num")}
                                  data-native-key="report-15-3102"
                                >
                                  {ui.text("report-15-3103", "40")}
                                </td>
                                <td
                                  className={ui.className("report-15-3104", "r num")}
                                  data-native-key="report-15-3104"
                                >
                                  {ui.text("report-15-3105", "₹1,750")}
                                </td>
                                <td
                                  className={ui.className("report-15-3106", "r num")}
                                  data-native-key="report-15-3106"
                                >
                                  {ui.text("report-15-3107", "₹40")}
                                </td>
                                <td
                                  className={ui.className("report-15-3108", "r num")}
                                  data-native-key="report-15-3108"
                                >
                                  {ui.text("report-15-3109", "₹1,690")}
                                </td>
                                <td
                                  className={ui.className("report-15-3110", "r num")}
                                  data-native-key="report-15-3110"
                                >
                                  {ui.text("report-15-3111", "₹30")}
                                </td>
                                <td
                                  className={ui.className("report-15-3112", "r num")}
                                  data-native-key="report-15-3112"
                                >
                                  {ui.text("report-15-3113", "₹67,600")}
                                </td>
                                <td
                                  className={ui.className("report-15-3114", "r num")}
                                  data-native-key="report-15-3114"
                                >
                                  {ui.text("report-15-3115", "₹8.11 L")}
                                </td>
                                <td
                                  className={ui.className("report-15-3116", "r num")}
                                  data-native-key="report-15-3116"
                                >
                                  {ui.text("report-15-3117", "0")}
                                </td>
                                <td data-native-key="report-15-3118">
                                  <span
                                    className={ui.className("report-15-3119", "rv-pill")}
                                    style={{ background: "#FBE4E0", color: "#A3241F" }}
                                    data-native-key="report-15-3119"
                                  >
                                    {ui.text("report-15-3120", "Low")}
                                  </span>
                                </td>
                                <td data-native-key="report-15-3121">
                                  {ui.text("report-15-3122", "05-Dec-2026")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-15-3123") && (
                              <tr
                                data-lead={"L-0452"}
                                title={"Open L-0452"}
                                data-native-key="report-15-3123"
                                onClick={(event) => ui.activate("report-15-3123", event)}
                              >
                                <td
                                  className={ui.className("report-15-3124", "stk")}
                                  data-native-key="report-15-3124"
                                >
                                  {ui.text("report-15-3125", "L-0452")}
                                </td>
                                <td
                                  className={ui.className("report-15-3126", "w stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-15-3126"
                                >
                                  {ui.text("report-15-3127", "Hotel Minerva Grand")}
                                </td>
                                <td
                                  className={ui.className("report-15-3128", "r num")}
                                  data-native-key="report-15-3128"
                                >
                                  {ui.text("report-15-3129", "2")}
                                </td>
                                <td
                                  className={ui.className("report-15-3130", "r num")}
                                  data-native-key="report-15-3130"
                                >
                                  {ui.text("report-15-3131", "0")}
                                </td>
                                <td data-native-key="report-15-3132">
                                  {ui.text("report-15-3133", "Secunderabad")}
                                </td>
                                <td data-native-key="report-15-3134">{ui.text("report-15-3135", "Hotel")}</td>
                                <td data-native-key="report-15-3136">
                                  {ui.text("report-15-3137", "Akshay")}
                                </td>
                                <td data-native-key="report-15-3138">
                                  {ui.text("report-15-3139", "Negotiation")}
                                </td>
                                <td data-native-key="report-15-3140">
                                  <span
                                    className={ui.className("report-15-3141", "rv-pill")}
                                    style={{ background: "#E4ECF5", color: "#2F5D8A" }}
                                    data-native-key="report-15-3141"
                                  >
                                    {ui.text("report-15-3142", "Open")}
                                  </span>
                                </td>
                                <td data-native-key="report-15-3143">{ui.text("report-15-3144", "HP")}</td>
                                <td
                                  className={ui.className("report-15-3145", "w")}
                                  data-native-key="report-15-3145"
                                >
                                  {ui.text("report-15-3146", "Sri Sai Gas Agency")}
                                </td>
                                <td data-native-key="report-15-3147">
                                  {ui.text("report-15-3148", "47.5 kg")}
                                </td>
                                <td
                                  className={ui.className("report-15-3149", "r num")}
                                  data-native-key="report-15-3149"
                                >
                                  {ui.text("report-15-3150", "6")}
                                </td>
                                <td
                                  className={ui.className("report-15-3151", "r num")}
                                  data-native-key="report-15-3151"
                                >
                                  {ui.text("report-15-3152", "₹4,290")}
                                </td>
                                <td
                                  className={ui.className("report-15-3153", "r num")}
                                  data-native-key="report-15-3153"
                                >
                                  {ui.text("report-15-3154", "₹80")}
                                </td>
                                <td
                                  className={ui.className("report-15-3155", "r num")}
                                  data-native-key="report-15-3155"
                                >
                                  {ui.text("report-15-3156", "₹4,190")}
                                </td>
                                <td
                                  className={ui.className("report-15-3157", "r num")}
                                  data-native-key="report-15-3157"
                                >
                                  {ui.text("report-15-3158", "₹60")}
                                </td>
                                <td
                                  className={ui.className("report-15-3159", "r num")}
                                  data-native-key="report-15-3159"
                                >
                                  {ui.text("report-15-3160", "₹25,140")}
                                </td>
                                <td
                                  className={ui.className("report-15-3161", "r num")}
                                  data-native-key="report-15-3161"
                                >
                                  {ui.text("report-15-3162", "₹3.02 L")}
                                </td>
                                <td
                                  className={ui.className("report-15-3163", "r num")}
                                  data-native-key="report-15-3163"
                                >
                                  {ui.text("report-15-3164", "0")}
                                </td>
                                <td data-native-key="report-15-3165">
                                  <span
                                    className={ui.className("report-15-3166", "rv-pill")}
                                    style={{ background: "#FBE4E0", color: "#A3241F" }}
                                    data-native-key="report-15-3166"
                                  >
                                    {ui.text("report-15-3167", "Low")}
                                  </span>
                                </td>
                                <td data-native-key="report-15-3168">
                                  {ui.text("report-15-3169", "05-Dec-2026")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-15-3170") && (
                              <tr
                                data-lead={"L-0458"}
                                title={"Open L-0458"}
                                data-native-key="report-15-3170"
                                onClick={(event) => ui.activate("report-15-3170", event)}
                              >
                                <td
                                  className={ui.className("report-15-3171", "stk")}
                                  data-native-key="report-15-3171"
                                >
                                  {ui.text("report-15-3172", "L-0458")}
                                </td>
                                <td
                                  className={ui.className("report-15-3173", "w stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-15-3173"
                                >
                                  {ui.text("report-15-3174", "Dwarka Tiffins")}
                                </td>
                                <td
                                  className={ui.className("report-15-3175", "r num")}
                                  data-native-key="report-15-3175"
                                >
                                  {ui.text("report-15-3176", "1")}
                                </td>
                                <td
                                  className={ui.className("report-15-3177", "r num")}
                                  data-native-key="report-15-3177"
                                >
                                  {ui.text("report-15-3178", "1")}
                                </td>
                                <td data-native-key="report-15-3179">
                                  {ui.text("report-15-3180", "Lakdi-ka-pul")}
                                </td>
                                <td data-native-key="report-15-3181">
                                  {ui.text("report-15-3182", "Tiffin centre")}
                                </td>
                                <td data-native-key="report-15-3183">
                                  {ui.text("report-15-3184", "Sneha Verma")}
                                </td>
                                <td data-native-key="report-15-3185">
                                  {ui.text("report-15-3186", "Negotiation")}
                                </td>
                                <td data-native-key="report-15-3187">
                                  <span
                                    className={ui.className("report-15-3188", "rv-pill")}
                                    style={{ background: "#E4ECF5", color: "#2F5D8A" }}
                                    data-native-key="report-15-3188"
                                  >
                                    {ui.text("report-15-3189", "Open")}
                                  </span>
                                </td>
                                <td data-native-key="report-15-3190">{ui.text("report-15-3191", "HP")}</td>
                                <td
                                  className={ui.className("report-15-3192", "w")}
                                  data-native-key="report-15-3192"
                                >
                                  {ui.text("report-15-3193", "Lakshmi Indane Services")}
                                </td>
                                <td data-native-key="report-15-3194">{ui.text("report-15-3195", "19 kg")}</td>
                                <td
                                  className={ui.className("report-15-3196", "r num")}
                                  data-native-key="report-15-3196"
                                >
                                  {ui.text("report-15-3197", "12")}
                                </td>
                                <td
                                  className={ui.className("report-15-3198", "r num")}
                                  data-native-key="report-15-3198"
                                >
                                  {ui.text("report-15-3199", "₹1,775")}
                                </td>
                                <td
                                  className={ui.className("report-15-3200", "r num")}
                                  data-native-key="report-15-3200"
                                >
                                  {ui.text("report-15-3201", "₹60")}
                                </td>
                                <td
                                  className={ui.className("report-15-3202", "r num")}
                                  data-native-key="report-15-3202"
                                >
                                  {ui.text("report-15-3203", "₹1,690")}
                                </td>
                                <td
                                  className={ui.className("report-15-3204", "r num")}
                                  data-native-key="report-15-3204"
                                >
                                  {ui.text("report-15-3205", "₹45")}
                                </td>
                                <td
                                  className={ui.className("report-15-3206", "r num")}
                                  data-native-key="report-15-3206"
                                >
                                  {ui.text("report-15-3207", "₹20,280")}
                                </td>
                                <td
                                  className={ui.className("report-15-3208", "r num")}
                                  data-native-key="report-15-3208"
                                >
                                  {ui.text("report-15-3209", "₹2.43 L")}
                                </td>
                                <td
                                  className={ui.className("report-15-3210", "r num")}
                                  data-native-key="report-15-3210"
                                >
                                  {ui.text("report-15-3211", "0")}
                                </td>
                                <td data-native-key="report-15-3212">
                                  <span
                                    className={ui.className("report-15-3213", "rv-pill")}
                                    style={{ background: "#FBE4E0", color: "#A3241F" }}
                                    data-native-key="report-15-3213"
                                  >
                                    {ui.text("report-15-3214", "Low")}
                                  </span>
                                </td>
                                <td data-native-key="report-15-3215">
                                  {ui.text("report-15-3216", "28-Nov-2026")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-15-3217") && (
                              <tr
                                data-lead={"L-0461"}
                                title={"Open L-0461"}
                                data-native-key="report-15-3217"
                                onClick={(event) => ui.activate("report-15-3217", event)}
                              >
                                <td
                                  className={ui.className("report-15-3218", "stk")}
                                  data-native-key="report-15-3218"
                                >
                                  {ui.text("report-15-3219", "L-0461")}
                                </td>
                                <td
                                  className={ui.className("report-15-3220", "w stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-15-3220"
                                >
                                  {ui.text("report-15-3221", "Sangam Dhaba")}
                                </td>
                                <td
                                  className={ui.className("report-15-3222", "r num")}
                                  data-native-key="report-15-3222"
                                >
                                  {ui.text("report-15-3223", "1")}
                                </td>
                                <td
                                  className={ui.className("report-15-3224", "r num")}
                                  data-native-key="report-15-3224"
                                >
                                  {ui.text("report-15-3225", "1")}
                                </td>
                                <td data-native-key="report-15-3226">
                                  {ui.text("report-15-3227", "Nagole")}
                                </td>
                                <td data-native-key="report-15-3228">{ui.text("report-15-3229", "Dhaba")}</td>
                                <td data-native-key="report-15-3230">
                                  {ui.text("report-15-3231", "Sneha Verma")}
                                </td>
                                <td data-native-key="report-15-3232">
                                  {ui.text("report-15-3233", "Contacted")}
                                </td>
                                <td data-native-key="report-15-3234">
                                  <span
                                    className={ui.className("report-15-3235", "rv-pill")}
                                    style={{ background: "#E4ECF5", color: "#2F5D8A" }}
                                    data-native-key="report-15-3235"
                                  >
                                    {ui.text("report-15-3236", "Open")}
                                  </span>
                                </td>
                                <td data-native-key="report-15-3237">
                                  {ui.text("report-15-3238", "Bharat")}
                                </td>
                                <td
                                  className={ui.className("report-15-3239", "w")}
                                  data-native-key="report-15-3239"
                                >
                                  {ui.text("report-15-3240", "Vijaya Bharat Gas")}
                                </td>
                                <td data-native-key="report-15-3241">
                                  {ui.text("report-15-3242", "47.5 kg")}
                                </td>
                                <td
                                  className={ui.className("report-15-3243", "r num")}
                                  data-native-key="report-15-3243"
                                >
                                  {ui.text("report-15-3244", "10")}
                                </td>
                                <td
                                  className={ui.className("report-15-3245", "r num")}
                                  data-native-key="report-15-3245"
                                >
                                  {ui.text("report-15-3246", "₹4,300")}
                                </td>
                                <td
                                  className={ui.className("report-15-3247", "r num")}
                                  data-native-key="report-15-3247"
                                >
                                  {ui.text("report-15-3248", "₹80")}
                                </td>
                                <td
                                  className={ui.className("report-15-3249", "r num")}
                                  data-native-key="report-15-3249"
                                >
                                  {ui.text("report-15-3250", "₹4,190")}
                                </td>
                                <td
                                  className={ui.className("report-15-3251", "r num")}
                                  data-native-key="report-15-3251"
                                >
                                  {ui.text("report-15-3252", "₹60")}
                                </td>
                                <td
                                  className={ui.className("report-15-3253", "r num")}
                                  data-native-key="report-15-3253"
                                >
                                  {ui.text("report-15-3254", "₹41,900")}
                                </td>
                                <td
                                  className={ui.className("report-15-3255", "r num")}
                                  data-native-key="report-15-3255"
                                >
                                  {ui.text("report-15-3256", "₹5.03 L")}
                                </td>
                                <td
                                  className={ui.className("report-15-3257", "r num")}
                                  data-native-key="report-15-3257"
                                >
                                  {ui.text("report-15-3258", "0")}
                                </td>
                                <td data-native-key="report-15-3259">
                                  <span
                                    className={ui.className("report-15-3260", "rv-pill")}
                                    style={{ background: "#FBE4E0", color: "#A3241F" }}
                                    data-native-key="report-15-3260"
                                  >
                                    {ui.text("report-15-3261", "Low")}
                                  </span>
                                </td>
                                <td data-native-key="report-15-3262">
                                  {ui.text("report-15-3263", "05-Dec-2026")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-15-3264") && (
                              <tr
                                data-lead={"L-0463"}
                                title={"Open L-0463"}
                                data-native-key="report-15-3264"
                                onClick={(event) => ui.activate("report-15-3264", event)}
                              >
                                <td
                                  className={ui.className("report-15-3265", "stk")}
                                  data-native-key="report-15-3265"
                                >
                                  {ui.text("report-15-3266", "L-0463")}
                                </td>
                                <td
                                  className={ui.className("report-15-3267", "w stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-15-3267"
                                >
                                  {ui.text("report-15-3268", "Khadyam Tiffins")}
                                </td>
                                <td
                                  className={ui.className("report-15-3269", "r num")}
                                  data-native-key="report-15-3269"
                                >
                                  {ui.text("report-15-3270", "1")}
                                </td>
                                <td
                                  className={ui.className("report-15-3271", "r num")}
                                  data-native-key="report-15-3271"
                                >
                                  {ui.text("report-15-3272", "1")}
                                </td>
                                <td data-native-key="report-15-3273">{ui.text("report-15-3274", "Uppal")}</td>
                                <td data-native-key="report-15-3275">
                                  {ui.text("report-15-3276", "Tiffin centre")}
                                </td>
                                <td data-native-key="report-15-3277">
                                  {ui.text("report-15-3278", "Sneha Verma")}
                                </td>
                                <td data-native-key="report-15-3279">
                                  {ui.text("report-15-3280", "Qualified")}
                                </td>
                                <td data-native-key="report-15-3281">
                                  <span
                                    className={ui.className("report-15-3282", "rv-pill")}
                                    style={{ background: "#E4ECF5", color: "#2F5D8A" }}
                                    data-native-key="report-15-3282"
                                  >
                                    {ui.text("report-15-3283", "Open")}
                                  </span>
                                </td>
                                <td data-native-key="report-15-3284">
                                  {ui.text("report-15-3285", "Super Gas")}
                                </td>
                                <td
                                  className={ui.className("report-15-3286", "w")}
                                  data-native-key="report-15-3286"
                                >
                                  {ui.text("report-15-3287", "Super Gas depot, Uppal")}
                                </td>
                                <td data-native-key="report-15-3288">{ui.text("report-15-3289", "19 kg")}</td>
                                <td
                                  className={ui.className("report-15-3290", "r num")}
                                  data-native-key="report-15-3290"
                                >
                                  {ui.text("report-15-3291", "8")}
                                </td>
                                <td
                                  className={ui.className("report-15-3292", "r num")}
                                  data-native-key="report-15-3292"
                                >
                                  {ui.text("report-15-3293", "₹1,825")}
                                </td>
                                <td
                                  className={ui.className("report-15-3294", "r num")}
                                  data-native-key="report-15-3294"
                                >
                                  {ui.text("report-15-3295", "₹100")}
                                </td>
                                <td
                                  className={ui.className("report-15-3296", "r num")}
                                  data-native-key="report-15-3296"
                                >
                                  {ui.text("report-15-3297", "₹1,690")}
                                </td>
                                <td
                                  className={ui.className("report-15-3298", "r num")}
                                  data-native-key="report-15-3298"
                                >
                                  {ui.text("report-15-3299", "₹30")}
                                </td>
                                <td
                                  className={ui.className("report-15-3300", "r num")}
                                  data-native-key="report-15-3300"
                                >
                                  {ui.text("report-15-3301", "₹13,520")}
                                </td>
                                <td
                                  className={ui.className("report-15-3302", "r num")}
                                  data-native-key="report-15-3302"
                                >
                                  {ui.text("report-15-3303", "₹1.62 L")}
                                </td>
                                <td
                                  className={ui.className("report-15-3304", "r num")}
                                  data-native-key="report-15-3304"
                                >
                                  {ui.text("report-15-3305", "0")}
                                </td>
                                <td data-native-key="report-15-3306">
                                  <span
                                    className={ui.className("report-15-3307", "rv-pill")}
                                    style={{ background: "#FBE4E0", color: "#A3241F" }}
                                    data-native-key="report-15-3307"
                                  >
                                    {ui.text("report-15-3308", "Low")}
                                  </span>
                                </td>
                                <td data-native-key="report-15-3309">
                                  {ui.text("report-15-3310", "10-Dec-2026")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-15-3311") && (
                              <tr
                                data-lead={"L-0449"}
                                title={"Open L-0449"}
                                data-native-key="report-15-3311"
                                onClick={(event) => ui.activate("report-15-3311", event)}
                              >
                                <td
                                  className={ui.className("report-15-3312", "stk")}
                                  data-native-key="report-15-3312"
                                >
                                  {ui.text("report-15-3313", "L-0449")}
                                </td>
                                <td
                                  className={ui.className("report-15-3314", "w stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-15-3314"
                                >
                                  {ui.text("report-15-3315", "Maryadha Ramana")}
                                </td>
                                <td
                                  className={ui.className("report-15-3316", "r num")}
                                  data-native-key="report-15-3316"
                                >
                                  {ui.text("report-15-3317", "1")}
                                </td>
                                <td
                                  className={ui.className("report-15-3318", "r num")}
                                  data-native-key="report-15-3318"
                                >
                                  {ui.text("report-15-3319", "1")}
                                </td>
                                <td data-native-key="report-15-3320">
                                  {ui.text("report-15-3321", "Dilsukhnagar")}
                                </td>
                                <td data-native-key="report-15-3322">
                                  {ui.text("report-15-3323", "Restaurant")}
                                </td>
                                <td data-native-key="report-15-3324">
                                  {ui.text("report-15-3325", "Naveen Kumar S")}
                                </td>
                                <td data-native-key="report-15-3326">
                                  {ui.text("report-15-3327", "Site Survey")}
                                </td>
                                <td data-native-key="report-15-3328">
                                  <span
                                    className={ui.className("report-15-3329", "rv-pill")}
                                    style={{ background: "#E4ECF5", color: "#2F5D8A" }}
                                    data-native-key="report-15-3329"
                                  >
                                    {ui.text("report-15-3330", "Open")}
                                  </span>
                                </td>
                                <td data-native-key="report-15-3331">
                                  {ui.text("report-15-3332", "Go Gas")}
                                </td>
                                <td
                                  className={ui.className("report-15-3333", "w")}
                                  data-native-key="report-15-3333"
                                >
                                  {ui.text("report-15-3334", "Go Gas point, LB Nagar")}
                                </td>
                                <td data-native-key="report-15-3335">
                                  {ui.text("report-15-3336", "47.5 kg")}
                                </td>
                                <td
                                  className={ui.className("report-15-3337", "r num")}
                                  data-native-key="report-15-3337"
                                >
                                  {ui.text("report-15-3338", "26")}
                                </td>
                                <td
                                  className={ui.className("report-15-3339", "r num")}
                                  data-native-key="report-15-3339"
                                >
                                  {ui.text("report-15-3340", "₹4,250")}
                                </td>
                                <td
                                  className={ui.className("report-15-3341", "r num")}
                                  data-native-key="report-15-3341"
                                >
                                  {ui.text("report-15-3342", "₹120")}
                                </td>
                                <td
                                  className={ui.className("report-15-3343", "r num")}
                                  data-native-key="report-15-3343"
                                >
                                  {ui.text("report-15-3344", "₹4,190")}
                                </td>
                                <td
                                  className={ui.className("report-15-3345", "r num")}
                                  data-native-key="report-15-3345"
                                >
                                  {ui.text("report-15-3346", "₹45")}
                                </td>
                                <td
                                  className={ui.className("report-15-3347", "r num")}
                                  data-native-key="report-15-3347"
                                >
                                  {ui.text("report-15-3348", "₹1.09 L")}
                                </td>
                                <td
                                  className={ui.className("report-15-3349", "r num")}
                                  data-native-key="report-15-3349"
                                >
                                  {ui.text("report-15-3350", "₹13.07 L")}
                                </td>
                                <td
                                  className={ui.className("report-15-3351", "r num")}
                                  data-native-key="report-15-3351"
                                >
                                  {ui.text("report-15-3352", "0")}
                                </td>
                                <td data-native-key="report-15-3353">
                                  <span
                                    className={ui.className("report-15-3354", "rv-pill")}
                                    style={{ background: "#FBE4E0", color: "#A3241F" }}
                                    data-native-key="report-15-3354"
                                  >
                                    {ui.text("report-15-3355", "Low")}
                                  </span>
                                </td>
                                <td data-native-key="report-15-3356">
                                  {ui.text("report-15-3357", "04-Dec-2026")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-15-3358") && (
                              <tr
                                data-lead={"L-0466"}
                                title={"Open L-0466"}
                                data-native-key="report-15-3358"
                                onClick={(event) => ui.activate("report-15-3358", event)}
                              >
                                <td
                                  className={ui.className("report-15-3359", "stk")}
                                  data-native-key="report-15-3359"
                                >
                                  {ui.text("report-15-3360", "L-0466")}
                                </td>
                                <td
                                  className={ui.className("report-15-3361", "w stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-15-3361"
                                >
                                  {ui.text("report-15-3362", "City Care Clinic")}
                                </td>
                                <td
                                  className={ui.className("report-15-3363", "r num")}
                                  data-native-key="report-15-3363"
                                >
                                  {ui.text("report-15-3364", "1")}
                                </td>
                                <td
                                  className={ui.className("report-15-3365", "r num")}
                                  data-native-key="report-15-3365"
                                >
                                  {ui.text("report-15-3366", "1")}
                                </td>
                                <td data-native-key="report-15-3367">
                                  {ui.text("report-15-3368", "Nagole")}
                                </td>
                                <td data-native-key="report-15-3369">
                                  {ui.text("report-15-3370", "Hospital")}
                                </td>
                                <td data-native-key="report-15-3371">
                                  {ui.text("report-15-3372", "Ravi Kumar")}
                                </td>
                                <td data-native-key="report-15-3373">{ui.text("report-15-3374", "New")}</td>
                                <td data-native-key="report-15-3375">
                                  <span
                                    className={ui.className("report-15-3376", "rv-pill")}
                                    style={{ background: "#E4ECF5", color: "#2F5D8A" }}
                                    data-native-key="report-15-3376"
                                  >
                                    {ui.text("report-15-3377", "Open")}
                                  </span>
                                </td>
                                <td data-native-key="report-15-3378">{ui.text("report-15-3379", "Pure")}</td>
                                <td
                                  className={ui.className("report-15-3380", "w")}
                                  data-native-key="report-15-3380"
                                >
                                  {ui.text("report-15-3381", "Pure Gas dealer, Kukatpally")}
                                </td>
                                <td data-native-key="report-15-3382">{ui.text("report-15-3383", "19 kg")}</td>
                                <td
                                  className={ui.className("report-15-3384", "r num")}
                                  data-native-key="report-15-3384"
                                >
                                  {ui.text("report-15-3385", "8")}
                                </td>
                                <td
                                  className={ui.className("report-15-3386", "r num")}
                                  data-native-key="report-15-3386"
                                >
                                  {ui.text("report-15-3387", "₹1,775")}
                                </td>
                                <td
                                  className={ui.className("report-15-3388", "r num")}
                                  data-native-key="report-15-3388"
                                >
                                  {ui.text("report-15-3389", "₹40")}
                                </td>
                                <td
                                  className={ui.className("report-15-3390", "r num")}
                                  data-native-key="report-15-3390"
                                >
                                  {ui.text("report-15-3391", "₹1,690")}
                                </td>
                                <td
                                  className={ui.className("report-15-3392", "r num")}
                                  data-native-key="report-15-3392"
                                >
                                  {ui.text("report-15-3393", "₹60")}
                                </td>
                                <td
                                  className={ui.className("report-15-3394", "r num")}
                                  data-native-key="report-15-3394"
                                >
                                  {ui.text("report-15-3395", "₹13,520")}
                                </td>
                                <td
                                  className={ui.className("report-15-3396", "r num")}
                                  data-native-key="report-15-3396"
                                >
                                  {ui.text("report-15-3397", "₹1.62 L")}
                                </td>
                                <td
                                  className={ui.className("report-15-3398", "r num")}
                                  data-native-key="report-15-3398"
                                >
                                  {ui.text("report-15-3399", "0")}
                                </td>
                                <td data-native-key="report-15-3400">
                                  <span
                                    className={ui.className("report-15-3401", "rv-pill")}
                                    style={{ background: "#FBE4E0", color: "#A3241F" }}
                                    data-native-key="report-15-3401"
                                  >
                                    {ui.text("report-15-3402", "Low")}
                                  </span>
                                </td>
                                <td data-native-key="report-15-3403">
                                  {ui.text("report-15-3404", "05-Dec-2026")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-15-3405") && (
                              <tr
                                data-lead={"L-0459"}
                                title={"Open L-0459"}
                                data-native-key="report-15-3405"
                                onClick={(event) => ui.activate("report-15-3405", event)}
                              >
                                <td
                                  className={ui.className("report-15-3406", "stk")}
                                  data-native-key="report-15-3406"
                                >
                                  {ui.text("report-15-3407", "L-0459")}
                                </td>
                                <td
                                  className={ui.className("report-15-3408", "w stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-15-3408"
                                >
                                  {ui.text("report-15-3409", "Deccan Pharma canteen")}
                                </td>
                                <td
                                  className={ui.className("report-15-3410", "r num")}
                                  data-native-key="report-15-3410"
                                >
                                  {ui.text("report-15-3411", "1")}
                                </td>
                                <td
                                  className={ui.className("report-15-3412", "r num")}
                                  data-native-key="report-15-3412"
                                >
                                  {ui.text("report-15-3413", "1")}
                                </td>
                                <td data-native-key="report-15-3414">
                                  {ui.text("report-15-3415", "Dundigal")}
                                </td>
                                <td data-native-key="report-15-3416">
                                  {ui.text("report-15-3417", "Industrial canteen")}
                                </td>
                                <td data-native-key="report-15-3418">
                                  {ui.text("report-15-3419", "Ravi Kumar")}
                                </td>
                                <td data-native-key="report-15-3420">
                                  {ui.text("report-15-3421", "Proposal Sent")}
                                </td>
                                <td data-native-key="report-15-3422">
                                  <span
                                    className={ui.className("report-15-3423", "rv-pill")}
                                    style={{ background: "#E4ECF5", color: "#2F5D8A" }}
                                    data-native-key="report-15-3423"
                                  >
                                    {ui.text("report-15-3424", "Open")}
                                  </span>
                                </td>
                                <td data-native-key="report-15-3425">{ui.text("report-15-3426", "Total")}</td>
                                <td
                                  className={ui.className("report-15-3427", "w")}
                                  data-native-key="report-15-3427"
                                >
                                  {ui.text("report-15-3428", "Total Gas, Balanagar")}
                                </td>
                                <td data-native-key="report-15-3429">
                                  {ui.text("report-15-3430", "47.5 kg")}
                                </td>
                                <td
                                  className={ui.className("report-15-3431", "r num")}
                                  data-native-key="report-15-3431"
                                >
                                  {ui.text("report-15-3432", "12")}
                                </td>
                                <td
                                  className={ui.className("report-15-3433", "r num")}
                                  data-native-key="report-15-3433"
                                >
                                  {ui.text("report-15-3434", "₹4,300")}
                                </td>
                                <td
                                  className={ui.className("report-15-3435", "r num")}
                                  data-native-key="report-15-3435"
                                >
                                  {ui.text("report-15-3436", "₹60")}
                                </td>
                                <td
                                  className={ui.className("report-15-3437", "r num")}
                                  data-native-key="report-15-3437"
                                >
                                  {ui.text("report-15-3438", "₹4,190")}
                                </td>
                                <td
                                  className={ui.className("report-15-3439", "r num")}
                                  data-native-key="report-15-3439"
                                >
                                  {ui.text("report-15-3440", "₹30")}
                                </td>
                                <td
                                  className={ui.className("report-15-3441", "r num")}
                                  data-native-key="report-15-3441"
                                >
                                  {ui.text("report-15-3442", "₹50,280")}
                                </td>
                                <td
                                  className={ui.className("report-15-3443", "r num")}
                                  data-native-key="report-15-3443"
                                >
                                  {ui.text("report-15-3444", "₹6.03 L")}
                                </td>
                                <td
                                  className={ui.className("report-15-3445", "r num")}
                                  data-native-key="report-15-3445"
                                >
                                  {ui.text("report-15-3446", "0")}
                                </td>
                                <td data-native-key="report-15-3447">
                                  <span
                                    className={ui.className("report-15-3448", "rv-pill")}
                                    style={{ background: "#FBE4E0", color: "#A3241F" }}
                                    data-native-key="report-15-3448"
                                  >
                                    {ui.text("report-15-3449", "Low")}
                                  </span>
                                </td>
                                <td data-native-key="report-15-3450">
                                  {ui.text("report-15-3451", "04-Dec-2026")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-15-3452") && (
                              <tr
                                data-lead={"L-0444"}
                                title={"Open L-0444"}
                                data-native-key="report-15-3452"
                                onClick={(event) => ui.activate("report-15-3452", event)}
                              >
                                <td
                                  className={ui.className("report-15-3453", "stk")}
                                  data-native-key="report-15-3453"
                                >
                                  {ui.text("report-15-3454", "L-0444")}
                                </td>
                                <td
                                  className={ui.className("report-15-3455", "w stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-15-3455"
                                >
                                  {ui.text("report-15-3456", "Sri Balaji Family Dhaba")}
                                </td>
                                <td
                                  className={ui.className("report-15-3457", "r num")}
                                  data-native-key="report-15-3457"
                                >
                                  {ui.text("report-15-3458", "1")}
                                </td>
                                <td
                                  className={ui.className("report-15-3459", "r num")}
                                  data-native-key="report-15-3459"
                                >
                                  {ui.text("report-15-3460", "1")}
                                </td>
                                <td data-native-key="report-15-3461">
                                  {ui.text("report-15-3462", "Hayathnagar")}
                                </td>
                                <td data-native-key="report-15-3463">{ui.text("report-15-3464", "Dhaba")}</td>
                                <td data-native-key="report-15-3465">
                                  {ui.text("report-15-3466", "Akshay")}
                                </td>
                                <td data-native-key="report-15-3467">{ui.text("report-15-3468", "Won")}</td>
                                <td data-native-key="report-15-3469">
                                  <span
                                    className={ui.className("report-15-3470", "rv-pill")}
                                    style={{ background: "#E3F1E7", color: "#1B5E3F" }}
                                    data-native-key="report-15-3470"
                                  >
                                    {ui.text("report-15-3471", "Supplying")}
                                  </span>
                                </td>
                                <td data-native-key="report-15-3472">
                                  {ui.text("report-15-3473", "Indane")}
                                </td>
                                <td
                                  className={ui.className("report-15-3474", "w")}
                                  data-native-key="report-15-3474"
                                >
                                  {ui.text("report-15-3475", "Sri Sai Gas Agency")}
                                </td>
                                <td data-native-key="report-15-3476">{ui.text("report-15-3477", "19 kg")}</td>
                                <td
                                  className={ui.className("report-15-3478", "r num")}
                                  data-native-key="report-15-3478"
                                >
                                  {ui.text("report-15-3479", "24")}
                                </td>
                                <td
                                  className={ui.className("report-15-3480", "r num")}
                                  data-native-key="report-15-3480"
                                >
                                  {ui.text("report-15-3481", "₹1,825")}
                                </td>
                                <td
                                  className={ui.className("report-15-3482", "r num")}
                                  data-native-key="report-15-3482"
                                >
                                  {ui.text("report-15-3483", "₹80")}
                                </td>
                                <td
                                  className={ui.className("report-15-3484", "r num")}
                                  data-native-key="report-15-3484"
                                >
                                  {ui.text("report-15-3485", "₹1,690")}
                                </td>
                                <td
                                  className={ui.className("report-15-3486", "r num")}
                                  data-native-key="report-15-3486"
                                >
                                  {ui.text("report-15-3487", "₹45")}
                                </td>
                                <td
                                  className={ui.className("report-15-3488", "r num")}
                                  data-native-key="report-15-3488"
                                >
                                  {ui.text("report-15-3489", "₹40,560")}
                                </td>
                                <td
                                  className={ui.className("report-15-3490", "r num")}
                                  data-native-key="report-15-3490"
                                >
                                  {ui.text("report-15-3491", "₹4.87 L")}
                                </td>
                                <td
                                  className={ui.className("report-15-3492", "r num")}
                                  data-native-key="report-15-3492"
                                >
                                  {ui.text("report-15-3493", "0")}
                                </td>
                                <td data-native-key="report-15-3494">
                                  <span
                                    className={ui.className("report-15-3495", "rv-pill")}
                                    style={{ background: "#E3F1E7", color: "#1B5E3F" }}
                                    data-native-key="report-15-3495"
                                  >
                                    {ui.text("report-15-3496", "Supplying")}
                                  </span>
                                </td>
                                <td data-native-key="report-15-3497"></td>
                              </tr>
                            )}
                            {ui.visible("report-15-3498") && (
                              <tr
                                data-lead={"L-0431"}
                                title={"Open L-0431"}
                                data-native-key="report-15-3498"
                                onClick={(event) => ui.activate("report-15-3498", event)}
                              >
                                <td
                                  className={ui.className("report-15-3499", "stk")}
                                  data-native-key="report-15-3499"
                                >
                                  {ui.text("report-15-3500", "L-0431")}
                                </td>
                                <td
                                  className={ui.className("report-15-3501", "w stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-15-3501"
                                >
                                  {ui.text("report-15-3502", "Krupa Tiffin Centre")}
                                </td>
                                <td
                                  className={ui.className("report-15-3503", "r num")}
                                  data-native-key="report-15-3503"
                                >
                                  {ui.text("report-15-3504", "1")}
                                </td>
                                <td
                                  className={ui.className("report-15-3505", "r num")}
                                  data-native-key="report-15-3505"
                                >
                                  {ui.text("report-15-3506", "1")}
                                </td>
                                <td data-native-key="report-15-3507">
                                  {ui.text("report-15-3508", "Hayathnagar")}
                                </td>
                                <td data-native-key="report-15-3509">
                                  {ui.text("report-15-3510", "Tiffin centre")}
                                </td>
                                <td data-native-key="report-15-3511">
                                  {ui.text("report-15-3512", "Naveen Kumar S")}
                                </td>
                                <td data-native-key="report-15-3513">{ui.text("report-15-3514", "Won")}</td>
                                <td data-native-key="report-15-3515">
                                  <span
                                    className={ui.className("report-15-3516", "rv-pill")}
                                    style={{ background: "#E3F1E7", color: "#1B5E3F" }}
                                    data-native-key="report-15-3516"
                                  >
                                    {ui.text("report-15-3517", "Supplying")}
                                  </span>
                                </td>
                                <td data-native-key="report-15-3518">{ui.text("report-15-3519", "HP")}</td>
                                <td
                                  className={ui.className("report-15-3520", "w")}
                                  data-native-key="report-15-3520"
                                >
                                  {ui.text("report-15-3521", "Lakshmi Indane Services")}
                                </td>
                                <td data-native-key="report-15-3522">{ui.text("report-15-3523", "19 kg")}</td>
                                <td
                                  className={ui.className("report-15-3524", "r num")}
                                  data-native-key="report-15-3524"
                                >
                                  {ui.text("report-15-3525", "16")}
                                </td>
                                <td
                                  className={ui.className("report-15-3526", "r num")}
                                  data-native-key="report-15-3526"
                                >
                                  {ui.text("report-15-3527", "₹1,750")}
                                </td>
                                <td
                                  className={ui.className("report-15-3528", "r num")}
                                  data-native-key="report-15-3528"
                                >
                                  {ui.text("report-15-3529", "₹100")}
                                </td>
                                <td
                                  className={ui.className("report-15-3530", "r num")}
                                  data-native-key="report-15-3530"
                                >
                                  {ui.text("report-15-3531", "₹1,690")}
                                </td>
                                <td
                                  className={ui.className("report-15-3532", "r num")}
                                  data-native-key="report-15-3532"
                                >
                                  {ui.text("report-15-3533", "₹60")}
                                </td>
                                <td
                                  className={ui.className("report-15-3534", "r num")}
                                  data-native-key="report-15-3534"
                                >
                                  {ui.text("report-15-3535", "₹27,040")}
                                </td>
                                <td
                                  className={ui.className("report-15-3536", "r num")}
                                  data-native-key="report-15-3536"
                                >
                                  {ui.text("report-15-3537", "₹3.24 L")}
                                </td>
                                <td
                                  className={ui.className("report-15-3538", "r num")}
                                  data-native-key="report-15-3538"
                                >
                                  {ui.text("report-15-3539", "0")}
                                </td>
                                <td data-native-key="report-15-3540">
                                  <span
                                    className={ui.className("report-15-3541", "rv-pill")}
                                    style={{ background: "#E3F1E7", color: "#1B5E3F" }}
                                    data-native-key="report-15-3541"
                                  >
                                    {ui.text("report-15-3542", "Supplying")}
                                  </span>
                                </td>
                                <td data-native-key="report-15-3543"></td>
                              </tr>
                            )}
                            {ui.visible("report-15-3544") && (
                              <tr
                                data-lead={"L-0402"}
                                title={"Open L-0402"}
                                data-native-key="report-15-3544"
                                onClick={(event) => ui.activate("report-15-3544", event)}
                              >
                                <td
                                  className={ui.className("report-15-3545", "stk")}
                                  data-native-key="report-15-3545"
                                >
                                  {ui.text("report-15-3546", "L-0402")}
                                </td>
                                <td
                                  className={ui.className("report-15-3547", "w stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-15-3547"
                                >
                                  {ui.text("report-15-3548", "Karachi Bakery")}
                                </td>
                                <td
                                  className={ui.className("report-15-3549", "r num")}
                                  data-native-key="report-15-3549"
                                >
                                  {ui.text("report-15-3550", "1")}
                                </td>
                                <td
                                  className={ui.className("report-15-3551", "r num")}
                                  data-native-key="report-15-3551"
                                >
                                  {ui.text("report-15-3552", "1")}
                                </td>
                                <td data-native-key="report-15-3553">
                                  {ui.text("report-15-3554", "Saroornagar")}
                                </td>
                                <td data-native-key="report-15-3555">
                                  {ui.text("report-15-3556", "Bakery")}
                                </td>
                                <td data-native-key="report-15-3557">
                                  {ui.text("report-15-3558", "Sneha Verma")}
                                </td>
                                <td data-native-key="report-15-3559">{ui.text("report-15-3560", "Won")}</td>
                                <td data-native-key="report-15-3561">
                                  <span
                                    className={ui.className("report-15-3562", "rv-pill")}
                                    style={{ background: "#E3F1E7", color: "#1B5E3F" }}
                                    data-native-key="report-15-3562"
                                  >
                                    {ui.text("report-15-3563", "Supplying")}
                                  </span>
                                </td>
                                <td data-native-key="report-15-3564">
                                  {ui.text("report-15-3565", "Bharat")}
                                </td>
                                <td
                                  className={ui.className("report-15-3566", "w")}
                                  data-native-key="report-15-3566"
                                >
                                  {ui.text("report-15-3567", "Vijaya Bharat Gas")}
                                </td>
                                <td data-native-key="report-15-3568">
                                  {ui.text("report-15-3569", "47.5 kg")}
                                </td>
                                <td
                                  className={ui.className("report-15-3570", "r num")}
                                  data-native-key="report-15-3570"
                                >
                                  {ui.text("report-15-3571", "30")}
                                </td>
                                <td
                                  className={ui.className("report-15-3572", "r num")}
                                  data-native-key="report-15-3572"
                                >
                                  {ui.text("report-15-3573", "₹4,275")}
                                </td>
                                <td
                                  className={ui.className("report-15-3574", "r num")}
                                  data-native-key="report-15-3574"
                                >
                                  {ui.text("report-15-3575", "₹120")}
                                </td>
                                <td
                                  className={ui.className("report-15-3576", "r num")}
                                  data-native-key="report-15-3576"
                                >
                                  {ui.text("report-15-3577", "₹4,190")}
                                </td>
                                <td
                                  className={ui.className("report-15-3578", "r num")}
                                  data-native-key="report-15-3578"
                                >
                                  {ui.text("report-15-3579", "₹30")}
                                </td>
                                <td
                                  className={ui.className("report-15-3580", "r num")}
                                  data-native-key="report-15-3580"
                                >
                                  {ui.text("report-15-3581", "₹1.26 L")}
                                </td>
                                <td
                                  className={ui.className("report-15-3582", "r num")}
                                  data-native-key="report-15-3582"
                                >
                                  {ui.text("report-15-3583", "₹15.08 L")}
                                </td>
                                <td
                                  className={ui.className("report-15-3584", "r num")}
                                  data-native-key="report-15-3584"
                                >
                                  {ui.text("report-15-3585", "0")}
                                </td>
                                <td data-native-key="report-15-3586">
                                  <span
                                    className={ui.className("report-15-3587", "rv-pill")}
                                    style={{ background: "#E3F1E7", color: "#1B5E3F" }}
                                    data-native-key="report-15-3587"
                                  >
                                    {ui.text("report-15-3588", "Supplying")}
                                  </span>
                                </td>
                                <td data-native-key="report-15-3589"></td>
                              </tr>
                            )}
                            {ui.visible("report-15-3590") && (
                              <tr
                                data-lead={"L-0402"}
                                title={"Open L-0402"}
                                data-native-key="report-15-3590"
                                onClick={(event) => ui.activate("report-15-3590", event)}
                              >
                                <td
                                  className={ui.className("report-15-3591", "stk")}
                                  data-native-key="report-15-3591"
                                >
                                  {ui.text("report-15-3592", "L-0402")}
                                </td>
                                <td
                                  className={ui.className("report-15-3593", "w stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-15-3593"
                                >
                                  {ui.text("report-15-3594", "Karachi Bakery")}
                                </td>
                                <td
                                  className={ui.className("report-15-3595", "r num")}
                                  data-native-key="report-15-3595"
                                >
                                  {ui.text("report-15-3596", "2")}
                                </td>
                                <td
                                  className={ui.className("report-15-3597", "r num")}
                                  data-native-key="report-15-3597"
                                >
                                  {ui.text("report-15-3598", "0")}
                                </td>
                                <td data-native-key="report-15-3599">
                                  {ui.text("report-15-3600", "Saroornagar")}
                                </td>
                                <td data-native-key="report-15-3601">
                                  {ui.text("report-15-3602", "Bakery")}
                                </td>
                                <td data-native-key="report-15-3603">
                                  {ui.text("report-15-3604", "Sneha Verma")}
                                </td>
                                <td data-native-key="report-15-3605">{ui.text("report-15-3606", "Won")}</td>
                                <td data-native-key="report-15-3607">
                                  <span
                                    className={ui.className("report-15-3608", "rv-pill")}
                                    style={{ background: "#E3F1E7", color: "#1B5E3F" }}
                                    data-native-key="report-15-3608"
                                  >
                                    {ui.text("report-15-3609", "Supplying")}
                                  </span>
                                </td>
                                <td data-native-key="report-15-3610">
                                  {ui.text("report-15-3611", "Local refiller")}
                                </td>
                                <td
                                  className={ui.className("report-15-3612", "w")}
                                  data-native-key="report-15-3612"
                                >
                                  {ui.text("report-15-3613", "Vijaya Bharat Gas")}
                                </td>
                                <td data-native-key="report-15-3614">{ui.text("report-15-3615", "19 kg")}</td>
                                <td
                                  className={ui.className("report-15-3616", "r num")}
                                  data-native-key="report-15-3616"
                                >
                                  {ui.text("report-15-3617", "14")}
                                </td>
                                <td
                                  className={ui.className("report-15-3618", "r num")}
                                  data-native-key="report-15-3618"
                                >
                                  {ui.text("report-15-3619", "₹1,640")}
                                </td>
                                <td
                                  className={ui.className("report-15-3620", "r num")}
                                  data-native-key="report-15-3620"
                                >
                                  {ui.text("report-15-3621", "₹0")}
                                </td>
                                <td
                                  className={ui.className("report-15-3622", "r num")}
                                  data-native-key="report-15-3622"
                                >
                                  {ui.text("report-15-3623", "₹1,690")}
                                </td>
                                <td
                                  className={ui.className("report-15-3624", "r num")}
                                  data-native-key="report-15-3624"
                                >
                                  {ui.text("report-15-3625", "₹25")}
                                </td>
                                <td
                                  className={ui.className("report-15-3626", "r num")}
                                  data-native-key="report-15-3626"
                                >
                                  {ui.text("report-15-3627", "₹23,660")}
                                </td>
                                <td
                                  className={ui.className("report-15-3628", "r num")}
                                  data-native-key="report-15-3628"
                                >
                                  {ui.text("report-15-3629", "₹2.84 L")}
                                </td>
                                <td
                                  className={ui.className("report-15-3630", "r num")}
                                  data-native-key="report-15-3630"
                                >
                                  {ui.text("report-15-3631", "0")}
                                </td>
                                <td data-native-key="report-15-3632">
                                  <span
                                    className={ui.className("report-15-3633", "rv-pill")}
                                    style={{ background: "#E3F1E7", color: "#1B5E3F" }}
                                    data-native-key="report-15-3633"
                                  >
                                    {ui.text("report-15-3634", "Supplying")}
                                  </span>
                                </td>
                                <td data-native-key="report-15-3635"></td>
                              </tr>
                            )}
                            {ui.visible("report-15-3636") && (
                              <tr
                                data-lead={"L-0388"}
                                title={"Open L-0388"}
                                data-native-key="report-15-3636"
                                onClick={(event) => ui.activate("report-15-3636", event)}
                              >
                                <td
                                  className={ui.className("report-15-3637", "stk")}
                                  data-native-key="report-15-3637"
                                >
                                  {ui.text("report-15-3638", "L-0388")}
                                </td>
                                <td
                                  className={ui.className("report-15-3639", "w stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-15-3639"
                                >
                                  {ui.text("report-15-3640", "Nilachal Bakery")}
                                </td>
                                <td
                                  className={ui.className("report-15-3641", "r num")}
                                  data-native-key="report-15-3641"
                                >
                                  {ui.text("report-15-3642", "1")}
                                </td>
                                <td
                                  className={ui.className("report-15-3643", "r num")}
                                  data-native-key="report-15-3643"
                                >
                                  {ui.text("report-15-3644", "1")}
                                </td>
                                <td data-native-key="report-15-3645">
                                  {ui.text("report-15-3646", "Vanasthalipuram")}
                                </td>
                                <td data-native-key="report-15-3647">
                                  {ui.text("report-15-3648", "Bakery")}
                                </td>
                                <td data-native-key="report-15-3649">
                                  {ui.text("report-15-3650", "Dhiraj")}
                                </td>
                                <td data-native-key="report-15-3651">{ui.text("report-15-3652", "Won")}</td>
                                <td data-native-key="report-15-3653">
                                  <span
                                    className={ui.className("report-15-3654", "rv-pill")}
                                    style={{ background: "#E3F1E7", color: "#1B5E3F" }}
                                    data-native-key="report-15-3654"
                                  >
                                    {ui.text("report-15-3655", "Supplying")}
                                  </span>
                                </td>
                                <td data-native-key="report-15-3656">
                                  {ui.text("report-15-3657", "Super Gas")}
                                </td>
                                <td
                                  className={ui.className("report-15-3658", "w")}
                                  data-native-key="report-15-3658"
                                >
                                  {ui.text("report-15-3659", "Super Gas depot, Uppal")}
                                </td>
                                <td data-native-key="report-15-3660">{ui.text("report-15-3661", "19 kg")}</td>
                                <td
                                  className={ui.className("report-15-3662", "r num")}
                                  data-native-key="report-15-3662"
                                >
                                  {ui.text("report-15-3663", "20")}
                                </td>
                                <td
                                  className={ui.className("report-15-3664", "r num")}
                                  data-native-key="report-15-3664"
                                >
                                  {ui.text("report-15-3665", "₹1,800")}
                                </td>
                                <td
                                  className={ui.className("report-15-3666", "r num")}
                                  data-native-key="report-15-3666"
                                >
                                  {ui.text("report-15-3667", "₹40")}
                                </td>
                                <td
                                  className={ui.className("report-15-3668", "r num")}
                                  data-native-key="report-15-3668"
                                >
                                  {ui.text("report-15-3669", "₹1,690")}
                                </td>
                                <td
                                  className={ui.className("report-15-3670", "r num")}
                                  data-native-key="report-15-3670"
                                >
                                  {ui.text("report-15-3671", "₹45")}
                                </td>
                                <td
                                  className={ui.className("report-15-3672", "r num")}
                                  data-native-key="report-15-3672"
                                >
                                  {ui.text("report-15-3673", "₹33,800")}
                                </td>
                                <td
                                  className={ui.className("report-15-3674", "r num")}
                                  data-native-key="report-15-3674"
                                >
                                  {ui.text("report-15-3675", "₹4.06 L")}
                                </td>
                                <td
                                  className={ui.className("report-15-3676", "r num")}
                                  data-native-key="report-15-3676"
                                >
                                  {ui.text("report-15-3677", "0")}
                                </td>
                                <td data-native-key="report-15-3678">
                                  <span
                                    className={ui.className("report-15-3679", "rv-pill")}
                                    style={{ background: "#E3F1E7", color: "#1B5E3F" }}
                                    data-native-key="report-15-3679"
                                  >
                                    {ui.text("report-15-3680", "Supplying")}
                                  </span>
                                </td>
                                <td data-native-key="report-15-3681"></td>
                              </tr>
                            )}
                            {ui.visible("report-15-3682") && (
                              <tr
                                data-lead={"L-0395"}
                                title={"Open L-0395"}
                                data-native-key="report-15-3682"
                                onClick={(event) => ui.activate("report-15-3682", event)}
                              >
                                <td
                                  className={ui.className("report-15-3683", "stk")}
                                  data-native-key="report-15-3683"
                                >
                                  {ui.text("report-15-3684", "L-0395")}
                                </td>
                                <td
                                  className={ui.className("report-15-3685", "w stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-15-3685"
                                >
                                  {ui.text("report-15-3686", "Sagar Biryani House")}
                                </td>
                                <td
                                  className={ui.className("report-15-3687", "r num")}
                                  data-native-key="report-15-3687"
                                >
                                  {ui.text("report-15-3688", "1")}
                                </td>
                                <td
                                  className={ui.className("report-15-3689", "r num")}
                                  data-native-key="report-15-3689"
                                >
                                  {ui.text("report-15-3690", "1")}
                                </td>
                                <td data-native-key="report-15-3691">
                                  {ui.text("report-15-3692", "Dilsukhnagar")}
                                </td>
                                <td data-native-key="report-15-3693">
                                  {ui.text("report-15-3694", "Restaurant")}
                                </td>
                                <td data-native-key="report-15-3695">
                                  {ui.text("report-15-3696", "Akshay")}
                                </td>
                                <td data-native-key="report-15-3697">{ui.text("report-15-3698", "Won")}</td>
                                <td data-native-key="report-15-3699">
                                  <span
                                    className={ui.className("report-15-3700", "rv-pill")}
                                    style={{ background: "#E3F1E7", color: "#1B5E3F" }}
                                    data-native-key="report-15-3700"
                                  >
                                    {ui.text("report-15-3701", "Supplying")}
                                  </span>
                                </td>
                                <td data-native-key="report-15-3702">
                                  {ui.text("report-15-3703", "Go Gas")}
                                </td>
                                <td
                                  className={ui.className("report-15-3704", "w")}
                                  data-native-key="report-15-3704"
                                >
                                  {ui.text("report-15-3705", "Go Gas point, LB Nagar")}
                                </td>
                                <td data-native-key="report-15-3706">{ui.text("report-15-3707", "19 kg")}</td>
                                <td
                                  className={ui.className("report-15-3708", "r num")}
                                  data-native-key="report-15-3708"
                                >
                                  {ui.text("report-15-3709", "64")}
                                </td>
                                <td
                                  className={ui.className("report-15-3710", "r num")}
                                  data-native-key="report-15-3710"
                                >
                                  {ui.text("report-15-3711", "₹1,825")}
                                </td>
                                <td
                                  className={ui.className("report-15-3712", "r num")}
                                  data-native-key="report-15-3712"
                                >
                                  {ui.text("report-15-3713", "₹60")}
                                </td>
                                <td
                                  className={ui.className("report-15-3714", "r num")}
                                  data-native-key="report-15-3714"
                                >
                                  {ui.text("report-15-3715", "₹1,690")}
                                </td>
                                <td
                                  className={ui.className("report-15-3716", "r num")}
                                  data-native-key="report-15-3716"
                                >
                                  {ui.text("report-15-3717", "₹60")}
                                </td>
                                <td
                                  className={ui.className("report-15-3718", "r num")}
                                  data-native-key="report-15-3718"
                                >
                                  {ui.text("report-15-3719", "₹1.08 L")}
                                </td>
                                <td
                                  className={ui.className("report-15-3720", "r num")}
                                  data-native-key="report-15-3720"
                                >
                                  {ui.text("report-15-3721", "₹12.98 L")}
                                </td>
                                <td
                                  className={ui.className("report-15-3722", "r num")}
                                  data-native-key="report-15-3722"
                                >
                                  {ui.text("report-15-3723", "0")}
                                </td>
                                <td data-native-key="report-15-3724">
                                  <span
                                    className={ui.className("report-15-3725", "rv-pill")}
                                    style={{ background: "#E3F1E7", color: "#1B5E3F" }}
                                    data-native-key="report-15-3725"
                                  >
                                    {ui.text("report-15-3726", "Supplying")}
                                  </span>
                                </td>
                                <td data-native-key="report-15-3727"></td>
                              </tr>
                            )}
                            {ui.visible("report-15-3728") && (
                              <tr
                                data-lead={"L-0397"}
                                title={"Open L-0397"}
                                data-native-key="report-15-3728"
                                onClick={(event) => ui.activate("report-15-3728", event)}
                              >
                                <td
                                  className={ui.className("report-15-3729", "stk")}
                                  data-native-key="report-15-3729"
                                >
                                  {ui.text("report-15-3730", "L-0397")}
                                </td>
                                <td
                                  className={ui.className("report-15-3731", "w stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-15-3731"
                                >
                                  {ui.text("report-15-3732", "Hotel Krishna Residency")}
                                </td>
                                <td
                                  className={ui.className("report-15-3733", "r num")}
                                  data-native-key="report-15-3733"
                                >
                                  {ui.text("report-15-3734", "1")}
                                </td>
                                <td
                                  className={ui.className("report-15-3735", "r num")}
                                  data-native-key="report-15-3735"
                                >
                                  {ui.text("report-15-3736", "1")}
                                </td>
                                <td data-native-key="report-15-3737">
                                  {ui.text("report-15-3738", "Saroornagar")}
                                </td>
                                <td data-native-key="report-15-3739">{ui.text("report-15-3740", "Hotel")}</td>
                                <td data-native-key="report-15-3741">
                                  {ui.text("report-15-3742", "Akshay")}
                                </td>
                                <td data-native-key="report-15-3743">{ui.text("report-15-3744", "Won")}</td>
                                <td data-native-key="report-15-3745">
                                  <span
                                    className={ui.className("report-15-3746", "rv-pill")}
                                    style={{ background: "#E3F1E7", color: "#1B5E3F" }}
                                    data-native-key="report-15-3746"
                                  >
                                    {ui.text("report-15-3747", "Supplying")}
                                  </span>
                                </td>
                                <td data-native-key="report-15-3748">{ui.text("report-15-3749", "Pure")}</td>
                                <td
                                  className={ui.className("report-15-3750", "w")}
                                  data-native-key="report-15-3750"
                                >
                                  {ui.text("report-15-3751", "Pure Gas dealer, Kukatpally")}
                                </td>
                                <td data-native-key="report-15-3752">
                                  {ui.text("report-15-3753", "47.5 kg")}
                                </td>
                                <td
                                  className={ui.className("report-15-3754", "r num")}
                                  data-native-key="report-15-3754"
                                >
                                  {ui.text("report-15-3755", "22")}
                                </td>
                                <td
                                  className={ui.className("report-15-3756", "r num")}
                                  data-native-key="report-15-3756"
                                >
                                  {ui.text("report-15-3757", "₹4,250")}
                                </td>
                                <td
                                  className={ui.className("report-15-3758", "r num")}
                                  data-native-key="report-15-3758"
                                >
                                  {ui.text("report-15-3759", "₹80")}
                                </td>
                                <td
                                  className={ui.className("report-15-3760", "r num")}
                                  data-native-key="report-15-3760"
                                >
                                  {ui.text("report-15-3761", "₹4,190")}
                                </td>
                                <td
                                  className={ui.className("report-15-3762", "r num")}
                                  data-native-key="report-15-3762"
                                >
                                  {ui.text("report-15-3763", "₹30")}
                                </td>
                                <td
                                  className={ui.className("report-15-3764", "r num")}
                                  data-native-key="report-15-3764"
                                >
                                  {ui.text("report-15-3765", "₹92,180")}
                                </td>
                                <td
                                  className={ui.className("report-15-3766", "r num")}
                                  data-native-key="report-15-3766"
                                >
                                  {ui.text("report-15-3767", "₹11.06 L")}
                                </td>
                                <td
                                  className={ui.className("report-15-3768", "r num")}
                                  data-native-key="report-15-3768"
                                >
                                  {ui.text("report-15-3769", "0")}
                                </td>
                                <td data-native-key="report-15-3770">
                                  <span
                                    className={ui.className("report-15-3771", "rv-pill")}
                                    style={{ background: "#E3F1E7", color: "#1B5E3F" }}
                                    data-native-key="report-15-3771"
                                  >
                                    {ui.text("report-15-3772", "Supplying")}
                                  </span>
                                </td>
                                <td data-native-key="report-15-3773"></td>
                              </tr>
                            )}
                            {ui.visible("report-15-3774") && (
                              <tr
                                data-lead={"L-0405"}
                                title={"Open L-0405"}
                                data-native-key="report-15-3774"
                                onClick={(event) => ui.activate("report-15-3774", event)}
                              >
                                <td
                                  className={ui.className("report-15-3775", "stk")}
                                  data-native-key="report-15-3775"
                                >
                                  {ui.text("report-15-3776", "L-0405")}
                                </td>
                                <td
                                  className={ui.className("report-15-3777", "w stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-15-3777"
                                >
                                  {ui.text("report-15-3778", "Vasavi Ladies Hostel")}
                                </td>
                                <td
                                  className={ui.className("report-15-3779", "r num")}
                                  data-native-key="report-15-3779"
                                >
                                  {ui.text("report-15-3780", "1")}
                                </td>
                                <td
                                  className={ui.className("report-15-3781", "r num")}
                                  data-native-key="report-15-3781"
                                >
                                  {ui.text("report-15-3782", "1")}
                                </td>
                                <td data-native-key="report-15-3783">
                                  {ui.text("report-15-3784", "Kothapet")}
                                </td>
                                <td data-native-key="report-15-3785">
                                  {ui.text("report-15-3786", "Hostel")}
                                </td>
                                <td data-native-key="report-15-3787">
                                  {ui.text("report-15-3788", "Ravi Kumar")}
                                </td>
                                <td data-native-key="report-15-3789">{ui.text("report-15-3790", "Won")}</td>
                                <td data-native-key="report-15-3791">
                                  <span
                                    className={ui.className("report-15-3792", "rv-pill")}
                                    style={{ background: "#E3F1E7", color: "#1B5E3F" }}
                                    data-native-key="report-15-3792"
                                  >
                                    {ui.text("report-15-3793", "Supplying")}
                                  </span>
                                </td>
                                <td data-native-key="report-15-3794">{ui.text("report-15-3795", "Total")}</td>
                                <td
                                  className={ui.className("report-15-3796", "w")}
                                  data-native-key="report-15-3796"
                                >
                                  {ui.text("report-15-3797", "Total Gas, Balanagar")}
                                </td>
                                <td data-native-key="report-15-3798">{ui.text("report-15-3799", "19 kg")}</td>
                                <td
                                  className={ui.className("report-15-3800", "r num")}
                                  data-native-key="report-15-3800"
                                >
                                  {ui.text("report-15-3801", "18")}
                                </td>
                                <td
                                  className={ui.className("report-15-3802", "r num")}
                                  data-native-key="report-15-3802"
                                >
                                  {ui.text("report-15-3803", "₹1,775")}
                                </td>
                                <td
                                  className={ui.className("report-15-3804", "r num")}
                                  data-native-key="report-15-3804"
                                >
                                  {ui.text("report-15-3805", "₹100")}
                                </td>
                                <td
                                  className={ui.className("report-15-3806", "r num")}
                                  data-native-key="report-15-3806"
                                >
                                  {ui.text("report-15-3807", "₹1,690")}
                                </td>
                                <td
                                  className={ui.className("report-15-3808", "r num")}
                                  data-native-key="report-15-3808"
                                >
                                  {ui.text("report-15-3809", "₹45")}
                                </td>
                                <td
                                  className={ui.className("report-15-3810", "r num")}
                                  data-native-key="report-15-3810"
                                >
                                  {ui.text("report-15-3811", "₹30,420")}
                                </td>
                                <td
                                  className={ui.className("report-15-3812", "r num")}
                                  data-native-key="report-15-3812"
                                >
                                  {ui.text("report-15-3813", "₹3.65 L")}
                                </td>
                                <td
                                  className={ui.className("report-15-3814", "r num")}
                                  data-native-key="report-15-3814"
                                >
                                  {ui.text("report-15-3815", "0")}
                                </td>
                                <td data-native-key="report-15-3816">
                                  <span
                                    className={ui.className("report-15-3817", "rv-pill")}
                                    style={{ background: "#E3F1E7", color: "#1B5E3F" }}
                                    data-native-key="report-15-3817"
                                  >
                                    {ui.text("report-15-3818", "Supplying")}
                                  </span>
                                </td>
                                <td data-native-key="report-15-3819"></td>
                              </tr>
                            )}
                            {ui.visible("report-15-3820") && (
                              <tr
                                data-lead={"L-0411"}
                                title={"Open L-0411"}
                                data-native-key="report-15-3820"
                                onClick={(event) => ui.activate("report-15-3820", event)}
                              >
                                <td
                                  className={ui.className("report-15-3821", "stk")}
                                  data-native-key="report-15-3821"
                                >
                                  {ui.text("report-15-3822", "L-0411")}
                                </td>
                                <td
                                  className={ui.className("report-15-3823", "w stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-15-3823"
                                >
                                  {ui.text("report-15-3824", "Sri Sai Sweets & Bakery")}
                                </td>
                                <td
                                  className={ui.className("report-15-3825", "r num")}
                                  data-native-key="report-15-3825"
                                >
                                  {ui.text("report-15-3826", "1")}
                                </td>
                                <td
                                  className={ui.className("report-15-3827", "r num")}
                                  data-native-key="report-15-3827"
                                >
                                  {ui.text("report-15-3828", "1")}
                                </td>
                                <td data-native-key="report-15-3829">
                                  {ui.text("report-15-3830", "B.N. Reddy Nagar")}
                                </td>
                                <td data-native-key="report-15-3831">
                                  {ui.text("report-15-3832", "Bakery")}
                                </td>
                                <td data-native-key="report-15-3833">
                                  {ui.text("report-15-3834", "Akshay")}
                                </td>
                                <td data-native-key="report-15-3835">{ui.text("report-15-3836", "Won")}</td>
                                <td data-native-key="report-15-3837">
                                  <span
                                    className={ui.className("report-15-3838", "rv-pill")}
                                    style={{ background: "#E3F1E7", color: "#1B5E3F" }}
                                    data-native-key="report-15-3838"
                                  >
                                    {ui.text("report-15-3839", "Supplying")}
                                  </span>
                                </td>
                                <td data-native-key="report-15-3840">
                                  {ui.text("report-15-3841", "Indane")}
                                </td>
                                <td
                                  className={ui.className("report-15-3842", "w")}
                                  data-native-key="report-15-3842"
                                >
                                  {ui.text("report-15-3843", "Sri Sai Gas Agency")}
                                </td>
                                <td data-native-key="report-15-3844">{ui.text("report-15-3845", "19 kg")}</td>
                                <td
                                  className={ui.className("report-15-3846", "r num")}
                                  data-native-key="report-15-3846"
                                >
                                  {ui.text("report-15-3847", "30")}
                                </td>
                                <td
                                  className={ui.className("report-15-3848", "r num")}
                                  data-native-key="report-15-3848"
                                >
                                  {ui.text("report-15-3849", "₹1,800")}
                                </td>
                                <td
                                  className={ui.className("report-15-3850", "r num")}
                                  data-native-key="report-15-3850"
                                >
                                  {ui.text("report-15-3851", "₹120")}
                                </td>
                                <td
                                  className={ui.className("report-15-3852", "r num")}
                                  data-native-key="report-15-3852"
                                >
                                  {ui.text("report-15-3853", "₹1,690")}
                                </td>
                                <td
                                  className={ui.className("report-15-3854", "r num")}
                                  data-native-key="report-15-3854"
                                >
                                  {ui.text("report-15-3855", "₹60")}
                                </td>
                                <td
                                  className={ui.className("report-15-3856", "r num")}
                                  data-native-key="report-15-3856"
                                >
                                  {ui.text("report-15-3857", "₹50,700")}
                                </td>
                                <td
                                  className={ui.className("report-15-3858", "r num")}
                                  data-native-key="report-15-3858"
                                >
                                  {ui.text("report-15-3859", "₹6.08 L")}
                                </td>
                                <td
                                  className={ui.className("report-15-3860", "r num")}
                                  data-native-key="report-15-3860"
                                >
                                  {ui.text("report-15-3861", "0")}
                                </td>
                                <td data-native-key="report-15-3862">
                                  <span
                                    className={ui.className("report-15-3863", "rv-pill")}
                                    style={{ background: "#E3F1E7", color: "#1B5E3F" }}
                                    data-native-key="report-15-3863"
                                  >
                                    {ui.text("report-15-3864", "Supplying")}
                                  </span>
                                </td>
                                <td data-native-key="report-15-3865"></td>
                              </tr>
                            )}
                            {ui.visible("report-15-3866") && (
                              <tr
                                data-lead={"L-0542"}
                                title={"Open L-0542"}
                                data-native-key="report-15-3866"
                                onClick={(event) => ui.activate("report-15-3866", event)}
                              >
                                <td
                                  className={ui.className("report-15-3867", "stk")}
                                  data-native-key="report-15-3867"
                                >
                                  {ui.text("report-15-3868", "L-0542")}
                                </td>
                                <td
                                  className={ui.className("report-15-3869", "w stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-15-3869"
                                >
                                  {ui.text("report-15-3870", "Annapurna Caterers")}
                                </td>
                                <td
                                  className={ui.className("report-15-3871", "r num")}
                                  data-native-key="report-15-3871"
                                >
                                  {ui.text("report-15-3872", "1")}
                                </td>
                                <td
                                  className={ui.className("report-15-3873", "r num")}
                                  data-native-key="report-15-3873"
                                >
                                  {ui.text("report-15-3874", "1")}
                                </td>
                                <td data-native-key="report-15-3875">
                                  {ui.text("report-15-3876", "Begumpet")}
                                </td>
                                <td data-native-key="report-15-3877">
                                  {ui.text("report-15-3878", "Caterer")}
                                </td>
                                <td data-native-key="report-15-3879">
                                  {ui.text("report-15-3880", "Sneha Verma")}
                                </td>
                                <td data-native-key="report-15-3881">
                                  {ui.text("report-15-3882", "Proposal Sent")}
                                </td>
                                <td data-native-key="report-15-3883">
                                  <span
                                    className={ui.className("report-15-3884", "rv-pill")}
                                    style={{ background: "#E4ECF5", color: "#2F5D8A" }}
                                    data-native-key="report-15-3884"
                                  >
                                    {ui.text("report-15-3885", "Open")}
                                  </span>
                                </td>
                                <td data-native-key="report-15-3886">
                                  {ui.text("report-15-3887", "Indane")}
                                </td>
                                <td
                                  className={ui.className("report-15-3888", "w")}
                                  data-native-key="report-15-3888"
                                >
                                  {ui.text("report-15-3889", "Lakshmi Indane Services")}
                                </td>
                                <td data-native-key="report-15-3890">
                                  {ui.text("report-15-3891", "47.5 kg")}
                                </td>
                                <td
                                  className={ui.className("report-15-3892", "r num")}
                                  data-native-key="report-15-3892"
                                >
                                  {ui.text("report-15-3893", "800")}
                                </td>
                                <td
                                  className={ui.className("report-15-3894", "r num")}
                                  data-native-key="report-15-3894"
                                >
                                  {ui.text("report-15-3895", "₹4,320")}
                                </td>
                                <td
                                  className={ui.className("report-15-3896", "r num")}
                                  data-native-key="report-15-3896"
                                >
                                  {ui.text("report-15-3897", "₹70")}
                                </td>
                                <td
                                  className={ui.className("report-15-3898", "r num")}
                                  data-native-key="report-15-3898"
                                >
                                  {ui.text("report-15-3899", "₹4,190")}
                                </td>
                                <td
                                  className={ui.className("report-15-3900", "r num")}
                                  data-native-key="report-15-3900"
                                >
                                  {ui.text("report-15-3901", "₹50")}
                                </td>
                                <td
                                  className={ui.className("report-15-3902", "r num")}
                                  data-native-key="report-15-3902"
                                >
                                  {ui.text("report-15-3903", "₹33.52 L")}
                                </td>
                                <td
                                  className={ui.className("report-15-3904", "r num")}
                                  data-native-key="report-15-3904"
                                >
                                  {ui.text("report-15-3905", "₹4.02 Cr")}
                                </td>
                                <td
                                  className={ui.className("report-15-3906", "r num")}
                                  data-native-key="report-15-3906"
                                >
                                  {ui.text("report-15-3907", "50")}
                                </td>
                                <td data-native-key="report-15-3908">
                                  <span
                                    className={ui.className("report-15-3909", "rv-pill")}
                                    style={{ background: "#FFF2CC", color: "#8A6400" }}
                                    data-native-key="report-15-3909"
                                  >
                                    {ui.text("report-15-3910", "Medium")}
                                  </span>
                                </td>
                                <td data-native-key="report-15-3911">
                                  {ui.text("report-15-3912", "05-Dec-2026")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-15-3913") && (
                              <tr
                                data-lead={"L-0543"}
                                title={"Open L-0543"}
                                data-native-key="report-15-3913"
                                onClick={(event) => ui.activate("report-15-3913", event)}
                              >
                                <td
                                  className={ui.className("report-15-3914", "stk")}
                                  data-native-key="report-15-3914"
                                >
                                  {ui.text("report-15-3915", "L-0543")}
                                </td>
                                <td
                                  className={ui.className("report-15-3916", "w stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-15-3916"
                                >
                                  {ui.text("report-15-3917", "Sunrise Hospitals – central kitchen")}
                                </td>
                                <td
                                  className={ui.className("report-15-3918", "r num")}
                                  data-native-key="report-15-3918"
                                >
                                  {ui.text("report-15-3919", "1")}
                                </td>
                                <td
                                  className={ui.className("report-15-3920", "r num")}
                                  data-native-key="report-15-3920"
                                >
                                  {ui.text("report-15-3921", "1")}
                                </td>
                                <td data-native-key="report-15-3922">
                                  {ui.text("report-15-3923", "Gachibowli")}
                                </td>
                                <td data-native-key="report-15-3924">
                                  {ui.text("report-15-3925", "Hospital")}
                                </td>
                                <td data-native-key="report-15-3926">
                                  {ui.text("report-15-3927", "Akshay")}
                                </td>
                                <td data-native-key="report-15-3928">
                                  {ui.text("report-15-3929", "Negotiation")}
                                </td>
                                <td data-native-key="report-15-3930">
                                  <span
                                    className={ui.className("report-15-3931", "rv-pill")}
                                    style={{ background: "#E4ECF5", color: "#2F5D8A" }}
                                    data-native-key="report-15-3931"
                                  >
                                    {ui.text("report-15-3932", "Open")}
                                  </span>
                                </td>
                                <td data-native-key="report-15-3933">
                                  {ui.text("report-15-3934", "Bharat")}
                                </td>
                                <td
                                  className={ui.className("report-15-3935", "w")}
                                  data-native-key="report-15-3935"
                                >
                                  {ui.text("report-15-3936", "Vijaya Bharat Gas")}
                                </td>
                                <td data-native-key="report-15-3937">
                                  {ui.text("report-15-3938", "47.5 kg")}
                                </td>
                                <td
                                  className={ui.className("report-15-3939", "r num")}
                                  data-native-key="report-15-3939"
                                >
                                  {ui.text("report-15-3940", "1,200")}
                                </td>
                                <td
                                  className={ui.className("report-15-3941", "r num")}
                                  data-native-key="report-15-3941"
                                >
                                  {ui.text("report-15-3942", "₹4,280")}
                                </td>
                                <td
                                  className={ui.className("report-15-3943", "r num")}
                                  data-native-key="report-15-3943"
                                >
                                  {ui.text("report-15-3944", "₹60")}
                                </td>
                                <td
                                  className={ui.className("report-15-3945", "r num")}
                                  data-native-key="report-15-3945"
                                >
                                  {ui.text("report-15-3946", "₹4,190")}
                                </td>
                                <td
                                  className={ui.className("report-15-3947", "r num")}
                                  data-native-key="report-15-3947"
                                >
                                  {ui.text("report-15-3948", "₹45")}
                                </td>
                                <td
                                  className={ui.className("report-15-3949", "r num")}
                                  data-native-key="report-15-3949"
                                >
                                  {ui.text("report-15-3950", "₹50.28 L")}
                                </td>
                                <td
                                  className={ui.className("report-15-3951", "r num")}
                                  data-native-key="report-15-3951"
                                >
                                  {ui.text("report-15-3952", "₹6.03 Cr")}
                                </td>
                                <td
                                  className={ui.className("report-15-3953", "r num")}
                                  data-native-key="report-15-3953"
                                >
                                  {ui.text("report-15-3954", "91")}
                                </td>
                                <td data-native-key="report-15-3955">
                                  <span
                                    className={ui.className("report-15-3956", "rv-pill")}
                                    style={{ background: "#E3F1E7", color: "#1B5E3F" }}
                                    data-native-key="report-15-3956"
                                  >
                                    {ui.text("report-15-3957", "High")}
                                  </span>
                                </td>
                                <td data-native-key="report-15-3958">
                                  {ui.text("report-15-3959", "04-Dec-2026")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-15-3960") && (
                              <tr
                                data-lead={"L-0543"}
                                title={"Open L-0543"}
                                data-native-key="report-15-3960"
                                onClick={(event) => ui.activate("report-15-3960", event)}
                              >
                                <td
                                  className={ui.className("report-15-3961", "stk")}
                                  data-native-key="report-15-3961"
                                >
                                  {ui.text("report-15-3962", "L-0543")}
                                </td>
                                <td
                                  className={ui.className("report-15-3963", "w stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-15-3963"
                                >
                                  {ui.text("report-15-3964", "Sunrise Hospitals – central kitchen")}
                                </td>
                                <td
                                  className={ui.className("report-15-3965", "r num")}
                                  data-native-key="report-15-3965"
                                >
                                  {ui.text("report-15-3966", "2")}
                                </td>
                                <td
                                  className={ui.className("report-15-3967", "r num")}
                                  data-native-key="report-15-3967"
                                >
                                  {ui.text("report-15-3968", "0")}
                                </td>
                                <td data-native-key="report-15-3969">
                                  {ui.text("report-15-3970", "Gachibowli")}
                                </td>
                                <td data-native-key="report-15-3971">
                                  {ui.text("report-15-3972", "Hospital")}
                                </td>
                                <td data-native-key="report-15-3973">
                                  {ui.text("report-15-3974", "Akshay")}
                                </td>
                                <td data-native-key="report-15-3975">
                                  {ui.text("report-15-3976", "Negotiation")}
                                </td>
                                <td data-native-key="report-15-3977">
                                  <span
                                    className={ui.className("report-15-3978", "rv-pill")}
                                    style={{ background: "#E4ECF5", color: "#2F5D8A" }}
                                    data-native-key="report-15-3978"
                                  >
                                    {ui.text("report-15-3979", "Open")}
                                  </span>
                                </td>
                                <td data-native-key="report-15-3980">{ui.text("report-15-3981", "HP")}</td>
                                <td
                                  className={ui.className("report-15-3982", "w")}
                                  data-native-key="report-15-3982"
                                >
                                  {ui.text("report-15-3983", "Vijaya Bharat Gas")}
                                </td>
                                <td data-native-key="report-15-3984">{ui.text("report-15-3985", "19 kg")}</td>
                                <td
                                  className={ui.className("report-15-3986", "r num")}
                                  data-native-key="report-15-3986"
                                >
                                  {ui.text("report-15-3987", "500")}
                                </td>
                                <td
                                  className={ui.className("report-15-3988", "r num")}
                                  data-native-key="report-15-3988"
                                >
                                  {ui.text("report-15-3989", "₹1,760")}
                                </td>
                                <td
                                  className={ui.className("report-15-3990", "r num")}
                                  data-native-key="report-15-3990"
                                >
                                  {ui.text("report-15-3991", "₹40")}
                                </td>
                                <td
                                  className={ui.className("report-15-3992", "r num")}
                                  data-native-key="report-15-3992"
                                >
                                  {ui.text("report-15-3993", "₹1,690")}
                                </td>
                                <td
                                  className={ui.className("report-15-3994", "r num")}
                                  data-native-key="report-15-3994"
                                >
                                  {ui.text("report-15-3995", "₹30")}
                                </td>
                                <td
                                  className={ui.className("report-15-3996", "r num")}
                                  data-native-key="report-15-3996"
                                >
                                  {ui.text("report-15-3997", "₹8.45 L")}
                                </td>
                                <td
                                  className={ui.className("report-15-3998", "r num")}
                                  data-native-key="report-15-3998"
                                >
                                  {ui.text("report-15-3999", "₹1.01 Cr")}
                                </td>
                                <td
                                  className={ui.className("report-15-4000", "r num")}
                                  data-native-key="report-15-4000"
                                >
                                  {ui.text("report-15-4001", "91")}
                                </td>
                                <td data-native-key="report-15-4002">
                                  <span
                                    className={ui.className("report-15-4003", "rv-pill")}
                                    style={{ background: "#E3F1E7", color: "#1B5E3F" }}
                                    data-native-key="report-15-4003"
                                  >
                                    {ui.text("report-15-4004", "High")}
                                  </span>
                                </td>
                                <td data-native-key="report-15-4005">
                                  {ui.text("report-15-4006", "04-Dec-2026")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-15-4007") && (
                              <tr
                                data-lead={"L-0544"}
                                title={"Open L-0544"}
                                data-native-key="report-15-4007"
                                onClick={(event) => ui.activate("report-15-4007", event)}
                              >
                                <td
                                  className={ui.className("report-15-4008", "stk")}
                                  data-native-key="report-15-4008"
                                >
                                  {ui.text("report-15-4009", "L-0544")}
                                </td>
                                <td
                                  className={ui.className("report-15-4010", "w stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-15-4010"
                                >
                                  {ui.text("report-15-4011", "Hyderabad Food Court Co.")}
                                </td>
                                <td
                                  className={ui.className("report-15-4012", "r num")}
                                  data-native-key="report-15-4012"
                                >
                                  {ui.text("report-15-4013", "1")}
                                </td>
                                <td
                                  className={ui.className("report-15-4014", "r num")}
                                  data-native-key="report-15-4014"
                                >
                                  {ui.text("report-15-4015", "1")}
                                </td>
                                <td data-native-key="report-15-4016">
                                  {ui.text("report-15-4017", "Hitec City")}
                                </td>
                                <td data-native-key="report-15-4018">
                                  {ui.text("report-15-4019", "Restaurant")}
                                </td>
                                <td data-native-key="report-15-4020">
                                  {ui.text("report-15-4021", "Naveen Kumar S")}
                                </td>
                                <td data-native-key="report-15-4022">
                                  {ui.text("report-15-4023", "Qualified")}
                                </td>
                                <td data-native-key="report-15-4024">
                                  <span
                                    className={ui.className("report-15-4025", "rv-pill")}
                                    style={{ background: "#E4ECF5", color: "#2F5D8A" }}
                                    data-native-key="report-15-4025"
                                  >
                                    {ui.text("report-15-4026", "Open")}
                                  </span>
                                </td>
                                <td data-native-key="report-15-4027">
                                  {ui.text("report-15-4028", "Go Gas")}
                                </td>
                                <td
                                  className={ui.className("report-15-4029", "w")}
                                  data-native-key="report-15-4029"
                                >
                                  {ui.text("report-15-4030", "Go Gas point, LB Nagar")}
                                </td>
                                <td data-native-key="report-15-4031">{ui.text("report-15-4032", "19 kg")}</td>
                                <td
                                  className={ui.className("report-15-4033", "r num")}
                                  data-native-key="report-15-4033"
                                >
                                  {ui.text("report-15-4034", "900")}
                                </td>
                                <td
                                  className={ui.className("report-15-4035", "r num")}
                                  data-native-key="report-15-4035"
                                >
                                  {ui.text("report-15-4036", "₹1,720")}
                                </td>
                                <td
                                  className={ui.className("report-15-4037", "r num")}
                                  data-native-key="report-15-4037"
                                >
                                  {ui.text("report-15-4038", "₹35")}
                                </td>
                                <td
                                  className={ui.className("report-15-4039", "r num")}
                                  data-native-key="report-15-4039"
                                >
                                  {ui.text("report-15-4040", "₹1,690")}
                                </td>
                                <td
                                  className={ui.className("report-15-4041", "r num")}
                                  data-native-key="report-15-4041"
                                >
                                  {ui.text("report-15-4042", "₹30")}
                                </td>
                                <td
                                  className={ui.className("report-15-4043", "r num")}
                                  data-native-key="report-15-4043"
                                >
                                  {ui.text("report-15-4044", "₹15.21 L")}
                                </td>
                                <td
                                  className={ui.className("report-15-4045", "r num")}
                                  data-native-key="report-15-4045"
                                >
                                  {ui.text("report-15-4046", "₹1.83 Cr")}
                                </td>
                                <td
                                  className={ui.className("report-15-4047", "r num")}
                                  data-native-key="report-15-4047"
                                >
                                  {ui.text("report-15-4048", "30")}
                                </td>
                                <td data-native-key="report-15-4049">
                                  <span
                                    className={ui.className("report-15-4050", "rv-pill")}
                                    style={{ background: "#FBE4E0", color: "#A3241F" }}
                                    data-native-key="report-15-4050"
                                  >
                                    {ui.text("report-15-4051", "Low")}
                                  </span>
                                </td>
                                <td data-native-key="report-15-4052">
                                  {ui.text("report-15-4053", "09-Dec-2026")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-15-4054") && (
                              <tr
                                data-lead={"L-0544"}
                                title={"Open L-0544"}
                                data-native-key="report-15-4054"
                                onClick={(event) => ui.activate("report-15-4054", event)}
                              >
                                <td
                                  className={ui.className("report-15-4055", "stk")}
                                  data-native-key="report-15-4055"
                                >
                                  {ui.text("report-15-4056", "L-0544")}
                                </td>
                                <td
                                  className={ui.className("report-15-4057", "w stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-15-4057"
                                >
                                  {ui.text("report-15-4058", "Hyderabad Food Court Co.")}
                                </td>
                                <td
                                  className={ui.className("report-15-4059", "r num")}
                                  data-native-key="report-15-4059"
                                >
                                  {ui.text("report-15-4060", "2")}
                                </td>
                                <td
                                  className={ui.className("report-15-4061", "r num")}
                                  data-native-key="report-15-4061"
                                >
                                  {ui.text("report-15-4062", "0")}
                                </td>
                                <td data-native-key="report-15-4063">
                                  {ui.text("report-15-4064", "Hitec City")}
                                </td>
                                <td data-native-key="report-15-4065">
                                  {ui.text("report-15-4066", "Restaurant")}
                                </td>
                                <td data-native-key="report-15-4067">
                                  {ui.text("report-15-4068", "Naveen Kumar S")}
                                </td>
                                <td data-native-key="report-15-4069">
                                  {ui.text("report-15-4070", "Qualified")}
                                </td>
                                <td data-native-key="report-15-4071">
                                  <span
                                    className={ui.className("report-15-4072", "rv-pill")}
                                    style={{ background: "#E4ECF5", color: "#2F5D8A" }}
                                    data-native-key="report-15-4072"
                                  >
                                    {ui.text("report-15-4073", "Open")}
                                  </span>
                                </td>
                                <td data-native-key="report-15-4074">
                                  {ui.text("report-15-4075", "Local refiller")}
                                </td>
                                <td
                                  className={ui.className("report-15-4076", "w")}
                                  data-native-key="report-15-4076"
                                >
                                  {ui.text("report-15-4077", "Go Gas point, LB Nagar")}
                                </td>
                                <td data-native-key="report-15-4078">
                                  {ui.text("report-15-4079", "47.5 kg")}
                                </td>
                                <td
                                  className={ui.className("report-15-4080", "r num")}
                                  data-native-key="report-15-4080"
                                >
                                  {ui.text("report-15-4081", "120")}
                                </td>
                                <td
                                  className={ui.className("report-15-4082", "r num")}
                                  data-native-key="report-15-4082"
                                >
                                  {ui.text("report-15-4083", "₹4,150")}
                                </td>
                                <td
                                  className={ui.className("report-15-4084", "r num")}
                                  data-native-key="report-15-4084"
                                >
                                  {ui.text("report-15-4085", "₹0")}
                                </td>
                                <td
                                  className={ui.className("report-15-4086", "r num")}
                                  data-native-key="report-15-4086"
                                >
                                  {ui.text("report-15-4087", "₹4,190")}
                                </td>
                                <td
                                  className={ui.className("report-15-4088", "r num")}
                                  data-native-key="report-15-4088"
                                >
                                  {ui.text("report-15-4089", "₹60")}
                                </td>
                                <td
                                  className={ui.className("report-15-4090", "r num")}
                                  data-native-key="report-15-4090"
                                >
                                  {ui.text("report-15-4091", "₹5.03 L")}
                                </td>
                                <td
                                  className={ui.className("report-15-4092", "r num")}
                                  data-native-key="report-15-4092"
                                >
                                  {ui.text("report-15-4093", "₹60.34 L")}
                                </td>
                                <td
                                  className={ui.className("report-15-4094", "r num")}
                                  data-native-key="report-15-4094"
                                >
                                  {ui.text("report-15-4095", "30")}
                                </td>
                                <td data-native-key="report-15-4096">
                                  <span
                                    className={ui.className("report-15-4097", "rv-pill")}
                                    style={{ background: "#FBE4E0", color: "#A3241F" }}
                                    data-native-key="report-15-4097"
                                  >
                                    {ui.text("report-15-4098", "Low")}
                                  </span>
                                </td>
                                <td data-native-key="report-15-4099">
                                  {ui.text("report-15-4100", "09-Dec-2026")}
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
                  className={ui.className("report-15-4101", "rv-card")}
                  style={{ "--a": "#C9A14A" }}
                  data-native-key="report-15-4101"
                >
                  <h4 data-native-key="report-15-4102" onClick={(event) => ui.fold("report-15-4102", event)}>
                    {ui.text("report-15-4103", "Notes")}
                  </h4>
                  <ul className={ui.className("report-15-4104", "rv-note")} data-native-key="report-15-4104">
                    <li data-native-key="report-15-4105">
                      {ui.text(
                        "report-15-4106",
                        "Deal value = cylinders/month × our price × 12, with our price from the Admin retail price list (Dec-2026) unless the engineer quoted another.",
                      )}
                    </li>
                    <li data-native-key="report-15-4107">
                      {ui.text(
                        "report-15-4108",
                        "Score and priority come from the Admin retail rubric. Margin is Admin-only and is not in this report (see Report 17).",
                      )}
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
        {ui.text("report-15-4110", "\n")}
        <div
          className={ui.className("report-15-4111", "rc-tip")}
          hidden={true}
          data-native-key="report-15-4111"
        ></div>
      </section>
    </div>
  );
}
