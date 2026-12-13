// Native JSX migrated from the supplied Grid design. No HTML parser or runtime scripts.
export default function Report3Screen({ ui }) {
  return (
    <div className="native-document native-outer" data-native-screen="report-3">
      <section
        className={ui.className("report-3-1", "mockup-section active")}
        id={"reports"}
        data-native-key="report-3-1"
      >
        <div className={ui.className("report-3-2", "app-shell")} data-native-key="report-3-2">
          <aside className={ui.className("report-3-3", "app-side")} data-native-key="report-3-3">
            {ui.text("report-3-4", "\n  ")}
            <a
              className={ui.className("report-3-5", "brand")}
              href={"#overview"}
              title={"Back to the overview"}
              data-native-key="report-3-5"
              onClick={(event) => ui.activate("report-3-5", event)}
            >
              <span
                className={ui.className("report-3-6", "brand-logo")}
                role={"img"}
                aria-label={"Clear Energy"}
                data-native-key="report-3-6"
                onClick={(event) => ui.activate("report-3-6", event)}
              ></span>
            </a>
            {ui.text("report-3-7", "\n  ")}
            <nav className={ui.className("report-3-8", "app-nav")} data-native-key="report-3-8">
              {ui.text("report-3-9", "\n    ")}
              <div className={ui.className("report-3-10", "nav-group")} data-native-key="report-3-10">
                <a
                  className={ui.className("report-3-11", "nav-item")}
                  href={"#today"}
                  data-v4tab={"today"}
                  title={"Opens web tab 21 · Today"}
                  data-native-key="report-3-11"
                  onClick={(event) => ui.activate("report-3-11", event)}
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
                    data-native-key="report-3-12"
                  >
                    <circle cx={"12"} cy={"12"} r={"10"} data-native-key="report-3-13"></circle>
                    <path d={"M12 6v6l4 2"} data-native-key="report-3-14"></path>
                  </svg>
                  {ui.text("report-3-15", "Today ")}
                  <span
                    className={ui.className("report-3-16", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="report-3-16"
                  >
                    {ui.text("report-3-17", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("report-3-18", "nav-item")}
                  href={"#dashboard"}
                  data-v4tab={"dashboard"}
                  title={"Opens web tab 22 · Dashboard"}
                  data-native-key="report-3-18"
                  onClick={(event) => ui.activate("report-3-18", event)}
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
                    data-native-key="report-3-19"
                  >
                    <rect x={"3"} y={"3"} width={"7"} height={"7"} data-native-key="report-3-20"></rect>
                    <rect x={"14"} y={"3"} width={"7"} height={"7"} data-native-key="report-3-21"></rect>
                    <rect x={"3"} y={"14"} width={"7"} height={"7"} data-native-key="report-3-22"></rect>
                    <rect x={"14"} y={"14"} width={"7"} height={"7"} data-native-key="report-3-23"></rect>
                  </svg>
                  {ui.text("report-3-24", "Dashboard ")}
                  <span
                    className={ui.className("report-3-25", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="report-3-25"
                  >
                    {ui.text("report-3-26", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("report-3-27", "nav-item")}
                  href={"#task-filters"}
                  data-v4tab={"task-filters"}
                  title={"Opens web tab 15 · Task filters"}
                  data-native-key="report-3-27"
                  onClick={(event) => ui.activate("report-3-27", event)}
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
                    data-native-key="report-3-28"
                  >
                    <rect
                      x={"3"}
                      y={"3"}
                      width={"18"}
                      height={"18"}
                      rx={"2"}
                      data-native-key="report-3-29"
                    ></rect>
                    <path d={"M9 11l2 2 4-4"} data-native-key="report-3-30"></path>
                  </svg>
                  {ui.text("report-3-31", "Tasks")}
                  <span
                    className={ui.className("report-3-32", "cnt")}
                    data-v6cnt={"task-filters"}
                    data-native-key="report-3-32"
                    onClick={(event) => ui.activate("report-3-32", event)}
                  >
                    {ui.text("report-3-33", "11")}
                  </span>
                </a>
                <a
                  className={ui.className("report-3-34", "nav-item")}
                  href={"#leads"}
                  data-v4tab={"leads"}
                  title={"Opens web tab 1 · Leads grid"}
                  data-native-key="report-3-34"
                  onClick={(event) => ui.activate("report-3-34", event)}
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
                    data-native-key="report-3-35"
                  >
                    <path d={"M3 3v18h18M7 14l4-4 4 4 5-5"} data-native-key="report-3-36"></path>
                  </svg>
                  {ui.text("report-3-37", "Leads")}
                  <span
                    className={ui.className("report-3-38", "cnt")}
                    data-v6cnt={"leads"}
                    data-native-key="report-3-38"
                    onClick={(event) => ui.activate("report-3-38", event)}
                  >
                    {ui.text("report-3-39", "26")}
                  </span>
                </a>
                <a
                  className={ui.className("report-3-40", "nav-item")}
                  href={"#vendors"}
                  data-v4tab={"vendors"}
                  title={"Opens web tab 4 · Vendors"}
                  data-native-key="report-3-40"
                  onClick={(event) => ui.activate("report-3-40", event)}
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
                    data-native-key="report-3-41"
                  >
                    <path d={"M3 7h11v8H3zM14 10h4l3 3v2h-7z"} data-native-key="report-3-42"></path>
                    <circle cx={"7"} cy={"17"} r={"2"} data-native-key="report-3-43"></circle>
                    <circle cx={"17"} cy={"17"} r={"2"} data-native-key="report-3-44"></circle>
                  </svg>
                  {ui.text("report-3-45", "Vendors")}
                  <span
                    className={ui.className("report-3-46", "cnt")}
                    data-v6cnt={"vendors"}
                    data-native-key="report-3-46"
                    onClick={(event) => ui.activate("report-3-46", event)}
                  >
                    {ui.text("report-3-47", "11")}
                  </span>
                </a>
                <a
                  className={ui.className("report-3-48", "nav-item")}
                  href={"#inventory"}
                  data-v4tab={"inventory"}
                  title={"Opens web tab 24 · Inventory"}
                  data-native-key="report-3-48"
                  onClick={(event) => ui.activate("report-3-48", event)}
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
                    data-native-key="report-3-49"
                  >
                    <path d={"M21 8l-9-5-9 5v8l9 5 9-5z"} data-native-key="report-3-50"></path>
                    <path d={"M3 8l9 5 9-5M12 13v8"} data-native-key="report-3-51"></path>
                  </svg>
                  {ui.text("report-3-52", "Inventory ")}
                  <span
                    className={ui.className("report-3-53", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="report-3-53"
                  >
                    {ui.text("report-3-54", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("report-3-55", "nav-item")}
                  href={"#people"}
                  data-v4tab={"people"}
                  title={"Opens web tab 23 · People"}
                  data-native-key="report-3-55"
                  onClick={(event) => ui.activate("report-3-55", event)}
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
                    data-native-key="report-3-56"
                  >
                    <circle cx={"9"} cy={"7"} r={"4"} data-native-key="report-3-57"></circle>
                    <path d={"M2 21v-2a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v2"} data-native-key="report-3-58"></path>
                  </svg>
                  {ui.text("report-3-59", "People ")}
                  <span
                    className={ui.className("report-3-60", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="report-3-60"
                  >
                    {ui.text("report-3-61", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("report-3-62", "nav-item")}
                  href={"#leave-appeals"}
                  data-v4tab={"leave-appeals"}
                  title={"Opens web tab 18 · Leave appeals"}
                  data-native-key="report-3-62"
                  onClick={(event) => ui.activate("report-3-62", event)}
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
                    data-native-key="report-3-63"
                  >
                    <rect
                      x={"3"}
                      y={"5"}
                      width={"18"}
                      height={"16"}
                      rx={"2"}
                      data-native-key="report-3-64"
                    ></rect>
                    <path d={"M3 10h18M8 3v4M16 3v4M9 15l2 2 4-4"} data-native-key="report-3-65"></path>
                  </svg>
                  {ui.text("report-3-66", "Leave ")}
                  <span
                    className={ui.className("report-3-67", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="report-3-67"
                  >
                    {ui.text("report-3-68", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("report-3-69", "nav-item")}
                  href={"#field-activity"}
                  data-v4tab={"field-activity"}
                  title={"Opens tab 13 · Field Activity"}
                  data-native-key="report-3-69"
                  onClick={(event) => ui.activate("report-3-69", event)}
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
                    data-native-key="report-3-70"
                  >
                    <circle cx={"12"} cy={"10"} r={"3"} data-native-key="report-3-71"></circle>
                    <path
                      d={"M12 2a8 8 0 0 0-8 8c0 6 8 12 8 12s8-6 8-12a8 8 0 0 0-8-8z"}
                      data-native-key="report-3-72"
                    ></path>
                  </svg>
                  {ui.text("report-3-73", "Field Activity")}
                </a>
                <a
                  className={ui.className("report-3-74", "nav-item")}
                  href={"#announcements"}
                  data-v4tab={"announcements"}
                  title={"Opens web tab 19 · Announcements"}
                  data-native-key="report-3-74"
                  onClick={(event) => ui.activate("report-3-74", event)}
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
                    data-native-key="report-3-75"
                  >
                    <path
                      d={
                        "M3 11v2a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1zM15 8.5a5 5 0 0 1 0 7M18 6a8.5 8.5 0 0 1 0 12"
                      }
                      data-native-key="report-3-76"
                    ></path>
                  </svg>
                  {ui.text("report-3-77", "Announcements ")}
                  <span
                    className={ui.className("report-3-78", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="report-3-78"
                  >
                    {ui.text("report-3-79", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("report-3-80", "nav-item active")}
                  href={"#reports"}
                  data-v4tab={"reports"}
                  title={"Opens web tab 10 · Reports & analytics"}
                  data-native-key="report-3-80"
                  onClick={(event) => ui.activate("report-3-80", event)}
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
                    data-native-key="report-3-81"
                  >
                    <path d={"M3 3v18h18"} data-native-key="report-3-82"></path>
                    <rect x={"7"} y={"13"} width={"3"} height={"5"} data-native-key="report-3-83"></rect>
                    <rect x={"12"} y={"9"} width={"3"} height={"9"} data-native-key="report-3-84"></rect>
                    <rect x={"17"} y={"6"} width={"3"} height={"12"} data-native-key="report-3-85"></rect>
                  </svg>
                  {ui.text("report-3-86", "Reports")}
                </a>
              </div>
              {ui.text("report-3-87", "\n    ")}
              <div className={ui.className("report-3-88", "nav-group")} data-native-key="report-3-88">
                <h6 data-native-key="report-3-89">{ui.text("report-3-90", "Admin")}</h6>
                <a
                  className={ui.className("report-3-91", "nav-item")}
                  href={"#priority"}
                  data-v4tab={"priority"}
                  title={"Opens web tab 9 · Priority parameters"}
                  data-native-key="report-3-91"
                  onClick={(event) => ui.activate("report-3-91", event)}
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
                    data-native-key="report-3-92"
                  >
                    <path
                      d={"M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"}
                      data-native-key="report-3-93"
                    ></path>
                  </svg>
                  {ui.text("report-3-94", "Priority parameters")}
                </a>
                <a
                  className={ui.className("report-3-95", "nav-item")}
                  href={"#masters"}
                  data-v4tab={"masters"}
                  title={"Opens web tab 11 · Masters"}
                  data-native-key="report-3-95"
                  onClick={(event) => ui.activate("report-3-95", event)}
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
                    data-native-key="report-3-96"
                  >
                    <ellipse cx={"12"} cy={"5"} rx={"8"} ry={"3"} data-native-key="report-3-97"></ellipse>
                    <path
                      d={"M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"}
                      data-native-key="report-3-98"
                    ></path>
                  </svg>
                  {ui.text("report-3-99", "Masters")}
                  <span
                    className={ui.className("report-3-100", "cnt v10cnt")}
                    title={"2 new items waiting for approval"}
                    data-native-key="report-3-100"
                  >
                    {ui.text("report-3-101", "2")}
                  </span>
                </a>
                <a
                  className={ui.className("report-3-102", "nav-item")}
                  href={"#reporting-timings"}
                  data-v4tab={"reporting-timings:roles"}
                  title={"Opens web tab 20 · Settings › Roles & permissions"}
                  data-native-key="report-3-102"
                  onClick={(event) => ui.activate("report-3-102", event)}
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
                    data-native-key="report-3-103"
                  >
                    <path
                      d={"M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"}
                      data-native-key="report-3-104"
                    ></path>
                    <path d={"M9 12l2 2 4-4"} data-native-key="report-3-105"></path>
                  </svg>
                  {ui.text("report-3-106", "Users & permissions")}
                </a>
                <a
                  className={ui.className("report-3-107", "nav-item")}
                  href={"#reporting-timings"}
                  data-v4tab={"reporting-timings:offices"}
                  title={"Opens web tab 20 · Settings › Offices"}
                  data-native-key="report-3-107"
                  onClick={(event) => ui.activate("report-3-107", event)}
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
                    data-native-key="report-3-108"
                  >
                    <path
                      d={"M4 21V5l8-3v19M12 8h8v13M2 21h20M8 9h.01M8 13h.01M8 17h.01M16 12h.01M16 16h.01"}
                      data-native-key="report-3-109"
                    ></path>
                  </svg>
                  {ui.text("report-3-110", "Offices")}
                </a>
                <a
                  className={ui.className("report-3-111", "nav-item")}
                  href={"#system-activity"}
                  data-v4tab={"system-activity"}
                  title={"Opens web tab 14 · System Activity"}
                  data-native-key="report-3-111"
                  onClick={(event) => ui.activate("report-3-111", event)}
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
                    data-native-key="report-3-112"
                  >
                    <path d={"M3 12h4l3-8 4 16 3-8h4"} data-native-key="report-3-113"></path>
                  </svg>
                  {ui.text("report-3-114", "System activity ")}
                  <span
                    className={ui.className("report-3-115", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="report-3-115"
                  >
                    {ui.text("report-3-116", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("report-3-117", "nav-item")}
                  href={"#reporting-timings"}
                  data-v4tab={"reporting-timings:timings"}
                  title={"Opens web tab 20 · Settings › Reporting timings"}
                  data-native-key="report-3-117"
                  onClick={(event) => ui.activate("report-3-117", event)}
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
                    data-native-key="report-3-118"
                  >
                    <circle cx={"12"} cy={"13"} r={"8"} data-native-key="report-3-119"></circle>
                    <path d={"M12 9v4l2 2M10 2h4"} data-native-key="report-3-120"></path>
                  </svg>
                  {ui.text("report-3-121", "Reporting timings ")}
                  <span
                    className={ui.className("report-3-122", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="report-3-122"
                  >
                    {ui.text("report-3-123", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("report-3-124", "nav-item")}
                  href={"#reporting-timings"}
                  data-v4tab={"reporting-timings:general"}
                  title={"Opens web tab 20 · Settings › General"}
                  data-native-key="report-3-124"
                  onClick={(event) => ui.activate("report-3-124", event)}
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
                    data-native-key="report-3-125"
                  >
                    <circle cx={"12"} cy={"12"} r={"3"} data-native-key="report-3-126"></circle>
                    <path
                      d={
                        "M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1 7 17M17 7l2.1-2.1"
                      }
                      data-native-key="report-3-127"
                    ></path>
                  </svg>
                  {ui.text("report-3-128", "Settings")}
                </a>
                <a
                  className={ui.className("report-3-129", "nav-item")}
                  href={"#task-filters"}
                  data-v4tab={"task-filters:trash"}
                  title={"Opens web tab 15 · Admin › Trash"}
                  data-native-key="report-3-129"
                  onClick={(event) => ui.activate("report-3-129", event)}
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
                    data-native-key="report-3-130"
                  >
                    <path
                      d={"M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14M10 11v6M14 11v6"}
                      data-native-key="report-3-131"
                    ></path>
                  </svg>
                  {ui.text("report-3-132", "Trash ")}
                  <span
                    className={ui.className("report-3-133", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="report-3-133"
                  >
                    {ui.text("report-3-134", "new")}
                  </span>
                </a>
              </div>
              {ui.text("report-3-135", "\n  ")}
            </nav>
            {ui.text("report-3-136", "\n  ")}
            <div
              className={ui.className("report-3-137", "side-foot v5me")}
              role={"button"}
              tabIndex={"0"}
              aria-haspopup={"menu"}
              title={"Account · profile, help, sign out"}
              data-native-key="report-3-137"
              onClick={(event) => ui.account(event)}
            >
              <div className={ui.className("report-3-138", "avatar")} data-native-key="report-3-138">
                {ui.identity("initials")}
              </div>
              <div data-native-key="report-3-140">
                <div className={ui.className("report-3-141", "ws-name")} data-native-key="report-3-141">
                  {ui.identity("name")}
                </div>
                <div className={ui.className("report-3-143", "ws-meta")} data-native-key="report-3-143">
                  {ui.identity("meta")}
                </div>
              </div>
            </div>
            {ui.text("report-3-145", "\n")}
          </aside>
          <div className={ui.className("report-3-146", "app-main")} data-native-key="report-3-146">
            <div className={ui.className("report-3-147", "topbar")} data-native-key="report-3-147">
              <div data-native-key="report-3-148">
                <div className={ui.className("report-3-149", "crumb")} data-native-key="report-3-149">
                  <a
                    href={"#"}
                    className={ui.className("report-3-150", "rv-crumb")}
                    data-native-key="report-3-150"
                    onClick={(event) => ui.activate("report-3-150", event)}
                  >
                    {ui.text("report-3-151", "Reports")}
                  </a>
                  {ui.text("report-3-152", " › ")}
                  <b data-native-key="report-3-153">{ui.text("report-3-154", "Report 03 · Tasks")}</b>
                </div>
                <h1 data-native-key="report-3-155">{ui.heading("report-3-156", "Reports & analytics")}</h1>
              </div>
              <span
                className={ui.className("report-3-157", "badge cr")}
                style={{ marginLeft: "12px" }}
                data-native-key="report-3-157"
              >
                {ui.text("report-3-158", "Sample data")}
              </span>
              <div
                className={ui.className("report-3-159", "cmdk")}
                role={"button"}
                tabIndex={"0"}
                title={"Search · ⌘K"}
                data-native-key="report-3-159"
                onClick={(event) => ui.activate("report-3-159", event)}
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
                  data-native-key="report-3-160"
                >
                  <circle cx={"11"} cy={"11"} r={"7"} data-native-key="report-3-161"></circle>
                  <path d={"M20 20l-3.5-3.5"} data-native-key="report-3-162"></path>
                </svg>
                {ui.text("report-3-163", " Search leads, tasks, vendors… ")}
                <kbd data-native-key="report-3-164">{ui.text("report-3-165", "⌘K")}</kbd>
              </div>
            </div>
            {ui.text("report-3-166", "\n")}
            <div className={ui.className("report-3-167", "content rpt")} data-native-key="report-3-167">
              {ui.text("report-3-168", "\n  ")}
              <div
                className={ui.className("report-3-169", "card v7lib")}
                data-rvd={""}
                style={{ display: "none" }}
                data-native-key="report-3-169"
                onClick={(event) => ui.activate("report-3-169", event)}
              >
                <div className={ui.className("report-3-170", "v7libh")} data-native-key="report-3-170">
                  <div data-native-key="report-3-171">
                    <h3 data-native-key="report-3-172" onClick={(event) => ui.fold("report-3-172", event)}>
                      {ui.text("report-3-173", "Report library ")}
                      <small data-native-key="report-3-174">
                        <span
                          className={ui.className("report-3-175", "v12rn")}
                          data-native-key="report-3-175"
                        >
                          {ui.text("report-3-176", "16")}
                        </span>
                        {ui.text(
                          "report-3-177",
                          " reports · open one, pick the period, download Excel or PDF",
                        )}
                      </small>
                    </h3>
                    <div
                      className={ui.className("report-3-178", "muted")}
                      style={{ fontSize: "12px" }}
                      data-native-key="report-3-178"
                    >
                      {ui.text(
                        "report-3-179",
                        "Open a report to pick the period and filters, see its figures, charts and every row — then download Excel or PDF of exactly that.",
                      )}
                    </div>
                  </div>
                  <input
                    type={"search"}
                    className={ui.className("report-3-180", "v7libq")}
                    placeholder={"Find a report…"}
                    data-native-key="report-3-180"
                    value={ui.value("report-3-180", "")}
                    onChange={(event) => ui.change("report-3-180", event.target.value, event)}
                  />
                </div>
                <div className={ui.className("report-3-181", "v7libg")} data-native-key="report-3-181">
                  <div
                    className={ui.className("report-3-182", "v7libi")}
                    data-q={
                      "lead pipeline every industrial, retail business and saas/teaas lead by stage, owner, fuel and state — with lpg volume and customer saving at each month’s price basis."
                    }
                    data-native-key="report-3-182"
                    onClick={(event) => ui.activate("report-3-182", event)}
                  >
                    <div className={ui.className("report-3-183", "n")} data-native-key="report-3-183">
                      {ui.text("report-3-184", "01")}
                    </div>
                    <div className={ui.className("report-3-185", "b")} data-native-key="report-3-185">
                      <b data-native-key="report-3-186">{ui.text("report-3-187", "Lead pipeline")}</b>
                      <small data-native-key="report-3-188">
                        {ui.text(
                          "report-3-189",
                          "Every Industrial, Retail Business and SAAS/TEaaS lead by stage, owner, fuel and state — with LPG volume and customer saving at each month’s price basis.",
                        )}
                      </small>
                      <span
                        className={ui.className("report-3-190", "rv-open")}
                        data-native-key="report-3-190"
                      >
                        {ui.text("report-3-191", "Open report ›")}
                      </span>
                    </div>
                  </div>
                  <div
                    className={ui.className("report-3-192", "v7libi")}
                    data-q={
                      "lead follow-ups every follow-up the cadence asked for: done on time, done late, overdue now or coming up — by owner, month and channel."
                    }
                    data-native-key="report-3-192"
                    onClick={(event) => ui.activate("report-3-192", event)}
                  >
                    <div className={ui.className("report-3-193", "n")} data-native-key="report-3-193">
                      {ui.text("report-3-194", "02")}
                    </div>
                    <div className={ui.className("report-3-195", "b")} data-native-key="report-3-195">
                      <b data-native-key="report-3-196">{ui.text("report-3-197", "Lead follow-ups")}</b>
                      <small data-native-key="report-3-198">
                        {ui.text(
                          "report-3-199",
                          "Every follow-up the cadence asked for: done on time, done late, overdue now or coming up — by owner, month and channel.",
                        )}
                      </small>
                      <span
                        className={ui.className("report-3-200", "rv-open")}
                        data-native-key="report-3-200"
                      >
                        {ui.text("report-3-201", "Open report ›")}
                      </span>
                    </div>
                  </div>
                  <div
                    className={ui.className("report-3-202", "v7libi")}
                    data-q={
                      "tasks open and finished tasks by status, priority and assignee — overdue work first. tasks shared by two or more people are listed once."
                    }
                    data-native-key="report-3-202"
                    onClick={(event) => ui.activate("report-3-202", event)}
                  >
                    <div className={ui.className("report-3-203", "n")} data-native-key="report-3-203">
                      {ui.text("report-3-204", "03")}
                    </div>
                    <div className={ui.className("report-3-205", "b")} data-native-key="report-3-205">
                      <b data-native-key="report-3-206">{ui.text("report-3-207", "Tasks")}</b>
                      <small data-native-key="report-3-208">
                        {ui.text(
                          "report-3-209",
                          "Open and finished tasks by status, priority and assignee — overdue work first. Tasks shared by two or more people are listed once.",
                        )}
                      </small>
                      <span
                        className={ui.className("report-3-210", "rv-open")}
                        data-native-key="report-3-210"
                      >
                        {ui.text("report-3-211", "Open report ›")}
                      </span>
                    </div>
                  </div>
                  <div
                    className={ui.className("report-3-212", "v7libi")}
                    data-q={
                      "team performance one row per field member per month: leads, wins, visits, distance, tasks, follow-up discipline, attendance and grid score."
                    }
                    data-native-key="report-3-212"
                    onClick={(event) => ui.activate("report-3-212", event)}
                  >
                    <div className={ui.className("report-3-213", "n")} data-native-key="report-3-213">
                      {ui.text("report-3-214", "04")}
                    </div>
                    <div className={ui.className("report-3-215", "b")} data-native-key="report-3-215">
                      <b data-native-key="report-3-216">{ui.text("report-3-217", "Team performance")}</b>
                      <small data-native-key="report-3-218">
                        {ui.text(
                          "report-3-219",
                          "One row per field member per month: leads, wins, visits, distance, tasks, follow-up discipline, attendance and Grid score.",
                        )}
                      </small>
                      <span
                        className={ui.className("report-3-220", "rv-open")}
                        data-native-key="report-3-220"
                      >
                        {ui.text("report-3-221", "Open report ›")}
                      </span>
                    </div>
                  </div>
                  <div
                    className={ui.className("report-3-222", "v7libi")}
                    data-q={
                      "field day report each field member’s day: office check-in, travel, customer visits and unplanned stops, with time on site and distance."
                    }
                    data-native-key="report-3-222"
                    onClick={(event) => ui.activate("report-3-222", event)}
                  >
                    <div className={ui.className("report-3-223", "n")} data-native-key="report-3-223">
                      {ui.text("report-3-224", "05")}
                    </div>
                    <div className={ui.className("report-3-225", "b")} data-native-key="report-3-225">
                      <b data-native-key="report-3-226">{ui.text("report-3-227", "Field day report")}</b>
                      <small data-native-key="report-3-228">
                        {ui.text(
                          "report-3-229",
                          "Each field member’s day: office check-in, travel, customer visits and unplanned stops, with time on site and distance.",
                        )}
                      </small>
                      <span
                        className={ui.className("report-3-230", "rv-open")}
                        data-native-key="report-3-230"
                      >
                        {ui.text("report-3-231", "Open report ›")}
                      </span>
                    </div>
                  </div>
                  <div
                    className={ui.className("report-3-232", "v7libi")}
                    data-q={
                      "site check-ins every check-in and check-out at a customer site: who, where, how long, how far from the site pin, and what came of it."
                    }
                    data-native-key="report-3-232"
                    onClick={(event) => ui.activate("report-3-232", event)}
                  >
                    <div className={ui.className("report-3-233", "n")} data-native-key="report-3-233">
                      {ui.text("report-3-234", "06")}
                    </div>
                    <div className={ui.className("report-3-235", "b")} data-native-key="report-3-235">
                      <b data-native-key="report-3-236">{ui.text("report-3-237", "Site check-ins")}</b>
                      <small data-native-key="report-3-238">
                        {ui.text(
                          "report-3-239",
                          "Every check-in and check-out at a customer site: who, where, how long, how far from the site pin, and what came of it.",
                        )}
                      </small>
                      <span
                        className={ui.className("report-3-240", "rv-open")}
                        data-native-key="report-3-240"
                      >
                        {ui.text("report-3-241", "Open report ›")}
                      </span>
                    </div>
                  </div>
                  <div
                    className={ui.className("report-3-242", "v7libi")}
                    data-q={
                      "attendance daily status for every member — present, late, absent (marked by a manager when nobody checked in), leave, comp-off, week-off and holiday."
                    }
                    data-native-key="report-3-242"
                    onClick={(event) => ui.activate("report-3-242", event)}
                  >
                    <div className={ui.className("report-3-243", "n")} data-native-key="report-3-243">
                      {ui.text("report-3-244", "07")}
                    </div>
                    <div className={ui.className("report-3-245", "b")} data-native-key="report-3-245">
                      <b data-native-key="report-3-246">{ui.text("report-3-247", "Attendance")}</b>
                      <small data-native-key="report-3-248">
                        {ui.text(
                          "report-3-249",
                          "Daily status for every member — present, late, absent (marked by a manager when nobody checked in), leave, comp-off, week-off and holiday.",
                        )}
                      </small>
                      <span
                        className={ui.className("report-3-250", "rv-open")}
                        data-native-key="report-3-250"
                      >
                        {ui.text("report-3-251", "Open report ›")}
                      </span>
                    </div>
                  </div>
                  <div
                    className={ui.className("report-3-252", "v7libi")}
                    data-q={
                      "leave & comp-off leave requests by type, person and month, the comp-off ledger (earned on a week-off or holiday, approved by the manager, never expires) and balances."
                    }
                    data-native-key="report-3-252"
                    onClick={(event) => ui.activate("report-3-252", event)}
                  >
                    <div className={ui.className("report-3-253", "n")} data-native-key="report-3-253">
                      {ui.text("report-3-254", "08")}
                    </div>
                    <div className={ui.className("report-3-255", "b")} data-native-key="report-3-255">
                      <b data-native-key="report-3-256">{ui.text("report-3-257", "Leave & comp-off")}</b>
                      <small data-native-key="report-3-258">
                        {ui.text(
                          "report-3-259",
                          "Leave requests by type, person and month, the comp-off ledger (earned on a week-off or holiday, approved by the manager, never expires) and balances.",
                        )}
                      </small>
                      <span
                        className={ui.className("report-3-260", "rv-open")}
                        data-native-key="report-3-260"
                      >
                        {ui.text("report-3-261", "Open report ›")}
                      </span>
                    </div>
                  </div>
                  <div
                    className={ui.className("report-3-262", "v7libi")}
                    data-q={
                      "vendor price comparison every item quoted by two or more vendors: l1, l2, l3, the spread above l1 and what picking l1 saves per unit."
                    }
                    data-native-key="report-3-262"
                    onClick={(event) => ui.activate("report-3-262", event)}
                  >
                    <div className={ui.className("report-3-263", "n")} data-native-key="report-3-263">
                      {ui.text("report-3-264", "09")}
                    </div>
                    <div className={ui.className("report-3-265", "b")} data-native-key="report-3-265">
                      <b data-native-key="report-3-266">
                        {ui.text("report-3-267", "Vendor price comparison")}
                      </b>
                      <small data-native-key="report-3-268">
                        {ui.text(
                          "report-3-269",
                          "Every item quoted by two or more vendors: L1, L2, L3, the spread above L1 and what picking L1 saves per unit.",
                        )}
                      </small>
                      <span
                        className={ui.className("report-3-270", "rv-open")}
                        data-native-key="report-3-270"
                      >
                        {ui.text("report-3-271", "Open report ›")}
                      </span>
                    </div>
                  </div>
                  <div
                    className={ui.className("report-3-272", "v7libi")}
                    data-q={
                      "purchase orders every po raised from a vendor quote: value by month, category and vendor, delivery status and on-time delivery."
                    }
                    data-native-key="report-3-272"
                    onClick={(event) => ui.activate("report-3-272", event)}
                  >
                    <div className={ui.className("report-3-273", "n")} data-native-key="report-3-273">
                      {ui.text("report-3-274", "10")}
                    </div>
                    <div className={ui.className("report-3-275", "b")} data-native-key="report-3-275">
                      <b data-native-key="report-3-276">{ui.text("report-3-277", "Purchase orders")}</b>
                      <small data-native-key="report-3-278">
                        {ui.text(
                          "report-3-279",
                          "Every PO raised from a vendor quote: value by month, category and vendor, delivery status and on-time delivery.",
                        )}
                      </small>
                      <span
                        className={ui.className("report-3-280", "rv-open")}
                        data-native-key="report-3-280"
                      >
                        {ui.text("report-3-281", "Open report ›")}
                      </span>
                    </div>
                  </div>
                  <div
                    className={ui.className("report-3-282", "v7libi")}
                    data-q={
                      "proposals every proposal from the proposal builder with the price basis it used, so a september proposal shows september’s lpg and fuel prices."
                    }
                    data-native-key="report-3-282"
                    onClick={(event) => ui.activate("report-3-282", event)}
                  >
                    <div className={ui.className("report-3-283", "n")} data-native-key="report-3-283">
                      {ui.text("report-3-284", "11")}
                    </div>
                    <div className={ui.className("report-3-285", "b")} data-native-key="report-3-285">
                      <b data-native-key="report-3-286">{ui.text("report-3-287", "Proposals")}</b>
                      <small data-native-key="report-3-288">
                        {ui.text(
                          "report-3-289",
                          "Every proposal from the Proposal Builder with the price basis it used, so a September proposal shows September’s LPG and fuel prices.",
                        )}
                      </small>
                      <span
                        className={ui.className("report-3-290", "rv-open")}
                        data-native-key="report-3-290"
                      >
                        {ui.text("report-3-291", "Open report ›")}
                      </span>
                    </div>
                  </div>
                  <div
                    className={ui.className("report-3-292", "v7libi")}
                    data-q={
                      "system activity who did what in grid: creates, updates, deletes, restores, approvals, check-ins, settings and price-basis changes, from web and phone."
                    }
                    data-native-key="report-3-292"
                    onClick={(event) => ui.activate("report-3-292", event)}
                  >
                    <div className={ui.className("report-3-293", "n")} data-native-key="report-3-293">
                      {ui.text("report-3-294", "12")}
                    </div>
                    <div className={ui.className("report-3-295", "b")} data-native-key="report-3-295">
                      <b data-native-key="report-3-296">{ui.text("report-3-297", "System activity")}</b>
                      <small data-native-key="report-3-298">
                        {ui.text(
                          "report-3-299",
                          "Who did what in Grid: creates, updates, deletes, restores, approvals, check-ins, settings and price-basis changes, from web and phone.",
                        )}
                      </small>
                      <span
                        className={ui.className("report-3-300", "rv-open")}
                        data-native-key="report-3-300"
                      >
                        {ui.text("report-3-301", "Open report ›")}
                      </span>
                    </div>
                  </div>
                  <div
                    className={ui.className("report-3-302", "v7libi")}
                    data-q={
                      "price basis history every price-basis record with the dates it applies from and until — kept on the 1st of each month and whenever an admin changes a price — and which record each month’s reports used."
                    }
                    data-native-key="report-3-302"
                    onClick={(event) => ui.activate("report-3-302", event)}
                  >
                    <div className={ui.className("report-3-303", "n")} data-native-key="report-3-303">
                      {ui.text("report-3-304", "13")}
                    </div>
                    <div className={ui.className("report-3-305", "b")} data-native-key="report-3-305">
                      <b data-native-key="report-3-306">{ui.text("report-3-307", "Price basis history")}</b>
                      <small data-native-key="report-3-308">
                        {ui.text(
                          "report-3-309",
                          "Every price-basis record with the dates it applies from and until — kept on the 1st of each month and whenever an admin changes a price — and which record each month’s reports used.",
                        )}
                      </small>
                      <span
                        className={ui.className("report-3-310", "rv-open")}
                        data-native-key="report-3-310"
                      >
                        {ui.text("report-3-311", "Open report ›")}
                      </span>
                    </div>
                  </div>
                  <div
                    className={ui.className("report-3-312", "v7libi")}
                    data-q={
                      "retail business refills cylinder refills to the supplying retail business customers — kg and revenue per month, customer and cylinder size, priced from the month’s price basis."
                    }
                    data-native-key="report-3-312"
                    onClick={(event) => ui.activate("report-3-312", event)}
                  >
                    <div className={ui.className("report-3-313", "n")} data-native-key="report-3-313">
                      {ui.text("report-3-314", "14")}
                    </div>
                    <div className={ui.className("report-3-315", "b")} data-native-key="report-3-315">
                      <b data-native-key="report-3-316">
                        {ui.text("report-3-317", "Retail Business refills")}
                      </b>
                      <small data-native-key="report-3-318">
                        {ui.text(
                          "report-3-319",
                          "Cylinder refills to the supplying Retail Business customers — kg and revenue per month, customer and cylinder size, priced from the month’s price basis.",
                        )}
                      </small>
                      <span
                        className={ui.className("report-3-320", "rv-open")}
                        data-native-key="report-3-320"
                      >
                        {ui.text("report-3-321", "Open report ›")}
                      </span>
                    </div>
                  </div>
                  <div
                    className={ui.className("report-3-322", "v7libi")}
                    data-q={
                      "retail business leads every retail lead, one row per cylinder line: existing brand and vendor, what they pay today, our offer, deal value and priority."
                    }
                    data-native-key="report-3-322"
                    onClick={(event) => ui.activate("report-3-322", event)}
                  >
                    <div className={ui.className("report-3-323", "n")} data-native-key="report-3-323">
                      {ui.text("report-3-324", "15")}
                    </div>
                    <div className={ui.className("report-3-325", "b")} data-native-key="report-3-325">
                      <b data-native-key="report-3-326">{ui.text("report-3-327", "Retail Business leads")}</b>
                      <small data-native-key="report-3-328">
                        {ui.text(
                          "report-3-329",
                          "Every retail lead, one row per cylinder line: existing brand and vendor, what they pay today, our offer, deal value and priority.",
                        )}
                      </small>
                      <span
                        className={ui.className("report-3-330", "rv-open")}
                        data-native-key="report-3-330"
                      >
                        {ui.text("report-3-331", "Open report ›")}
                      </span>
                    </div>
                  </div>
                  <div
                    className={ui.className("report-3-332", "v7libi")}
                    data-q={
                      "saas / teaas pipeline every saas/teaas lead: equipment by industry, heat load, today’s fuel bill, the teaas bill at the quoted tariff, the customer saving and contract value."
                    }
                    data-native-key="report-3-332"
                    onClick={(event) => ui.activate("report-3-332", event)}
                  >
                    <div className={ui.className("report-3-333", "n")} data-native-key="report-3-333">
                      {ui.text("report-3-334", "16")}
                    </div>
                    <div className={ui.className("report-3-335", "b")} data-native-key="report-3-335">
                      <b data-native-key="report-3-336">{ui.text("report-3-337", "SAAS / TEaaS pipeline")}</b>
                      <small data-native-key="report-3-338">
                        {ui.text(
                          "report-3-339",
                          "Every SAAS/TEaaS lead: equipment by industry, heat load, today’s fuel bill, the TEaaS bill at the quoted tariff, the customer saving and contract value.",
                        )}
                      </small>
                      <span
                        className={ui.className("report-3-340", "rv-open")}
                        data-native-key="report-3-340"
                      >
                        {ui.text("report-3-341", "Open report ›")}
                      </span>
                    </div>
                  </div>
                  <div
                    className={ui.className("report-3-342", "v7libi")}
                    data-adm={"1"}
                    hidden={true}
                    data-q={
                      "retail margin (admin only) admin only — do not share with managers or members. margin per cylinder line after the discount we offer, and the margin that sets each retail score."
                    }
                    data-native-key="report-3-342"
                    onClick={(event) => ui.activate("report-3-342", event)}
                  >
                    <div className={ui.className("report-3-343", "n")} data-native-key="report-3-343">
                      {ui.text("report-3-344", "17")}
                    </div>
                    <div className={ui.className("report-3-345", "b")} data-native-key="report-3-345">
                      <b data-native-key="report-3-346">
                        {ui.text("report-3-347", "Retail margin (Admin only)")}
                      </b>
                      <small data-native-key="report-3-348">
                        {ui.text(
                          "report-3-349",
                          "ADMIN ONLY — do not share with Managers or Members. Margin per cylinder line after the discount we offer, and the margin that sets each retail score.",
                        )}
                      </small>
                      <span
                        className={ui.className("report-3-350", "rv-open")}
                        data-native-key="report-3-350"
                      >
                        {ui.text("report-3-351", "Open report ›")}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
              <div
                className={ui.className("report-3-352", "rc-filters")}
                data-rvd={""}
                style={{ display: "none" }}
                data-native-key="report-3-352"
                onClick={(event) => ui.activate("report-3-352", event)}
              >
                {ui.text("report-3-353", "\n    ")}
                <label data-native-key="report-3-354">
                  {ui.text("report-3-355", "Date range")}
                  <select
                    className={ui.className("report-3-356", "select")}
                    id={"rptRange"}
                    data-native-key="report-3-356"
                    value={ui.value("report-3-356", "6")}
                    onChange={(event) => ui.change("report-3-356", event.target.value, event)}
                  >
                    <option data-native-key="report-3-357">{ui.text("report-3-358", "Today")}</option>
                    <option data-native-key="report-3-359">{ui.text("report-3-360", "Yesterday")}</option>
                    <option data-native-key="report-3-361">{ui.text("report-3-362", "Last week")}</option>
                    <option data-native-key="report-3-363">{ui.text("report-3-364", "Last 3 months")}</option>
                    <option data-native-key="report-3-365">{ui.text("report-3-366", "Last 6 months")}</option>
                    <option data-native-key="report-3-367">
                      {ui.text("report-3-368", "Last 12 months")}
                    </option>
                    <option data-native-key="report-3-369">{ui.text("report-3-370", "Custom dates…")}</option>
                  </select>
                </label>
                <span
                  className={ui.className("report-3-371", "rc-custom")}
                  id={"rptCustom"}
                  hidden={true}
                  data-native-key="report-3-371"
                >
                  <label data-native-key="report-3-372">
                    {ui.text("report-3-373", "From")}
                    <input
                      type={"date"}
                      className={ui.className("report-3-374", "select")}
                      id={"rptFrom"}
                      min={"2026-06-01"}
                      max={"2026-12-03"}
                      data-native-key="report-3-374"
                      value={ui.value("report-3-374", "2026-11-01")}
                      onChange={(event) => ui.change("report-3-374", event.target.value, event)}
                    />
                  </label>
                  <label data-native-key="report-3-375">
                    {ui.text("report-3-376", "To")}
                    <input
                      type={"date"}
                      className={ui.className("report-3-377", "select")}
                      id={"rptTo"}
                      min={"2026-06-01"}
                      max={"2026-12-03"}
                      data-native-key="report-3-377"
                      value={ui.value("report-3-377", "2026-12-03")}
                      onChange={(event) => ui.change("report-3-377", event.target.value, event)}
                    />
                  </label>
                  <button
                    type={"button"}
                    className={ui.className("report-3-378", "btn")}
                    id={"rptApply"}
                    data-native-key="report-3-378"
                    onClick={(event) => ui.activate("report-3-378", event)}
                  >
                    {ui.text("report-3-379", "Apply")}
                  </button>
                </span>
                {ui.text("report-3-380", "\n    ")}
                <label data-native-key="report-3-381">
                  {ui.text("report-3-382", "State")}
                  <select
                    className={ui.className("report-3-383", "select")}
                    id={"rptState"}
                    data-native-key="report-3-383"
                    value={ui.value("report-3-383", "all")}
                    onChange={(event) => ui.change("report-3-383", event.target.value, event)}
                  >
                    <option data-native-key="report-3-384">{ui.text("report-3-385", "All states")}</option>
                    <option data-native-key="report-3-386">{ui.text("report-3-387", "Telangana")}</option>
                    <option data-native-key="report-3-388">
                      {ui.text("report-3-389", "Andhra Pradesh")}
                    </option>
                    <option data-native-key="report-3-390">{ui.text("report-3-391", "Karnataka")}</option>
                    <option data-native-key="report-3-392">{ui.text("report-3-393", "Odisha")}</option>
                    <option data-native-key="report-3-394">{ui.text("report-3-395", "Maharashtra")}</option>
                  </select>
                </label>
                {ui.text("report-3-396", "\n    ")}
                <label data-native-key="report-3-397">
                  {ui.text("report-3-398", "Sales engineer")}
                  <select
                    className={ui.className("report-3-399", "select")}
                    id={"rptOwner"}
                    style={{ minWidth: "210px" }}
                    data-native-key="report-3-399"
                    value={ui.value("report-3-399", "all")}
                    onChange={(event) => ui.change("report-3-399", event.target.value, event)}
                  >
                    <option data-native-key="report-3-400">{ui.text("report-3-401", "All engineers")}</option>
                    <option data-native-key="report-3-402">
                      {ui.text("report-3-403", "Akshay · Telangana")}
                    </option>
                    <option data-native-key="report-3-404">
                      {ui.text("report-3-405", "Amit Patil · Maharashtra")}
                    </option>
                    <option data-native-key="report-3-406">
                      {ui.text("report-3-407", "Anil · Telangana")}
                    </option>
                    <option data-native-key="report-3-408">
                      {ui.text("report-3-409", "Bijay Nayak · Odisha")}
                    </option>
                    <option data-native-key="report-3-410">
                      {ui.text("report-3-411", "Dhiraj · Telangana")}
                    </option>
                    <option data-native-key="report-3-412">
                      {ui.text("report-3-413", "Naveen Kumar S · Telangana")}
                    </option>
                    <option data-native-key="report-3-414">
                      {ui.text("report-3-415", "Priya · Telangana")}
                    </option>
                    <option data-native-key="report-3-416">
                      {ui.text("report-3-417", "Ravi Kumar · Telangana")}
                    </option>
                    <option data-native-key="report-3-418">
                      {ui.text("report-3-419", "Ravi Teja · Karnataka")}
                    </option>
                    <option data-native-key="report-3-420">
                      {ui.text("report-3-421", "Sneha Verma · Telangana")}
                    </option>
                  </select>
                </label>
                {ui.text("report-3-422", "\n    ")}
                <span
                  className={ui.className("report-3-423", "rc-scope")}
                  id={"rptScope"}
                  data-native-key="report-3-423"
                >
                  {ui.text("report-3-424", "All engineers · Jun 26 – Nov 26 (last 6 full months)")}
                </span>
                <span style={{ flex: "1" }} data-native-key="report-3-425"></span>
                {ui.text("report-3-426", "\n    ")}
                <button
                  type={"button"}
                  className={ui.className("report-3-427", "btn")}
                  data-export={"xlsx"}
                  data-native-key="report-3-427"
                  onClick={(event) => ui.activate("report-3-427", event)}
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
                    data-native-key="report-3-428"
                  >
                    <path d={"M12 3v12M6 11l6 6 6-6M4 21h16"} data-native-key="report-3-429"></path>
                  </svg>
                  {ui.text("report-3-430", " Download Excel")}
                </button>
                <button
                  type={"button"}
                  className={ui.className("report-3-431", "btn")}
                  data-export={"pdf"}
                  data-native-key="report-3-431"
                  onClick={(event) => ui.activate("report-3-431", event)}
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
                    data-native-key="report-3-432"
                  >
                    <path d={"M6 2h8l6 6v14H6z"} data-native-key="report-3-433"></path>
                    <path d={"M14 2v6h6M9 13h6M9 17h6"} data-native-key="report-3-434"></path>
                  </svg>
                  {ui.text("report-3-435", " Download PDF")}
                </button>
                <span className={ui.className("report-3-436", "mk")} data-native-key="report-3-436">
                  {ui.text("report-3-437", "1")}
                </span>
                {ui.text("report-3-438", "\n  ")}
              </div>
              {ui.text("report-3-439", "\n  ")}
              <div
                className={ui.className("report-3-440", "rc-toast")}
                id={"rptToast"}
                hidden={true}
                data-rvd={""}
                style={{ display: "none" }}
                data-native-key="report-3-440"
                onClick={(event) => ui.activate("report-3-440", event)}
              ></div>
              {ui.text("report-3-441", "\n  ")}
              <div
                className={ui.className("report-3-442", "rc-kpis")}
                id={"rkRow"}
                data-rvd={""}
                style={{ display: "none" }}
                data-native-key="report-3-442"
                onClick={(event) => ui.activate("report-3-442", event)}
              >
                <div className={ui.className("report-3-443", "rk")} data-native-key="report-3-443">
                  <div className={ui.className("report-3-444", "l")} data-native-key="report-3-444">
                    {ui.text("report-3-445", "Leads created")}
                  </div>
                  <div className={ui.className("report-3-446", "v")} data-native-key="report-3-446">
                    {ui.text("report-3-447", "53")}
                  </div>
                  <div className={ui.className("report-3-448", "s")} data-native-key="report-3-448">
                    <span className={ui.className("report-3-449", "dl")} data-native-key="report-3-449">
                      {ui.text("report-3-450", "no earlier period")}
                    </span>
                  </div>
                  <svg
                    viewBox={"0 0 84 28"}
                    width={"84"}
                    height={"28"}
                    className={ui.className("report-3-451", "kpi-sp")}
                    data-native-key="report-3-451"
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
                      data-native-key="report-3-452"
                    ></polyline>
                    <circle
                      cx={"82"}
                      cy={"10.454545454545453"}
                      r={"3.5"}
                      fill={"#1B5E3F"}
                      stroke={"#fff"}
                      strokeWidth={"2"}
                      data-native-key="report-3-453"
                    ></circle>
                  </svg>
                </div>
                <div className={ui.className("report-3-454", "rk")} data-native-key="report-3-454">
                  <div className={ui.className("report-3-455", "l")} data-native-key="report-3-455">
                    {ui.text("report-3-456", "Proposals sent")}
                  </div>
                  <div className={ui.className("report-3-457", "v")} data-native-key="report-3-457">
                    {ui.text("report-3-458", "26")}
                  </div>
                  <div className={ui.className("report-3-459", "s")} data-native-key="report-3-459">
                    <span className={ui.className("report-3-460", "dl")} data-native-key="report-3-460">
                      {ui.text("report-3-461", "no earlier period")}
                    </span>
                  </div>
                  <svg
                    viewBox={"0 0 84 28"}
                    width={"84"}
                    height={"28"}
                    className={ui.className("report-3-462", "kpi-sp")}
                    data-native-key="report-3-462"
                  >
                    <polyline
                      points={"2,25 18,22.5 34,15 50,10 66,7.5 82,5"}
                      fill={"none"}
                      stroke={"#9A958A"}
                      strokeWidth={"2"}
                      strokeLinecap={"round"}
                      strokeLinejoin={"round"}
                      data-native-key="report-3-463"
                    ></polyline>
                    <circle
                      cx={"82"}
                      cy={"5"}
                      r={"3.5"}
                      fill={"#1B5E3F"}
                      stroke={"#fff"}
                      strokeWidth={"2"}
                      data-native-key="report-3-464"
                    ></circle>
                  </svg>
                </div>
                <div className={ui.className("report-3-465", "rk")} data-native-key="report-3-465">
                  <div className={ui.className("report-3-466", "l")} data-native-key="report-3-466">
                    {ui.text("report-3-467", "Won")}
                  </div>
                  <div className={ui.className("report-3-468", "v")} data-native-key="report-3-468">
                    {ui.text("report-3-469", "11")}
                  </div>
                  <div className={ui.className("report-3-470", "s")} data-native-key="report-3-470">
                    <span className={ui.className("report-3-471", "dl")} data-native-key="report-3-471">
                      {ui.text("report-3-472", "no earlier period")}
                    </span>
                  </div>
                  <svg
                    viewBox={"0 0 84 28"}
                    width={"84"}
                    height={"28"}
                    className={ui.className("report-3-473", "kpi-sp")}
                    data-native-key="report-3-473"
                  >
                    <polyline
                      points={"2,25 18,20 34,15 50,5 66,5 82,25"}
                      fill={"none"}
                      stroke={"#9A958A"}
                      strokeWidth={"2"}
                      strokeLinecap={"round"}
                      strokeLinejoin={"round"}
                      data-native-key="report-3-474"
                    ></polyline>
                    <circle
                      cx={"82"}
                      cy={"25"}
                      r={"3.5"}
                      fill={"#1B5E3F"}
                      stroke={"#fff"}
                      strokeWidth={"2"}
                      data-native-key="report-3-475"
                    ></circle>
                  </svg>
                </div>
                <div className={ui.className("report-3-476", "rk")} data-native-key="report-3-476">
                  <div className={ui.className("report-3-477", "l")} data-native-key="report-3-477">
                    {ui.text("report-3-478", "Win rate")}
                  </div>
                  <div className={ui.className("report-3-479", "v")} data-native-key="report-3-479">
                    {ui.text("report-3-480", "42 %")}
                  </div>
                  <div className={ui.className("report-3-481", "s")} data-native-key="report-3-481">
                    <span className={ui.className("report-3-482", "dl")} data-native-key="report-3-482">
                      {ui.text("report-3-483", "of proposals sent in the range")}
                    </span>
                  </div>
                  <svg
                    viewBox={"0 0 84 28"}
                    width={"84"}
                    height={"28"}
                    className={ui.className("report-3-484", "kpi-sp")}
                    data-native-key="report-3-484"
                  >
                    <polyline
                      points={"2,25 18,5 34,5 50,8.333333333333329 66,22.142857142857142 82,25"}
                      fill={"none"}
                      stroke={"#9A958A"}
                      strokeWidth={"2"}
                      strokeLinecap={"round"}
                      strokeLinejoin={"round"}
                      data-native-key="report-3-485"
                    ></polyline>
                    <circle
                      cx={"82"}
                      cy={"25"}
                      r={"3.5"}
                      fill={"#1B5E3F"}
                      stroke={"#fff"}
                      strokeWidth={"2"}
                      data-native-key="report-3-486"
                    ></circle>
                  </svg>
                </div>
                <div className={ui.className("report-3-487", "rk")} data-native-key="report-3-487">
                  <div className={ui.className("report-3-488", "l")} data-native-key="report-3-488">
                    {ui.text("report-3-489", "Saving pipeline / yr")}
                  </div>
                  <div className={ui.className("report-3-490", "v")} data-native-key="report-3-490">
                    {ui.text("report-3-491", "₹63.0 Cr")}
                  </div>
                  <div className={ui.className("report-3-492", "s")} data-native-key="report-3-492">
                    <span className={ui.className("report-3-493", "dl")} data-native-key="report-3-493">
                      {ui.text("report-3-494", "no earlier period")}
                    </span>
                  </div>
                  <svg
                    viewBox={"0 0 84 28"}
                    width={"84"}
                    height={"28"}
                    className={ui.className("report-3-495", "kpi-sp")}
                    data-native-key="report-3-495"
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
                      data-native-key="report-3-496"
                    ></polyline>
                    <circle
                      cx={"82"}
                      cy={"5"}
                      r={"3.5"}
                      fill={"#1B5E3F"}
                      stroke={"#fff"}
                      strokeWidth={"2"}
                      data-native-key="report-3-497"
                    ></circle>
                  </svg>
                </div>
                <div className={ui.className("report-3-498", "rk")} data-native-key="report-3-498">
                  <div className={ui.className("report-3-499", "l")} data-native-key="report-3-499">
                    {ui.text("report-3-500", "Visits")}
                  </div>
                  <div className={ui.className("report-3-501", "v")} data-native-key="report-3-501">
                    {ui.text("report-3-502", "2,846")}
                  </div>
                  <div className={ui.className("report-3-503", "s")} data-native-key="report-3-503">
                    <span className={ui.className("report-3-504", "dl")} data-native-key="report-3-504">
                      {ui.text("report-3-505", "no earlier period")}
                    </span>
                  </div>
                  <svg
                    viewBox={"0 0 84 28"}
                    width={"84"}
                    height={"28"}
                    className={ui.className("report-3-506", "kpi-sp")}
                    data-native-key="report-3-506"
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
                      data-native-key="report-3-507"
                    ></polyline>
                    <circle
                      cx={"82"}
                      cy={"6.535353535353536"}
                      r={"3.5"}
                      fill={"#1B5E3F"}
                      stroke={"#fff"}
                      strokeWidth={"2"}
                      data-native-key="report-3-508"
                    ></circle>
                  </svg>
                </div>
                <div className={ui.className("report-3-509", "rk")} data-native-key="report-3-509">
                  <div className={ui.className("report-3-510", "l")} data-native-key="report-3-510">
                    {ui.text("report-3-511", "Days to proposal")}
                  </div>
                  <div className={ui.className("report-3-512", "v")} data-native-key="report-3-512">
                    {ui.text("report-3-513", "46.8 d")}
                  </div>
                  <div className={ui.className("report-3-514", "s")} data-native-key="report-3-514">
                    <span className={ui.className("report-3-515", "dl")} data-native-key="report-3-515">
                      {ui.text("report-3-516", "average, created → proposal sent")}
                    </span>
                  </div>
                  <svg
                    viewBox={"0 0 84 28"}
                    width={"84"}
                    height={"28"}
                    className={ui.className("report-3-517", "kpi-sp")}
                    data-native-key="report-3-517"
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
                      data-native-key="report-3-518"
                    ></polyline>
                    <circle
                      cx={"82"}
                      cy={"12.406355594284813"}
                      r={"3.5"}
                      fill={"#1B5E3F"}
                      stroke={"#fff"}
                      strokeWidth={"2"}
                      data-native-key="report-3-519"
                    ></circle>
                  </svg>
                </div>
              </div>
              {ui.text("report-3-520", "\n\n  ")}
              <div
                className={ui.className("report-3-521", "rc-sec v11box")}
                data-rvd={""}
                style={{ display: "none" }}
                data-native-key="report-3-521"
                onClick={(event) => ui.activate("report-3-521", event)}
              >
                <h3
                  className={ui.className("report-3-522", "v11h")}
                  aria-expanded={"true"}
                  tabIndex={"0"}
                  data-native-key="report-3-522"
                  onClick={(event) => ui.fold("report-3-522", event)}
                >
                  {ui.text("report-3-523", "Sales pipeline")}
                  <button
                    type={"button"}
                    className={ui.className("report-3-524", "v11chev")}
                    aria-label={"Fold or open this box"}
                    tabIndex={"-1"}
                    data-native-key="report-3-524"
                    onClick={(event) => ui.activate("report-3-524", event)}
                  ></button>
                </h3>
                <span data-native-key="report-3-525">
                  {ui.text("report-3-526", "From new lead to won — the Leads module")}
                </span>
              </div>
              {ui.text("report-3-527", "\n  ")}
              <div
                className={ui.className("report-3-528", "rc-grid")}
                data-rvd={""}
                style={{ display: "none" }}
                data-native-key="report-3-528"
                onClick={(event) => ui.activate("report-3-528", event)}
              >
                {ui.text("report-3-529", "\n    ")}
                <div
                  className={ui.className("report-3-530", "rc-card v11box")}
                  data-chart={"trend"}
                  style={{}}
                  data-native-key="report-3-530"
                  onClick={(event) => ui.activate("report-3-530", event)}
                >
                  {ui.text("report-3-531", "\n  ")}
                  <div
                    className={ui.className("report-3-532", "rc-h v11h")}
                    aria-expanded={"true"}
                    tabIndex={"0"}
                    data-native-key="report-3-532"
                    onClick={(event) => ui.fold("report-3-532", event)}
                  >
                    <div data-native-key="report-3-533">
                      <h4 data-native-key="report-3-534" onClick={(event) => ui.fold("report-3-534", event)}>
                        {ui.text("report-3-535", "Leads created and won, by month")}
                        <span className={ui.className("report-3-536", "mk")} data-native-key="report-3-536">
                          {ui.text("report-3-537", "2")}
                        </span>
                      </h4>
                      <div className={ui.className("report-3-538", "sub")} data-native-key="report-3-538">
                        {ui.text(
                          "report-3-539",
                          "Won leads are the accent; leads created is the context line",
                        )}
                      </div>
                    </div>
                    {ui.text("report-3-540", "\n    ")}
                    <div className={ui.className("report-3-541", "rc-tools")} data-native-key="report-3-541">
                      <button
                        type={"button"}
                        data-view={"chart"}
                        className={ui.className("report-3-542", "on")}
                        data-native-key="report-3-542"
                        onClick={(event) => ui.activate("report-3-542", event)}
                      >
                        {ui.text("report-3-543", "Chart")}
                      </button>
                      <button
                        type={"button"}
                        data-view={"table"}
                        data-native-key="report-3-544"
                        onClick={(event) => ui.activate("report-3-544", event)}
                      >
                        {ui.text("report-3-545", "Table")}
                      </button>
                      <button
                        type={"button"}
                        data-csv={""}
                        title={"Download this chart's data as CSV"}
                        data-native-key="report-3-546"
                        onClick={(event) => ui.activate("report-3-546", event)}
                      >
                        {ui.text("report-3-547", "CSV")}
                      </button>
                    </div>
                    <button
                      type={"button"}
                      className={ui.className("report-3-548", "v11chev")}
                      aria-label={"Fold or open this box"}
                      tabIndex={"-1"}
                      data-native-key="report-3-548"
                      onClick={(event) => ui.activate("report-3-548", event)}
                    ></button>
                  </div>
                  {ui.text("report-3-549", "\n  ")}
                  <div className={ui.className("report-3-550", "rc-plot")} data-native-key="report-3-550">
                    <div className={ui.className("report-3-551", "rc-legend")} data-native-key="report-3-551">
                      <span data-native-key="report-3-552">
                        <i
                          style={{ background: "#9A958A", height: "2px", width: "14px", borderRadius: "1px" }}
                          data-native-key="report-3-553"
                        ></i>
                        {ui.text("report-3-554", "Leads created")}
                      </span>
                      <span data-native-key="report-3-555">
                        <i
                          style={{ background: "#1B5E3F", height: "2px", width: "14px", borderRadius: "1px" }}
                          data-native-key="report-3-556"
                        ></i>
                        {ui.text("report-3-557", "Won")}
                      </span>
                    </div>
                    <svg
                      viewBox={"0 0 560 236"}
                      width={"100%"}
                      role={"img"}
                      style={{ display: "block", overflow: "visible", fontFamily: "var(--font-body)" }}
                      data-native-key="report-3-558"
                      onClick={(event) => ui.activate("report-3-558", event)}
                    >
                      <line
                        x1={"38"}
                        x2={"502"}
                        y1={"208"}
                        y2={"208"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-3-559"
                      ></line>
                      <text
                        x={"30"}
                        y={"212"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="report-3-560"
                      >
                        {ui.text("report-3-561", "0")}
                      </text>
                      <line
                        x1={"38"}
                        x2={"502"}
                        y1={"159.5"}
                        y2={"159.5"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-3-562"
                      ></line>
                      <text
                        x={"30"}
                        y={"163.5"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="report-3-563"
                      >
                        {ui.text("report-3-564", "5")}
                      </text>
                      <line
                        x1={"38"}
                        x2={"502"}
                        y1={"111"}
                        y2={"111"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-3-565"
                      ></line>
                      <text
                        x={"30"}
                        y={"115"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="report-3-566"
                      >
                        {ui.text("report-3-567", "10")}
                      </text>
                      <line
                        x1={"38"}
                        x2={"502"}
                        y1={"62.5"}
                        y2={"62.5"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-3-568"
                      ></line>
                      <text
                        x={"30"}
                        y={"66.5"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="report-3-569"
                      >
                        {ui.text("report-3-570", "15")}
                      </text>
                      <line
                        x1={"38"}
                        x2={"502"}
                        y1={"14"}
                        y2={"14"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-3-571"
                      ></line>
                      <text
                        x={"30"}
                        y={"18"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="report-3-572"
                      >
                        {ui.text("report-3-573", "20")}
                      </text>
                      <text
                        x={"38"}
                        y={"228"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-3-574"
                      >
                        {ui.text("report-3-575", "Jun 26")}
                      </text>
                      <text
                        x={"130.8"}
                        y={"228"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-3-576"
                      >
                        {ui.text("report-3-577", "Jul 26")}
                      </text>
                      <text
                        x={"223.6"}
                        y={"228"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-3-578"
                      >
                        {ui.text("report-3-579", "Aug 26")}
                      </text>
                      <text
                        x={"316.4"}
                        y={"228"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-3-580"
                      >
                        {ui.text("report-3-581", "Sep 26")}
                      </text>
                      <text
                        x={"409.2"}
                        y={"228"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-3-582"
                      >
                        {ui.text("report-3-583", "Oct 26")}
                      </text>
                      <text
                        x={"502"}
                        y={"228"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-3-584"
                      >
                        {ui.text("report-3-585", "Nov 26")}
                      </text>
                      <polyline
                        points={"38,169.2 130.8,111 223.6,111 316.4,111 409.2,101.3 502,130.39999999999998"}
                        fill={"none"}
                        stroke={"#9A958A"}
                        strokeWidth={"2"}
                        strokeLinejoin={"round"}
                        strokeLinecap={"round"}
                        data-native-key="report-3-586"
                      ></polyline>
                      <circle
                        cx={"502"}
                        cy={"130.39999999999998"}
                        r={"4"}
                        fill={"#9A958A"}
                        stroke={"#FFFFFF"}
                        strokeWidth={"2"}
                        data-native-key="report-3-587"
                      ></circle>
                      <text
                        x={"511"}
                        y={"134.39999999999998"}
                        fontSize={"11"}
                        fill={"#1F2421"}
                        textAnchor={"start"}
                        fontWeight={"600"}
                        data-native-key="report-3-588"
                      >
                        {ui.text("report-3-589", "8")}
                      </text>
                      <polyline
                        points={"38,208 130.8,198.3 223.6,188.6 316.4,169.2 409.2,169.2 502,208"}
                        fill={"none"}
                        stroke={"#1B5E3F"}
                        strokeWidth={"2"}
                        strokeLinejoin={"round"}
                        strokeLinecap={"round"}
                        data-native-key="report-3-590"
                      ></polyline>
                      <circle
                        cx={"502"}
                        cy={"208"}
                        r={"4"}
                        fill={"#1B5E3F"}
                        stroke={"#FFFFFF"}
                        strokeWidth={"2"}
                        data-native-key="report-3-591"
                      ></circle>
                      <text
                        x={"511"}
                        y={"212"}
                        fontSize={"11"}
                        fill={"#1F2421"}
                        textAnchor={"start"}
                        fontWeight={"600"}
                        data-native-key="report-3-592"
                      >
                        {ui.text("report-3-593", "0")}
                      </text>
                      <line
                        className={ui.className("report-3-594", "xh")}
                        x1={"0"}
                        x2={"0"}
                        y1={"14"}
                        y2={"208"}
                        stroke={"#8A847C"}
                        strokeWidth={"1"}
                        style={{ display: "none" }}
                        data-native-key="report-3-594"
                      ></line>
                      <g className={ui.className("report-3-595", "xd")} data-native-key="report-3-595"></g>
                      <rect
                        className={ui.className("report-3-596", "xhit")}
                        x={"38"}
                        y={"14"}
                        width={"464"}
                        height={"194"}
                        fill={"transparent"}
                        data-native-key="report-3-596"
                      ></rect>
                    </svg>
                  </div>
                  <div
                    className={ui.className("report-3-597", "rc-table")}
                    hidden={true}
                    data-native-key="report-3-597"
                  >
                    <table data-native-key="report-3-598">
                      <thead data-native-key="report-3-599">
                        <tr
                          data-native-key="report-3-600"
                          onClick={(event) => ui.activate("report-3-600", event)}
                        >
                          <th
                            className={ui.className("report-3-601", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Month"}
                            aria-sort={"none"}
                            data-native-key="report-3-601"
                            onClick={(event) => ui.activate("report-3-601", event)}
                          >
                            {ui.text("report-3-602", "Month")}
                          </th>
                          <th
                            className={ui.className("report-3-603", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Leads created"}
                            aria-sort={"none"}
                            data-native-key="report-3-603"
                            onClick={(event) => ui.activate("report-3-603", event)}
                          >
                            {ui.text("report-3-604", "Leads created")}
                          </th>
                          <th
                            className={ui.className("report-3-605", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Won"}
                            aria-sort={"none"}
                            data-native-key="report-3-605"
                            onClick={(event) => ui.activate("report-3-605", event)}
                          >
                            {ui.text("report-3-606", "Won")}
                          </th>
                        </tr>
                      </thead>
                      <tbody data-native-key="report-3-607">
                        {ui.rows(
                          "report-3-607",
                          <>
                            {ui.visible("report-3-608") && (
                              <tr
                                data-native-key="report-3-608"
                                onClick={(event) => ui.activate("report-3-608", event)}
                              >
                                <td data-native-key="report-3-609">{ui.text("report-3-610", "Jun 26")}</td>
                                <td data-native-key="report-3-611">{ui.text("report-3-612", "4")}</td>
                                <td data-native-key="report-3-613">{ui.text("report-3-614", "0")}</td>
                              </tr>
                            )}
                            {ui.visible("report-3-615") && (
                              <tr
                                data-native-key="report-3-615"
                                onClick={(event) => ui.activate("report-3-615", event)}
                              >
                                <td data-native-key="report-3-616">{ui.text("report-3-617", "Jul 26")}</td>
                                <td data-native-key="report-3-618">{ui.text("report-3-619", "10")}</td>
                                <td data-native-key="report-3-620">{ui.text("report-3-621", "1")}</td>
                              </tr>
                            )}
                            {ui.visible("report-3-622") && (
                              <tr
                                data-native-key="report-3-622"
                                onClick={(event) => ui.activate("report-3-622", event)}
                              >
                                <td data-native-key="report-3-623">{ui.text("report-3-624", "Aug 26")}</td>
                                <td data-native-key="report-3-625">{ui.text("report-3-626", "10")}</td>
                                <td data-native-key="report-3-627">{ui.text("report-3-628", "2")}</td>
                              </tr>
                            )}
                            {ui.visible("report-3-629") && (
                              <tr
                                data-native-key="report-3-629"
                                onClick={(event) => ui.activate("report-3-629", event)}
                              >
                                <td data-native-key="report-3-630">{ui.text("report-3-631", "Sep 26")}</td>
                                <td data-native-key="report-3-632">{ui.text("report-3-633", "10")}</td>
                                <td data-native-key="report-3-634">{ui.text("report-3-635", "4")}</td>
                              </tr>
                            )}
                            {ui.visible("report-3-636") && (
                              <tr
                                data-native-key="report-3-636"
                                onClick={(event) => ui.activate("report-3-636", event)}
                              >
                                <td data-native-key="report-3-637">{ui.text("report-3-638", "Oct 26")}</td>
                                <td data-native-key="report-3-639">{ui.text("report-3-640", "11")}</td>
                                <td data-native-key="report-3-641">{ui.text("report-3-642", "4")}</td>
                              </tr>
                            )}
                            {ui.visible("report-3-643") && (
                              <tr
                                data-native-key="report-3-643"
                                onClick={(event) => ui.activate("report-3-643", event)}
                              >
                                <td data-native-key="report-3-644">{ui.text("report-3-645", "Nov 26")}</td>
                                <td data-native-key="report-3-646">{ui.text("report-3-647", "8")}</td>
                                <td data-native-key="report-3-648">{ui.text("report-3-649", "0")}</td>
                              </tr>
                            )}
                          </>,
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
                {ui.text("report-3-650", "\n    ")}
                <div
                  className={ui.className("report-3-651", "rc-card v11box")}
                  data-chart={"funnel"}
                  style={{}}
                  data-native-key="report-3-651"
                  onClick={(event) => ui.activate("report-3-651", event)}
                >
                  {ui.text("report-3-652", "\n  ")}
                  <div
                    className={ui.className("report-3-653", "rc-h v11h")}
                    aria-expanded={"true"}
                    tabIndex={"0"}
                    data-native-key="report-3-653"
                    onClick={(event) => ui.fold("report-3-653", event)}
                  >
                    <div data-native-key="report-3-654">
                      <h4 data-native-key="report-3-655" onClick={(event) => ui.fold("report-3-655", event)}>
                        {ui.text("report-3-656", "Pipeline funnel")}
                        <span className={ui.className("report-3-657", "mk")} data-native-key="report-3-657">
                          {ui.text("report-3-658", "3")}
                        </span>
                      </h4>
                      <div className={ui.className("report-3-659", "sub")} data-native-key="report-3-659">
                        {ui.text(
                          "report-3-660",
                          "Leads that reached each stage, and the drop from the stage before",
                        )}
                      </div>
                    </div>
                    {ui.text("report-3-661", "\n    ")}
                    <div className={ui.className("report-3-662", "rc-tools")} data-native-key="report-3-662">
                      <button
                        type={"button"}
                        data-view={"chart"}
                        className={ui.className("report-3-663", "on")}
                        data-native-key="report-3-663"
                        onClick={(event) => ui.activate("report-3-663", event)}
                      >
                        {ui.text("report-3-664", "Chart")}
                      </button>
                      <button
                        type={"button"}
                        data-view={"table"}
                        data-native-key="report-3-665"
                        onClick={(event) => ui.activate("report-3-665", event)}
                      >
                        {ui.text("report-3-666", "Table")}
                      </button>
                      <button
                        type={"button"}
                        data-csv={""}
                        title={"Download this chart's data as CSV"}
                        data-native-key="report-3-667"
                        onClick={(event) => ui.activate("report-3-667", event)}
                      >
                        {ui.text("report-3-668", "CSV")}
                      </button>
                    </div>
                    <button
                      type={"button"}
                      className={ui.className("report-3-669", "v11chev")}
                      aria-label={"Fold or open this box"}
                      tabIndex={"-1"}
                      data-native-key="report-3-669"
                      onClick={(event) => ui.activate("report-3-669", event)}
                    ></button>
                  </div>
                  {ui.text("report-3-670", "\n  ")}
                  <div className={ui.className("report-3-671", "rc-plot")} data-native-key="report-3-671">
                    <svg
                      viewBox={"0 0 560 186"}
                      width={"100%"}
                      role={"img"}
                      style={{ display: "block", overflow: "visible", fontFamily: "var(--font-body)" }}
                      data-native-key="report-3-672"
                      onClick={(event) => ui.activate("report-3-672", event)}
                    >
                      <g
                        className={ui.className("report-3-673", "mk")}
                        tabIndex={"0"}
                        data-tv={"53"}
                        data-tn={"all leads created in the range"}
                        data-tt={"New"}
                        data-tc={"#86b59c"}
                        data-native-key="report-3-673"
                        onClick={(event) => ui.activate("report-3-673", event)}
                      >
                        <rect
                          x={"0"}
                          y={"3"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-3-674"
                        ></rect>
                        <text
                          x={"0"}
                          y={"20"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-3-675"
                        >
                          {ui.text("report-3-676", "New")}
                        </text>
                        <path
                          d={"M158 6h129.56a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-129.56z"}
                          fill={"#86b59c"}
                          data-native-key="report-3-677"
                        ></path>
                        <text
                          x={"299.56"}
                          y={"20"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-3-678"
                        >
                          {ui.text("report-3-679", "53")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-3-680", "mk")}
                        tabIndex={"0"}
                        data-tv={"47"}
                        data-tn={"89 % of previous stage · 89 % of new leads"}
                        data-tt={"Contacted"}
                        data-tc={"#68a083"}
                        data-native-key="report-3-680"
                        onClick={(event) => ui.activate("report-3-680", event)}
                      >
                        <rect
                          x={"0"}
                          y={"33"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-3-681"
                        ></rect>
                        <text
                          x={"0"}
                          y={"50"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-3-682"
                        >
                          {ui.text("report-3-683", "Contacted")}
                        </text>
                        <path
                          d={"M158 36h114.44a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-114.44z"}
                          fill={"#68a083"}
                          data-native-key="report-3-684"
                        ></path>
                        <text
                          x={"284.44"}
                          y={"50"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-3-685"
                        >
                          {ui.text("report-3-686", "47")}
                        </text>
                        <text
                          x={"304.44"}
                          y={"50"}
                          fontSize={"10.5"}
                          fill={"#8A847C"}
                          textAnchor={"start"}
                          data-native-key="report-3-687"
                        >
                          {ui.text("report-3-688", "· 89 % of previous")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-3-689", "mk")}
                        tabIndex={"0"}
                        data-tv={"39"}
                        data-tn={"83 % of previous stage · 74 % of new leads"}
                        data-tt={"Qualified"}
                        data-tc={"#4a8a69"}
                        data-native-key="report-3-689"
                        onClick={(event) => ui.activate("report-3-689", event)}
                      >
                        <rect
                          x={"0"}
                          y={"63"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-3-690"
                        ></rect>
                        <text
                          x={"0"}
                          y={"80"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-3-691"
                        >
                          {ui.text("report-3-692", "Qualified")}
                        </text>
                        <path
                          d={"M158 66h94.28a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-94.28z"}
                          fill={"#4a8a69"}
                          data-native-key="report-3-693"
                        ></path>
                        <text
                          x={"264.28"}
                          y={"80"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-3-694"
                        >
                          {ui.text("report-3-695", "39")}
                        </text>
                        <text
                          x={"284.28"}
                          y={"80"}
                          fontSize={"10.5"}
                          fill={"#8A847C"}
                          textAnchor={"start"}
                          data-native-key="report-3-696"
                        >
                          {ui.text("report-3-697", "· 83 % of previous")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-3-698", "mk")}
                        tabIndex={"0"}
                        data-tv={"34"}
                        data-tn={"87 % of previous stage · 64 % of new leads"}
                        data-tt={"Site survey"}
                        data-tc={"#2f7051"}
                        data-native-key="report-3-698"
                        onClick={(event) => ui.activate("report-3-698", event)}
                      >
                        <rect
                          x={"0"}
                          y={"93"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-3-699"
                        ></rect>
                        <text
                          x={"0"}
                          y={"110"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-3-700"
                        >
                          {ui.text("report-3-701", "Site survey")}
                        </text>
                        <path
                          d={"M158 96h81.68a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-81.68z"}
                          fill={"#2f7051"}
                          data-native-key="report-3-702"
                        ></path>
                        <text
                          x={"251.68"}
                          y={"110"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-3-703"
                        >
                          {ui.text("report-3-704", "34")}
                        </text>
                        <text
                          x={"271.68"}
                          y={"110"}
                          fontSize={"10.5"}
                          fill={"#8A847C"}
                          textAnchor={"start"}
                          data-native-key="report-3-705"
                        >
                          {ui.text("report-3-706", "· 87 % of previous")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-3-707", "mk")}
                        tabIndex={"0"}
                        data-tv={"28"}
                        data-tn={"82 % of previous stage · 53 % of new leads"}
                        data-tt={"Proposal & negotiation"}
                        data-tc={"#1b5e3f"}
                        data-native-key="report-3-707"
                        onClick={(event) => ui.activate("report-3-707", event)}
                      >
                        <rect
                          x={"0"}
                          y={"123"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-3-708"
                        ></rect>
                        <text
                          x={"0"}
                          y={"140"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-3-709"
                        >
                          {ui.text("report-3-710", "Proposal & negotiation")}
                        </text>
                        <path
                          d={"M158 126h66.56a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-66.56z"}
                          fill={"#1b5e3f"}
                          data-native-key="report-3-711"
                        ></path>
                        <text
                          x={"236.56"}
                          y={"140"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-3-712"
                        >
                          {ui.text("report-3-713", "28")}
                        </text>
                        <text
                          x={"256.56"}
                          y={"140"}
                          fontSize={"10.5"}
                          fill={"#8A847C"}
                          textAnchor={"start"}
                          data-native-key="report-3-714"
                        >
                          {ui.text("report-3-715", "· 82 % of previous")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-3-716", "mk")}
                        tabIndex={"0"}
                        data-tv={"11"}
                        data-tn={"39 % of previous stage · 21 % of new leads"}
                        data-tt={"Won"}
                        data-tc={"#0f3d27"}
                        data-native-key="report-3-716"
                        onClick={(event) => ui.activate("report-3-716", event)}
                      >
                        <rect
                          x={"0"}
                          y={"153"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-3-717"
                        ></rect>
                        <text
                          x={"0"}
                          y={"170"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-3-718"
                        >
                          {ui.text("report-3-719", "Won")}
                        </text>
                        <path
                          d={"M158 156h23.72a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-23.72z"}
                          fill={"#0f3d27"}
                          data-native-key="report-3-720"
                        ></path>
                        <text
                          x={"193.72"}
                          y={"170"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-3-721"
                        >
                          {ui.text("report-3-722", "11")}
                        </text>
                        <text
                          x={"213.72"}
                          y={"170"}
                          fontSize={"10.5"}
                          fill={"#8A847C"}
                          textAnchor={"start"}
                          data-native-key="report-3-723"
                        >
                          {ui.text("report-3-724", "· 39 % of previous")}
                        </text>
                      </g>
                    </svg>
                  </div>
                  <div
                    className={ui.className("report-3-725", "rc-table")}
                    hidden={true}
                    data-native-key="report-3-725"
                  >
                    <table data-native-key="report-3-726">
                      <thead data-native-key="report-3-727">
                        <tr
                          data-native-key="report-3-728"
                          onClick={(event) => ui.activate("report-3-728", event)}
                        >
                          <th
                            className={ui.className("report-3-729", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Stage reached"}
                            aria-sort={"none"}
                            data-native-key="report-3-729"
                            onClick={(event) => ui.activate("report-3-729", event)}
                          >
                            {ui.text("report-3-730", "Stage reached")}
                          </th>
                          <th
                            className={ui.className("report-3-731", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Leads"}
                            aria-sort={"none"}
                            data-native-key="report-3-731"
                            onClick={(event) => ui.activate("report-3-731", event)}
                          >
                            {ui.text("report-3-732", "Leads")}
                          </th>
                        </tr>
                      </thead>
                      <tbody data-native-key="report-3-733">
                        {ui.rows(
                          "report-3-733",
                          <>
                            {ui.visible("report-3-734") && (
                              <tr
                                data-native-key="report-3-734"
                                onClick={(event) => ui.activate("report-3-734", event)}
                              >
                                <td data-native-key="report-3-735">{ui.text("report-3-736", "New")}</td>
                                <td data-native-key="report-3-737">{ui.text("report-3-738", "53")}</td>
                              </tr>
                            )}
                            {ui.visible("report-3-739") && (
                              <tr
                                data-native-key="report-3-739"
                                onClick={(event) => ui.activate("report-3-739", event)}
                              >
                                <td data-native-key="report-3-740">{ui.text("report-3-741", "Contacted")}</td>
                                <td data-native-key="report-3-742">{ui.text("report-3-743", "47")}</td>
                              </tr>
                            )}
                            {ui.visible("report-3-744") && (
                              <tr
                                data-native-key="report-3-744"
                                onClick={(event) => ui.activate("report-3-744", event)}
                              >
                                <td data-native-key="report-3-745">{ui.text("report-3-746", "Qualified")}</td>
                                <td data-native-key="report-3-747">{ui.text("report-3-748", "39")}</td>
                              </tr>
                            )}
                            {ui.visible("report-3-749") && (
                              <tr
                                data-native-key="report-3-749"
                                onClick={(event) => ui.activate("report-3-749", event)}
                              >
                                <td data-native-key="report-3-750">
                                  {ui.text("report-3-751", "Site survey")}
                                </td>
                                <td data-native-key="report-3-752">{ui.text("report-3-753", "34")}</td>
                              </tr>
                            )}
                            {ui.visible("report-3-754") && (
                              <tr
                                data-native-key="report-3-754"
                                onClick={(event) => ui.activate("report-3-754", event)}
                              >
                                <td data-native-key="report-3-755">
                                  {ui.text("report-3-756", "Proposal & negotiation")}
                                </td>
                                <td data-native-key="report-3-757">{ui.text("report-3-758", "28")}</td>
                              </tr>
                            )}
                            {ui.visible("report-3-759") && (
                              <tr
                                data-native-key="report-3-759"
                                onClick={(event) => ui.activate("report-3-759", event)}
                              >
                                <td data-native-key="report-3-760">{ui.text("report-3-761", "Won")}</td>
                                <td data-native-key="report-3-762">{ui.text("report-3-763", "11")}</td>
                              </tr>
                            )}
                          </>,
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
                {ui.text("report-3-764", "\n  ")}
              </div>
              {ui.text("report-3-765", "\n\n  ")}
              <div
                className={ui.className("report-3-766", "rc-sec v11box")}
                data-rvd={""}
                style={{ display: "none" }}
                data-native-key="report-3-766"
                onClick={(event) => ui.activate("report-3-766", event)}
              >
                <h3
                  className={ui.className("report-3-767", "v11h")}
                  aria-expanded={"true"}
                  tabIndex={"0"}
                  data-native-key="report-3-767"
                  onClick={(event) => ui.fold("report-3-767", event)}
                >
                  {ui.text("report-3-768", "Where the leads come from")}
                  <button
                    type={"button"}
                    className={ui.className("report-3-769", "v11chev")}
                    aria-label={"Fold or open this box"}
                    tabIndex={"-1"}
                    data-native-key="report-3-769"
                    onClick={(event) => ui.activate("report-3-769", event)}
                  ></button>
                </h3>
                <span data-native-key="report-3-770">
                  {ui.text("report-3-771", "Fuel, plant type and source")}
                </span>
              </div>
              {ui.text("report-3-772", "\n  ")}
              <div
                className={ui.className("report-3-773", "rc-grid")}
                data-rvd={""}
                style={{ display: "none" }}
                data-native-key="report-3-773"
                onClick={(event) => ui.activate("report-3-773", event)}
              >
                {ui.text("report-3-774", "\n    ")}
                <div
                  className={ui.className("report-3-775", "rc-card v11box")}
                  data-chart={"fuel"}
                  style={{}}
                  data-native-key="report-3-775"
                  onClick={(event) => ui.activate("report-3-775", event)}
                >
                  {ui.text("report-3-776", "\n  ")}
                  <div
                    className={ui.className("report-3-777", "rc-h v11h")}
                    aria-expanded={"true"}
                    tabIndex={"0"}
                    data-native-key="report-3-777"
                    onClick={(event) => ui.fold("report-3-777", event)}
                  >
                    <div data-native-key="report-3-778">
                      <h4 data-native-key="report-3-779" onClick={(event) => ui.fold("report-3-779", event)}>
                        {ui.text("report-3-780", "Leads by current fuel")}
                        <span className={ui.className("report-3-781", "mk")} data-native-key="report-3-781">
                          {ui.text("report-3-782", "4")}
                        </span>
                      </h4>
                      <div className={ui.className("report-3-783", "sub")} data-native-key="report-3-783">
                        {ui.text("report-3-784", "Tells sales which fuel switch is most common")}
                      </div>
                    </div>
                    {ui.text("report-3-785", "\n    ")}
                    <div className={ui.className("report-3-786", "rc-tools")} data-native-key="report-3-786">
                      <button
                        type={"button"}
                        data-view={"chart"}
                        className={ui.className("report-3-787", "on")}
                        data-native-key="report-3-787"
                        onClick={(event) => ui.activate("report-3-787", event)}
                      >
                        {ui.text("report-3-788", "Chart")}
                      </button>
                      <button
                        type={"button"}
                        data-view={"table"}
                        data-native-key="report-3-789"
                        onClick={(event) => ui.activate("report-3-789", event)}
                      >
                        {ui.text("report-3-790", "Table")}
                      </button>
                      <button
                        type={"button"}
                        data-csv={""}
                        title={"Download this chart's data as CSV"}
                        data-native-key="report-3-791"
                        onClick={(event) => ui.activate("report-3-791", event)}
                      >
                        {ui.text("report-3-792", "CSV")}
                      </button>
                    </div>
                    <button
                      type={"button"}
                      className={ui.className("report-3-793", "v11chev")}
                      aria-label={"Fold or open this box"}
                      tabIndex={"-1"}
                      data-native-key="report-3-793"
                      onClick={(event) => ui.activate("report-3-793", event)}
                    ></button>
                  </div>
                  {ui.text("report-3-794", "\n  ")}
                  <div className={ui.className("report-3-795", "rc-plot")} data-native-key="report-3-795">
                    <svg
                      viewBox={"0 0 560 216"}
                      width={"100%"}
                      role={"img"}
                      style={{ display: "block", overflow: "visible", fontFamily: "var(--font-body)" }}
                      data-native-key="report-3-796"
                      onClick={(event) => ui.activate("report-3-796", event)}
                    >
                      <g
                        className={ui.className("report-3-797", "mk")}
                        tabIndex={"0"}
                        data-tv={"11"}
                        data-tn={"leads created in the range"}
                        data-tt={"Already on LPG"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-3-797"
                        onClick={(event) => ui.activate("report-3-797", event)}
                      >
                        <rect
                          x={"0"}
                          y={"3"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-3-798"
                        ></rect>
                        <text
                          x={"0"}
                          y={"20"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-3-799"
                        >
                          {ui.text("report-3-800", "Already on LPG")}
                        </text>
                        <path
                          d={"M130 6h186.3a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-186.3z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-3-801"
                        ></path>
                        <text
                          x={"328.3"}
                          y={"20"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-3-802"
                        >
                          {ui.text("report-3-803", "11")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-3-804", "mk")}
                        tabIndex={"0"}
                        data-tv={"10"}
                        data-tn={"leads created in the range"}
                        data-tt={"LDO"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-3-804"
                        onClick={(event) => ui.activate("report-3-804", event)}
                      >
                        <rect
                          x={"0"}
                          y={"33"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-3-805"
                        ></rect>
                        <text
                          x={"0"}
                          y={"50"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-3-806"
                        >
                          {ui.text("report-3-807", "LDO")}
                        </text>
                        <path
                          d={"M130 36h169a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-169z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-3-808"
                        ></path>
                        <text
                          x={"311"}
                          y={"50"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-3-809"
                        >
                          {ui.text("report-3-810", "10")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-3-811", "mk")}
                        tabIndex={"0"}
                        data-tv={"10"}
                        data-tn={"leads created in the range"}
                        data-tt={"Furnace oil"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-3-811"
                        onClick={(event) => ui.activate("report-3-811", event)}
                      >
                        <rect
                          x={"0"}
                          y={"63"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-3-812"
                        ></rect>
                        <text
                          x={"0"}
                          y={"80"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-3-813"
                        >
                          {ui.text("report-3-814", "Furnace oil")}
                        </text>
                        <path
                          d={"M130 66h169a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-169z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-3-815"
                        ></path>
                        <text
                          x={"311"}
                          y={"80"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-3-816"
                        >
                          {ui.text("report-3-817", "10")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-3-818", "mk")}
                        tabIndex={"0"}
                        data-tv={"10"}
                        data-tn={"leads created in the range"}
                        data-tt={"LPG cylinders"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-3-818"
                        onClick={(event) => ui.activate("report-3-818", event)}
                      >
                        <rect
                          x={"0"}
                          y={"93"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-3-819"
                        ></rect>
                        <text
                          x={"0"}
                          y={"110"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-3-820"
                        >
                          {ui.text("report-3-821", "LPG cylinders")}
                        </text>
                        <path
                          d={"M130 96h169a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-169z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-3-822"
                        ></path>
                        <text
                          x={"311"}
                          y={"110"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-3-823"
                        >
                          {ui.text("report-3-824", "10")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-3-825", "mk")}
                        tabIndex={"0"}
                        data-tv={"6"}
                        data-tn={"leads created in the range"}
                        data-tt={"HSD / diesel"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-3-825"
                        onClick={(event) => ui.activate("report-3-825", event)}
                      >
                        <rect
                          x={"0"}
                          y={"123"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-3-826"
                        ></rect>
                        <text
                          x={"0"}
                          y={"140"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-3-827"
                        >
                          {ui.text("report-3-828", "HSD / diesel")}
                        </text>
                        <path
                          d={"M130 126h99.8a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-99.8z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-3-829"
                        ></path>
                        <text
                          x={"241.8"}
                          y={"140"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-3-830"
                        >
                          {ui.text("report-3-831", "6")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-3-832", "mk")}
                        tabIndex={"0"}
                        data-tv={"3"}
                        data-tn={"leads created in the range"}
                        data-tt={"Coal"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-3-832"
                        onClick={(event) => ui.activate("report-3-832", event)}
                      >
                        <rect
                          x={"0"}
                          y={"153"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-3-833"
                        ></rect>
                        <text
                          x={"0"}
                          y={"170"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-3-834"
                        >
                          {ui.text("report-3-835", "Coal")}
                        </text>
                        <path
                          d={"M130 156h47.9a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-47.9z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-3-836"
                        ></path>
                        <text
                          x={"189.9"}
                          y={"170"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-3-837"
                        >
                          {ui.text("report-3-838", "3")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-3-839", "mk")}
                        tabIndex={"0"}
                        data-tv={"3"}
                        data-tn={"leads created in the range"}
                        data-tt={"To confirm"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-3-839"
                        onClick={(event) => ui.activate("report-3-839", event)}
                      >
                        <rect
                          x={"0"}
                          y={"183"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-3-840"
                        ></rect>
                        <text
                          x={"0"}
                          y={"200"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-3-841"
                        >
                          {ui.text("report-3-842", "To confirm")}
                        </text>
                        <path
                          d={"M130 186h47.9a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-47.9z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-3-843"
                        ></path>
                        <text
                          x={"189.9"}
                          y={"200"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-3-844"
                        >
                          {ui.text("report-3-845", "3")}
                        </text>
                      </g>
                    </svg>
                  </div>
                  <div
                    className={ui.className("report-3-846", "rc-table")}
                    hidden={true}
                    data-native-key="report-3-846"
                  >
                    <table data-native-key="report-3-847">
                      <thead data-native-key="report-3-848">
                        <tr
                          data-native-key="report-3-849"
                          onClick={(event) => ui.activate("report-3-849", event)}
                        >
                          <th
                            className={ui.className("report-3-850", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Current fuel"}
                            aria-sort={"none"}
                            data-native-key="report-3-850"
                            onClick={(event) => ui.activate("report-3-850", event)}
                          >
                            {ui.text("report-3-851", "Current fuel")}
                          </th>
                          <th
                            className={ui.className("report-3-852", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Leads"}
                            aria-sort={"none"}
                            data-native-key="report-3-852"
                            onClick={(event) => ui.activate("report-3-852", event)}
                          >
                            {ui.text("report-3-853", "Leads")}
                          </th>
                        </tr>
                      </thead>
                      <tbody data-native-key="report-3-854">
                        {ui.rows(
                          "report-3-854",
                          <>
                            {ui.visible("report-3-855") && (
                              <tr
                                data-native-key="report-3-855"
                                onClick={(event) => ui.activate("report-3-855", event)}
                              >
                                <td data-native-key="report-3-856">
                                  {ui.text("report-3-857", "Already on LPG")}
                                </td>
                                <td data-native-key="report-3-858">{ui.text("report-3-859", "11")}</td>
                              </tr>
                            )}
                            {ui.visible("report-3-860") && (
                              <tr
                                data-native-key="report-3-860"
                                onClick={(event) => ui.activate("report-3-860", event)}
                              >
                                <td data-native-key="report-3-861">{ui.text("report-3-862", "LDO")}</td>
                                <td data-native-key="report-3-863">{ui.text("report-3-864", "10")}</td>
                              </tr>
                            )}
                            {ui.visible("report-3-865") && (
                              <tr
                                data-native-key="report-3-865"
                                onClick={(event) => ui.activate("report-3-865", event)}
                              >
                                <td data-native-key="report-3-866">
                                  {ui.text("report-3-867", "Furnace oil")}
                                </td>
                                <td data-native-key="report-3-868">{ui.text("report-3-869", "10")}</td>
                              </tr>
                            )}
                            {ui.visible("report-3-870") && (
                              <tr
                                data-native-key="report-3-870"
                                onClick={(event) => ui.activate("report-3-870", event)}
                              >
                                <td data-native-key="report-3-871">
                                  {ui.text("report-3-872", "LPG cylinders")}
                                </td>
                                <td data-native-key="report-3-873">{ui.text("report-3-874", "10")}</td>
                              </tr>
                            )}
                            {ui.visible("report-3-875") && (
                              <tr
                                data-native-key="report-3-875"
                                onClick={(event) => ui.activate("report-3-875", event)}
                              >
                                <td data-native-key="report-3-876">
                                  {ui.text("report-3-877", "HSD / diesel")}
                                </td>
                                <td data-native-key="report-3-878">{ui.text("report-3-879", "6")}</td>
                              </tr>
                            )}
                            {ui.visible("report-3-880") && (
                              <tr
                                data-native-key="report-3-880"
                                onClick={(event) => ui.activate("report-3-880", event)}
                              >
                                <td data-native-key="report-3-881">{ui.text("report-3-882", "Coal")}</td>
                                <td data-native-key="report-3-883">{ui.text("report-3-884", "3")}</td>
                              </tr>
                            )}
                            {ui.visible("report-3-885") && (
                              <tr
                                data-native-key="report-3-885"
                                onClick={(event) => ui.activate("report-3-885", event)}
                              >
                                <td data-native-key="report-3-886">
                                  {ui.text("report-3-887", "To confirm")}
                                </td>
                                <td data-native-key="report-3-888">{ui.text("report-3-889", "3")}</td>
                              </tr>
                            )}
                          </>,
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
                {ui.text("report-3-890", "\n    ")}
                <div
                  className={ui.className("report-3-891", "rc-card v11box")}
                  data-chart={"plant"}
                  style={{}}
                  data-native-key="report-3-891"
                  onClick={(event) => ui.activate("report-3-891", event)}
                >
                  {ui.text("report-3-892", "\n  ")}
                  <div
                    className={ui.className("report-3-893", "rc-h v11h")}
                    aria-expanded={"true"}
                    tabIndex={"0"}
                    data-native-key="report-3-893"
                    onClick={(event) => ui.fold("report-3-893", event)}
                  >
                    <div data-native-key="report-3-894">
                      <h4 data-native-key="report-3-895" onClick={(event) => ui.fold("report-3-895", event)}>
                        {ui.text("report-3-896", "Leads by plant type")}
                        <span className={ui.className("report-3-897", "mk")} data-native-key="report-3-897">
                          {ui.text("report-3-898", "4")}
                        </span>
                      </h4>
                      <div className={ui.className("report-3-899", "sub")} data-native-key="report-3-899">
                        {ui.text("report-3-900", "From the plant-type master")}
                      </div>
                    </div>
                    {ui.text("report-3-901", "\n    ")}
                    <div className={ui.className("report-3-902", "rc-tools")} data-native-key="report-3-902">
                      <button
                        type={"button"}
                        data-view={"chart"}
                        className={ui.className("report-3-903", "on")}
                        data-native-key="report-3-903"
                        onClick={(event) => ui.activate("report-3-903", event)}
                      >
                        {ui.text("report-3-904", "Chart")}
                      </button>
                      <button
                        type={"button"}
                        data-view={"table"}
                        data-native-key="report-3-905"
                        onClick={(event) => ui.activate("report-3-905", event)}
                      >
                        {ui.text("report-3-906", "Table")}
                      </button>
                      <button
                        type={"button"}
                        data-csv={""}
                        title={"Download this chart's data as CSV"}
                        data-native-key="report-3-907"
                        onClick={(event) => ui.activate("report-3-907", event)}
                      >
                        {ui.text("report-3-908", "CSV")}
                      </button>
                    </div>
                    <button
                      type={"button"}
                      className={ui.className("report-3-909", "v11chev")}
                      aria-label={"Fold or open this box"}
                      tabIndex={"-1"}
                      data-native-key="report-3-909"
                      onClick={(event) => ui.activate("report-3-909", event)}
                    ></button>
                  </div>
                  {ui.text("report-3-910", "\n  ")}
                  <div className={ui.className("report-3-911", "rc-plot")} data-native-key="report-3-911">
                    <svg
                      viewBox={"0 0 560 276"}
                      width={"100%"}
                      role={"img"}
                      style={{ display: "block", overflow: "visible", fontFamily: "var(--font-body)" }}
                      data-native-key="report-3-912"
                      onClick={(event) => ui.activate("report-3-912", event)}
                    >
                      <g
                        className={ui.className("report-3-913", "mk")}
                        tabIndex={"0"}
                        data-tv={"18"}
                        data-tn={"leads created in the range"}
                        data-tt={"Hotels, hospitals & laundries"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-3-913"
                        onClick={(event) => ui.activate("report-3-913", event)}
                      >
                        <rect
                          x={"0"}
                          y={"3"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-3-914"
                        ></rect>
                        <text
                          x={"0"}
                          y={"20"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-3-915"
                        >
                          {ui.text("report-3-916", "Hotels, hospitals & laundr…")}
                        </text>
                        <path
                          d={"M168 6h273.2a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-273.2z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-3-917"
                        ></path>
                        <text
                          x={"453.2"}
                          y={"20"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-3-918"
                        >
                          {ui.text("report-3-919", "18")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-3-920", "mk")}
                        tabIndex={"0"}
                        data-tv={"5"}
                        data-tn={"leads created in the range"}
                        data-tt={"Asphalt / hot mix plants"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-3-920"
                        onClick={(event) => ui.activate("report-3-920", event)}
                      >
                        <rect
                          x={"0"}
                          y={"33"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-3-921"
                        ></rect>
                        <text
                          x={"0"}
                          y={"50"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-3-922"
                        >
                          {ui.text("report-3-923", "Asphalt / hot mix plants")}
                        </text>
                        <path
                          d={"M168 36h73a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-73z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-3-924"
                        ></path>
                        <text
                          x={"253"}
                          y={"50"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-3-925"
                        >
                          {ui.text("report-3-926", "5")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-3-927", "mk")}
                        tabIndex={"0"}
                        data-tv={"4"}
                        data-tn={"leads created in the range"}
                        data-tt={"Agro processing (rice, spices, tea, seeds)"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-3-927"
                        onClick={(event) => ui.activate("report-3-927", event)}
                      >
                        <rect
                          x={"0"}
                          y={"63"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-3-928"
                        ></rect>
                        <text
                          x={"0"}
                          y={"80"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-3-929"
                        >
                          {ui.text("report-3-930", "Agro processing (rice, spi…")}
                        </text>
                        <path
                          d={"M168 66h57.6a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-57.6z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-3-931"
                        ></path>
                        <text
                          x={"237.6"}
                          y={"80"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-3-932"
                        >
                          {ui.text("report-3-933", "4")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-3-934", "mk")}
                        tabIndex={"0"}
                        data-tv={"3"}
                        data-tn={"leads created in the range"}
                        data-tt={"Chemicals, dyes & paints"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-3-934"
                        onClick={(event) => ui.activate("report-3-934", event)}
                      >
                        <rect
                          x={"0"}
                          y={"93"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-3-935"
                        ></rect>
                        <text
                          x={"0"}
                          y={"110"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-3-936"
                        >
                          {ui.text("report-3-937", "Chemicals, dyes & paints")}
                        </text>
                        <path
                          d={
                            "M168 96h42.199999999999996a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-42.199999999999996z"
                          }
                          fill={"#1B5E3F"}
                          data-native-key="report-3-938"
                        ></path>
                        <text
                          x={"222.2"}
                          y={"110"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-3-939"
                        >
                          {ui.text("report-3-940", "3")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-3-941", "mk")}
                        tabIndex={"0"}
                        data-tv={"3"}
                        data-tn={"leads created in the range"}
                        data-tt={"Pharma & bulk drugs"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-3-941"
                        onClick={(event) => ui.activate("report-3-941", event)}
                      >
                        <rect
                          x={"0"}
                          y={"123"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-3-942"
                        ></rect>
                        <text
                          x={"0"}
                          y={"140"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-3-943"
                        >
                          {ui.text("report-3-944", "Pharma & bulk drugs")}
                        </text>
                        <path
                          d={
                            "M168 126h42.199999999999996a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-42.199999999999996z"
                          }
                          fill={"#1B5E3F"}
                          data-native-key="report-3-945"
                        ></path>
                        <text
                          x={"222.2"}
                          y={"140"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-3-946"
                        >
                          {ui.text("report-3-947", "3")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-3-948", "mk")}
                        tabIndex={"0"}
                        data-tv={"3"}
                        data-tn={"leads created in the range"}
                        data-tt={"Food processing"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-3-948"
                        onClick={(event) => ui.activate("report-3-948", event)}
                      >
                        <rect
                          x={"0"}
                          y={"153"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-3-949"
                        ></rect>
                        <text
                          x={"0"}
                          y={"170"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-3-950"
                        >
                          {ui.text("report-3-951", "Food processing")}
                        </text>
                        <path
                          d={
                            "M168 156h42.199999999999996a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-42.199999999999996z"
                          }
                          fill={"#1B5E3F"}
                          data-native-key="report-3-952"
                        ></path>
                        <text
                          x={"222.2"}
                          y={"170"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-3-953"
                        >
                          {ui.text("report-3-954", "3")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-3-955", "mk")}
                        tabIndex={"0"}
                        data-tv={"2"}
                        data-tn={"leads created in the range"}
                        data-tt={"Aluminium & non-ferrous"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-3-955"
                        onClick={(event) => ui.activate("report-3-955", event)}
                      >
                        <rect
                          x={"0"}
                          y={"183"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-3-956"
                        ></rect>
                        <text
                          x={"0"}
                          y={"200"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-3-957"
                        >
                          {ui.text("report-3-958", "Aluminium & non-ferrous")}
                        </text>
                        <path
                          d={"M168 186h26.8a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-26.8z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-3-959"
                        ></path>
                        <text
                          x={"206.8"}
                          y={"200"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-3-960"
                        >
                          {ui.text("report-3-961", "2")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-3-962", "mk")}
                        tabIndex={"0"}
                        data-tv={"2"}
                        data-tn={"leads created in the range"}
                        data-tt={"Forging & heat treatment"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-3-962"
                        onClick={(event) => ui.activate("report-3-962", event)}
                      >
                        <rect
                          x={"0"}
                          y={"213"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-3-963"
                        ></rect>
                        <text
                          x={"0"}
                          y={"230"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-3-964"
                        >
                          {ui.text("report-3-965", "Forging & heat treatment")}
                        </text>
                        <path
                          d={"M168 216h26.8a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-26.8z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-3-966"
                        ></path>
                        <text
                          x={"206.8"}
                          y={"230"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-3-967"
                        >
                          {ui.text("report-3-968", "2")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-3-969", "mk")}
                        tabIndex={"0"}
                        data-tv={"13"}
                        data-tn={"leads created in the range"}
                        data-tt={"Other plant types"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-3-969"
                        onClick={(event) => ui.activate("report-3-969", event)}
                      >
                        <rect
                          x={"0"}
                          y={"243"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-3-970"
                        ></rect>
                        <text
                          x={"0"}
                          y={"260"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-3-971"
                        >
                          {ui.text("report-3-972", "Other plant types")}
                        </text>
                        <path
                          d={
                            "M168 246h196.20000000000002a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-196.20000000000002z"
                          }
                          fill={"#1B5E3F"}
                          data-native-key="report-3-973"
                        ></path>
                        <text
                          x={"376.20000000000005"}
                          y={"260"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-3-974"
                        >
                          {ui.text("report-3-975", "13")}
                        </text>
                      </g>
                    </svg>
                  </div>
                  <div
                    className={ui.className("report-3-976", "rc-table")}
                    hidden={true}
                    data-native-key="report-3-976"
                  >
                    <table data-native-key="report-3-977">
                      <thead data-native-key="report-3-978">
                        <tr
                          data-native-key="report-3-979"
                          onClick={(event) => ui.activate("report-3-979", event)}
                        >
                          <th
                            className={ui.className("report-3-980", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Plant type"}
                            aria-sort={"none"}
                            data-native-key="report-3-980"
                            onClick={(event) => ui.activate("report-3-980", event)}
                          >
                            {ui.text("report-3-981", "Plant type")}
                          </th>
                          <th
                            className={ui.className("report-3-982", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Leads"}
                            aria-sort={"none"}
                            data-native-key="report-3-982"
                            onClick={(event) => ui.activate("report-3-982", event)}
                          >
                            {ui.text("report-3-983", "Leads")}
                          </th>
                        </tr>
                      </thead>
                      <tbody data-native-key="report-3-984">
                        {ui.rows(
                          "report-3-984",
                          <>
                            {ui.visible("report-3-985") && (
                              <tr
                                data-native-key="report-3-985"
                                onClick={(event) => ui.activate("report-3-985", event)}
                              >
                                <td data-native-key="report-3-986">
                                  {ui.text("report-3-987", "Hotels, hospitals & laundries")}
                                </td>
                                <td data-native-key="report-3-988">{ui.text("report-3-989", "18")}</td>
                              </tr>
                            )}
                            {ui.visible("report-3-990") && (
                              <tr
                                data-native-key="report-3-990"
                                onClick={(event) => ui.activate("report-3-990", event)}
                              >
                                <td data-native-key="report-3-991">
                                  {ui.text("report-3-992", "Asphalt / hot mix plants")}
                                </td>
                                <td data-native-key="report-3-993">{ui.text("report-3-994", "5")}</td>
                              </tr>
                            )}
                            {ui.visible("report-3-995") && (
                              <tr
                                data-native-key="report-3-995"
                                onClick={(event) => ui.activate("report-3-995", event)}
                              >
                                <td data-native-key="report-3-996">
                                  {ui.text("report-3-997", "Agro processing (rice, spices, tea, seeds)")}
                                </td>
                                <td data-native-key="report-3-998">{ui.text("report-3-999", "4")}</td>
                              </tr>
                            )}
                            {ui.visible("report-3-1000") && (
                              <tr
                                data-native-key="report-3-1000"
                                onClick={(event) => ui.activate("report-3-1000", event)}
                              >
                                <td data-native-key="report-3-1001">
                                  {ui.text("report-3-1002", "Chemicals, dyes & paints")}
                                </td>
                                <td data-native-key="report-3-1003">{ui.text("report-3-1004", "3")}</td>
                              </tr>
                            )}
                            {ui.visible("report-3-1005") && (
                              <tr
                                data-native-key="report-3-1005"
                                onClick={(event) => ui.activate("report-3-1005", event)}
                              >
                                <td data-native-key="report-3-1006">
                                  {ui.text("report-3-1007", "Pharma & bulk drugs")}
                                </td>
                                <td data-native-key="report-3-1008">{ui.text("report-3-1009", "3")}</td>
                              </tr>
                            )}
                            {ui.visible("report-3-1010") && (
                              <tr
                                data-native-key="report-3-1010"
                                onClick={(event) => ui.activate("report-3-1010", event)}
                              >
                                <td data-native-key="report-3-1011">
                                  {ui.text("report-3-1012", "Food processing")}
                                </td>
                                <td data-native-key="report-3-1013">{ui.text("report-3-1014", "3")}</td>
                              </tr>
                            )}
                            {ui.visible("report-3-1015") && (
                              <tr
                                data-native-key="report-3-1015"
                                onClick={(event) => ui.activate("report-3-1015", event)}
                              >
                                <td data-native-key="report-3-1016">
                                  {ui.text("report-3-1017", "Aluminium & non-ferrous")}
                                </td>
                                <td data-native-key="report-3-1018">{ui.text("report-3-1019", "2")}</td>
                              </tr>
                            )}
                            {ui.visible("report-3-1020") && (
                              <tr
                                data-native-key="report-3-1020"
                                onClick={(event) => ui.activate("report-3-1020", event)}
                              >
                                <td data-native-key="report-3-1021">
                                  {ui.text("report-3-1022", "Forging & heat treatment")}
                                </td>
                                <td data-native-key="report-3-1023">{ui.text("report-3-1024", "2")}</td>
                              </tr>
                            )}
                            {ui.visible("report-3-1025") && (
                              <tr
                                data-native-key="report-3-1025"
                                onClick={(event) => ui.activate("report-3-1025", event)}
                              >
                                <td data-native-key="report-3-1026">
                                  {ui.text("report-3-1027", "Other plant types")}
                                </td>
                                <td data-native-key="report-3-1028">{ui.text("report-3-1029", "13")}</td>
                              </tr>
                            )}
                          </>,
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
                {ui.text("report-3-1030", "\n  ")}
              </div>
              {ui.text("report-3-1031", "\n  ")}
              <div
                className={ui.className("report-3-1032", "rc-grid one")}
                data-rvd={""}
                style={{ display: "none" }}
                data-native-key="report-3-1032"
                onClick={(event) => ui.activate("report-3-1032", event)}
              >
                {ui.text("report-3-1033", "\n    ")}
                <div
                  className={ui.className("report-3-1034", "rc-card v11box")}
                  data-chart={"source"}
                  style={{}}
                  data-native-key="report-3-1034"
                  onClick={(event) => ui.activate("report-3-1034", event)}
                >
                  {ui.text("report-3-1035", "\n  ")}
                  <div
                    className={ui.className("report-3-1036", "rc-h v11h")}
                    aria-expanded={"true"}
                    tabIndex={"0"}
                    data-native-key="report-3-1036"
                    onClick={(event) => ui.fold("report-3-1036", event)}
                  >
                    <div data-native-key="report-3-1037">
                      <h4
                        data-native-key="report-3-1038"
                        onClick={(event) => ui.fold("report-3-1038", event)}
                      >
                        {ui.text("report-3-1039", "Leads by source")}
                        <span className={ui.className("report-3-1040", "mk")} data-native-key="report-3-1040">
                          {ui.text("report-3-1041", "4")}
                        </span>
                      </h4>
                      <div className={ui.className("report-3-1042", "sub")} data-native-key="report-3-1042">
                        {ui.text("report-3-1043", "Share of all leads created in the range")}
                      </div>
                    </div>
                    {ui.text("report-3-1044", "\n    ")}
                    <div
                      className={ui.className("report-3-1045", "rc-tools")}
                      data-native-key="report-3-1045"
                    >
                      <button
                        type={"button"}
                        data-view={"chart"}
                        className={ui.className("report-3-1046", "on")}
                        data-native-key="report-3-1046"
                        onClick={(event) => ui.activate("report-3-1046", event)}
                      >
                        {ui.text("report-3-1047", "Chart")}
                      </button>
                      <button
                        type={"button"}
                        data-view={"table"}
                        data-native-key="report-3-1048"
                        onClick={(event) => ui.activate("report-3-1048", event)}
                      >
                        {ui.text("report-3-1049", "Table")}
                      </button>
                      <button
                        type={"button"}
                        data-csv={""}
                        title={"Download this chart's data as CSV"}
                        data-native-key="report-3-1050"
                        onClick={(event) => ui.activate("report-3-1050", event)}
                      >
                        {ui.text("report-3-1051", "CSV")}
                      </button>
                    </div>
                    <button
                      type={"button"}
                      className={ui.className("report-3-1052", "v11chev")}
                      aria-label={"Fold or open this box"}
                      tabIndex={"-1"}
                      data-native-key="report-3-1052"
                      onClick={(event) => ui.activate("report-3-1052", event)}
                    ></button>
                  </div>
                  {ui.text("report-3-1053", "\n  ")}
                  <div className={ui.className("report-3-1054", "rc-plot")} data-native-key="report-3-1054">
                    <div
                      className={ui.className("report-3-1055", "rc-legend")}
                      data-native-key="report-3-1055"
                    >
                      <span data-native-key="report-3-1056">
                        <i style={{ background: "#2a78d6" }} data-native-key="report-3-1057"></i>
                        {ui.text("report-3-1058", "Tender / award list · 12")}
                      </span>
                      <span data-native-key="report-3-1059">
                        <i style={{ background: "#eb6834" }} data-native-key="report-3-1060"></i>
                        {ui.text("report-3-1061", "Referral · 19")}
                      </span>
                      <span data-native-key="report-3-1062">
                        <i style={{ background: "#1baf7a" }} data-native-key="report-3-1063"></i>
                        {ui.text("report-3-1064", "Cold outreach · 13")}
                      </span>
                      <span data-native-key="report-3-1065">
                        <i style={{ background: "#eda100" }} data-native-key="report-3-1066"></i>
                        {ui.text("report-3-1067", "Website / inbound · 6")}
                      </span>
                      <span data-native-key="report-3-1068">
                        <i style={{ background: "#8a847c" }} data-native-key="report-3-1069"></i>
                        {ui.text("report-3-1070", "Other · 3")}
                      </span>
                    </div>
                    <svg
                      viewBox={"0 0 1000 62"}
                      width={"100%"}
                      role={"img"}
                      style={{ display: "block", overflow: "visible", fontFamily: "var(--font-body)" }}
                      data-native-key="report-3-1071"
                      onClick={(event) => ui.activate("report-3-1071", event)}
                    >
                      <g
                        className={ui.className("report-3-1072", "mk")}
                        tabIndex={"0"}
                        data-tv={"12 leads · 23 %"}
                        data-tn={"of leads created"}
                        data-tt={"Tender / award list"}
                        data-tc={"#2a78d6"}
                        data-native-key="report-3-1072"
                        onClick={(event) => ui.activate("report-3-1072", event)}
                      >
                        <rect
                          x={"0"}
                          y={"10"}
                          width={"224.41509433962264"}
                          height={"30"}
                          rx={"3"}
                          fill={"#2a78d6"}
                          data-native-key="report-3-1073"
                        ></rect>
                        <text
                          x={"112.20754716981132"}
                          y={"30"}
                          fontSize={"11"}
                          fill={"#fff"}
                          textAnchor={"middle"}
                          fontWeight={"700"}
                          data-native-key="report-3-1074"
                        >
                          {ui.text("report-3-1075", "23 %")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-3-1076", "mk")}
                        tabIndex={"0"}
                        data-tv={"19 leads · 36 %"}
                        data-tn={"of leads created"}
                        data-tt={"Referral"}
                        data-tc={"#eb6834"}
                        data-native-key="report-3-1076"
                        onClick={(event) => ui.activate("report-3-1076", event)}
                      >
                        <rect
                          x={"226.41509433962264"}
                          y={"10"}
                          width={"356.49056603773585"}
                          height={"30"}
                          rx={"3"}
                          fill={"#eb6834"}
                          data-native-key="report-3-1077"
                        ></rect>
                        <text
                          x={"404.66037735849056"}
                          y={"30"}
                          fontSize={"11"}
                          fill={"#fff"}
                          textAnchor={"middle"}
                          fontWeight={"700"}
                          data-native-key="report-3-1078"
                        >
                          {ui.text("report-3-1079", "36 %")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-3-1080", "mk")}
                        tabIndex={"0"}
                        data-tv={"13 leads · 25 %"}
                        data-tn={"of leads created"}
                        data-tt={"Cold outreach"}
                        data-tc={"#1baf7a"}
                        data-native-key="report-3-1080"
                        onClick={(event) => ui.activate("report-3-1080", event)}
                      >
                        <rect
                          x={"584.9056603773585"}
                          y={"10"}
                          width={"243.28301886792454"}
                          height={"30"}
                          rx={"3"}
                          fill={"#1baf7a"}
                          data-native-key="report-3-1081"
                        ></rect>
                        <text
                          x={"706.5471698113207"}
                          y={"30"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"700"}
                          data-native-key="report-3-1082"
                        >
                          {ui.text("report-3-1083", "25 %")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-3-1084", "mk")}
                        tabIndex={"0"}
                        data-tv={"6 leads · 11 %"}
                        data-tn={"of leads created"}
                        data-tt={"Website / inbound"}
                        data-tc={"#eda100"}
                        data-native-key="report-3-1084"
                        onClick={(event) => ui.activate("report-3-1084", event)}
                      >
                        <rect
                          x={"830.188679245283"}
                          y={"10"}
                          width={"111.20754716981132"}
                          height={"30"}
                          rx={"3"}
                          fill={"#eda100"}
                          data-native-key="report-3-1085"
                        ></rect>
                        <text
                          x={"885.7924528301886"}
                          y={"30"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"700"}
                          data-native-key="report-3-1086"
                        >
                          {ui.text("report-3-1087", "11 %")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-3-1088", "mk")}
                        tabIndex={"0"}
                        data-tv={"3 leads · 6 %"}
                        data-tn={"of leads created"}
                        data-tt={"Other"}
                        data-tc={"#8a847c"}
                        data-native-key="report-3-1088"
                        onClick={(event) => ui.activate("report-3-1088", event)}
                      >
                        <rect
                          x={"943.3962264150942"}
                          y={"10"}
                          width={"56.60377358490566"}
                          height={"30"}
                          rx={"3"}
                          fill={"#8a847c"}
                          data-native-key="report-3-1089"
                        ></rect>
                        <text
                          x={"971.6981132075471"}
                          y={"30"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"700"}
                          data-native-key="report-3-1090"
                        >
                          {ui.text("report-3-1091", "6 %")}
                        </text>
                      </g>
                      <text
                        x={"0"}
                        y={"56"}
                        fontSize={"10"}
                        fill={"#8A847C"}
                        textAnchor={"start"}
                        data-native-key="report-3-1092"
                      >
                        {ui.text("report-3-1093", "0 %")}
                      </text>
                      <text
                        x={"1000"}
                        y={"56"}
                        fontSize={"10"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="report-3-1094"
                      >
                        {ui.text("report-3-1095", "100 %")}
                      </text>
                    </svg>
                  </div>
                  <div
                    className={ui.className("report-3-1096", "rc-table")}
                    hidden={true}
                    data-native-key="report-3-1096"
                  >
                    <table data-native-key="report-3-1097">
                      <thead data-native-key="report-3-1098">
                        <tr
                          data-native-key="report-3-1099"
                          onClick={(event) => ui.activate("report-3-1099", event)}
                        >
                          <th
                            className={ui.className("report-3-1100", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Lead source"}
                            aria-sort={"none"}
                            data-native-key="report-3-1100"
                            onClick={(event) => ui.activate("report-3-1100", event)}
                          >
                            {ui.text("report-3-1101", "Lead source")}
                          </th>
                          <th
                            className={ui.className("report-3-1102", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Leads"}
                            aria-sort={"none"}
                            data-native-key="report-3-1102"
                            onClick={(event) => ui.activate("report-3-1102", event)}
                          >
                            {ui.text("report-3-1103", "Leads")}
                          </th>
                          <th
                            className={ui.className("report-3-1104", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Share"}
                            aria-sort={"none"}
                            data-native-key="report-3-1104"
                            onClick={(event) => ui.activate("report-3-1104", event)}
                          >
                            {ui.text("report-3-1105", "Share")}
                          </th>
                        </tr>
                      </thead>
                      <tbody data-native-key="report-3-1106">
                        {ui.rows(
                          "report-3-1106",
                          <>
                            {ui.visible("report-3-1107") && (
                              <tr
                                data-native-key="report-3-1107"
                                onClick={(event) => ui.activate("report-3-1107", event)}
                              >
                                <td data-native-key="report-3-1108">
                                  {ui.text("report-3-1109", "Tender / award list")}
                                </td>
                                <td data-native-key="report-3-1110">{ui.text("report-3-1111", "12")}</td>
                                <td data-native-key="report-3-1112">{ui.text("report-3-1113", "23 %")}</td>
                              </tr>
                            )}
                            {ui.visible("report-3-1114") && (
                              <tr
                                data-native-key="report-3-1114"
                                onClick={(event) => ui.activate("report-3-1114", event)}
                              >
                                <td data-native-key="report-3-1115">
                                  {ui.text("report-3-1116", "Referral")}
                                </td>
                                <td data-native-key="report-3-1117">{ui.text("report-3-1118", "19")}</td>
                                <td data-native-key="report-3-1119">{ui.text("report-3-1120", "36 %")}</td>
                              </tr>
                            )}
                            {ui.visible("report-3-1121") && (
                              <tr
                                data-native-key="report-3-1121"
                                onClick={(event) => ui.activate("report-3-1121", event)}
                              >
                                <td data-native-key="report-3-1122">
                                  {ui.text("report-3-1123", "Cold outreach")}
                                </td>
                                <td data-native-key="report-3-1124">{ui.text("report-3-1125", "13")}</td>
                                <td data-native-key="report-3-1126">{ui.text("report-3-1127", "25 %")}</td>
                              </tr>
                            )}
                            {ui.visible("report-3-1128") && (
                              <tr
                                data-native-key="report-3-1128"
                                onClick={(event) => ui.activate("report-3-1128", event)}
                              >
                                <td data-native-key="report-3-1129">
                                  {ui.text("report-3-1130", "Website / inbound")}
                                </td>
                                <td data-native-key="report-3-1131">{ui.text("report-3-1132", "6")}</td>
                                <td data-native-key="report-3-1133">{ui.text("report-3-1134", "11 %")}</td>
                              </tr>
                            )}
                            {ui.visible("report-3-1135") && (
                              <tr
                                data-native-key="report-3-1135"
                                onClick={(event) => ui.activate("report-3-1135", event)}
                              >
                                <td data-native-key="report-3-1136">{ui.text("report-3-1137", "Other")}</td>
                                <td data-native-key="report-3-1138">{ui.text("report-3-1139", "3")}</td>
                                <td data-native-key="report-3-1140">{ui.text("report-3-1141", "6 %")}</td>
                              </tr>
                            )}
                          </>,
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
                {ui.text("report-3-1142", "\n  ")}
              </div>
              {ui.text("report-3-1143", "\n\n  ")}
              <div
                className={ui.className("report-3-1144", "rc-sec v11box")}
                data-rvd={""}
                style={{ display: "none" }}
                data-native-key="report-3-1144"
                onClick={(event) => ui.activate("report-3-1144", event)}
              >
                <h3
                  className={ui.className("report-3-1145", "v11h")}
                  aria-expanded={"true"}
                  tabIndex={"0"}
                  data-native-key="report-3-1145"
                  onClick={(event) => ui.fold("report-3-1145", event)}
                >
                  {ui.text("report-3-1146", "Savings & impact")}
                  <button
                    type={"button"}
                    className={ui.className("report-3-1147", "v11chev")}
                    aria-label={"Fold or open this box"}
                    tabIndex={"-1"}
                    data-native-key="report-3-1147"
                    onClick={(event) => ui.activate("report-3-1147", event)}
                  ></button>
                </h3>
                <span data-native-key="report-3-1148">
                  {ui.text("report-3-1149", "What the pipeline is worth to the customer")}
                </span>
              </div>
              {ui.text("report-3-1150", "\n  ")}
              <div
                className={ui.className("report-3-1151", "rc-grid")}
                data-rvd={""}
                style={{ display: "none" }}
                data-native-key="report-3-1151"
                onClick={(event) => ui.activate("report-3-1151", event)}
              >
                {ui.text("report-3-1152", "\n    ")}
                <div
                  className={ui.className("report-3-1153", "rc-card v11box")}
                  data-chart={"saveStage"}
                  style={{}}
                  data-native-key="report-3-1153"
                  onClick={(event) => ui.activate("report-3-1153", event)}
                >
                  {ui.text("report-3-1154", "\n  ")}
                  <div
                    className={ui.className("report-3-1155", "rc-h v11h")}
                    aria-expanded={"true"}
                    tabIndex={"0"}
                    data-native-key="report-3-1155"
                    onClick={(event) => ui.fold("report-3-1155", event)}
                  >
                    <div data-native-key="report-3-1156">
                      <h4
                        data-native-key="report-3-1157"
                        onClick={(event) => ui.fold("report-3-1157", event)}
                      >
                        {ui.text("report-3-1158", "Customer saving by stage")}
                        <span className={ui.className("report-3-1159", "mk")} data-native-key="report-3-1159">
                          {ui.text("report-3-1160", "5")}
                        </span>
                      </h4>
                      <div className={ui.className("report-3-1161", "sub")} data-native-key="report-3-1161">
                        {ui.text(
                          "report-3-1162",
                          "Estimated saving on today's fuel bill, ₹ Cr per year — from the same estimate engine as the lead page",
                        )}
                      </div>
                    </div>
                    {ui.text("report-3-1163", "\n    ")}
                    <div
                      className={ui.className("report-3-1164", "rc-tools")}
                      data-native-key="report-3-1164"
                    >
                      <button
                        type={"button"}
                        data-view={"chart"}
                        className={ui.className("report-3-1165", "on")}
                        data-native-key="report-3-1165"
                        onClick={(event) => ui.activate("report-3-1165", event)}
                      >
                        {ui.text("report-3-1166", "Chart")}
                      </button>
                      <button
                        type={"button"}
                        data-view={"table"}
                        data-native-key="report-3-1167"
                        onClick={(event) => ui.activate("report-3-1167", event)}
                      >
                        {ui.text("report-3-1168", "Table")}
                      </button>
                      <button
                        type={"button"}
                        data-csv={""}
                        title={"Download this chart's data as CSV"}
                        data-native-key="report-3-1169"
                        onClick={(event) => ui.activate("report-3-1169", event)}
                      >
                        {ui.text("report-3-1170", "CSV")}
                      </button>
                    </div>
                    <button
                      type={"button"}
                      className={ui.className("report-3-1171", "v11chev")}
                      aria-label={"Fold or open this box"}
                      tabIndex={"-1"}
                      data-native-key="report-3-1171"
                      onClick={(event) => ui.activate("report-3-1171", event)}
                    ></button>
                  </div>
                  {ui.text("report-3-1172", "\n  ")}
                  <div className={ui.className("report-3-1173", "rc-plot")} data-native-key="report-3-1173">
                    <svg
                      viewBox={"0 0 560 224"}
                      width={"100%"}
                      role={"img"}
                      style={{ display: "block", overflow: "visible", fontFamily: "var(--font-body)" }}
                      data-native-key="report-3-1174"
                      onClick={(event) => ui.activate("report-3-1174", event)}
                    >
                      <line
                        x1={"40"}
                        x2={"550"}
                        y1={"198"}
                        y2={"198"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-3-1175"
                      ></line>
                      <text
                        x={"32"}
                        y={"202"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="report-3-1176"
                      >
                        {ui.text("report-3-1177", "0")}
                      </text>
                      <line
                        x1={"40"}
                        x2={"550"}
                        y1={"154"}
                        y2={"154"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-3-1178"
                      ></line>
                      <text
                        x={"32"}
                        y={"158"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="report-3-1179"
                      >
                        {ui.text("report-3-1180", "12.5")}
                      </text>
                      <line
                        x1={"40"}
                        x2={"550"}
                        y1={"110"}
                        y2={"110"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-3-1181"
                      ></line>
                      <text
                        x={"32"}
                        y={"114"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="report-3-1182"
                      >
                        {ui.text("report-3-1183", "25")}
                      </text>
                      <line
                        x1={"40"}
                        x2={"550"}
                        y1={"66"}
                        y2={"66"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-3-1184"
                      ></line>
                      <text
                        x={"32"}
                        y={"70"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="report-3-1185"
                      >
                        {ui.text("report-3-1186", "37.5")}
                      </text>
                      <line
                        x1={"40"}
                        x2={"550"}
                        y1={"22"}
                        y2={"22"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-3-1187"
                      ></line>
                      <text
                        x={"32"}
                        y={"26"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="report-3-1188"
                      >
                        {ui.text("report-3-1189", "50")}
                      </text>
                      <g
                        className={ui.className("report-3-1190", "mk")}
                        tabIndex={"0"}
                        data-tv={"2.79 Cr / yr"}
                        data-tn={"customer saving / year, leads created in the range"}
                        data-tt={"New"}
                        data-tc={"#86b59c"}
                        data-native-key="report-3-1190"
                        onClick={(event) => ui.activate("report-3-1190", event)}
                      >
                        <rect
                          x={"40"}
                          y={"22"}
                          width={"85"}
                          height={"202"}
                          fill={"transparent"}
                          data-native-key="report-3-1191"
                        ></rect>
                        <path
                          d={"M70.5 198v-5.8208a4 4 0 0 1 4 -4h16a4 4 0 0 1 4 4v5.8208z"}
                          fill={"#86b59c"}
                          data-native-key="report-3-1192"
                        ></path>
                      </g>
                      <text
                        x={"82.5"}
                        y={"216"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-3-1193"
                      >
                        {ui.text("report-3-1194", "New")}
                      </text>
                      <g
                        className={ui.className("report-3-1195", "mk")}
                        tabIndex={"0"}
                        data-tv={"3.97 Cr / yr"}
                        data-tn={"customer saving / year, leads created in the range"}
                        data-tt={"Contacted"}
                        data-tc={"#68a083"}
                        data-native-key="report-3-1195"
                        onClick={(event) => ui.activate("report-3-1195", event)}
                      >
                        <rect
                          x={"125"}
                          y={"22"}
                          width={"85"}
                          height={"202"}
                          fill={"transparent"}
                          data-native-key="report-3-1196"
                        ></rect>
                        <path
                          d={"M155.5 198v-9.9744a4 4 0 0 1 4 -4h16a4 4 0 0 1 4 4v9.9744z"}
                          fill={"#68a083"}
                          data-native-key="report-3-1197"
                        ></path>
                      </g>
                      <text
                        x={"167.5"}
                        y={"216"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-3-1198"
                      >
                        {ui.text("report-3-1199", "Contacted")}
                      </text>
                      <g
                        className={ui.className("report-3-1200", "mk")}
                        tabIndex={"0"}
                        data-tv={"1.27 Cr / yr"}
                        data-tn={"customer saving / year, leads created in the range"}
                        data-tt={"Qualified"}
                        data-tc={"#4a8a69"}
                        data-native-key="report-3-1200"
                        onClick={(event) => ui.activate("report-3-1200", event)}
                      >
                        <rect
                          x={"210"}
                          y={"22"}
                          width={"85"}
                          height={"202"}
                          fill={"transparent"}
                          data-native-key="report-3-1201"
                        ></rect>
                        <path
                          d={
                            "M240.5 198v-2.2352a2.2352 2.2352 0 0 1 2.2352 -2.2352h19.529600000000002a2.2352 2.2352 0 0 1 2.2352 2.2352v2.2352z"
                          }
                          fill={"#4a8a69"}
                          data-native-key="report-3-1202"
                        ></path>
                      </g>
                      <text
                        x={"252.5"}
                        y={"216"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-3-1203"
                      >
                        {ui.text("report-3-1204", "Qualified")}
                      </text>
                      <g
                        className={ui.className("report-3-1205", "mk")}
                        tabIndex={"0"}
                        data-tv={"10.29 Cr / yr"}
                        data-tn={"customer saving / year, leads created in the range"}
                        data-tt={"Site survey"}
                        data-tc={"#2f7051"}
                        data-native-key="report-3-1205"
                        onClick={(event) => ui.activate("report-3-1205", event)}
                      >
                        <rect
                          x={"295"}
                          y={"22"}
                          width={"85"}
                          height={"202"}
                          fill={"transparent"}
                          data-native-key="report-3-1206"
                        ></rect>
                        <path
                          d={"M325.5 198v-32.2208a4 4 0 0 1 4 -4h16a4 4 0 0 1 4 4v32.2208z"}
                          fill={"#2f7051"}
                          data-native-key="report-3-1207"
                        ></path>
                      </g>
                      <text
                        x={"337.5"}
                        y={"216"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-3-1208"
                      >
                        {ui.text("report-3-1209", "Site survey")}
                      </text>
                      <g
                        className={ui.className("report-3-1210", "mk")}
                        tabIndex={"0"}
                        data-tv={"40.56 Cr / yr"}
                        data-tn={"customer saving / year, leads created in the range"}
                        data-tt={"Proposal & neg."}
                        data-tc={"#1b5e3f"}
                        data-native-key="report-3-1210"
                        onClick={(event) => ui.activate("report-3-1210", event)}
                      >
                        <rect
                          x={"380"}
                          y={"22"}
                          width={"85"}
                          height={"202"}
                          fill={"transparent"}
                          data-native-key="report-3-1211"
                        ></rect>
                        <path
                          d={"M410.5 198v-138.7712a4 4 0 0 1 4 -4h16a4 4 0 0 1 4 4v138.7712z"}
                          fill={"#1b5e3f"}
                          data-native-key="report-3-1212"
                        ></path>
                      </g>
                      <text
                        x={"422.5"}
                        y={"49.22880000000001"}
                        fontSize={"11"}
                        fill={"#1F2421"}
                        textAnchor={"middle"}
                        fontWeight={"600"}
                        data-native-key="report-3-1213"
                      >
                        {ui.text("report-3-1214", "40.56")}
                      </text>
                      <text
                        x={"422.5"}
                        y={"216"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-3-1215"
                      >
                        {ui.text("report-3-1216", "Proposal & neg.")}
                      </text>
                      <g
                        className={ui.className("report-3-1217", "mk")}
                        tabIndex={"0"}
                        data-tv={"4.14 Cr / yr"}
                        data-tn={"customer saving / year, leads created in the range"}
                        data-tt={"Won"}
                        data-tc={"#0f3d27"}
                        data-native-key="report-3-1217"
                        onClick={(event) => ui.activate("report-3-1217", event)}
                      >
                        <rect
                          x={"465"}
                          y={"22"}
                          width={"85"}
                          height={"202"}
                          fill={"transparent"}
                          data-native-key="report-3-1218"
                        ></rect>
                        <path
                          d={
                            "M495.5 198v-10.572799999999999a4 4 0 0 1 4 -4h16a4 4 0 0 1 4 4v10.572799999999999z"
                          }
                          fill={"#0f3d27"}
                          data-native-key="report-3-1219"
                        ></path>
                      </g>
                      <text
                        x={"507.5"}
                        y={"177.4272"}
                        fontSize={"11"}
                        fill={"#1F2421"}
                        textAnchor={"middle"}
                        fontWeight={"600"}
                        data-native-key="report-3-1220"
                      >
                        {ui.text("report-3-1221", "4.14")}
                      </text>
                      <text
                        x={"507.5"}
                        y={"216"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-3-1222"
                      >
                        {ui.text("report-3-1223", "Won")}
                      </text>
                    </svg>
                  </div>
                  <div
                    className={ui.className("report-3-1224", "rc-table")}
                    hidden={true}
                    data-native-key="report-3-1224"
                  >
                    <table data-native-key="report-3-1225">
                      <thead data-native-key="report-3-1226">
                        <tr
                          data-native-key="report-3-1227"
                          onClick={(event) => ui.activate("report-3-1227", event)}
                        >
                          <th
                            className={ui.className("report-3-1228", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Stage today"}
                            aria-sort={"none"}
                            data-native-key="report-3-1228"
                            onClick={(event) => ui.activate("report-3-1228", event)}
                          >
                            {ui.text("report-3-1229", "Stage today")}
                          </th>
                          <th
                            className={ui.className("report-3-1230", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Saving ₹ Cr / year"}
                            aria-sort={"none"}
                            data-native-key="report-3-1230"
                            onClick={(event) => ui.activate("report-3-1230", event)}
                          >
                            {ui.text("report-3-1231", "Saving ₹ Cr / year")}
                          </th>
                        </tr>
                      </thead>
                      <tbody data-native-key="report-3-1232">
                        {ui.rows(
                          "report-3-1232",
                          <>
                            {ui.visible("report-3-1233") && (
                              <tr
                                data-native-key="report-3-1233"
                                onClick={(event) => ui.activate("report-3-1233", event)}
                              >
                                <td data-native-key="report-3-1234">{ui.text("report-3-1235", "New")}</td>
                                <td data-native-key="report-3-1236">
                                  {ui.text("report-3-1237", "2.79 Cr / yr")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-3-1238") && (
                              <tr
                                data-native-key="report-3-1238"
                                onClick={(event) => ui.activate("report-3-1238", event)}
                              >
                                <td data-native-key="report-3-1239">
                                  {ui.text("report-3-1240", "Contacted")}
                                </td>
                                <td data-native-key="report-3-1241">
                                  {ui.text("report-3-1242", "3.97 Cr / yr")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-3-1243") && (
                              <tr
                                data-native-key="report-3-1243"
                                onClick={(event) => ui.activate("report-3-1243", event)}
                              >
                                <td data-native-key="report-3-1244">
                                  {ui.text("report-3-1245", "Qualified")}
                                </td>
                                <td data-native-key="report-3-1246">
                                  {ui.text("report-3-1247", "1.27 Cr / yr")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-3-1248") && (
                              <tr
                                data-native-key="report-3-1248"
                                onClick={(event) => ui.activate("report-3-1248", event)}
                              >
                                <td data-native-key="report-3-1249">
                                  {ui.text("report-3-1250", "Site survey")}
                                </td>
                                <td data-native-key="report-3-1251">
                                  {ui.text("report-3-1252", "10.29 Cr / yr")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-3-1253") && (
                              <tr
                                data-native-key="report-3-1253"
                                onClick={(event) => ui.activate("report-3-1253", event)}
                              >
                                <td data-native-key="report-3-1254">
                                  {ui.text("report-3-1255", "Proposal & neg.")}
                                </td>
                                <td data-native-key="report-3-1256">
                                  {ui.text("report-3-1257", "40.56 Cr / yr")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-3-1258") && (
                              <tr
                                data-native-key="report-3-1258"
                                onClick={(event) => ui.activate("report-3-1258", event)}
                              >
                                <td data-native-key="report-3-1259">{ui.text("report-3-1260", "Won")}</td>
                                <td data-native-key="report-3-1261">
                                  {ui.text("report-3-1262", "4.14 Cr / yr")}
                                </td>
                              </tr>
                            )}
                          </>,
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
                {ui.text("report-3-1263", "\n    ")}
                <div
                  className={ui.className("report-3-1264", "rc-card v11box")}
                  data-chart={"lpg"}
                  style={{}}
                  data-native-key="report-3-1264"
                  onClick={(event) => ui.activate("report-3-1264", event)}
                >
                  {ui.text("report-3-1265", "\n  ")}
                  <div
                    className={ui.className("report-3-1266", "rc-h v11h")}
                    aria-expanded={"true"}
                    tabIndex={"0"}
                    data-native-key="report-3-1266"
                    onClick={(event) => ui.fold("report-3-1266", event)}
                  >
                    <div data-native-key="report-3-1267">
                      <h4
                        data-native-key="report-3-1268"
                        onClick={(event) => ui.fold("report-3-1268", event)}
                      >
                        {ui.text("report-3-1269", "LPG volume committed by won leads")}
                        <span className={ui.className("report-3-1270", "mk")} data-native-key="report-3-1270">
                          {ui.text("report-3-1271", "5")}
                        </span>
                      </h4>
                      <div className={ui.className("report-3-1272", "sub")} data-native-key="report-3-1272">
                        {ui.text(
                          "report-3-1273",
                          "Cumulative, tonnes per month · industrial bulk and retail cylinders",
                        )}
                      </div>
                    </div>
                    {ui.text("report-3-1274", "\n    ")}
                    <div
                      className={ui.className("report-3-1275", "rc-tools")}
                      data-native-key="report-3-1275"
                    >
                      <button
                        type={"button"}
                        data-view={"chart"}
                        className={ui.className("report-3-1276", "on")}
                        data-native-key="report-3-1276"
                        onClick={(event) => ui.activate("report-3-1276", event)}
                      >
                        {ui.text("report-3-1277", "Chart")}
                      </button>
                      <button
                        type={"button"}
                        data-view={"table"}
                        data-native-key="report-3-1278"
                        onClick={(event) => ui.activate("report-3-1278", event)}
                      >
                        {ui.text("report-3-1279", "Table")}
                      </button>
                      <button
                        type={"button"}
                        data-csv={""}
                        title={"Download this chart's data as CSV"}
                        data-native-key="report-3-1280"
                        onClick={(event) => ui.activate("report-3-1280", event)}
                      >
                        {ui.text("report-3-1281", "CSV")}
                      </button>
                    </div>
                    <button
                      type={"button"}
                      className={ui.className("report-3-1282", "v11chev")}
                      aria-label={"Fold or open this box"}
                      tabIndex={"-1"}
                      data-native-key="report-3-1282"
                      onClick={(event) => ui.activate("report-3-1282", event)}
                    ></button>
                  </div>
                  {ui.text("report-3-1283", "\n  ")}
                  <div className={ui.className("report-3-1284", "rc-plot")} data-native-key="report-3-1284">
                    <svg
                      viewBox={"0 0 560 236"}
                      width={"100%"}
                      role={"img"}
                      style={{ display: "block", overflow: "visible", fontFamily: "var(--font-body)" }}
                      data-native-key="report-3-1285"
                      onClick={(event) => ui.activate("report-3-1285", event)}
                    >
                      <line
                        x1={"38"}
                        x2={"502"}
                        y1={"208"}
                        y2={"208"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-3-1286"
                      ></line>
                      <text
                        x={"30"}
                        y={"212"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="report-3-1287"
                      >
                        {ui.text("report-3-1288", "0")}
                      </text>
                      <line
                        x1={"38"}
                        x2={"502"}
                        y1={"159.5"}
                        y2={"159.5"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-3-1289"
                      ></line>
                      <text
                        x={"30"}
                        y={"163.5"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="report-3-1290"
                      >
                        {ui.text("report-3-1291", "125")}
                      </text>
                      <line
                        x1={"38"}
                        x2={"502"}
                        y1={"111"}
                        y2={"111"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-3-1292"
                      ></line>
                      <text
                        x={"30"}
                        y={"115"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="report-3-1293"
                      >
                        {ui.text("report-3-1294", "250")}
                      </text>
                      <line
                        x1={"38"}
                        x2={"502"}
                        y1={"62.5"}
                        y2={"62.5"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-3-1295"
                      ></line>
                      <text
                        x={"30"}
                        y={"66.5"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="report-3-1296"
                      >
                        {ui.text("report-3-1297", "375")}
                      </text>
                      <line
                        x1={"38"}
                        x2={"502"}
                        y1={"14"}
                        y2={"14"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-3-1298"
                      ></line>
                      <text
                        x={"30"}
                        y={"18"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="report-3-1299"
                      >
                        {ui.text("report-3-1300", "500")}
                      </text>
                      <text
                        x={"38"}
                        y={"228"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-3-1301"
                      >
                        {ui.text("report-3-1302", "Jun 26")}
                      </text>
                      <text
                        x={"130.8"}
                        y={"228"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-3-1303"
                      >
                        {ui.text("report-3-1304", "Jul 26")}
                      </text>
                      <text
                        x={"223.6"}
                        y={"228"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-3-1305"
                      >
                        {ui.text("report-3-1306", "Aug 26")}
                      </text>
                      <text
                        x={"316.4"}
                        y={"228"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-3-1307"
                      >
                        {ui.text("report-3-1308", "Sep 26")}
                      </text>
                      <text
                        x={"409.2"}
                        y={"228"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-3-1309"
                      >
                        {ui.text("report-3-1310", "Oct 26")}
                      </text>
                      <text
                        x={"502"}
                        y={"228"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-3-1311"
                      >
                        {ui.text("report-3-1312", "Nov 26")}
                      </text>
                      <polygon
                        points={
                          "38,208 38,208 130.8,176.96 223.6,95.48 316.4,94.3548 409.2,93.152 502,93.152 502,208"
                        }
                        fill={"#1B5E3F"}
                        opacity={".1"}
                        data-native-key="report-3-1313"
                      ></polygon>
                      <polyline
                        points={"38,208 130.8,176.96 223.6,95.48 316.4,94.3548 409.2,93.152 502,93.152"}
                        fill={"none"}
                        stroke={"#1B5E3F"}
                        strokeWidth={"2"}
                        strokeLinejoin={"round"}
                        strokeLinecap={"round"}
                        data-native-key="report-3-1314"
                      ></polyline>
                      <circle
                        cx={"502"}
                        cy={"93.152"}
                        r={"4"}
                        fill={"#1B5E3F"}
                        stroke={"#FFFFFF"}
                        strokeWidth={"2"}
                        data-native-key="report-3-1315"
                      ></circle>
                      <text
                        x={"511"}
                        y={"97.152"}
                        fontSize={"11"}
                        fill={"#1F2421"}
                        textAnchor={"start"}
                        fontWeight={"600"}
                        data-native-key="report-3-1316"
                      >
                        {ui.text("report-3-1317", "296")}
                      </text>
                      <line
                        className={ui.className("report-3-1318", "xh")}
                        x1={"0"}
                        x2={"0"}
                        y1={"14"}
                        y2={"208"}
                        stroke={"#8A847C"}
                        strokeWidth={"1"}
                        style={{ display: "none" }}
                        data-native-key="report-3-1318"
                      ></line>
                      <g className={ui.className("report-3-1319", "xd")} data-native-key="report-3-1319"></g>
                      <rect
                        className={ui.className("report-3-1320", "xhit")}
                        x={"38"}
                        y={"14"}
                        width={"464"}
                        height={"194"}
                        fill={"transparent"}
                        data-native-key="report-3-1320"
                      ></rect>
                    </svg>
                  </div>
                  <div
                    className={ui.className("report-3-1321", "rc-table")}
                    hidden={true}
                    data-native-key="report-3-1321"
                  >
                    <table data-native-key="report-3-1322">
                      <thead data-native-key="report-3-1323">
                        <tr
                          data-native-key="report-3-1324"
                          onClick={(event) => ui.activate("report-3-1324", event)}
                        >
                          <th
                            className={ui.className("report-3-1325", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Month"}
                            aria-sort={"none"}
                            data-native-key="report-3-1325"
                            onClick={(event) => ui.activate("report-3-1325", event)}
                          >
                            {ui.text("report-3-1326", "Month")}
                          </th>
                          <th
                            className={ui.className("report-3-1327", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Committed LPG, tonnes / month (cumulative)"}
                            aria-sort={"none"}
                            data-native-key="report-3-1327"
                            onClick={(event) => ui.activate("report-3-1327", event)}
                          >
                            {ui.text("report-3-1328", "Committed LPG, tonnes / month (cumulative)")}
                          </th>
                        </tr>
                      </thead>
                      <tbody data-native-key="report-3-1329">
                        {ui.rows(
                          "report-3-1329",
                          <>
                            {ui.visible("report-3-1330") && (
                              <tr
                                data-native-key="report-3-1330"
                                onClick={(event) => ui.activate("report-3-1330", event)}
                              >
                                <td data-native-key="report-3-1331">{ui.text("report-3-1332", "Jun 26")}</td>
                                <td data-native-key="report-3-1333">{ui.text("report-3-1334", "0")}</td>
                              </tr>
                            )}
                            {ui.visible("report-3-1335") && (
                              <tr
                                data-native-key="report-3-1335"
                                onClick={(event) => ui.activate("report-3-1335", event)}
                              >
                                <td data-native-key="report-3-1336">{ui.text("report-3-1337", "Jul 26")}</td>
                                <td data-native-key="report-3-1338">{ui.text("report-3-1339", "80")}</td>
                              </tr>
                            )}
                            {ui.visible("report-3-1340") && (
                              <tr
                                data-native-key="report-3-1340"
                                onClick={(event) => ui.activate("report-3-1340", event)}
                              >
                                <td data-native-key="report-3-1341">{ui.text("report-3-1342", "Aug 26")}</td>
                                <td data-native-key="report-3-1343">{ui.text("report-3-1344", "290")}</td>
                              </tr>
                            )}
                            {ui.visible("report-3-1345") && (
                              <tr
                                data-native-key="report-3-1345"
                                onClick={(event) => ui.activate("report-3-1345", event)}
                              >
                                <td data-native-key="report-3-1346">{ui.text("report-3-1347", "Sep 26")}</td>
                                <td data-native-key="report-3-1348">{ui.text("report-3-1349", "292.9")}</td>
                              </tr>
                            )}
                            {ui.visible("report-3-1350") && (
                              <tr
                                data-native-key="report-3-1350"
                                onClick={(event) => ui.activate("report-3-1350", event)}
                              >
                                <td data-native-key="report-3-1351">{ui.text("report-3-1352", "Oct 26")}</td>
                                <td data-native-key="report-3-1353">{ui.text("report-3-1354", "296")}</td>
                              </tr>
                            )}
                            {ui.visible("report-3-1355") && (
                              <tr
                                data-native-key="report-3-1355"
                                onClick={(event) => ui.activate("report-3-1355", event)}
                              >
                                <td data-native-key="report-3-1356">{ui.text("report-3-1357", "Nov 26")}</td>
                                <td data-native-key="report-3-1358">{ui.text("report-3-1359", "296")}</td>
                              </tr>
                            )}
                          </>,
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
                {ui.text("report-3-1360", "\n  ")}
              </div>
              <div
                className={ui.className("report-3-1361", "card v7pbr")}
                data-rvd={""}
                style={{ display: "none" }}
                data-native-key="report-3-1361"
                onClick={(event) => ui.activate("report-3-1361", event)}
              >
                <div
                  className={ui.className("report-3-1362", "rc-h")}
                  data-native-key="report-3-1362"
                  onClick={(event) => ui.fold("report-3-1362", event)}
                >
                  <div data-native-key="report-3-1363">
                    <h4 data-native-key="report-3-1364" onClick={(event) => ui.fold("report-3-1364", event)}>
                      {ui.text("report-3-1365", "Price basis used by these reports")}
                      <span className={ui.className("report-3-1366", "mk")} data-native-key="report-3-1366">
                        {ui.text("report-3-1367", "5")}
                      </span>
                    </h4>
                    <div className={ui.className("report-3-1368", "sub")} data-native-key="report-3-1368">
                      {ui.text(
                        "report-3-1369",
                        "Savings, scores and estimates for each month use the prices recorded in Priority parameters for that month — never today’s price applied backwards. A change in the middle of a month applies from its date.",
                      )}
                    </div>
                  </div>
                  <div className={ui.className("report-3-1370", "rc-tools")} data-native-key="report-3-1370">
                    <button
                      type={"button"}
                      className={ui.className("report-3-1371", "v7pbgo")}
                      data-native-key="report-3-1371"
                      onClick={(event) => ui.activate("report-3-1371", event)}
                    >
                      {ui.text("report-3-1372", "Open price history")}
                    </button>
                  </div>
                </div>
                <div className={ui.className("report-3-1373", "tablewrap")} data-native-key="report-3-1373">
                  <table className={ui.className("report-3-1374", "v7pbt")} data-native-key="report-3-1374">
                    <thead data-native-key="report-3-1375">
                      <tr
                        data-native-key="report-3-1376"
                        onClick={(event) => ui.activate("report-3-1376", event)}
                      >
                        <th
                          className={ui.className("report-3-1377", "gs-h")}
                          tabIndex={"0"}
                          title={"Sort by Month"}
                          aria-sort={"none"}
                          data-native-key="report-3-1377"
                          onClick={(event) => ui.activate("report-3-1377", event)}
                        >
                          {ui.text("report-3-1378", "Month")}
                        </th>
                        <th
                          className={ui.className("report-3-1379", "r gs-h")}
                          tabIndex={"0"}
                          title={"Sort by LPG ₹/kg"}
                          aria-sort={"none"}
                          data-native-key="report-3-1379"
                          onClick={(event) => ui.activate("report-3-1379", event)}
                        >
                          {ui.text("report-3-1380", "LPG ₹/kg")}
                        </th>
                        <th
                          style={{ width: "28%" }}
                          data-native-key="report-3-1381"
                          onClick={(event) => ui.activate("report-3-1381", event)}
                        ></th>
                        <th
                          className={ui.className("report-3-1382", "r gs-h")}
                          tabIndex={"0"}
                          title={"Sort by LDO ₹/L"}
                          aria-sort={"none"}
                          data-native-key="report-3-1382"
                          onClick={(event) => ui.activate("report-3-1382", event)}
                        >
                          {ui.text("report-3-1383", "LDO ₹/L")}
                        </th>
                        <th
                          className={ui.className("report-3-1384", "r gs-h")}
                          tabIndex={"0"}
                          title={"Sort by FO ₹/L"}
                          aria-sort={"none"}
                          data-native-key="report-3-1384"
                          onClick={(event) => ui.activate("report-3-1384", event)}
                        >
                          {ui.text("report-3-1385", "FO ₹/L")}
                        </th>
                        <th
                          className={ui.className("report-3-1386", "r gs-h")}
                          tabIndex={"0"}
                          title={"Sort by HSD ₹/L"}
                          aria-sort={"none"}
                          data-native-key="report-3-1386"
                          onClick={(event) => ui.activate("report-3-1386", event)}
                        >
                          {ui.text("report-3-1387", "HSD ₹/L")}
                        </th>
                        <th
                          className={ui.className("report-3-1388", "gs-h")}
                          tabIndex={"0"}
                          title={"Sort by Records"}
                          aria-sort={"none"}
                          data-native-key="report-3-1388"
                          onClick={(event) => ui.activate("report-3-1388", event)}
                        >
                          {ui.text("report-3-1389", "Records")}
                        </th>
                      </tr>
                    </thead>
                    <tbody data-native-key="report-3-1390">
                      {ui.rows(
                        "report-3-1390",
                        <>
                          {ui.visible("report-3-1391") && (
                            <tr
                              data-native-key="report-3-1391"
                              onClick={(event) => ui.activate("report-3-1391", event)}
                            >
                              <td
                                className={ui.className("report-3-1392", "nowrap")}
                                data-native-key="report-3-1392"
                              >
                                <b data-native-key="report-3-1393">{ui.text("report-3-1394", "Jul-2026")}</b>
                              </td>
                              <td
                                className={ui.className("report-3-1395", "r mono")}
                                data-native-key="report-3-1395"
                              >
                                {ui.text("report-3-1396", "128.40")}
                              </td>
                              <td data-native-key="report-3-1397">
                                <span
                                  className={ui.className("report-3-1398", "v7bar")}
                                  style={{ width: "23%" }}
                                  data-native-key="report-3-1398"
                                ></span>
                              </td>
                              <td
                                className={ui.className("report-3-1399", "r mono")}
                                data-native-key="report-3-1399"
                              >
                                {ui.text("report-3-1400", "104.50")}
                              </td>
                              <td
                                className={ui.className("report-3-1401", "r mono")}
                                data-native-key="report-3-1401"
                              >
                                {ui.text("report-3-1402", "71.20")}
                              </td>
                              <td
                                className={ui.className("report-3-1403", "r mono")}
                                data-native-key="report-3-1403"
                              >
                                {ui.text("report-3-1404", "94.10")}
                              </td>
                              <td data-native-key="report-3-1405">{ui.text("report-3-1406", "1 record")}</td>
                            </tr>
                          )}
                          {ui.visible("report-3-1407") && (
                            <tr
                              data-native-key="report-3-1407"
                              onClick={(event) => ui.activate("report-3-1407", event)}
                            >
                              <td
                                className={ui.className("report-3-1408", "nowrap")}
                                data-native-key="report-3-1408"
                              >
                                <b data-native-key="report-3-1409">{ui.text("report-3-1410", "Aug-2026")}</b>
                              </td>
                              <td
                                className={ui.className("report-3-1411", "r mono")}
                                data-native-key="report-3-1411"
                              >
                                {ui.text("report-3-1412", "130.15")}
                              </td>
                              <td data-native-key="report-3-1413">
                                <span
                                  className={ui.className("report-3-1414", "v7bar")}
                                  style={{ width: "43%" }}
                                  data-native-key="report-3-1414"
                                ></span>
                              </td>
                              <td
                                className={ui.className("report-3-1415", "r mono")}
                                data-native-key="report-3-1415"
                              >
                                {ui.text("report-3-1416", "105.80")}
                              </td>
                              <td
                                className={ui.className("report-3-1417", "r mono")}
                                data-native-key="report-3-1417"
                              >
                                {ui.text("report-3-1418", "72.00")}
                              </td>
                              <td
                                className={ui.className("report-3-1419", "r mono")}
                                data-native-key="report-3-1419"
                              >
                                {ui.text("report-3-1420", "94.60")}
                              </td>
                              <td data-native-key="report-3-1421">{ui.text("report-3-1422", "1 record")}</td>
                            </tr>
                          )}
                          {ui.visible("report-3-1423") && (
                            <tr
                              data-native-key="report-3-1423"
                              onClick={(event) => ui.activate("report-3-1423", event)}
                            >
                              <td
                                className={ui.className("report-3-1424", "nowrap")}
                                data-native-key="report-3-1424"
                              >
                                <b data-native-key="report-3-1425">{ui.text("report-3-1426", "Sep-2026")}</b>
                              </td>
                              <td
                                className={ui.className("report-3-1427", "r mono")}
                                data-native-key="report-3-1427"
                              >
                                {ui.text("report-3-1428", "133.63")}
                              </td>
                              <td data-native-key="report-3-1429">
                                <span
                                  className={ui.className("report-3-1430", "v7bar")}
                                  style={{ width: "83%" }}
                                  data-native-key="report-3-1430"
                                ></span>
                              </td>
                              <td
                                className={ui.className("report-3-1431", "r mono")}
                                data-native-key="report-3-1431"
                              >
                                {ui.text("report-3-1432", "107.00")}
                              </td>
                              <td
                                className={ui.className("report-3-1433", "r mono")}
                                data-native-key="report-3-1433"
                              >
                                {ui.text("report-3-1434", "73.30")}
                              </td>
                              <td
                                className={ui.className("report-3-1435", "r mono")}
                                data-native-key="report-3-1435"
                              >
                                {ui.text("report-3-1436", "95.65")}
                              </td>
                              <td data-native-key="report-3-1437">{ui.text("report-3-1438", "1 record")}</td>
                            </tr>
                          )}
                          {ui.visible("report-3-1439") && (
                            <tr
                              data-native-key="report-3-1439"
                              onClick={(event) => ui.activate("report-3-1439", event)}
                            >
                              <td
                                className={ui.className("report-3-1440", "nowrap")}
                                data-native-key="report-3-1440"
                              >
                                <b data-native-key="report-3-1441">{ui.text("report-3-1442", "Oct-2026")}</b>
                              </td>
                              <td
                                className={ui.className("report-3-1443", "r mono")}
                                data-native-key="report-3-1443"
                              >
                                {ui.text("report-3-1444", "135.10")}
                              </td>
                              <td data-native-key="report-3-1445">
                                <span
                                  className={ui.className("report-3-1446", "v7bar")}
                                  style={{ width: "100%" }}
                                  data-native-key="report-3-1446"
                                ></span>
                              </td>
                              <td
                                className={ui.className("report-3-1447", "r mono")}
                                data-native-key="report-3-1447"
                              >
                                {ui.text("report-3-1448", "108.20")}
                              </td>
                              <td
                                className={ui.className("report-3-1449", "r mono")}
                                data-native-key="report-3-1449"
                              >
                                {ui.text("report-3-1450", "73.90")}
                              </td>
                              <td
                                className={ui.className("report-3-1451", "r mono")}
                                data-native-key="report-3-1451"
                              >
                                {ui.text("report-3-1452", "96.10")}
                              </td>
                              <td data-native-key="report-3-1453">{ui.text("report-3-1454", "1 record")}</td>
                            </tr>
                          )}
                          {ui.visible("report-3-1455") && (
                            <tr
                              data-native-key="report-3-1455"
                              onClick={(event) => ui.activate("report-3-1455", event)}
                            >
                              <td
                                className={ui.className("report-3-1456", "nowrap")}
                                data-native-key="report-3-1456"
                              >
                                <b data-native-key="report-3-1457">{ui.text("report-3-1458", "Nov-2026")}</b>
                              </td>
                              <td
                                className={ui.className("report-3-1459", "r mono")}
                                data-native-key="report-3-1459"
                              >
                                {ui.text("report-3-1460", "131.85")}
                              </td>
                              <td data-native-key="report-3-1461">
                                <span
                                  className={ui.className("report-3-1462", "v7bar")}
                                  style={{ width: "63%" }}
                                  data-native-key="report-3-1462"
                                ></span>
                              </td>
                              <td
                                className={ui.className("report-3-1463", "r mono")}
                                data-native-key="report-3-1463"
                              >
                                <s
                                  className={ui.className("report-3-1464", "muted")}
                                  data-native-key="report-3-1464"
                                >
                                  {ui.text("report-3-1465", "109.00")}
                                </s>
                                {ui.text("report-3-1466", " 111.50")}
                              </td>
                              <td
                                className={ui.className("report-3-1467", "r mono")}
                                data-native-key="report-3-1467"
                              >
                                {ui.text("report-3-1468", "74.40")}
                              </td>
                              <td
                                className={ui.className("report-3-1469", "r mono")}
                                data-native-key="report-3-1469"
                              >
                                {ui.text("report-3-1470", "96.40")}
                              </td>
                              <td data-native-key="report-3-1471">
                                {ui.text("report-3-1472", "2 records ")}
                                <span
                                  className={ui.className("report-3-1473", "pill warn")}
                                  data-native-key="report-3-1473"
                                >
                                  {ui.text("report-3-1474", "changed 16-Nov")}
                                </span>
                              </td>
                            </tr>
                          )}
                          {ui.visible("report-3-1475") && (
                            <tr
                              data-native-key="report-3-1475"
                              onClick={(event) => ui.activate("report-3-1475", event)}
                            >
                              <td
                                className={ui.className("report-3-1476", "nowrap")}
                                data-native-key="report-3-1476"
                              >
                                <b data-native-key="report-3-1477">{ui.text("report-3-1478", "Dec-2026")}</b>
                              </td>
                              <td
                                className={ui.className("report-3-1479", "r mono")}
                                data-native-key="report-3-1479"
                              >
                                {ui.text("report-3-1480", "129.70")}
                              </td>
                              <td data-native-key="report-3-1481">
                                <span
                                  className={ui.className("report-3-1482", "v7bar")}
                                  style={{ width: "38%" }}
                                  data-native-key="report-3-1482"
                                ></span>
                              </td>
                              <td
                                className={ui.className("report-3-1483", "r mono")}
                                data-native-key="report-3-1483"
                              >
                                {ui.text("report-3-1484", "111.50")}
                              </td>
                              <td
                                className={ui.className("report-3-1485", "r mono")}
                                data-native-key="report-3-1485"
                              >
                                {ui.text("report-3-1486", "74.80")}
                              </td>
                              <td
                                className={ui.className("report-3-1487", "r mono")}
                                data-native-key="report-3-1487"
                              >
                                {ui.text("report-3-1488", "96.90")}
                              </td>
                              <td data-native-key="report-3-1489">{ui.text("report-3-1490", "1 record")}</td>
                            </tr>
                          )}
                        </>,
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
              {ui.text("report-3-1491", "\n\n  ")}
              <div
                className={ui.className("report-3-1492", "rc-sec v11box")}
                data-rvd={""}
                style={{ display: "none" }}
                data-native-key="report-3-1492"
                onClick={(event) => ui.activate("report-3-1492", event)}
              >
                <h3
                  className={ui.className("report-3-1493", "v11h")}
                  aria-expanded={"true"}
                  tabIndex={"0"}
                  data-native-key="report-3-1493"
                  onClick={(event) => ui.fold("report-3-1493", event)}
                >
                  {ui.text("report-3-1494", "Field activity")}
                  <button
                    type={"button"}
                    className={ui.className("report-3-1495", "v11chev")}
                    aria-label={"Fold or open this box"}
                    tabIndex={"-1"}
                    data-native-key="report-3-1495"
                    onClick={(event) => ui.activate("report-3-1495", event)}
                  ></button>
                </h3>
                <span data-native-key="report-3-1496">
                  {ui.text("report-3-1497", "Site visits from check-in / check-out")}
                </span>
              </div>
              {ui.text("report-3-1498", "\n  ")}
              <div
                className={ui.className("report-3-1499", "rc-grid")}
                data-rvd={""}
                style={{ display: "none" }}
                data-native-key="report-3-1499"
                onClick={(event) => ui.activate("report-3-1499", event)}
              >
                {ui.text("report-3-1500", "\n    ")}
                <div
                  className={ui.className("report-3-1501", "rc-card v11box")}
                  data-chart={"visits"}
                  style={{}}
                  data-native-key="report-3-1501"
                  onClick={(event) => ui.activate("report-3-1501", event)}
                >
                  {ui.text("report-3-1502", "\n  ")}
                  <div
                    className={ui.className("report-3-1503", "rc-h v11h")}
                    aria-expanded={"true"}
                    tabIndex={"0"}
                    data-native-key="report-3-1503"
                    onClick={(event) => ui.fold("report-3-1503", event)}
                  >
                    <div data-native-key="report-3-1504">
                      <h4
                        data-native-key="report-3-1505"
                        onClick={(event) => ui.fold("report-3-1505", event)}
                      >
                        {ui.text("report-3-1506", "Visits per month")}
                        <span className={ui.className("report-3-1507", "mk")} data-native-key="report-3-1507">
                          {ui.text("report-3-1508", "6")}
                        </span>
                      </h4>
                      <div className={ui.className("report-3-1509", "sub")} data-native-key="report-3-1509">
                        {ui.text(
                          "report-3-1510",
                          "Site visits and online meetings recorded in Field Activity",
                        )}
                      </div>
                    </div>
                    {ui.text("report-3-1511", "\n    ")}
                    <div
                      className={ui.className("report-3-1512", "rc-tools")}
                      data-native-key="report-3-1512"
                    >
                      <button
                        type={"button"}
                        data-view={"chart"}
                        className={ui.className("report-3-1513", "on")}
                        data-native-key="report-3-1513"
                        onClick={(event) => ui.activate("report-3-1513", event)}
                      >
                        {ui.text("report-3-1514", "Chart")}
                      </button>
                      <button
                        type={"button"}
                        data-view={"table"}
                        data-native-key="report-3-1515"
                        onClick={(event) => ui.activate("report-3-1515", event)}
                      >
                        {ui.text("report-3-1516", "Table")}
                      </button>
                      <button
                        type={"button"}
                        data-csv={""}
                        title={"Download this chart's data as CSV"}
                        data-native-key="report-3-1517"
                        onClick={(event) => ui.activate("report-3-1517", event)}
                      >
                        {ui.text("report-3-1518", "CSV")}
                      </button>
                    </div>
                    <button
                      type={"button"}
                      className={ui.className("report-3-1519", "v11chev")}
                      aria-label={"Fold or open this box"}
                      tabIndex={"-1"}
                      data-native-key="report-3-1519"
                      onClick={(event) => ui.activate("report-3-1519", event)}
                    ></button>
                  </div>
                  {ui.text("report-3-1520", "\n  ")}
                  <div className={ui.className("report-3-1521", "rc-plot")} data-native-key="report-3-1521">
                    <svg
                      viewBox={"0 0 560 224"}
                      width={"100%"}
                      role={"img"}
                      style={{ display: "block", overflow: "visible", fontFamily: "var(--font-body)" }}
                      data-native-key="report-3-1522"
                      onClick={(event) => ui.activate("report-3-1522", event)}
                    >
                      <line
                        x1={"40"}
                        x2={"550"}
                        y1={"198"}
                        y2={"198"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-3-1523"
                      ></line>
                      <text
                        x={"32"}
                        y={"202"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="report-3-1524"
                      >
                        {ui.text("report-3-1525", "0")}
                      </text>
                      <line
                        x1={"40"}
                        x2={"550"}
                        y1={"154"}
                        y2={"154"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-3-1526"
                      ></line>
                      <text
                        x={"32"}
                        y={"158"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="report-3-1527"
                      >
                        {ui.text("report-3-1528", "250")}
                      </text>
                      <line
                        x1={"40"}
                        x2={"550"}
                        y1={"110"}
                        y2={"110"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-3-1529"
                      ></line>
                      <text
                        x={"32"}
                        y={"114"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="report-3-1530"
                      >
                        {ui.text("report-3-1531", "500")}
                      </text>
                      <line
                        x1={"40"}
                        x2={"550"}
                        y1={"66"}
                        y2={"66"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-3-1532"
                      ></line>
                      <text
                        x={"32"}
                        y={"70"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="report-3-1533"
                      >
                        {ui.text("report-3-1534", "750")}
                      </text>
                      <line
                        x1={"40"}
                        x2={"550"}
                        y1={"22"}
                        y2={"22"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-3-1535"
                      ></line>
                      <text
                        x={"32"}
                        y={"26"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="report-3-1536"
                      >
                        {ui.text("report-3-1537", "1,000")}
                      </text>
                      <g
                        className={ui.className("report-3-1538", "mk")}
                        tabIndex={"0"}
                        data-tv={"471"}
                        data-tn={"visits recorded in Field Activity"}
                        data-tt={"Jun 26"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-3-1538"
                        onClick={(event) => ui.activate("report-3-1538", event)}
                      >
                        <rect
                          x={"40"}
                          y={"22"}
                          width={"85"}
                          height={"202"}
                          fill={"transparent"}
                          data-native-key="report-3-1539"
                        ></rect>
                        <path
                          d={"M70.5 198v-78.896a4 4 0 0 1 4 -4h16a4 4 0 0 1 4 4v78.896z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-3-1540"
                        ></path>
                      </g>
                      <text
                        x={"82.5"}
                        y={"216"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-3-1541"
                      >
                        {ui.text("report-3-1542", "Jun 26")}
                      </text>
                      <g
                        className={ui.className("report-3-1543", "mk")}
                        tabIndex={"0"}
                        data-tv={"495"}
                        data-tn={"visits recorded in Field Activity"}
                        data-tt={"Jul 26"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-3-1543"
                        onClick={(event) => ui.activate("report-3-1543", event)}
                      >
                        <rect
                          x={"125"}
                          y={"22"}
                          width={"85"}
                          height={"202"}
                          fill={"transparent"}
                          data-native-key="report-3-1544"
                        ></rect>
                        <path
                          d={"M155.5 198v-83.12a4 4 0 0 1 4 -4h16a4 4 0 0 1 4 4v83.12z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-3-1545"
                        ></path>
                      </g>
                      <text
                        x={"167.5"}
                        y={"104.88"}
                        fontSize={"11"}
                        fill={"#1F2421"}
                        textAnchor={"middle"}
                        fontWeight={"600"}
                        data-native-key="report-3-1546"
                      >
                        {ui.text("report-3-1547", "495")}
                      </text>
                      <text
                        x={"167.5"}
                        y={"216"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-3-1548"
                      >
                        {ui.text("report-3-1549", "Jul 26")}
                      </text>
                      <g
                        className={ui.className("report-3-1550", "mk")}
                        tabIndex={"0"}
                        data-tv={"478"}
                        data-tn={"visits recorded in Field Activity"}
                        data-tt={"Aug 26"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-3-1550"
                        onClick={(event) => ui.activate("report-3-1550", event)}
                      >
                        <rect
                          x={"210"}
                          y={"22"}
                          width={"85"}
                          height={"202"}
                          fill={"transparent"}
                          data-native-key="report-3-1551"
                        ></rect>
                        <path
                          d={"M240.5 198v-80.128a4 4 0 0 1 4 -4h16a4 4 0 0 1 4 4v80.128z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-3-1552"
                        ></path>
                      </g>
                      <text
                        x={"252.5"}
                        y={"216"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-3-1553"
                      >
                        {ui.text("report-3-1554", "Aug 26")}
                      </text>
                      <g
                        className={ui.className("report-3-1555", "mk")}
                        tabIndex={"0"}
                        data-tv={"471"}
                        data-tn={"visits recorded in Field Activity"}
                        data-tt={"Sep 26"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-3-1555"
                        onClick={(event) => ui.activate("report-3-1555", event)}
                      >
                        <rect
                          x={"295"}
                          y={"22"}
                          width={"85"}
                          height={"202"}
                          fill={"transparent"}
                          data-native-key="report-3-1556"
                        ></rect>
                        <path
                          d={"M325.5 198v-78.896a4 4 0 0 1 4 -4h16a4 4 0 0 1 4 4v78.896z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-3-1557"
                        ></path>
                      </g>
                      <text
                        x={"337.5"}
                        y={"216"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-3-1558"
                      >
                        {ui.text("report-3-1559", "Sep 26")}
                      </text>
                      <g
                        className={ui.className("report-3-1560", "mk")}
                        tabIndex={"0"}
                        data-tv={"474"}
                        data-tn={"visits recorded in Field Activity"}
                        data-tt={"Oct 26"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-3-1560"
                        onClick={(event) => ui.activate("report-3-1560", event)}
                      >
                        <rect
                          x={"380"}
                          y={"22"}
                          width={"85"}
                          height={"202"}
                          fill={"transparent"}
                          data-native-key="report-3-1561"
                        ></rect>
                        <path
                          d={
                            "M410.5 198v-79.42399999999999a4 4 0 0 1 4 -4h16a4 4 0 0 1 4 4v79.42399999999999z"
                          }
                          fill={"#1B5E3F"}
                          data-native-key="report-3-1562"
                        ></path>
                      </g>
                      <text
                        x={"422.5"}
                        y={"216"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-3-1563"
                      >
                        {ui.text("report-3-1564", "Oct 26")}
                      </text>
                      <g
                        className={ui.className("report-3-1565", "mk")}
                        tabIndex={"0"}
                        data-tv={"457"}
                        data-tn={"visits recorded in Field Activity"}
                        data-tt={"Nov 26"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-3-1565"
                        onClick={(event) => ui.activate("report-3-1565", event)}
                      >
                        <rect
                          x={"465"}
                          y={"22"}
                          width={"85"}
                          height={"202"}
                          fill={"transparent"}
                          data-native-key="report-3-1566"
                        ></rect>
                        <path
                          d={"M495.5 198v-76.432a4 4 0 0 1 4 -4h16a4 4 0 0 1 4 4v76.432z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-3-1567"
                        ></path>
                      </g>
                      <text
                        x={"507.5"}
                        y={"111.568"}
                        fontSize={"11"}
                        fill={"#1F2421"}
                        textAnchor={"middle"}
                        fontWeight={"600"}
                        data-native-key="report-3-1568"
                      >
                        {ui.text("report-3-1569", "457")}
                      </text>
                      <text
                        x={"507.5"}
                        y={"216"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-3-1570"
                      >
                        {ui.text("report-3-1571", "Nov 26")}
                      </text>
                    </svg>
                  </div>
                  <div
                    className={ui.className("report-3-1572", "rc-table")}
                    hidden={true}
                    data-native-key="report-3-1572"
                  >
                    <table data-native-key="report-3-1573">
                      <thead data-native-key="report-3-1574">
                        <tr
                          data-native-key="report-3-1575"
                          onClick={(event) => ui.activate("report-3-1575", event)}
                        >
                          <th
                            className={ui.className("report-3-1576", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Month"}
                            aria-sort={"none"}
                            data-native-key="report-3-1576"
                            onClick={(event) => ui.activate("report-3-1576", event)}
                          >
                            {ui.text("report-3-1577", "Month")}
                          </th>
                          <th
                            className={ui.className("report-3-1578", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Visits"}
                            aria-sort={"none"}
                            data-native-key="report-3-1578"
                            onClick={(event) => ui.activate("report-3-1578", event)}
                          >
                            {ui.text("report-3-1579", "Visits")}
                          </th>
                        </tr>
                      </thead>
                      <tbody data-native-key="report-3-1580">
                        {ui.rows(
                          "report-3-1580",
                          <>
                            {ui.visible("report-3-1581") && (
                              <tr
                                data-native-key="report-3-1581"
                                onClick={(event) => ui.activate("report-3-1581", event)}
                              >
                                <td data-native-key="report-3-1582">{ui.text("report-3-1583", "Jun 26")}</td>
                                <td data-native-key="report-3-1584">{ui.text("report-3-1585", "471")}</td>
                              </tr>
                            )}
                            {ui.visible("report-3-1586") && (
                              <tr
                                data-native-key="report-3-1586"
                                onClick={(event) => ui.activate("report-3-1586", event)}
                              >
                                <td data-native-key="report-3-1587">{ui.text("report-3-1588", "Jul 26")}</td>
                                <td data-native-key="report-3-1589">{ui.text("report-3-1590", "495")}</td>
                              </tr>
                            )}
                            {ui.visible("report-3-1591") && (
                              <tr
                                data-native-key="report-3-1591"
                                onClick={(event) => ui.activate("report-3-1591", event)}
                              >
                                <td data-native-key="report-3-1592">{ui.text("report-3-1593", "Aug 26")}</td>
                                <td data-native-key="report-3-1594">{ui.text("report-3-1595", "478")}</td>
                              </tr>
                            )}
                            {ui.visible("report-3-1596") && (
                              <tr
                                data-native-key="report-3-1596"
                                onClick={(event) => ui.activate("report-3-1596", event)}
                              >
                                <td data-native-key="report-3-1597">{ui.text("report-3-1598", "Sep 26")}</td>
                                <td data-native-key="report-3-1599">{ui.text("report-3-1600", "471")}</td>
                              </tr>
                            )}
                            {ui.visible("report-3-1601") && (
                              <tr
                                data-native-key="report-3-1601"
                                onClick={(event) => ui.activate("report-3-1601", event)}
                              >
                                <td data-native-key="report-3-1602">{ui.text("report-3-1603", "Oct 26")}</td>
                                <td data-native-key="report-3-1604">{ui.text("report-3-1605", "474")}</td>
                              </tr>
                            )}
                            {ui.visible("report-3-1606") && (
                              <tr
                                data-native-key="report-3-1606"
                                onClick={(event) => ui.activate("report-3-1606", event)}
                              >
                                <td data-native-key="report-3-1607">{ui.text("report-3-1608", "Nov 26")}</td>
                                <td data-native-key="report-3-1609">{ui.text("report-3-1610", "457")}</td>
                              </tr>
                            )}
                          </>,
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
                {ui.text("report-3-1611", "\n    ")}
                <div
                  className={ui.className("report-3-1612", "rc-card v11box")}
                  data-chart={"outcome"}
                  style={{}}
                  data-native-key="report-3-1612"
                  onClick={(event) => ui.activate("report-3-1612", event)}
                >
                  {ui.text("report-3-1613", "\n  ")}
                  <div
                    className={ui.className("report-3-1614", "rc-h v11h")}
                    aria-expanded={"true"}
                    tabIndex={"0"}
                    data-native-key="report-3-1614"
                    onClick={(event) => ui.fold("report-3-1614", event)}
                  >
                    <div data-native-key="report-3-1615">
                      <h4
                        data-native-key="report-3-1616"
                        onClick={(event) => ui.fold("report-3-1616", event)}
                      >
                        {ui.text("report-3-1617", "Visit outcomes")}
                        <span className={ui.className("report-3-1618", "mk")} data-native-key="report-3-1618">
                          {ui.text("report-3-1619", "6")}
                        </span>
                      </h4>
                      <div className={ui.className("report-3-1620", "sub")} data-native-key="report-3-1620">
                        {ui.text("report-3-1621", "What engineers recorded at check-out")}
                      </div>
                    </div>
                    {ui.text("report-3-1622", "\n    ")}
                    <div
                      className={ui.className("report-3-1623", "rc-tools")}
                      data-native-key="report-3-1623"
                    >
                      <button
                        type={"button"}
                        data-view={"chart"}
                        className={ui.className("report-3-1624", "on")}
                        data-native-key="report-3-1624"
                        onClick={(event) => ui.activate("report-3-1624", event)}
                      >
                        {ui.text("report-3-1625", "Chart")}
                      </button>
                      <button
                        type={"button"}
                        data-view={"table"}
                        data-native-key="report-3-1626"
                        onClick={(event) => ui.activate("report-3-1626", event)}
                      >
                        {ui.text("report-3-1627", "Table")}
                      </button>
                      <button
                        type={"button"}
                        data-csv={""}
                        title={"Download this chart's data as CSV"}
                        data-native-key="report-3-1628"
                        onClick={(event) => ui.activate("report-3-1628", event)}
                      >
                        {ui.text("report-3-1629", "CSV")}
                      </button>
                    </div>
                    <button
                      type={"button"}
                      className={ui.className("report-3-1630", "v11chev")}
                      aria-label={"Fold or open this box"}
                      tabIndex={"-1"}
                      data-native-key="report-3-1630"
                      onClick={(event) => ui.activate("report-3-1630", event)}
                    ></button>
                  </div>
                  {ui.text("report-3-1631", "\n  ")}
                  <div className={ui.className("report-3-1632", "rc-plot")} data-native-key="report-3-1632">
                    <svg
                      viewBox={"0 0 560 336"}
                      width={"100%"}
                      role={"img"}
                      style={{ display: "block", overflow: "visible", fontFamily: "var(--font-body)" }}
                      data-native-key="report-3-1633"
                      onClick={(event) => ui.activate("report-3-1633", event)}
                    >
                      <g
                        className={ui.className("report-3-1634", "mk")}
                        tabIndex={"0"}
                        data-tv={"667"}
                        data-tn={"visits in the range"}
                        data-tt={"Refill / order booked"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-3-1634"
                        onClick={(event) => ui.activate("report-3-1634", event)}
                      >
                        <rect
                          x={"0"}
                          y={"3"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-3-1635"
                        ></rect>
                        <text
                          x={"0"}
                          y={"20"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-3-1636"
                        >
                          {ui.text("report-3-1637", "Refill / order booked")}
                        </text>
                        <path
                          d={"M160 6h206.77200000000002a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-206.77200000000002z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-3-1638"
                        ></path>
                        <text
                          x={"378.77200000000005"}
                          y={"20"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-3-1639"
                        >
                          {ui.text("report-3-1640", "667")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-3-1641", "mk")}
                        tabIndex={"0"}
                        data-tv={"569"}
                        data-tn={"visits in the range"}
                        data-tt={"Follow-up fixed"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-3-1641"
                        onClick={(event) => ui.activate("report-3-1641", event)}
                      >
                        <rect
                          x={"0"}
                          y={"33"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-3-1642"
                        ></rect>
                        <text
                          x={"0"}
                          y={"50"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-3-1643"
                        >
                          {ui.text("report-3-1644", "Follow-up fixed")}
                        </text>
                        <path
                          d={
                            "M160 36h175.80399999999997a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-175.80399999999997z"
                          }
                          fill={"#1B5E3F"}
                          data-native-key="report-3-1645"
                        ></path>
                        <text
                          x={"347.804"}
                          y={"50"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-3-1646"
                        >
                          {ui.text("report-3-1647", "569")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-3-1648", "mk")}
                        tabIndex={"0"}
                        data-tv={"430"}
                        data-tn={"visits in the range"}
                        data-tt={"Service check done"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-3-1648"
                        onClick={(event) => ui.activate("report-3-1648", event)}
                      >
                        <rect
                          x={"0"}
                          y={"63"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-3-1649"
                        ></rect>
                        <text
                          x={"0"}
                          y={"80"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-3-1650"
                        >
                          {ui.text("report-3-1651", "Service check done")}
                        </text>
                        <path
                          d={"M160 66h131.88a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-131.88z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-3-1652"
                        ></path>
                        <text
                          x={"303.88"}
                          y={"80"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-3-1653"
                        >
                          {ui.text("report-3-1654", "430")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-3-1655", "mk")}
                        tabIndex={"0"}
                        data-tv={"249"}
                        data-tn={"visits in the range"}
                        data-tt={"Interested"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-3-1655"
                        onClick={(event) => ui.activate("report-3-1655", event)}
                      >
                        <rect
                          x={"0"}
                          y={"93"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-3-1656"
                        ></rect>
                        <text
                          x={"0"}
                          y={"110"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-3-1657"
                        >
                          {ui.text("report-3-1658", "Interested")}
                        </text>
                        <path
                          d={"M160 96h74.684a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-74.684z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-3-1659"
                        ></path>
                        <text
                          x={"246.684"}
                          y={"110"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-3-1660"
                        >
                          {ui.text("report-3-1661", "249")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-3-1662", "mk")}
                        tabIndex={"0"}
                        data-tv={"243"}
                        data-tn={"visits in the range"}
                        data-tt={"Decision maker away"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-3-1662"
                        onClick={(event) => ui.activate("report-3-1662", event)}
                      >
                        <rect
                          x={"0"}
                          y={"123"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-3-1663"
                        ></rect>
                        <text
                          x={"0"}
                          y={"140"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-3-1664"
                        >
                          {ui.text("report-3-1665", "Decision maker away")}
                        </text>
                        <path
                          d={"M160 126h72.788a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-72.788z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-3-1666"
                        ></path>
                        <text
                          x={"244.788"}
                          y={"140"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-3-1667"
                        >
                          {ui.text("report-3-1668", "243")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-3-1669", "mk")}
                        tabIndex={"0"}
                        data-tv={"190"}
                        data-tn={"visits in the range"}
                        data-tt={"Complaint noted"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-3-1669"
                        onClick={(event) => ui.activate("report-3-1669", event)}
                      >
                        <rect
                          x={"0"}
                          y={"153"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-3-1670"
                        ></rect>
                        <text
                          x={"0"}
                          y={"170"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-3-1671"
                        >
                          {ui.text("report-3-1672", "Complaint noted")}
                        </text>
                        <path
                          d={"M160 156h56.04a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-56.04z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-3-1673"
                        ></path>
                        <text
                          x={"228.04"}
                          y={"170"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-3-1674"
                        >
                          {ui.text("report-3-1675", "190")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-3-1676", "mk")}
                        tabIndex={"0"}
                        data-tv={"159"}
                        data-tn={"visits in the range"}
                        data-tt={"Not interested"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-3-1676"
                        onClick={(event) => ui.activate("report-3-1676", event)}
                      >
                        <rect
                          x={"0"}
                          y={"183"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-3-1677"
                        ></rect>
                        <text
                          x={"0"}
                          y={"200"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-3-1678"
                        >
                          {ui.text("report-3-1679", "Not interested")}
                        </text>
                        <path
                          d={"M160 186h46.244a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-46.244z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-3-1680"
                        ></path>
                        <text
                          x={"218.244"}
                          y={"200"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-3-1681"
                        >
                          {ui.text("report-3-1682", "159")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-3-1683", "mk")}
                        tabIndex={"0"}
                        data-tv={"131"}
                        data-tn={"visits in the range"}
                        data-tt={"Asked for proposal"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-3-1683"
                        onClick={(event) => ui.activate("report-3-1683", event)}
                      >
                        <rect
                          x={"0"}
                          y={"213"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-3-1684"
                        ></rect>
                        <text
                          x={"0"}
                          y={"230"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-3-1685"
                        >
                          {ui.text("report-3-1686", "Asked for proposal")}
                        </text>
                        <path
                          d={"M160 216h37.396a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-37.396z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-3-1687"
                        ></path>
                        <text
                          x={"209.39600000000002"}
                          y={"230"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-3-1688"
                        >
                          {ui.text("report-3-1689", "131")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-3-1690", "mk")}
                        tabIndex={"0"}
                        data-tv={"95"}
                        data-tn={"visits in the range"}
                        data-tt={"Quote shared"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-3-1690"
                        onClick={(event) => ui.activate("report-3-1690", event)}
                      >
                        <rect
                          x={"0"}
                          y={"243"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-3-1691"
                        ></rect>
                        <text
                          x={"0"}
                          y={"260"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-3-1692"
                        >
                          {ui.text("report-3-1693", "Quote shared")}
                        </text>
                        <path
                          d={"M160 246h26.02a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-26.02z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-3-1694"
                        ></path>
                        <text
                          x={"198.02"}
                          y={"260"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-3-1695"
                        >
                          {ui.text("report-3-1696", "95")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-3-1697", "mk")}
                        tabIndex={"0"}
                        data-tv={"90"}
                        data-tn={"visits in the range"}
                        data-tt={"Trial agreed"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-3-1697"
                        onClick={(event) => ui.activate("report-3-1697", event)}
                      >
                        <rect
                          x={"0"}
                          y={"273"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-3-1698"
                        ></rect>
                        <text
                          x={"0"}
                          y={"290"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-3-1699"
                        >
                          {ui.text("report-3-1700", "Trial agreed")}
                        </text>
                        <path
                          d={
                            "M160 276h24.439999999999998a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-24.439999999999998z"
                          }
                          fill={"#1B5E3F"}
                          data-native-key="report-3-1701"
                        ></path>
                        <text
                          x={"196.44"}
                          y={"290"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-3-1702"
                        >
                          {ui.text("report-3-1703", "90")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-3-1704", "mk")}
                        tabIndex={"0"}
                        data-tv={"23"}
                        data-tn={"visits in the range"}
                        data-tt={"Price negotiated"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-3-1704"
                        onClick={(event) => ui.activate("report-3-1704", event)}
                      >
                        <rect
                          x={"0"}
                          y={"303"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-3-1705"
                        ></rect>
                        <text
                          x={"0"}
                          y={"320"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-3-1706"
                        >
                          {ui.text("report-3-1707", "Price negotiated")}
                        </text>
                        <path
                          d={
                            "M160 306h3.634a3.634 3.634 0 0 1 3.634 3.634v10.732a3.634 3.634 0 0 1 -3.634 3.634h-3.634z"
                          }
                          fill={"#1B5E3F"}
                          data-native-key="report-3-1708"
                        ></path>
                        <text
                          x={"175.268"}
                          y={"320"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-3-1709"
                        >
                          {ui.text("report-3-1710", "23")}
                        </text>
                      </g>
                    </svg>
                  </div>
                  <div
                    className={ui.className("report-3-1711", "rc-table")}
                    hidden={true}
                    data-native-key="report-3-1711"
                  >
                    <table data-native-key="report-3-1712">
                      <thead data-native-key="report-3-1713">
                        <tr
                          data-native-key="report-3-1714"
                          onClick={(event) => ui.activate("report-3-1714", event)}
                        >
                          <th
                            className={ui.className("report-3-1715", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Visit outcome"}
                            aria-sort={"none"}
                            data-native-key="report-3-1715"
                            onClick={(event) => ui.activate("report-3-1715", event)}
                          >
                            {ui.text("report-3-1716", "Visit outcome")}
                          </th>
                          <th
                            className={ui.className("report-3-1717", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Visits"}
                            aria-sort={"none"}
                            data-native-key="report-3-1717"
                            onClick={(event) => ui.activate("report-3-1717", event)}
                          >
                            {ui.text("report-3-1718", "Visits")}
                          </th>
                        </tr>
                      </thead>
                      <tbody data-native-key="report-3-1719">
                        {ui.rows(
                          "report-3-1719",
                          <>
                            {ui.visible("report-3-1720") && (
                              <tr
                                data-native-key="report-3-1720"
                                onClick={(event) => ui.activate("report-3-1720", event)}
                              >
                                <td data-native-key="report-3-1721">
                                  {ui.text("report-3-1722", "Refill / order booked")}
                                </td>
                                <td data-native-key="report-3-1723">{ui.text("report-3-1724", "667")}</td>
                              </tr>
                            )}
                            {ui.visible("report-3-1725") && (
                              <tr
                                data-native-key="report-3-1725"
                                onClick={(event) => ui.activate("report-3-1725", event)}
                              >
                                <td data-native-key="report-3-1726">
                                  {ui.text("report-3-1727", "Follow-up fixed")}
                                </td>
                                <td data-native-key="report-3-1728">{ui.text("report-3-1729", "569")}</td>
                              </tr>
                            )}
                            {ui.visible("report-3-1730") && (
                              <tr
                                data-native-key="report-3-1730"
                                onClick={(event) => ui.activate("report-3-1730", event)}
                              >
                                <td data-native-key="report-3-1731">
                                  {ui.text("report-3-1732", "Service check done")}
                                </td>
                                <td data-native-key="report-3-1733">{ui.text("report-3-1734", "430")}</td>
                              </tr>
                            )}
                            {ui.visible("report-3-1735") && (
                              <tr
                                data-native-key="report-3-1735"
                                onClick={(event) => ui.activate("report-3-1735", event)}
                              >
                                <td data-native-key="report-3-1736">
                                  {ui.text("report-3-1737", "Interested")}
                                </td>
                                <td data-native-key="report-3-1738">{ui.text("report-3-1739", "249")}</td>
                              </tr>
                            )}
                            {ui.visible("report-3-1740") && (
                              <tr
                                data-native-key="report-3-1740"
                                onClick={(event) => ui.activate("report-3-1740", event)}
                              >
                                <td data-native-key="report-3-1741">
                                  {ui.text("report-3-1742", "Decision maker away")}
                                </td>
                                <td data-native-key="report-3-1743">{ui.text("report-3-1744", "243")}</td>
                              </tr>
                            )}
                            {ui.visible("report-3-1745") && (
                              <tr
                                data-native-key="report-3-1745"
                                onClick={(event) => ui.activate("report-3-1745", event)}
                              >
                                <td data-native-key="report-3-1746">
                                  {ui.text("report-3-1747", "Complaint noted")}
                                </td>
                                <td data-native-key="report-3-1748">{ui.text("report-3-1749", "190")}</td>
                              </tr>
                            )}
                            {ui.visible("report-3-1750") && (
                              <tr
                                data-native-key="report-3-1750"
                                onClick={(event) => ui.activate("report-3-1750", event)}
                              >
                                <td data-native-key="report-3-1751">
                                  {ui.text("report-3-1752", "Not interested")}
                                </td>
                                <td data-native-key="report-3-1753">{ui.text("report-3-1754", "159")}</td>
                              </tr>
                            )}
                            {ui.visible("report-3-1755") && (
                              <tr
                                data-native-key="report-3-1755"
                                onClick={(event) => ui.activate("report-3-1755", event)}
                              >
                                <td data-native-key="report-3-1756">
                                  {ui.text("report-3-1757", "Asked for proposal")}
                                </td>
                                <td data-native-key="report-3-1758">{ui.text("report-3-1759", "131")}</td>
                              </tr>
                            )}
                            {ui.visible("report-3-1760") && (
                              <tr
                                data-native-key="report-3-1760"
                                onClick={(event) => ui.activate("report-3-1760", event)}
                              >
                                <td data-native-key="report-3-1761">
                                  {ui.text("report-3-1762", "Quote shared")}
                                </td>
                                <td data-native-key="report-3-1763">{ui.text("report-3-1764", "95")}</td>
                              </tr>
                            )}
                            {ui.visible("report-3-1765") && (
                              <tr
                                data-native-key="report-3-1765"
                                onClick={(event) => ui.activate("report-3-1765", event)}
                              >
                                <td data-native-key="report-3-1766">
                                  {ui.text("report-3-1767", "Trial agreed")}
                                </td>
                                <td data-native-key="report-3-1768">{ui.text("report-3-1769", "90")}</td>
                              </tr>
                            )}
                            {ui.visible("report-3-1770") && (
                              <tr
                                data-native-key="report-3-1770"
                                onClick={(event) => ui.activate("report-3-1770", event)}
                              >
                                <td data-native-key="report-3-1771">
                                  {ui.text("report-3-1772", "Price negotiated")}
                                </td>
                                <td data-native-key="report-3-1773">{ui.text("report-3-1774", "23")}</td>
                              </tr>
                            )}
                          </>,
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
                {ui.text("report-3-1775", "\n    ")}
                <div
                  className={ui.className("report-3-1776", "rc-card v11box")}
                  data-chart={"engineer"}
                  style={{}}
                  data-native-key="report-3-1776"
                  onClick={(event) => ui.activate("report-3-1776", event)}
                >
                  {ui.text("report-3-1777", "\n  ")}
                  <div
                    className={ui.className("report-3-1778", "rc-h v11h")}
                    aria-expanded={"true"}
                    tabIndex={"0"}
                    data-native-key="report-3-1778"
                    onClick={(event) => ui.fold("report-3-1778", event)}
                  >
                    <div data-native-key="report-3-1779">
                      <h4
                        data-native-key="report-3-1780"
                        onClick={(event) => ui.fold("report-3-1780", event)}
                      >
                        {ui.text("report-3-1781", "Visits by engineer")}
                        <span className={ui.className("report-3-1782", "mk")} data-native-key="report-3-1782">
                          {ui.text("report-3-1783", "6")}
                        </span>
                      </h4>
                      <div className={ui.className("report-3-1784", "sub")} data-native-key="report-3-1784">
                        {ui.text(
                          "report-3-1785",
                          "With the share of check-ins made inside the 200 m site radius",
                        )}
                      </div>
                    </div>
                    {ui.text("report-3-1786", "\n    ")}
                    <div
                      className={ui.className("report-3-1787", "rc-tools")}
                      data-native-key="report-3-1787"
                    >
                      <button
                        type={"button"}
                        data-view={"chart"}
                        className={ui.className("report-3-1788", "on")}
                        data-native-key="report-3-1788"
                        onClick={(event) => ui.activate("report-3-1788", event)}
                      >
                        {ui.text("report-3-1789", "Chart")}
                      </button>
                      <button
                        type={"button"}
                        data-view={"table"}
                        data-native-key="report-3-1790"
                        onClick={(event) => ui.activate("report-3-1790", event)}
                      >
                        {ui.text("report-3-1791", "Table")}
                      </button>
                      <button
                        type={"button"}
                        data-csv={""}
                        title={"Download this chart's data as CSV"}
                        data-native-key="report-3-1792"
                        onClick={(event) => ui.activate("report-3-1792", event)}
                      >
                        {ui.text("report-3-1793", "CSV")}
                      </button>
                    </div>
                    <button
                      type={"button"}
                      className={ui.className("report-3-1794", "v11chev")}
                      aria-label={"Fold or open this box"}
                      tabIndex={"-1"}
                      data-native-key="report-3-1794"
                      onClick={(event) => ui.activate("report-3-1794", event)}
                    ></button>
                  </div>
                  {ui.text("report-3-1795", "\n  ")}
                  <div className={ui.className("report-3-1796", "rc-plot")} data-native-key="report-3-1796">
                    <svg
                      viewBox={"0 0 560 186"}
                      width={"100%"}
                      role={"img"}
                      style={{ display: "block", overflow: "visible", fontFamily: "var(--font-body)" }}
                      data-native-key="report-3-1797"
                      onClick={(event) => ui.activate("report-3-1797", event)}
                    >
                      <g
                        className={ui.className("report-3-1798", "mk")}
                        tabIndex={"0"}
                        data-tv={"528"}
                        data-tn={"87 % of site check-ins inside the 200 m radius (432 of 495)"}
                        data-tt={"Akshay"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-3-1798"
                        onClick={(event) => ui.activate("report-3-1798", event)}
                      >
                        <rect
                          x={"0"}
                          y={"3"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-3-1799"
                        ></rect>
                        <text
                          x={"0"}
                          y={"20"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-3-1800"
                        >
                          {ui.text("report-3-1801", "Akshay")}
                        </text>
                        <path
                          d={"M130 6h101.60000000000001a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-101.60000000000001z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-3-1802"
                        ></path>
                        <text
                          x={"243.60000000000002"}
                          y={"20"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-3-1803"
                        >
                          {ui.text("report-3-1804", "528 visits")}
                        </text>
                        <text
                          x={"319.6"}
                          y={"20"}
                          fontSize={"10.5"}
                          fill={"#8A847C"}
                          textAnchor={"start"}
                          data-native-key="report-3-1805"
                        >
                          {ui.text("report-3-1806", "· 87 % of check-ins inside radius")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-3-1807", "mk")}
                        tabIndex={"0"}
                        data-tv={"519"}
                        data-tn={"90 % of site check-ins inside the 200 m radius (433 of 479)"}
                        data-tt={"Sneha Verma"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-3-1807"
                        onClick={(event) => ui.activate("report-3-1807", event)}
                      >
                        <rect
                          x={"0"}
                          y={"33"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-3-1808"
                        ></rect>
                        <text
                          x={"0"}
                          y={"50"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-3-1809"
                        >
                          {ui.text("report-3-1810", "Sneha Verma")}
                        </text>
                        <path
                          d={"M130 36h99.8a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-99.8z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-3-1811"
                        ></path>
                        <text
                          x={"241.8"}
                          y={"50"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-3-1812"
                        >
                          {ui.text("report-3-1813", "519 visits")}
                        </text>
                        <text
                          x={"317.8"}
                          y={"50"}
                          fontSize={"10.5"}
                          fill={"#8A847C"}
                          textAnchor={"start"}
                          data-native-key="report-3-1814"
                        >
                          {ui.text("report-3-1815", "· 90 % of check-ins inside radius")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-3-1816", "mk")}
                        tabIndex={"0"}
                        data-tv={"511"}
                        data-tn={"87 % of site check-ins inside the 200 m radius (401 of 462)"}
                        data-tt={"Ravi Kumar"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-3-1816"
                        onClick={(event) => ui.activate("report-3-1816", event)}
                      >
                        <rect
                          x={"0"}
                          y={"63"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-3-1817"
                        ></rect>
                        <text
                          x={"0"}
                          y={"80"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-3-1818"
                        >
                          {ui.text("report-3-1819", "Ravi Kumar")}
                        </text>
                        <path
                          d={"M130 66h98.2a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-98.2z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-3-1820"
                        ></path>
                        <text
                          x={"240.2"}
                          y={"80"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-3-1821"
                        >
                          {ui.text("report-3-1822", "511 visits")}
                        </text>
                        <text
                          x={"316.2"}
                          y={"80"}
                          fontSize={"10.5"}
                          fill={"#8A847C"}
                          textAnchor={"start"}
                          data-native-key="report-3-1823"
                        >
                          {ui.text("report-3-1824", "· 87 % of check-ins inside radius")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-3-1825", "mk")}
                        tabIndex={"0"}
                        data-tv={"507"}
                        data-tn={"85 % of site check-ins inside the 200 m radius (401 of 474)"}
                        data-tt={"Priya"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-3-1825"
                        onClick={(event) => ui.activate("report-3-1825", event)}
                      >
                        <rect
                          x={"0"}
                          y={"93"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-3-1826"
                        ></rect>
                        <text
                          x={"0"}
                          y={"110"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-3-1827"
                        >
                          {ui.text("report-3-1828", "Priya")}
                        </text>
                        <path
                          d={"M130 96h97.4a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-97.4z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-3-1829"
                        ></path>
                        <text
                          x={"239.4"}
                          y={"110"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-3-1830"
                        >
                          {ui.text("report-3-1831", "507 visits")}
                        </text>
                        <text
                          x={"315.4"}
                          y={"110"}
                          fontSize={"10.5"}
                          fill={"#8A847C"}
                          textAnchor={"start"}
                          data-native-key="report-3-1832"
                        >
                          {ui.text("report-3-1833", "· 85 % of check-ins inside radius")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-3-1834", "mk")}
                        tabIndex={"0"}
                        data-tv={"487"}
                        data-tn={"87 % of site check-ins inside the 200 m radius (398 of 456)"}
                        data-tt={"Amit Patil"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-3-1834"
                        onClick={(event) => ui.activate("report-3-1834", event)}
                      >
                        <rect
                          x={"0"}
                          y={"123"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-3-1835"
                        ></rect>
                        <text
                          x={"0"}
                          y={"140"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-3-1836"
                        >
                          {ui.text("report-3-1837", "Amit Patil")}
                        </text>
                        <path
                          d={"M130 126h93.39999999999999a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-93.39999999999999z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-3-1838"
                        ></path>
                        <text
                          x={"235.39999999999998"}
                          y={"140"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-3-1839"
                        >
                          {ui.text("report-3-1840", "487 visits")}
                        </text>
                        <text
                          x={"311.4"}
                          y={"140"}
                          fontSize={"10.5"}
                          fill={"#8A847C"}
                          textAnchor={"start"}
                          data-native-key="report-3-1841"
                        >
                          {ui.text("report-3-1842", "· 87 % of check-ins inside radius")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-3-1843", "mk")}
                        tabIndex={"0"}
                        data-tv={"294"}
                        data-tn={"86 % of site check-ins inside the 200 m radius (227 of 264)"}
                        data-tt={"Anil"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-3-1843"
                        onClick={(event) => ui.activate("report-3-1843", event)}
                      >
                        <rect
                          x={"0"}
                          y={"153"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-3-1844"
                        ></rect>
                        <text
                          x={"0"}
                          y={"170"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-3-1845"
                        >
                          {ui.text("report-3-1846", "Anil")}
                        </text>
                        <path
                          d={"M130 156h54.8a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-54.8z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-3-1847"
                        ></path>
                        <text
                          x={"196.8"}
                          y={"170"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-3-1848"
                        >
                          {ui.text("report-3-1849", "294 visits")}
                        </text>
                        <text
                          x={"272.8"}
                          y={"170"}
                          fontSize={"10.5"}
                          fill={"#8A847C"}
                          textAnchor={"start"}
                          data-native-key="report-3-1850"
                        >
                          {ui.text("report-3-1851", "· 86 % of check-ins inside radius")}
                        </text>
                      </g>
                    </svg>
                  </div>
                  <div
                    className={ui.className("report-3-1852", "rc-table")}
                    hidden={true}
                    data-native-key="report-3-1852"
                  >
                    <table data-native-key="report-3-1853">
                      <thead data-native-key="report-3-1854">
                        <tr
                          data-native-key="report-3-1855"
                          onClick={(event) => ui.activate("report-3-1855", event)}
                        >
                          <th
                            className={ui.className("report-3-1856", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Engineer"}
                            aria-sort={"none"}
                            data-native-key="report-3-1856"
                            onClick={(event) => ui.activate("report-3-1856", event)}
                          >
                            {ui.text("report-3-1857", "Engineer")}
                          </th>
                          <th
                            className={ui.className("report-3-1858", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Visits"}
                            aria-sort={"none"}
                            data-native-key="report-3-1858"
                            onClick={(event) => ui.activate("report-3-1858", event)}
                          >
                            {ui.text("report-3-1859", "Visits")}
                          </th>
                          <th
                            className={ui.className("report-3-1860", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Site check-ins inside 200 m"}
                            aria-sort={"none"}
                            data-native-key="report-3-1860"
                            onClick={(event) => ui.activate("report-3-1860", event)}
                          >
                            {ui.text("report-3-1861", "Site check-ins inside 200 m")}
                          </th>
                        </tr>
                      </thead>
                      <tbody data-native-key="report-3-1862">
                        {ui.rows(
                          "report-3-1862",
                          <>
                            {ui.visible("report-3-1863") && (
                              <tr
                                data-native-key="report-3-1863"
                                onClick={(event) => ui.activate("report-3-1863", event)}
                              >
                                <td data-native-key="report-3-1864">{ui.text("report-3-1865", "Akshay")}</td>
                                <td data-native-key="report-3-1866">{ui.text("report-3-1867", "528")}</td>
                                <td data-native-key="report-3-1868">
                                  {ui.text("report-3-1869", "87 % of check-ins inside radius")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-3-1870") && (
                              <tr
                                data-native-key="report-3-1870"
                                onClick={(event) => ui.activate("report-3-1870", event)}
                              >
                                <td data-native-key="report-3-1871">
                                  {ui.text("report-3-1872", "Sneha Verma")}
                                </td>
                                <td data-native-key="report-3-1873">{ui.text("report-3-1874", "519")}</td>
                                <td data-native-key="report-3-1875">
                                  {ui.text("report-3-1876", "90 % of check-ins inside radius")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-3-1877") && (
                              <tr
                                data-native-key="report-3-1877"
                                onClick={(event) => ui.activate("report-3-1877", event)}
                              >
                                <td data-native-key="report-3-1878">
                                  {ui.text("report-3-1879", "Ravi Kumar")}
                                </td>
                                <td data-native-key="report-3-1880">{ui.text("report-3-1881", "511")}</td>
                                <td data-native-key="report-3-1882">
                                  {ui.text("report-3-1883", "87 % of check-ins inside radius")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-3-1884") && (
                              <tr
                                data-native-key="report-3-1884"
                                onClick={(event) => ui.activate("report-3-1884", event)}
                              >
                                <td data-native-key="report-3-1885">{ui.text("report-3-1886", "Priya")}</td>
                                <td data-native-key="report-3-1887">{ui.text("report-3-1888", "507")}</td>
                                <td data-native-key="report-3-1889">
                                  {ui.text("report-3-1890", "85 % of check-ins inside radius")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-3-1891") && (
                              <tr
                                data-native-key="report-3-1891"
                                onClick={(event) => ui.activate("report-3-1891", event)}
                              >
                                <td data-native-key="report-3-1892">
                                  {ui.text("report-3-1893", "Amit Patil")}
                                </td>
                                <td data-native-key="report-3-1894">{ui.text("report-3-1895", "487")}</td>
                                <td data-native-key="report-3-1896">
                                  {ui.text("report-3-1897", "87 % of check-ins inside radius")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-3-1898") && (
                              <tr
                                data-native-key="report-3-1898"
                                onClick={(event) => ui.activate("report-3-1898", event)}
                              >
                                <td data-native-key="report-3-1899">{ui.text("report-3-1900", "Anil")}</td>
                                <td data-native-key="report-3-1901">{ui.text("report-3-1902", "294")}</td>
                                <td data-native-key="report-3-1903">
                                  {ui.text("report-3-1904", "86 % of check-ins inside radius")}
                                </td>
                              </tr>
                            )}
                          </>,
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
                {ui.text("report-3-1905", "\n    ")}
                <div
                  className={ui.className("report-3-1906", "rc-card v11box")}
                  data-chart={"heat"}
                  style={{}}
                  data-native-key="report-3-1906"
                  onClick={(event) => ui.activate("report-3-1906", event)}
                >
                  {ui.text("report-3-1907", "\n  ")}
                  <div
                    className={ui.className("report-3-1908", "rc-h v11h")}
                    aria-expanded={"true"}
                    tabIndex={"0"}
                    data-native-key="report-3-1908"
                    onClick={(event) => ui.fold("report-3-1908", event)}
                  >
                    <div data-native-key="report-3-1909">
                      <h4
                        data-native-key="report-3-1910"
                        onClick={(event) => ui.fold("report-3-1910", event)}
                      >
                        {ui.text("report-3-1911", "When visits happen")}
                        <span className={ui.className("report-3-1912", "mk")} data-native-key="report-3-1912">
                          {ui.text("report-3-1913", "6")}
                        </span>
                      </h4>
                      <div className={ui.className("report-3-1914", "sub")} data-native-key="report-3-1914">
                        {ui.text("report-3-1915", "Visits by weekday and time of day")}
                      </div>
                    </div>
                    {ui.text("report-3-1916", "\n    ")}
                    <div
                      className={ui.className("report-3-1917", "rc-tools")}
                      data-native-key="report-3-1917"
                    >
                      <button
                        type={"button"}
                        data-view={"chart"}
                        className={ui.className("report-3-1918", "on")}
                        data-native-key="report-3-1918"
                        onClick={(event) => ui.activate("report-3-1918", event)}
                      >
                        {ui.text("report-3-1919", "Chart")}
                      </button>
                      <button
                        type={"button"}
                        data-view={"table"}
                        data-native-key="report-3-1920"
                        onClick={(event) => ui.activate("report-3-1920", event)}
                      >
                        {ui.text("report-3-1921", "Table")}
                      </button>
                      <button
                        type={"button"}
                        data-csv={""}
                        title={"Download this chart's data as CSV"}
                        data-native-key="report-3-1922"
                        onClick={(event) => ui.activate("report-3-1922", event)}
                      >
                        {ui.text("report-3-1923", "CSV")}
                      </button>
                    </div>
                    <button
                      type={"button"}
                      className={ui.className("report-3-1924", "v11chev")}
                      aria-label={"Fold or open this box"}
                      tabIndex={"-1"}
                      data-native-key="report-3-1924"
                      onClick={(event) => ui.activate("report-3-1924", event)}
                    ></button>
                  </div>
                  {ui.text("report-3-1925", "\n  ")}
                  <div className={ui.className("report-3-1926", "rc-plot")} data-native-key="report-3-1926">
                    <svg
                      viewBox={"0 0 560 220"}
                      width={"100%"}
                      role={"img"}
                      style={{ display: "block", overflow: "visible", fontFamily: "var(--font-body)" }}
                      data-native-key="report-3-1927"
                      onClick={(event) => ui.activate("report-3-1927", event)}
                    >
                      <text
                        x={"95.6"}
                        y={"12"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-3-1928"
                      >
                        {ui.text("report-3-1929", "8–10")}
                      </text>
                      <text
                        x={"198.79999999999998"}
                        y={"12"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-3-1930"
                      >
                        {ui.text("report-3-1931", "10–12")}
                      </text>
                      <text
                        x={"302"}
                        y={"12"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-3-1932"
                      >
                        {ui.text("report-3-1933", "12–2")}
                      </text>
                      <text
                        x={"405.20000000000005"}
                        y={"12"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-3-1934"
                      >
                        {ui.text("report-3-1935", "2–4")}
                      </text>
                      <text
                        x={"508.40000000000003"}
                        y={"12"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-3-1936"
                      >
                        {ui.text("report-3-1937", "4–6")}
                      </text>
                      <text
                        x={"0"}
                        y={"42"}
                        fontSize={"11.5"}
                        fill={"#1F2421"}
                        textAnchor={"start"}
                        data-native-key="report-3-1938"
                      >
                        {ui.text("report-3-1939", "Mon")}
                      </text>
                      <g
                        className={ui.className("report-3-1940", "mk")}
                        tabIndex={"0"}
                        data-tv={"30 visits"}
                        data-tn={"8–10 h"}
                        data-tt={"Mon"}
                        data-tc={"#c3dccf"}
                        data-native-key="report-3-1940"
                        onClick={(event) => ui.activate("report-3-1940", event)}
                      >
                        <rect
                          x={"45"}
                          y={"23"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#c3dccf"}
                          data-native-key="report-3-1941"
                        ></rect>
                        <text
                          x={"95.6"}
                          y={"42"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-3-1942"
                        >
                          {ui.text("report-3-1943", "30")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-3-1944", "mk")}
                        tabIndex={"0"}
                        data-tv={"237 visits"}
                        data-tn={"10–12 h"}
                        data-tt={"Mon"}
                        data-tc={"#0f3d27"}
                        data-native-key="report-3-1944"
                        onClick={(event) => ui.activate("report-3-1944", event)}
                      >
                        <rect
                          x={"148.2"}
                          y={"23"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#0f3d27"}
                          data-native-key="report-3-1945"
                        ></rect>
                        <text
                          x={"198.79999999999998"}
                          y={"42"}
                          fontSize={"11"}
                          fill={"#fff"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-3-1946"
                        >
                          {ui.text("report-3-1947", "237")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-3-1948", "mk")}
                        tabIndex={"0"}
                        data-tv={"150 visits"}
                        data-tn={"12–2 h"}
                        data-tt={"Mon"}
                        data-tc={"#3f8663"}
                        data-native-key="report-3-1948"
                        onClick={(event) => ui.activate("report-3-1948", event)}
                      >
                        <rect
                          x={"251.4"}
                          y={"23"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#3f8663"}
                          data-native-key="report-3-1949"
                        ></rect>
                        <text
                          x={"302"}
                          y={"42"}
                          fontSize={"11"}
                          fill={"#fff"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-3-1950"
                        >
                          {ui.text("report-3-1951", "150")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-3-1952", "mk")}
                        tabIndex={"0"}
                        data-tv={"69 visits"}
                        data-tn={"2–4 h"}
                        data-tt={"Mon"}
                        data-tc={"#98c2ab"}
                        data-native-key="report-3-1952"
                        onClick={(event) => ui.activate("report-3-1952", event)}
                      >
                        <rect
                          x={"354.6"}
                          y={"23"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#98c2ab"}
                          data-native-key="report-3-1953"
                        ></rect>
                        <text
                          x={"405.20000000000005"}
                          y={"42"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-3-1954"
                        >
                          {ui.text("report-3-1955", "69")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-3-1956", "mk")}
                        tabIndex={"0"}
                        data-tv={"0 visits"}
                        data-tn={"4–6 h"}
                        data-tt={"Mon"}
                        data-tc={"#e6efea"}
                        data-native-key="report-3-1956"
                        onClick={(event) => ui.activate("report-3-1956", event)}
                      >
                        <rect
                          x={"457.8"}
                          y={"23"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#e6efea"}
                          data-native-key="report-3-1957"
                        ></rect>
                        <text
                          x={"508.40000000000003"}
                          y={"42"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-3-1958"
                        >
                          {ui.text("report-3-1959", "0")}
                        </text>
                      </g>
                      <text
                        x={"0"}
                        y={"74"}
                        fontSize={"11.5"}
                        fill={"#1F2421"}
                        textAnchor={"start"}
                        data-native-key="report-3-1960"
                      >
                        {ui.text("report-3-1961", "Tue")}
                      </text>
                      <g
                        className={ui.className("report-3-1962", "mk")}
                        tabIndex={"0"}
                        data-tv={"25 visits"}
                        data-tn={"8–10 h"}
                        data-tt={"Tue"}
                        data-tc={"#c3dccf"}
                        data-native-key="report-3-1962"
                        onClick={(event) => ui.activate("report-3-1962", event)}
                      >
                        <rect
                          x={"45"}
                          y={"55"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#c3dccf"}
                          data-native-key="report-3-1963"
                        ></rect>
                        <text
                          x={"95.6"}
                          y={"74"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-3-1964"
                        >
                          {ui.text("report-3-1965", "25")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-3-1966", "mk")}
                        tabIndex={"0"}
                        data-tv={"236 visits"}
                        data-tn={"10–12 h"}
                        data-tt={"Tue"}
                        data-tc={"#0f3d27"}
                        data-native-key="report-3-1966"
                        onClick={(event) => ui.activate("report-3-1966", event)}
                      >
                        <rect
                          x={"148.2"}
                          y={"55"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#0f3d27"}
                          data-native-key="report-3-1967"
                        ></rect>
                        <text
                          x={"198.79999999999998"}
                          y={"74"}
                          fontSize={"11"}
                          fill={"#fff"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-3-1968"
                        >
                          {ui.text("report-3-1969", "236")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-3-1970", "mk")}
                        tabIndex={"0"}
                        data-tv={"148 visits"}
                        data-tn={"12–2 h"}
                        data-tt={"Tue"}
                        data-tc={"#3f8663"}
                        data-native-key="report-3-1970"
                        onClick={(event) => ui.activate("report-3-1970", event)}
                      >
                        <rect
                          x={"251.4"}
                          y={"55"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#3f8663"}
                          data-native-key="report-3-1971"
                        ></rect>
                        <text
                          x={"302"}
                          y={"74"}
                          fontSize={"11"}
                          fill={"#fff"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-3-1972"
                        >
                          {ui.text("report-3-1973", "148")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-3-1974", "mk")}
                        tabIndex={"0"}
                        data-tv={"58 visits"}
                        data-tn={"2–4 h"}
                        data-tt={"Tue"}
                        data-tc={"#98c2ab"}
                        data-native-key="report-3-1974"
                        onClick={(event) => ui.activate("report-3-1974", event)}
                      >
                        <rect
                          x={"354.6"}
                          y={"55"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#98c2ab"}
                          data-native-key="report-3-1975"
                        ></rect>
                        <text
                          x={"405.20000000000005"}
                          y={"74"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-3-1976"
                        >
                          {ui.text("report-3-1977", "58")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-3-1978", "mk")}
                        tabIndex={"0"}
                        data-tv={"1 visits"}
                        data-tn={"4–6 h"}
                        data-tt={"Tue"}
                        data-tc={"#c3dccf"}
                        data-native-key="report-3-1978"
                        onClick={(event) => ui.activate("report-3-1978", event)}
                      >
                        <rect
                          x={"457.8"}
                          y={"55"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#c3dccf"}
                          data-native-key="report-3-1979"
                        ></rect>
                        <text
                          x={"508.40000000000003"}
                          y={"74"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-3-1980"
                        >
                          {ui.text("report-3-1981", "1")}
                        </text>
                      </g>
                      <text
                        x={"0"}
                        y={"106"}
                        fontSize={"11.5"}
                        fill={"#1F2421"}
                        textAnchor={"start"}
                        data-native-key="report-3-1982"
                      >
                        {ui.text("report-3-1983", "Wed")}
                      </text>
                      <g
                        className={ui.className("report-3-1984", "mk")}
                        tabIndex={"0"}
                        data-tv={"28 visits"}
                        data-tn={"8–10 h"}
                        data-tt={"Wed"}
                        data-tc={"#c3dccf"}
                        data-native-key="report-3-1984"
                        onClick={(event) => ui.activate("report-3-1984", event)}
                      >
                        <rect
                          x={"45"}
                          y={"87"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#c3dccf"}
                          data-native-key="report-3-1985"
                        ></rect>
                        <text
                          x={"95.6"}
                          y={"106"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-3-1986"
                        >
                          {ui.text("report-3-1987", "28")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-3-1988", "mk")}
                        tabIndex={"0"}
                        data-tv={"235 visits"}
                        data-tn={"10–12 h"}
                        data-tt={"Wed"}
                        data-tc={"#0f3d27"}
                        data-native-key="report-3-1988"
                        onClick={(event) => ui.activate("report-3-1988", event)}
                      >
                        <rect
                          x={"148.2"}
                          y={"87"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#0f3d27"}
                          data-native-key="report-3-1989"
                        ></rect>
                        <text
                          x={"198.79999999999998"}
                          y={"106"}
                          fontSize={"11"}
                          fill={"#fff"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-3-1990"
                        >
                          {ui.text("report-3-1991", "235")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-3-1992", "mk")}
                        tabIndex={"0"}
                        data-tv={"153 visits"}
                        data-tn={"12–2 h"}
                        data-tt={"Wed"}
                        data-tc={"#3f8663"}
                        data-native-key="report-3-1992"
                        onClick={(event) => ui.activate("report-3-1992", event)}
                      >
                        <rect
                          x={"251.4"}
                          y={"87"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#3f8663"}
                          data-native-key="report-3-1993"
                        ></rect>
                        <text
                          x={"302"}
                          y={"106"}
                          fontSize={"11"}
                          fill={"#fff"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-3-1994"
                        >
                          {ui.text("report-3-1995", "153")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-3-1996", "mk")}
                        tabIndex={"0"}
                        data-tv={"63 visits"}
                        data-tn={"2–4 h"}
                        data-tt={"Wed"}
                        data-tc={"#98c2ab"}
                        data-native-key="report-3-1996"
                        onClick={(event) => ui.activate("report-3-1996", event)}
                      >
                        <rect
                          x={"354.6"}
                          y={"87"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#98c2ab"}
                          data-native-key="report-3-1997"
                        ></rect>
                        <text
                          x={"405.20000000000005"}
                          y={"106"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-3-1998"
                        >
                          {ui.text("report-3-1999", "63")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-3-2000", "mk")}
                        tabIndex={"0"}
                        data-tv={"0 visits"}
                        data-tn={"4–6 h"}
                        data-tt={"Wed"}
                        data-tc={"#e6efea"}
                        data-native-key="report-3-2000"
                        onClick={(event) => ui.activate("report-3-2000", event)}
                      >
                        <rect
                          x={"457.8"}
                          y={"87"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#e6efea"}
                          data-native-key="report-3-2001"
                        ></rect>
                        <text
                          x={"508.40000000000003"}
                          y={"106"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-3-2002"
                        >
                          {ui.text("report-3-2003", "0")}
                        </text>
                      </g>
                      <text
                        x={"0"}
                        y={"138"}
                        fontSize={"11.5"}
                        fill={"#1F2421"}
                        textAnchor={"start"}
                        data-native-key="report-3-2004"
                      >
                        {ui.text("report-3-2005", "Thu")}
                      </text>
                      <g
                        className={ui.className("report-3-2006", "mk")}
                        tabIndex={"0"}
                        data-tv={"28 visits"}
                        data-tn={"8–10 h"}
                        data-tt={"Thu"}
                        data-tc={"#c3dccf"}
                        data-native-key="report-3-2006"
                        onClick={(event) => ui.activate("report-3-2006", event)}
                      >
                        <rect
                          x={"45"}
                          y={"119"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#c3dccf"}
                          data-native-key="report-3-2007"
                        ></rect>
                        <text
                          x={"95.6"}
                          y={"138"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-3-2008"
                        >
                          {ui.text("report-3-2009", "28")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-3-2010", "mk")}
                        tabIndex={"0"}
                        data-tv={"232 visits"}
                        data-tn={"10–12 h"}
                        data-tt={"Thu"}
                        data-tc={"#0f3d27"}
                        data-native-key="report-3-2010"
                        onClick={(event) => ui.activate("report-3-2010", event)}
                      >
                        <rect
                          x={"148.2"}
                          y={"119"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#0f3d27"}
                          data-native-key="report-3-2011"
                        ></rect>
                        <text
                          x={"198.79999999999998"}
                          y={"138"}
                          fontSize={"11"}
                          fill={"#fff"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-3-2012"
                        >
                          {ui.text("report-3-2013", "232")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-3-2014", "mk")}
                        tabIndex={"0"}
                        data-tv={"147 visits"}
                        data-tn={"12–2 h"}
                        data-tt={"Thu"}
                        data-tc={"#3f8663"}
                        data-native-key="report-3-2014"
                        onClick={(event) => ui.activate("report-3-2014", event)}
                      >
                        <rect
                          x={"251.4"}
                          y={"119"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#3f8663"}
                          data-native-key="report-3-2015"
                        ></rect>
                        <text
                          x={"302"}
                          y={"138"}
                          fontSize={"11"}
                          fill={"#fff"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-3-2016"
                        >
                          {ui.text("report-3-2017", "147")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-3-2018", "mk")}
                        tabIndex={"0"}
                        data-tv={"68 visits"}
                        data-tn={"2–4 h"}
                        data-tt={"Thu"}
                        data-tc={"#98c2ab"}
                        data-native-key="report-3-2018"
                        onClick={(event) => ui.activate("report-3-2018", event)}
                      >
                        <rect
                          x={"354.6"}
                          y={"119"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#98c2ab"}
                          data-native-key="report-3-2019"
                        ></rect>
                        <text
                          x={"405.20000000000005"}
                          y={"138"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-3-2020"
                        >
                          {ui.text("report-3-2021", "68")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-3-2022", "mk")}
                        tabIndex={"0"}
                        data-tv={"0 visits"}
                        data-tn={"4–6 h"}
                        data-tt={"Thu"}
                        data-tc={"#e6efea"}
                        data-native-key="report-3-2022"
                        onClick={(event) => ui.activate("report-3-2022", event)}
                      >
                        <rect
                          x={"457.8"}
                          y={"119"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#e6efea"}
                          data-native-key="report-3-2023"
                        ></rect>
                        <text
                          x={"508.40000000000003"}
                          y={"138"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-3-2024"
                        >
                          {ui.text("report-3-2025", "0")}
                        </text>
                      </g>
                      <text
                        x={"0"}
                        y={"170"}
                        fontSize={"11.5"}
                        fill={"#1F2421"}
                        textAnchor={"start"}
                        data-native-key="report-3-2026"
                      >
                        {ui.text("report-3-2027", "Fri")}
                      </text>
                      <g
                        className={ui.className("report-3-2028", "mk")}
                        tabIndex={"0"}
                        data-tv={"18 visits"}
                        data-tn={"8–10 h"}
                        data-tt={"Fri"}
                        data-tc={"#c3dccf"}
                        data-native-key="report-3-2028"
                        onClick={(event) => ui.activate("report-3-2028", event)}
                      >
                        <rect
                          x={"45"}
                          y={"151"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#c3dccf"}
                          data-native-key="report-3-2029"
                        ></rect>
                        <text
                          x={"95.6"}
                          y={"170"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-3-2030"
                        >
                          {ui.text("report-3-2031", "18")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-3-2032", "mk")}
                        tabIndex={"0"}
                        data-tv={"238 visits"}
                        data-tn={"10–12 h"}
                        data-tt={"Fri"}
                        data-tc={"#0f3d27"}
                        data-native-key="report-3-2032"
                        onClick={(event) => ui.activate("report-3-2032", event)}
                      >
                        <rect
                          x={"148.2"}
                          y={"151"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#0f3d27"}
                          data-native-key="report-3-2033"
                        ></rect>
                        <text
                          x={"198.79999999999998"}
                          y={"170"}
                          fontSize={"11"}
                          fill={"#fff"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-3-2034"
                        >
                          {ui.text("report-3-2035", "238")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-3-2036", "mk")}
                        tabIndex={"0"}
                        data-tv={"150 visits"}
                        data-tn={"12–2 h"}
                        data-tt={"Fri"}
                        data-tc={"#3f8663"}
                        data-native-key="report-3-2036"
                        onClick={(event) => ui.activate("report-3-2036", event)}
                      >
                        <rect
                          x={"251.4"}
                          y={"151"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#3f8663"}
                          data-native-key="report-3-2037"
                        ></rect>
                        <text
                          x={"302"}
                          y={"170"}
                          fontSize={"11"}
                          fill={"#fff"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-3-2038"
                        >
                          {ui.text("report-3-2039", "150")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-3-2040", "mk")}
                        tabIndex={"0"}
                        data-tv={"68 visits"}
                        data-tn={"2–4 h"}
                        data-tt={"Fri"}
                        data-tc={"#98c2ab"}
                        data-native-key="report-3-2040"
                        onClick={(event) => ui.activate("report-3-2040", event)}
                      >
                        <rect
                          x={"354.6"}
                          y={"151"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#98c2ab"}
                          data-native-key="report-3-2041"
                        ></rect>
                        <text
                          x={"405.20000000000005"}
                          y={"170"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-3-2042"
                        >
                          {ui.text("report-3-2043", "68")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-3-2044", "mk")}
                        tabIndex={"0"}
                        data-tv={"0 visits"}
                        data-tn={"4–6 h"}
                        data-tt={"Fri"}
                        data-tc={"#e6efea"}
                        data-native-key="report-3-2044"
                        onClick={(event) => ui.activate("report-3-2044", event)}
                      >
                        <rect
                          x={"457.8"}
                          y={"151"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#e6efea"}
                          data-native-key="report-3-2045"
                        ></rect>
                        <text
                          x={"508.40000000000003"}
                          y={"170"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-3-2046"
                        >
                          {ui.text("report-3-2047", "0")}
                        </text>
                      </g>
                      <text
                        x={"0"}
                        y={"202"}
                        fontSize={"11.5"}
                        fill={"#1F2421"}
                        textAnchor={"start"}
                        data-native-key="report-3-2048"
                      >
                        {ui.text("report-3-2049", "Sat")}
                      </text>
                      <g
                        className={ui.className("report-3-2050", "mk")}
                        tabIndex={"0"}
                        data-tv={"19 visits"}
                        data-tn={"8–10 h"}
                        data-tt={"Sat"}
                        data-tc={"#c3dccf"}
                        data-native-key="report-3-2050"
                        onClick={(event) => ui.activate("report-3-2050", event)}
                      >
                        <rect
                          x={"45"}
                          y={"183"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#c3dccf"}
                          data-native-key="report-3-2051"
                        ></rect>
                        <text
                          x={"95.6"}
                          y={"202"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-3-2052"
                        >
                          {ui.text("report-3-2053", "19")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-3-2054", "mk")}
                        tabIndex={"0"}
                        data-tv={"236 visits"}
                        data-tn={"10–12 h"}
                        data-tt={"Sat"}
                        data-tc={"#0f3d27"}
                        data-native-key="report-3-2054"
                        onClick={(event) => ui.activate("report-3-2054", event)}
                      >
                        <rect
                          x={"148.2"}
                          y={"183"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#0f3d27"}
                          data-native-key="report-3-2055"
                        ></rect>
                        <text
                          x={"198.79999999999998"}
                          y={"202"}
                          fontSize={"11"}
                          fill={"#fff"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-3-2056"
                        >
                          {ui.text("report-3-2057", "236")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-3-2058", "mk")}
                        tabIndex={"0"}
                        data-tv={"149 visits"}
                        data-tn={"12–2 h"}
                        data-tt={"Sat"}
                        data-tc={"#3f8663"}
                        data-native-key="report-3-2058"
                        onClick={(event) => ui.activate("report-3-2058", event)}
                      >
                        <rect
                          x={"251.4"}
                          y={"183"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#3f8663"}
                          data-native-key="report-3-2059"
                        ></rect>
                        <text
                          x={"302"}
                          y={"202"}
                          fontSize={"11"}
                          fill={"#fff"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-3-2060"
                        >
                          {ui.text("report-3-2061", "149")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-3-2062", "mk")}
                        tabIndex={"0"}
                        data-tv={"60 visits"}
                        data-tn={"2–4 h"}
                        data-tt={"Sat"}
                        data-tc={"#98c2ab"}
                        data-native-key="report-3-2062"
                        onClick={(event) => ui.activate("report-3-2062", event)}
                      >
                        <rect
                          x={"354.6"}
                          y={"183"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#98c2ab"}
                          data-native-key="report-3-2063"
                        ></rect>
                        <text
                          x={"405.20000000000005"}
                          y={"202"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-3-2064"
                        >
                          {ui.text("report-3-2065", "60")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-3-2066", "mk")}
                        tabIndex={"0"}
                        data-tv={"0 visits"}
                        data-tn={"4–6 h"}
                        data-tt={"Sat"}
                        data-tc={"#e6efea"}
                        data-native-key="report-3-2066"
                        onClick={(event) => ui.activate("report-3-2066", event)}
                      >
                        <rect
                          x={"457.8"}
                          y={"183"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#e6efea"}
                          data-native-key="report-3-2067"
                        ></rect>
                        <text
                          x={"508.40000000000003"}
                          y={"202"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-3-2068"
                        >
                          {ui.text("report-3-2069", "0")}
                        </text>
                      </g>
                    </svg>
                    <div
                      className={ui.className("report-3-2070", "rc-scale")}
                      data-native-key="report-3-2070"
                    >
                      <span data-native-key="report-3-2071">{ui.text("report-3-2072", "fewer")}</span>
                      <i style={{ background: "#e6efea" }} data-native-key="report-3-2073"></i>
                      <i style={{ background: "#c3dccf" }} data-native-key="report-3-2074"></i>
                      <i style={{ background: "#98c2ab" }} data-native-key="report-3-2075"></i>
                      <i style={{ background: "#6ba587" }} data-native-key="report-3-2076"></i>
                      <i style={{ background: "#3f8663" }} data-native-key="report-3-2077"></i>
                      <i style={{ background: "#1b5e3f" }} data-native-key="report-3-2078"></i>
                      <i style={{ background: "#0f3d27" }} data-native-key="report-3-2079"></i>
                      <span data-native-key="report-3-2080">{ui.text("report-3-2081", "more visits")}</span>
                    </div>
                  </div>
                  <div
                    className={ui.className("report-3-2082", "rc-table")}
                    hidden={true}
                    data-native-key="report-3-2082"
                  >
                    <table data-native-key="report-3-2083">
                      <thead data-native-key="report-3-2084">
                        <tr
                          data-native-key="report-3-2085"
                          onClick={(event) => ui.activate("report-3-2085", event)}
                        >
                          <th
                            className={ui.className("report-3-2086", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Day"}
                            aria-sort={"none"}
                            data-native-key="report-3-2086"
                            onClick={(event) => ui.activate("report-3-2086", event)}
                          >
                            {ui.text("report-3-2087", "Day")}
                          </th>
                          <th
                            className={ui.className("report-3-2088", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by 8–10 h"}
                            aria-sort={"none"}
                            data-native-key="report-3-2088"
                            onClick={(event) => ui.activate("report-3-2088", event)}
                          >
                            {ui.text("report-3-2089", "8–10 h")}
                          </th>
                          <th
                            className={ui.className("report-3-2090", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by 10–12 h"}
                            aria-sort={"none"}
                            data-native-key="report-3-2090"
                            onClick={(event) => ui.activate("report-3-2090", event)}
                          >
                            {ui.text("report-3-2091", "10–12 h")}
                          </th>
                          <th
                            className={ui.className("report-3-2092", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by 12–2 h"}
                            aria-sort={"none"}
                            data-native-key="report-3-2092"
                            onClick={(event) => ui.activate("report-3-2092", event)}
                          >
                            {ui.text("report-3-2093", "12–2 h")}
                          </th>
                          <th
                            className={ui.className("report-3-2094", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by 2–4 h"}
                            aria-sort={"none"}
                            data-native-key="report-3-2094"
                            onClick={(event) => ui.activate("report-3-2094", event)}
                          >
                            {ui.text("report-3-2095", "2–4 h")}
                          </th>
                          <th
                            className={ui.className("report-3-2096", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by 4–6 h"}
                            aria-sort={"none"}
                            data-native-key="report-3-2096"
                            onClick={(event) => ui.activate("report-3-2096", event)}
                          >
                            {ui.text("report-3-2097", "4–6 h")}
                          </th>
                        </tr>
                      </thead>
                      <tbody data-native-key="report-3-2098">
                        {ui.rows(
                          "report-3-2098",
                          <>
                            {ui.visible("report-3-2099") && (
                              <tr
                                data-native-key="report-3-2099"
                                onClick={(event) => ui.activate("report-3-2099", event)}
                              >
                                <td data-native-key="report-3-2100">{ui.text("report-3-2101", "Mon")}</td>
                                <td data-native-key="report-3-2102">{ui.text("report-3-2103", "30")}</td>
                                <td data-native-key="report-3-2104">{ui.text("report-3-2105", "237")}</td>
                                <td data-native-key="report-3-2106">{ui.text("report-3-2107", "150")}</td>
                                <td data-native-key="report-3-2108">{ui.text("report-3-2109", "69")}</td>
                                <td data-native-key="report-3-2110">{ui.text("report-3-2111", "0")}</td>
                              </tr>
                            )}
                            {ui.visible("report-3-2112") && (
                              <tr
                                data-native-key="report-3-2112"
                                onClick={(event) => ui.activate("report-3-2112", event)}
                              >
                                <td data-native-key="report-3-2113">{ui.text("report-3-2114", "Tue")}</td>
                                <td data-native-key="report-3-2115">{ui.text("report-3-2116", "25")}</td>
                                <td data-native-key="report-3-2117">{ui.text("report-3-2118", "236")}</td>
                                <td data-native-key="report-3-2119">{ui.text("report-3-2120", "148")}</td>
                                <td data-native-key="report-3-2121">{ui.text("report-3-2122", "58")}</td>
                                <td data-native-key="report-3-2123">{ui.text("report-3-2124", "1")}</td>
                              </tr>
                            )}
                            {ui.visible("report-3-2125") && (
                              <tr
                                data-native-key="report-3-2125"
                                onClick={(event) => ui.activate("report-3-2125", event)}
                              >
                                <td data-native-key="report-3-2126">{ui.text("report-3-2127", "Wed")}</td>
                                <td data-native-key="report-3-2128">{ui.text("report-3-2129", "28")}</td>
                                <td data-native-key="report-3-2130">{ui.text("report-3-2131", "235")}</td>
                                <td data-native-key="report-3-2132">{ui.text("report-3-2133", "153")}</td>
                                <td data-native-key="report-3-2134">{ui.text("report-3-2135", "63")}</td>
                                <td data-native-key="report-3-2136">{ui.text("report-3-2137", "0")}</td>
                              </tr>
                            )}
                            {ui.visible("report-3-2138") && (
                              <tr
                                data-native-key="report-3-2138"
                                onClick={(event) => ui.activate("report-3-2138", event)}
                              >
                                <td data-native-key="report-3-2139">{ui.text("report-3-2140", "Thu")}</td>
                                <td data-native-key="report-3-2141">{ui.text("report-3-2142", "28")}</td>
                                <td data-native-key="report-3-2143">{ui.text("report-3-2144", "232")}</td>
                                <td data-native-key="report-3-2145">{ui.text("report-3-2146", "147")}</td>
                                <td data-native-key="report-3-2147">{ui.text("report-3-2148", "68")}</td>
                                <td data-native-key="report-3-2149">{ui.text("report-3-2150", "0")}</td>
                              </tr>
                            )}
                            {ui.visible("report-3-2151") && (
                              <tr
                                data-native-key="report-3-2151"
                                onClick={(event) => ui.activate("report-3-2151", event)}
                              >
                                <td data-native-key="report-3-2152">{ui.text("report-3-2153", "Fri")}</td>
                                <td data-native-key="report-3-2154">{ui.text("report-3-2155", "18")}</td>
                                <td data-native-key="report-3-2156">{ui.text("report-3-2157", "238")}</td>
                                <td data-native-key="report-3-2158">{ui.text("report-3-2159", "150")}</td>
                                <td data-native-key="report-3-2160">{ui.text("report-3-2161", "68")}</td>
                                <td data-native-key="report-3-2162">{ui.text("report-3-2163", "0")}</td>
                              </tr>
                            )}
                            {ui.visible("report-3-2164") && (
                              <tr
                                data-native-key="report-3-2164"
                                onClick={(event) => ui.activate("report-3-2164", event)}
                              >
                                <td data-native-key="report-3-2165">{ui.text("report-3-2166", "Sat")}</td>
                                <td data-native-key="report-3-2167">{ui.text("report-3-2168", "19")}</td>
                                <td data-native-key="report-3-2169">{ui.text("report-3-2170", "236")}</td>
                                <td data-native-key="report-3-2171">{ui.text("report-3-2172", "149")}</td>
                                <td data-native-key="report-3-2173">{ui.text("report-3-2174", "60")}</td>
                                <td data-native-key="report-3-2175">{ui.text("report-3-2176", "0")}</td>
                              </tr>
                            )}
                          </>,
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
                {ui.text("report-3-2177", "\n  ")}
              </div>
              {ui.text("report-3-2178", "\n\n  ")}
              <div
                className={ui.className("report-3-2179", "rc-sec v11box")}
                data-rvd={""}
                style={{ display: "none" }}
                data-native-key="report-3-2179"
                onClick={(event) => ui.activate("report-3-2179", event)}
              >
                <h3
                  className={ui.className("report-3-2180", "v11h")}
                  aria-expanded={"true"}
                  tabIndex={"0"}
                  data-native-key="report-3-2180"
                  onClick={(event) => ui.fold("report-3-2180", event)}
                >
                  {ui.text("report-3-2181", "Vendors & procurement")}
                  <button
                    type={"button"}
                    className={ui.className("report-3-2182", "v11chev")}
                    aria-label={"Fold or open this box"}
                    tabIndex={"-1"}
                    data-native-key="report-3-2182"
                    onClick={(event) => ui.activate("report-3-2182", event)}
                  ></button>
                </h3>
                <span data-native-key="report-3-2183">{ui.text("report-3-2184", "The Vendors module")}</span>
              </div>
              {ui.text("report-3-2185", "\n  ")}
              <div
                className={ui.className("report-3-2186", "rc-grid")}
                data-rvd={""}
                style={{ display: "none" }}
                data-native-key="report-3-2186"
                onClick={(event) => ui.activate("report-3-2186", event)}
              >
                {ui.text("report-3-2187", "\n    ")}
                <div
                  className={ui.className("report-3-2188", "rc-card v11box")}
                  data-chart={"vcat"}
                  style={{}}
                  data-native-key="report-3-2188"
                  onClick={(event) => ui.activate("report-3-2188", event)}
                >
                  {ui.text("report-3-2189", "\n  ")}
                  <div
                    className={ui.className("report-3-2190", "rc-h v11h")}
                    aria-expanded={"true"}
                    tabIndex={"0"}
                    data-native-key="report-3-2190"
                    onClick={(event) => ui.fold("report-3-2190", event)}
                  >
                    <div data-native-key="report-3-2191">
                      <h4
                        data-native-key="report-3-2192"
                        onClick={(event) => ui.fold("report-3-2192", event)}
                      >
                        {ui.text("report-3-2193", "Vendors by item category")}
                        <span className={ui.className("report-3-2194", "mk")} data-native-key="report-3-2194">
                          {ui.text("report-3-2195", "7")}
                        </span>
                      </h4>
                      <div className={ui.className("report-3-2196", "sub")} data-native-key="report-3-2196">
                        {ui.text("report-3-2197", "Active vendors that supply each category — top 10")}
                      </div>
                    </div>
                    {ui.text("report-3-2198", "\n    ")}
                    <div
                      className={ui.className("report-3-2199", "rc-tools")}
                      data-native-key="report-3-2199"
                    >
                      <button
                        type={"button"}
                        data-view={"chart"}
                        className={ui.className("report-3-2200", "on")}
                        data-native-key="report-3-2200"
                        onClick={(event) => ui.activate("report-3-2200", event)}
                      >
                        {ui.text("report-3-2201", "Chart")}
                      </button>
                      <button
                        type={"button"}
                        data-view={"table"}
                        data-native-key="report-3-2202"
                        onClick={(event) => ui.activate("report-3-2202", event)}
                      >
                        {ui.text("report-3-2203", "Table")}
                      </button>
                      <button
                        type={"button"}
                        data-csv={""}
                        title={"Download this chart's data as CSV"}
                        data-native-key="report-3-2204"
                        onClick={(event) => ui.activate("report-3-2204", event)}
                      >
                        {ui.text("report-3-2205", "CSV")}
                      </button>
                    </div>
                    <button
                      type={"button"}
                      className={ui.className("report-3-2206", "v11chev")}
                      aria-label={"Fold or open this box"}
                      tabIndex={"-1"}
                      data-native-key="report-3-2206"
                      onClick={(event) => ui.activate("report-3-2206", event)}
                    ></button>
                  </div>
                  {ui.text("report-3-2207", "\n  ")}
                  <div className={ui.className("report-3-2208", "rc-plot")} data-native-key="report-3-2208">
                    <svg
                      viewBox={"0 0 560 306"}
                      width={"100%"}
                      role={"img"}
                      style={{ display: "block", overflow: "visible", fontFamily: "var(--font-body)" }}
                      data-native-key="report-3-2209"
                      onClick={(event) => ui.activate("report-3-2209", event)}
                    >
                      <g
                        className={ui.className("report-3-2210", "mk")}
                        tabIndex={"0"}
                        data-tv={"4"}
                        data-tn={"active vendors supplying this category"}
                        data-tt={"Pipes & fittings"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-3-2210"
                        onClick={(event) => ui.activate("report-3-2210", event)}
                      >
                        <rect
                          x={"0"}
                          y={"3"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-3-2211"
                        ></rect>
                        <text
                          x={"0"}
                          y={"20"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-3-2212"
                        >
                          {ui.text("report-3-2213", "Pipes & fittings")}
                        </text>
                        <path
                          d={"M168 6h242.4a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-242.4z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-3-2214"
                        ></path>
                        <text
                          x={"422.4"}
                          y={"20"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-3-2215"
                        >
                          {ui.text("report-3-2216", "4")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-3-2217", "mk")}
                        tabIndex={"0"}
                        data-tv={"3"}
                        data-tn={"active vendors supplying this category"}
                        data-tt={"Valves"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-3-2217"
                        onClick={(event) => ui.activate("report-3-2217", event)}
                      >
                        <rect
                          x={"0"}
                          y={"33"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-3-2218"
                        ></rect>
                        <text
                          x={"0"}
                          y={"50"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-3-2219"
                        >
                          {ui.text("report-3-2220", "Valves")}
                        </text>
                        <path
                          d={
                            "M168 36h180.79999999999998a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-180.79999999999998z"
                          }
                          fill={"#1B5E3F"}
                          data-native-key="report-3-2221"
                        ></path>
                        <text
                          x={"360.79999999999995"}
                          y={"50"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-3-2222"
                        >
                          {ui.text("report-3-2223", "3")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-3-2224", "mk")}
                        tabIndex={"0"}
                        data-tv={"2"}
                        data-tn={"active vendors supplying this category"}
                        data-tt={"Burners"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-3-2224"
                        onClick={(event) => ui.activate("report-3-2224", event)}
                      >
                        <rect
                          x={"0"}
                          y={"63"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-3-2225"
                        ></rect>
                        <text
                          x={"0"}
                          y={"80"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-3-2226"
                        >
                          {ui.text("report-3-2227", "Burners")}
                        </text>
                        <path
                          d={"M168 66h119.2a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-119.2z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-3-2228"
                        ></path>
                        <text
                          x={"299.2"}
                          y={"80"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-3-2229"
                        >
                          {ui.text("report-3-2230", "2")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-3-2231", "mk")}
                        tabIndex={"0"}
                        data-tv={"2"}
                        data-tn={"active vendors supplying this category"}
                        data-tt={"Regulators"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-3-2231"
                        onClick={(event) => ui.activate("report-3-2231", event)}
                      >
                        <rect
                          x={"0"}
                          y={"93"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-3-2232"
                        ></rect>
                        <text
                          x={"0"}
                          y={"110"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-3-2233"
                        >
                          {ui.text("report-3-2234", "Regulators")}
                        </text>
                        <path
                          d={"M168 96h119.2a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-119.2z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-3-2235"
                        ></path>
                        <text
                          x={"299.2"}
                          y={"110"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-3-2236"
                        >
                          {ui.text("report-3-2237", "2")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-3-2238", "mk")}
                        tabIndex={"0"}
                        data-tv={"2"}
                        data-tn={"active vendors supplying this category"}
                        data-tt={"Filters & strainers"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-3-2238"
                        onClick={(event) => ui.activate("report-3-2238", event)}
                      >
                        <rect
                          x={"0"}
                          y={"123"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-3-2239"
                        ></rect>
                        <text
                          x={"0"}
                          y={"140"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-3-2240"
                        >
                          {ui.text("report-3-2241", "Filters & strainers")}
                        </text>
                        <path
                          d={"M168 126h119.2a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-119.2z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-3-2242"
                        ></path>
                        <text
                          x={"299.2"}
                          y={"140"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-3-2243"
                        >
                          {ui.text("report-3-2244", "2")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-3-2245", "mk")}
                        tabIndex={"0"}
                        data-tv={"2"}
                        data-tn={"active vendors supplying this category"}
                        data-tt={"Vaporisers"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-3-2245"
                        onClick={(event) => ui.activate("report-3-2245", event)}
                      >
                        <rect
                          x={"0"}
                          y={"153"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-3-2246"
                        ></rect>
                        <text
                          x={"0"}
                          y={"170"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-3-2247"
                        >
                          {ui.text("report-3-2248", "Vaporisers")}
                        </text>
                        <path
                          d={"M168 156h119.2a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-119.2z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-3-2249"
                        ></path>
                        <text
                          x={"299.2"}
                          y={"170"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-3-2250"
                        >
                          {ui.text("report-3-2251", "2")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-3-2252", "mk")}
                        tabIndex={"0"}
                        data-tv={"2"}
                        data-tn={"active vendors supplying this category"}
                        data-tt={"Cylinders & LPG"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-3-2252"
                        onClick={(event) => ui.activate("report-3-2252", event)}
                      >
                        <rect
                          x={"0"}
                          y={"183"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-3-2253"
                        ></rect>
                        <text
                          x={"0"}
                          y={"200"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-3-2254"
                        >
                          {ui.text("report-3-2255", "Cylinders & LPG")}
                        </text>
                        <path
                          d={"M168 186h119.2a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-119.2z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-3-2256"
                        ></path>
                        <text
                          x={"299.2"}
                          y={"200"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-3-2257"
                        >
                          {ui.text("report-3-2258", "2")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-3-2259", "mk")}
                        tabIndex={"0"}
                        data-tv={"2"}
                        data-tn={"active vendors supplying this category"}
                        data-tt={"Civil & fabrication"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-3-2259"
                        onClick={(event) => ui.activate("report-3-2259", event)}
                      >
                        <rect
                          x={"0"}
                          y={"213"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-3-2260"
                        ></rect>
                        <text
                          x={"0"}
                          y={"230"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-3-2261"
                        >
                          {ui.text("report-3-2262", "Civil & fabrication")}
                        </text>
                        <path
                          d={"M168 216h119.2a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-119.2z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-3-2263"
                        ></path>
                        <text
                          x={"299.2"}
                          y={"230"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-3-2264"
                        >
                          {ui.text("report-3-2265", "2")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-3-2266", "mk")}
                        tabIndex={"0"}
                        data-tv={"1"}
                        data-tn={"active vendors supplying this category"}
                        data-tt={"Electrical & cables"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-3-2266"
                        onClick={(event) => ui.activate("report-3-2266", event)}
                      >
                        <rect
                          x={"0"}
                          y={"243"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-3-2267"
                        ></rect>
                        <text
                          x={"0"}
                          y={"260"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-3-2268"
                        >
                          {ui.text("report-3-2269", "Electrical & cables")}
                        </text>
                        <path
                          d={"M168 246h57.6a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-57.6z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-3-2270"
                        ></path>
                        <text
                          x={"237.6"}
                          y={"260"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-3-2271"
                        >
                          {ui.text("report-3-2272", "1")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-3-2273", "mk")}
                        tabIndex={"0"}
                        data-tv={"1"}
                        data-tn={"active vendors supplying this category"}
                        data-tt={"Gauges & instruments"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-3-2273"
                        onClick={(event) => ui.activate("report-3-2273", event)}
                      >
                        <rect
                          x={"0"}
                          y={"273"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-3-2274"
                        ></rect>
                        <text
                          x={"0"}
                          y={"290"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-3-2275"
                        >
                          {ui.text("report-3-2276", "Gauges & instruments")}
                        </text>
                        <path
                          d={"M168 276h57.6a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-57.6z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-3-2277"
                        ></path>
                        <text
                          x={"237.6"}
                          y={"290"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-3-2278"
                        >
                          {ui.text("report-3-2279", "1")}
                        </text>
                      </g>
                    </svg>
                  </div>
                  <div
                    className={ui.className("report-3-2280", "rc-table")}
                    hidden={true}
                    data-native-key="report-3-2280"
                  >
                    <table data-native-key="report-3-2281">
                      <thead data-native-key="report-3-2282">
                        <tr
                          data-native-key="report-3-2283"
                          onClick={(event) => ui.activate("report-3-2283", event)}
                        >
                          <th
                            className={ui.className("report-3-2284", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Category"}
                            aria-sort={"none"}
                            data-native-key="report-3-2284"
                            onClick={(event) => ui.activate("report-3-2284", event)}
                          >
                            {ui.text("report-3-2285", "Category")}
                          </th>
                          <th
                            className={ui.className("report-3-2286", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Vendors"}
                            aria-sort={"none"}
                            data-native-key="report-3-2286"
                            onClick={(event) => ui.activate("report-3-2286", event)}
                          >
                            {ui.text("report-3-2287", "Vendors")}
                          </th>
                        </tr>
                      </thead>
                      <tbody data-native-key="report-3-2288">
                        {ui.rows(
                          "report-3-2288",
                          <>
                            {ui.visible("report-3-2289") && (
                              <tr
                                data-native-key="report-3-2289"
                                onClick={(event) => ui.activate("report-3-2289", event)}
                              >
                                <td data-native-key="report-3-2290">
                                  {ui.text("report-3-2291", "Pipes & fittings")}
                                </td>
                                <td data-native-key="report-3-2292">{ui.text("report-3-2293", "4")}</td>
                              </tr>
                            )}
                            {ui.visible("report-3-2294") && (
                              <tr
                                data-native-key="report-3-2294"
                                onClick={(event) => ui.activate("report-3-2294", event)}
                              >
                                <td data-native-key="report-3-2295">{ui.text("report-3-2296", "Valves")}</td>
                                <td data-native-key="report-3-2297">{ui.text("report-3-2298", "3")}</td>
                              </tr>
                            )}
                            {ui.visible("report-3-2299") && (
                              <tr
                                data-native-key="report-3-2299"
                                onClick={(event) => ui.activate("report-3-2299", event)}
                              >
                                <td data-native-key="report-3-2300">{ui.text("report-3-2301", "Burners")}</td>
                                <td data-native-key="report-3-2302">{ui.text("report-3-2303", "2")}</td>
                              </tr>
                            )}
                            {ui.visible("report-3-2304") && (
                              <tr
                                data-native-key="report-3-2304"
                                onClick={(event) => ui.activate("report-3-2304", event)}
                              >
                                <td data-native-key="report-3-2305">
                                  {ui.text("report-3-2306", "Regulators")}
                                </td>
                                <td data-native-key="report-3-2307">{ui.text("report-3-2308", "2")}</td>
                              </tr>
                            )}
                            {ui.visible("report-3-2309") && (
                              <tr
                                data-native-key="report-3-2309"
                                onClick={(event) => ui.activate("report-3-2309", event)}
                              >
                                <td data-native-key="report-3-2310">
                                  {ui.text("report-3-2311", "Filters & strainers")}
                                </td>
                                <td data-native-key="report-3-2312">{ui.text("report-3-2313", "2")}</td>
                              </tr>
                            )}
                            {ui.visible("report-3-2314") && (
                              <tr
                                data-native-key="report-3-2314"
                                onClick={(event) => ui.activate("report-3-2314", event)}
                              >
                                <td data-native-key="report-3-2315">
                                  {ui.text("report-3-2316", "Vaporisers")}
                                </td>
                                <td data-native-key="report-3-2317">{ui.text("report-3-2318", "2")}</td>
                              </tr>
                            )}
                            {ui.visible("report-3-2319") && (
                              <tr
                                data-native-key="report-3-2319"
                                onClick={(event) => ui.activate("report-3-2319", event)}
                              >
                                <td data-native-key="report-3-2320">
                                  {ui.text("report-3-2321", "Cylinders & LPG")}
                                </td>
                                <td data-native-key="report-3-2322">{ui.text("report-3-2323", "2")}</td>
                              </tr>
                            )}
                            {ui.visible("report-3-2324") && (
                              <tr
                                data-native-key="report-3-2324"
                                onClick={(event) => ui.activate("report-3-2324", event)}
                              >
                                <td data-native-key="report-3-2325">
                                  {ui.text("report-3-2326", "Civil & fabrication")}
                                </td>
                                <td data-native-key="report-3-2327">{ui.text("report-3-2328", "2")}</td>
                              </tr>
                            )}
                            {ui.visible("report-3-2329") && (
                              <tr
                                data-native-key="report-3-2329"
                                onClick={(event) => ui.activate("report-3-2329", event)}
                              >
                                <td data-native-key="report-3-2330">
                                  {ui.text("report-3-2331", "Electrical & cables")}
                                </td>
                                <td data-native-key="report-3-2332">{ui.text("report-3-2333", "1")}</td>
                              </tr>
                            )}
                            {ui.visible("report-3-2334") && (
                              <tr
                                data-native-key="report-3-2334"
                                onClick={(event) => ui.activate("report-3-2334", event)}
                              >
                                <td data-native-key="report-3-2335">
                                  {ui.text("report-3-2336", "Gauges & instruments")}
                                </td>
                                <td data-native-key="report-3-2337">{ui.text("report-3-2338", "1")}</td>
                              </tr>
                            )}
                          </>,
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
                {ui.text("report-3-2339", "\n    ")}
                <div
                  className={ui.className("report-3-2340", "rc-card v11box")}
                  data-chart={"cover"}
                  style={{}}
                  data-native-key="report-3-2340"
                  onClick={(event) => ui.activate("report-3-2340", event)}
                >
                  {ui.text("report-3-2341", "\n  ")}
                  <div
                    className={ui.className("report-3-2342", "rc-h v11h")}
                    aria-expanded={"true"}
                    tabIndex={"0"}
                    data-native-key="report-3-2342"
                    onClick={(event) => ui.fold("report-3-2342", event)}
                  >
                    <div data-native-key="report-3-2343">
                      <h4
                        data-native-key="report-3-2344"
                        onClick={(event) => ui.fold("report-3-2344", event)}
                      >
                        {ui.text("report-3-2345", "BOQ coverage")}
                        <span className={ui.className("report-3-2346", "mk")} data-native-key="report-3-2346">
                          {ui.text("report-3-2347", "7")}
                        </span>
                      </h4>
                      <div className={ui.className("report-3-2348", "sub")} data-native-key="report-3-2348">
                        {ui.text(
                          "report-3-2349",
                          "Heads of the standard installation BOQ that have an active vendor",
                        )}
                      </div>
                    </div>
                    {ui.text("report-3-2350", "\n    ")}
                    <div
                      className={ui.className("report-3-2351", "rc-tools")}
                      data-native-key="report-3-2351"
                    >
                      <button
                        type={"button"}
                        data-view={"chart"}
                        className={ui.className("report-3-2352", "on")}
                        data-native-key="report-3-2352"
                        onClick={(event) => ui.activate("report-3-2352", event)}
                      >
                        {ui.text("report-3-2353", "Chart")}
                      </button>
                      <button
                        type={"button"}
                        data-view={"table"}
                        data-native-key="report-3-2354"
                        onClick={(event) => ui.activate("report-3-2354", event)}
                      >
                        {ui.text("report-3-2355", "Table")}
                      </button>
                      <button
                        type={"button"}
                        data-csv={""}
                        title={"Download this chart's data as CSV"}
                        data-native-key="report-3-2356"
                        onClick={(event) => ui.activate("report-3-2356", event)}
                      >
                        {ui.text("report-3-2357", "CSV")}
                      </button>
                    </div>
                    <button
                      type={"button"}
                      className={ui.className("report-3-2358", "v11chev")}
                      aria-label={"Fold or open this box"}
                      tabIndex={"-1"}
                      data-native-key="report-3-2358"
                      onClick={(event) => ui.activate("report-3-2358", event)}
                    ></button>
                  </div>
                  {ui.text("report-3-2359", "\n  ")}
                  <div className={ui.className("report-3-2360", "rc-plot")} data-native-key="report-3-2360">
                    <div
                      className={ui.className("report-3-2361", "rc-meter")}
                      data-native-key="report-3-2361"
                    >
                      <div className={ui.className("report-3-2362", "m-top")} data-native-key="report-3-2362">
                        <b data-native-key="report-3-2363">{ui.text("report-3-2364", "9 of 13")}</b>
                        {ui.text("report-3-2365", " heads have an active vendor")}
                        <span data-native-key="report-3-2366">{ui.text("report-3-2367", "69 %")}</span>
                      </div>
                      <div
                        className={ui.className("report-3-2368", "m-track")}
                        data-native-key="report-3-2368"
                      >
                        <i style={{ width: "69.23076923076923%" }} data-native-key="report-3-2369"></i>
                      </div>
                      <div
                        className={ui.className("report-3-2370", "m-note")}
                        data-native-key="report-3-2370"
                      >
                        {ui.text(
                          "report-3-2371",
                          "Without an active vendor: Thermal insulation · Instrumentation & telemetry · Civil & foundation · Commissioning gases. Add a vendor from the Vendors list to close the gap.",
                        )}
                      </div>
                    </div>
                  </div>
                  <div
                    className={ui.className("report-3-2372", "rc-table")}
                    hidden={true}
                    data-native-key="report-3-2372"
                  >
                    <table data-native-key="report-3-2373">
                      <thead data-native-key="report-3-2374">
                        <tr
                          data-native-key="report-3-2375"
                          onClick={(event) => ui.activate("report-3-2375", event)}
                        >
                          <th
                            className={ui.className("report-3-2376", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Measure"}
                            aria-sort={"none"}
                            data-native-key="report-3-2376"
                            onClick={(event) => ui.activate("report-3-2376", event)}
                          >
                            {ui.text("report-3-2377", "Measure")}
                          </th>
                          <th
                            className={ui.className("report-3-2378", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Value"}
                            aria-sort={"none"}
                            data-native-key="report-3-2378"
                            onClick={(event) => ui.activate("report-3-2378", event)}
                          >
                            {ui.text("report-3-2379", "Value")}
                          </th>
                        </tr>
                      </thead>
                      <tbody data-native-key="report-3-2380">
                        {ui.rows(
                          "report-3-2380",
                          <>
                            {ui.visible("report-3-2381") && (
                              <tr
                                data-native-key="report-3-2381"
                                onClick={(event) => ui.activate("report-3-2381", event)}
                              >
                                <td data-native-key="report-3-2382">
                                  {ui.text("report-3-2383", "Heads with an active vendor")}
                                </td>
                                <td data-native-key="report-3-2384">{ui.text("report-3-2385", "9")}</td>
                              </tr>
                            )}
                            {ui.visible("report-3-2386") && (
                              <tr
                                data-native-key="report-3-2386"
                                onClick={(event) => ui.activate("report-3-2386", event)}
                              >
                                <td data-native-key="report-3-2387">
                                  {ui.text("report-3-2388", "Heads in the BOQ")}
                                </td>
                                <td data-native-key="report-3-2389">{ui.text("report-3-2390", "13")}</td>
                              </tr>
                            )}
                            {ui.visible("report-3-2391") && (
                              <tr
                                data-native-key="report-3-2391"
                                onClick={(event) => ui.activate("report-3-2391", event)}
                              >
                                <td data-native-key="report-3-2392">
                                  {ui.text("report-3-2393", "Coverage")}
                                </td>
                                <td data-native-key="report-3-2394">{ui.text("report-3-2395", "69 %")}</td>
                              </tr>
                            )}
                          </>,
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
                {ui.text("report-3-2396", "\n  ")}
              </div>
              {ui.text("report-3-2397", "\n  ")}
              <div
                className={ui.className("report-3-2398", "rc-grid one")}
                data-rvd={""}
                style={{ display: "none" }}
                data-native-key="report-3-2398"
                onClick={(event) => ui.activate("report-3-2398", event)}
              >
                {ui.text("report-3-2399", "\n    ")}
                <div
                  className={ui.className("report-3-2400", "rc-card v11box")}
                  data-chart={"spread"}
                  style={{}}
                  data-native-key="report-3-2400"
                  onClick={(event) => ui.activate("report-3-2400", event)}
                >
                  {ui.text("report-3-2401", "\n  ")}
                  <div
                    className={ui.className("report-3-2402", "rc-h v11h")}
                    aria-expanded={"true"}
                    tabIndex={"0"}
                    data-native-key="report-3-2402"
                    onClick={(event) => ui.fold("report-3-2402", event)}
                  >
                    <div data-native-key="report-3-2403">
                      <h4
                        data-native-key="report-3-2404"
                        onClick={(event) => ui.fold("report-3-2404", event)}
                      >
                        {ui.text("report-3-2405", "Price spread between quotes")}
                        <span className={ui.className("report-3-2406", "mk")} data-native-key="report-3-2406">
                          {ui.text("report-3-2407", "7")}
                        </span>
                      </h4>
                      <div className={ui.className("report-3-2408", "sub")} data-native-key="report-3-2408">
                        {ui.text(
                          "report-3-2409",
                          "How far the highest quote sits above L1 — the saving from picking L1",
                        )}
                      </div>
                    </div>
                    {ui.text("report-3-2410", "\n    ")}
                    <div
                      className={ui.className("report-3-2411", "rc-tools")}
                      data-native-key="report-3-2411"
                    >
                      <button
                        type={"button"}
                        data-view={"chart"}
                        className={ui.className("report-3-2412", "on")}
                        data-native-key="report-3-2412"
                        onClick={(event) => ui.activate("report-3-2412", event)}
                      >
                        {ui.text("report-3-2413", "Chart")}
                      </button>
                      <button
                        type={"button"}
                        data-view={"table"}
                        data-native-key="report-3-2414"
                        onClick={(event) => ui.activate("report-3-2414", event)}
                      >
                        {ui.text("report-3-2415", "Table")}
                      </button>
                      <button
                        type={"button"}
                        data-csv={""}
                        title={"Download this chart's data as CSV"}
                        data-native-key="report-3-2416"
                        onClick={(event) => ui.activate("report-3-2416", event)}
                      >
                        {ui.text("report-3-2417", "CSV")}
                      </button>
                    </div>
                    <button
                      type={"button"}
                      className={ui.className("report-3-2418", "v11chev")}
                      aria-label={"Fold or open this box"}
                      tabIndex={"-1"}
                      data-native-key="report-3-2418"
                      onClick={(event) => ui.activate("report-3-2418", event)}
                    ></button>
                  </div>
                  {ui.text("report-3-2419", "\n  ")}
                  <div className={ui.className("report-3-2420", "rc-plot")} data-native-key="report-3-2420">
                    <div
                      className={ui.className("report-3-2421", "rc-legend")}
                      data-native-key="report-3-2421"
                    >
                      <span data-native-key="report-3-2422">
                        <i style={{ background: "#1B5E3F" }} data-native-key="report-3-2423"></i>
                        {ui.text("report-3-2424", "L1 (lowest quote)")}
                      </span>
                      <span data-native-key="report-3-2425">
                        <i style={{ background: "#86b59c" }} data-native-key="report-3-2426"></i>
                        {ui.text("report-3-2427", "Highest quote")}
                      </span>
                    </div>
                    <svg
                      viewBox={"0 0 1000 234"}
                      width={"100%"}
                      role={"img"}
                      style={{ display: "block", overflow: "visible", fontFamily: "var(--font-body)" }}
                      data-native-key="report-3-2428"
                      onClick={(event) => ui.activate("report-3-2428", event)}
                    >
                      <line
                        x1={"230"}
                        x2={"230"}
                        y1={"16"}
                        y2={"228"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-3-2429"
                      ></line>
                      <text
                        x={"230"}
                        y={"10"}
                        fontSize={"10"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-3-2430"
                      >
                        {ui.text("report-3-2431", "L1")}
                      </text>
                      <line
                        x1={"350"}
                        x2={"350"}
                        y1={"16"}
                        y2={"228"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-3-2432"
                      ></line>
                      <text
                        x={"350"}
                        y={"10"}
                        fontSize={"10"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-3-2433"
                      >
                        {ui.text("report-3-2434", "+10 %")}
                      </text>
                      <line
                        x1={"470"}
                        x2={"470"}
                        y1={"16"}
                        y2={"228"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-3-2435"
                      ></line>
                      <text
                        x={"470"}
                        y={"10"}
                        fontSize={"10"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-3-2436"
                      >
                        {ui.text("report-3-2437", "+20 %")}
                      </text>
                      <line
                        x1={"590"}
                        x2={"590"}
                        y1={"16"}
                        y2={"228"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-3-2438"
                      ></line>
                      <text
                        x={"590"}
                        y={"10"}
                        fontSize={"10"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-3-2439"
                      >
                        {ui.text("report-3-2440", "+30 %")}
                      </text>
                      <line
                        x1={"710"}
                        x2={"710"}
                        y1={"16"}
                        y2={"228"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-3-2441"
                      ></line>
                      <text
                        x={"710"}
                        y={"10"}
                        fontSize={"10"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-3-2442"
                      >
                        {ui.text("report-3-2443", "+40 %")}
                      </text>
                      <line
                        x1={"830"}
                        x2={"830"}
                        y1={"16"}
                        y2={"228"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-3-2444"
                      ></line>
                      <text
                        x={"830"}
                        y={"10"}
                        fontSize={"10"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-3-2445"
                      >
                        {ui.text("report-3-2446", "+50 %")}
                      </text>
                      <g
                        className={ui.className("report-3-2447", "mk")}
                        tabIndex={"0"}
                        data-tv={"+35 % above L1"}
                        data-tn={"L1 ₹18,400 · highest ₹24,900"}
                        data-tt={"Gas filter DN50"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-3-2447"
                        onClick={(event) => ui.activate("report-3-2447", event)}
                      >
                        <rect
                          x={"0"}
                          y={"18"}
                          width={"1000"}
                          height={"34"}
                          fill={"transparent"}
                          data-native-key="report-3-2448"
                        ></rect>
                        <text
                          x={"0"}
                          y={"38"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-3-2449"
                        >
                          {ui.text("report-3-2450", "Gas filter DN50")}
                        </text>
                        <line
                          x1={"230"}
                          x2={"650"}
                          y1={"34"}
                          y2={"34"}
                          stroke={"#86b59c"}
                          strokeWidth={"2"}
                          data-native-key="report-3-2451"
                        ></line>
                        <circle
                          cx={"230"}
                          cy={"34"}
                          r={"5"}
                          fill={"#1B5E3F"}
                          stroke={"#fff"}
                          strokeWidth={"2"}
                          data-native-key="report-3-2452"
                        ></circle>
                        <circle
                          cx={"650"}
                          cy={"34"}
                          r={"5"}
                          fill={"#86b59c"}
                          stroke={"#fff"}
                          strokeWidth={"2"}
                          data-native-key="report-3-2453"
                        ></circle>
                        <text
                          x={"662"}
                          y={"38"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-3-2454"
                        >
                          {ui.text("report-3-2455", "₹6,500 saved / unit")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-3-2456", "mk")}
                        tabIndex={"0"}
                        data-tv={"+42 % above L1"}
                        data-tn={"L1 ₹3,150 · highest ₹4,480"}
                        data-tt={"Ball valve DN50"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-3-2456"
                        onClick={(event) => ui.activate("report-3-2456", event)}
                      >
                        <rect
                          x={"0"}
                          y={"52"}
                          width={"1000"}
                          height={"34"}
                          fill={"transparent"}
                          data-native-key="report-3-2457"
                        ></rect>
                        <text
                          x={"0"}
                          y={"72"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-3-2458"
                        >
                          {ui.text("report-3-2459", "Ball valve DN50")}
                        </text>
                        <line
                          x1={"230"}
                          x2={"734"}
                          y1={"68"}
                          y2={"68"}
                          stroke={"#86b59c"}
                          strokeWidth={"2"}
                          data-native-key="report-3-2460"
                        ></line>
                        <circle
                          cx={"230"}
                          cy={"68"}
                          r={"5"}
                          fill={"#1B5E3F"}
                          stroke={"#fff"}
                          strokeWidth={"2"}
                          data-native-key="report-3-2461"
                        ></circle>
                        <circle
                          cx={"734"}
                          cy={"68"}
                          r={"5"}
                          fill={"#86b59c"}
                          stroke={"#fff"}
                          strokeWidth={"2"}
                          data-native-key="report-3-2462"
                        ></circle>
                        <text
                          x={"746"}
                          y={"72"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-3-2463"
                        >
                          {ui.text("report-3-2464", "₹1,330 saved / unit")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-3-2465", "mk")}
                        tabIndex={"0"}
                        data-tv={"+25 % above L1"}
                        data-tn={"L1 ₹9,800 · highest ₹12,250"}
                        data-tt={"Regulator 2 bar"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-3-2465"
                        onClick={(event) => ui.activate("report-3-2465", event)}
                      >
                        <rect
                          x={"0"}
                          y={"86"}
                          width={"1000"}
                          height={"34"}
                          fill={"transparent"}
                          data-native-key="report-3-2466"
                        ></rect>
                        <text
                          x={"0"}
                          y={"106"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-3-2467"
                        >
                          {ui.text("report-3-2468", "Regulator 2 bar")}
                        </text>
                        <line
                          x1={"230"}
                          x2={"530"}
                          y1={"102"}
                          y2={"102"}
                          stroke={"#86b59c"}
                          strokeWidth={"2"}
                          data-native-key="report-3-2469"
                        ></line>
                        <circle
                          cx={"230"}
                          cy={"102"}
                          r={"5"}
                          fill={"#1B5E3F"}
                          stroke={"#fff"}
                          strokeWidth={"2"}
                          data-native-key="report-3-2470"
                        ></circle>
                        <circle
                          cx={"530"}
                          cy={"102"}
                          r={"5"}
                          fill={"#86b59c"}
                          stroke={"#fff"}
                          strokeWidth={"2"}
                          data-native-key="report-3-2471"
                        ></circle>
                        <text
                          x={"542"}
                          y={"106"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-3-2472"
                        >
                          {ui.text("report-3-2473", "₹2,450 saved / unit")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-3-2474", "mk")}
                        tabIndex={"0"}
                        data-tv={"+22 % above L1"}
                        data-tn={"L1 ₹1,68,000 · highest ₹2,05,000"}
                        data-tt={"Gas train DN80"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-3-2474"
                        onClick={(event) => ui.activate("report-3-2474", event)}
                      >
                        <rect
                          x={"0"}
                          y={"120"}
                          width={"1000"}
                          height={"34"}
                          fill={"transparent"}
                          data-native-key="report-3-2475"
                        ></rect>
                        <text
                          x={"0"}
                          y={"140"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-3-2476"
                        >
                          {ui.text("report-3-2477", "Gas train DN80")}
                        </text>
                        <line
                          x1={"230"}
                          x2={"494"}
                          y1={"136"}
                          y2={"136"}
                          stroke={"#86b59c"}
                          strokeWidth={"2"}
                          data-native-key="report-3-2478"
                        ></line>
                        <circle
                          cx={"230"}
                          cy={"136"}
                          r={"5"}
                          fill={"#1B5E3F"}
                          stroke={"#fff"}
                          strokeWidth={"2"}
                          data-native-key="report-3-2479"
                        ></circle>
                        <circle
                          cx={"494"}
                          cy={"136"}
                          r={"5"}
                          fill={"#86b59c"}
                          stroke={"#fff"}
                          strokeWidth={"2"}
                          data-native-key="report-3-2480"
                        ></circle>
                        <text
                          x={"506"}
                          y={"140"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-3-2481"
                        >
                          {ui.text("report-3-2482", "₹37,000 saved / unit")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-3-2483", "mk")}
                        tabIndex={"0"}
                        data-tv={"+24 % above L1"}
                        data-tn={"L1 ₹268 · highest ₹331"}
                        data-tt={"MS pipe 1"}
                        c={""}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-3-2483"
                        onClick={(event) => ui.activate("report-3-2483", event)}
                      >
                        <rect
                          x={"0"}
                          y={"154"}
                          width={"1000"}
                          height={"34"}
                          fill={"transparent"}
                          data-native-key="report-3-2484"
                        ></rect>
                        <text
                          x={"0"}
                          y={"174"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-3-2485"
                        >
                          {ui.text("report-3-2486", 'MS pipe 1" C class (per m)')}
                        </text>
                        <line
                          x1={"230"}
                          x2={"518"}
                          y1={"170"}
                          y2={"170"}
                          stroke={"#86b59c"}
                          strokeWidth={"2"}
                          data-native-key="report-3-2487"
                        ></line>
                        <circle
                          cx={"230"}
                          cy={"170"}
                          r={"5"}
                          fill={"#1B5E3F"}
                          stroke={"#fff"}
                          strokeWidth={"2"}
                          data-native-key="report-3-2488"
                        ></circle>
                        <circle
                          cx={"518"}
                          cy={"170"}
                          r={"5"}
                          fill={"#86b59c"}
                          stroke={"#fff"}
                          strokeWidth={"2"}
                          data-native-key="report-3-2489"
                        ></circle>
                        <text
                          x={"530"}
                          y={"174"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-3-2490"
                        >
                          {ui.text("report-3-2491", "₹63 saved / unit")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-3-2492", "mk")}
                        tabIndex={"0"}
                        data-tv={"+18 % above L1"}
                        data-tn={"L1 ₹3,42,000 · highest ₹4,05,000"}
                        data-tt={"Vaporiser 150 kg/hr"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-3-2492"
                        onClick={(event) => ui.activate("report-3-2492", event)}
                      >
                        <rect
                          x={"0"}
                          y={"188"}
                          width={"1000"}
                          height={"34"}
                          fill={"transparent"}
                          data-native-key="report-3-2493"
                        ></rect>
                        <text
                          x={"0"}
                          y={"208"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-3-2494"
                        >
                          {ui.text("report-3-2495", "Vaporiser 150 kg/hr")}
                        </text>
                        <line
                          x1={"230"}
                          x2={"446"}
                          y1={"204"}
                          y2={"204"}
                          stroke={"#86b59c"}
                          strokeWidth={"2"}
                          data-native-key="report-3-2496"
                        ></line>
                        <circle
                          cx={"230"}
                          cy={"204"}
                          r={"5"}
                          fill={"#1B5E3F"}
                          stroke={"#fff"}
                          strokeWidth={"2"}
                          data-native-key="report-3-2497"
                        ></circle>
                        <circle
                          cx={"446"}
                          cy={"204"}
                          r={"5"}
                          fill={"#86b59c"}
                          stroke={"#fff"}
                          strokeWidth={"2"}
                          data-native-key="report-3-2498"
                        ></circle>
                        <text
                          x={"458"}
                          y={"208"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-3-2499"
                        >
                          {ui.text("report-3-2500", "₹63,000 saved / unit")}
                        </text>
                      </g>
                    </svg>
                  </div>
                  <div
                    className={ui.className("report-3-2501", "rc-table")}
                    hidden={true}
                    data-native-key="report-3-2501"
                  >
                    <table data-native-key="report-3-2502">
                      <thead data-native-key="report-3-2503">
                        <tr
                          data-native-key="report-3-2504"
                          onClick={(event) => ui.activate("report-3-2504", event)}
                        >
                          <th
                            className={ui.className("report-3-2505", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Item"}
                            aria-sort={"none"}
                            data-native-key="report-3-2505"
                            onClick={(event) => ui.activate("report-3-2505", event)}
                          >
                            {ui.text("report-3-2506", "Item")}
                          </th>
                          <th
                            className={ui.className("report-3-2507", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by L1 ₹"}
                            aria-sort={"none"}
                            data-native-key="report-3-2507"
                            onClick={(event) => ui.activate("report-3-2507", event)}
                          >
                            {ui.text("report-3-2508", "L1 ₹")}
                          </th>
                          <th
                            className={ui.className("report-3-2509", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Highest ₹"}
                            aria-sort={"none"}
                            data-native-key="report-3-2509"
                            onClick={(event) => ui.activate("report-3-2509", event)}
                          >
                            {ui.text("report-3-2510", "Highest ₹")}
                          </th>
                          <th
                            className={ui.className("report-3-2511", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Spread"}
                            aria-sort={"none"}
                            data-native-key="report-3-2511"
                            onClick={(event) => ui.activate("report-3-2511", event)}
                          >
                            {ui.text("report-3-2512", "Spread")}
                          </th>
                        </tr>
                      </thead>
                      <tbody data-native-key="report-3-2513">
                        {ui.rows(
                          "report-3-2513",
                          <>
                            {ui.visible("report-3-2514") && (
                              <tr
                                data-native-key="report-3-2514"
                                onClick={(event) => ui.activate("report-3-2514", event)}
                              >
                                <td data-native-key="report-3-2515">
                                  {ui.text("report-3-2516", "Gas filter DN50")}
                                </td>
                                <td data-native-key="report-3-2517">{ui.text("report-3-2518", "18,400")}</td>
                                <td data-native-key="report-3-2519">{ui.text("report-3-2520", "24,900")}</td>
                                <td data-native-key="report-3-2521">{ui.text("report-3-2522", "+35 %")}</td>
                              </tr>
                            )}
                            {ui.visible("report-3-2523") && (
                              <tr
                                data-native-key="report-3-2523"
                                onClick={(event) => ui.activate("report-3-2523", event)}
                              >
                                <td data-native-key="report-3-2524">
                                  {ui.text("report-3-2525", "Ball valve DN50")}
                                </td>
                                <td data-native-key="report-3-2526">{ui.text("report-3-2527", "3,150")}</td>
                                <td data-native-key="report-3-2528">{ui.text("report-3-2529", "4,480")}</td>
                                <td data-native-key="report-3-2530">{ui.text("report-3-2531", "+42 %")}</td>
                              </tr>
                            )}
                            {ui.visible("report-3-2532") && (
                              <tr
                                data-native-key="report-3-2532"
                                onClick={(event) => ui.activate("report-3-2532", event)}
                              >
                                <td data-native-key="report-3-2533">
                                  {ui.text("report-3-2534", "Regulator 2 bar")}
                                </td>
                                <td data-native-key="report-3-2535">{ui.text("report-3-2536", "9,800")}</td>
                                <td data-native-key="report-3-2537">{ui.text("report-3-2538", "12,250")}</td>
                                <td data-native-key="report-3-2539">{ui.text("report-3-2540", "+25 %")}</td>
                              </tr>
                            )}
                            {ui.visible("report-3-2541") && (
                              <tr
                                data-native-key="report-3-2541"
                                onClick={(event) => ui.activate("report-3-2541", event)}
                              >
                                <td data-native-key="report-3-2542">
                                  {ui.text("report-3-2543", "Gas train DN80")}
                                </td>
                                <td data-native-key="report-3-2544">
                                  {ui.text("report-3-2545", "1,68,000")}
                                </td>
                                <td data-native-key="report-3-2546">
                                  {ui.text("report-3-2547", "2,05,000")}
                                </td>
                                <td data-native-key="report-3-2548">{ui.text("report-3-2549", "+22 %")}</td>
                              </tr>
                            )}
                            {ui.visible("report-3-2550") && (
                              <tr
                                data-native-key="report-3-2550"
                                onClick={(event) => ui.activate("report-3-2550", event)}
                              >
                                <td data-native-key="report-3-2551">
                                  {ui.text("report-3-2552", 'MS pipe 1" C class (per m)')}
                                </td>
                                <td data-native-key="report-3-2553">{ui.text("report-3-2554", "268")}</td>
                                <td data-native-key="report-3-2555">{ui.text("report-3-2556", "331")}</td>
                                <td data-native-key="report-3-2557">{ui.text("report-3-2558", "+24 %")}</td>
                              </tr>
                            )}
                            {ui.visible("report-3-2559") && (
                              <tr
                                data-native-key="report-3-2559"
                                onClick={(event) => ui.activate("report-3-2559", event)}
                              >
                                <td data-native-key="report-3-2560">
                                  {ui.text("report-3-2561", "Vaporiser 150 kg/hr")}
                                </td>
                                <td data-native-key="report-3-2562">
                                  {ui.text("report-3-2563", "3,42,000")}
                                </td>
                                <td data-native-key="report-3-2564">
                                  {ui.text("report-3-2565", "4,05,000")}
                                </td>
                                <td data-native-key="report-3-2566">{ui.text("report-3-2567", "+18 %")}</td>
                              </tr>
                            )}
                          </>,
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
                {ui.text("report-3-2568", "\n  ")}
              </div>
              {ui.text("report-3-2569", "\n")}
              <div className={ui.className("report-3-2570", "rv")} data-native-key="report-3-2570">
                <div className={ui.className("report-3-2571", "rv-hero")} data-native-key="report-3-2571">
                  <button
                    type={"button"}
                    className={ui.className("report-3-2572", "rv-back")}
                    data-rv={"back"}
                    data-native-key="report-3-2572"
                    onClick={(event) => ui.activate("report-3-2572", event)}
                  >
                    {ui.text("report-3-2573", "‹ All reports")}
                  </button>
                  <div className={ui.className("report-3-2574", "rv-hrow")} data-native-key="report-3-2574">
                    <div className={ui.className("report-3-2575", "rv-htxt")} data-native-key="report-3-2575">
                      <span
                        className={ui.className("report-3-2576", "rv-no")}
                        data-native-key="report-3-2576"
                      >
                        {ui.text("report-3-2577", "REPORT 03")}
                      </span>
                      <h2
                        data-native-key="report-3-2578"
                        onClick={(event) => ui.fold("report-3-2578", event)}
                      >
                        {ui.text("report-3-2579", "Tasks")}
                      </h2>
                      <p data-native-key="report-3-2580">
                        {ui.text(
                          "report-3-2581",
                          "Open and finished tasks by status, priority and assignee — overdue work first. Tasks shared by two or more people are listed once.",
                        )}
                      </p>
                    </div>
                    <div className={ui.className("report-3-2582", "rv-dl")} data-native-key="report-3-2582">
                      <button
                        type={"button"}
                        className={ui.className("report-3-2583", "x")}
                        data-rv={"xlsx"}
                        data-native-key="report-3-2583"
                        onClick={(event) => ui.activate("report-3-2583", event)}
                      >
                        {ui.text("report-3-2584", "⬇ Excel")}
                      </button>
                      <button
                        type={"button"}
                        className={ui.className("report-3-2585", "p")}
                        data-rv={"pdf"}
                        data-native-key="report-3-2585"
                        onClick={(event) => ui.activate("report-3-2585", event)}
                      >
                        {ui.text("report-3-2586", "⬇ PDF")}
                      </button>
                    </div>
                  </div>
                </div>
                <div className={ui.className("report-3-2587", "card rv-ctl")} data-native-key="report-3-2587">
                  <label data-native-key="report-3-2588">
                    {ui.text("report-3-2589", "Period")}
                    <select
                      className={ui.className("report-3-2590", "select")}
                      data-rv={"p"}
                      data-native-key="report-3-2590"
                      value={ui.value("report-3-2590", "all")}
                      onChange={(event) => ui.change("report-3-2590", event.target.value, event)}
                    >
                      <option data-native-key="report-3-2591">
                        {ui.text("report-3-2592", "Whole report")}
                      </option>
                      <option data-native-key="report-3-2593">{ui.text("report-3-2594", "Today")}</option>
                      <option data-native-key="report-3-2595">{ui.text("report-3-2596", "Yesterday")}</option>
                      <option data-native-key="report-3-2597">{ui.text("report-3-2598", "This week")}</option>
                      <option data-native-key="report-3-2599">{ui.text("report-3-2600", "Last week")}</option>
                      <option data-native-key="report-3-2601">
                        {ui.text("report-3-2602", "This month")}
                      </option>
                      <option data-native-key="report-3-2603">
                        {ui.text("report-3-2604", "Last month")}
                      </option>
                      <option data-native-key="report-3-2605">
                        {ui.text("report-3-2606", "Last 3 months")}
                      </option>
                      <option data-native-key="report-3-2607">
                        {ui.text("report-3-2608", "Custom dates…")}
                      </option>
                    </select>
                  </label>
                  <label data-native-key="report-3-2609">
                    {ui.text("report-3-2610", "Assignee (first)")}
                    <select
                      className={ui.className("report-3-2611", "select")}
                      data-rvf={"a"}
                      data-native-key="report-3-2611"
                      value={ui.value("report-3-2611", "")}
                      onChange={(event) => ui.change("report-3-2611", event.target.value, event)}
                    >
                      <option data-native-key="report-3-2612">{ui.text("report-3-2613", "All")}</option>
                      <option data-native-key="report-3-2614">{ui.text("report-3-2615", "Akshay")}</option>
                      <option data-native-key="report-3-2616">
                        {ui.text("report-3-2617", "Amit Patil")}
                      </option>
                      <option data-native-key="report-3-2618">{ui.text("report-3-2619", "Anil")}</option>
                      <option data-native-key="report-3-2620">
                        {ui.text("report-3-2621", "Bijay Nayak")}
                      </option>
                      <option data-native-key="report-3-2622">{ui.text("report-3-2623", "Dhiraj")}</option>
                      <option data-native-key="report-3-2624">
                        {ui.text("report-3-2625", "Naveen Kumar S")}
                      </option>
                      <option data-native-key="report-3-2626">
                        {ui.text("report-3-2627", "Ravi Kumar")}
                      </option>
                      <option data-native-key="report-3-2628">{ui.text("report-3-2629", "Ravi Teja")}</option>
                      <option data-native-key="report-3-2630">
                        {ui.text("report-3-2631", "Sneha Verma")}
                      </option>
                      <option data-native-key="report-3-2632">
                        {ui.text("report-3-2633", "Swapnil Rawal")}
                      </option>
                    </select>
                  </label>
                  <label data-native-key="report-3-2634">
                    {ui.text("report-3-2635", "Priority")}
                    <select
                      className={ui.className("report-3-2636", "select")}
                      data-rvf={"p"}
                      data-native-key="report-3-2636"
                      value={ui.value("report-3-2636", "")}
                      onChange={(event) => ui.change("report-3-2636", event.target.value, event)}
                    >
                      <option data-native-key="report-3-2637">{ui.text("report-3-2638", "All")}</option>
                      <option data-native-key="report-3-2639">{ui.text("report-3-2640", "High")}</option>
                      <option data-native-key="report-3-2641">{ui.text("report-3-2642", "Low")}</option>
                      <option data-native-key="report-3-2643">{ui.text("report-3-2644", "Medium")}</option>
                      <option data-native-key="report-3-2645">{ui.text("report-3-2646", "Urgent")}</option>
                    </select>
                  </label>
                  <label data-native-key="report-3-2647">
                    {ui.text("report-3-2648", "Type")}
                    <select
                      className={ui.className("report-3-2649", "select")}
                      data-rvf={"auto"}
                      data-native-key="report-3-2649"
                      value={ui.value("report-3-2649", "")}
                      onChange={(event) => ui.change("report-3-2649", event.target.value, event)}
                    >
                      <option data-native-key="report-3-2650">{ui.text("report-3-2651", "All")}</option>
                      <option data-native-key="report-3-2652">
                        {ui.text("report-3-2653", "Follow-up (auto)")}
                      </option>
                      <option data-native-key="report-3-2654">{ui.text("report-3-2655", "Manual")}</option>
                    </select>
                  </label>
                  <button
                    type={"button"}
                    className={ui.className("report-3-2656", "btn")}
                    data-rv={"reset"}
                    data-native-key="report-3-2656"
                    onClick={(event) => ui.activate("report-3-2656", event)}
                  >
                    {ui.text("report-3-2657", "Reset")}
                  </button>
                  <div className={ui.className("report-3-2658", "rv-scope")} data-native-key="report-3-2658">
                    <b data-native-key="report-3-2659">
                      {ui.text("report-3-2660", "All tasks in Grid as on 03-Dec-2026")}
                    </b>
                    {ui.text("report-3-2661", " · No filters (everything) · 56 of 56 rows")}
                    <span
                      className={ui.className("report-3-2662", "rv-hint")}
                      data-native-key="report-3-2662"
                    >
                      {ui.text("report-3-2663", "Click any bar, slice or number to see the rows behind it")}
                    </span>
                  </div>
                </div>
                <div className={ui.className("report-3-2664", "rv-tiles")} data-native-key="report-3-2664">
                  <div
                    className={ui.className("report-3-2665", "rv-tile")}
                    data-kpi={"0"}
                    title={"Click to see the rows behind Tasks"}
                    style={{ "--a": "#1B5E3F", "--t": "#E6F0EA" }}
                    data-native-key="report-3-2665"
                    onClick={(event) => ui.activate("report-3-2665", event)}
                  >
                    <div className={ui.className("report-3-2666", "l")} data-native-key="report-3-2666">
                      {ui.text("report-3-2667", "Tasks")}
                    </div>
                    <div className={ui.className("report-3-2668", "v")} data-native-key="report-3-2668">
                      {ui.text("report-3-2669", "56")}
                    </div>
                    <div className={ui.className("report-3-2670", "s")} data-native-key="report-3-2670"></div>
                  </div>
                  <div
                    className={ui.className("report-3-2671", "rv-tile")}
                    data-kpi={"1"}
                    title={"Click to see the rows behind Open"}
                    style={{ "--a": "#C08A1E", "--t": "#FBF1DC" }}
                    data-native-key="report-3-2671"
                    onClick={(event) => ui.activate("report-3-2671", event)}
                  >
                    <div className={ui.className("report-3-2672", "l")} data-native-key="report-3-2672">
                      {ui.text("report-3-2673", "Open")}
                    </div>
                    <div className={ui.className("report-3-2674", "v")} data-native-key="report-3-2674">
                      {ui.text("report-3-2675", "51")}
                    </div>
                    <div className={ui.className("report-3-2676", "s")} data-native-key="report-3-2676">
                      {ui.text("report-3-2677", "To-Do, This Week, In Progress")}
                    </div>
                  </div>
                  <div
                    className={ui.className("report-3-2678", "rv-tile")}
                    data-kpi={"2"}
                    title={"Click to see the rows behind Overdue"}
                    style={{ "--a": "#C0392B", "--t": "#FBE4E0" }}
                    data-native-key="report-3-2678"
                    onClick={(event) => ui.activate("report-3-2678", event)}
                  >
                    <div className={ui.className("report-3-2679", "l")} data-native-key="report-3-2679">
                      {ui.text("report-3-2680", "Overdue")}
                    </div>
                    <div className={ui.className("report-3-2681", "v")} data-native-key="report-3-2681">
                      {ui.text("report-3-2682", "9")}
                    </div>
                    <div className={ui.className("report-3-2683", "s")} data-native-key="report-3-2683"></div>
                  </div>
                  <div
                    className={ui.className("report-3-2684", "rv-tile")}
                    data-kpi={"3"}
                    title={"Click to see the rows behind Done"}
                    style={{ "--a": "#23875A", "--t": "#E3F1E7" }}
                    data-native-key="report-3-2684"
                    onClick={(event) => ui.activate("report-3-2684", event)}
                  >
                    <div className={ui.className("report-3-2685", "l")} data-native-key="report-3-2685">
                      {ui.text("report-3-2686", "Done")}
                    </div>
                    <div className={ui.className("report-3-2687", "v")} data-native-key="report-3-2687">
                      {ui.text("report-3-2688", "5")}
                    </div>
                    <div className={ui.className("report-3-2689", "s")} data-native-key="report-3-2689"></div>
                  </div>
                  <div
                    className={ui.className("report-3-2690", "rv-tile")}
                    data-kpi={"4"}
                    title={"Click to see the rows behind Shared tasks"}
                    style={{ "--a": "#6B4E8C", "--t": "#EEE8F3" }}
                    data-native-key="report-3-2690"
                    onClick={(event) => ui.activate("report-3-2690", event)}
                  >
                    <div className={ui.className("report-3-2691", "l")} data-native-key="report-3-2691">
                      {ui.text("report-3-2692", "Shared tasks")}
                    </div>
                    <div className={ui.className("report-3-2693", "v")} data-native-key="report-3-2693">
                      {ui.text("report-3-2694", "0")}
                    </div>
                    <div className={ui.className("report-3-2695", "s")} data-native-key="report-3-2695">
                      {ui.text("report-3-2696", "2 or more assignees")}
                    </div>
                  </div>
                  <div
                    className={ui.className("report-3-2697", "rv-tile")}
                    data-kpi={"5"}
                    title={"Click to see the rows behind Avg age (days)"}
                    style={{ "--a": "#2E7D74", "--t": "#E2F0EE" }}
                    data-native-key="report-3-2697"
                    onClick={(event) => ui.activate("report-3-2697", event)}
                  >
                    <div className={ui.className("report-3-2698", "l")} data-native-key="report-3-2698">
                      {ui.text("report-3-2699", "Avg age (days)")}
                    </div>
                    <div className={ui.className("report-3-2700", "v")} data-native-key="report-3-2700">
                      {ui.text("report-3-2701", "24.3")}
                    </div>
                    <div className={ui.className("report-3-2702", "s")} data-native-key="report-3-2702"></div>
                  </div>
                </div>
                <div className={ui.className("report-3-2703", "rv-bd")} data-native-key="report-3-2703">
                  <div
                    className={ui.className("report-3-2704", "rv-card")}
                    style={{ "--a": "#1B5E3F" }}
                    data-native-key="report-3-2704"
                  >
                    <h4 data-native-key="report-3-2705" onClick={(event) => ui.fold("report-3-2705", event)}>
                      {ui.text("report-3-2706", "Tasks by status")}
                    </h4>
                    <div className={ui.className("report-3-2707", "sub")} data-native-key="report-3-2707">
                      {ui.text("report-3-2708", "Count of rows")}
                    </div>
                    <svg
                      viewBox={"0 0 560 230"}
                      width={"100%"}
                      role={"img"}
                      style={{ display: "block", fontFamily: "inherit", overflow: "visible" }}
                      data-native-key="report-3-2709"
                      onClick={(event) => ui.activate("report-3-2709", event)}
                    >
                      <line
                        x1={"46"}
                        x2={"552"}
                        y1={"200"}
                        y2={"200"}
                        stroke={"#ECE6D8"}
                        data-native-key="report-3-2710"
                      ></line>
                      <text
                        x={"40"}
                        y={"204"}
                        fontSize={"10"}
                        fill={"#5E6A63"}
                        textAnchor={"end"}
                        data-native-key="report-3-2711"
                      >
                        {ui.text("report-3-2712", "0")}
                      </text>
                      <line
                        x1={"46"}
                        x2={"552"}
                        y1={"155.5"}
                        y2={"155.5"}
                        stroke={"#ECE6D8"}
                        data-native-key="report-3-2713"
                      ></line>
                      <text
                        x={"40"}
                        y={"159.5"}
                        fontSize={"10"}
                        fill={"#5E6A63"}
                        textAnchor={"end"}
                        data-native-key="report-3-2714"
                      >
                        {ui.text("report-3-2715", "13")}
                      </text>
                      <line
                        x1={"46"}
                        x2={"552"}
                        y1={"111"}
                        y2={"111"}
                        stroke={"#ECE6D8"}
                        data-native-key="report-3-2716"
                      ></line>
                      <text
                        x={"40"}
                        y={"115"}
                        fontSize={"10"}
                        fill={"#5E6A63"}
                        textAnchor={"end"}
                        data-native-key="report-3-2717"
                      >
                        {ui.text("report-3-2718", "25")}
                      </text>
                      <line
                        x1={"46"}
                        x2={"552"}
                        y1={"66.5"}
                        y2={"66.5"}
                        stroke={"#ECE6D8"}
                        data-native-key="report-3-2719"
                      ></line>
                      <text
                        x={"40"}
                        y={"70.5"}
                        fontSize={"10"}
                        fill={"#5E6A63"}
                        textAnchor={"end"}
                        data-native-key="report-3-2720"
                      >
                        {ui.text("report-3-2721", "38")}
                      </text>
                      <line
                        x1={"46"}
                        x2={"552"}
                        y1={"22"}
                        y2={"22"}
                        stroke={"#ECE6D8"}
                        data-native-key="report-3-2722"
                      ></line>
                      <text
                        x={"40"}
                        y={"26"}
                        fontSize={"10"}
                        fill={"#5E6A63"}
                        textAnchor={"end"}
                        data-native-key="report-3-2723"
                      >
                        {ui.text("report-3-2724", "50")}
                      </text>
                      <g
                        className={ui.className("report-3-2725", "dd")}
                        data-dd={"0"}
                        data-cat={"To-Do"}
                        data-native-key="report-3-2725"
                        onClick={(event) => ui.activate("report-3-2725", event)}
                      >
                        <rect
                          x={"46"}
                          y={"22"}
                          width={"126.5"}
                          height={"208"}
                          fill={"transparent"}
                          data-native-key="report-3-2726"
                        ></rect>
                        <text
                          x={"109.25"}
                          y={"220"}
                          fontSize={"10"}
                          fill={"#5E6A63"}
                          textAnchor={"middle"}
                          data-native-key="report-3-2727"
                        >
                          {ui.text("report-3-2728", "To-Do")}
                        </text>
                      </g>
                      <rect
                        className={ui.className("report-3-2729", "dd")}
                        data-dd={"0"}
                        data-cat={"To-Do"}
                        x={"92.25"}
                        y={"114.56"}
                        width={"34"}
                        height={"85.44"}
                        rx={"3"}
                        fill={"#1B5E3F"}
                        data-native-key="report-3-2729"
                        onClick={(event) => ui.activate("report-3-2729", event)}
                      ></rect>
                      <g
                        className={ui.className("report-3-2731", "dd")}
                        data-dd={"0"}
                        data-cat={"To-Do"}
                        data-native-key="report-3-2731"
                        onClick={(event) => ui.activate("report-3-2731", event)}
                      >
                        <text
                          x={"109.25"}
                          y={"109.56"}
                          fontSize={"10.5"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"700"}
                          data-native-key="report-3-2732"
                        >
                          {ui.text("report-3-2733", "24")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-3-2734", "dd")}
                        data-dd={"0"}
                        data-cat={"This Week"}
                        data-native-key="report-3-2734"
                        onClick={(event) => ui.activate("report-3-2734", event)}
                      >
                        <rect
                          x={"172.5"}
                          y={"22"}
                          width={"126.5"}
                          height={"208"}
                          fill={"transparent"}
                          data-native-key="report-3-2735"
                        ></rect>
                        <text
                          x={"235.75"}
                          y={"220"}
                          fontSize={"10"}
                          fill={"#5E6A63"}
                          textAnchor={"middle"}
                          data-native-key="report-3-2736"
                        >
                          {ui.text("report-3-2737", "This Week")}
                        </text>
                      </g>
                      <rect
                        className={ui.className("report-3-2738", "dd")}
                        data-dd={"0"}
                        data-cat={"This Week"}
                        x={"218.75"}
                        y={"114.56"}
                        width={"34"}
                        height={"85.44"}
                        rx={"3"}
                        fill={"#1B5E3F"}
                        data-native-key="report-3-2738"
                        onClick={(event) => ui.activate("report-3-2738", event)}
                      ></rect>
                      <g
                        className={ui.className("report-3-2740", "dd")}
                        data-dd={"0"}
                        data-cat={"This Week"}
                        data-native-key="report-3-2740"
                        onClick={(event) => ui.activate("report-3-2740", event)}
                      >
                        <text
                          x={"235.75"}
                          y={"109.56"}
                          fontSize={"10.5"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"700"}
                          data-native-key="report-3-2741"
                        >
                          {ui.text("report-3-2742", "24")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-3-2743", "dd")}
                        data-dd={"0"}
                        data-cat={"In Progress"}
                        data-native-key="report-3-2743"
                        onClick={(event) => ui.activate("report-3-2743", event)}
                      >
                        <rect
                          x={"299"}
                          y={"22"}
                          width={"126.5"}
                          height={"208"}
                          fill={"transparent"}
                          data-native-key="report-3-2744"
                        ></rect>
                        <text
                          x={"362.25"}
                          y={"220"}
                          fontSize={"10"}
                          fill={"#5E6A63"}
                          textAnchor={"middle"}
                          data-native-key="report-3-2745"
                        >
                          {ui.text("report-3-2746", "In Progress")}
                        </text>
                      </g>
                      <rect
                        className={ui.className("report-3-2747", "dd")}
                        data-dd={"0"}
                        data-cat={"In Progress"}
                        x={"345.25"}
                        y={"189.32"}
                        width={"34"}
                        height={"10.68"}
                        rx={"3"}
                        fill={"#1B5E3F"}
                        data-native-key="report-3-2747"
                        onClick={(event) => ui.activate("report-3-2747", event)}
                      ></rect>
                      <g
                        className={ui.className("report-3-2749", "dd")}
                        data-dd={"0"}
                        data-cat={"In Progress"}
                        data-native-key="report-3-2749"
                        onClick={(event) => ui.activate("report-3-2749", event)}
                      >
                        <text
                          x={"362.25"}
                          y={"184.32"}
                          fontSize={"10.5"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"700"}
                          data-native-key="report-3-2750"
                        >
                          {ui.text("report-3-2751", "3")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-3-2752", "dd")}
                        data-dd={"0"}
                        data-cat={"Done"}
                        data-native-key="report-3-2752"
                        onClick={(event) => ui.activate("report-3-2752", event)}
                      >
                        <rect
                          x={"425.5"}
                          y={"22"}
                          width={"126.5"}
                          height={"208"}
                          fill={"transparent"}
                          data-native-key="report-3-2753"
                        ></rect>
                        <text
                          x={"488.75"}
                          y={"220"}
                          fontSize={"10"}
                          fill={"#5E6A63"}
                          textAnchor={"middle"}
                          data-native-key="report-3-2754"
                        >
                          {ui.text("report-3-2755", "Done")}
                        </text>
                      </g>
                      <rect
                        className={ui.className("report-3-2756", "dd")}
                        data-dd={"0"}
                        data-cat={"Done"}
                        x={"471.75"}
                        y={"182.2"}
                        width={"34"}
                        height={"17.8"}
                        rx={"3"}
                        fill={"#2E8B57"}
                        data-native-key="report-3-2756"
                        onClick={(event) => ui.activate("report-3-2756", event)}
                      ></rect>
                      <g
                        className={ui.className("report-3-2758", "dd")}
                        data-dd={"0"}
                        data-cat={"Done"}
                        data-native-key="report-3-2758"
                        onClick={(event) => ui.activate("report-3-2758", event)}
                      >
                        <text
                          x={"488.75"}
                          y={"177.2"}
                          fontSize={"10.5"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"700"}
                          data-native-key="report-3-2759"
                        >
                          {ui.text("report-3-2760", "5")}
                        </text>
                      </g>
                    </svg>
                  </div>
                  <div
                    className={ui.className("report-3-2761", "rv-card")}
                    style={{ "--a": "#C08A1E" }}
                    data-native-key="report-3-2761"
                  >
                    <h4 data-native-key="report-3-2762" onClick={(event) => ui.fold("report-3-2762", event)}>
                      {ui.text("report-3-2763", "Open work by assignee")}
                    </h4>
                    <div className={ui.className("report-3-2764", "sub")} data-native-key="report-3-2764">
                      {ui.text("report-3-2765", "Count of rows")}
                    </div>
                    <div className={ui.className("report-3-2766", "rvc-leg")} data-native-key="report-3-2766">
                      <span data-native-key="report-3-2767">
                        <i style={{ background: "#1B5E3F" }} data-native-key="report-3-2768"></i>
                        {ui.text("report-3-2769", "Overdue")}
                      </span>
                      <span data-native-key="report-3-2770">
                        <i style={{ background: "#C08A1E" }} data-native-key="report-3-2771"></i>
                        {ui.text("report-3-2772", "This week")}
                      </span>
                      <span data-native-key="report-3-2773">
                        <i style={{ background: "#2F5D8A" }} data-native-key="report-3-2774"></i>
                        {ui.text("report-3-2775", "Later")}
                      </span>
                      <span data-native-key="report-3-2776">
                        <i style={{ background: "#B5462B" }} data-native-key="report-3-2777"></i>
                        {ui.text("report-3-2778", "Done")}
                      </span>
                    </div>
                    <svg
                      viewBox={"0 0 560 264"}
                      width={"100%"}
                      role={"img"}
                      style={{ display: "block", fontFamily: "inherit", overflow: "visible" }}
                      data-native-key="report-3-2779"
                      onClick={(event) => ui.activate("report-3-2779", event)}
                    >
                      <g
                        className={ui.className("report-3-2780", "dd")}
                        data-dd={"1"}
                        data-cat={"Sneha Verma"}
                        data-native-key="report-3-2780"
                        onClick={(event) => ui.activate("report-3-2780", event)}
                      >
                        <rect
                          x={"0"}
                          y={"4"}
                          width={"560"}
                          height={"24"}
                          fill={"transparent"}
                          data-native-key="report-3-2781"
                        ></rect>
                        <rect
                          x={"180"}
                          y={"7"}
                          width={"284"}
                          height={"16"}
                          rx={"4"}
                          fill={"#F4F1EA"}
                          data-native-key="report-3-2782"
                        ></rect>
                        <text
                          x={"0"}
                          y={"19"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-3-2783"
                        >
                          {ui.text("report-3-2784", "Sneha Verma")}
                        </text>
                        <text
                          x={"560"}
                          y={"19"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"end"}
                          fontWeight={"700"}
                          data-native-key="report-3-2785"
                        >
                          {ui.text("report-3-2786", "12")}
                        </text>
                      </g>
                      <rect
                        className={ui.className("report-3-2787", "dd")}
                        data-dd={"1"}
                        data-cat={"Sneha Verma"}
                        data-sv={"Overdue"}
                        x={"180"}
                        y={"7"}
                        width={"47.33333333333333"}
                        height={"16"}
                        rx={"0"}
                        fill={"#1B5E3F"}
                        data-native-key="report-3-2787"
                        onClick={(event) => ui.activate("report-3-2787", event)}
                      ></rect>
                      <rect
                        className={ui.className("report-3-2789", "dd")}
                        data-dd={"1"}
                        data-cat={"Sneha Verma"}
                        data-sv={"This week"}
                        x={"227.33333333333331"}
                        y={"7"}
                        width={"213"}
                        height={"16"}
                        rx={"0"}
                        fill={"#C08A1E"}
                        data-native-key="report-3-2789"
                        onClick={(event) => ui.activate("report-3-2789", event)}
                      ></rect>
                      <rect
                        className={ui.className("report-3-2791", "dd")}
                        data-dd={"1"}
                        data-cat={"Sneha Verma"}
                        data-sv={"Done"}
                        x={"440.3333333333333"}
                        y={"7"}
                        width={"23.666666666666664"}
                        height={"16"}
                        rx={"0"}
                        fill={"#B5462B"}
                        data-native-key="report-3-2791"
                        onClick={(event) => ui.activate("report-3-2791", event)}
                      ></rect>
                      <g
                        className={ui.className("report-3-2793", "dd")}
                        data-dd={"1"}
                        data-cat={"Akshay"}
                        data-native-key="report-3-2793"
                        onClick={(event) => ui.activate("report-3-2793", event)}
                      >
                        <rect
                          x={"0"}
                          y={"30"}
                          width={"560"}
                          height={"24"}
                          fill={"transparent"}
                          data-native-key="report-3-2794"
                        ></rect>
                        <rect
                          x={"180"}
                          y={"33"}
                          width={"284"}
                          height={"16"}
                          rx={"4"}
                          fill={"#F4F1EA"}
                          data-native-key="report-3-2795"
                        ></rect>
                        <text
                          x={"0"}
                          y={"45"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-3-2796"
                        >
                          {ui.text("report-3-2797", "Akshay")}
                        </text>
                        <text
                          x={"560"}
                          y={"45"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"end"}
                          fontWeight={"700"}
                          data-native-key="report-3-2798"
                        >
                          {ui.text("report-3-2799", "8")}
                        </text>
                      </g>
                      <rect
                        className={ui.className("report-3-2800", "dd")}
                        data-dd={"1"}
                        data-cat={"Akshay"}
                        data-sv={"Overdue"}
                        x={"180"}
                        y={"33"}
                        width={"47.33333333333333"}
                        height={"16"}
                        rx={"0"}
                        fill={"#1B5E3F"}
                        data-native-key="report-3-2800"
                        onClick={(event) => ui.activate("report-3-2800", event)}
                      ></rect>
                      <rect
                        className={ui.className("report-3-2802", "dd")}
                        data-dd={"1"}
                        data-cat={"Akshay"}
                        data-sv={"This week"}
                        x={"227.33333333333331"}
                        y={"33"}
                        width={"118.33333333333334"}
                        height={"16"}
                        rx={"0"}
                        fill={"#C08A1E"}
                        data-native-key="report-3-2802"
                        onClick={(event) => ui.activate("report-3-2802", event)}
                      ></rect>
                      <rect
                        className={ui.className("report-3-2804", "dd")}
                        data-dd={"1"}
                        data-cat={"Akshay"}
                        data-sv={"Done"}
                        x={"345.66666666666663"}
                        y={"33"}
                        width={"23.666666666666664"}
                        height={"16"}
                        rx={"0"}
                        fill={"#B5462B"}
                        data-native-key="report-3-2804"
                        onClick={(event) => ui.activate("report-3-2804", event)}
                      ></rect>
                      <g
                        className={ui.className("report-3-2806", "dd")}
                        data-dd={"1"}
                        data-cat={"Ravi Kumar"}
                        data-native-key="report-3-2806"
                        onClick={(event) => ui.activate("report-3-2806", event)}
                      >
                        <rect
                          x={"0"}
                          y={"56"}
                          width={"560"}
                          height={"24"}
                          fill={"transparent"}
                          data-native-key="report-3-2807"
                        ></rect>
                        <rect
                          x={"180"}
                          y={"59"}
                          width={"284"}
                          height={"16"}
                          rx={"4"}
                          fill={"#F4F1EA"}
                          data-native-key="report-3-2808"
                        ></rect>
                        <text
                          x={"0"}
                          y={"71"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-3-2809"
                        >
                          {ui.text("report-3-2810", "Ravi Kumar")}
                        </text>
                        <text
                          x={"560"}
                          y={"71"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"end"}
                          fontWeight={"700"}
                          data-native-key="report-3-2811"
                        >
                          {ui.text("report-3-2812", "7")}
                        </text>
                      </g>
                      <rect
                        className={ui.className("report-3-2813", "dd")}
                        data-dd={"1"}
                        data-cat={"Ravi Kumar"}
                        data-sv={"Overdue"}
                        x={"180"}
                        y={"59"}
                        width={"47.33333333333333"}
                        height={"16"}
                        rx={"0"}
                        fill={"#1B5E3F"}
                        data-native-key="report-3-2813"
                        onClick={(event) => ui.activate("report-3-2813", event)}
                      ></rect>
                      <rect
                        className={ui.className("report-3-2815", "dd")}
                        data-dd={"1"}
                        data-cat={"Ravi Kumar"}
                        data-sv={"This week"}
                        x={"227.33333333333331"}
                        y={"59"}
                        width={"118.33333333333334"}
                        height={"16"}
                        rx={"0"}
                        fill={"#C08A1E"}
                        data-native-key="report-3-2815"
                        onClick={(event) => ui.activate("report-3-2815", event)}
                      ></rect>
                      <g
                        className={ui.className("report-3-2817", "dd")}
                        data-dd={"1"}
                        data-cat={"Naveen Kumar S"}
                        data-native-key="report-3-2817"
                        onClick={(event) => ui.activate("report-3-2817", event)}
                      >
                        <rect
                          x={"0"}
                          y={"82"}
                          width={"560"}
                          height={"24"}
                          fill={"transparent"}
                          data-native-key="report-3-2818"
                        ></rect>
                        <rect
                          x={"180"}
                          y={"85"}
                          width={"284"}
                          height={"16"}
                          rx={"4"}
                          fill={"#F4F1EA"}
                          data-native-key="report-3-2819"
                        ></rect>
                        <text
                          x={"0"}
                          y={"97"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-3-2820"
                        >
                          {ui.text("report-3-2821", "Naveen Kumar S")}
                        </text>
                        <text
                          x={"560"}
                          y={"97"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"end"}
                          fontWeight={"700"}
                          data-native-key="report-3-2822"
                        >
                          {ui.text("report-3-2823", "7")}
                        </text>
                      </g>
                      <rect
                        className={ui.className("report-3-2824", "dd")}
                        data-dd={"1"}
                        data-cat={"Naveen Kumar S"}
                        data-sv={"Overdue"}
                        x={"180"}
                        y={"85"}
                        width={"23.666666666666664"}
                        height={"16"}
                        rx={"0"}
                        fill={"#1B5E3F"}
                        data-native-key="report-3-2824"
                        onClick={(event) => ui.activate("report-3-2824", event)}
                      ></rect>
                      <rect
                        className={ui.className("report-3-2826", "dd")}
                        data-dd={"1"}
                        data-cat={"Naveen Kumar S"}
                        data-sv={"This week"}
                        x={"203.66666666666666"}
                        y={"85"}
                        width={"142"}
                        height={"16"}
                        rx={"0"}
                        fill={"#C08A1E"}
                        data-native-key="report-3-2826"
                        onClick={(event) => ui.activate("report-3-2826", event)}
                      ></rect>
                      <g
                        className={ui.className("report-3-2828", "dd")}
                        data-dd={"1"}
                        data-cat={"Dhiraj"}
                        data-native-key="report-3-2828"
                        onClick={(event) => ui.activate("report-3-2828", event)}
                      >
                        <rect
                          x={"0"}
                          y={"108"}
                          width={"560"}
                          height={"24"}
                          fill={"transparent"}
                          data-native-key="report-3-2829"
                        ></rect>
                        <rect
                          x={"180"}
                          y={"111"}
                          width={"284"}
                          height={"16"}
                          rx={"4"}
                          fill={"#F4F1EA"}
                          data-native-key="report-3-2830"
                        ></rect>
                        <text
                          x={"0"}
                          y={"123"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-3-2831"
                        >
                          {ui.text("report-3-2832", "Dhiraj")}
                        </text>
                        <text
                          x={"560"}
                          y={"123"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"end"}
                          fontWeight={"700"}
                          data-native-key="report-3-2833"
                        >
                          {ui.text("report-3-2834", "7")}
                        </text>
                      </g>
                      <rect
                        className={ui.className("report-3-2835", "dd")}
                        data-dd={"1"}
                        data-cat={"Dhiraj"}
                        data-sv={"This week"}
                        x={"180"}
                        y={"111"}
                        width={"71"}
                        height={"16"}
                        rx={"0"}
                        fill={"#C08A1E"}
                        data-native-key="report-3-2835"
                        onClick={(event) => ui.activate("report-3-2835", event)}
                      ></rect>
                      <rect
                        className={ui.className("report-3-2837", "dd")}
                        data-dd={"1"}
                        data-cat={"Dhiraj"}
                        data-sv={"Later"}
                        x={"251"}
                        y={"111"}
                        width={"23.666666666666664"}
                        height={"16"}
                        rx={"0"}
                        fill={"#2F5D8A"}
                        data-native-key="report-3-2837"
                        onClick={(event) => ui.activate("report-3-2837", event)}
                      ></rect>
                      <rect
                        className={ui.className("report-3-2839", "dd")}
                        data-dd={"1"}
                        data-cat={"Dhiraj"}
                        data-sv={"Done"}
                        x={"274.6666666666667"}
                        y={"111"}
                        width={"71"}
                        height={"16"}
                        rx={"0"}
                        fill={"#B5462B"}
                        data-native-key="report-3-2839"
                        onClick={(event) => ui.activate("report-3-2839", event)}
                      ></rect>
                      <g
                        className={ui.className("report-3-2841", "dd")}
                        data-dd={"1"}
                        data-cat={"Bijay Nayak"}
                        data-native-key="report-3-2841"
                        onClick={(event) => ui.activate("report-3-2841", event)}
                      >
                        <rect
                          x={"0"}
                          y={"134"}
                          width={"560"}
                          height={"24"}
                          fill={"transparent"}
                          data-native-key="report-3-2842"
                        ></rect>
                        <rect
                          x={"180"}
                          y={"137"}
                          width={"284"}
                          height={"16"}
                          rx={"4"}
                          fill={"#F4F1EA"}
                          data-native-key="report-3-2843"
                        ></rect>
                        <text
                          x={"0"}
                          y={"149"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-3-2844"
                        >
                          {ui.text("report-3-2845", "Bijay Nayak")}
                        </text>
                        <text
                          x={"560"}
                          y={"149"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"end"}
                          fontWeight={"700"}
                          data-native-key="report-3-2846"
                        >
                          {ui.text("report-3-2847", "6")}
                        </text>
                      </g>
                      <rect
                        className={ui.className("report-3-2848", "dd")}
                        data-dd={"1"}
                        data-cat={"Bijay Nayak"}
                        data-sv={"Overdue"}
                        x={"180"}
                        y={"137"}
                        width={"23.666666666666664"}
                        height={"16"}
                        rx={"0"}
                        fill={"#1B5E3F"}
                        data-native-key="report-3-2848"
                        onClick={(event) => ui.activate("report-3-2848", event)}
                      ></rect>
                      <rect
                        className={ui.className("report-3-2850", "dd")}
                        data-dd={"1"}
                        data-cat={"Bijay Nayak"}
                        data-sv={"This week"}
                        x={"203.66666666666666"}
                        y={"137"}
                        width={"118.33333333333334"}
                        height={"16"}
                        rx={"0"}
                        fill={"#C08A1E"}
                        data-native-key="report-3-2850"
                        onClick={(event) => ui.activate("report-3-2850", event)}
                      ></rect>
                      <g
                        className={ui.className("report-3-2852", "dd")}
                        data-dd={"1"}
                        data-cat={"Anil"}
                        data-native-key="report-3-2852"
                        onClick={(event) => ui.activate("report-3-2852", event)}
                      >
                        <rect
                          x={"0"}
                          y={"160"}
                          width={"560"}
                          height={"24"}
                          fill={"transparent"}
                          data-native-key="report-3-2853"
                        ></rect>
                        <rect
                          x={"180"}
                          y={"163"}
                          width={"284"}
                          height={"16"}
                          rx={"4"}
                          fill={"#F4F1EA"}
                          data-native-key="report-3-2854"
                        ></rect>
                        <text
                          x={"0"}
                          y={"175"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-3-2855"
                        >
                          {ui.text("report-3-2856", "Anil")}
                        </text>
                        <text
                          x={"560"}
                          y={"175"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"end"}
                          fontWeight={"700"}
                          data-native-key="report-3-2857"
                        >
                          {ui.text("report-3-2858", "3")}
                        </text>
                      </g>
                      <rect
                        className={ui.className("report-3-2859", "dd")}
                        data-dd={"1"}
                        data-cat={"Anil"}
                        data-sv={"Overdue"}
                        x={"180"}
                        y={"163"}
                        width={"23.666666666666664"}
                        height={"16"}
                        rx={"0"}
                        fill={"#1B5E3F"}
                        data-native-key="report-3-2859"
                        onClick={(event) => ui.activate("report-3-2859", event)}
                      ></rect>
                      <rect
                        className={ui.className("report-3-2861", "dd")}
                        data-dd={"1"}
                        data-cat={"Anil"}
                        data-sv={"This week"}
                        x={"203.66666666666666"}
                        y={"163"}
                        width={"47.33333333333333"}
                        height={"16"}
                        rx={"0"}
                        fill={"#C08A1E"}
                        data-native-key="report-3-2861"
                        onClick={(event) => ui.activate("report-3-2861", event)}
                      ></rect>
                      <g
                        className={ui.className("report-3-2863", "dd")}
                        data-dd={"1"}
                        data-cat={"Swapnil Rawal"}
                        data-native-key="report-3-2863"
                        onClick={(event) => ui.activate("report-3-2863", event)}
                      >
                        <rect
                          x={"0"}
                          y={"186"}
                          width={"560"}
                          height={"24"}
                          fill={"transparent"}
                          data-native-key="report-3-2864"
                        ></rect>
                        <rect
                          x={"180"}
                          y={"189"}
                          width={"284"}
                          height={"16"}
                          rx={"4"}
                          fill={"#F4F1EA"}
                          data-native-key="report-3-2865"
                        ></rect>
                        <text
                          x={"0"}
                          y={"201"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-3-2866"
                        >
                          {ui.text("report-3-2867", "Swapnil Rawal")}
                        </text>
                        <text
                          x={"560"}
                          y={"201"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"end"}
                          fontWeight={"700"}
                          data-native-key="report-3-2868"
                        >
                          {ui.text("report-3-2869", "2")}
                        </text>
                      </g>
                      <rect
                        className={ui.className("report-3-2870", "dd")}
                        data-dd={"1"}
                        data-cat={"Swapnil Rawal"}
                        data-sv={"Later"}
                        x={"180"}
                        y={"189"}
                        width={"47.33333333333333"}
                        height={"16"}
                        rx={"0"}
                        fill={"#2F5D8A"}
                        data-native-key="report-3-2870"
                        onClick={(event) => ui.activate("report-3-2870", event)}
                      ></rect>
                      <g
                        className={ui.className("report-3-2872", "dd")}
                        data-dd={"1"}
                        data-cat={"Ravi Teja"}
                        data-native-key="report-3-2872"
                        onClick={(event) => ui.activate("report-3-2872", event)}
                      >
                        <rect
                          x={"0"}
                          y={"212"}
                          width={"560"}
                          height={"24"}
                          fill={"transparent"}
                          data-native-key="report-3-2873"
                        ></rect>
                        <rect
                          x={"180"}
                          y={"215"}
                          width={"284"}
                          height={"16"}
                          rx={"4"}
                          fill={"#F4F1EA"}
                          data-native-key="report-3-2874"
                        ></rect>
                        <text
                          x={"0"}
                          y={"227"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-3-2875"
                        >
                          {ui.text("report-3-2876", "Ravi Teja")}
                        </text>
                        <text
                          x={"560"}
                          y={"227"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"end"}
                          fontWeight={"700"}
                          data-native-key="report-3-2877"
                        >
                          {ui.text("report-3-2878", "2")}
                        </text>
                      </g>
                      <rect
                        className={ui.className("report-3-2879", "dd")}
                        data-dd={"1"}
                        data-cat={"Ravi Teja"}
                        data-sv={"This week"}
                        x={"180"}
                        y={"215"}
                        width={"47.33333333333333"}
                        height={"16"}
                        rx={"0"}
                        fill={"#C08A1E"}
                        data-native-key="report-3-2879"
                        onClick={(event) => ui.activate("report-3-2879", event)}
                      ></rect>
                      <g
                        className={ui.className("report-3-2881", "dd")}
                        data-dd={"1"}
                        data-cat={"Amit Patil"}
                        data-native-key="report-3-2881"
                        onClick={(event) => ui.activate("report-3-2881", event)}
                      >
                        <rect
                          x={"0"}
                          y={"238"}
                          width={"560"}
                          height={"24"}
                          fill={"transparent"}
                          data-native-key="report-3-2882"
                        ></rect>
                        <rect
                          x={"180"}
                          y={"241"}
                          width={"284"}
                          height={"16"}
                          rx={"4"}
                          fill={"#F4F1EA"}
                          data-native-key="report-3-2883"
                        ></rect>
                        <text
                          x={"0"}
                          y={"253"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-3-2884"
                        >
                          {ui.text("report-3-2885", "Amit Patil")}
                        </text>
                        <text
                          x={"560"}
                          y={"253"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"end"}
                          fontWeight={"700"}
                          data-native-key="report-3-2886"
                        >
                          {ui.text("report-3-2887", "2")}
                        </text>
                      </g>
                      <rect
                        className={ui.className("report-3-2888", "dd")}
                        data-dd={"1"}
                        data-cat={"Amit Patil"}
                        data-sv={"This week"}
                        x={"180"}
                        y={"241"}
                        width={"47.33333333333333"}
                        height={"16"}
                        rx={"0"}
                        fill={"#C08A1E"}
                        data-native-key="report-3-2888"
                        onClick={(event) => ui.activate("report-3-2888", event)}
                      ></rect>
                    </svg>
                  </div>
                  <div
                    className={ui.className("report-3-2890", "rv-card")}
                    style={{ "--a": "#B5462B" }}
                    data-native-key="report-3-2890"
                  >
                    <h4 data-native-key="report-3-2891" onClick={(event) => ui.fold("report-3-2891", event)}>
                      {ui.text("report-3-2892", "Tasks by priority")}
                    </h4>
                    <div className={ui.className("report-3-2893", "sub")} data-native-key="report-3-2893">
                      {ui.text("report-3-2894", "Count of rows")}
                    </div>
                    <svg
                      viewBox={"0 0 560 230"}
                      width={"100%"}
                      role={"img"}
                      style={{ display: "block", fontFamily: "inherit", overflow: "visible" }}
                      data-native-key="report-3-2895"
                      onClick={(event) => ui.activate("report-3-2895", event)}
                    >
                      <line
                        x1={"46"}
                        x2={"552"}
                        y1={"200"}
                        y2={"200"}
                        stroke={"#ECE6D8"}
                        data-native-key="report-3-2896"
                      ></line>
                      <text
                        x={"40"}
                        y={"204"}
                        fontSize={"10"}
                        fill={"#5E6A63"}
                        textAnchor={"end"}
                        data-native-key="report-3-2897"
                      >
                        {ui.text("report-3-2898", "0")}
                      </text>
                      <line
                        x1={"46"}
                        x2={"552"}
                        y1={"155.5"}
                        y2={"155.5"}
                        stroke={"#ECE6D8"}
                        data-native-key="report-3-2899"
                      ></line>
                      <text
                        x={"40"}
                        y={"159.5"}
                        fontSize={"10"}
                        fill={"#5E6A63"}
                        textAnchor={"end"}
                        data-native-key="report-3-2900"
                      >
                        {ui.text("report-3-2901", "6")}
                      </text>
                      <line
                        x1={"46"}
                        x2={"552"}
                        y1={"111"}
                        y2={"111"}
                        stroke={"#ECE6D8"}
                        data-native-key="report-3-2902"
                      ></line>
                      <text
                        x={"40"}
                        y={"115"}
                        fontSize={"10"}
                        fill={"#5E6A63"}
                        textAnchor={"end"}
                        data-native-key="report-3-2903"
                      >
                        {ui.text("report-3-2904", "13")}
                      </text>
                      <line
                        x1={"46"}
                        x2={"552"}
                        y1={"66.5"}
                        y2={"66.5"}
                        stroke={"#ECE6D8"}
                        data-native-key="report-3-2905"
                      ></line>
                      <text
                        x={"40"}
                        y={"70.5"}
                        fontSize={"10"}
                        fill={"#5E6A63"}
                        textAnchor={"end"}
                        data-native-key="report-3-2906"
                      >
                        {ui.text("report-3-2907", "19")}
                      </text>
                      <line
                        x1={"46"}
                        x2={"552"}
                        y1={"22"}
                        y2={"22"}
                        stroke={"#ECE6D8"}
                        data-native-key="report-3-2908"
                      ></line>
                      <text
                        x={"40"}
                        y={"26"}
                        fontSize={"10"}
                        fill={"#5E6A63"}
                        textAnchor={"end"}
                        data-native-key="report-3-2909"
                      >
                        {ui.text("report-3-2910", "25")}
                      </text>
                      <g
                        className={ui.className("report-3-2911", "dd")}
                        data-dd={"2"}
                        data-cat={"High"}
                        data-native-key="report-3-2911"
                        onClick={(event) => ui.activate("report-3-2911", event)}
                      >
                        <rect
                          x={"46"}
                          y={"22"}
                          width={"168.66666666666666"}
                          height={"208"}
                          fill={"transparent"}
                          data-native-key="report-3-2912"
                        ></rect>
                        <text
                          x={"130.33333333333331"}
                          y={"220"}
                          fontSize={"10"}
                          fill={"#5E6A63"}
                          textAnchor={"middle"}
                          data-native-key="report-3-2913"
                        >
                          {ui.text("report-3-2914", "High")}
                        </text>
                      </g>
                      <rect
                        className={ui.className("report-3-2915", "dd")}
                        data-dd={"2"}
                        data-cat={"High"}
                        x={"113.33333333333333"}
                        y={"50.48000000000002"}
                        width={"34"}
                        height={"149.51999999999998"}
                        rx={"3"}
                        fill={"#2E8B57"}
                        data-native-key="report-3-2915"
                        onClick={(event) => ui.activate("report-3-2915", event)}
                      ></rect>
                      <g
                        className={ui.className("report-3-2917", "dd")}
                        data-dd={"2"}
                        data-cat={"High"}
                        data-native-key="report-3-2917"
                        onClick={(event) => ui.activate("report-3-2917", event)}
                      >
                        <text
                          x={"130.33333333333331"}
                          y={"45.48000000000002"}
                          fontSize={"10.5"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"700"}
                          data-native-key="report-3-2918"
                        >
                          {ui.text("report-3-2919", "21")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-3-2920", "dd")}
                        data-dd={"2"}
                        data-cat={"Medium"}
                        data-native-key="report-3-2920"
                        onClick={(event) => ui.activate("report-3-2920", event)}
                      >
                        <rect
                          x={"214.66666666666666"}
                          y={"22"}
                          width={"168.66666666666666"}
                          height={"208"}
                          fill={"transparent"}
                          data-native-key="report-3-2921"
                        ></rect>
                        <text
                          x={"299"}
                          y={"220"}
                          fontSize={"10"}
                          fill={"#5E6A63"}
                          textAnchor={"middle"}
                          data-native-key="report-3-2922"
                        >
                          {ui.text("report-3-2923", "Medium")}
                        </text>
                      </g>
                      <rect
                        className={ui.className("report-3-2924", "dd")}
                        data-dd={"2"}
                        data-cat={"Medium"}
                        x={"282"}
                        y={"36.23999999999998"}
                        width={"34"}
                        height={"163.76000000000002"}
                        rx={"3"}
                        fill={"#D4A017"}
                        data-native-key="report-3-2924"
                        onClick={(event) => ui.activate("report-3-2924", event)}
                      ></rect>
                      <g
                        className={ui.className("report-3-2926", "dd")}
                        data-dd={"2"}
                        data-cat={"Medium"}
                        data-native-key="report-3-2926"
                        onClick={(event) => ui.activate("report-3-2926", event)}
                      >
                        <text
                          x={"299"}
                          y={"31.23999999999998"}
                          fontSize={"10.5"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"700"}
                          data-native-key="report-3-2927"
                        >
                          {ui.text("report-3-2928", "23")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-3-2929", "dd")}
                        data-dd={"2"}
                        data-cat={"Low"}
                        data-native-key="report-3-2929"
                        onClick={(event) => ui.activate("report-3-2929", event)}
                      >
                        <rect
                          x={"383.3333333333333"}
                          y={"22"}
                          width={"168.66666666666666"}
                          height={"208"}
                          fill={"transparent"}
                          data-native-key="report-3-2930"
                        ></rect>
                        <text
                          x={"467.66666666666663"}
                          y={"220"}
                          fontSize={"10"}
                          fill={"#5E6A63"}
                          textAnchor={"middle"}
                          data-native-key="report-3-2931"
                        >
                          {ui.text("report-3-2932", "Low")}
                        </text>
                      </g>
                      <rect
                        className={ui.className("report-3-2933", "dd")}
                        data-dd={"2"}
                        data-cat={"Low"}
                        x={"450.66666666666663"}
                        y={"128.8"}
                        width={"34"}
                        height={"71.2"}
                        rx={"3"}
                        fill={"#C0392B"}
                        data-native-key="report-3-2933"
                        onClick={(event) => ui.activate("report-3-2933", event)}
                      ></rect>
                      <g
                        className={ui.className("report-3-2935", "dd")}
                        data-dd={"2"}
                        data-cat={"Low"}
                        data-native-key="report-3-2935"
                        onClick={(event) => ui.activate("report-3-2935", event)}
                      >
                        <text
                          x={"467.66666666666663"}
                          y={"123.80000000000001"}
                          fontSize={"10.5"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"700"}
                          data-native-key="report-3-2936"
                        >
                          {ui.text("report-3-2937", "10")}
                        </text>
                      </g>
                    </svg>
                  </div>
                  <div
                    className={ui.className("report-3-2938", "rv-card")}
                    style={{ "--a": "#2F5D8A" }}
                    data-native-key="report-3-2938"
                  >
                    <h4 data-native-key="report-3-2939" onClick={(event) => ui.fold("report-3-2939", event)}>
                      {ui.text("report-3-2940", "Manual vs follow-up tasks")}
                    </h4>
                    <div className={ui.className("report-3-2941", "sub")} data-native-key="report-3-2941">
                      {ui.text("report-3-2942", "Count of rows")}
                    </div>
                    <svg
                      viewBox={"0 0 540 190"}
                      width={"100%"}
                      role={"img"}
                      style={{ display: "block", fontFamily: "inherit", overflow: "visible" }}
                      data-native-key="report-3-2943"
                      onClick={(event) => ui.activate("report-3-2943", event)}
                    >
                      <path
                        className={ui.className("report-3-2944", "dd")}
                        data-dd={"3"}
                        data-cat={"Follow-up (auto)"}
                        d={"M92.00 12.00 A80 80 0 1 1 12.00 92.00 L42.00 92.00 A50 50 0 1 0 92.00 42.00 Z"}
                        fill={"#1B5E3F"}
                        stroke={"#fff"}
                        strokeWidth={"2"}
                        data-native-key="report-3-2944"
                        onClick={(event) => ui.activate("report-3-2944", event)}
                      ></path>
                      <path
                        className={ui.className("report-3-2946", "dd")}
                        data-dd={"3"}
                        data-cat={"Manual"}
                        d={"M12.00 92.00 A80 80 0 0 1 92.00 12.00 L92.00 42.00 A50 50 0 0 0 42.00 92.00 Z"}
                        fill={"#C08A1E"}
                        stroke={"#fff"}
                        strokeWidth={"2"}
                        data-native-key="report-3-2946"
                        onClick={(event) => ui.activate("report-3-2946", event)}
                      ></path>
                      <text
                        x={"92"}
                        y={"90"}
                        fontSize={"20"}
                        fill={"#1F2421"}
                        textAnchor={"middle"}
                        fontWeight={"700"}
                        data-native-key="report-3-2948"
                      >
                        {ui.text("report-3-2949", "56")}
                      </text>
                      <text
                        x={"92"}
                        y={"108"}
                        fontSize={"10.5"}
                        fill={"#5E6A63"}
                        textAnchor={"middle"}
                        data-native-key="report-3-2950"
                      >
                        {ui.text("report-3-2951", "total")}
                      </text>
                      <g
                        className={ui.className("report-3-2952", "dd")}
                        data-dd={"3"}
                        data-cat={"Follow-up (auto)"}
                        data-native-key="report-3-2952"
                        onClick={(event) => ui.activate("report-3-2952", event)}
                      >
                        <rect
                          x={"204"}
                          y={"7"}
                          width={"322"}
                          height={"21"}
                          fill={"transparent"}
                          data-native-key="report-3-2953"
                        ></rect>
                        <rect
                          x={"210"}
                          y={"12"}
                          width={"12"}
                          height={"12"}
                          rx={"3"}
                          fill={"#1B5E3F"}
                          data-native-key="report-3-2954"
                        ></rect>
                        <text
                          x={"230"}
                          y={"22"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-3-2955"
                        >
                          {ui.text("report-3-2956", "Follow-up (auto)")}
                        </text>
                        <text
                          x={"520"}
                          y={"22"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"end"}
                          fontWeight={"600"}
                          data-native-key="report-3-2957"
                        >
                          {ui.text("report-3-2958", "42  ·  75%")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-3-2959", "dd")}
                        data-dd={"3"}
                        data-cat={"Manual"}
                        data-native-key="report-3-2959"
                        onClick={(event) => ui.activate("report-3-2959", event)}
                      >
                        <rect
                          x={"204"}
                          y={"29"}
                          width={"322"}
                          height={"21"}
                          fill={"transparent"}
                          data-native-key="report-3-2960"
                        ></rect>
                        <rect
                          x={"210"}
                          y={"34"}
                          width={"12"}
                          height={"12"}
                          rx={"3"}
                          fill={"#C08A1E"}
                          data-native-key="report-3-2961"
                        ></rect>
                        <text
                          x={"230"}
                          y={"44"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-3-2962"
                        >
                          {ui.text("report-3-2963", "Manual")}
                        </text>
                        <text
                          x={"520"}
                          y={"44"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"end"}
                          fontWeight={"600"}
                          data-native-key="report-3-2964"
                        >
                          {ui.text("report-3-2965", "14  ·  25%")}
                        </text>
                      </g>
                    </svg>
                  </div>
                </div>
                <div
                  className={ui.className("report-3-2966", "rv-card rv-rows")}
                  style={{ "--a": "#2F5D8A" }}
                  data-native-key="report-3-2966"
                >
                  <h4 data-native-key="report-3-2967" onClick={(event) => ui.fold("report-3-2967", event)}>
                    {ui.text("report-3-2968", "All rows")}
                  </h4>
                  <div className={ui.className("report-3-2969", "sub")} data-native-key="report-3-2969">
                    {ui.text(
                      "report-3-2970",
                      "Exactly what the Excel Data sheet holds · click a lead to open it · source: Tasks board (To-Do · This Week · In Progress · Done), including the follow-up tasks created from leads",
                    )}
                  </div>
                  <div className={ui.className("report-3-2971", "rv-tbl")} data-native-key="report-3-2971">
                    <table className={ui.className("report-3-2972", "rv-t")} data-native-key="report-3-2972">
                      <thead data-native-key="report-3-2973">
                        <tr
                          data-native-key="report-3-2974"
                          onClick={(event) => ui.activate("report-3-2974", event)}
                        >
                          <th
                            className={ui.className("report-3-2975", "gs-h stk")}
                            data-rvs={"id"}
                            tabIndex={"0"}
                            title={"Sort by Task ID"}
                            aria-sort={"none"}
                            data-native-key="report-3-2975"
                            onClick={(event) => ui.activate("report-3-2975", event)}
                          >
                            {ui.text("report-3-2976", "Task ID")}
                          </th>
                          <th
                            className={ui.className("report-3-2977", "w gs-h stk stk2")}
                            data-rvs={"t"}
                            tabIndex={"0"}
                            title={"Sort by Task"}
                            aria-sort={"none"}
                            style={{ left: "0px" }}
                            data-native-key="report-3-2977"
                            onClick={(event) => ui.activate("report-3-2977", event)}
                          >
                            {ui.text("report-3-2978", "Task")}
                          </th>
                          <th
                            className={ui.className("report-3-2979", "w gs-h")}
                            data-rvs={"lead"}
                            tabIndex={"0"}
                            title={"Sort by Lead"}
                            aria-sort={"none"}
                            data-native-key="report-3-2979"
                            onClick={(event) => ui.activate("report-3-2979", event)}
                          >
                            {ui.text("report-3-2980", "Lead")}
                          </th>
                          <th
                            className={ui.className("report-3-2981", "gs-h")}
                            data-rvs={"p"}
                            tabIndex={"0"}
                            title={"Sort by Priority"}
                            aria-sort={"none"}
                            data-native-key="report-3-2981"
                            onClick={(event) => ui.activate("report-3-2981", event)}
                          >
                            {ui.text("report-3-2982", "Priority")}
                          </th>
                          <th
                            className={ui.className("report-3-2983", "gs-h")}
                            data-rvs={"col"}
                            tabIndex={"0"}
                            title={"Sort by Status"}
                            aria-sort={"none"}
                            data-native-key="report-3-2983"
                            onClick={(event) => ui.activate("report-3-2983", event)}
                          >
                            {ui.text("report-3-2984", "Status")}
                          </th>
                          <th
                            className={ui.className("report-3-2985", "gs-h")}
                            data-rvs={"a"}
                            tabIndex={"0"}
                            title={"Sort by Assignee (first)"}
                            aria-sort={"none"}
                            data-native-key="report-3-2985"
                            onClick={(event) => ui.activate("report-3-2985", event)}
                          >
                            {ui.text("report-3-2986", "Assignee (first)")}
                          </th>
                          <th
                            className={ui.className("report-3-2987", "gs-h")}
                            data-rvs={"aa"}
                            tabIndex={"0"}
                            title={"Sort by All assignees"}
                            aria-sort={"none"}
                            data-native-key="report-3-2987"
                            onClick={(event) => ui.activate("report-3-2987", event)}
                          >
                            {ui.text("report-3-2988", "All assignees")}
                          </th>
                          <th
                            className={ui.className("report-3-2989", "r gs-h")}
                            data-rvs={"n_as"}
                            tabIndex={"0"}
                            title={"Sort by People"}
                            aria-sort={"none"}
                            data-native-key="report-3-2989"
                            onClick={(event) => ui.activate("report-3-2989", event)}
                          >
                            {ui.text("report-3-2990", "People")}
                          </th>
                          <th
                            className={ui.className("report-3-2991", "gs-h")}
                            data-rvs={"by"}
                            tabIndex={"0"}
                            title={"Sort by Created by"}
                            aria-sort={"none"}
                            data-native-key="report-3-2991"
                            onClick={(event) => ui.activate("report-3-2991", event)}
                          >
                            {ui.text("report-3-2992", "Created by")}
                          </th>
                          <th
                            className={ui.className("report-3-2993", "gs-h")}
                            data-rvs={"c"}
                            tabIndex={"0"}
                            title={"Sort by Created"}
                            aria-sort={"none"}
                            data-native-key="report-3-2993"
                            onClick={(event) => ui.activate("report-3-2993", event)}
                          >
                            {ui.text("report-3-2994", "Created")}
                          </th>
                          <th
                            className={ui.className("report-3-2995", "gs-h")}
                            data-rvs={"due"}
                            tabIndex={"0"}
                            title={"Sort by Due"}
                            aria-sort={"none"}
                            data-native-key="report-3-2995"
                            onClick={(event) => ui.activate("report-3-2995", event)}
                          >
                            {ui.text("report-3-2996", "Due")}
                          </th>
                          <th
                            className={ui.className("report-3-2997", "gs-h")}
                            data-rvs={"dw"}
                            tabIndex={"0"}
                            title={"Sort by Due status"}
                            aria-sort={"none"}
                            data-native-key="report-3-2997"
                            onClick={(event) => ui.activate("report-3-2997", event)}
                          >
                            {ui.text("report-3-2998", "Due status")}
                          </th>
                          <th
                            className={ui.className("report-3-2999", "r gs-h")}
                            data-rvs={"age"}
                            tabIndex={"0"}
                            title={"Sort by Age (days)"}
                            aria-sort={"none"}
                            data-native-key="report-3-2999"
                            onClick={(event) => ui.activate("report-3-2999", event)}
                          >
                            {ui.text("report-3-3000", "Age (days)")}
                          </th>
                          <th
                            className={ui.className("report-3-3001", "gs-h")}
                            data-rvs={"auto"}
                            tabIndex={"0"}
                            title={"Sort by Type"}
                            aria-sort={"none"}
                            data-native-key="report-3-3001"
                            onClick={(event) => ui.activate("report-3-3001", event)}
                          >
                            {ui.text("report-3-3002", "Type")}
                          </th>
                          <th
                            className={ui.className("report-3-3003", "r gs-h")}
                            data-rvs={"cm"}
                            tabIndex={"0"}
                            title={"Sort by Comments"}
                            aria-sort={"none"}
                            data-native-key="report-3-3003"
                            onClick={(event) => ui.activate("report-3-3003", event)}
                          >
                            {ui.text("report-3-3004", "Comments")}
                          </th>
                        </tr>
                      </thead>
                      <tbody data-native-key="report-3-3005">
                        {ui.rows(
                          "report-3-3005",
                          <>
                            {ui.visible("report-3-3006") && (
                              <tr
                                data-native-key="report-3-3006"
                                onClick={(event) => ui.activate("report-3-3006", event)}
                              >
                                <td
                                  className={ui.className("report-3-3007", "stk")}
                                  data-native-key="report-3-3007"
                                >
                                  {ui.text("report-3-3008", "TSK-1902")}
                                </td>
                                <td
                                  className={ui.className("report-3-3009", "w stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-3-3009"
                                >
                                  {ui.text(
                                    "report-3-3010",
                                    "Dwarka Tiffins, Lakdi-ka-pul – 19 kg cylinder trial",
                                  )}
                                </td>
                                <td
                                  className={ui.className("report-3-3011", "w")}
                                  data-native-key="report-3-3011"
                                >
                                  {ui.text("report-3-3012", "Dwarka Tiffins")}
                                </td>
                                <td data-native-key="report-3-3013">
                                  <span
                                    className={ui.className("report-3-3014", "rv-pill")}
                                    style={{ background: "#E3F1E7", color: "#1B5E3F" }}
                                    data-native-key="report-3-3014"
                                  >
                                    {ui.text("report-3-3015", "High")}
                                  </span>
                                </td>
                                <td data-native-key="report-3-3016">{ui.text("report-3-3017", "To-Do")}</td>
                                <td data-native-key="report-3-3018">
                                  {ui.text("report-3-3019", "Sneha Verma")}
                                </td>
                                <td data-native-key="report-3-3020">
                                  {ui.text("report-3-3021", "Sneha Verma")}
                                </td>
                                <td
                                  className={ui.className("report-3-3022", "r num")}
                                  data-native-key="report-3-3022"
                                >
                                  {ui.text("report-3-3023", "1")}
                                </td>
                                <td data-native-key="report-3-3024">{ui.text("report-3-3025", "Dhiraj")}</td>
                                <td data-native-key="report-3-3026">
                                  {ui.text("report-3-3027", "16-Oct-2026")}
                                </td>
                                <td data-native-key="report-3-3028">
                                  {ui.text("report-3-3029", "28-Nov-2026")}
                                </td>
                                <td data-native-key="report-3-3030">
                                  <span
                                    className={ui.className("report-3-3031", "rv-pill")}
                                    style={{ background: "#FBE4E0", color: "#A3241F" }}
                                    data-native-key="report-3-3031"
                                  >
                                    {ui.text("report-3-3032", "Overdue")}
                                  </span>
                                </td>
                                <td
                                  className={ui.className("report-3-3033", "r num")}
                                  data-native-key="report-3-3033"
                                >
                                  {ui.text("report-3-3034", "48")}
                                </td>
                                <td data-native-key="report-3-3035">
                                  {ui.text("report-3-3036", "Follow-up (auto)")}
                                </td>
                                <td
                                  className={ui.className("report-3-3037", "r num")}
                                  data-native-key="report-3-3037"
                                >
                                  {ui.text("report-3-3038", "2")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-3-3039") && (
                              <tr
                                data-native-key="report-3-3039"
                                onClick={(event) => ui.activate("report-3-3039", event)}
                              >
                                <td
                                  className={ui.className("report-3-3040", "stk")}
                                  data-native-key="report-3-3040"
                                >
                                  {ui.text("report-3-3041", "TSK-1903")}
                                </td>
                                <td
                                  className={ui.className("report-3-3042", "w stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-3-3042"
                                >
                                  {ui.text("report-3-3043", "Sangam Dhaba – commercial LPG pitch")}
                                </td>
                                <td
                                  className={ui.className("report-3-3044", "w")}
                                  data-native-key="report-3-3044"
                                >
                                  {ui.text("report-3-3045", "Sangam Dhaba")}
                                </td>
                                <td data-native-key="report-3-3046">
                                  <span
                                    className={ui.className("report-3-3047", "rv-pill")}
                                    style={{ background: "#FFF2CC", color: "#8A6400" }}
                                    data-native-key="report-3-3047"
                                  >
                                    {ui.text("report-3-3048", "Medium")}
                                  </span>
                                </td>
                                <td data-native-key="report-3-3049">{ui.text("report-3-3050", "To-Do")}</td>
                                <td data-native-key="report-3-3051">
                                  {ui.text("report-3-3052", "Sneha Verma")}
                                </td>
                                <td data-native-key="report-3-3053">
                                  {ui.text("report-3-3054", "Sneha Verma")}
                                </td>
                                <td
                                  className={ui.className("report-3-3055", "r num")}
                                  data-native-key="report-3-3055"
                                >
                                  {ui.text("report-3-3056", "1")}
                                </td>
                                <td data-native-key="report-3-3057">{ui.text("report-3-3058", "Dhiraj")}</td>
                                <td data-native-key="report-3-3059">
                                  {ui.text("report-3-3060", "16-Oct-2026")}
                                </td>
                                <td data-native-key="report-3-3061">
                                  {ui.text("report-3-3062", "05-Dec-2026")}
                                </td>
                                <td data-native-key="report-3-3063">
                                  {ui.text("report-3-3064", "This week")}
                                </td>
                                <td
                                  className={ui.className("report-3-3065", "r num")}
                                  data-native-key="report-3-3065"
                                >
                                  {ui.text("report-3-3066", "48")}
                                </td>
                                <td data-native-key="report-3-3067">
                                  {ui.text("report-3-3068", "Follow-up (auto)")}
                                </td>
                                <td
                                  className={ui.className("report-3-3069", "r num")}
                                  data-native-key="report-3-3069"
                                >
                                  {ui.text("report-3-3070", "0")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-3-3071") && (
                              <tr
                                data-native-key="report-3-3071"
                                onClick={(event) => ui.activate("report-3-3071", event)}
                              >
                                <td
                                  className={ui.className("report-3-3072", "stk")}
                                  data-native-key="report-3-3072"
                                >
                                  {ui.text("report-3-3073", "TSK-1904")}
                                </td>
                                <td
                                  className={ui.className("report-3-3074", "w stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-3-3074"
                                >
                                  {ui.text("report-3-3075", "Khadyam Tiffins – collect KYC documents")}
                                </td>
                                <td
                                  className={ui.className("report-3-3076", "w")}
                                  data-native-key="report-3-3076"
                                >
                                  {ui.text("report-3-3077", "Khadyam Tiffins")}
                                </td>
                                <td data-native-key="report-3-3078">
                                  <span
                                    className={ui.className("report-3-3079", "rv-pill")}
                                    style={{ background: "#FBE4E0", color: "#A3241F" }}
                                    data-native-key="report-3-3079"
                                  >
                                    {ui.text("report-3-3080", "Low")}
                                  </span>
                                </td>
                                <td data-native-key="report-3-3081">{ui.text("report-3-3082", "To-Do")}</td>
                                <td data-native-key="report-3-3083">
                                  {ui.text("report-3-3084", "Sneha Verma")}
                                </td>
                                <td data-native-key="report-3-3085">
                                  {ui.text("report-3-3086", "Sneha Verma")}
                                </td>
                                <td
                                  className={ui.className("report-3-3087", "r num")}
                                  data-native-key="report-3-3087"
                                >
                                  {ui.text("report-3-3088", "1")}
                                </td>
                                <td data-native-key="report-3-3089">{ui.text("report-3-3090", "Dhiraj")}</td>
                                <td data-native-key="report-3-3091">
                                  {ui.text("report-3-3092", "16-Oct-2026")}
                                </td>
                                <td data-native-key="report-3-3093">
                                  {ui.text("report-3-3094", "10-Dec-2026")}
                                </td>
                                <td data-native-key="report-3-3095">
                                  {ui.text("report-3-3096", "This week")}
                                </td>
                                <td
                                  className={ui.className("report-3-3097", "r num")}
                                  data-native-key="report-3-3097"
                                >
                                  {ui.text("report-3-3098", "48")}
                                </td>
                                <td data-native-key="report-3-3099">
                                  {ui.text("report-3-3100", "Follow-up (auto)")}
                                </td>
                                <td
                                  className={ui.className("report-3-3101", "r num")}
                                  data-native-key="report-3-3101"
                                >
                                  {ui.text("report-3-3102", "0")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-3-3103") && (
                              <tr
                                data-native-key="report-3-3103"
                                onClick={(event) => ui.activate("report-3-3103", event)}
                              >
                                <td
                                  className={ui.className("report-3-3104", "stk")}
                                  data-native-key="report-3-3104"
                                >
                                  {ui.text("report-3-3105", "TSK-1899")}
                                </td>
                                <td
                                  className={ui.className("report-3-3106", "w stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-3-3106"
                                >
                                  {ui.text(
                                    "report-3-3107",
                                    "Sri Balaji Family Dhaba – first cylinder delivery",
                                  )}
                                </td>
                                <td
                                  className={ui.className("report-3-3108", "w")}
                                  data-native-key="report-3-3108"
                                >
                                  {ui.text("report-3-3109", "Sri Balaji Family Dhaba")}
                                </td>
                                <td data-native-key="report-3-3110">
                                  <span
                                    className={ui.className("report-3-3111", "rv-pill")}
                                    style={{ background: "#FFF2CC", color: "#8A6400" }}
                                    data-native-key="report-3-3111"
                                  >
                                    {ui.text("report-3-3112", "Medium")}
                                  </span>
                                </td>
                                <td data-native-key="report-3-3113">{ui.text("report-3-3114", "To-Do")}</td>
                                <td data-native-key="report-3-3115">{ui.text("report-3-3116", "Akshay")}</td>
                                <td data-native-key="report-3-3117">{ui.text("report-3-3118", "Akshay")}</td>
                                <td
                                  className={ui.className("report-3-3119", "r num")}
                                  data-native-key="report-3-3119"
                                >
                                  {ui.text("report-3-3120", "1")}
                                </td>
                                <td data-native-key="report-3-3121">{ui.text("report-3-3122", "Priya")}</td>
                                <td data-native-key="report-3-3123">
                                  {ui.text("report-3-3124", "15-Oct-2026")}
                                </td>
                                <td data-native-key="report-3-3125">
                                  {ui.text("report-3-3126", "01-Dec-2026")}
                                </td>
                                <td data-native-key="report-3-3127">
                                  <span
                                    className={ui.className("report-3-3128", "rv-pill")}
                                    style={{ background: "#FBE4E0", color: "#A3241F" }}
                                    data-native-key="report-3-3128"
                                  >
                                    {ui.text("report-3-3129", "Overdue")}
                                  </span>
                                </td>
                                <td
                                  className={ui.className("report-3-3130", "r num")}
                                  data-native-key="report-3-3130"
                                >
                                  {ui.text("report-3-3131", "49")}
                                </td>
                                <td data-native-key="report-3-3132">{ui.text("report-3-3133", "Manual")}</td>
                                <td
                                  className={ui.className("report-3-3134", "r num")}
                                  data-native-key="report-3-3134"
                                >
                                  {ui.text("report-3-3135", "0")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-3-3136") && (
                              <tr
                                data-native-key="report-3-3136"
                                onClick={(event) => ui.activate("report-3-3136", event)}
                              >
                                <td
                                  className={ui.className("report-3-3137", "stk")}
                                  data-native-key="report-3-3137"
                                >
                                  {ui.text("report-3-3138", "TSK-1873")}
                                </td>
                                <td
                                  className={ui.className("report-3-3139", "w stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-3-3139"
                                >
                                  {ui.text("report-3-3140", "Send revised quote to MRK Castings")}
                                </td>
                                <td
                                  className={ui.className("report-3-3141", "w")}
                                  data-native-key="report-3-3141"
                                >
                                  {ui.text("report-3-3142", "MRK Castings")}
                                </td>
                                <td data-native-key="report-3-3143">{ui.text("report-3-3144", "Urgent")}</td>
                                <td data-native-key="report-3-3145">{ui.text("report-3-3146", "To-Do")}</td>
                                <td data-native-key="report-3-3147">
                                  {ui.text("report-3-3148", "Sneha Verma")}
                                </td>
                                <td data-native-key="report-3-3149">
                                  {ui.text("report-3-3150", "Sneha Verma")}
                                </td>
                                <td
                                  className={ui.className("report-3-3151", "r num")}
                                  data-native-key="report-3-3151"
                                >
                                  {ui.text("report-3-3152", "1")}
                                </td>
                                <td data-native-key="report-3-3153">{ui.text("report-3-3154", "Priya")}</td>
                                <td data-native-key="report-3-3155">
                                  {ui.text("report-3-3156", "27-Nov-2026")}
                                </td>
                                <td data-native-key="report-3-3157">
                                  {ui.text("report-3-3158", "04-Dec-2026")}
                                </td>
                                <td data-native-key="report-3-3159">
                                  {ui.text("report-3-3160", "This week")}
                                </td>
                                <td
                                  className={ui.className("report-3-3161", "r num")}
                                  data-native-key="report-3-3161"
                                >
                                  {ui.text("report-3-3162", "6")}
                                </td>
                                <td data-native-key="report-3-3163">
                                  {ui.text("report-3-3164", "Follow-up (auto)")}
                                </td>
                                <td
                                  className={ui.className("report-3-3165", "r num")}
                                  data-native-key="report-3-3165"
                                >
                                  {ui.text("report-3-3166", "5")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-3-3167") && (
                              <tr
                                data-native-key="report-3-3167"
                                onClick={(event) => ui.activate("report-3-3167", event)}
                              >
                                <td
                                  className={ui.className("report-3-3168", "stk")}
                                  data-native-key="report-3-3168"
                                >
                                  {ui.text("report-3-3169", "TSK-1881")}
                                </td>
                                <td
                                  className={ui.className("report-3-3170", "w stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-3-3170"
                                >
                                  {ui.text("report-3-3171", "Collect GST certificate from Kakatiya Foods")}
                                </td>
                                <td
                                  className={ui.className("report-3-3172", "w")}
                                  data-native-key="report-3-3172"
                                >
                                  {ui.text("report-3-3173", "Kakatiya Foods")}
                                </td>
                                <td data-native-key="report-3-3174">
                                  <span
                                    className={ui.className("report-3-3175", "rv-pill")}
                                    style={{ background: "#FFF2CC", color: "#8A6400" }}
                                    data-native-key="report-3-3175"
                                  >
                                    {ui.text("report-3-3176", "Medium")}
                                  </span>
                                </td>
                                <td data-native-key="report-3-3177">{ui.text("report-3-3178", "To-Do")}</td>
                                <td data-native-key="report-3-3179">
                                  {ui.text("report-3-3180", "Ravi Kumar")}
                                </td>
                                <td data-native-key="report-3-3181">
                                  {ui.text("report-3-3182", "Ravi Kumar")}
                                </td>
                                <td
                                  className={ui.className("report-3-3183", "r num")}
                                  data-native-key="report-3-3183"
                                >
                                  {ui.text("report-3-3184", "1")}
                                </td>
                                <td data-native-key="report-3-3185">{ui.text("report-3-3186", "Dhiraj")}</td>
                                <td data-native-key="report-3-3187">
                                  {ui.text("report-3-3188", "03-Dec-2026")}
                                </td>
                                <td data-native-key="report-3-3189">
                                  {ui.text("report-3-3190", "06-Dec-2026")}
                                </td>
                                <td data-native-key="report-3-3191">
                                  {ui.text("report-3-3192", "This week")}
                                </td>
                                <td
                                  className={ui.className("report-3-3193", "r num")}
                                  data-native-key="report-3-3193"
                                >
                                  {ui.text("report-3-3194", "0")}
                                </td>
                                <td data-native-key="report-3-3195">{ui.text("report-3-3196", "Manual")}</td>
                                <td
                                  className={ui.className("report-3-3197", "r num")}
                                  data-native-key="report-3-3197"
                                >
                                  {ui.text("report-3-3198", "0")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-3-3199") && (
                              <tr
                                data-native-key="report-3-3199"
                                onClick={(event) => ui.activate("report-3-3199", event)}
                              >
                                <td
                                  className={ui.className("report-3-3200", "stk")}
                                  data-native-key="report-3-3200"
                                >
                                  {ui.text("report-3-3201", "TSK-1866")}
                                </td>
                                <td
                                  className={ui.className("report-3-3202", "w stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-3-3202"
                                >
                                  {ui.text("report-3-3203", "Site survey – Bharat Polymers, Jeedimetla")}
                                </td>
                                <td
                                  className={ui.className("report-3-3204", "w")}
                                  data-native-key="report-3-3204"
                                >
                                  {ui.text("report-3-3205", "Bharat Polymers")}
                                </td>
                                <td data-native-key="report-3-3206">
                                  <span
                                    className={ui.className("report-3-3207", "rv-pill")}
                                    style={{ background: "#E3F1E7", color: "#1B5E3F" }}
                                    data-native-key="report-3-3207"
                                  >
                                    {ui.text("report-3-3208", "High")}
                                  </span>
                                </td>
                                <td data-native-key="report-3-3209">{ui.text("report-3-3210", "To-Do")}</td>
                                <td data-native-key="report-3-3211">
                                  {ui.text("report-3-3212", "Ravi Kumar")}
                                </td>
                                <td data-native-key="report-3-3213">
                                  {ui.text("report-3-3214", "Ravi Kumar")}
                                </td>
                                <td
                                  className={ui.className("report-3-3215", "r num")}
                                  data-native-key="report-3-3215"
                                >
                                  {ui.text("report-3-3216", "1")}
                                </td>
                                <td data-native-key="report-3-3217">{ui.text("report-3-3218", "Priya")}</td>
                                <td data-native-key="report-3-3219">
                                  {ui.text("report-3-3220", "20-Nov-2026")}
                                </td>
                                <td data-native-key="report-3-3221">
                                  {ui.text("report-3-3222", "03-Dec-2026")}
                                </td>
                                <td data-native-key="report-3-3223">
                                  {ui.text("report-3-3224", "This week")}
                                </td>
                                <td
                                  className={ui.className("report-3-3225", "r num")}
                                  data-native-key="report-3-3225"
                                >
                                  {ui.text("report-3-3226", "13")}
                                </td>
                                <td data-native-key="report-3-3227">{ui.text("report-3-3228", "Manual")}</td>
                                <td
                                  className={ui.className("report-3-3229", "r num")}
                                  data-native-key="report-3-3229"
                                >
                                  {ui.text("report-3-3230", "1")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-3-3231") && (
                              <tr
                                data-native-key="report-3-3231"
                                onClick={(event) => ui.activate("report-3-3231", event)}
                              >
                                <td
                                  className={ui.className("report-3-3232", "stk")}
                                  data-native-key="report-3-3232"
                                >
                                  {ui.text("report-3-3233", "TSK-1840")}
                                </td>
                                <td
                                  className={ui.className("report-3-3234", "w stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-3-3234"
                                >
                                  {ui.text("report-3-3235", "Renew PESO licence documents")}
                                </td>
                                <td
                                  className={ui.className("report-3-3236", "w")}
                                  data-native-key="report-3-3236"
                                >
                                  {ui.text("report-3-3237", "—")}
                                </td>
                                <td data-native-key="report-3-3238">
                                  <span
                                    className={ui.className("report-3-3239", "rv-pill")}
                                    style={{ background: "#E3F1E7", color: "#1B5E3F" }}
                                    data-native-key="report-3-3239"
                                  >
                                    {ui.text("report-3-3240", "High")}
                                  </span>
                                </td>
                                <td data-native-key="report-3-3241">{ui.text("report-3-3242", "To-Do")}</td>
                                <td data-native-key="report-3-3243">
                                  {ui.text("report-3-3244", "Swapnil Rawal")}
                                </td>
                                <td data-native-key="report-3-3245">
                                  {ui.text("report-3-3246", "Swapnil Rawal")}
                                </td>
                                <td
                                  className={ui.className("report-3-3247", "r num")}
                                  data-native-key="report-3-3247"
                                >
                                  {ui.text("report-3-3248", "1")}
                                </td>
                                <td data-native-key="report-3-3249">
                                  {ui.text("report-3-3250", "Rajender Reddy")}
                                </td>
                                <td data-native-key="report-3-3251">
                                  {ui.text("report-3-3252", "02-Nov-2026")}
                                </td>
                                <td data-native-key="report-3-3253">
                                  {ui.text("report-3-3254", "15-Dec-2026")}
                                </td>
                                <td data-native-key="report-3-3255">{ui.text("report-3-3256", "Later")}</td>
                                <td
                                  className={ui.className("report-3-3257", "r num")}
                                  data-native-key="report-3-3257"
                                >
                                  {ui.text("report-3-3258", "31")}
                                </td>
                                <td data-native-key="report-3-3259">{ui.text("report-3-3260", "Manual")}</td>
                                <td
                                  className={ui.className("report-3-3261", "r num")}
                                  data-native-key="report-3-3261"
                                >
                                  {ui.text("report-3-3262", "0")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-3-3263") && (
                              <tr
                                data-native-key="report-3-3263"
                                onClick={(event) => ui.activate("report-3-3263", event)}
                              >
                                <td
                                  className={ui.className("report-3-3264", "stk")}
                                  data-native-key="report-3-3264"
                                >
                                  {ui.text("report-3-3265", "TSK-1879")}
                                </td>
                                <td
                                  className={ui.className("report-3-3266", "w stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-3-3266"
                                >
                                  {ui.text("report-3-3267", "Vendor KYC – Shree Gas Equipments")}
                                </td>
                                <td
                                  className={ui.className("report-3-3268", "w")}
                                  data-native-key="report-3-3268"
                                >
                                  {ui.text("report-3-3269", "—")}
                                </td>
                                <td data-native-key="report-3-3270">
                                  <span
                                    className={ui.className("report-3-3271", "rv-pill")}
                                    style={{ background: "#FBE4E0", color: "#A3241F" }}
                                    data-native-key="report-3-3271"
                                  >
                                    {ui.text("report-3-3272", "Low")}
                                  </span>
                                </td>
                                <td data-native-key="report-3-3273">{ui.text("report-3-3274", "To-Do")}</td>
                                <td data-native-key="report-3-3275">
                                  {ui.text("report-3-3276", "Swapnil Rawal")}
                                </td>
                                <td data-native-key="report-3-3277">
                                  {ui.text("report-3-3278", "Swapnil Rawal")}
                                </td>
                                <td
                                  className={ui.className("report-3-3279", "r num")}
                                  data-native-key="report-3-3279"
                                >
                                  {ui.text("report-3-3280", "1")}
                                </td>
                                <td data-native-key="report-3-3281">{ui.text("report-3-3282", "Priya")}</td>
                                <td data-native-key="report-3-3283">
                                  {ui.text("report-3-3284", "25-Nov-2026")}
                                </td>
                                <td data-native-key="report-3-3285">
                                  {ui.text("report-3-3286", "12-Dec-2026")}
                                </td>
                                <td data-native-key="report-3-3287">{ui.text("report-3-3288", "Later")}</td>
                                <td
                                  className={ui.className("report-3-3289", "r num")}
                                  data-native-key="report-3-3289"
                                >
                                  {ui.text("report-3-3290", "8")}
                                </td>
                                <td data-native-key="report-3-3291">{ui.text("report-3-3292", "Manual")}</td>
                                <td
                                  className={ui.className("report-3-3293", "r num")}
                                  data-native-key="report-3-3293"
                                >
                                  {ui.text("report-3-3294", "0")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-3-3295") && (
                              <tr
                                data-native-key="report-3-3295"
                                onClick={(event) => ui.activate("report-3-3295", event)}
                              >
                                <td
                                  className={ui.className("report-3-3296", "stk")}
                                  data-native-key="report-3-3296"
                                >
                                  {ui.text("report-3-3297", "TSK-1797")}
                                </td>
                                <td
                                  className={ui.className("report-3-3298", "w stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-3-3298"
                                >
                                  {ui.text("report-3-3299", "Maryadha Ramana – cylinder bank sizing")}
                                </td>
                                <td
                                  className={ui.className("report-3-3300", "w")}
                                  data-native-key="report-3-3300"
                                >
                                  {ui.text("report-3-3301", "Maryadha Ramana")}
                                </td>
                                <td data-native-key="report-3-3302">
                                  <span
                                    className={ui.className("report-3-3303", "rv-pill")}
                                    style={{ background: "#FFF2CC", color: "#8A6400" }}
                                    data-native-key="report-3-3303"
                                  >
                                    {ui.text("report-3-3304", "Medium")}
                                  </span>
                                </td>
                                <td data-native-key="report-3-3305">
                                  {ui.text("report-3-3306", "This Week")}
                                </td>
                                <td data-native-key="report-3-3307">
                                  {ui.text("report-3-3308", "Naveen Kumar S")}
                                </td>
                                <td data-native-key="report-3-3309">
                                  {ui.text("report-3-3310", "Naveen Kumar S")}
                                </td>
                                <td
                                  className={ui.className("report-3-3311", "r num")}
                                  data-native-key="report-3-3311"
                                >
                                  {ui.text("report-3-3312", "1")}
                                </td>
                                <td data-native-key="report-3-3313">
                                  {ui.text("report-3-3314", "Rajender Reddy")}
                                </td>
                                <td data-native-key="report-3-3315">
                                  {ui.text("report-3-3316", "24-Sep-2026")}
                                </td>
                                <td data-native-key="report-3-3317">
                                  {ui.text("report-3-3318", "04-Dec-2026")}
                                </td>
                                <td data-native-key="report-3-3319">
                                  {ui.text("report-3-3320", "This week")}
                                </td>
                                <td
                                  className={ui.className("report-3-3321", "r num")}
                                  data-native-key="report-3-3321"
                                >
                                  {ui.text("report-3-3322", "70")}
                                </td>
                                <td data-native-key="report-3-3323">
                                  {ui.text("report-3-3324", "Follow-up (auto)")}
                                </td>
                                <td
                                  className={ui.className("report-3-3325", "r num")}
                                  data-native-key="report-3-3325"
                                >
                                  {ui.text("report-3-3326", "0")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-3-3327") && (
                              <tr
                                data-native-key="report-3-3327"
                                onClick={(event) => ui.activate("report-3-3327", event)}
                              >
                                <td
                                  className={ui.className("report-3-3328", "stk")}
                                  data-native-key="report-3-3328"
                                >
                                  {ui.text("report-3-3329", "TSK-1884")}
                                </td>
                                <td
                                  className={ui.className("report-3-3330", "w stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-3-3330"
                                >
                                  {ui.text(
                                    "report-3-3331",
                                    "Prepare LPG conversion proposal – Deccan Alloys",
                                  )}
                                </td>
                                <td
                                  className={ui.className("report-3-3332", "w")}
                                  data-native-key="report-3-3332"
                                >
                                  {ui.text("report-3-3333", "Deccan Alloys Pvt Ltd")}
                                </td>
                                <td data-native-key="report-3-3334">
                                  <span
                                    className={ui.className("report-3-3335", "rv-pill")}
                                    style={{ background: "#E3F1E7", color: "#1B5E3F" }}
                                    data-native-key="report-3-3335"
                                  >
                                    {ui.text("report-3-3336", "High")}
                                  </span>
                                </td>
                                <td data-native-key="report-3-3337">
                                  {ui.text("report-3-3338", "This Week")}
                                </td>
                                <td data-native-key="report-3-3339">
                                  {ui.text("report-3-3340", "Sneha Verma")}
                                </td>
                                <td data-native-key="report-3-3341">
                                  {ui.text("report-3-3342", "Sneha Verma")}
                                </td>
                                <td
                                  className={ui.className("report-3-3343", "r num")}
                                  data-native-key="report-3-3343"
                                >
                                  {ui.text("report-3-3344", "1")}
                                </td>
                                <td data-native-key="report-3-3345">
                                  {ui.text("report-3-3346", "Sneha Verma")}
                                </td>
                                <td data-native-key="report-3-3347">
                                  {ui.text("report-3-3348", "03-Dec-2026")}
                                </td>
                                <td data-native-key="report-3-3349">
                                  {ui.text("report-3-3350", "05-Dec-2026")}
                                </td>
                                <td data-native-key="report-3-3351">
                                  {ui.text("report-3-3352", "This week")}
                                </td>
                                <td
                                  className={ui.className("report-3-3353", "r num")}
                                  data-native-key="report-3-3353"
                                >
                                  {ui.text("report-3-3354", "0")}
                                </td>
                                <td data-native-key="report-3-3355">
                                  {ui.text("report-3-3356", "Follow-up (auto)")}
                                </td>
                                <td
                                  className={ui.className("report-3-3357", "r num")}
                                  data-native-key="report-3-3357"
                                >
                                  {ui.text("report-3-3358", "0")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-3-3359") && (
                              <tr
                                data-native-key="report-3-3359"
                                onClick={(event) => ui.activate("report-3-3359", event)}
                              >
                                <td
                                  className={ui.className("report-3-3360", "stk")}
                                  data-native-key="report-3-3360"
                                >
                                  {ui.text("report-3-3361", "TSK-1858")}
                                </td>
                                <td
                                  className={ui.className("report-3-3362", "w stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-3-3362"
                                >
                                  {ui.text(
                                    "report-3-3363",
                                    "Hotel Minerva – 47.5 kg cylinder trial follow-up",
                                  )}
                                </td>
                                <td
                                  className={ui.className("report-3-3364", "w")}
                                  data-native-key="report-3-3364"
                                >
                                  {ui.text("report-3-3365", "Hotel Minerva Grand")}
                                </td>
                                <td data-native-key="report-3-3366">
                                  <span
                                    className={ui.className("report-3-3367", "rv-pill")}
                                    style={{ background: "#FFF2CC", color: "#8A6400" }}
                                    data-native-key="report-3-3367"
                                  >
                                    {ui.text("report-3-3368", "Medium")}
                                  </span>
                                </td>
                                <td data-native-key="report-3-3369">
                                  {ui.text("report-3-3370", "This Week")}
                                </td>
                                <td data-native-key="report-3-3371">{ui.text("report-3-3372", "Akshay")}</td>
                                <td data-native-key="report-3-3373">{ui.text("report-3-3374", "Akshay")}</td>
                                <td
                                  className={ui.className("report-3-3375", "r num")}
                                  data-native-key="report-3-3375"
                                >
                                  {ui.text("report-3-3376", "1")}
                                </td>
                                <td data-native-key="report-3-3377">{ui.text("report-3-3378", "Dhiraj")}</td>
                                <td data-native-key="report-3-3379">
                                  {ui.text("report-3-3380", "18-Nov-2026")}
                                </td>
                                <td data-native-key="report-3-3381">
                                  {ui.text("report-3-3382", "06-Dec-2026")}
                                </td>
                                <td data-native-key="report-3-3383">
                                  {ui.text("report-3-3384", "This week")}
                                </td>
                                <td
                                  className={ui.className("report-3-3385", "r num")}
                                  data-native-key="report-3-3385"
                                >
                                  {ui.text("report-3-3386", "15")}
                                </td>
                                <td data-native-key="report-3-3387">{ui.text("report-3-3388", "Manual")}</td>
                                <td
                                  className={ui.className("report-3-3389", "r num")}
                                  data-native-key="report-3-3389"
                                >
                                  {ui.text("report-3-3390", "0")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-3-3391") && (
                              <tr
                                data-native-key="report-3-3391"
                                onClick={(event) => ui.activate("report-3-3391", event)}
                              >
                                <td
                                  className={ui.className("report-3-3392", "stk")}
                                  data-native-key="report-3-3392"
                                >
                                  {ui.text("report-3-3393", "TSK-1702")}
                                </td>
                                <td
                                  className={ui.className("report-3-3394", "w stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-3-3394"
                                >
                                  {ui.text("report-3-3395", "Krupa Tiffin Centre – manifold installation")}
                                </td>
                                <td
                                  className={ui.className("report-3-3396", "w")}
                                  data-native-key="report-3-3396"
                                >
                                  {ui.text("report-3-3397", "Krupa Tiffin Centre")}
                                </td>
                                <td data-native-key="report-3-3398">
                                  <span
                                    className={ui.className("report-3-3399", "rv-pill")}
                                    style={{ background: "#E3F1E7", color: "#1B5E3F" }}
                                    data-native-key="report-3-3399"
                                  >
                                    {ui.text("report-3-3400", "High")}
                                  </span>
                                </td>
                                <td data-native-key="report-3-3401">
                                  {ui.text("report-3-3402", "In Progress")}
                                </td>
                                <td data-native-key="report-3-3403">
                                  {ui.text("report-3-3404", "Naveen Kumar S")}
                                </td>
                                <td data-native-key="report-3-3405">
                                  {ui.text("report-3-3406", "Naveen Kumar S")}
                                </td>
                                <td
                                  className={ui.className("report-3-3407", "r num")}
                                  data-native-key="report-3-3407"
                                >
                                  {ui.text("report-3-3408", "1")}
                                </td>
                                <td data-native-key="report-3-3409">
                                  {ui.text("report-3-3410", "Rajender Reddy")}
                                </td>
                                <td data-native-key="report-3-3411">
                                  {ui.text("report-3-3412", "27-Jun-2026")}
                                </td>
                                <td data-native-key="report-3-3413">
                                  {ui.text("report-3-3414", "08-Dec-2026")}
                                </td>
                                <td data-native-key="report-3-3415">
                                  {ui.text("report-3-3416", "This week")}
                                </td>
                                <td
                                  className={ui.className("report-3-3417", "r num")}
                                  data-native-key="report-3-3417"
                                >
                                  {ui.text("report-3-3418", "159")}
                                </td>
                                <td data-native-key="report-3-3419">{ui.text("report-3-3420", "Manual")}</td>
                                <td
                                  className={ui.className("report-3-3421", "r num")}
                                  data-native-key="report-3-3421"
                                >
                                  {ui.text("report-3-3422", "0")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-3-3423") && (
                              <tr
                                data-native-key="report-3-3423"
                                onClick={(event) => ui.activate("report-3-3423", event)}
                              >
                                <td
                                  className={ui.className("report-3-3424", "stk")}
                                  data-native-key="report-3-3424"
                                >
                                  {ui.text("report-3-3425", "TSK-1851")}
                                </td>
                                <td
                                  className={ui.className("report-3-3426", "w stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-3-3426"
                                >
                                  {ui.text("report-3-3427", "Annapurna Rice Mills – burner trial report")}
                                </td>
                                <td
                                  className={ui.className("report-3-3428", "w")}
                                  data-native-key="report-3-3428"
                                >
                                  {ui.text("report-3-3429", "Annapurna Rice Mills")}
                                </td>
                                <td data-native-key="report-3-3430">{ui.text("report-3-3431", "Urgent")}</td>
                                <td data-native-key="report-3-3432">
                                  {ui.text("report-3-3433", "In Progress")}
                                </td>
                                <td data-native-key="report-3-3434">{ui.text("report-3-3435", "Anil")}</td>
                                <td data-native-key="report-3-3436">{ui.text("report-3-3437", "Anil")}</td>
                                <td
                                  className={ui.className("report-3-3438", "r num")}
                                  data-native-key="report-3-3438"
                                >
                                  {ui.text("report-3-3439", "1")}
                                </td>
                                <td data-native-key="report-3-3440">{ui.text("report-3-3441", "Dhiraj")}</td>
                                <td data-native-key="report-3-3442">
                                  {ui.text("report-3-3443", "10-Nov-2026")}
                                </td>
                                <td data-native-key="report-3-3444">
                                  {ui.text("report-3-3445", "02-Dec-2026")}
                                </td>
                                <td data-native-key="report-3-3446">
                                  <span
                                    className={ui.className("report-3-3447", "rv-pill")}
                                    style={{ background: "#FBE4E0", color: "#A3241F" }}
                                    data-native-key="report-3-3447"
                                  >
                                    {ui.text("report-3-3448", "Overdue")}
                                  </span>
                                </td>
                                <td
                                  className={ui.className("report-3-3449", "r num")}
                                  data-native-key="report-3-3449"
                                >
                                  {ui.text("report-3-3450", "23")}
                                </td>
                                <td data-native-key="report-3-3451">
                                  {ui.text("report-3-3452", "Follow-up (auto)")}
                                </td>
                                <td
                                  className={ui.className("report-3-3453", "r num")}
                                  data-native-key="report-3-3453"
                                >
                                  {ui.text("report-3-3454", "4")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-3-3455") && (
                              <tr
                                data-native-key="report-3-3455"
                                onClick={(event) => ui.activate("report-3-3455", event)}
                              >
                                <td
                                  className={ui.className("report-3-3456", "stk")}
                                  data-native-key="report-3-3456"
                                >
                                  {ui.text("report-3-3457", "TSK-1887")}
                                </td>
                                <td
                                  className={ui.className("report-3-3458", "w stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-3-3458"
                                >
                                  {ui.text(
                                    "report-3-3459",
                                    "Sri Venkateswara Industries – share site photos with design",
                                  )}
                                </td>
                                <td
                                  className={ui.className("report-3-3460", "w")}
                                  data-native-key="report-3-3460"
                                >
                                  {ui.text("report-3-3461", "Sri Venkateswara Industries")}
                                </td>
                                <td data-native-key="report-3-3462">
                                  <span
                                    className={ui.className("report-3-3463", "rv-pill")}
                                    style={{ background: "#FBE4E0", color: "#A3241F" }}
                                    data-native-key="report-3-3463"
                                  >
                                    {ui.text("report-3-3464", "Low")}
                                  </span>
                                </td>
                                <td data-native-key="report-3-3465">
                                  {ui.text("report-3-3466", "In Progress")}
                                </td>
                                <td data-native-key="report-3-3467">{ui.text("report-3-3468", "Anil")}</td>
                                <td data-native-key="report-3-3469">{ui.text("report-3-3470", "Anil")}</td>
                                <td
                                  className={ui.className("report-3-3471", "r num")}
                                  data-native-key="report-3-3471"
                                >
                                  {ui.text("report-3-3472", "1")}
                                </td>
                                <td data-native-key="report-3-3473">{ui.text("report-3-3474", "Anil")}</td>
                                <td data-native-key="report-3-3475">
                                  {ui.text("report-3-3476", "03-Dec-2026")}
                                </td>
                                <td data-native-key="report-3-3477">
                                  {ui.text("report-3-3478", "04-Dec-2026")}
                                </td>
                                <td data-native-key="report-3-3479">
                                  {ui.text("report-3-3480", "This week")}
                                </td>
                                <td
                                  className={ui.className("report-3-3481", "r num")}
                                  data-native-key="report-3-3481"
                                >
                                  {ui.text("report-3-3482", "0")}
                                </td>
                                <td data-native-key="report-3-3483">{ui.text("report-3-3484", "Manual")}</td>
                                <td
                                  className={ui.className("report-3-3485", "r num")}
                                  data-native-key="report-3-3485"
                                >
                                  {ui.text("report-3-3486", "0")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-3-3487") && (
                              <tr
                                data-native-key="report-3-3487"
                                onClick={(event) => ui.activate("report-3-3487", event)}
                              >
                                <td
                                  className={ui.className("report-3-3488", "stk")}
                                  data-native-key="report-3-3488"
                                >
                                  {ui.text("report-3-3489", "TSK-1580")}
                                </td>
                                <td
                                  className={ui.className("report-3-3490", "w stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-3-3490"
                                >
                                  {ui.text("report-3-3491", "Sheela Foam Limited")}
                                </td>
                                <td
                                  className={ui.className("report-3-3492", "w")}
                                  data-native-key="report-3-3492"
                                >
                                  {ui.text("report-3-3493", "Sheela Foam Limited")}
                                </td>
                                <td data-native-key="report-3-3494">
                                  <span
                                    className={ui.className("report-3-3495", "rv-pill")}
                                    style={{ background: "#FFF2CC", color: "#8A6400" }}
                                    data-native-key="report-3-3495"
                                  >
                                    {ui.text("report-3-3496", "Medium")}
                                  </span>
                                </td>
                                <td data-native-key="report-3-3497">{ui.text("report-3-3498", "Done")}</td>
                                <td data-native-key="report-3-3499">{ui.text("report-3-3500", "Dhiraj")}</td>
                                <td data-native-key="report-3-3501">{ui.text("report-3-3502", "Dhiraj")}</td>
                                <td
                                  className={ui.className("report-3-3503", "r num")}
                                  data-native-key="report-3-3503"
                                >
                                  {ui.text("report-3-3504", "1")}
                                </td>
                                <td data-native-key="report-3-3505">
                                  {ui.text("report-3-3506", "Rajender Reddy")}
                                </td>
                                <td data-native-key="report-3-3507">
                                  {ui.text("report-3-3508", "30-Apr-2026")}
                                </td>
                                <td data-native-key="report-3-3509">
                                  {ui.text("report-3-3510", "14-May-2026")}
                                </td>
                                <td data-native-key="report-3-3511">
                                  <span
                                    className={ui.className("report-3-3512", "rv-pill")}
                                    style={{ background: "#E3F1E7", color: "#1B5E3F" }}
                                    data-native-key="report-3-3512"
                                  >
                                    {ui.text("report-3-3513", "Done")}
                                  </span>
                                </td>
                                <td
                                  className={ui.className("report-3-3514", "r num")}
                                  data-native-key="report-3-3514"
                                >
                                  {ui.text("report-3-3515", "217")}
                                </td>
                                <td data-native-key="report-3-3516">{ui.text("report-3-3517", "Manual")}</td>
                                <td
                                  className={ui.className("report-3-3518", "r num")}
                                  data-native-key="report-3-3518"
                                >
                                  {ui.text("report-3-3519", "0")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-3-3520") && (
                              <tr
                                data-native-key="report-3-3520"
                                onClick={(event) => ui.activate("report-3-3520", event)}
                              >
                                <td
                                  className={ui.className("report-3-3521", "stk")}
                                  data-native-key="report-3-3521"
                                >
                                  {ui.text("report-3-3522", "TSK-1571")}
                                </td>
                                <td
                                  className={ui.className("report-3-3523", "w stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-3-3523"
                                >
                                  {ui.text("report-3-3524", "Nilachal Bakery")}
                                </td>
                                <td
                                  className={ui.className("report-3-3525", "w")}
                                  data-native-key="report-3-3525"
                                >
                                  {ui.text("report-3-3526", "Nilachal Bakery")}
                                </td>
                                <td data-native-key="report-3-3527">
                                  <span
                                    className={ui.className("report-3-3528", "rv-pill")}
                                    style={{ background: "#FBE4E0", color: "#A3241F" }}
                                    data-native-key="report-3-3528"
                                  >
                                    {ui.text("report-3-3529", "Low")}
                                  </span>
                                </td>
                                <td data-native-key="report-3-3530">{ui.text("report-3-3531", "Done")}</td>
                                <td data-native-key="report-3-3532">{ui.text("report-3-3533", "Dhiraj")}</td>
                                <td data-native-key="report-3-3534">{ui.text("report-3-3535", "Dhiraj")}</td>
                                <td
                                  className={ui.className("report-3-3536", "r num")}
                                  data-native-key="report-3-3536"
                                >
                                  {ui.text("report-3-3537", "1")}
                                </td>
                                <td data-native-key="report-3-3538">
                                  {ui.text("report-3-3539", "Rajender Reddy")}
                                </td>
                                <td data-native-key="report-3-3540">
                                  {ui.text("report-3-3541", "20-Apr-2026")}
                                </td>
                                <td data-native-key="report-3-3542">
                                  {ui.text("report-3-3543", "05-May-2026")}
                                </td>
                                <td data-native-key="report-3-3544">
                                  <span
                                    className={ui.className("report-3-3545", "rv-pill")}
                                    style={{ background: "#E3F1E7", color: "#1B5E3F" }}
                                    data-native-key="report-3-3545"
                                  >
                                    {ui.text("report-3-3546", "Done")}
                                  </span>
                                </td>
                                <td
                                  className={ui.className("report-3-3547", "r num")}
                                  data-native-key="report-3-3547"
                                >
                                  {ui.text("report-3-3548", "227")}
                                </td>
                                <td data-native-key="report-3-3549">{ui.text("report-3-3550", "Manual")}</td>
                                <td
                                  className={ui.className("report-3-3551", "r num")}
                                  data-native-key="report-3-3551"
                                >
                                  {ui.text("report-3-3552", "0")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-3-3553") && (
                              <tr
                                data-native-key="report-3-3553"
                                onClick={(event) => ui.activate("report-3-3553", event)}
                              >
                                <td
                                  className={ui.className("report-3-3554", "stk")}
                                  data-native-key="report-3-3554"
                                >
                                  {ui.text("report-3-3555", "TSK-1640")}
                                </td>
                                <td
                                  className={ui.className("report-3-3556", "w stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-3-3556"
                                >
                                  {ui.text("report-3-3557", "Call SAPL Industries on 25 June")}
                                </td>
                                <td
                                  className={ui.className("report-3-3558", "w")}
                                  data-native-key="report-3-3558"
                                >
                                  {ui.text("report-3-3559", "SAPL Industries")}
                                </td>
                                <td data-native-key="report-3-3560">
                                  <span
                                    className={ui.className("report-3-3561", "rv-pill")}
                                    style={{ background: "#FFF2CC", color: "#8A6400" }}
                                    data-native-key="report-3-3561"
                                  >
                                    {ui.text("report-3-3562", "Medium")}
                                  </span>
                                </td>
                                <td data-native-key="report-3-3563">{ui.text("report-3-3564", "Done")}</td>
                                <td data-native-key="report-3-3565">{ui.text("report-3-3566", "Dhiraj")}</td>
                                <td data-native-key="report-3-3567">{ui.text("report-3-3568", "Dhiraj")}</td>
                                <td
                                  className={ui.className("report-3-3569", "r num")}
                                  data-native-key="report-3-3569"
                                >
                                  {ui.text("report-3-3570", "1")}
                                </td>
                                <td data-native-key="report-3-3571">{ui.text("report-3-3572", "Priya")}</td>
                                <td data-native-key="report-3-3573">
                                  {ui.text("report-3-3574", "10-Jun-2026")}
                                </td>
                                <td data-native-key="report-3-3575">
                                  {ui.text("report-3-3576", "25-Jun-2026")}
                                </td>
                                <td data-native-key="report-3-3577">
                                  <span
                                    className={ui.className("report-3-3578", "rv-pill")}
                                    style={{ background: "#E3F1E7", color: "#1B5E3F" }}
                                    data-native-key="report-3-3578"
                                  >
                                    {ui.text("report-3-3579", "Done")}
                                  </span>
                                </td>
                                <td
                                  className={ui.className("report-3-3580", "r num")}
                                  data-native-key="report-3-3580"
                                >
                                  {ui.text("report-3-3581", "176")}
                                </td>
                                <td data-native-key="report-3-3582">{ui.text("report-3-3583", "Manual")}</td>
                                <td
                                  className={ui.className("report-3-3584", "r num")}
                                  data-native-key="report-3-3584"
                                >
                                  {ui.text("report-3-3585", "0")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-3-3586") && (
                              <tr
                                data-native-key="report-3-3586"
                                onClick={(event) => ui.activate("report-3-3586", event)}
                              >
                                <td
                                  className={ui.className("report-3-3587", "stk")}
                                  data-native-key="report-3-3587"
                                >
                                  {ui.text("report-3-3588", "TSK-1755")}
                                </td>
                                <td
                                  className={ui.className("report-3-3589", "w stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-3-3589"
                                >
                                  {ui.text("report-3-3590", "Karachi Bakery")}
                                </td>
                                <td
                                  className={ui.className("report-3-3591", "w")}
                                  data-native-key="report-3-3591"
                                >
                                  {ui.text("report-3-3592", "Karachi Bakery")}
                                </td>
                                <td data-native-key="report-3-3593">
                                  <span
                                    className={ui.className("report-3-3594", "rv-pill")}
                                    style={{ background: "#FBE4E0", color: "#A3241F" }}
                                    data-native-key="report-3-3594"
                                  >
                                    {ui.text("report-3-3595", "Low")}
                                  </span>
                                </td>
                                <td data-native-key="report-3-3596">{ui.text("report-3-3597", "Done")}</td>
                                <td data-native-key="report-3-3598">
                                  {ui.text("report-3-3599", "Sneha Verma")}
                                </td>
                                <td data-native-key="report-3-3600">
                                  {ui.text("report-3-3601", "Sneha Verma")}
                                </td>
                                <td
                                  className={ui.className("report-3-3602", "r num")}
                                  data-native-key="report-3-3602"
                                >
                                  {ui.text("report-3-3603", "1")}
                                </td>
                                <td data-native-key="report-3-3604">{ui.text("report-3-3605", "Dhiraj")}</td>
                                <td data-native-key="report-3-3606">
                                  {ui.text("report-3-3607", "20-Aug-2026")}
                                </td>
                                <td data-native-key="report-3-3608">
                                  {ui.text("report-3-3609", "01-Sep-2026")}
                                </td>
                                <td data-native-key="report-3-3610">
                                  <span
                                    className={ui.className("report-3-3611", "rv-pill")}
                                    style={{ background: "#E3F1E7", color: "#1B5E3F" }}
                                    data-native-key="report-3-3611"
                                  >
                                    {ui.text("report-3-3612", "Done")}
                                  </span>
                                </td>
                                <td
                                  className={ui.className("report-3-3613", "r num")}
                                  data-native-key="report-3-3613"
                                >
                                  {ui.text("report-3-3614", "105")}
                                </td>
                                <td data-native-key="report-3-3615">{ui.text("report-3-3616", "Manual")}</td>
                                <td
                                  className={ui.className("report-3-3617", "r num")}
                                  data-native-key="report-3-3617"
                                >
                                  {ui.text("report-3-3618", "0")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-3-3619") && (
                              <tr
                                data-native-key="report-3-3619"
                                onClick={(event) => ui.activate("report-3-3619", event)}
                              >
                                <td
                                  className={ui.className("report-3-3620", "stk")}
                                  data-native-key="report-3-3620"
                                >
                                  {ui.text("report-3-3621", "TSK-1849")}
                                </td>
                                <td
                                  className={ui.className("report-3-3622", "w stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-3-3622"
                                >
                                  {ui.text("report-3-3623", "Venus Polymers – energy audit data")}
                                </td>
                                <td
                                  className={ui.className("report-3-3624", "w")}
                                  data-native-key="report-3-3624"
                                >
                                  {ui.text("report-3-3625", "Venus Polymers")}
                                </td>
                                <td data-native-key="report-3-3626">
                                  <span
                                    className={ui.className("report-3-3627", "rv-pill")}
                                    style={{ background: "#E3F1E7", color: "#1B5E3F" }}
                                    data-native-key="report-3-3627"
                                  >
                                    {ui.text("report-3-3628", "High")}
                                  </span>
                                </td>
                                <td data-native-key="report-3-3629">{ui.text("report-3-3630", "Done")}</td>
                                <td data-native-key="report-3-3631">{ui.text("report-3-3632", "Akshay")}</td>
                                <td data-native-key="report-3-3633">{ui.text("report-3-3634", "Akshay")}</td>
                                <td
                                  className={ui.className("report-3-3635", "r num")}
                                  data-native-key="report-3-3635"
                                >
                                  {ui.text("report-3-3636", "1")}
                                </td>
                                <td data-native-key="report-3-3637">{ui.text("report-3-3638", "Priya")}</td>
                                <td data-native-key="report-3-3639">
                                  {ui.text("report-3-3640", "12-Nov-2026")}
                                </td>
                                <td data-native-key="report-3-3641">
                                  {ui.text("report-3-3642", "30-Nov-2026")}
                                </td>
                                <td data-native-key="report-3-3643">
                                  <span
                                    className={ui.className("report-3-3644", "rv-pill")}
                                    style={{ background: "#E3F1E7", color: "#1B5E3F" }}
                                    data-native-key="report-3-3644"
                                  >
                                    {ui.text("report-3-3645", "Done")}
                                  </span>
                                </td>
                                <td
                                  className={ui.className("report-3-3646", "r num")}
                                  data-native-key="report-3-3646"
                                >
                                  {ui.text("report-3-3647", "21")}
                                </td>
                                <td data-native-key="report-3-3648">{ui.text("report-3-3649", "Manual")}</td>
                                <td
                                  className={ui.className("report-3-3650", "r num")}
                                  data-native-key="report-3-3650"
                                >
                                  {ui.text("report-3-3651", "0")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-3-3652") && (
                              <tr
                                data-native-key="report-3-3652"
                                onClick={(event) => ui.activate("report-3-3652", event)}
                              >
                                <td
                                  className={ui.className("report-3-3653", "stk")}
                                  data-native-key="report-3-3653"
                                >
                                  {ui.text("report-3-3654", "TSK-1860")}
                                </td>
                                <td
                                  className={ui.className("report-3-3655", "w stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-3-3655"
                                >
                                  {ui.text("report-3-3656", "Call Bharat Polymers about the diesel quote")}
                                </td>
                                <td
                                  className={ui.className("report-3-3657", "w")}
                                  data-native-key="report-3-3657"
                                >
                                  {ui.text("report-3-3658", "Bharat Polymers")}
                                </td>
                                <td data-native-key="report-3-3659">
                                  <span
                                    className={ui.className("report-3-3660", "rv-pill")}
                                    style={{ background: "#FFF2CC", color: "#8A6400" }}
                                    data-native-key="report-3-3660"
                                  >
                                    {ui.text("report-3-3661", "Medium")}
                                  </span>
                                </td>
                                <td data-native-key="report-3-3662">{ui.text("report-3-3663", "To-Do")}</td>
                                <td data-native-key="report-3-3664">
                                  {ui.text("report-3-3665", "Ravi Kumar")}
                                </td>
                                <td data-native-key="report-3-3666">
                                  {ui.text("report-3-3667", "Ravi Kumar")}
                                </td>
                                <td
                                  className={ui.className("report-3-3668", "r num")}
                                  data-native-key="report-3-3668"
                                >
                                  {ui.text("report-3-3669", "1")}
                                </td>
                                <td data-native-key="report-3-3670">{ui.text("report-3-3671", "Dhiraj")}</td>
                                <td data-native-key="report-3-3672">
                                  {ui.text("report-3-3673", "20-Nov-2026")}
                                </td>
                                <td data-native-key="report-3-3674">
                                  {ui.text("report-3-3675", "28-Nov-2026")}
                                </td>
                                <td data-native-key="report-3-3676">
                                  <span
                                    className={ui.className("report-3-3677", "rv-pill")}
                                    style={{ background: "#FBE4E0", color: "#A3241F" }}
                                    data-native-key="report-3-3677"
                                  >
                                    {ui.text("report-3-3678", "Overdue")}
                                  </span>
                                </td>
                                <td
                                  className={ui.className("report-3-3679", "r num")}
                                  data-native-key="report-3-3679"
                                >
                                  {ui.text("report-3-3680", "13")}
                                </td>
                                <td data-native-key="report-3-3681">{ui.text("report-3-3682", "Manual")}</td>
                                <td
                                  className={ui.className("report-3-3683", "r num")}
                                  data-native-key="report-3-3683"
                                >
                                  {ui.text("report-3-3684", "0")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-3-3685") && (
                              <tr
                                data-native-key="report-3-3685"
                                onClick={(event) => ui.activate("report-3-3685", event)}
                              >
                                <td
                                  className={ui.className("report-3-3686", "stk")}
                                  data-native-key="report-3-3686"
                                >
                                  {ui.text("report-3-3687", "TSK-1905")}
                                </td>
                                <td
                                  className={ui.className("report-3-3688", "w stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-3-3688"
                                >
                                  {ui.text("report-3-3689", "Follow up · Hyderabad Forgings")}
                                </td>
                                <td
                                  className={ui.className("report-3-3690", "w")}
                                  data-native-key="report-3-3690"
                                >
                                  {ui.text("report-3-3691", "Hyderabad Forgings")}
                                </td>
                                <td data-native-key="report-3-3692">
                                  <span
                                    className={ui.className("report-3-3693", "rv-pill")}
                                    style={{ background: "#FFF2CC", color: "#8A6400" }}
                                    data-native-key="report-3-3693"
                                  >
                                    {ui.text("report-3-3694", "Medium")}
                                  </span>
                                </td>
                                <td data-native-key="report-3-3695">{ui.text("report-3-3696", "To-Do")}</td>
                                <td data-native-key="report-3-3697">{ui.text("report-3-3698", "Akshay")}</td>
                                <td data-native-key="report-3-3699">{ui.text("report-3-3700", "Akshay")}</td>
                                <td
                                  className={ui.className("report-3-3701", "r num")}
                                  data-native-key="report-3-3701"
                                >
                                  {ui.text("report-3-3702", "1")}
                                </td>
                                <td data-native-key="report-3-3703">{ui.text("report-3-3704", "Akshay")}</td>
                                <td data-native-key="report-3-3705">
                                  {ui.text("report-3-3706", "25-Nov-2026")}
                                </td>
                                <td data-native-key="report-3-3707">
                                  {ui.text("report-3-3708", "29-Nov-2026")}
                                </td>
                                <td data-native-key="report-3-3709">
                                  <span
                                    className={ui.className("report-3-3710", "rv-pill")}
                                    style={{ background: "#FBE4E0", color: "#A3241F" }}
                                    data-native-key="report-3-3710"
                                  >
                                    {ui.text("report-3-3711", "Overdue")}
                                  </span>
                                </td>
                                <td
                                  className={ui.className("report-3-3712", "r num")}
                                  data-native-key="report-3-3712"
                                >
                                  {ui.text("report-3-3713", "8")}
                                </td>
                                <td data-native-key="report-3-3714">
                                  {ui.text("report-3-3715", "Follow-up (auto)")}
                                </td>
                                <td
                                  className={ui.className("report-3-3716", "r num")}
                                  data-native-key="report-3-3716"
                                >
                                  {ui.text("report-3-3717", "1")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-3-3718") && (
                              <tr
                                data-native-key="report-3-3718"
                                onClick={(event) => ui.activate("report-3-3718", event)}
                              >
                                <td
                                  className={ui.className("report-3-3719", "stk")}
                                  data-native-key="report-3-3719"
                                >
                                  {ui.text("report-3-3720", "TSK-1906")}
                                </td>
                                <td
                                  className={ui.className("report-3-3721", "w stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-3-3721"
                                >
                                  {ui.text("report-3-3722", "Follow up · Bharat Polymers")}
                                </td>
                                <td
                                  className={ui.className("report-3-3723", "w")}
                                  data-native-key="report-3-3723"
                                >
                                  {ui.text("report-3-3724", "Bharat Polymers")}
                                </td>
                                <td data-native-key="report-3-3725">
                                  <span
                                    className={ui.className("report-3-3726", "rv-pill")}
                                    style={{ background: "#FFF2CC", color: "#8A6400" }}
                                    data-native-key="report-3-3726"
                                  >
                                    {ui.text("report-3-3727", "Medium")}
                                  </span>
                                </td>
                                <td data-native-key="report-3-3728">{ui.text("report-3-3729", "To-Do")}</td>
                                <td data-native-key="report-3-3730">
                                  {ui.text("report-3-3731", "Ravi Kumar")}
                                </td>
                                <td data-native-key="report-3-3732">
                                  {ui.text("report-3-3733", "Ravi Kumar")}
                                </td>
                                <td
                                  className={ui.className("report-3-3734", "r num")}
                                  data-native-key="report-3-3734"
                                >
                                  {ui.text("report-3-3735", "1")}
                                </td>
                                <td data-native-key="report-3-3736">
                                  {ui.text("report-3-3737", "Ravi Kumar")}
                                </td>
                                <td data-native-key="report-3-3738">
                                  {ui.text("report-3-3739", "28-Nov-2026")}
                                </td>
                                <td data-native-key="report-3-3740">
                                  {ui.text("report-3-3741", "01-Dec-2026")}
                                </td>
                                <td data-native-key="report-3-3742">
                                  <span
                                    className={ui.className("report-3-3743", "rv-pill")}
                                    style={{ background: "#FBE4E0", color: "#A3241F" }}
                                    data-native-key="report-3-3743"
                                  >
                                    {ui.text("report-3-3744", "Overdue")}
                                  </span>
                                </td>
                                <td
                                  className={ui.className("report-3-3745", "r num")}
                                  data-native-key="report-3-3745"
                                >
                                  {ui.text("report-3-3746", "5")}
                                </td>
                                <td data-native-key="report-3-3747">
                                  {ui.text("report-3-3748", "Follow-up (auto)")}
                                </td>
                                <td
                                  className={ui.className("report-3-3749", "r num")}
                                  data-native-key="report-3-3749"
                                >
                                  {ui.text("report-3-3750", "1")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-3-3751") && (
                              <tr
                                data-native-key="report-3-3751"
                                onClick={(event) => ui.activate("report-3-3751", event)}
                              >
                                <td
                                  className={ui.className("report-3-3752", "stk")}
                                  data-native-key="report-3-3752"
                                >
                                  {ui.text("report-3-3753", "TSK-1907")}
                                </td>
                                <td
                                  className={ui.className("report-3-3754", "w stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-3-3754"
                                >
                                  {ui.text("report-3-3755", "Follow up · Cuttack Agro Oils Ltd")}
                                </td>
                                <td
                                  className={ui.className("report-3-3756", "w")}
                                  data-native-key="report-3-3756"
                                >
                                  {ui.text("report-3-3757", "Cuttack Agro Oils Ltd")}
                                </td>
                                <td data-native-key="report-3-3758">
                                  <span
                                    className={ui.className("report-3-3759", "rv-pill")}
                                    style={{ background: "#E3F1E7", color: "#1B5E3F" }}
                                    data-native-key="report-3-3759"
                                  >
                                    {ui.text("report-3-3760", "High")}
                                  </span>
                                </td>
                                <td data-native-key="report-3-3761">{ui.text("report-3-3762", "To-Do")}</td>
                                <td data-native-key="report-3-3763">
                                  {ui.text("report-3-3764", "Bijay Nayak")}
                                </td>
                                <td data-native-key="report-3-3765">
                                  {ui.text("report-3-3766", "Bijay Nayak")}
                                </td>
                                <td
                                  className={ui.className("report-3-3767", "r num")}
                                  data-native-key="report-3-3767"
                                >
                                  {ui.text("report-3-3768", "1")}
                                </td>
                                <td data-native-key="report-3-3769">
                                  {ui.text("report-3-3770", "Bijay Nayak")}
                                </td>
                                <td data-native-key="report-3-3771">
                                  {ui.text("report-3-3772", "28-Nov-2026")}
                                </td>
                                <td data-native-key="report-3-3773">
                                  {ui.text("report-3-3774", "01-Dec-2026")}
                                </td>
                                <td data-native-key="report-3-3775">
                                  <span
                                    className={ui.className("report-3-3776", "rv-pill")}
                                    style={{ background: "#FBE4E0", color: "#A3241F" }}
                                    data-native-key="report-3-3776"
                                  >
                                    {ui.text("report-3-3777", "Overdue")}
                                  </span>
                                </td>
                                <td
                                  className={ui.className("report-3-3778", "r num")}
                                  data-native-key="report-3-3778"
                                >
                                  {ui.text("report-3-3779", "5")}
                                </td>
                                <td data-native-key="report-3-3780">
                                  {ui.text("report-3-3781", "Follow-up (auto)")}
                                </td>
                                <td
                                  className={ui.className("report-3-3782", "r num")}
                                  data-native-key="report-3-3782"
                                >
                                  {ui.text("report-3-3783", "1")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-3-3784") && (
                              <tr
                                data-native-key="report-3-3784"
                                onClick={(event) => ui.activate("report-3-3784", event)}
                              >
                                <td
                                  className={ui.className("report-3-3785", "stk")}
                                  data-native-key="report-3-3785"
                                >
                                  {ui.text("report-3-3786", "TSK-1908")}
                                </td>
                                <td
                                  className={ui.className("report-3-3787", "w stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-3-3787"
                                >
                                  {ui.text("report-3-3788", "Follow up · KNR Constructions Ltd")}
                                </td>
                                <td
                                  className={ui.className("report-3-3789", "w")}
                                  data-native-key="report-3-3789"
                                >
                                  {ui.text("report-3-3790", "KNR Constructions Ltd")}
                                </td>
                                <td data-native-key="report-3-3791">
                                  <span
                                    className={ui.className("report-3-3792", "rv-pill")}
                                    style={{ background: "#E3F1E7", color: "#1B5E3F" }}
                                    data-native-key="report-3-3792"
                                  >
                                    {ui.text("report-3-3793", "High")}
                                  </span>
                                </td>
                                <td data-native-key="report-3-3794">{ui.text("report-3-3795", "To-Do")}</td>
                                <td data-native-key="report-3-3796">
                                  {ui.text("report-3-3797", "Sneha Verma")}
                                </td>
                                <td data-native-key="report-3-3798">
                                  {ui.text("report-3-3799", "Sneha Verma")}
                                </td>
                                <td
                                  className={ui.className("report-3-3800", "r num")}
                                  data-native-key="report-3-3800"
                                >
                                  {ui.text("report-3-3801", "1")}
                                </td>
                                <td data-native-key="report-3-3802">
                                  {ui.text("report-3-3803", "Sneha Verma")}
                                </td>
                                <td data-native-key="report-3-3804">
                                  {ui.text("report-3-3805", "29-Nov-2026")}
                                </td>
                                <td data-native-key="report-3-3806">
                                  {ui.text("report-3-3807", "02-Dec-2026")}
                                </td>
                                <td data-native-key="report-3-3808">
                                  <span
                                    className={ui.className("report-3-3809", "rv-pill")}
                                    style={{ background: "#FBE4E0", color: "#A3241F" }}
                                    data-native-key="report-3-3809"
                                  >
                                    {ui.text("report-3-3810", "Overdue")}
                                  </span>
                                </td>
                                <td
                                  className={ui.className("report-3-3811", "r num")}
                                  data-native-key="report-3-3811"
                                >
                                  {ui.text("report-3-3812", "4")}
                                </td>
                                <td data-native-key="report-3-3813">
                                  {ui.text("report-3-3814", "Follow-up (auto)")}
                                </td>
                                <td
                                  className={ui.className("report-3-3815", "r num")}
                                  data-native-key="report-3-3815"
                                >
                                  {ui.text("report-3-3816", "1")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-3-3817") && (
                              <tr
                                data-native-key="report-3-3817"
                                onClick={(event) => ui.activate("report-3-3817", event)}
                              >
                                <td
                                  className={ui.className("report-3-3818", "stk")}
                                  data-native-key="report-3-3818"
                                >
                                  {ui.text("report-3-3819", "TSK-1909")}
                                </td>
                                <td
                                  className={ui.className("report-3-3820", "w stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-3-3820"
                                >
                                  {ui.text("report-3-3821", "Follow up · Nellore Aqua Feeds Ltd")}
                                </td>
                                <td
                                  className={ui.className("report-3-3822", "w")}
                                  data-native-key="report-3-3822"
                                >
                                  {ui.text("report-3-3823", "Nellore Aqua Feeds Ltd")}
                                </td>
                                <td data-native-key="report-3-3824">
                                  <span
                                    className={ui.className("report-3-3825", "rv-pill")}
                                    style={{ background: "#FBE4E0", color: "#A3241F" }}
                                    data-native-key="report-3-3825"
                                  >
                                    {ui.text("report-3-3826", "Low")}
                                  </span>
                                </td>
                                <td data-native-key="report-3-3827">{ui.text("report-3-3828", "To-Do")}</td>
                                <td data-native-key="report-3-3829">
                                  {ui.text("report-3-3830", "Naveen Kumar S")}
                                </td>
                                <td data-native-key="report-3-3831">
                                  {ui.text("report-3-3832", "Naveen Kumar S")}
                                </td>
                                <td
                                  className={ui.className("report-3-3833", "r num")}
                                  data-native-key="report-3-3833"
                                >
                                  {ui.text("report-3-3834", "1")}
                                </td>
                                <td data-native-key="report-3-3835">
                                  {ui.text("report-3-3836", "Naveen Kumar S")}
                                </td>
                                <td data-native-key="report-3-3837">
                                  {ui.text("report-3-3838", "30-Nov-2026")}
                                </td>
                                <td data-native-key="report-3-3839">
                                  {ui.text("report-3-3840", "02-Dec-2026")}
                                </td>
                                <td data-native-key="report-3-3841">
                                  <span
                                    className={ui.className("report-3-3842", "rv-pill")}
                                    style={{ background: "#FBE4E0", color: "#A3241F" }}
                                    data-native-key="report-3-3842"
                                  >
                                    {ui.text("report-3-3843", "Overdue")}
                                  </span>
                                </td>
                                <td
                                  className={ui.className("report-3-3844", "r num")}
                                  data-native-key="report-3-3844"
                                >
                                  {ui.text("report-3-3845", "3")}
                                </td>
                                <td data-native-key="report-3-3846">
                                  {ui.text("report-3-3847", "Follow-up (auto)")}
                                </td>
                                <td
                                  className={ui.className("report-3-3848", "r num")}
                                  data-native-key="report-3-3848"
                                >
                                  {ui.text("report-3-3849", "1")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-3-3850") && (
                              <tr
                                data-native-key="report-3-3850"
                                onClick={(event) => ui.activate("report-3-3850", event)}
                              >
                                <td
                                  className={ui.className("report-3-3851", "stk")}
                                  data-native-key="report-3-3851"
                                >
                                  {ui.text("report-3-3852", "TSK-1910")}
                                </td>
                                <td
                                  className={ui.className("report-3-3853", "w stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-3-3853"
                                >
                                  {ui.text("report-3-3854", "Follow up · Kakatiya Foods")}
                                </td>
                                <td
                                  className={ui.className("report-3-3855", "w")}
                                  data-native-key="report-3-3855"
                                >
                                  {ui.text("report-3-3856", "Kakatiya Foods")}
                                </td>
                                <td data-native-key="report-3-3857">
                                  <span
                                    className={ui.className("report-3-3858", "rv-pill")}
                                    style={{ background: "#E3F1E7", color: "#1B5E3F" }}
                                    data-native-key="report-3-3858"
                                  >
                                    {ui.text("report-3-3859", "High")}
                                  </span>
                                </td>
                                <td data-native-key="report-3-3860">
                                  {ui.text("report-3-3861", "This Week")}
                                </td>
                                <td data-native-key="report-3-3862">
                                  {ui.text("report-3-3863", "Ravi Kumar")}
                                </td>
                                <td data-native-key="report-3-3864">
                                  {ui.text("report-3-3865", "Ravi Kumar")}
                                </td>
                                <td
                                  className={ui.className("report-3-3866", "r num")}
                                  data-native-key="report-3-3866"
                                >
                                  {ui.text("report-3-3867", "1")}
                                </td>
                                <td data-native-key="report-3-3868">
                                  {ui.text("report-3-3869", "Ravi Kumar")}
                                </td>
                                <td data-native-key="report-3-3870">
                                  {ui.text("report-3-3871", "03-Dec-2026")}
                                </td>
                                <td data-native-key="report-3-3872">
                                  {ui.text("report-3-3873", "03-Dec-2026")}
                                </td>
                                <td data-native-key="report-3-3874">
                                  {ui.text("report-3-3875", "This week")}
                                </td>
                                <td
                                  className={ui.className("report-3-3876", "r num")}
                                  data-native-key="report-3-3876"
                                >
                                  {ui.text("report-3-3877", "0")}
                                </td>
                                <td data-native-key="report-3-3878">
                                  {ui.text("report-3-3879", "Follow-up (auto)")}
                                </td>
                                <td
                                  className={ui.className("report-3-3880", "r num")}
                                  data-native-key="report-3-3880"
                                >
                                  {ui.text("report-3-3881", "1")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-3-3882") && (
                              <tr
                                data-native-key="report-3-3882"
                                onClick={(event) => ui.activate("report-3-3882", event)}
                              >
                                <td
                                  className={ui.className("report-3-3883", "stk")}
                                  data-native-key="report-3-3883"
                                >
                                  {ui.text("report-3-3884", "TSK-1911")}
                                </td>
                                <td
                                  className={ui.className("report-3-3885", "w stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-3-3885"
                                >
                                  {ui.text("report-3-3886", "Follow up · SLMI Infra Projects Pvt Ltd")}
                                </td>
                                <td
                                  className={ui.className("report-3-3887", "w")}
                                  data-native-key="report-3-3887"
                                >
                                  {ui.text("report-3-3888", "SLMI Infra Projects Pvt Ltd")}
                                </td>
                                <td data-native-key="report-3-3889">
                                  <span
                                    className={ui.className("report-3-3890", "rv-pill")}
                                    style={{ background: "#E3F1E7", color: "#1B5E3F" }}
                                    data-native-key="report-3-3890"
                                  >
                                    {ui.text("report-3-3891", "High")}
                                  </span>
                                </td>
                                <td data-native-key="report-3-3892">
                                  {ui.text("report-3-3893", "This Week")}
                                </td>
                                <td data-native-key="report-3-3894">
                                  {ui.text("report-3-3895", "Sneha Verma")}
                                </td>
                                <td data-native-key="report-3-3896">
                                  {ui.text("report-3-3897", "Sneha Verma")}
                                </td>
                                <td
                                  className={ui.className("report-3-3898", "r num")}
                                  data-native-key="report-3-3898"
                                >
                                  {ui.text("report-3-3899", "1")}
                                </td>
                                <td data-native-key="report-3-3900">
                                  {ui.text("report-3-3901", "Sneha Verma")}
                                </td>
                                <td data-native-key="report-3-3902">
                                  {ui.text("report-3-3903", "30-Nov-2026")}
                                </td>
                                <td data-native-key="report-3-3904">
                                  {ui.text("report-3-3905", "03-Dec-2026")}
                                </td>
                                <td data-native-key="report-3-3906">
                                  {ui.text("report-3-3907", "This week")}
                                </td>
                                <td
                                  className={ui.className("report-3-3908", "r num")}
                                  data-native-key="report-3-3908"
                                >
                                  {ui.text("report-3-3909", "3")}
                                </td>
                                <td data-native-key="report-3-3910">
                                  {ui.text("report-3-3911", "Follow-up (auto)")}
                                </td>
                                <td
                                  className={ui.className("report-3-3912", "r num")}
                                  data-native-key="report-3-3912"
                                >
                                  {ui.text("report-3-3913", "1")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-3-3914") && (
                              <tr
                                data-native-key="report-3-3914"
                                onClick={(event) => ui.activate("report-3-3914", event)}
                              >
                                <td
                                  className={ui.className("report-3-3915", "stk")}
                                  data-native-key="report-3-3915"
                                >
                                  {ui.text("report-3-3916", "TSK-1912")}
                                </td>
                                <td
                                  className={ui.className("report-3-3917", "w stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-3-3917"
                                >
                                  {ui.text("report-3-3918", "Follow up · Paradip Agro Chemicals Pvt Ltd")}
                                </td>
                                <td
                                  className={ui.className("report-3-3919", "w")}
                                  data-native-key="report-3-3919"
                                >
                                  {ui.text("report-3-3920", "Paradip Agro Chemicals Pvt Ltd")}
                                </td>
                                <td data-native-key="report-3-3921">
                                  <span
                                    className={ui.className("report-3-3922", "rv-pill")}
                                    style={{ background: "#FFF2CC", color: "#8A6400" }}
                                    data-native-key="report-3-3922"
                                  >
                                    {ui.text("report-3-3923", "Medium")}
                                  </span>
                                </td>
                                <td data-native-key="report-3-3924">
                                  {ui.text("report-3-3925", "This Week")}
                                </td>
                                <td data-native-key="report-3-3926">
                                  {ui.text("report-3-3927", "Bijay Nayak")}
                                </td>
                                <td data-native-key="report-3-3928">
                                  {ui.text("report-3-3929", "Bijay Nayak")}
                                </td>
                                <td
                                  className={ui.className("report-3-3930", "r num")}
                                  data-native-key="report-3-3930"
                                >
                                  {ui.text("report-3-3931", "1")}
                                </td>
                                <td data-native-key="report-3-3932">
                                  {ui.text("report-3-3933", "Bijay Nayak")}
                                </td>
                                <td data-native-key="report-3-3934">
                                  {ui.text("report-3-3935", "30-Nov-2026")}
                                </td>
                                <td data-native-key="report-3-3936">
                                  {ui.text("report-3-3937", "03-Dec-2026")}
                                </td>
                                <td data-native-key="report-3-3938">
                                  {ui.text("report-3-3939", "This week")}
                                </td>
                                <td
                                  className={ui.className("report-3-3940", "r num")}
                                  data-native-key="report-3-3940"
                                >
                                  {ui.text("report-3-3941", "3")}
                                </td>
                                <td data-native-key="report-3-3942">
                                  {ui.text("report-3-3943", "Follow-up (auto)")}
                                </td>
                                <td
                                  className={ui.className("report-3-3944", "r num")}
                                  data-native-key="report-3-3944"
                                >
                                  {ui.text("report-3-3945", "1")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-3-3946") && (
                              <tr
                                data-native-key="report-3-3946"
                                onClick={(event) => ui.activate("report-3-3946", event)}
                              >
                                <td
                                  className={ui.className("report-3-3947", "stk")}
                                  data-native-key="report-3-3947"
                                >
                                  {ui.text("report-3-3948", "TSK-1913")}
                                </td>
                                <td
                                  className={ui.className("report-3-3949", "w stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-3-3949"
                                >
                                  {ui.text("report-3-3950", "Follow up · K2 Infragen Ltd")}
                                </td>
                                <td
                                  className={ui.className("report-3-3951", "w")}
                                  data-native-key="report-3-3951"
                                >
                                  {ui.text("report-3-3952", "K2 Infragen Ltd")}
                                </td>
                                <td data-native-key="report-3-3953">
                                  <span
                                    className={ui.className("report-3-3954", "rv-pill")}
                                    style={{ background: "#E3F1E7", color: "#1B5E3F" }}
                                    data-native-key="report-3-3954"
                                  >
                                    {ui.text("report-3-3955", "High")}
                                  </span>
                                </td>
                                <td data-native-key="report-3-3956">
                                  {ui.text("report-3-3957", "This Week")}
                                </td>
                                <td data-native-key="report-3-3958">
                                  {ui.text("report-3-3959", "Sneha Verma")}
                                </td>
                                <td data-native-key="report-3-3960">
                                  {ui.text("report-3-3961", "Sneha Verma")}
                                </td>
                                <td
                                  className={ui.className("report-3-3962", "r num")}
                                  data-native-key="report-3-3962"
                                >
                                  {ui.text("report-3-3963", "1")}
                                </td>
                                <td data-native-key="report-3-3964">
                                  {ui.text("report-3-3965", "Sneha Verma")}
                                </td>
                                <td data-native-key="report-3-3966">
                                  {ui.text("report-3-3967", "02-Dec-2026")}
                                </td>
                                <td data-native-key="report-3-3968">
                                  {ui.text("report-3-3969", "04-Dec-2026")}
                                </td>
                                <td data-native-key="report-3-3970">
                                  {ui.text("report-3-3971", "This week")}
                                </td>
                                <td
                                  className={ui.className("report-3-3972", "r num")}
                                  data-native-key="report-3-3972"
                                >
                                  {ui.text("report-3-3973", "1")}
                                </td>
                                <td data-native-key="report-3-3974">
                                  {ui.text("report-3-3975", "Follow-up (auto)")}
                                </td>
                                <td
                                  className={ui.className("report-3-3976", "r num")}
                                  data-native-key="report-3-3976"
                                >
                                  {ui.text("report-3-3977", "1")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-3-3978") && (
                              <tr
                                data-native-key="report-3-3978"
                                onClick={(event) => ui.activate("report-3-3978", event)}
                              >
                                <td
                                  className={ui.className("report-3-3979", "stk")}
                                  data-native-key="report-3-3979"
                                >
                                  {ui.text("report-3-3980", "TSK-1914")}
                                </td>
                                <td
                                  className={ui.className("report-3-3981", "w stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-3-3981"
                                >
                                  {ui.text("report-3-3982", "Follow up · Deccan Pharma canteen")}
                                </td>
                                <td
                                  className={ui.className("report-3-3983", "w")}
                                  data-native-key="report-3-3983"
                                >
                                  {ui.text("report-3-3984", "Deccan Pharma canteen")}
                                </td>
                                <td data-native-key="report-3-3985">
                                  <span
                                    className={ui.className("report-3-3986", "rv-pill")}
                                    style={{ background: "#FFF2CC", color: "#8A6400" }}
                                    data-native-key="report-3-3986"
                                  >
                                    {ui.text("report-3-3987", "Medium")}
                                  </span>
                                </td>
                                <td data-native-key="report-3-3988">
                                  {ui.text("report-3-3989", "This Week")}
                                </td>
                                <td data-native-key="report-3-3990">
                                  {ui.text("report-3-3991", "Ravi Kumar")}
                                </td>
                                <td data-native-key="report-3-3992">
                                  {ui.text("report-3-3993", "Ravi Kumar")}
                                </td>
                                <td
                                  className={ui.className("report-3-3994", "r num")}
                                  data-native-key="report-3-3994"
                                >
                                  {ui.text("report-3-3995", "1")}
                                </td>
                                <td data-native-key="report-3-3996">
                                  {ui.text("report-3-3997", "Ravi Kumar")}
                                </td>
                                <td data-native-key="report-3-3998">
                                  {ui.text("report-3-3999", "01-Dec-2026")}
                                </td>
                                <td data-native-key="report-3-4000">
                                  {ui.text("report-3-4001", "04-Dec-2026")}
                                </td>
                                <td data-native-key="report-3-4002">
                                  {ui.text("report-3-4003", "This week")}
                                </td>
                                <td
                                  className={ui.className("report-3-4004", "r num")}
                                  data-native-key="report-3-4004"
                                >
                                  {ui.text("report-3-4005", "2")}
                                </td>
                                <td data-native-key="report-3-4006">
                                  {ui.text("report-3-4007", "Follow-up (auto)")}
                                </td>
                                <td
                                  className={ui.className("report-3-4008", "r num")}
                                  data-native-key="report-3-4008"
                                >
                                  {ui.text("report-3-4009", "1")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-3-4010") && (
                              <tr
                                data-native-key="report-3-4010"
                                onClick={(event) => ui.activate("report-3-4010", event)}
                              >
                                <td
                                  className={ui.className("report-3-4011", "stk")}
                                  data-native-key="report-3-4011"
                                >
                                  {ui.text("report-3-4012", "TSK-1915")}
                                </td>
                                <td
                                  className={ui.className("report-3-4013", "w stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-3-4013"
                                >
                                  {ui.text(
                                    "report-3-4014",
                                    "Assign an owner · Raghava Constructions (India) Pvt Ltd",
                                  )}
                                </td>
                                <td
                                  className={ui.className("report-3-4015", "w")}
                                  data-native-key="report-3-4015"
                                >
                                  {ui.text("report-3-4016", "Raghava Constructions (India) Pvt Ltd")}
                                </td>
                                <td data-native-key="report-3-4017">
                                  <span
                                    className={ui.className("report-3-4018", "rv-pill")}
                                    style={{ background: "#FBE4E0", color: "#A3241F" }}
                                    data-native-key="report-3-4018"
                                  >
                                    {ui.text("report-3-4019", "Low")}
                                  </span>
                                </td>
                                <td data-native-key="report-3-4020">
                                  {ui.text("report-3-4021", "This Week")}
                                </td>
                                <td data-native-key="report-3-4022">{ui.text("report-3-4023", "Dhiraj")}</td>
                                <td data-native-key="report-3-4024">{ui.text("report-3-4025", "Dhiraj")}</td>
                                <td
                                  className={ui.className("report-3-4026", "r num")}
                                  data-native-key="report-3-4026"
                                >
                                  {ui.text("report-3-4027", "1")}
                                </td>
                                <td data-native-key="report-3-4028">{ui.text("report-3-4029", "Dhiraj")}</td>
                                <td data-native-key="report-3-4030">
                                  {ui.text("report-3-4031", "03-Dec-2026")}
                                </td>
                                <td data-native-key="report-3-4032">
                                  {ui.text("report-3-4033", "05-Dec-2026")}
                                </td>
                                <td data-native-key="report-3-4034">
                                  {ui.text("report-3-4035", "This week")}
                                </td>
                                <td
                                  className={ui.className("report-3-4036", "r num")}
                                  data-native-key="report-3-4036"
                                >
                                  {ui.text("report-3-4037", "0")}
                                </td>
                                <td data-native-key="report-3-4038">
                                  {ui.text("report-3-4039", "Follow-up (auto)")}
                                </td>
                                <td
                                  className={ui.className("report-3-4040", "r num")}
                                  data-native-key="report-3-4040"
                                >
                                  {ui.text("report-3-4041", "1")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-3-4042") && (
                              <tr
                                data-native-key="report-3-4042"
                                onClick={(event) => ui.activate("report-3-4042", event)}
                              >
                                <td
                                  className={ui.className("report-3-4043", "stk")}
                                  data-native-key="report-3-4043"
                                >
                                  {ui.text("report-3-4044", "TSK-1916")}
                                </td>
                                <td
                                  className={ui.className("report-3-4045", "w stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-3-4045"
                                >
                                  {ui.text("report-3-4046", "Follow up · Hotel Minerva Grand")}
                                </td>
                                <td
                                  className={ui.className("report-3-4047", "w")}
                                  data-native-key="report-3-4047"
                                >
                                  {ui.text("report-3-4048", "Hotel Minerva Grand")}
                                </td>
                                <td data-native-key="report-3-4049">
                                  <span
                                    className={ui.className("report-3-4050", "rv-pill")}
                                    style={{ background: "#FFF2CC", color: "#8A6400" }}
                                    data-native-key="report-3-4050"
                                  >
                                    {ui.text("report-3-4051", "Medium")}
                                  </span>
                                </td>
                                <td data-native-key="report-3-4052">
                                  {ui.text("report-3-4053", "This Week")}
                                </td>
                                <td data-native-key="report-3-4054">{ui.text("report-3-4055", "Akshay")}</td>
                                <td data-native-key="report-3-4056">{ui.text("report-3-4057", "Akshay")}</td>
                                <td
                                  className={ui.className("report-3-4058", "r num")}
                                  data-native-key="report-3-4058"
                                >
                                  {ui.text("report-3-4059", "1")}
                                </td>
                                <td data-native-key="report-3-4060">{ui.text("report-3-4061", "Akshay")}</td>
                                <td data-native-key="report-3-4062">
                                  {ui.text("report-3-4063", "02-Dec-2026")}
                                </td>
                                <td data-native-key="report-3-4064">
                                  {ui.text("report-3-4065", "05-Dec-2026")}
                                </td>
                                <td data-native-key="report-3-4066">
                                  {ui.text("report-3-4067", "This week")}
                                </td>
                                <td
                                  className={ui.className("report-3-4068", "r num")}
                                  data-native-key="report-3-4068"
                                >
                                  {ui.text("report-3-4069", "1")}
                                </td>
                                <td data-native-key="report-3-4070">
                                  {ui.text("report-3-4071", "Follow-up (auto)")}
                                </td>
                                <td
                                  className={ui.className("report-3-4072", "r num")}
                                  data-native-key="report-3-4072"
                                >
                                  {ui.text("report-3-4073", "1")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-3-4074") && (
                              <tr
                                data-native-key="report-3-4074"
                                onClick={(event) => ui.activate("report-3-4074", event)}
                              >
                                <td
                                  className={ui.className("report-3-4075", "stk")}
                                  data-native-key="report-3-4075"
                                >
                                  {ui.text("report-3-4076", "TSK-1917")}
                                </td>
                                <td
                                  className={ui.className("report-3-4077", "w stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-3-4077"
                                >
                                  {ui.text("report-3-4078", "Follow up · City Care Clinic")}
                                </td>
                                <td
                                  className={ui.className("report-3-4079", "w")}
                                  data-native-key="report-3-4079"
                                >
                                  {ui.text("report-3-4080", "City Care Clinic")}
                                </td>
                                <td data-native-key="report-3-4081">
                                  <span
                                    className={ui.className("report-3-4082", "rv-pill")}
                                    style={{ background: "#FFF2CC", color: "#8A6400" }}
                                    data-native-key="report-3-4082"
                                  >
                                    {ui.text("report-3-4083", "Medium")}
                                  </span>
                                </td>
                                <td data-native-key="report-3-4084">
                                  {ui.text("report-3-4085", "This Week")}
                                </td>
                                <td data-native-key="report-3-4086">
                                  {ui.text("report-3-4087", "Ravi Kumar")}
                                </td>
                                <td data-native-key="report-3-4088">
                                  {ui.text("report-3-4089", "Ravi Kumar")}
                                </td>
                                <td
                                  className={ui.className("report-3-4090", "r num")}
                                  data-native-key="report-3-4090"
                                >
                                  {ui.text("report-3-4091", "1")}
                                </td>
                                <td data-native-key="report-3-4092">
                                  {ui.text("report-3-4093", "Ravi Kumar")}
                                </td>
                                <td data-native-key="report-3-4094">
                                  {ui.text("report-3-4095", "03-Dec-2026")}
                                </td>
                                <td data-native-key="report-3-4096">
                                  {ui.text("report-3-4097", "05-Dec-2026")}
                                </td>
                                <td data-native-key="report-3-4098">
                                  {ui.text("report-3-4099", "This week")}
                                </td>
                                <td
                                  className={ui.className("report-3-4100", "r num")}
                                  data-native-key="report-3-4100"
                                >
                                  {ui.text("report-3-4101", "0")}
                                </td>
                                <td data-native-key="report-3-4102">
                                  {ui.text("report-3-4103", "Follow-up (auto)")}
                                </td>
                                <td
                                  className={ui.className("report-3-4104", "r num")}
                                  data-native-key="report-3-4104"
                                >
                                  {ui.text("report-3-4105", "1")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-3-4106") && (
                              <tr
                                data-native-key="report-3-4106"
                                onClick={(event) => ui.activate("report-3-4106", event)}
                              >
                                <td
                                  className={ui.className("report-3-4107", "stk")}
                                  data-native-key="report-3-4107"
                                >
                                  {ui.text("report-3-4108", "TSK-1918")}
                                </td>
                                <td
                                  className={ui.className("report-3-4109", "w stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-3-4109"
                                >
                                  {ui.text("report-3-4110", "Follow up · Jharsuguda Alu Products Pvt Ltd")}
                                </td>
                                <td
                                  className={ui.className("report-3-4111", "w")}
                                  data-native-key="report-3-4111"
                                >
                                  {ui.text("report-3-4112", "Jharsuguda Alu Products Pvt Ltd")}
                                </td>
                                <td data-native-key="report-3-4113">
                                  <span
                                    className={ui.className("report-3-4114", "rv-pill")}
                                    style={{ background: "#E3F1E7", color: "#1B5E3F" }}
                                    data-native-key="report-3-4114"
                                  >
                                    {ui.text("report-3-4115", "High")}
                                  </span>
                                </td>
                                <td data-native-key="report-3-4116">
                                  {ui.text("report-3-4117", "This Week")}
                                </td>
                                <td data-native-key="report-3-4118">
                                  {ui.text("report-3-4119", "Bijay Nayak")}
                                </td>
                                <td data-native-key="report-3-4120">
                                  {ui.text("report-3-4121", "Bijay Nayak")}
                                </td>
                                <td
                                  className={ui.className("report-3-4122", "r num")}
                                  data-native-key="report-3-4122"
                                >
                                  {ui.text("report-3-4123", "1")}
                                </td>
                                <td data-native-key="report-3-4124">
                                  {ui.text("report-3-4125", "Bijay Nayak")}
                                </td>
                                <td data-native-key="report-3-4126">
                                  {ui.text("report-3-4127", "28-Nov-2026")}
                                </td>
                                <td data-native-key="report-3-4128">
                                  {ui.text("report-3-4129", "05-Dec-2026")}
                                </td>
                                <td data-native-key="report-3-4130">
                                  {ui.text("report-3-4131", "This week")}
                                </td>
                                <td
                                  className={ui.className("report-3-4132", "r num")}
                                  data-native-key="report-3-4132"
                                >
                                  {ui.text("report-3-4133", "5")}
                                </td>
                                <td data-native-key="report-3-4134">
                                  {ui.text("report-3-4135", "Follow-up (auto)")}
                                </td>
                                <td
                                  className={ui.className("report-3-4136", "r num")}
                                  data-native-key="report-3-4136"
                                >
                                  {ui.text("report-3-4137", "1")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-3-4138") && (
                              <tr
                                data-native-key="report-3-4138"
                                onClick={(event) => ui.activate("report-3-4138", event)}
                              >
                                <td
                                  className={ui.className("report-3-4139", "stk")}
                                  data-native-key="report-3-4139"
                                >
                                  {ui.text("report-3-4140", "TSK-1919")}
                                </td>
                                <td
                                  className={ui.className("report-3-4141", "w stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-3-4141"
                                >
                                  {ui.text("report-3-4142", "Follow up · Peenya Forge Works")}
                                </td>
                                <td
                                  className={ui.className("report-3-4143", "w")}
                                  data-native-key="report-3-4143"
                                >
                                  {ui.text("report-3-4144", "Peenya Forge Works")}
                                </td>
                                <td data-native-key="report-3-4145">
                                  <span
                                    className={ui.className("report-3-4146", "rv-pill")}
                                    style={{ background: "#E3F1E7", color: "#1B5E3F" }}
                                    data-native-key="report-3-4146"
                                  >
                                    {ui.text("report-3-4147", "High")}
                                  </span>
                                </td>
                                <td data-native-key="report-3-4148">
                                  {ui.text("report-3-4149", "This Week")}
                                </td>
                                <td data-native-key="report-3-4150">
                                  {ui.text("report-3-4151", "Ravi Teja")}
                                </td>
                                <td data-native-key="report-3-4152">
                                  {ui.text("report-3-4153", "Ravi Teja")}
                                </td>
                                <td
                                  className={ui.className("report-3-4154", "r num")}
                                  data-native-key="report-3-4154"
                                >
                                  {ui.text("report-3-4155", "1")}
                                </td>
                                <td data-native-key="report-3-4156">
                                  {ui.text("report-3-4157", "Ravi Teja")}
                                </td>
                                <td data-native-key="report-3-4158">
                                  {ui.text("report-3-4159", "03-Dec-2026")}
                                </td>
                                <td data-native-key="report-3-4160">
                                  {ui.text("report-3-4161", "05-Dec-2026")}
                                </td>
                                <td data-native-key="report-3-4162">
                                  {ui.text("report-3-4163", "This week")}
                                </td>
                                <td
                                  className={ui.className("report-3-4164", "r num")}
                                  data-native-key="report-3-4164"
                                >
                                  {ui.text("report-3-4165", "0")}
                                </td>
                                <td data-native-key="report-3-4166">
                                  {ui.text("report-3-4167", "Follow-up (auto)")}
                                </td>
                                <td
                                  className={ui.className("report-3-4168", "r num")}
                                  data-native-key="report-3-4168"
                                >
                                  {ui.text("report-3-4169", "1")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-3-4170") && (
                              <tr
                                data-native-key="report-3-4170"
                                onClick={(event) => ui.activate("report-3-4170", event)}
                              >
                                <td
                                  className={ui.className("report-3-4171", "stk")}
                                  data-native-key="report-3-4171"
                                >
                                  {ui.text("report-3-4172", "TSK-1920")}
                                </td>
                                <td
                                  className={ui.className("report-3-4173", "w stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-3-4173"
                                >
                                  {ui.text("report-3-4174", "Follow up · Sri Venkateswara Industries")}
                                </td>
                                <td
                                  className={ui.className("report-3-4175", "w")}
                                  data-native-key="report-3-4175"
                                >
                                  {ui.text("report-3-4176", "Sri Venkateswara Industries")}
                                </td>
                                <td data-native-key="report-3-4177">
                                  <span
                                    className={ui.className("report-3-4178", "rv-pill")}
                                    style={{ background: "#FFF2CC", color: "#8A6400" }}
                                    data-native-key="report-3-4178"
                                  >
                                    {ui.text("report-3-4179", "Medium")}
                                  </span>
                                </td>
                                <td data-native-key="report-3-4180">
                                  {ui.text("report-3-4181", "This Week")}
                                </td>
                                <td data-native-key="report-3-4182">{ui.text("report-3-4183", "Anil")}</td>
                                <td data-native-key="report-3-4184">{ui.text("report-3-4185", "Anil")}</td>
                                <td
                                  className={ui.className("report-3-4186", "r num")}
                                  data-native-key="report-3-4186"
                                >
                                  {ui.text("report-3-4187", "1")}
                                </td>
                                <td data-native-key="report-3-4188">{ui.text("report-3-4189", "Anil")}</td>
                                <td data-native-key="report-3-4190">
                                  {ui.text("report-3-4191", "03-Dec-2026")}
                                </td>
                                <td data-native-key="report-3-4192">
                                  {ui.text("report-3-4193", "06-Dec-2026")}
                                </td>
                                <td data-native-key="report-3-4194">
                                  {ui.text("report-3-4195", "This week")}
                                </td>
                                <td
                                  className={ui.className("report-3-4196", "r num")}
                                  data-native-key="report-3-4196"
                                >
                                  {ui.text("report-3-4197", "0")}
                                </td>
                                <td data-native-key="report-3-4198">
                                  {ui.text("report-3-4199", "Follow-up (auto)")}
                                </td>
                                <td
                                  className={ui.className("report-3-4200", "r num")}
                                  data-native-key="report-3-4200"
                                >
                                  {ui.text("report-3-4201", "1")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-3-4202") && (
                              <tr
                                data-native-key="report-3-4202"
                                onClick={(event) => ui.activate("report-3-4202", event)}
                              >
                                <td
                                  className={ui.className("report-3-4203", "stk")}
                                  data-native-key="report-3-4203"
                                >
                                  {ui.text("report-3-4204", "TSK-1921")}
                                </td>
                                <td
                                  className={ui.className("report-3-4205", "w stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-3-4205"
                                >
                                  {ui.text(
                                    "report-3-4206",
                                    "Assign an owner · Vintage Coffee and Beverages Ltd",
                                  )}
                                </td>
                                <td
                                  className={ui.className("report-3-4207", "w")}
                                  data-native-key="report-3-4207"
                                >
                                  {ui.text("report-3-4208", "Vintage Coffee and Beverages Ltd")}
                                </td>
                                <td data-native-key="report-3-4209">
                                  <span
                                    className={ui.className("report-3-4210", "rv-pill")}
                                    style={{ background: "#FBE4E0", color: "#A3241F" }}
                                    data-native-key="report-3-4210"
                                  >
                                    {ui.text("report-3-4211", "Low")}
                                  </span>
                                </td>
                                <td data-native-key="report-3-4212">
                                  {ui.text("report-3-4213", "This Week")}
                                </td>
                                <td data-native-key="report-3-4214">{ui.text("report-3-4215", "Dhiraj")}</td>
                                <td data-native-key="report-3-4216">{ui.text("report-3-4217", "Dhiraj")}</td>
                                <td
                                  className={ui.className("report-3-4218", "r num")}
                                  data-native-key="report-3-4218"
                                >
                                  {ui.text("report-3-4219", "1")}
                                </td>
                                <td data-native-key="report-3-4220">{ui.text("report-3-4221", "Dhiraj")}</td>
                                <td data-native-key="report-3-4222">
                                  {ui.text("report-3-4223", "03-Dec-2026")}
                                </td>
                                <td data-native-key="report-3-4224">
                                  {ui.text("report-3-4225", "06-Dec-2026")}
                                </td>
                                <td data-native-key="report-3-4226">
                                  {ui.text("report-3-4227", "This week")}
                                </td>
                                <td
                                  className={ui.className("report-3-4228", "r num")}
                                  data-native-key="report-3-4228"
                                >
                                  {ui.text("report-3-4229", "0")}
                                </td>
                                <td data-native-key="report-3-4230">
                                  {ui.text("report-3-4231", "Follow-up (auto)")}
                                </td>
                                <td
                                  className={ui.className("report-3-4232", "r num")}
                                  data-native-key="report-3-4232"
                                >
                                  {ui.text("report-3-4233", "1")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-3-4234") && (
                              <tr
                                data-native-key="report-3-4234"
                                onClick={(event) => ui.activate("report-3-4234", event)}
                              >
                                <td
                                  className={ui.className("report-3-4235", "stk")}
                                  data-native-key="report-3-4235"
                                >
                                  {ui.text("report-3-4236", "TSK-1922")}
                                </td>
                                <td
                                  className={ui.className("report-3-4237", "w stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-3-4237"
                                >
                                  {ui.text("report-3-4238", "Follow up · Vizag Hot Mix Infra Pvt Ltd")}
                                </td>
                                <td
                                  className={ui.className("report-3-4239", "w")}
                                  data-native-key="report-3-4239"
                                >
                                  {ui.text("report-3-4240", "Vizag Hot Mix Infra Pvt Ltd")}
                                </td>
                                <td data-native-key="report-3-4241">
                                  <span
                                    className={ui.className("report-3-4242", "rv-pill")}
                                    style={{ background: "#E3F1E7", color: "#1B5E3F" }}
                                    data-native-key="report-3-4242"
                                  >
                                    {ui.text("report-3-4243", "High")}
                                  </span>
                                </td>
                                <td data-native-key="report-3-4244">
                                  {ui.text("report-3-4245", "This Week")}
                                </td>
                                <td data-native-key="report-3-4246">
                                  {ui.text("report-3-4247", "Naveen Kumar S")}
                                </td>
                                <td data-native-key="report-3-4248">
                                  {ui.text("report-3-4249", "Naveen Kumar S")}
                                </td>
                                <td
                                  className={ui.className("report-3-4250", "r num")}
                                  data-native-key="report-3-4250"
                                >
                                  {ui.text("report-3-4251", "1")}
                                </td>
                                <td data-native-key="report-3-4252">
                                  {ui.text("report-3-4253", "Naveen Kumar S")}
                                </td>
                                <td data-native-key="report-3-4254">
                                  {ui.text("report-3-4255", "03-Dec-2026")}
                                </td>
                                <td data-native-key="report-3-4256">
                                  {ui.text("report-3-4257", "06-Dec-2026")}
                                </td>
                                <td data-native-key="report-3-4258">
                                  {ui.text("report-3-4259", "This week")}
                                </td>
                                <td
                                  className={ui.className("report-3-4260", "r num")}
                                  data-native-key="report-3-4260"
                                >
                                  {ui.text("report-3-4261", "0")}
                                </td>
                                <td data-native-key="report-3-4262">
                                  {ui.text("report-3-4263", "Follow-up (auto)")}
                                </td>
                                <td
                                  className={ui.className("report-3-4264", "r num")}
                                  data-native-key="report-3-4264"
                                >
                                  {ui.text("report-3-4265", "1")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-3-4266") && (
                              <tr
                                data-native-key="report-3-4266"
                                onClick={(event) => ui.activate("report-3-4266", event)}
                              >
                                <td
                                  className={ui.className("report-3-4267", "stk")}
                                  data-native-key="report-3-4267"
                                >
                                  {ui.text("report-3-4268", "TSK-1923")}
                                </td>
                                <td
                                  className={ui.className("report-3-4269", "w stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-3-4269"
                                >
                                  {ui.text(
                                    "report-3-4270",
                                    "Follow up · Rourkela Steel Re-Rolling Mills Ltd",
                                  )}
                                </td>
                                <td
                                  className={ui.className("report-3-4271", "w")}
                                  data-native-key="report-3-4271"
                                >
                                  {ui.text("report-3-4272", "Rourkela Steel Re-Rolling Mills Ltd")}
                                </td>
                                <td data-native-key="report-3-4273">
                                  <span
                                    className={ui.className("report-3-4274", "rv-pill")}
                                    style={{ background: "#E3F1E7", color: "#1B5E3F" }}
                                    data-native-key="report-3-4274"
                                  >
                                    {ui.text("report-3-4275", "High")}
                                  </span>
                                </td>
                                <td data-native-key="report-3-4276">{ui.text("report-3-4277", "To-Do")}</td>
                                <td data-native-key="report-3-4278">
                                  {ui.text("report-3-4279", "Bijay Nayak")}
                                </td>
                                <td data-native-key="report-3-4280">
                                  {ui.text("report-3-4281", "Bijay Nayak")}
                                </td>
                                <td
                                  className={ui.className("report-3-4282", "r num")}
                                  data-native-key="report-3-4282"
                                >
                                  {ui.text("report-3-4283", "1")}
                                </td>
                                <td data-native-key="report-3-4284">
                                  {ui.text("report-3-4285", "Bijay Nayak")}
                                </td>
                                <td data-native-key="report-3-4286">
                                  {ui.text("report-3-4287", "30-Nov-2026")}
                                </td>
                                <td data-native-key="report-3-4288">
                                  {ui.text("report-3-4289", "07-Dec-2026")}
                                </td>
                                <td data-native-key="report-3-4290">
                                  {ui.text("report-3-4291", "This week")}
                                </td>
                                <td
                                  className={ui.className("report-3-4292", "r num")}
                                  data-native-key="report-3-4292"
                                >
                                  {ui.text("report-3-4293", "3")}
                                </td>
                                <td data-native-key="report-3-4294">
                                  {ui.text("report-3-4295", "Follow-up (auto)")}
                                </td>
                                <td
                                  className={ui.className("report-3-4296", "r num")}
                                  data-native-key="report-3-4296"
                                >
                                  {ui.text("report-3-4297", "1")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-3-4298") && (
                              <tr
                                data-native-key="report-3-4298"
                                onClick={(event) => ui.activate("report-3-4298", event)}
                              >
                                <td
                                  className={ui.className("report-3-4299", "stk")}
                                  data-native-key="report-3-4299"
                                >
                                  {ui.text("report-3-4300", "TSK-1924")}
                                </td>
                                <td
                                  className={ui.className("report-3-4301", "w stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-3-4301"
                                >
                                  {ui.text("report-3-4302", "Follow up · Nashik Bio Pharma Ltd")}
                                </td>
                                <td
                                  className={ui.className("report-3-4303", "w")}
                                  data-native-key="report-3-4303"
                                >
                                  {ui.text("report-3-4304", "Nashik Bio Pharma Ltd")}
                                </td>
                                <td data-native-key="report-3-4305">
                                  <span
                                    className={ui.className("report-3-4306", "rv-pill")}
                                    style={{ background: "#FFF2CC", color: "#8A6400" }}
                                    data-native-key="report-3-4306"
                                  >
                                    {ui.text("report-3-4307", "Medium")}
                                  </span>
                                </td>
                                <td data-native-key="report-3-4308">{ui.text("report-3-4309", "To-Do")}</td>
                                <td data-native-key="report-3-4310">
                                  {ui.text("report-3-4311", "Amit Patil")}
                                </td>
                                <td data-native-key="report-3-4312">
                                  {ui.text("report-3-4313", "Amit Patil")}
                                </td>
                                <td
                                  className={ui.className("report-3-4314", "r num")}
                                  data-native-key="report-3-4314"
                                >
                                  {ui.text("report-3-4315", "1")}
                                </td>
                                <td data-native-key="report-3-4316">
                                  {ui.text("report-3-4317", "Amit Patil")}
                                </td>
                                <td data-native-key="report-3-4318">
                                  {ui.text("report-3-4319", "04-Dec-2026")}
                                </td>
                                <td data-native-key="report-3-4320">
                                  {ui.text("report-3-4321", "07-Dec-2026")}
                                </td>
                                <td data-native-key="report-3-4322">
                                  {ui.text("report-3-4323", "This week")}
                                </td>
                                <td
                                  className={ui.className("report-3-4324", "r num neg")}
                                  data-native-key="report-3-4324"
                                >
                                  {ui.text("report-3-4325", "-1")}
                                </td>
                                <td data-native-key="report-3-4326">
                                  {ui.text("report-3-4327", "Follow-up (auto)")}
                                </td>
                                <td
                                  className={ui.className("report-3-4328", "r num")}
                                  data-native-key="report-3-4328"
                                >
                                  {ui.text("report-3-4329", "1")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-3-4330") && (
                              <tr
                                data-native-key="report-3-4330"
                                onClick={(event) => ui.activate("report-3-4330", event)}
                              >
                                <td
                                  className={ui.className("report-3-4331", "stk")}
                                  data-native-key="report-3-4331"
                                >
                                  {ui.text("report-3-4332", "TSK-1925")}
                                </td>
                                <td
                                  className={ui.className("report-3-4333", "w stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-3-4333"
                                >
                                  {ui.text("report-3-4334", "Follow up · Venus Polymers")}
                                </td>
                                <td
                                  className={ui.className("report-3-4335", "w")}
                                  data-native-key="report-3-4335"
                                >
                                  {ui.text("report-3-4336", "Venus Polymers")}
                                </td>
                                <td data-native-key="report-3-4337">
                                  <span
                                    className={ui.className("report-3-4338", "rv-pill")}
                                    style={{ background: "#E3F1E7", color: "#1B5E3F" }}
                                    data-native-key="report-3-4338"
                                  >
                                    {ui.text("report-3-4339", "High")}
                                  </span>
                                </td>
                                <td data-native-key="report-3-4340">{ui.text("report-3-4341", "To-Do")}</td>
                                <td data-native-key="report-3-4342">{ui.text("report-3-4343", "Akshay")}</td>
                                <td data-native-key="report-3-4344">{ui.text("report-3-4345", "Akshay")}</td>
                                <td
                                  className={ui.className("report-3-4346", "r num")}
                                  data-native-key="report-3-4346"
                                >
                                  {ui.text("report-3-4347", "1")}
                                </td>
                                <td data-native-key="report-3-4348">{ui.text("report-3-4349", "Akshay")}</td>
                                <td data-native-key="report-3-4350">
                                  {ui.text("report-3-4351", "30-Nov-2026")}
                                </td>
                                <td data-native-key="report-3-4352">
                                  {ui.text("report-3-4353", "08-Dec-2026")}
                                </td>
                                <td data-native-key="report-3-4354">
                                  {ui.text("report-3-4355", "This week")}
                                </td>
                                <td
                                  className={ui.className("report-3-4356", "r num")}
                                  data-native-key="report-3-4356"
                                >
                                  {ui.text("report-3-4357", "3")}
                                </td>
                                <td data-native-key="report-3-4358">
                                  {ui.text("report-3-4359", "Follow-up (auto)")}
                                </td>
                                <td
                                  className={ui.className("report-3-4360", "r num")}
                                  data-native-key="report-3-4360"
                                >
                                  {ui.text("report-3-4361", "1")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-3-4362") && (
                              <tr
                                data-native-key="report-3-4362"
                                onClick={(event) => ui.activate("report-3-4362", event)}
                              >
                                <td
                                  className={ui.className("report-3-4363", "stk")}
                                  data-native-key="report-3-4363"
                                >
                                  {ui.text("report-3-4364", "TSK-1926")}
                                </td>
                                <td
                                  className={ui.className("report-3-4365", "w stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-3-4365"
                                >
                                  {ui.text("report-3-4366", "Assign an owner · Ciro Pharma Pvt Ltd")}
                                </td>
                                <td
                                  className={ui.className("report-3-4367", "w")}
                                  data-native-key="report-3-4367"
                                >
                                  {ui.text("report-3-4368", "Ciro Pharma Pvt Ltd")}
                                </td>
                                <td data-native-key="report-3-4369">
                                  <span
                                    className={ui.className("report-3-4370", "rv-pill")}
                                    style={{ background: "#FBE4E0", color: "#A3241F" }}
                                    data-native-key="report-3-4370"
                                  >
                                    {ui.text("report-3-4371", "Low")}
                                  </span>
                                </td>
                                <td data-native-key="report-3-4372">{ui.text("report-3-4373", "To-Do")}</td>
                                <td data-native-key="report-3-4374">{ui.text("report-3-4375", "Dhiraj")}</td>
                                <td data-native-key="report-3-4376">{ui.text("report-3-4377", "Dhiraj")}</td>
                                <td
                                  className={ui.className("report-3-4378", "r num")}
                                  data-native-key="report-3-4378"
                                >
                                  {ui.text("report-3-4379", "1")}
                                </td>
                                <td data-native-key="report-3-4380">{ui.text("report-3-4381", "Dhiraj")}</td>
                                <td data-native-key="report-3-4382">
                                  {ui.text("report-3-4383", "06-Dec-2026")}
                                </td>
                                <td data-native-key="report-3-4384">
                                  {ui.text("report-3-4385", "08-Dec-2026")}
                                </td>
                                <td data-native-key="report-3-4386">
                                  {ui.text("report-3-4387", "This week")}
                                </td>
                                <td
                                  className={ui.className("report-3-4388", "r num neg")}
                                  data-native-key="report-3-4388"
                                >
                                  {ui.text("report-3-4389", "-3")}
                                </td>
                                <td data-native-key="report-3-4390">
                                  {ui.text("report-3-4391", "Follow-up (auto)")}
                                </td>
                                <td
                                  className={ui.className("report-3-4392", "r num")}
                                  data-native-key="report-3-4392"
                                >
                                  {ui.text("report-3-4393", "1")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-3-4394") && (
                              <tr
                                data-native-key="report-3-4394"
                                onClick={(event) => ui.activate("report-3-4394", event)}
                              >
                                <td
                                  className={ui.className("report-3-4395", "stk")}
                                  data-native-key="report-3-4395"
                                >
                                  {ui.text("report-3-4396", "TSK-1927")}
                                </td>
                                <td
                                  className={ui.className("report-3-4397", "w stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-3-4397"
                                >
                                  {ui.text("report-3-4398", "Follow up · Guntur Spices & Foods")}
                                </td>
                                <td
                                  className={ui.className("report-3-4399", "w")}
                                  data-native-key="report-3-4399"
                                >
                                  {ui.text("report-3-4400", "Guntur Spices & Foods")}
                                </td>
                                <td data-native-key="report-3-4401">
                                  <span
                                    className={ui.className("report-3-4402", "rv-pill")}
                                    style={{ background: "#FFF2CC", color: "#8A6400" }}
                                    data-native-key="report-3-4402"
                                  >
                                    {ui.text("report-3-4403", "Medium")}
                                  </span>
                                </td>
                                <td data-native-key="report-3-4404">{ui.text("report-3-4405", "To-Do")}</td>
                                <td data-native-key="report-3-4406">
                                  {ui.text("report-3-4407", "Naveen Kumar S")}
                                </td>
                                <td data-native-key="report-3-4408">
                                  {ui.text("report-3-4409", "Naveen Kumar S")}
                                </td>
                                <td
                                  className={ui.className("report-3-4410", "r num")}
                                  data-native-key="report-3-4410"
                                >
                                  {ui.text("report-3-4411", "1")}
                                </td>
                                <td data-native-key="report-3-4412">
                                  {ui.text("report-3-4413", "Naveen Kumar S")}
                                </td>
                                <td data-native-key="report-3-4414">
                                  {ui.text("report-3-4415", "01-Dec-2026")}
                                </td>
                                <td data-native-key="report-3-4416">
                                  {ui.text("report-3-4417", "08-Dec-2026")}
                                </td>
                                <td data-native-key="report-3-4418">
                                  {ui.text("report-3-4419", "This week")}
                                </td>
                                <td
                                  className={ui.className("report-3-4420", "r num")}
                                  data-native-key="report-3-4420"
                                >
                                  {ui.text("report-3-4421", "2")}
                                </td>
                                <td data-native-key="report-3-4422">
                                  {ui.text("report-3-4423", "Follow-up (auto)")}
                                </td>
                                <td
                                  className={ui.className("report-3-4424", "r num")}
                                  data-native-key="report-3-4424"
                                >
                                  {ui.text("report-3-4425", "1")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-3-4426") && (
                              <tr
                                data-native-key="report-3-4426"
                                onClick={(event) => ui.activate("report-3-4426", event)}
                              >
                                <td
                                  className={ui.className("report-3-4427", "stk")}
                                  data-native-key="report-3-4427"
                                >
                                  {ui.text("report-3-4428", "TSK-1928")}
                                </td>
                                <td
                                  className={ui.className("report-3-4429", "w stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-3-4429"
                                >
                                  {ui.text("report-3-4430", "Follow up · Hubli Textile Processors")}
                                </td>
                                <td
                                  className={ui.className("report-3-4431", "w")}
                                  data-native-key="report-3-4431"
                                >
                                  {ui.text("report-3-4432", "Hubli Textile Processors")}
                                </td>
                                <td data-native-key="report-3-4433">
                                  <span
                                    className={ui.className("report-3-4434", "rv-pill")}
                                    style={{ background: "#E3F1E7", color: "#1B5E3F" }}
                                    data-native-key="report-3-4434"
                                  >
                                    {ui.text("report-3-4435", "High")}
                                  </span>
                                </td>
                                <td data-native-key="report-3-4436">{ui.text("report-3-4437", "To-Do")}</td>
                                <td data-native-key="report-3-4438">
                                  {ui.text("report-3-4439", "Ravi Teja")}
                                </td>
                                <td data-native-key="report-3-4440">
                                  {ui.text("report-3-4441", "Ravi Teja")}
                                </td>
                                <td
                                  className={ui.className("report-3-4442", "r num")}
                                  data-native-key="report-3-4442"
                                >
                                  {ui.text("report-3-4443", "1")}
                                </td>
                                <td data-native-key="report-3-4444">
                                  {ui.text("report-3-4445", "Ravi Teja")}
                                </td>
                                <td data-native-key="report-3-4446">
                                  {ui.text("report-3-4447", "02-Dec-2026")}
                                </td>
                                <td data-native-key="report-3-4448">
                                  {ui.text("report-3-4449", "09-Dec-2026")}
                                </td>
                                <td data-native-key="report-3-4450">
                                  {ui.text("report-3-4451", "This week")}
                                </td>
                                <td
                                  className={ui.className("report-3-4452", "r num")}
                                  data-native-key="report-3-4452"
                                >
                                  {ui.text("report-3-4453", "1")}
                                </td>
                                <td data-native-key="report-3-4454">
                                  {ui.text("report-3-4455", "Follow-up (auto)")}
                                </td>
                                <td
                                  className={ui.className("report-3-4456", "r num")}
                                  data-native-key="report-3-4456"
                                >
                                  {ui.text("report-3-4457", "1")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-3-4458") && (
                              <tr
                                data-native-key="report-3-4458"
                                onClick={(event) => ui.activate("report-3-4458", event)}
                              >
                                <td
                                  className={ui.className("report-3-4459", "stk")}
                                  data-native-key="report-3-4459"
                                >
                                  {ui.text("report-3-4460", "TSK-1929")}
                                </td>
                                <td
                                  className={ui.className("report-3-4461", "w stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-3-4461"
                                >
                                  {ui.text("report-3-4462", "Follow up · Utkal Dairy Cooperative")}
                                </td>
                                <td
                                  className={ui.className("report-3-4463", "w")}
                                  data-native-key="report-3-4463"
                                >
                                  {ui.text("report-3-4464", "Utkal Dairy Cooperative")}
                                </td>
                                <td data-native-key="report-3-4465">
                                  <span
                                    className={ui.className("report-3-4466", "rv-pill")}
                                    style={{ background: "#FBE4E0", color: "#A3241F" }}
                                    data-native-key="report-3-4466"
                                  >
                                    {ui.text("report-3-4467", "Low")}
                                  </span>
                                </td>
                                <td data-native-key="report-3-4468">{ui.text("report-3-4469", "To-Do")}</td>
                                <td data-native-key="report-3-4470">
                                  {ui.text("report-3-4471", "Bijay Nayak")}
                                </td>
                                <td data-native-key="report-3-4472">
                                  {ui.text("report-3-4473", "Bijay Nayak")}
                                </td>
                                <td
                                  className={ui.className("report-3-4474", "r num")}
                                  data-native-key="report-3-4474"
                                >
                                  {ui.text("report-3-4475", "1")}
                                </td>
                                <td data-native-key="report-3-4476">
                                  {ui.text("report-3-4477", "Bijay Nayak")}
                                </td>
                                <td data-native-key="report-3-4478">
                                  {ui.text("report-3-4479", "08-Dec-2026")}
                                </td>
                                <td data-native-key="report-3-4480">
                                  {ui.text("report-3-4481", "10-Dec-2026")}
                                </td>
                                <td data-native-key="report-3-4482">
                                  {ui.text("report-3-4483", "This week")}
                                </td>
                                <td
                                  className={ui.className("report-3-4484", "r num neg")}
                                  data-native-key="report-3-4484"
                                >
                                  {ui.text("report-3-4485", "-5")}
                                </td>
                                <td data-native-key="report-3-4486">
                                  {ui.text("report-3-4487", "Follow-up (auto)")}
                                </td>
                                <td
                                  className={ui.className("report-3-4488", "r num")}
                                  data-native-key="report-3-4488"
                                >
                                  {ui.text("report-3-4489", "1")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-3-4490") && (
                              <tr
                                data-native-key="report-3-4490"
                                onClick={(event) => ui.activate("report-3-4490", event)}
                              >
                                <td
                                  className={ui.className("report-3-4491", "stk")}
                                  data-native-key="report-3-4491"
                                >
                                  {ui.text("report-3-4492", "TSK-1930")}
                                </td>
                                <td
                                  className={ui.className("report-3-4493", "w stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-3-4493"
                                >
                                  {ui.text("report-3-4494", "Follow up · SAPL Industries")}
                                </td>
                                <td
                                  className={ui.className("report-3-4495", "w")}
                                  data-native-key="report-3-4495"
                                >
                                  {ui.text("report-3-4496", "SAPL Industries")}
                                </td>
                                <td data-native-key="report-3-4497">
                                  <span
                                    className={ui.className("report-3-4498", "rv-pill")}
                                    style={{ background: "#FFF2CC", color: "#8A6400" }}
                                    data-native-key="report-3-4498"
                                  >
                                    {ui.text("report-3-4499", "Medium")}
                                  </span>
                                </td>
                                <td data-native-key="report-3-4500">{ui.text("report-3-4501", "To-Do")}</td>
                                <td data-native-key="report-3-4502">{ui.text("report-3-4503", "Dhiraj")}</td>
                                <td data-native-key="report-3-4504">{ui.text("report-3-4505", "Dhiraj")}</td>
                                <td
                                  className={ui.className("report-3-4506", "r num")}
                                  data-native-key="report-3-4506"
                                >
                                  {ui.text("report-3-4507", "1")}
                                </td>
                                <td data-native-key="report-3-4508">{ui.text("report-3-4509", "Dhiraj")}</td>
                                <td data-native-key="report-3-4510">
                                  {ui.text("report-3-4511", "15-Nov-2026")}
                                </td>
                                <td data-native-key="report-3-4512">
                                  {ui.text("report-3-4513", "15-Dec-2026")}
                                </td>
                                <td data-native-key="report-3-4514">{ui.text("report-3-4515", "Later")}</td>
                                <td
                                  className={ui.className("report-3-4516", "r num")}
                                  data-native-key="report-3-4516"
                                >
                                  {ui.text("report-3-4517", "18")}
                                </td>
                                <td data-native-key="report-3-4518">
                                  {ui.text("report-3-4519", "Follow-up (auto)")}
                                </td>
                                <td
                                  className={ui.className("report-3-4520", "r num")}
                                  data-native-key="report-3-4520"
                                >
                                  {ui.text("report-3-4521", "1")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-3-4522") && (
                              <tr
                                data-native-key="report-3-4522"
                                onClick={(event) => ui.activate("report-3-4522", event)}
                              >
                                <td
                                  className={ui.className("report-3-4523", "stk")}
                                  data-native-key="report-3-4523"
                                >
                                  {ui.text("report-3-4524", "TSK-1931")}
                                </td>
                                <td
                                  className={ui.className("report-3-4525", "w stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-3-4525"
                                >
                                  {ui.text(
                                    "report-3-4526",
                                    "Annapurna Caterers – send the revised price for 47.5 kg",
                                  )}
                                </td>
                                <td
                                  className={ui.className("report-3-4527", "w")}
                                  data-native-key="report-3-4527"
                                >
                                  {ui.text("report-3-4528", "Annapurna Caterers")}
                                </td>
                                <td data-native-key="report-3-4529">
                                  <span
                                    className={ui.className("report-3-4530", "rv-pill")}
                                    style={{ background: "#FFF2CC", color: "#8A6400" }}
                                    data-native-key="report-3-4530"
                                  >
                                    {ui.text("report-3-4531", "Medium")}
                                  </span>
                                </td>
                                <td data-native-key="report-3-4532">
                                  {ui.text("report-3-4533", "This Week")}
                                </td>
                                <td data-native-key="report-3-4534">
                                  {ui.text("report-3-4535", "Sneha Verma")}
                                </td>
                                <td data-native-key="report-3-4536">
                                  {ui.text("report-3-4537", "Sneha Verma")}
                                </td>
                                <td
                                  className={ui.className("report-3-4538", "r num")}
                                  data-native-key="report-3-4538"
                                >
                                  {ui.text("report-3-4539", "1")}
                                </td>
                                <td data-native-key="report-3-4540">{ui.text("report-3-4541", "Dhiraj")}</td>
                                <td data-native-key="report-3-4542">
                                  {ui.text("report-3-4543", "28-Nov-2026")}
                                </td>
                                <td data-native-key="report-3-4544">
                                  {ui.text("report-3-4545", "05-Dec-2026")}
                                </td>
                                <td data-native-key="report-3-4546">
                                  {ui.text("report-3-4547", "This week")}
                                </td>
                                <td
                                  className={ui.className("report-3-4548", "r num")}
                                  data-native-key="report-3-4548"
                                >
                                  {ui.text("report-3-4549", "5")}
                                </td>
                                <td data-native-key="report-3-4550">
                                  {ui.text("report-3-4551", "Follow-up (auto)")}
                                </td>
                                <td
                                  className={ui.className("report-3-4552", "r num")}
                                  data-native-key="report-3-4552"
                                >
                                  {ui.text("report-3-4553", "0")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-3-4554") && (
                              <tr
                                data-native-key="report-3-4554"
                                onClick={(event) => ui.activate("report-3-4554", event)}
                              >
                                <td
                                  className={ui.className("report-3-4555", "stk")}
                                  data-native-key="report-3-4555"
                                >
                                  {ui.text("report-3-4556", "TSK-1932")}
                                </td>
                                <td
                                  className={ui.className("report-3-4557", "w stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-3-4557"
                                >
                                  {ui.text(
                                    "report-3-4558",
                                    "Sunrise Hospitals – central kitchen – close the rate contract",
                                  )}
                                </td>
                                <td
                                  className={ui.className("report-3-4559", "w")}
                                  data-native-key="report-3-4559"
                                >
                                  {ui.text("report-3-4560", "Sunrise Hospitals – central kitchen")}
                                </td>
                                <td data-native-key="report-3-4561">
                                  <span
                                    className={ui.className("report-3-4562", "rv-pill")}
                                    style={{ background: "#E3F1E7", color: "#1B5E3F" }}
                                    data-native-key="report-3-4562"
                                  >
                                    {ui.text("report-3-4563", "High")}
                                  </span>
                                </td>
                                <td data-native-key="report-3-4564">
                                  {ui.text("report-3-4565", "This Week")}
                                </td>
                                <td data-native-key="report-3-4566">{ui.text("report-3-4567", "Akshay")}</td>
                                <td data-native-key="report-3-4568">{ui.text("report-3-4569", "Akshay")}</td>
                                <td
                                  className={ui.className("report-3-4570", "r num")}
                                  data-native-key="report-3-4570"
                                >
                                  {ui.text("report-3-4571", "1")}
                                </td>
                                <td data-native-key="report-3-4572">{ui.text("report-3-4573", "Dhiraj")}</td>
                                <td data-native-key="report-3-4574">
                                  {ui.text("report-3-4575", "01-Dec-2026")}
                                </td>
                                <td data-native-key="report-3-4576">
                                  {ui.text("report-3-4577", "04-Dec-2026")}
                                </td>
                                <td data-native-key="report-3-4578">
                                  {ui.text("report-3-4579", "This week")}
                                </td>
                                <td
                                  className={ui.className("report-3-4580", "r num")}
                                  data-native-key="report-3-4580"
                                >
                                  {ui.text("report-3-4581", "2")}
                                </td>
                                <td data-native-key="report-3-4582">
                                  {ui.text("report-3-4583", "Follow-up (auto)")}
                                </td>
                                <td
                                  className={ui.className("report-3-4584", "r num")}
                                  data-native-key="report-3-4584"
                                >
                                  {ui.text("report-3-4585", "0")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-3-4586") && (
                              <tr
                                data-native-key="report-3-4586"
                                onClick={(event) => ui.activate("report-3-4586", event)}
                              >
                                <td
                                  className={ui.className("report-3-4587", "stk")}
                                  data-native-key="report-3-4587"
                                >
                                  {ui.text("report-3-4588", "TSK-1933")}
                                </td>
                                <td
                                  className={ui.className("report-3-4589", "w stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-3-4589"
                                >
                                  {ui.text(
                                    "report-3-4590",
                                    "Hyderabad Food Court Co. – site visit at the Hitec City food court",
                                  )}
                                </td>
                                <td
                                  className={ui.className("report-3-4591", "w")}
                                  data-native-key="report-3-4591"
                                >
                                  {ui.text("report-3-4592", "Hyderabad Food Court Co.")}
                                </td>
                                <td data-native-key="report-3-4593">
                                  <span
                                    className={ui.className("report-3-4594", "rv-pill")}
                                    style={{ background: "#FFF2CC", color: "#8A6400" }}
                                    data-native-key="report-3-4594"
                                  >
                                    {ui.text("report-3-4595", "Medium")}
                                  </span>
                                </td>
                                <td data-native-key="report-3-4596">
                                  {ui.text("report-3-4597", "This Week")}
                                </td>
                                <td data-native-key="report-3-4598">
                                  {ui.text("report-3-4599", "Naveen Kumar S")}
                                </td>
                                <td data-native-key="report-3-4600">
                                  {ui.text("report-3-4601", "Naveen Kumar S")}
                                </td>
                                <td
                                  className={ui.className("report-3-4602", "r num")}
                                  data-native-key="report-3-4602"
                                >
                                  {ui.text("report-3-4603", "1")}
                                </td>
                                <td data-native-key="report-3-4604">{ui.text("report-3-4605", "Dhiraj")}</td>
                                <td data-native-key="report-3-4606">
                                  {ui.text("report-3-4607", "02-Dec-2026")}
                                </td>
                                <td data-native-key="report-3-4608">
                                  {ui.text("report-3-4609", "09-Dec-2026")}
                                </td>
                                <td data-native-key="report-3-4610">
                                  {ui.text("report-3-4611", "This week")}
                                </td>
                                <td
                                  className={ui.className("report-3-4612", "r num")}
                                  data-native-key="report-3-4612"
                                >
                                  {ui.text("report-3-4613", "1")}
                                </td>
                                <td data-native-key="report-3-4614">
                                  {ui.text("report-3-4615", "Follow-up (auto)")}
                                </td>
                                <td
                                  className={ui.className("report-3-4616", "r num")}
                                  data-native-key="report-3-4616"
                                >
                                  {ui.text("report-3-4617", "0")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-3-4618") && (
                              <tr
                                data-native-key="report-3-4618"
                                onClick={(event) => ui.activate("report-3-4618", event)}
                              >
                                <td
                                  className={ui.className("report-3-4619", "stk")}
                                  data-native-key="report-3-4619"
                                >
                                  {ui.text("report-3-4620", "TSK-1934")}
                                </td>
                                <td
                                  className={ui.className("report-3-4621", "w stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-3-4621"
                                >
                                  {ui.text(
                                    "report-3-4622",
                                    "Sri Lakshmi Dairy Products Pvt Ltd – share the site-survey report",
                                  )}
                                </td>
                                <td
                                  className={ui.className("report-3-4623", "w")}
                                  data-native-key="report-3-4623"
                                >
                                  {ui.text("report-3-4624", "Sri Lakshmi Dairy Products Pvt Ltd")}
                                </td>
                                <td data-native-key="report-3-4625">
                                  <span
                                    className={ui.className("report-3-4626", "rv-pill")}
                                    style={{ background: "#E3F1E7", color: "#1B5E3F" }}
                                    data-native-key="report-3-4626"
                                  >
                                    {ui.text("report-3-4627", "High")}
                                  </span>
                                </td>
                                <td data-native-key="report-3-4628">
                                  {ui.text("report-3-4629", "This Week")}
                                </td>
                                <td data-native-key="report-3-4630">
                                  {ui.text("report-3-4631", "Sneha Verma")}
                                </td>
                                <td data-native-key="report-3-4632">
                                  {ui.text("report-3-4633", "Sneha Verma")}
                                </td>
                                <td
                                  className={ui.className("report-3-4634", "r num")}
                                  data-native-key="report-3-4634"
                                >
                                  {ui.text("report-3-4635", "1")}
                                </td>
                                <td data-native-key="report-3-4636">{ui.text("report-3-4637", "Dhiraj")}</td>
                                <td data-native-key="report-3-4638">
                                  {ui.text("report-3-4639", "30-Nov-2026")}
                                </td>
                                <td data-native-key="report-3-4640">
                                  {ui.text("report-3-4641", "06-Dec-2026")}
                                </td>
                                <td data-native-key="report-3-4642">
                                  {ui.text("report-3-4643", "This week")}
                                </td>
                                <td
                                  className={ui.className("report-3-4644", "r num")}
                                  data-native-key="report-3-4644"
                                >
                                  {ui.text("report-3-4645", "3")}
                                </td>
                                <td data-native-key="report-3-4646">
                                  {ui.text("report-3-4647", "Follow-up (auto)")}
                                </td>
                                <td
                                  className={ui.className("report-3-4648", "r num")}
                                  data-native-key="report-3-4648"
                                >
                                  {ui.text("report-3-4649", "0")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-3-4650") && (
                              <tr
                                data-native-key="report-3-4650"
                                onClick={(event) => ui.activate("report-3-4650", event)}
                              >
                                <td
                                  className={ui.className("report-3-4651", "stk")}
                                  data-native-key="report-3-4651"
                                >
                                  {ui.text("report-3-4652", "TSK-1935")}
                                </td>
                                <td
                                  className={ui.className("report-3-4653", "w stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-3-4653"
                                >
                                  {ui.text(
                                    "report-3-4654",
                                    "Mahaveer Textile Processors – send TEaaS tariff options",
                                  )}
                                </td>
                                <td
                                  className={ui.className("report-3-4655", "w")}
                                  data-native-key="report-3-4655"
                                >
                                  {ui.text("report-3-4656", "Mahaveer Textile Processors")}
                                </td>
                                <td data-native-key="report-3-4657">
                                  <span
                                    className={ui.className("report-3-4658", "rv-pill")}
                                    style={{ background: "#FFF2CC", color: "#8A6400" }}
                                    data-native-key="report-3-4658"
                                  >
                                    {ui.text("report-3-4659", "Medium")}
                                  </span>
                                </td>
                                <td data-native-key="report-3-4660">
                                  {ui.text("report-3-4661", "This Week")}
                                </td>
                                <td data-native-key="report-3-4662">
                                  {ui.text("report-3-4663", "Amit Patil")}
                                </td>
                                <td data-native-key="report-3-4664">
                                  {ui.text("report-3-4665", "Amit Patil")}
                                </td>
                                <td
                                  className={ui.className("report-3-4666", "r num")}
                                  data-native-key="report-3-4666"
                                >
                                  {ui.text("report-3-4667", "1")}
                                </td>
                                <td data-native-key="report-3-4668">{ui.text("report-3-4669", "Dhiraj")}</td>
                                <td data-native-key="report-3-4670">
                                  {ui.text("report-3-4671", "01-Dec-2026")}
                                </td>
                                <td data-native-key="report-3-4672">
                                  {ui.text("report-3-4673", "08-Dec-2026")}
                                </td>
                                <td data-native-key="report-3-4674">
                                  {ui.text("report-3-4675", "This week")}
                                </td>
                                <td
                                  className={ui.className("report-3-4676", "r num")}
                                  data-native-key="report-3-4676"
                                >
                                  {ui.text("report-3-4677", "2")}
                                </td>
                                <td data-native-key="report-3-4678">
                                  {ui.text("report-3-4679", "Follow-up (auto)")}
                                </td>
                                <td
                                  className={ui.className("report-3-4680", "r num")}
                                  data-native-key="report-3-4680"
                                >
                                  {ui.text("report-3-4681", "0")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-3-4682") && (
                              <tr
                                data-native-key="report-3-4682"
                                onClick={(event) => ui.activate("report-3-4682", event)}
                              >
                                <td
                                  className={ui.className("report-3-4683", "stk")}
                                  data-native-key="report-3-4683"
                                >
                                  {ui.text("report-3-4684", "TSK-1936")}
                                </td>
                                <td
                                  className={ui.className("report-3-4685", "w stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-3-4685"
                                >
                                  {ui.text(
                                    "report-3-4686",
                                    "Medchal Pharma Labs Pvt Ltd – follow up on the TEaaS proposal",
                                  )}
                                </td>
                                <td
                                  className={ui.className("report-3-4687", "w")}
                                  data-native-key="report-3-4687"
                                >
                                  {ui.text("report-3-4688", "Medchal Pharma Labs Pvt Ltd")}
                                </td>
                                <td data-native-key="report-3-4689">
                                  <span
                                    className={ui.className("report-3-4690", "rv-pill")}
                                    style={{ background: "#E3F1E7", color: "#1B5E3F" }}
                                    data-native-key="report-3-4690"
                                  >
                                    {ui.text("report-3-4691", "High")}
                                  </span>
                                </td>
                                <td data-native-key="report-3-4692">
                                  {ui.text("report-3-4693", "This Week")}
                                </td>
                                <td data-native-key="report-3-4694">{ui.text("report-3-4695", "Akshay")}</td>
                                <td data-native-key="report-3-4696">{ui.text("report-3-4697", "Akshay")}</td>
                                <td
                                  className={ui.className("report-3-4698", "r num")}
                                  data-native-key="report-3-4698"
                                >
                                  {ui.text("report-3-4699", "1")}
                                </td>
                                <td data-native-key="report-3-4700">{ui.text("report-3-4701", "Dhiraj")}</td>
                                <td data-native-key="report-3-4702">
                                  {ui.text("report-3-4703", "27-Nov-2026")}
                                </td>
                                <td data-native-key="report-3-4704">
                                  {ui.text("report-3-4705", "04-Dec-2026")}
                                </td>
                                <td data-native-key="report-3-4706">
                                  {ui.text("report-3-4707", "This week")}
                                </td>
                                <td
                                  className={ui.className("report-3-4708", "r num")}
                                  data-native-key="report-3-4708"
                                >
                                  {ui.text("report-3-4709", "6")}
                                </td>
                                <td data-native-key="report-3-4710">
                                  {ui.text("report-3-4711", "Follow-up (auto)")}
                                </td>
                                <td
                                  className={ui.className("report-3-4712", "r num")}
                                  data-native-key="report-3-4712"
                                >
                                  {ui.text("report-3-4713", "0")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-3-4714") && (
                              <tr
                                data-native-key="report-3-4714"
                                onClick={(event) => ui.activate("report-3-4714", event)}
                              >
                                <td
                                  className={ui.className("report-3-4715", "stk")}
                                  data-native-key="report-3-4715"
                                >
                                  {ui.text("report-3-4716", "TSK-1937")}
                                </td>
                                <td
                                  className={ui.className("report-3-4717", "w stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-3-4717"
                                >
                                  {ui.text(
                                    "report-3-4718",
                                    "Godavari Rice Industries – call back after the harvest week",
                                  )}
                                </td>
                                <td
                                  className={ui.className("report-3-4719", "w")}
                                  data-native-key="report-3-4719"
                                >
                                  {ui.text("report-3-4720", "Godavari Rice Industries")}
                                </td>
                                <td data-native-key="report-3-4721">
                                  <span
                                    className={ui.className("report-3-4722", "rv-pill")}
                                    style={{ background: "#FFF2CC", color: "#8A6400" }}
                                    data-native-key="report-3-4722"
                                  >
                                    {ui.text("report-3-4723", "Medium")}
                                  </span>
                                </td>
                                <td data-native-key="report-3-4724">{ui.text("report-3-4725", "To-Do")}</td>
                                <td data-native-key="report-3-4726">
                                  {ui.text("report-3-4727", "Naveen Kumar S")}
                                </td>
                                <td data-native-key="report-3-4728">
                                  {ui.text("report-3-4729", "Naveen Kumar S")}
                                </td>
                                <td
                                  className={ui.className("report-3-4730", "r num")}
                                  data-native-key="report-3-4730"
                                >
                                  {ui.text("report-3-4731", "1")}
                                </td>
                                <td data-native-key="report-3-4732">{ui.text("report-3-4733", "Dhiraj")}</td>
                                <td data-native-key="report-3-4734">
                                  {ui.text("report-3-4735", "29-Nov-2026")}
                                </td>
                                <td data-native-key="report-3-4736">
                                  {ui.text("report-3-4737", "03-Dec-2026")}
                                </td>
                                <td data-native-key="report-3-4738">
                                  {ui.text("report-3-4739", "This week")}
                                </td>
                                <td
                                  className={ui.className("report-3-4740", "r num")}
                                  data-native-key="report-3-4740"
                                >
                                  {ui.text("report-3-4741", "4")}
                                </td>
                                <td data-native-key="report-3-4742">
                                  {ui.text("report-3-4743", "Follow-up (auto)")}
                                </td>
                                <td
                                  className={ui.className("report-3-4744", "r num")}
                                  data-native-key="report-3-4744"
                                >
                                  {ui.text("report-3-4745", "0")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-3-4746") && (
                              <tr
                                data-native-key="report-3-4746"
                                onClick={(event) => ui.activate("report-3-4746", event)}
                              >
                                <td
                                  className={ui.className("report-3-4747", "stk")}
                                  data-native-key="report-3-4747"
                                >
                                  {ui.text("report-3-4748", "TSK-1938")}
                                </td>
                                <td
                                  className={ui.className("report-3-4749", "w stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-3-4749"
                                >
                                  {ui.text(
                                    "report-3-4750",
                                    "Krishna Galvanisers – first call with the plant manager",
                                  )}
                                </td>
                                <td
                                  className={ui.className("report-3-4751", "w")}
                                  data-native-key="report-3-4751"
                                >
                                  {ui.text("report-3-4752", "Krishna Galvanisers")}
                                </td>
                                <td data-native-key="report-3-4753">
                                  <span
                                    className={ui.className("report-3-4754", "rv-pill")}
                                    style={{ background: "#FFF2CC", color: "#8A6400" }}
                                    data-native-key="report-3-4754"
                                  >
                                    {ui.text("report-3-4755", "Medium")}
                                  </span>
                                </td>
                                <td data-native-key="report-3-4756">
                                  {ui.text("report-3-4757", "This Week")}
                                </td>
                                <td data-native-key="report-3-4758">
                                  {ui.text("report-3-4759", "Bijay Nayak")}
                                </td>
                                <td data-native-key="report-3-4760">
                                  {ui.text("report-3-4761", "Bijay Nayak")}
                                </td>
                                <td
                                  className={ui.className("report-3-4762", "r num")}
                                  data-native-key="report-3-4762"
                                >
                                  {ui.text("report-3-4763", "1")}
                                </td>
                                <td data-native-key="report-3-4764">{ui.text("report-3-4765", "Dhiraj")}</td>
                                <td data-native-key="report-3-4766">
                                  {ui.text("report-3-4767", "02-Dec-2026")}
                                </td>
                                <td data-native-key="report-3-4768">
                                  {ui.text("report-3-4769", "07-Dec-2026")}
                                </td>
                                <td data-native-key="report-3-4770">
                                  {ui.text("report-3-4771", "This week")}
                                </td>
                                <td
                                  className={ui.className("report-3-4772", "r num")}
                                  data-native-key="report-3-4772"
                                >
                                  {ui.text("report-3-4773", "1")}
                                </td>
                                <td data-native-key="report-3-4774">
                                  {ui.text("report-3-4775", "Follow-up (auto)")}
                                </td>
                                <td
                                  className={ui.className("report-3-4776", "r num")}
                                  data-native-key="report-3-4776"
                                >
                                  {ui.text("report-3-4777", "0")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-3-4778") && (
                              <tr
                                data-native-key="report-3-4778"
                                onClick={(event) => ui.activate("report-3-4778", event)}
                              >
                                <td
                                  className={ui.className("report-3-4779", "stk")}
                                  data-native-key="report-3-4779"
                                >
                                  {ui.text("report-3-4780", "TSK-1939")}
                                </td>
                                <td
                                  className={ui.className("report-3-4781", "w stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-3-4781"
                                >
                                  {ui.text(
                                    "report-3-4782",
                                    "Nizam Biscuits Pvt Ltd – agree the ₹/1000 kcal tariff",
                                  )}
                                </td>
                                <td
                                  className={ui.className("report-3-4783", "w")}
                                  data-native-key="report-3-4783"
                                >
                                  {ui.text("report-3-4784", "Nizam Biscuits Pvt Ltd")}
                                </td>
                                <td data-native-key="report-3-4785">
                                  <span
                                    className={ui.className("report-3-4786", "rv-pill")}
                                    style={{ background: "#E3F1E7", color: "#1B5E3F" }}
                                    data-native-key="report-3-4786"
                                  >
                                    {ui.text("report-3-4787", "High")}
                                  </span>
                                </td>
                                <td data-native-key="report-3-4788">
                                  {ui.text("report-3-4789", "This Week")}
                                </td>
                                <td data-native-key="report-3-4790">
                                  {ui.text("report-3-4791", "Sneha Verma")}
                                </td>
                                <td data-native-key="report-3-4792">
                                  {ui.text("report-3-4793", "Sneha Verma")}
                                </td>
                                <td
                                  className={ui.className("report-3-4794", "r num")}
                                  data-native-key="report-3-4794"
                                >
                                  {ui.text("report-3-4795", "1")}
                                </td>
                                <td data-native-key="report-3-4796">{ui.text("report-3-4797", "Dhiraj")}</td>
                                <td data-native-key="report-3-4798">
                                  {ui.text("report-3-4799", "02-Dec-2026")}
                                </td>
                                <td data-native-key="report-3-4800">
                                  {ui.text("report-3-4801", "05-Dec-2026")}
                                </td>
                                <td data-native-key="report-3-4802">
                                  {ui.text("report-3-4803", "This week")}
                                </td>
                                <td
                                  className={ui.className("report-3-4804", "r num")}
                                  data-native-key="report-3-4804"
                                >
                                  {ui.text("report-3-4805", "1")}
                                </td>
                                <td data-native-key="report-3-4806">
                                  {ui.text("report-3-4807", "Follow-up (auto)")}
                                </td>
                                <td
                                  className={ui.className("report-3-4808", "r num")}
                                  data-native-key="report-3-4808"
                                >
                                  {ui.text("report-3-4809", "0")}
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
                  className={ui.className("report-3-4810", "rv-card")}
                  style={{ "--a": "#C9A14A" }}
                  data-native-key="report-3-4810"
                >
                  <h4 data-native-key="report-3-4811" onClick={(event) => ui.fold("report-3-4811", event)}>
                    {ui.text("report-3-4812", "Notes")}
                  </h4>
                  <ul className={ui.className("report-3-4813", "rv-note")} data-native-key="report-3-4813">
                    <li data-native-key="report-3-4814">
                      {ui.text(
                        "report-3-4815",
                        "A task assigned to two or more people closes when any one of them finishes it.",
                      )}
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
        {ui.text("report-3-4817", "\n")}
        <div
          className={ui.className("report-3-4818", "rc-tip")}
          hidden={true}
          data-native-key="report-3-4818"
        ></div>
      </section>
    </div>
  );
}
