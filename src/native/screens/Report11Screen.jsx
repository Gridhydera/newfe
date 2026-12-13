// Native JSX migrated from the supplied Grid design. No HTML parser or runtime scripts.
export default function Report11Screen({ ui }) {
  return (
    <div className="native-document native-outer" data-native-screen="report-11">
      <section
        className={ui.className("report-11-1", "mockup-section active")}
        id={"reports"}
        data-native-key="report-11-1"
      >
        <div className={ui.className("report-11-2", "app-shell")} data-native-key="report-11-2">
          <aside className={ui.className("report-11-3", "app-side")} data-native-key="report-11-3">
            {ui.text("report-11-4", "\n  ")}
            <a
              className={ui.className("report-11-5", "brand")}
              href={"#overview"}
              title={"Back to the overview"}
              data-native-key="report-11-5"
              onClick={(event) => ui.activate("report-11-5", event)}
            >
              <span
                className={ui.className("report-11-6", "brand-logo")}
                role={"img"}
                aria-label={"Clear Energy"}
                data-native-key="report-11-6"
                onClick={(event) => ui.activate("report-11-6", event)}
              ></span>
            </a>
            {ui.text("report-11-7", "\n  ")}
            <nav className={ui.className("report-11-8", "app-nav")} data-native-key="report-11-8">
              {ui.text("report-11-9", "\n    ")}
              <div className={ui.className("report-11-10", "nav-group")} data-native-key="report-11-10">
                <a
                  className={ui.className("report-11-11", "nav-item")}
                  href={"#today"}
                  data-v4tab={"today"}
                  title={"Opens web tab 21 · Today"}
                  data-native-key="report-11-11"
                  onClick={(event) => ui.activate("report-11-11", event)}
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
                    data-native-key="report-11-12"
                  >
                    <circle cx={"12"} cy={"12"} r={"10"} data-native-key="report-11-13"></circle>
                    <path d={"M12 6v6l4 2"} data-native-key="report-11-14"></path>
                  </svg>
                  {ui.text("report-11-15", "Today ")}
                  <span
                    className={ui.className("report-11-16", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="report-11-16"
                  >
                    {ui.text("report-11-17", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("report-11-18", "nav-item")}
                  href={"#dashboard"}
                  data-v4tab={"dashboard"}
                  title={"Opens web tab 22 · Dashboard"}
                  data-native-key="report-11-18"
                  onClick={(event) => ui.activate("report-11-18", event)}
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
                    data-native-key="report-11-19"
                  >
                    <rect x={"3"} y={"3"} width={"7"} height={"7"} data-native-key="report-11-20"></rect>
                    <rect x={"14"} y={"3"} width={"7"} height={"7"} data-native-key="report-11-21"></rect>
                    <rect x={"3"} y={"14"} width={"7"} height={"7"} data-native-key="report-11-22"></rect>
                    <rect x={"14"} y={"14"} width={"7"} height={"7"} data-native-key="report-11-23"></rect>
                  </svg>
                  {ui.text("report-11-24", "Dashboard ")}
                  <span
                    className={ui.className("report-11-25", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="report-11-25"
                  >
                    {ui.text("report-11-26", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("report-11-27", "nav-item")}
                  href={"#task-filters"}
                  data-v4tab={"task-filters"}
                  title={"Opens web tab 15 · Task filters"}
                  data-native-key="report-11-27"
                  onClick={(event) => ui.activate("report-11-27", event)}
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
                    data-native-key="report-11-28"
                  >
                    <rect
                      x={"3"}
                      y={"3"}
                      width={"18"}
                      height={"18"}
                      rx={"2"}
                      data-native-key="report-11-29"
                    ></rect>
                    <path d={"M9 11l2 2 4-4"} data-native-key="report-11-30"></path>
                  </svg>
                  {ui.text("report-11-31", "Tasks")}
                  <span
                    className={ui.className("report-11-32", "cnt")}
                    data-v6cnt={"task-filters"}
                    data-native-key="report-11-32"
                    onClick={(event) => ui.activate("report-11-32", event)}
                  >
                    {ui.text("report-11-33", "11")}
                  </span>
                </a>
                <a
                  className={ui.className("report-11-34", "nav-item")}
                  href={"#leads"}
                  data-v4tab={"leads"}
                  title={"Opens web tab 1 · Leads grid"}
                  data-native-key="report-11-34"
                  onClick={(event) => ui.activate("report-11-34", event)}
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
                    data-native-key="report-11-35"
                  >
                    <path d={"M3 3v18h18M7 14l4-4 4 4 5-5"} data-native-key="report-11-36"></path>
                  </svg>
                  {ui.text("report-11-37", "Leads")}
                  <span
                    className={ui.className("report-11-38", "cnt")}
                    data-v6cnt={"leads"}
                    data-native-key="report-11-38"
                    onClick={(event) => ui.activate("report-11-38", event)}
                  >
                    {ui.text("report-11-39", "26")}
                  </span>
                </a>
                <a
                  className={ui.className("report-11-40", "nav-item")}
                  href={"#vendors"}
                  data-v4tab={"vendors"}
                  title={"Opens web tab 4 · Vendors"}
                  data-native-key="report-11-40"
                  onClick={(event) => ui.activate("report-11-40", event)}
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
                    data-native-key="report-11-41"
                  >
                    <path d={"M3 7h11v8H3zM14 10h4l3 3v2h-7z"} data-native-key="report-11-42"></path>
                    <circle cx={"7"} cy={"17"} r={"2"} data-native-key="report-11-43"></circle>
                    <circle cx={"17"} cy={"17"} r={"2"} data-native-key="report-11-44"></circle>
                  </svg>
                  {ui.text("report-11-45", "Vendors")}
                  <span
                    className={ui.className("report-11-46", "cnt")}
                    data-v6cnt={"vendors"}
                    data-native-key="report-11-46"
                    onClick={(event) => ui.activate("report-11-46", event)}
                  >
                    {ui.text("report-11-47", "11")}
                  </span>
                </a>
                <a
                  className={ui.className("report-11-48", "nav-item")}
                  href={"#inventory"}
                  data-v4tab={"inventory"}
                  title={"Opens web tab 24 · Inventory"}
                  data-native-key="report-11-48"
                  onClick={(event) => ui.activate("report-11-48", event)}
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
                    data-native-key="report-11-49"
                  >
                    <path d={"M21 8l-9-5-9 5v8l9 5 9-5z"} data-native-key="report-11-50"></path>
                    <path d={"M3 8l9 5 9-5M12 13v8"} data-native-key="report-11-51"></path>
                  </svg>
                  {ui.text("report-11-52", "Inventory ")}
                  <span
                    className={ui.className("report-11-53", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="report-11-53"
                  >
                    {ui.text("report-11-54", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("report-11-55", "nav-item")}
                  href={"#people"}
                  data-v4tab={"people"}
                  title={"Opens web tab 23 · People"}
                  data-native-key="report-11-55"
                  onClick={(event) => ui.activate("report-11-55", event)}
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
                    data-native-key="report-11-56"
                  >
                    <circle cx={"9"} cy={"7"} r={"4"} data-native-key="report-11-57"></circle>
                    <path
                      d={"M2 21v-2a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v2"}
                      data-native-key="report-11-58"
                    ></path>
                  </svg>
                  {ui.text("report-11-59", "People ")}
                  <span
                    className={ui.className("report-11-60", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="report-11-60"
                  >
                    {ui.text("report-11-61", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("report-11-62", "nav-item")}
                  href={"#leave-appeals"}
                  data-v4tab={"leave-appeals"}
                  title={"Opens web tab 18 · Leave appeals"}
                  data-native-key="report-11-62"
                  onClick={(event) => ui.activate("report-11-62", event)}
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
                    data-native-key="report-11-63"
                  >
                    <rect
                      x={"3"}
                      y={"5"}
                      width={"18"}
                      height={"16"}
                      rx={"2"}
                      data-native-key="report-11-64"
                    ></rect>
                    <path d={"M3 10h18M8 3v4M16 3v4M9 15l2 2 4-4"} data-native-key="report-11-65"></path>
                  </svg>
                  {ui.text("report-11-66", "Leave ")}
                  <span
                    className={ui.className("report-11-67", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="report-11-67"
                  >
                    {ui.text("report-11-68", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("report-11-69", "nav-item")}
                  href={"#field-activity"}
                  data-v4tab={"field-activity"}
                  title={"Opens tab 13 · Field Activity"}
                  data-native-key="report-11-69"
                  onClick={(event) => ui.activate("report-11-69", event)}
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
                    data-native-key="report-11-70"
                  >
                    <circle cx={"12"} cy={"10"} r={"3"} data-native-key="report-11-71"></circle>
                    <path
                      d={"M12 2a8 8 0 0 0-8 8c0 6 8 12 8 12s8-6 8-12a8 8 0 0 0-8-8z"}
                      data-native-key="report-11-72"
                    ></path>
                  </svg>
                  {ui.text("report-11-73", "Field Activity")}
                </a>
                <a
                  className={ui.className("report-11-74", "nav-item")}
                  href={"#announcements"}
                  data-v4tab={"announcements"}
                  title={"Opens web tab 19 · Announcements"}
                  data-native-key="report-11-74"
                  onClick={(event) => ui.activate("report-11-74", event)}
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
                    data-native-key="report-11-75"
                  >
                    <path
                      d={
                        "M3 11v2a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1zM15 8.5a5 5 0 0 1 0 7M18 6a8.5 8.5 0 0 1 0 12"
                      }
                      data-native-key="report-11-76"
                    ></path>
                  </svg>
                  {ui.text("report-11-77", "Announcements ")}
                  <span
                    className={ui.className("report-11-78", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="report-11-78"
                  >
                    {ui.text("report-11-79", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("report-11-80", "nav-item active")}
                  href={"#reports"}
                  data-v4tab={"reports"}
                  title={"Opens web tab 10 · Reports & analytics"}
                  data-native-key="report-11-80"
                  onClick={(event) => ui.activate("report-11-80", event)}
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
                    data-native-key="report-11-81"
                  >
                    <path d={"M3 3v18h18"} data-native-key="report-11-82"></path>
                    <rect x={"7"} y={"13"} width={"3"} height={"5"} data-native-key="report-11-83"></rect>
                    <rect x={"12"} y={"9"} width={"3"} height={"9"} data-native-key="report-11-84"></rect>
                    <rect x={"17"} y={"6"} width={"3"} height={"12"} data-native-key="report-11-85"></rect>
                  </svg>
                  {ui.text("report-11-86", "Reports")}
                </a>
              </div>
              {ui.text("report-11-87", "\n    ")}
              <div className={ui.className("report-11-88", "nav-group")} data-native-key="report-11-88">
                <h6 data-native-key="report-11-89">{ui.text("report-11-90", "Admin")}</h6>
                <a
                  className={ui.className("report-11-91", "nav-item")}
                  href={"#priority"}
                  data-v4tab={"priority"}
                  title={"Opens web tab 9 · Priority parameters"}
                  data-native-key="report-11-91"
                  onClick={(event) => ui.activate("report-11-91", event)}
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
                    data-native-key="report-11-92"
                  >
                    <path
                      d={"M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"}
                      data-native-key="report-11-93"
                    ></path>
                  </svg>
                  {ui.text("report-11-94", "Priority parameters")}
                </a>
                <a
                  className={ui.className("report-11-95", "nav-item")}
                  href={"#masters"}
                  data-v4tab={"masters"}
                  title={"Opens web tab 11 · Masters"}
                  data-native-key="report-11-95"
                  onClick={(event) => ui.activate("report-11-95", event)}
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
                    data-native-key="report-11-96"
                  >
                    <ellipse cx={"12"} cy={"5"} rx={"8"} ry={"3"} data-native-key="report-11-97"></ellipse>
                    <path
                      d={"M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"}
                      data-native-key="report-11-98"
                    ></path>
                  </svg>
                  {ui.text("report-11-99", "Masters")}
                  <span
                    className={ui.className("report-11-100", "cnt v10cnt")}
                    title={"2 new items waiting for approval"}
                    data-native-key="report-11-100"
                  >
                    {ui.text("report-11-101", "2")}
                  </span>
                </a>
                <a
                  className={ui.className("report-11-102", "nav-item")}
                  href={"#reporting-timings"}
                  data-v4tab={"reporting-timings:roles"}
                  title={"Opens web tab 20 · Settings › Roles & permissions"}
                  data-native-key="report-11-102"
                  onClick={(event) => ui.activate("report-11-102", event)}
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
                    data-native-key="report-11-103"
                  >
                    <path
                      d={"M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"}
                      data-native-key="report-11-104"
                    ></path>
                    <path d={"M9 12l2 2 4-4"} data-native-key="report-11-105"></path>
                  </svg>
                  {ui.text("report-11-106", "Users & permissions")}
                </a>
                <a
                  className={ui.className("report-11-107", "nav-item")}
                  href={"#reporting-timings"}
                  data-v4tab={"reporting-timings:offices"}
                  title={"Opens web tab 20 · Settings › Offices"}
                  data-native-key="report-11-107"
                  onClick={(event) => ui.activate("report-11-107", event)}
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
                    data-native-key="report-11-108"
                  >
                    <path
                      d={"M4 21V5l8-3v19M12 8h8v13M2 21h20M8 9h.01M8 13h.01M8 17h.01M16 12h.01M16 16h.01"}
                      data-native-key="report-11-109"
                    ></path>
                  </svg>
                  {ui.text("report-11-110", "Offices")}
                </a>
                <a
                  className={ui.className("report-11-111", "nav-item")}
                  href={"#system-activity"}
                  data-v4tab={"system-activity"}
                  title={"Opens web tab 14 · System Activity"}
                  data-native-key="report-11-111"
                  onClick={(event) => ui.activate("report-11-111", event)}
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
                    data-native-key="report-11-112"
                  >
                    <path d={"M3 12h4l3-8 4 16 3-8h4"} data-native-key="report-11-113"></path>
                  </svg>
                  {ui.text("report-11-114", "System activity ")}
                  <span
                    className={ui.className("report-11-115", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="report-11-115"
                  >
                    {ui.text("report-11-116", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("report-11-117", "nav-item")}
                  href={"#reporting-timings"}
                  data-v4tab={"reporting-timings:timings"}
                  title={"Opens web tab 20 · Settings › Reporting timings"}
                  data-native-key="report-11-117"
                  onClick={(event) => ui.activate("report-11-117", event)}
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
                    data-native-key="report-11-118"
                  >
                    <circle cx={"12"} cy={"13"} r={"8"} data-native-key="report-11-119"></circle>
                    <path d={"M12 9v4l2 2M10 2h4"} data-native-key="report-11-120"></path>
                  </svg>
                  {ui.text("report-11-121", "Reporting timings ")}
                  <span
                    className={ui.className("report-11-122", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="report-11-122"
                  >
                    {ui.text("report-11-123", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("report-11-124", "nav-item")}
                  href={"#reporting-timings"}
                  data-v4tab={"reporting-timings:general"}
                  title={"Opens web tab 20 · Settings › General"}
                  data-native-key="report-11-124"
                  onClick={(event) => ui.activate("report-11-124", event)}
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
                    data-native-key="report-11-125"
                  >
                    <circle cx={"12"} cy={"12"} r={"3"} data-native-key="report-11-126"></circle>
                    <path
                      d={
                        "M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1 7 17M17 7l2.1-2.1"
                      }
                      data-native-key="report-11-127"
                    ></path>
                  </svg>
                  {ui.text("report-11-128", "Settings")}
                </a>
                <a
                  className={ui.className("report-11-129", "nav-item")}
                  href={"#task-filters"}
                  data-v4tab={"task-filters:trash"}
                  title={"Opens web tab 15 · Admin › Trash"}
                  data-native-key="report-11-129"
                  onClick={(event) => ui.activate("report-11-129", event)}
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
                    data-native-key="report-11-130"
                  >
                    <path
                      d={"M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14M10 11v6M14 11v6"}
                      data-native-key="report-11-131"
                    ></path>
                  </svg>
                  {ui.text("report-11-132", "Trash ")}
                  <span
                    className={ui.className("report-11-133", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="report-11-133"
                  >
                    {ui.text("report-11-134", "new")}
                  </span>
                </a>
              </div>
              {ui.text("report-11-135", "\n  ")}
            </nav>
            {ui.text("report-11-136", "\n  ")}
            <div
              className={ui.className("report-11-137", "side-foot v5me")}
              role={"button"}
              tabIndex={"0"}
              aria-haspopup={"menu"}
              title={"Account · profile, help, sign out"}
              data-native-key="report-11-137"
              onClick={(event) => ui.account(event)}
            >
              <div className={ui.className("report-11-138", "avatar")} data-native-key="report-11-138">
                {ui.identity("initials")}
              </div>
              <div data-native-key="report-11-140">
                <div className={ui.className("report-11-141", "ws-name")} data-native-key="report-11-141">
                  {ui.identity("name")}
                </div>
                <div className={ui.className("report-11-143", "ws-meta")} data-native-key="report-11-143">
                  {ui.identity("meta")}
                </div>
              </div>
            </div>
            {ui.text("report-11-145", "\n")}
          </aside>
          <div className={ui.className("report-11-146", "app-main")} data-native-key="report-11-146">
            <div className={ui.className("report-11-147", "topbar")} data-native-key="report-11-147">
              <div data-native-key="report-11-148">
                <div className={ui.className("report-11-149", "crumb")} data-native-key="report-11-149">
                  <a
                    href={"#"}
                    className={ui.className("report-11-150", "rv-crumb")}
                    data-native-key="report-11-150"
                    onClick={(event) => ui.activate("report-11-150", event)}
                  >
                    {ui.text("report-11-151", "Reports")}
                  </a>
                  {ui.text("report-11-152", " › ")}
                  <b data-native-key="report-11-153">{ui.text("report-11-154", "Report 11 · Proposals")}</b>
                </div>
                <h1 data-native-key="report-11-155">{ui.heading("report-11-156", "Reports & analytics")}</h1>
              </div>
              <span
                className={ui.className("report-11-157", "badge cr")}
                style={{ marginLeft: "12px" }}
                data-native-key="report-11-157"
              >
                {ui.text("report-11-158", "Sample data")}
              </span>
              <div
                className={ui.className("report-11-159", "cmdk")}
                role={"button"}
                tabIndex={"0"}
                title={"Search · ⌘K"}
                data-native-key="report-11-159"
                onClick={(event) => ui.activate("report-11-159", event)}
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
                  data-native-key="report-11-160"
                >
                  <circle cx={"11"} cy={"11"} r={"7"} data-native-key="report-11-161"></circle>
                  <path d={"M20 20l-3.5-3.5"} data-native-key="report-11-162"></path>
                </svg>
                {ui.text("report-11-163", " Search leads, tasks, vendors… ")}
                <kbd data-native-key="report-11-164">{ui.text("report-11-165", "⌘K")}</kbd>
              </div>
            </div>
            {ui.text("report-11-166", "\n")}
            <div className={ui.className("report-11-167", "content rpt")} data-native-key="report-11-167">
              {ui.text("report-11-168", "\n  ")}
              <div
                className={ui.className("report-11-169", "card v7lib")}
                data-rvd={""}
                style={{ display: "none" }}
                data-native-key="report-11-169"
                onClick={(event) => ui.activate("report-11-169", event)}
              >
                <div className={ui.className("report-11-170", "v7libh")} data-native-key="report-11-170">
                  <div data-native-key="report-11-171">
                    <h3 data-native-key="report-11-172" onClick={(event) => ui.fold("report-11-172", event)}>
                      {ui.text("report-11-173", "Report library ")}
                      <small data-native-key="report-11-174">
                        <span
                          className={ui.className("report-11-175", "v12rn")}
                          data-native-key="report-11-175"
                        >
                          {ui.text("report-11-176", "16")}
                        </span>
                        {ui.text(
                          "report-11-177",
                          " reports · open one, pick the period, download Excel or PDF",
                        )}
                      </small>
                    </h3>
                    <div
                      className={ui.className("report-11-178", "muted")}
                      style={{ fontSize: "12px" }}
                      data-native-key="report-11-178"
                    >
                      {ui.text(
                        "report-11-179",
                        "Open a report to pick the period and filters, see its figures, charts and every row — then download Excel or PDF of exactly that.",
                      )}
                    </div>
                  </div>
                  <input
                    type={"search"}
                    className={ui.className("report-11-180", "v7libq")}
                    placeholder={"Find a report…"}
                    data-native-key="report-11-180"
                    value={ui.value("report-11-180", "")}
                    onChange={(event) => ui.change("report-11-180", event.target.value, event)}
                  />
                </div>
                <div className={ui.className("report-11-181", "v7libg")} data-native-key="report-11-181">
                  <div
                    className={ui.className("report-11-182", "v7libi")}
                    data-q={
                      "lead pipeline every industrial, retail business and saas/teaas lead by stage, owner, fuel and state — with lpg volume and customer saving at each month’s price basis."
                    }
                    data-native-key="report-11-182"
                    onClick={(event) => ui.activate("report-11-182", event)}
                  >
                    <div className={ui.className("report-11-183", "n")} data-native-key="report-11-183">
                      {ui.text("report-11-184", "01")}
                    </div>
                    <div className={ui.className("report-11-185", "b")} data-native-key="report-11-185">
                      <b data-native-key="report-11-186">{ui.text("report-11-187", "Lead pipeline")}</b>
                      <small data-native-key="report-11-188">
                        {ui.text(
                          "report-11-189",
                          "Every Industrial, Retail Business and SAAS/TEaaS lead by stage, owner, fuel and state — with LPG volume and customer saving at each month’s price basis.",
                        )}
                      </small>
                      <span
                        className={ui.className("report-11-190", "rv-open")}
                        data-native-key="report-11-190"
                      >
                        {ui.text("report-11-191", "Open report ›")}
                      </span>
                    </div>
                  </div>
                  <div
                    className={ui.className("report-11-192", "v7libi")}
                    data-q={
                      "lead follow-ups every follow-up the cadence asked for: done on time, done late, overdue now or coming up — by owner, month and channel."
                    }
                    data-native-key="report-11-192"
                    onClick={(event) => ui.activate("report-11-192", event)}
                  >
                    <div className={ui.className("report-11-193", "n")} data-native-key="report-11-193">
                      {ui.text("report-11-194", "02")}
                    </div>
                    <div className={ui.className("report-11-195", "b")} data-native-key="report-11-195">
                      <b data-native-key="report-11-196">{ui.text("report-11-197", "Lead follow-ups")}</b>
                      <small data-native-key="report-11-198">
                        {ui.text(
                          "report-11-199",
                          "Every follow-up the cadence asked for: done on time, done late, overdue now or coming up — by owner, month and channel.",
                        )}
                      </small>
                      <span
                        className={ui.className("report-11-200", "rv-open")}
                        data-native-key="report-11-200"
                      >
                        {ui.text("report-11-201", "Open report ›")}
                      </span>
                    </div>
                  </div>
                  <div
                    className={ui.className("report-11-202", "v7libi")}
                    data-q={
                      "tasks open and finished tasks by status, priority and assignee — overdue work first. tasks shared by two or more people are listed once."
                    }
                    data-native-key="report-11-202"
                    onClick={(event) => ui.activate("report-11-202", event)}
                  >
                    <div className={ui.className("report-11-203", "n")} data-native-key="report-11-203">
                      {ui.text("report-11-204", "03")}
                    </div>
                    <div className={ui.className("report-11-205", "b")} data-native-key="report-11-205">
                      <b data-native-key="report-11-206">{ui.text("report-11-207", "Tasks")}</b>
                      <small data-native-key="report-11-208">
                        {ui.text(
                          "report-11-209",
                          "Open and finished tasks by status, priority and assignee — overdue work first. Tasks shared by two or more people are listed once.",
                        )}
                      </small>
                      <span
                        className={ui.className("report-11-210", "rv-open")}
                        data-native-key="report-11-210"
                      >
                        {ui.text("report-11-211", "Open report ›")}
                      </span>
                    </div>
                  </div>
                  <div
                    className={ui.className("report-11-212", "v7libi")}
                    data-q={
                      "team performance one row per field member per month: leads, wins, visits, distance, tasks, follow-up discipline, attendance and grid score."
                    }
                    data-native-key="report-11-212"
                    onClick={(event) => ui.activate("report-11-212", event)}
                  >
                    <div className={ui.className("report-11-213", "n")} data-native-key="report-11-213">
                      {ui.text("report-11-214", "04")}
                    </div>
                    <div className={ui.className("report-11-215", "b")} data-native-key="report-11-215">
                      <b data-native-key="report-11-216">{ui.text("report-11-217", "Team performance")}</b>
                      <small data-native-key="report-11-218">
                        {ui.text(
                          "report-11-219",
                          "One row per field member per month: leads, wins, visits, distance, tasks, follow-up discipline, attendance and Grid score.",
                        )}
                      </small>
                      <span
                        className={ui.className("report-11-220", "rv-open")}
                        data-native-key="report-11-220"
                      >
                        {ui.text("report-11-221", "Open report ›")}
                      </span>
                    </div>
                  </div>
                  <div
                    className={ui.className("report-11-222", "v7libi")}
                    data-q={
                      "field day report each field member’s day: office check-in, travel, customer visits and unplanned stops, with time on site and distance."
                    }
                    data-native-key="report-11-222"
                    onClick={(event) => ui.activate("report-11-222", event)}
                  >
                    <div className={ui.className("report-11-223", "n")} data-native-key="report-11-223">
                      {ui.text("report-11-224", "05")}
                    </div>
                    <div className={ui.className("report-11-225", "b")} data-native-key="report-11-225">
                      <b data-native-key="report-11-226">{ui.text("report-11-227", "Field day report")}</b>
                      <small data-native-key="report-11-228">
                        {ui.text(
                          "report-11-229",
                          "Each field member’s day: office check-in, travel, customer visits and unplanned stops, with time on site and distance.",
                        )}
                      </small>
                      <span
                        className={ui.className("report-11-230", "rv-open")}
                        data-native-key="report-11-230"
                      >
                        {ui.text("report-11-231", "Open report ›")}
                      </span>
                    </div>
                  </div>
                  <div
                    className={ui.className("report-11-232", "v7libi")}
                    data-q={
                      "site check-ins every check-in and check-out at a customer site: who, where, how long, how far from the site pin, and what came of it."
                    }
                    data-native-key="report-11-232"
                    onClick={(event) => ui.activate("report-11-232", event)}
                  >
                    <div className={ui.className("report-11-233", "n")} data-native-key="report-11-233">
                      {ui.text("report-11-234", "06")}
                    </div>
                    <div className={ui.className("report-11-235", "b")} data-native-key="report-11-235">
                      <b data-native-key="report-11-236">{ui.text("report-11-237", "Site check-ins")}</b>
                      <small data-native-key="report-11-238">
                        {ui.text(
                          "report-11-239",
                          "Every check-in and check-out at a customer site: who, where, how long, how far from the site pin, and what came of it.",
                        )}
                      </small>
                      <span
                        className={ui.className("report-11-240", "rv-open")}
                        data-native-key="report-11-240"
                      >
                        {ui.text("report-11-241", "Open report ›")}
                      </span>
                    </div>
                  </div>
                  <div
                    className={ui.className("report-11-242", "v7libi")}
                    data-q={
                      "attendance daily status for every member — present, late, absent (marked by a manager when nobody checked in), leave, comp-off, week-off and holiday."
                    }
                    data-native-key="report-11-242"
                    onClick={(event) => ui.activate("report-11-242", event)}
                  >
                    <div className={ui.className("report-11-243", "n")} data-native-key="report-11-243">
                      {ui.text("report-11-244", "07")}
                    </div>
                    <div className={ui.className("report-11-245", "b")} data-native-key="report-11-245">
                      <b data-native-key="report-11-246">{ui.text("report-11-247", "Attendance")}</b>
                      <small data-native-key="report-11-248">
                        {ui.text(
                          "report-11-249",
                          "Daily status for every member — present, late, absent (marked by a manager when nobody checked in), leave, comp-off, week-off and holiday.",
                        )}
                      </small>
                      <span
                        className={ui.className("report-11-250", "rv-open")}
                        data-native-key="report-11-250"
                      >
                        {ui.text("report-11-251", "Open report ›")}
                      </span>
                    </div>
                  </div>
                  <div
                    className={ui.className("report-11-252", "v7libi")}
                    data-q={
                      "leave & comp-off leave requests by type, person and month, the comp-off ledger (earned on a week-off or holiday, approved by the manager, never expires) and balances."
                    }
                    data-native-key="report-11-252"
                    onClick={(event) => ui.activate("report-11-252", event)}
                  >
                    <div className={ui.className("report-11-253", "n")} data-native-key="report-11-253">
                      {ui.text("report-11-254", "08")}
                    </div>
                    <div className={ui.className("report-11-255", "b")} data-native-key="report-11-255">
                      <b data-native-key="report-11-256">{ui.text("report-11-257", "Leave & comp-off")}</b>
                      <small data-native-key="report-11-258">
                        {ui.text(
                          "report-11-259",
                          "Leave requests by type, person and month, the comp-off ledger (earned on a week-off or holiday, approved by the manager, never expires) and balances.",
                        )}
                      </small>
                      <span
                        className={ui.className("report-11-260", "rv-open")}
                        data-native-key="report-11-260"
                      >
                        {ui.text("report-11-261", "Open report ›")}
                      </span>
                    </div>
                  </div>
                  <div
                    className={ui.className("report-11-262", "v7libi")}
                    data-q={
                      "vendor price comparison every item quoted by two or more vendors: l1, l2, l3, the spread above l1 and what picking l1 saves per unit."
                    }
                    data-native-key="report-11-262"
                    onClick={(event) => ui.activate("report-11-262", event)}
                  >
                    <div className={ui.className("report-11-263", "n")} data-native-key="report-11-263">
                      {ui.text("report-11-264", "09")}
                    </div>
                    <div className={ui.className("report-11-265", "b")} data-native-key="report-11-265">
                      <b data-native-key="report-11-266">
                        {ui.text("report-11-267", "Vendor price comparison")}
                      </b>
                      <small data-native-key="report-11-268">
                        {ui.text(
                          "report-11-269",
                          "Every item quoted by two or more vendors: L1, L2, L3, the spread above L1 and what picking L1 saves per unit.",
                        )}
                      </small>
                      <span
                        className={ui.className("report-11-270", "rv-open")}
                        data-native-key="report-11-270"
                      >
                        {ui.text("report-11-271", "Open report ›")}
                      </span>
                    </div>
                  </div>
                  <div
                    className={ui.className("report-11-272", "v7libi")}
                    data-q={
                      "purchase orders every po raised from a vendor quote: value by month, category and vendor, delivery status and on-time delivery."
                    }
                    data-native-key="report-11-272"
                    onClick={(event) => ui.activate("report-11-272", event)}
                  >
                    <div className={ui.className("report-11-273", "n")} data-native-key="report-11-273">
                      {ui.text("report-11-274", "10")}
                    </div>
                    <div className={ui.className("report-11-275", "b")} data-native-key="report-11-275">
                      <b data-native-key="report-11-276">{ui.text("report-11-277", "Purchase orders")}</b>
                      <small data-native-key="report-11-278">
                        {ui.text(
                          "report-11-279",
                          "Every PO raised from a vendor quote: value by month, category and vendor, delivery status and on-time delivery.",
                        )}
                      </small>
                      <span
                        className={ui.className("report-11-280", "rv-open")}
                        data-native-key="report-11-280"
                      >
                        {ui.text("report-11-281", "Open report ›")}
                      </span>
                    </div>
                  </div>
                  <div
                    className={ui.className("report-11-282", "v7libi")}
                    data-q={
                      "proposals every proposal from the proposal builder with the price basis it used, so a september proposal shows september’s lpg and fuel prices."
                    }
                    data-native-key="report-11-282"
                    onClick={(event) => ui.activate("report-11-282", event)}
                  >
                    <div className={ui.className("report-11-283", "n")} data-native-key="report-11-283">
                      {ui.text("report-11-284", "11")}
                    </div>
                    <div className={ui.className("report-11-285", "b")} data-native-key="report-11-285">
                      <b data-native-key="report-11-286">{ui.text("report-11-287", "Proposals")}</b>
                      <small data-native-key="report-11-288">
                        {ui.text(
                          "report-11-289",
                          "Every proposal from the Proposal Builder with the price basis it used, so a September proposal shows September’s LPG and fuel prices.",
                        )}
                      </small>
                      <span
                        className={ui.className("report-11-290", "rv-open")}
                        data-native-key="report-11-290"
                      >
                        {ui.text("report-11-291", "Open report ›")}
                      </span>
                    </div>
                  </div>
                  <div
                    className={ui.className("report-11-292", "v7libi")}
                    data-q={
                      "system activity who did what in grid: creates, updates, deletes, restores, approvals, check-ins, settings and price-basis changes, from web and phone."
                    }
                    data-native-key="report-11-292"
                    onClick={(event) => ui.activate("report-11-292", event)}
                  >
                    <div className={ui.className("report-11-293", "n")} data-native-key="report-11-293">
                      {ui.text("report-11-294", "12")}
                    </div>
                    <div className={ui.className("report-11-295", "b")} data-native-key="report-11-295">
                      <b data-native-key="report-11-296">{ui.text("report-11-297", "System activity")}</b>
                      <small data-native-key="report-11-298">
                        {ui.text(
                          "report-11-299",
                          "Who did what in Grid: creates, updates, deletes, restores, approvals, check-ins, settings and price-basis changes, from web and phone.",
                        )}
                      </small>
                      <span
                        className={ui.className("report-11-300", "rv-open")}
                        data-native-key="report-11-300"
                      >
                        {ui.text("report-11-301", "Open report ›")}
                      </span>
                    </div>
                  </div>
                  <div
                    className={ui.className("report-11-302", "v7libi")}
                    data-q={
                      "price basis history every price-basis record with the dates it applies from and until — kept on the 1st of each month and whenever an admin changes a price — and which record each month’s reports used."
                    }
                    data-native-key="report-11-302"
                    onClick={(event) => ui.activate("report-11-302", event)}
                  >
                    <div className={ui.className("report-11-303", "n")} data-native-key="report-11-303">
                      {ui.text("report-11-304", "13")}
                    </div>
                    <div className={ui.className("report-11-305", "b")} data-native-key="report-11-305">
                      <b data-native-key="report-11-306">{ui.text("report-11-307", "Price basis history")}</b>
                      <small data-native-key="report-11-308">
                        {ui.text(
                          "report-11-309",
                          "Every price-basis record with the dates it applies from and until — kept on the 1st of each month and whenever an admin changes a price — and which record each month’s reports used.",
                        )}
                      </small>
                      <span
                        className={ui.className("report-11-310", "rv-open")}
                        data-native-key="report-11-310"
                      >
                        {ui.text("report-11-311", "Open report ›")}
                      </span>
                    </div>
                  </div>
                  <div
                    className={ui.className("report-11-312", "v7libi")}
                    data-q={
                      "retail business refills cylinder refills to the supplying retail business customers — kg and revenue per month, customer and cylinder size, priced from the month’s price basis."
                    }
                    data-native-key="report-11-312"
                    onClick={(event) => ui.activate("report-11-312", event)}
                  >
                    <div className={ui.className("report-11-313", "n")} data-native-key="report-11-313">
                      {ui.text("report-11-314", "14")}
                    </div>
                    <div className={ui.className("report-11-315", "b")} data-native-key="report-11-315">
                      <b data-native-key="report-11-316">
                        {ui.text("report-11-317", "Retail Business refills")}
                      </b>
                      <small data-native-key="report-11-318">
                        {ui.text(
                          "report-11-319",
                          "Cylinder refills to the supplying Retail Business customers — kg and revenue per month, customer and cylinder size, priced from the month’s price basis.",
                        )}
                      </small>
                      <span
                        className={ui.className("report-11-320", "rv-open")}
                        data-native-key="report-11-320"
                      >
                        {ui.text("report-11-321", "Open report ›")}
                      </span>
                    </div>
                  </div>
                  <div
                    className={ui.className("report-11-322", "v7libi")}
                    data-q={
                      "retail business leads every retail lead, one row per cylinder line: existing brand and vendor, what they pay today, our offer, deal value and priority."
                    }
                    data-native-key="report-11-322"
                    onClick={(event) => ui.activate("report-11-322", event)}
                  >
                    <div className={ui.className("report-11-323", "n")} data-native-key="report-11-323">
                      {ui.text("report-11-324", "15")}
                    </div>
                    <div className={ui.className("report-11-325", "b")} data-native-key="report-11-325">
                      <b data-native-key="report-11-326">
                        {ui.text("report-11-327", "Retail Business leads")}
                      </b>
                      <small data-native-key="report-11-328">
                        {ui.text(
                          "report-11-329",
                          "Every retail lead, one row per cylinder line: existing brand and vendor, what they pay today, our offer, deal value and priority.",
                        )}
                      </small>
                      <span
                        className={ui.className("report-11-330", "rv-open")}
                        data-native-key="report-11-330"
                      >
                        {ui.text("report-11-331", "Open report ›")}
                      </span>
                    </div>
                  </div>
                  <div
                    className={ui.className("report-11-332", "v7libi")}
                    data-q={
                      "saas / teaas pipeline every saas/teaas lead: equipment by industry, heat load, today’s fuel bill, the teaas bill at the quoted tariff, the customer saving and contract value."
                    }
                    data-native-key="report-11-332"
                    onClick={(event) => ui.activate("report-11-332", event)}
                  >
                    <div className={ui.className("report-11-333", "n")} data-native-key="report-11-333">
                      {ui.text("report-11-334", "16")}
                    </div>
                    <div className={ui.className("report-11-335", "b")} data-native-key="report-11-335">
                      <b data-native-key="report-11-336">
                        {ui.text("report-11-337", "SAAS / TEaaS pipeline")}
                      </b>
                      <small data-native-key="report-11-338">
                        {ui.text(
                          "report-11-339",
                          "Every SAAS/TEaaS lead: equipment by industry, heat load, today’s fuel bill, the TEaaS bill at the quoted tariff, the customer saving and contract value.",
                        )}
                      </small>
                      <span
                        className={ui.className("report-11-340", "rv-open")}
                        data-native-key="report-11-340"
                      >
                        {ui.text("report-11-341", "Open report ›")}
                      </span>
                    </div>
                  </div>
                  <div
                    className={ui.className("report-11-342", "v7libi")}
                    data-adm={"1"}
                    hidden={true}
                    data-q={
                      "retail margin (admin only) admin only — do not share with managers or members. margin per cylinder line after the discount we offer, and the margin that sets each retail score."
                    }
                    data-native-key="report-11-342"
                    onClick={(event) => ui.activate("report-11-342", event)}
                  >
                    <div className={ui.className("report-11-343", "n")} data-native-key="report-11-343">
                      {ui.text("report-11-344", "17")}
                    </div>
                    <div className={ui.className("report-11-345", "b")} data-native-key="report-11-345">
                      <b data-native-key="report-11-346">
                        {ui.text("report-11-347", "Retail margin (Admin only)")}
                      </b>
                      <small data-native-key="report-11-348">
                        {ui.text(
                          "report-11-349",
                          "ADMIN ONLY — do not share with Managers or Members. Margin per cylinder line after the discount we offer, and the margin that sets each retail score.",
                        )}
                      </small>
                      <span
                        className={ui.className("report-11-350", "rv-open")}
                        data-native-key="report-11-350"
                      >
                        {ui.text("report-11-351", "Open report ›")}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
              <div
                className={ui.className("report-11-352", "rc-filters")}
                data-rvd={""}
                style={{ display: "none" }}
                data-native-key="report-11-352"
                onClick={(event) => ui.activate("report-11-352", event)}
              >
                {ui.text("report-11-353", "\n    ")}
                <label data-native-key="report-11-354">
                  {ui.text("report-11-355", "Date range")}
                  <select
                    className={ui.className("report-11-356", "select")}
                    id={"rptRange"}
                    data-native-key="report-11-356"
                    value={ui.value("report-11-356", "6")}
                    onChange={(event) => ui.change("report-11-356", event.target.value, event)}
                  >
                    <option data-native-key="report-11-357">{ui.text("report-11-358", "Today")}</option>
                    <option data-native-key="report-11-359">{ui.text("report-11-360", "Yesterday")}</option>
                    <option data-native-key="report-11-361">{ui.text("report-11-362", "Last week")}</option>
                    <option data-native-key="report-11-363">
                      {ui.text("report-11-364", "Last 3 months")}
                    </option>
                    <option data-native-key="report-11-365">
                      {ui.text("report-11-366", "Last 6 months")}
                    </option>
                    <option data-native-key="report-11-367">
                      {ui.text("report-11-368", "Last 12 months")}
                    </option>
                    <option data-native-key="report-11-369">
                      {ui.text("report-11-370", "Custom dates…")}
                    </option>
                  </select>
                </label>
                <span
                  className={ui.className("report-11-371", "rc-custom")}
                  id={"rptCustom"}
                  hidden={true}
                  data-native-key="report-11-371"
                >
                  <label data-native-key="report-11-372">
                    {ui.text("report-11-373", "From")}
                    <input
                      type={"date"}
                      className={ui.className("report-11-374", "select")}
                      id={"rptFrom"}
                      min={"2026-06-01"}
                      max={"2026-12-03"}
                      data-native-key="report-11-374"
                      value={ui.value("report-11-374", "2026-11-01")}
                      onChange={(event) => ui.change("report-11-374", event.target.value, event)}
                    />
                  </label>
                  <label data-native-key="report-11-375">
                    {ui.text("report-11-376", "To")}
                    <input
                      type={"date"}
                      className={ui.className("report-11-377", "select")}
                      id={"rptTo"}
                      min={"2026-06-01"}
                      max={"2026-12-03"}
                      data-native-key="report-11-377"
                      value={ui.value("report-11-377", "2026-12-03")}
                      onChange={(event) => ui.change("report-11-377", event.target.value, event)}
                    />
                  </label>
                  <button
                    type={"button"}
                    className={ui.className("report-11-378", "btn")}
                    id={"rptApply"}
                    data-native-key="report-11-378"
                    onClick={(event) => ui.activate("report-11-378", event)}
                  >
                    {ui.text("report-11-379", "Apply")}
                  </button>
                </span>
                {ui.text("report-11-380", "\n    ")}
                <label data-native-key="report-11-381">
                  {ui.text("report-11-382", "State")}
                  <select
                    className={ui.className("report-11-383", "select")}
                    id={"rptState"}
                    data-native-key="report-11-383"
                    value={ui.value("report-11-383", "all")}
                    onChange={(event) => ui.change("report-11-383", event.target.value, event)}
                  >
                    <option data-native-key="report-11-384">{ui.text("report-11-385", "All states")}</option>
                    <option data-native-key="report-11-386">{ui.text("report-11-387", "Telangana")}</option>
                    <option data-native-key="report-11-388">
                      {ui.text("report-11-389", "Andhra Pradesh")}
                    </option>
                    <option data-native-key="report-11-390">{ui.text("report-11-391", "Karnataka")}</option>
                    <option data-native-key="report-11-392">{ui.text("report-11-393", "Odisha")}</option>
                    <option data-native-key="report-11-394">{ui.text("report-11-395", "Maharashtra")}</option>
                  </select>
                </label>
                {ui.text("report-11-396", "\n    ")}
                <label data-native-key="report-11-397">
                  {ui.text("report-11-398", "Sales engineer")}
                  <select
                    className={ui.className("report-11-399", "select")}
                    id={"rptOwner"}
                    style={{ minWidth: "210px" }}
                    data-native-key="report-11-399"
                    value={ui.value("report-11-399", "all")}
                    onChange={(event) => ui.change("report-11-399", event.target.value, event)}
                  >
                    <option data-native-key="report-11-400">
                      {ui.text("report-11-401", "All engineers")}
                    </option>
                    <option data-native-key="report-11-402">
                      {ui.text("report-11-403", "Akshay · Telangana")}
                    </option>
                    <option data-native-key="report-11-404">
                      {ui.text("report-11-405", "Amit Patil · Maharashtra")}
                    </option>
                    <option data-native-key="report-11-406">
                      {ui.text("report-11-407", "Anil · Telangana")}
                    </option>
                    <option data-native-key="report-11-408">
                      {ui.text("report-11-409", "Bijay Nayak · Odisha")}
                    </option>
                    <option data-native-key="report-11-410">
                      {ui.text("report-11-411", "Dhiraj · Telangana")}
                    </option>
                    <option data-native-key="report-11-412">
                      {ui.text("report-11-413", "Naveen Kumar S · Telangana")}
                    </option>
                    <option data-native-key="report-11-414">
                      {ui.text("report-11-415", "Priya · Telangana")}
                    </option>
                    <option data-native-key="report-11-416">
                      {ui.text("report-11-417", "Ravi Kumar · Telangana")}
                    </option>
                    <option data-native-key="report-11-418">
                      {ui.text("report-11-419", "Ravi Teja · Karnataka")}
                    </option>
                    <option data-native-key="report-11-420">
                      {ui.text("report-11-421", "Sneha Verma · Telangana")}
                    </option>
                  </select>
                </label>
                {ui.text("report-11-422", "\n    ")}
                <span
                  className={ui.className("report-11-423", "rc-scope")}
                  id={"rptScope"}
                  data-native-key="report-11-423"
                >
                  {ui.text("report-11-424", "All engineers · Jun 26 – Nov 26 (last 6 full months)")}
                </span>
                <span style={{ flex: "1" }} data-native-key="report-11-425"></span>
                {ui.text("report-11-426", "\n    ")}
                <button
                  type={"button"}
                  className={ui.className("report-11-427", "btn")}
                  data-export={"xlsx"}
                  data-native-key="report-11-427"
                  onClick={(event) => ui.activate("report-11-427", event)}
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
                    data-native-key="report-11-428"
                  >
                    <path d={"M12 3v12M6 11l6 6 6-6M4 21h16"} data-native-key="report-11-429"></path>
                  </svg>
                  {ui.text("report-11-430", " Download Excel")}
                </button>
                <button
                  type={"button"}
                  className={ui.className("report-11-431", "btn")}
                  data-export={"pdf"}
                  data-native-key="report-11-431"
                  onClick={(event) => ui.activate("report-11-431", event)}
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
                    data-native-key="report-11-432"
                  >
                    <path d={"M6 2h8l6 6v14H6z"} data-native-key="report-11-433"></path>
                    <path d={"M14 2v6h6M9 13h6M9 17h6"} data-native-key="report-11-434"></path>
                  </svg>
                  {ui.text("report-11-435", " Download PDF")}
                </button>
                <span className={ui.className("report-11-436", "mk")} data-native-key="report-11-436">
                  {ui.text("report-11-437", "1")}
                </span>
                {ui.text("report-11-438", "\n  ")}
              </div>
              {ui.text("report-11-439", "\n  ")}
              <div
                className={ui.className("report-11-440", "rc-toast")}
                id={"rptToast"}
                hidden={true}
                data-rvd={""}
                style={{ display: "none" }}
                data-native-key="report-11-440"
                onClick={(event) => ui.activate("report-11-440", event)}
              ></div>
              {ui.text("report-11-441", "\n  ")}
              <div
                className={ui.className("report-11-442", "rc-kpis")}
                id={"rkRow"}
                data-rvd={""}
                style={{ display: "none" }}
                data-native-key="report-11-442"
                onClick={(event) => ui.activate("report-11-442", event)}
              >
                <div className={ui.className("report-11-443", "rk")} data-native-key="report-11-443">
                  <div className={ui.className("report-11-444", "l")} data-native-key="report-11-444">
                    {ui.text("report-11-445", "Leads created")}
                  </div>
                  <div className={ui.className("report-11-446", "v")} data-native-key="report-11-446">
                    {ui.text("report-11-447", "53")}
                  </div>
                  <div className={ui.className("report-11-448", "s")} data-native-key="report-11-448">
                    <span className={ui.className("report-11-449", "dl")} data-native-key="report-11-449">
                      {ui.text("report-11-450", "no earlier period")}
                    </span>
                  </div>
                  <svg
                    viewBox={"0 0 84 28"}
                    width={"84"}
                    height={"28"}
                    className={ui.className("report-11-451", "kpi-sp")}
                    data-native-key="report-11-451"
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
                      data-native-key="report-11-452"
                    ></polyline>
                    <circle
                      cx={"82"}
                      cy={"10.454545454545453"}
                      r={"3.5"}
                      fill={"#1B5E3F"}
                      stroke={"#fff"}
                      strokeWidth={"2"}
                      data-native-key="report-11-453"
                    ></circle>
                  </svg>
                </div>
                <div className={ui.className("report-11-454", "rk")} data-native-key="report-11-454">
                  <div className={ui.className("report-11-455", "l")} data-native-key="report-11-455">
                    {ui.text("report-11-456", "Proposals sent")}
                  </div>
                  <div className={ui.className("report-11-457", "v")} data-native-key="report-11-457">
                    {ui.text("report-11-458", "26")}
                  </div>
                  <div className={ui.className("report-11-459", "s")} data-native-key="report-11-459">
                    <span className={ui.className("report-11-460", "dl")} data-native-key="report-11-460">
                      {ui.text("report-11-461", "no earlier period")}
                    </span>
                  </div>
                  <svg
                    viewBox={"0 0 84 28"}
                    width={"84"}
                    height={"28"}
                    className={ui.className("report-11-462", "kpi-sp")}
                    data-native-key="report-11-462"
                  >
                    <polyline
                      points={"2,25 18,22.5 34,15 50,10 66,7.5 82,5"}
                      fill={"none"}
                      stroke={"#9A958A"}
                      strokeWidth={"2"}
                      strokeLinecap={"round"}
                      strokeLinejoin={"round"}
                      data-native-key="report-11-463"
                    ></polyline>
                    <circle
                      cx={"82"}
                      cy={"5"}
                      r={"3.5"}
                      fill={"#1B5E3F"}
                      stroke={"#fff"}
                      strokeWidth={"2"}
                      data-native-key="report-11-464"
                    ></circle>
                  </svg>
                </div>
                <div className={ui.className("report-11-465", "rk")} data-native-key="report-11-465">
                  <div className={ui.className("report-11-466", "l")} data-native-key="report-11-466">
                    {ui.text("report-11-467", "Won")}
                  </div>
                  <div className={ui.className("report-11-468", "v")} data-native-key="report-11-468">
                    {ui.text("report-11-469", "11")}
                  </div>
                  <div className={ui.className("report-11-470", "s")} data-native-key="report-11-470">
                    <span className={ui.className("report-11-471", "dl")} data-native-key="report-11-471">
                      {ui.text("report-11-472", "no earlier period")}
                    </span>
                  </div>
                  <svg
                    viewBox={"0 0 84 28"}
                    width={"84"}
                    height={"28"}
                    className={ui.className("report-11-473", "kpi-sp")}
                    data-native-key="report-11-473"
                  >
                    <polyline
                      points={"2,25 18,20 34,15 50,5 66,5 82,25"}
                      fill={"none"}
                      stroke={"#9A958A"}
                      strokeWidth={"2"}
                      strokeLinecap={"round"}
                      strokeLinejoin={"round"}
                      data-native-key="report-11-474"
                    ></polyline>
                    <circle
                      cx={"82"}
                      cy={"25"}
                      r={"3.5"}
                      fill={"#1B5E3F"}
                      stroke={"#fff"}
                      strokeWidth={"2"}
                      data-native-key="report-11-475"
                    ></circle>
                  </svg>
                </div>
                <div className={ui.className("report-11-476", "rk")} data-native-key="report-11-476">
                  <div className={ui.className("report-11-477", "l")} data-native-key="report-11-477">
                    {ui.text("report-11-478", "Win rate")}
                  </div>
                  <div className={ui.className("report-11-479", "v")} data-native-key="report-11-479">
                    {ui.text("report-11-480", "42 %")}
                  </div>
                  <div className={ui.className("report-11-481", "s")} data-native-key="report-11-481">
                    <span className={ui.className("report-11-482", "dl")} data-native-key="report-11-482">
                      {ui.text("report-11-483", "of proposals sent in the range")}
                    </span>
                  </div>
                  <svg
                    viewBox={"0 0 84 28"}
                    width={"84"}
                    height={"28"}
                    className={ui.className("report-11-484", "kpi-sp")}
                    data-native-key="report-11-484"
                  >
                    <polyline
                      points={"2,25 18,5 34,5 50,8.333333333333329 66,22.142857142857142 82,25"}
                      fill={"none"}
                      stroke={"#9A958A"}
                      strokeWidth={"2"}
                      strokeLinecap={"round"}
                      strokeLinejoin={"round"}
                      data-native-key="report-11-485"
                    ></polyline>
                    <circle
                      cx={"82"}
                      cy={"25"}
                      r={"3.5"}
                      fill={"#1B5E3F"}
                      stroke={"#fff"}
                      strokeWidth={"2"}
                      data-native-key="report-11-486"
                    ></circle>
                  </svg>
                </div>
                <div className={ui.className("report-11-487", "rk")} data-native-key="report-11-487">
                  <div className={ui.className("report-11-488", "l")} data-native-key="report-11-488">
                    {ui.text("report-11-489", "Saving pipeline / yr")}
                  </div>
                  <div className={ui.className("report-11-490", "v")} data-native-key="report-11-490">
                    {ui.text("report-11-491", "₹63.0 Cr")}
                  </div>
                  <div className={ui.className("report-11-492", "s")} data-native-key="report-11-492">
                    <span className={ui.className("report-11-493", "dl")} data-native-key="report-11-493">
                      {ui.text("report-11-494", "no earlier period")}
                    </span>
                  </div>
                  <svg
                    viewBox={"0 0 84 28"}
                    width={"84"}
                    height={"28"}
                    className={ui.className("report-11-495", "kpi-sp")}
                    data-native-key="report-11-495"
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
                      data-native-key="report-11-496"
                    ></polyline>
                    <circle
                      cx={"82"}
                      cy={"5"}
                      r={"3.5"}
                      fill={"#1B5E3F"}
                      stroke={"#fff"}
                      strokeWidth={"2"}
                      data-native-key="report-11-497"
                    ></circle>
                  </svg>
                </div>
                <div className={ui.className("report-11-498", "rk")} data-native-key="report-11-498">
                  <div className={ui.className("report-11-499", "l")} data-native-key="report-11-499">
                    {ui.text("report-11-500", "Visits")}
                  </div>
                  <div className={ui.className("report-11-501", "v")} data-native-key="report-11-501">
                    {ui.text("report-11-502", "2,846")}
                  </div>
                  <div className={ui.className("report-11-503", "s")} data-native-key="report-11-503">
                    <span className={ui.className("report-11-504", "dl")} data-native-key="report-11-504">
                      {ui.text("report-11-505", "no earlier period")}
                    </span>
                  </div>
                  <svg
                    viewBox={"0 0 84 28"}
                    width={"84"}
                    height={"28"}
                    className={ui.className("report-11-506", "kpi-sp")}
                    data-native-key="report-11-506"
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
                      data-native-key="report-11-507"
                    ></polyline>
                    <circle
                      cx={"82"}
                      cy={"6.535353535353536"}
                      r={"3.5"}
                      fill={"#1B5E3F"}
                      stroke={"#fff"}
                      strokeWidth={"2"}
                      data-native-key="report-11-508"
                    ></circle>
                  </svg>
                </div>
                <div className={ui.className("report-11-509", "rk")} data-native-key="report-11-509">
                  <div className={ui.className("report-11-510", "l")} data-native-key="report-11-510">
                    {ui.text("report-11-511", "Days to proposal")}
                  </div>
                  <div className={ui.className("report-11-512", "v")} data-native-key="report-11-512">
                    {ui.text("report-11-513", "46.8 d")}
                  </div>
                  <div className={ui.className("report-11-514", "s")} data-native-key="report-11-514">
                    <span className={ui.className("report-11-515", "dl")} data-native-key="report-11-515">
                      {ui.text("report-11-516", "average, created → proposal sent")}
                    </span>
                  </div>
                  <svg
                    viewBox={"0 0 84 28"}
                    width={"84"}
                    height={"28"}
                    className={ui.className("report-11-517", "kpi-sp")}
                    data-native-key="report-11-517"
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
                      data-native-key="report-11-518"
                    ></polyline>
                    <circle
                      cx={"82"}
                      cy={"12.406355594284813"}
                      r={"3.5"}
                      fill={"#1B5E3F"}
                      stroke={"#fff"}
                      strokeWidth={"2"}
                      data-native-key="report-11-519"
                    ></circle>
                  </svg>
                </div>
              </div>
              {ui.text("report-11-520", "\n\n  ")}
              <div
                className={ui.className("report-11-521", "rc-sec v11box")}
                data-rvd={""}
                style={{ display: "none" }}
                data-native-key="report-11-521"
                onClick={(event) => ui.activate("report-11-521", event)}
              >
                <h3
                  className={ui.className("report-11-522", "v11h")}
                  aria-expanded={"true"}
                  tabIndex={"0"}
                  data-native-key="report-11-522"
                  onClick={(event) => ui.fold("report-11-522", event)}
                >
                  {ui.text("report-11-523", "Sales pipeline")}
                  <button
                    type={"button"}
                    className={ui.className("report-11-524", "v11chev")}
                    aria-label={"Fold or open this box"}
                    tabIndex={"-1"}
                    data-native-key="report-11-524"
                    onClick={(event) => ui.activate("report-11-524", event)}
                  ></button>
                </h3>
                <span data-native-key="report-11-525">
                  {ui.text("report-11-526", "From new lead to won — the Leads module")}
                </span>
              </div>
              {ui.text("report-11-527", "\n  ")}
              <div
                className={ui.className("report-11-528", "rc-grid")}
                data-rvd={""}
                style={{ display: "none" }}
                data-native-key="report-11-528"
                onClick={(event) => ui.activate("report-11-528", event)}
              >
                {ui.text("report-11-529", "\n    ")}
                <div
                  className={ui.className("report-11-530", "rc-card v11box")}
                  data-chart={"trend"}
                  style={{}}
                  data-native-key="report-11-530"
                  onClick={(event) => ui.activate("report-11-530", event)}
                >
                  {ui.text("report-11-531", "\n  ")}
                  <div
                    className={ui.className("report-11-532", "rc-h v11h")}
                    aria-expanded={"true"}
                    tabIndex={"0"}
                    data-native-key="report-11-532"
                    onClick={(event) => ui.fold("report-11-532", event)}
                  >
                    <div data-native-key="report-11-533">
                      <h4
                        data-native-key="report-11-534"
                        onClick={(event) => ui.fold("report-11-534", event)}
                      >
                        {ui.text("report-11-535", "Leads created and won, by month")}
                        <span className={ui.className("report-11-536", "mk")} data-native-key="report-11-536">
                          {ui.text("report-11-537", "2")}
                        </span>
                      </h4>
                      <div className={ui.className("report-11-538", "sub")} data-native-key="report-11-538">
                        {ui.text(
                          "report-11-539",
                          "Won leads are the accent; leads created is the context line",
                        )}
                      </div>
                    </div>
                    {ui.text("report-11-540", "\n    ")}
                    <div
                      className={ui.className("report-11-541", "rc-tools")}
                      data-native-key="report-11-541"
                    >
                      <button
                        type={"button"}
                        data-view={"chart"}
                        className={ui.className("report-11-542", "on")}
                        data-native-key="report-11-542"
                        onClick={(event) => ui.activate("report-11-542", event)}
                      >
                        {ui.text("report-11-543", "Chart")}
                      </button>
                      <button
                        type={"button"}
                        data-view={"table"}
                        data-native-key="report-11-544"
                        onClick={(event) => ui.activate("report-11-544", event)}
                      >
                        {ui.text("report-11-545", "Table")}
                      </button>
                      <button
                        type={"button"}
                        data-csv={""}
                        title={"Download this chart's data as CSV"}
                        data-native-key="report-11-546"
                        onClick={(event) => ui.activate("report-11-546", event)}
                      >
                        {ui.text("report-11-547", "CSV")}
                      </button>
                    </div>
                    <button
                      type={"button"}
                      className={ui.className("report-11-548", "v11chev")}
                      aria-label={"Fold or open this box"}
                      tabIndex={"-1"}
                      data-native-key="report-11-548"
                      onClick={(event) => ui.activate("report-11-548", event)}
                    ></button>
                  </div>
                  {ui.text("report-11-549", "\n  ")}
                  <div className={ui.className("report-11-550", "rc-plot")} data-native-key="report-11-550">
                    <div
                      className={ui.className("report-11-551", "rc-legend")}
                      data-native-key="report-11-551"
                    >
                      <span data-native-key="report-11-552">
                        <i
                          style={{ background: "#9A958A", height: "2px", width: "14px", borderRadius: "1px" }}
                          data-native-key="report-11-553"
                        ></i>
                        {ui.text("report-11-554", "Leads created")}
                      </span>
                      <span data-native-key="report-11-555">
                        <i
                          style={{ background: "#1B5E3F", height: "2px", width: "14px", borderRadius: "1px" }}
                          data-native-key="report-11-556"
                        ></i>
                        {ui.text("report-11-557", "Won")}
                      </span>
                    </div>
                    <svg
                      viewBox={"0 0 560 236"}
                      width={"100%"}
                      role={"img"}
                      style={{ display: "block", overflow: "visible", fontFamily: "var(--font-body)" }}
                      data-native-key="report-11-558"
                      onClick={(event) => ui.activate("report-11-558", event)}
                    >
                      <line
                        x1={"38"}
                        x2={"502"}
                        y1={"208"}
                        y2={"208"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-11-559"
                      ></line>
                      <text
                        x={"30"}
                        y={"212"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="report-11-560"
                      >
                        {ui.text("report-11-561", "0")}
                      </text>
                      <line
                        x1={"38"}
                        x2={"502"}
                        y1={"159.5"}
                        y2={"159.5"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-11-562"
                      ></line>
                      <text
                        x={"30"}
                        y={"163.5"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="report-11-563"
                      >
                        {ui.text("report-11-564", "5")}
                      </text>
                      <line
                        x1={"38"}
                        x2={"502"}
                        y1={"111"}
                        y2={"111"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-11-565"
                      ></line>
                      <text
                        x={"30"}
                        y={"115"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="report-11-566"
                      >
                        {ui.text("report-11-567", "10")}
                      </text>
                      <line
                        x1={"38"}
                        x2={"502"}
                        y1={"62.5"}
                        y2={"62.5"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-11-568"
                      ></line>
                      <text
                        x={"30"}
                        y={"66.5"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="report-11-569"
                      >
                        {ui.text("report-11-570", "15")}
                      </text>
                      <line
                        x1={"38"}
                        x2={"502"}
                        y1={"14"}
                        y2={"14"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-11-571"
                      ></line>
                      <text
                        x={"30"}
                        y={"18"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="report-11-572"
                      >
                        {ui.text("report-11-573", "20")}
                      </text>
                      <text
                        x={"38"}
                        y={"228"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-11-574"
                      >
                        {ui.text("report-11-575", "Jun 26")}
                      </text>
                      <text
                        x={"130.8"}
                        y={"228"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-11-576"
                      >
                        {ui.text("report-11-577", "Jul 26")}
                      </text>
                      <text
                        x={"223.6"}
                        y={"228"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-11-578"
                      >
                        {ui.text("report-11-579", "Aug 26")}
                      </text>
                      <text
                        x={"316.4"}
                        y={"228"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-11-580"
                      >
                        {ui.text("report-11-581", "Sep 26")}
                      </text>
                      <text
                        x={"409.2"}
                        y={"228"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-11-582"
                      >
                        {ui.text("report-11-583", "Oct 26")}
                      </text>
                      <text
                        x={"502"}
                        y={"228"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-11-584"
                      >
                        {ui.text("report-11-585", "Nov 26")}
                      </text>
                      <polyline
                        points={"38,169.2 130.8,111 223.6,111 316.4,111 409.2,101.3 502,130.39999999999998"}
                        fill={"none"}
                        stroke={"#9A958A"}
                        strokeWidth={"2"}
                        strokeLinejoin={"round"}
                        strokeLinecap={"round"}
                        data-native-key="report-11-586"
                      ></polyline>
                      <circle
                        cx={"502"}
                        cy={"130.39999999999998"}
                        r={"4"}
                        fill={"#9A958A"}
                        stroke={"#FFFFFF"}
                        strokeWidth={"2"}
                        data-native-key="report-11-587"
                      ></circle>
                      <text
                        x={"511"}
                        y={"134.39999999999998"}
                        fontSize={"11"}
                        fill={"#1F2421"}
                        textAnchor={"start"}
                        fontWeight={"600"}
                        data-native-key="report-11-588"
                      >
                        {ui.text("report-11-589", "8")}
                      </text>
                      <polyline
                        points={"38,208 130.8,198.3 223.6,188.6 316.4,169.2 409.2,169.2 502,208"}
                        fill={"none"}
                        stroke={"#1B5E3F"}
                        strokeWidth={"2"}
                        strokeLinejoin={"round"}
                        strokeLinecap={"round"}
                        data-native-key="report-11-590"
                      ></polyline>
                      <circle
                        cx={"502"}
                        cy={"208"}
                        r={"4"}
                        fill={"#1B5E3F"}
                        stroke={"#FFFFFF"}
                        strokeWidth={"2"}
                        data-native-key="report-11-591"
                      ></circle>
                      <text
                        x={"511"}
                        y={"212"}
                        fontSize={"11"}
                        fill={"#1F2421"}
                        textAnchor={"start"}
                        fontWeight={"600"}
                        data-native-key="report-11-592"
                      >
                        {ui.text("report-11-593", "0")}
                      </text>
                      <line
                        className={ui.className("report-11-594", "xh")}
                        x1={"0"}
                        x2={"0"}
                        y1={"14"}
                        y2={"208"}
                        stroke={"#8A847C"}
                        strokeWidth={"1"}
                        style={{ display: "none" }}
                        data-native-key="report-11-594"
                      ></line>
                      <g className={ui.className("report-11-595", "xd")} data-native-key="report-11-595"></g>
                      <rect
                        className={ui.className("report-11-596", "xhit")}
                        x={"38"}
                        y={"14"}
                        width={"464"}
                        height={"194"}
                        fill={"transparent"}
                        data-native-key="report-11-596"
                      ></rect>
                    </svg>
                  </div>
                  <div
                    className={ui.className("report-11-597", "rc-table")}
                    hidden={true}
                    data-native-key="report-11-597"
                  >
                    <table data-native-key="report-11-598">
                      <thead data-native-key="report-11-599">
                        <tr
                          data-native-key="report-11-600"
                          onClick={(event) => ui.activate("report-11-600", event)}
                        >
                          <th
                            className={ui.className("report-11-601", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Month"}
                            aria-sort={"none"}
                            data-native-key="report-11-601"
                            onClick={(event) => ui.activate("report-11-601", event)}
                          >
                            {ui.text("report-11-602", "Month")}
                          </th>
                          <th
                            className={ui.className("report-11-603", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Leads created"}
                            aria-sort={"none"}
                            data-native-key="report-11-603"
                            onClick={(event) => ui.activate("report-11-603", event)}
                          >
                            {ui.text("report-11-604", "Leads created")}
                          </th>
                          <th
                            className={ui.className("report-11-605", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Won"}
                            aria-sort={"none"}
                            data-native-key="report-11-605"
                            onClick={(event) => ui.activate("report-11-605", event)}
                          >
                            {ui.text("report-11-606", "Won")}
                          </th>
                        </tr>
                      </thead>
                      <tbody data-native-key="report-11-607">
                        {ui.rows(
                          "report-11-607",
                          <>
                            {ui.visible("report-11-608") && (
                              <tr
                                data-native-key="report-11-608"
                                onClick={(event) => ui.activate("report-11-608", event)}
                              >
                                <td data-native-key="report-11-609">{ui.text("report-11-610", "Jun 26")}</td>
                                <td data-native-key="report-11-611">{ui.text("report-11-612", "4")}</td>
                                <td data-native-key="report-11-613">{ui.text("report-11-614", "0")}</td>
                              </tr>
                            )}
                            {ui.visible("report-11-615") && (
                              <tr
                                data-native-key="report-11-615"
                                onClick={(event) => ui.activate("report-11-615", event)}
                              >
                                <td data-native-key="report-11-616">{ui.text("report-11-617", "Jul 26")}</td>
                                <td data-native-key="report-11-618">{ui.text("report-11-619", "10")}</td>
                                <td data-native-key="report-11-620">{ui.text("report-11-621", "1")}</td>
                              </tr>
                            )}
                            {ui.visible("report-11-622") && (
                              <tr
                                data-native-key="report-11-622"
                                onClick={(event) => ui.activate("report-11-622", event)}
                              >
                                <td data-native-key="report-11-623">{ui.text("report-11-624", "Aug 26")}</td>
                                <td data-native-key="report-11-625">{ui.text("report-11-626", "10")}</td>
                                <td data-native-key="report-11-627">{ui.text("report-11-628", "2")}</td>
                              </tr>
                            )}
                            {ui.visible("report-11-629") && (
                              <tr
                                data-native-key="report-11-629"
                                onClick={(event) => ui.activate("report-11-629", event)}
                              >
                                <td data-native-key="report-11-630">{ui.text("report-11-631", "Sep 26")}</td>
                                <td data-native-key="report-11-632">{ui.text("report-11-633", "10")}</td>
                                <td data-native-key="report-11-634">{ui.text("report-11-635", "4")}</td>
                              </tr>
                            )}
                            {ui.visible("report-11-636") && (
                              <tr
                                data-native-key="report-11-636"
                                onClick={(event) => ui.activate("report-11-636", event)}
                              >
                                <td data-native-key="report-11-637">{ui.text("report-11-638", "Oct 26")}</td>
                                <td data-native-key="report-11-639">{ui.text("report-11-640", "11")}</td>
                                <td data-native-key="report-11-641">{ui.text("report-11-642", "4")}</td>
                              </tr>
                            )}
                            {ui.visible("report-11-643") && (
                              <tr
                                data-native-key="report-11-643"
                                onClick={(event) => ui.activate("report-11-643", event)}
                              >
                                <td data-native-key="report-11-644">{ui.text("report-11-645", "Nov 26")}</td>
                                <td data-native-key="report-11-646">{ui.text("report-11-647", "8")}</td>
                                <td data-native-key="report-11-648">{ui.text("report-11-649", "0")}</td>
                              </tr>
                            )}
                          </>,
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
                {ui.text("report-11-650", "\n    ")}
                <div
                  className={ui.className("report-11-651", "rc-card v11box")}
                  data-chart={"funnel"}
                  style={{}}
                  data-native-key="report-11-651"
                  onClick={(event) => ui.activate("report-11-651", event)}
                >
                  {ui.text("report-11-652", "\n  ")}
                  <div
                    className={ui.className("report-11-653", "rc-h v11h")}
                    aria-expanded={"true"}
                    tabIndex={"0"}
                    data-native-key="report-11-653"
                    onClick={(event) => ui.fold("report-11-653", event)}
                  >
                    <div data-native-key="report-11-654">
                      <h4
                        data-native-key="report-11-655"
                        onClick={(event) => ui.fold("report-11-655", event)}
                      >
                        {ui.text("report-11-656", "Pipeline funnel")}
                        <span className={ui.className("report-11-657", "mk")} data-native-key="report-11-657">
                          {ui.text("report-11-658", "3")}
                        </span>
                      </h4>
                      <div className={ui.className("report-11-659", "sub")} data-native-key="report-11-659">
                        {ui.text(
                          "report-11-660",
                          "Leads that reached each stage, and the drop from the stage before",
                        )}
                      </div>
                    </div>
                    {ui.text("report-11-661", "\n    ")}
                    <div
                      className={ui.className("report-11-662", "rc-tools")}
                      data-native-key="report-11-662"
                    >
                      <button
                        type={"button"}
                        data-view={"chart"}
                        className={ui.className("report-11-663", "on")}
                        data-native-key="report-11-663"
                        onClick={(event) => ui.activate("report-11-663", event)}
                      >
                        {ui.text("report-11-664", "Chart")}
                      </button>
                      <button
                        type={"button"}
                        data-view={"table"}
                        data-native-key="report-11-665"
                        onClick={(event) => ui.activate("report-11-665", event)}
                      >
                        {ui.text("report-11-666", "Table")}
                      </button>
                      <button
                        type={"button"}
                        data-csv={""}
                        title={"Download this chart's data as CSV"}
                        data-native-key="report-11-667"
                        onClick={(event) => ui.activate("report-11-667", event)}
                      >
                        {ui.text("report-11-668", "CSV")}
                      </button>
                    </div>
                    <button
                      type={"button"}
                      className={ui.className("report-11-669", "v11chev")}
                      aria-label={"Fold or open this box"}
                      tabIndex={"-1"}
                      data-native-key="report-11-669"
                      onClick={(event) => ui.activate("report-11-669", event)}
                    ></button>
                  </div>
                  {ui.text("report-11-670", "\n  ")}
                  <div className={ui.className("report-11-671", "rc-plot")} data-native-key="report-11-671">
                    <svg
                      viewBox={"0 0 560 186"}
                      width={"100%"}
                      role={"img"}
                      style={{ display: "block", overflow: "visible", fontFamily: "var(--font-body)" }}
                      data-native-key="report-11-672"
                      onClick={(event) => ui.activate("report-11-672", event)}
                    >
                      <g
                        className={ui.className("report-11-673", "mk")}
                        tabIndex={"0"}
                        data-tv={"53"}
                        data-tn={"all leads created in the range"}
                        data-tt={"New"}
                        data-tc={"#86b59c"}
                        data-native-key="report-11-673"
                        onClick={(event) => ui.activate("report-11-673", event)}
                      >
                        <rect
                          x={"0"}
                          y={"3"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-11-674"
                        ></rect>
                        <text
                          x={"0"}
                          y={"20"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-11-675"
                        >
                          {ui.text("report-11-676", "New")}
                        </text>
                        <path
                          d={"M158 6h129.56a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-129.56z"}
                          fill={"#86b59c"}
                          data-native-key="report-11-677"
                        ></path>
                        <text
                          x={"299.56"}
                          y={"20"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-11-678"
                        >
                          {ui.text("report-11-679", "53")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-11-680", "mk")}
                        tabIndex={"0"}
                        data-tv={"47"}
                        data-tn={"89 % of previous stage · 89 % of new leads"}
                        data-tt={"Contacted"}
                        data-tc={"#68a083"}
                        data-native-key="report-11-680"
                        onClick={(event) => ui.activate("report-11-680", event)}
                      >
                        <rect
                          x={"0"}
                          y={"33"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-11-681"
                        ></rect>
                        <text
                          x={"0"}
                          y={"50"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-11-682"
                        >
                          {ui.text("report-11-683", "Contacted")}
                        </text>
                        <path
                          d={"M158 36h114.44a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-114.44z"}
                          fill={"#68a083"}
                          data-native-key="report-11-684"
                        ></path>
                        <text
                          x={"284.44"}
                          y={"50"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-11-685"
                        >
                          {ui.text("report-11-686", "47")}
                        </text>
                        <text
                          x={"304.44"}
                          y={"50"}
                          fontSize={"10.5"}
                          fill={"#8A847C"}
                          textAnchor={"start"}
                          data-native-key="report-11-687"
                        >
                          {ui.text("report-11-688", "· 89 % of previous")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-11-689", "mk")}
                        tabIndex={"0"}
                        data-tv={"39"}
                        data-tn={"83 % of previous stage · 74 % of new leads"}
                        data-tt={"Qualified"}
                        data-tc={"#4a8a69"}
                        data-native-key="report-11-689"
                        onClick={(event) => ui.activate("report-11-689", event)}
                      >
                        <rect
                          x={"0"}
                          y={"63"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-11-690"
                        ></rect>
                        <text
                          x={"0"}
                          y={"80"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-11-691"
                        >
                          {ui.text("report-11-692", "Qualified")}
                        </text>
                        <path
                          d={"M158 66h94.28a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-94.28z"}
                          fill={"#4a8a69"}
                          data-native-key="report-11-693"
                        ></path>
                        <text
                          x={"264.28"}
                          y={"80"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-11-694"
                        >
                          {ui.text("report-11-695", "39")}
                        </text>
                        <text
                          x={"284.28"}
                          y={"80"}
                          fontSize={"10.5"}
                          fill={"#8A847C"}
                          textAnchor={"start"}
                          data-native-key="report-11-696"
                        >
                          {ui.text("report-11-697", "· 83 % of previous")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-11-698", "mk")}
                        tabIndex={"0"}
                        data-tv={"34"}
                        data-tn={"87 % of previous stage · 64 % of new leads"}
                        data-tt={"Site survey"}
                        data-tc={"#2f7051"}
                        data-native-key="report-11-698"
                        onClick={(event) => ui.activate("report-11-698", event)}
                      >
                        <rect
                          x={"0"}
                          y={"93"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-11-699"
                        ></rect>
                        <text
                          x={"0"}
                          y={"110"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-11-700"
                        >
                          {ui.text("report-11-701", "Site survey")}
                        </text>
                        <path
                          d={"M158 96h81.68a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-81.68z"}
                          fill={"#2f7051"}
                          data-native-key="report-11-702"
                        ></path>
                        <text
                          x={"251.68"}
                          y={"110"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-11-703"
                        >
                          {ui.text("report-11-704", "34")}
                        </text>
                        <text
                          x={"271.68"}
                          y={"110"}
                          fontSize={"10.5"}
                          fill={"#8A847C"}
                          textAnchor={"start"}
                          data-native-key="report-11-705"
                        >
                          {ui.text("report-11-706", "· 87 % of previous")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-11-707", "mk")}
                        tabIndex={"0"}
                        data-tv={"28"}
                        data-tn={"82 % of previous stage · 53 % of new leads"}
                        data-tt={"Proposal & negotiation"}
                        data-tc={"#1b5e3f"}
                        data-native-key="report-11-707"
                        onClick={(event) => ui.activate("report-11-707", event)}
                      >
                        <rect
                          x={"0"}
                          y={"123"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-11-708"
                        ></rect>
                        <text
                          x={"0"}
                          y={"140"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-11-709"
                        >
                          {ui.text("report-11-710", "Proposal & negotiation")}
                        </text>
                        <path
                          d={"M158 126h66.56a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-66.56z"}
                          fill={"#1b5e3f"}
                          data-native-key="report-11-711"
                        ></path>
                        <text
                          x={"236.56"}
                          y={"140"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-11-712"
                        >
                          {ui.text("report-11-713", "28")}
                        </text>
                        <text
                          x={"256.56"}
                          y={"140"}
                          fontSize={"10.5"}
                          fill={"#8A847C"}
                          textAnchor={"start"}
                          data-native-key="report-11-714"
                        >
                          {ui.text("report-11-715", "· 82 % of previous")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-11-716", "mk")}
                        tabIndex={"0"}
                        data-tv={"11"}
                        data-tn={"39 % of previous stage · 21 % of new leads"}
                        data-tt={"Won"}
                        data-tc={"#0f3d27"}
                        data-native-key="report-11-716"
                        onClick={(event) => ui.activate("report-11-716", event)}
                      >
                        <rect
                          x={"0"}
                          y={"153"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-11-717"
                        ></rect>
                        <text
                          x={"0"}
                          y={"170"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-11-718"
                        >
                          {ui.text("report-11-719", "Won")}
                        </text>
                        <path
                          d={"M158 156h23.72a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-23.72z"}
                          fill={"#0f3d27"}
                          data-native-key="report-11-720"
                        ></path>
                        <text
                          x={"193.72"}
                          y={"170"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-11-721"
                        >
                          {ui.text("report-11-722", "11")}
                        </text>
                        <text
                          x={"213.72"}
                          y={"170"}
                          fontSize={"10.5"}
                          fill={"#8A847C"}
                          textAnchor={"start"}
                          data-native-key="report-11-723"
                        >
                          {ui.text("report-11-724", "· 39 % of previous")}
                        </text>
                      </g>
                    </svg>
                  </div>
                  <div
                    className={ui.className("report-11-725", "rc-table")}
                    hidden={true}
                    data-native-key="report-11-725"
                  >
                    <table data-native-key="report-11-726">
                      <thead data-native-key="report-11-727">
                        <tr
                          data-native-key="report-11-728"
                          onClick={(event) => ui.activate("report-11-728", event)}
                        >
                          <th
                            className={ui.className("report-11-729", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Stage reached"}
                            aria-sort={"none"}
                            data-native-key="report-11-729"
                            onClick={(event) => ui.activate("report-11-729", event)}
                          >
                            {ui.text("report-11-730", "Stage reached")}
                          </th>
                          <th
                            className={ui.className("report-11-731", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Leads"}
                            aria-sort={"none"}
                            data-native-key="report-11-731"
                            onClick={(event) => ui.activate("report-11-731", event)}
                          >
                            {ui.text("report-11-732", "Leads")}
                          </th>
                        </tr>
                      </thead>
                      <tbody data-native-key="report-11-733">
                        {ui.rows(
                          "report-11-733",
                          <>
                            {ui.visible("report-11-734") && (
                              <tr
                                data-native-key="report-11-734"
                                onClick={(event) => ui.activate("report-11-734", event)}
                              >
                                <td data-native-key="report-11-735">{ui.text("report-11-736", "New")}</td>
                                <td data-native-key="report-11-737">{ui.text("report-11-738", "53")}</td>
                              </tr>
                            )}
                            {ui.visible("report-11-739") && (
                              <tr
                                data-native-key="report-11-739"
                                onClick={(event) => ui.activate("report-11-739", event)}
                              >
                                <td data-native-key="report-11-740">
                                  {ui.text("report-11-741", "Contacted")}
                                </td>
                                <td data-native-key="report-11-742">{ui.text("report-11-743", "47")}</td>
                              </tr>
                            )}
                            {ui.visible("report-11-744") && (
                              <tr
                                data-native-key="report-11-744"
                                onClick={(event) => ui.activate("report-11-744", event)}
                              >
                                <td data-native-key="report-11-745">
                                  {ui.text("report-11-746", "Qualified")}
                                </td>
                                <td data-native-key="report-11-747">{ui.text("report-11-748", "39")}</td>
                              </tr>
                            )}
                            {ui.visible("report-11-749") && (
                              <tr
                                data-native-key="report-11-749"
                                onClick={(event) => ui.activate("report-11-749", event)}
                              >
                                <td data-native-key="report-11-750">
                                  {ui.text("report-11-751", "Site survey")}
                                </td>
                                <td data-native-key="report-11-752">{ui.text("report-11-753", "34")}</td>
                              </tr>
                            )}
                            {ui.visible("report-11-754") && (
                              <tr
                                data-native-key="report-11-754"
                                onClick={(event) => ui.activate("report-11-754", event)}
                              >
                                <td data-native-key="report-11-755">
                                  {ui.text("report-11-756", "Proposal & negotiation")}
                                </td>
                                <td data-native-key="report-11-757">{ui.text("report-11-758", "28")}</td>
                              </tr>
                            )}
                            {ui.visible("report-11-759") && (
                              <tr
                                data-native-key="report-11-759"
                                onClick={(event) => ui.activate("report-11-759", event)}
                              >
                                <td data-native-key="report-11-760">{ui.text("report-11-761", "Won")}</td>
                                <td data-native-key="report-11-762">{ui.text("report-11-763", "11")}</td>
                              </tr>
                            )}
                          </>,
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
                {ui.text("report-11-764", "\n  ")}
              </div>
              {ui.text("report-11-765", "\n\n  ")}
              <div
                className={ui.className("report-11-766", "rc-sec v11box")}
                data-rvd={""}
                style={{ display: "none" }}
                data-native-key="report-11-766"
                onClick={(event) => ui.activate("report-11-766", event)}
              >
                <h3
                  className={ui.className("report-11-767", "v11h")}
                  aria-expanded={"true"}
                  tabIndex={"0"}
                  data-native-key="report-11-767"
                  onClick={(event) => ui.fold("report-11-767", event)}
                >
                  {ui.text("report-11-768", "Where the leads come from")}
                  <button
                    type={"button"}
                    className={ui.className("report-11-769", "v11chev")}
                    aria-label={"Fold or open this box"}
                    tabIndex={"-1"}
                    data-native-key="report-11-769"
                    onClick={(event) => ui.activate("report-11-769", event)}
                  ></button>
                </h3>
                <span data-native-key="report-11-770">
                  {ui.text("report-11-771", "Fuel, plant type and source")}
                </span>
              </div>
              {ui.text("report-11-772", "\n  ")}
              <div
                className={ui.className("report-11-773", "rc-grid")}
                data-rvd={""}
                style={{ display: "none" }}
                data-native-key="report-11-773"
                onClick={(event) => ui.activate("report-11-773", event)}
              >
                {ui.text("report-11-774", "\n    ")}
                <div
                  className={ui.className("report-11-775", "rc-card v11box")}
                  data-chart={"fuel"}
                  style={{}}
                  data-native-key="report-11-775"
                  onClick={(event) => ui.activate("report-11-775", event)}
                >
                  {ui.text("report-11-776", "\n  ")}
                  <div
                    className={ui.className("report-11-777", "rc-h v11h")}
                    aria-expanded={"true"}
                    tabIndex={"0"}
                    data-native-key="report-11-777"
                    onClick={(event) => ui.fold("report-11-777", event)}
                  >
                    <div data-native-key="report-11-778">
                      <h4
                        data-native-key="report-11-779"
                        onClick={(event) => ui.fold("report-11-779", event)}
                      >
                        {ui.text("report-11-780", "Leads by current fuel")}
                        <span className={ui.className("report-11-781", "mk")} data-native-key="report-11-781">
                          {ui.text("report-11-782", "4")}
                        </span>
                      </h4>
                      <div className={ui.className("report-11-783", "sub")} data-native-key="report-11-783">
                        {ui.text("report-11-784", "Tells sales which fuel switch is most common")}
                      </div>
                    </div>
                    {ui.text("report-11-785", "\n    ")}
                    <div
                      className={ui.className("report-11-786", "rc-tools")}
                      data-native-key="report-11-786"
                    >
                      <button
                        type={"button"}
                        data-view={"chart"}
                        className={ui.className("report-11-787", "on")}
                        data-native-key="report-11-787"
                        onClick={(event) => ui.activate("report-11-787", event)}
                      >
                        {ui.text("report-11-788", "Chart")}
                      </button>
                      <button
                        type={"button"}
                        data-view={"table"}
                        data-native-key="report-11-789"
                        onClick={(event) => ui.activate("report-11-789", event)}
                      >
                        {ui.text("report-11-790", "Table")}
                      </button>
                      <button
                        type={"button"}
                        data-csv={""}
                        title={"Download this chart's data as CSV"}
                        data-native-key="report-11-791"
                        onClick={(event) => ui.activate("report-11-791", event)}
                      >
                        {ui.text("report-11-792", "CSV")}
                      </button>
                    </div>
                    <button
                      type={"button"}
                      className={ui.className("report-11-793", "v11chev")}
                      aria-label={"Fold or open this box"}
                      tabIndex={"-1"}
                      data-native-key="report-11-793"
                      onClick={(event) => ui.activate("report-11-793", event)}
                    ></button>
                  </div>
                  {ui.text("report-11-794", "\n  ")}
                  <div className={ui.className("report-11-795", "rc-plot")} data-native-key="report-11-795">
                    <svg
                      viewBox={"0 0 560 216"}
                      width={"100%"}
                      role={"img"}
                      style={{ display: "block", overflow: "visible", fontFamily: "var(--font-body)" }}
                      data-native-key="report-11-796"
                      onClick={(event) => ui.activate("report-11-796", event)}
                    >
                      <g
                        className={ui.className("report-11-797", "mk")}
                        tabIndex={"0"}
                        data-tv={"11"}
                        data-tn={"leads created in the range"}
                        data-tt={"Already on LPG"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-11-797"
                        onClick={(event) => ui.activate("report-11-797", event)}
                      >
                        <rect
                          x={"0"}
                          y={"3"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-11-798"
                        ></rect>
                        <text
                          x={"0"}
                          y={"20"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-11-799"
                        >
                          {ui.text("report-11-800", "Already on LPG")}
                        </text>
                        <path
                          d={"M130 6h186.3a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-186.3z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-11-801"
                        ></path>
                        <text
                          x={"328.3"}
                          y={"20"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-11-802"
                        >
                          {ui.text("report-11-803", "11")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-11-804", "mk")}
                        tabIndex={"0"}
                        data-tv={"10"}
                        data-tn={"leads created in the range"}
                        data-tt={"LDO"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-11-804"
                        onClick={(event) => ui.activate("report-11-804", event)}
                      >
                        <rect
                          x={"0"}
                          y={"33"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-11-805"
                        ></rect>
                        <text
                          x={"0"}
                          y={"50"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-11-806"
                        >
                          {ui.text("report-11-807", "LDO")}
                        </text>
                        <path
                          d={"M130 36h169a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-169z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-11-808"
                        ></path>
                        <text
                          x={"311"}
                          y={"50"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-11-809"
                        >
                          {ui.text("report-11-810", "10")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-11-811", "mk")}
                        tabIndex={"0"}
                        data-tv={"10"}
                        data-tn={"leads created in the range"}
                        data-tt={"Furnace oil"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-11-811"
                        onClick={(event) => ui.activate("report-11-811", event)}
                      >
                        <rect
                          x={"0"}
                          y={"63"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-11-812"
                        ></rect>
                        <text
                          x={"0"}
                          y={"80"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-11-813"
                        >
                          {ui.text("report-11-814", "Furnace oil")}
                        </text>
                        <path
                          d={"M130 66h169a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-169z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-11-815"
                        ></path>
                        <text
                          x={"311"}
                          y={"80"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-11-816"
                        >
                          {ui.text("report-11-817", "10")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-11-818", "mk")}
                        tabIndex={"0"}
                        data-tv={"10"}
                        data-tn={"leads created in the range"}
                        data-tt={"LPG cylinders"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-11-818"
                        onClick={(event) => ui.activate("report-11-818", event)}
                      >
                        <rect
                          x={"0"}
                          y={"93"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-11-819"
                        ></rect>
                        <text
                          x={"0"}
                          y={"110"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-11-820"
                        >
                          {ui.text("report-11-821", "LPG cylinders")}
                        </text>
                        <path
                          d={"M130 96h169a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-169z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-11-822"
                        ></path>
                        <text
                          x={"311"}
                          y={"110"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-11-823"
                        >
                          {ui.text("report-11-824", "10")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-11-825", "mk")}
                        tabIndex={"0"}
                        data-tv={"6"}
                        data-tn={"leads created in the range"}
                        data-tt={"HSD / diesel"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-11-825"
                        onClick={(event) => ui.activate("report-11-825", event)}
                      >
                        <rect
                          x={"0"}
                          y={"123"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-11-826"
                        ></rect>
                        <text
                          x={"0"}
                          y={"140"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-11-827"
                        >
                          {ui.text("report-11-828", "HSD / diesel")}
                        </text>
                        <path
                          d={"M130 126h99.8a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-99.8z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-11-829"
                        ></path>
                        <text
                          x={"241.8"}
                          y={"140"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-11-830"
                        >
                          {ui.text("report-11-831", "6")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-11-832", "mk")}
                        tabIndex={"0"}
                        data-tv={"3"}
                        data-tn={"leads created in the range"}
                        data-tt={"Coal"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-11-832"
                        onClick={(event) => ui.activate("report-11-832", event)}
                      >
                        <rect
                          x={"0"}
                          y={"153"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-11-833"
                        ></rect>
                        <text
                          x={"0"}
                          y={"170"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-11-834"
                        >
                          {ui.text("report-11-835", "Coal")}
                        </text>
                        <path
                          d={"M130 156h47.9a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-47.9z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-11-836"
                        ></path>
                        <text
                          x={"189.9"}
                          y={"170"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-11-837"
                        >
                          {ui.text("report-11-838", "3")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-11-839", "mk")}
                        tabIndex={"0"}
                        data-tv={"3"}
                        data-tn={"leads created in the range"}
                        data-tt={"To confirm"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-11-839"
                        onClick={(event) => ui.activate("report-11-839", event)}
                      >
                        <rect
                          x={"0"}
                          y={"183"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-11-840"
                        ></rect>
                        <text
                          x={"0"}
                          y={"200"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-11-841"
                        >
                          {ui.text("report-11-842", "To confirm")}
                        </text>
                        <path
                          d={"M130 186h47.9a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-47.9z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-11-843"
                        ></path>
                        <text
                          x={"189.9"}
                          y={"200"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-11-844"
                        >
                          {ui.text("report-11-845", "3")}
                        </text>
                      </g>
                    </svg>
                  </div>
                  <div
                    className={ui.className("report-11-846", "rc-table")}
                    hidden={true}
                    data-native-key="report-11-846"
                  >
                    <table data-native-key="report-11-847">
                      <thead data-native-key="report-11-848">
                        <tr
                          data-native-key="report-11-849"
                          onClick={(event) => ui.activate("report-11-849", event)}
                        >
                          <th
                            className={ui.className("report-11-850", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Current fuel"}
                            aria-sort={"none"}
                            data-native-key="report-11-850"
                            onClick={(event) => ui.activate("report-11-850", event)}
                          >
                            {ui.text("report-11-851", "Current fuel")}
                          </th>
                          <th
                            className={ui.className("report-11-852", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Leads"}
                            aria-sort={"none"}
                            data-native-key="report-11-852"
                            onClick={(event) => ui.activate("report-11-852", event)}
                          >
                            {ui.text("report-11-853", "Leads")}
                          </th>
                        </tr>
                      </thead>
                      <tbody data-native-key="report-11-854">
                        {ui.rows(
                          "report-11-854",
                          <>
                            {ui.visible("report-11-855") && (
                              <tr
                                data-native-key="report-11-855"
                                onClick={(event) => ui.activate("report-11-855", event)}
                              >
                                <td data-native-key="report-11-856">
                                  {ui.text("report-11-857", "Already on LPG")}
                                </td>
                                <td data-native-key="report-11-858">{ui.text("report-11-859", "11")}</td>
                              </tr>
                            )}
                            {ui.visible("report-11-860") && (
                              <tr
                                data-native-key="report-11-860"
                                onClick={(event) => ui.activate("report-11-860", event)}
                              >
                                <td data-native-key="report-11-861">{ui.text("report-11-862", "LDO")}</td>
                                <td data-native-key="report-11-863">{ui.text("report-11-864", "10")}</td>
                              </tr>
                            )}
                            {ui.visible("report-11-865") && (
                              <tr
                                data-native-key="report-11-865"
                                onClick={(event) => ui.activate("report-11-865", event)}
                              >
                                <td data-native-key="report-11-866">
                                  {ui.text("report-11-867", "Furnace oil")}
                                </td>
                                <td data-native-key="report-11-868">{ui.text("report-11-869", "10")}</td>
                              </tr>
                            )}
                            {ui.visible("report-11-870") && (
                              <tr
                                data-native-key="report-11-870"
                                onClick={(event) => ui.activate("report-11-870", event)}
                              >
                                <td data-native-key="report-11-871">
                                  {ui.text("report-11-872", "LPG cylinders")}
                                </td>
                                <td data-native-key="report-11-873">{ui.text("report-11-874", "10")}</td>
                              </tr>
                            )}
                            {ui.visible("report-11-875") && (
                              <tr
                                data-native-key="report-11-875"
                                onClick={(event) => ui.activate("report-11-875", event)}
                              >
                                <td data-native-key="report-11-876">
                                  {ui.text("report-11-877", "HSD / diesel")}
                                </td>
                                <td data-native-key="report-11-878">{ui.text("report-11-879", "6")}</td>
                              </tr>
                            )}
                            {ui.visible("report-11-880") && (
                              <tr
                                data-native-key="report-11-880"
                                onClick={(event) => ui.activate("report-11-880", event)}
                              >
                                <td data-native-key="report-11-881">{ui.text("report-11-882", "Coal")}</td>
                                <td data-native-key="report-11-883">{ui.text("report-11-884", "3")}</td>
                              </tr>
                            )}
                            {ui.visible("report-11-885") && (
                              <tr
                                data-native-key="report-11-885"
                                onClick={(event) => ui.activate("report-11-885", event)}
                              >
                                <td data-native-key="report-11-886">
                                  {ui.text("report-11-887", "To confirm")}
                                </td>
                                <td data-native-key="report-11-888">{ui.text("report-11-889", "3")}</td>
                              </tr>
                            )}
                          </>,
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
                {ui.text("report-11-890", "\n    ")}
                <div
                  className={ui.className("report-11-891", "rc-card v11box")}
                  data-chart={"plant"}
                  style={{}}
                  data-native-key="report-11-891"
                  onClick={(event) => ui.activate("report-11-891", event)}
                >
                  {ui.text("report-11-892", "\n  ")}
                  <div
                    className={ui.className("report-11-893", "rc-h v11h")}
                    aria-expanded={"true"}
                    tabIndex={"0"}
                    data-native-key="report-11-893"
                    onClick={(event) => ui.fold("report-11-893", event)}
                  >
                    <div data-native-key="report-11-894">
                      <h4
                        data-native-key="report-11-895"
                        onClick={(event) => ui.fold("report-11-895", event)}
                      >
                        {ui.text("report-11-896", "Leads by plant type")}
                        <span className={ui.className("report-11-897", "mk")} data-native-key="report-11-897">
                          {ui.text("report-11-898", "4")}
                        </span>
                      </h4>
                      <div className={ui.className("report-11-899", "sub")} data-native-key="report-11-899">
                        {ui.text("report-11-900", "From the plant-type master")}
                      </div>
                    </div>
                    {ui.text("report-11-901", "\n    ")}
                    <div
                      className={ui.className("report-11-902", "rc-tools")}
                      data-native-key="report-11-902"
                    >
                      <button
                        type={"button"}
                        data-view={"chart"}
                        className={ui.className("report-11-903", "on")}
                        data-native-key="report-11-903"
                        onClick={(event) => ui.activate("report-11-903", event)}
                      >
                        {ui.text("report-11-904", "Chart")}
                      </button>
                      <button
                        type={"button"}
                        data-view={"table"}
                        data-native-key="report-11-905"
                        onClick={(event) => ui.activate("report-11-905", event)}
                      >
                        {ui.text("report-11-906", "Table")}
                      </button>
                      <button
                        type={"button"}
                        data-csv={""}
                        title={"Download this chart's data as CSV"}
                        data-native-key="report-11-907"
                        onClick={(event) => ui.activate("report-11-907", event)}
                      >
                        {ui.text("report-11-908", "CSV")}
                      </button>
                    </div>
                    <button
                      type={"button"}
                      className={ui.className("report-11-909", "v11chev")}
                      aria-label={"Fold or open this box"}
                      tabIndex={"-1"}
                      data-native-key="report-11-909"
                      onClick={(event) => ui.activate("report-11-909", event)}
                    ></button>
                  </div>
                  {ui.text("report-11-910", "\n  ")}
                  <div className={ui.className("report-11-911", "rc-plot")} data-native-key="report-11-911">
                    <svg
                      viewBox={"0 0 560 276"}
                      width={"100%"}
                      role={"img"}
                      style={{ display: "block", overflow: "visible", fontFamily: "var(--font-body)" }}
                      data-native-key="report-11-912"
                      onClick={(event) => ui.activate("report-11-912", event)}
                    >
                      <g
                        className={ui.className("report-11-913", "mk")}
                        tabIndex={"0"}
                        data-tv={"18"}
                        data-tn={"leads created in the range"}
                        data-tt={"Hotels, hospitals & laundries"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-11-913"
                        onClick={(event) => ui.activate("report-11-913", event)}
                      >
                        <rect
                          x={"0"}
                          y={"3"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-11-914"
                        ></rect>
                        <text
                          x={"0"}
                          y={"20"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-11-915"
                        >
                          {ui.text("report-11-916", "Hotels, hospitals & laundr…")}
                        </text>
                        <path
                          d={"M168 6h273.2a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-273.2z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-11-917"
                        ></path>
                        <text
                          x={"453.2"}
                          y={"20"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-11-918"
                        >
                          {ui.text("report-11-919", "18")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-11-920", "mk")}
                        tabIndex={"0"}
                        data-tv={"5"}
                        data-tn={"leads created in the range"}
                        data-tt={"Asphalt / hot mix plants"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-11-920"
                        onClick={(event) => ui.activate("report-11-920", event)}
                      >
                        <rect
                          x={"0"}
                          y={"33"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-11-921"
                        ></rect>
                        <text
                          x={"0"}
                          y={"50"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-11-922"
                        >
                          {ui.text("report-11-923", "Asphalt / hot mix plants")}
                        </text>
                        <path
                          d={"M168 36h73a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-73z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-11-924"
                        ></path>
                        <text
                          x={"253"}
                          y={"50"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-11-925"
                        >
                          {ui.text("report-11-926", "5")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-11-927", "mk")}
                        tabIndex={"0"}
                        data-tv={"4"}
                        data-tn={"leads created in the range"}
                        data-tt={"Agro processing (rice, spices, tea, seeds)"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-11-927"
                        onClick={(event) => ui.activate("report-11-927", event)}
                      >
                        <rect
                          x={"0"}
                          y={"63"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-11-928"
                        ></rect>
                        <text
                          x={"0"}
                          y={"80"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-11-929"
                        >
                          {ui.text("report-11-930", "Agro processing (rice, spi…")}
                        </text>
                        <path
                          d={"M168 66h57.6a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-57.6z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-11-931"
                        ></path>
                        <text
                          x={"237.6"}
                          y={"80"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-11-932"
                        >
                          {ui.text("report-11-933", "4")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-11-934", "mk")}
                        tabIndex={"0"}
                        data-tv={"3"}
                        data-tn={"leads created in the range"}
                        data-tt={"Chemicals, dyes & paints"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-11-934"
                        onClick={(event) => ui.activate("report-11-934", event)}
                      >
                        <rect
                          x={"0"}
                          y={"93"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-11-935"
                        ></rect>
                        <text
                          x={"0"}
                          y={"110"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-11-936"
                        >
                          {ui.text("report-11-937", "Chemicals, dyes & paints")}
                        </text>
                        <path
                          d={
                            "M168 96h42.199999999999996a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-42.199999999999996z"
                          }
                          fill={"#1B5E3F"}
                          data-native-key="report-11-938"
                        ></path>
                        <text
                          x={"222.2"}
                          y={"110"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-11-939"
                        >
                          {ui.text("report-11-940", "3")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-11-941", "mk")}
                        tabIndex={"0"}
                        data-tv={"3"}
                        data-tn={"leads created in the range"}
                        data-tt={"Pharma & bulk drugs"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-11-941"
                        onClick={(event) => ui.activate("report-11-941", event)}
                      >
                        <rect
                          x={"0"}
                          y={"123"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-11-942"
                        ></rect>
                        <text
                          x={"0"}
                          y={"140"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-11-943"
                        >
                          {ui.text("report-11-944", "Pharma & bulk drugs")}
                        </text>
                        <path
                          d={
                            "M168 126h42.199999999999996a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-42.199999999999996z"
                          }
                          fill={"#1B5E3F"}
                          data-native-key="report-11-945"
                        ></path>
                        <text
                          x={"222.2"}
                          y={"140"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-11-946"
                        >
                          {ui.text("report-11-947", "3")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-11-948", "mk")}
                        tabIndex={"0"}
                        data-tv={"3"}
                        data-tn={"leads created in the range"}
                        data-tt={"Food processing"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-11-948"
                        onClick={(event) => ui.activate("report-11-948", event)}
                      >
                        <rect
                          x={"0"}
                          y={"153"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-11-949"
                        ></rect>
                        <text
                          x={"0"}
                          y={"170"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-11-950"
                        >
                          {ui.text("report-11-951", "Food processing")}
                        </text>
                        <path
                          d={
                            "M168 156h42.199999999999996a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-42.199999999999996z"
                          }
                          fill={"#1B5E3F"}
                          data-native-key="report-11-952"
                        ></path>
                        <text
                          x={"222.2"}
                          y={"170"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-11-953"
                        >
                          {ui.text("report-11-954", "3")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-11-955", "mk")}
                        tabIndex={"0"}
                        data-tv={"2"}
                        data-tn={"leads created in the range"}
                        data-tt={"Aluminium & non-ferrous"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-11-955"
                        onClick={(event) => ui.activate("report-11-955", event)}
                      >
                        <rect
                          x={"0"}
                          y={"183"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-11-956"
                        ></rect>
                        <text
                          x={"0"}
                          y={"200"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-11-957"
                        >
                          {ui.text("report-11-958", "Aluminium & non-ferrous")}
                        </text>
                        <path
                          d={"M168 186h26.8a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-26.8z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-11-959"
                        ></path>
                        <text
                          x={"206.8"}
                          y={"200"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-11-960"
                        >
                          {ui.text("report-11-961", "2")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-11-962", "mk")}
                        tabIndex={"0"}
                        data-tv={"2"}
                        data-tn={"leads created in the range"}
                        data-tt={"Forging & heat treatment"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-11-962"
                        onClick={(event) => ui.activate("report-11-962", event)}
                      >
                        <rect
                          x={"0"}
                          y={"213"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-11-963"
                        ></rect>
                        <text
                          x={"0"}
                          y={"230"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-11-964"
                        >
                          {ui.text("report-11-965", "Forging & heat treatment")}
                        </text>
                        <path
                          d={"M168 216h26.8a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-26.8z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-11-966"
                        ></path>
                        <text
                          x={"206.8"}
                          y={"230"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-11-967"
                        >
                          {ui.text("report-11-968", "2")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-11-969", "mk")}
                        tabIndex={"0"}
                        data-tv={"13"}
                        data-tn={"leads created in the range"}
                        data-tt={"Other plant types"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-11-969"
                        onClick={(event) => ui.activate("report-11-969", event)}
                      >
                        <rect
                          x={"0"}
                          y={"243"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-11-970"
                        ></rect>
                        <text
                          x={"0"}
                          y={"260"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-11-971"
                        >
                          {ui.text("report-11-972", "Other plant types")}
                        </text>
                        <path
                          d={
                            "M168 246h196.20000000000002a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-196.20000000000002z"
                          }
                          fill={"#1B5E3F"}
                          data-native-key="report-11-973"
                        ></path>
                        <text
                          x={"376.20000000000005"}
                          y={"260"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-11-974"
                        >
                          {ui.text("report-11-975", "13")}
                        </text>
                      </g>
                    </svg>
                  </div>
                  <div
                    className={ui.className("report-11-976", "rc-table")}
                    hidden={true}
                    data-native-key="report-11-976"
                  >
                    <table data-native-key="report-11-977">
                      <thead data-native-key="report-11-978">
                        <tr
                          data-native-key="report-11-979"
                          onClick={(event) => ui.activate("report-11-979", event)}
                        >
                          <th
                            className={ui.className("report-11-980", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Plant type"}
                            aria-sort={"none"}
                            data-native-key="report-11-980"
                            onClick={(event) => ui.activate("report-11-980", event)}
                          >
                            {ui.text("report-11-981", "Plant type")}
                          </th>
                          <th
                            className={ui.className("report-11-982", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Leads"}
                            aria-sort={"none"}
                            data-native-key="report-11-982"
                            onClick={(event) => ui.activate("report-11-982", event)}
                          >
                            {ui.text("report-11-983", "Leads")}
                          </th>
                        </tr>
                      </thead>
                      <tbody data-native-key="report-11-984">
                        {ui.rows(
                          "report-11-984",
                          <>
                            {ui.visible("report-11-985") && (
                              <tr
                                data-native-key="report-11-985"
                                onClick={(event) => ui.activate("report-11-985", event)}
                              >
                                <td data-native-key="report-11-986">
                                  {ui.text("report-11-987", "Hotels, hospitals & laundries")}
                                </td>
                                <td data-native-key="report-11-988">{ui.text("report-11-989", "18")}</td>
                              </tr>
                            )}
                            {ui.visible("report-11-990") && (
                              <tr
                                data-native-key="report-11-990"
                                onClick={(event) => ui.activate("report-11-990", event)}
                              >
                                <td data-native-key="report-11-991">
                                  {ui.text("report-11-992", "Asphalt / hot mix plants")}
                                </td>
                                <td data-native-key="report-11-993">{ui.text("report-11-994", "5")}</td>
                              </tr>
                            )}
                            {ui.visible("report-11-995") && (
                              <tr
                                data-native-key="report-11-995"
                                onClick={(event) => ui.activate("report-11-995", event)}
                              >
                                <td data-native-key="report-11-996">
                                  {ui.text("report-11-997", "Agro processing (rice, spices, tea, seeds)")}
                                </td>
                                <td data-native-key="report-11-998">{ui.text("report-11-999", "4")}</td>
                              </tr>
                            )}
                            {ui.visible("report-11-1000") && (
                              <tr
                                data-native-key="report-11-1000"
                                onClick={(event) => ui.activate("report-11-1000", event)}
                              >
                                <td data-native-key="report-11-1001">
                                  {ui.text("report-11-1002", "Chemicals, dyes & paints")}
                                </td>
                                <td data-native-key="report-11-1003">{ui.text("report-11-1004", "3")}</td>
                              </tr>
                            )}
                            {ui.visible("report-11-1005") && (
                              <tr
                                data-native-key="report-11-1005"
                                onClick={(event) => ui.activate("report-11-1005", event)}
                              >
                                <td data-native-key="report-11-1006">
                                  {ui.text("report-11-1007", "Pharma & bulk drugs")}
                                </td>
                                <td data-native-key="report-11-1008">{ui.text("report-11-1009", "3")}</td>
                              </tr>
                            )}
                            {ui.visible("report-11-1010") && (
                              <tr
                                data-native-key="report-11-1010"
                                onClick={(event) => ui.activate("report-11-1010", event)}
                              >
                                <td data-native-key="report-11-1011">
                                  {ui.text("report-11-1012", "Food processing")}
                                </td>
                                <td data-native-key="report-11-1013">{ui.text("report-11-1014", "3")}</td>
                              </tr>
                            )}
                            {ui.visible("report-11-1015") && (
                              <tr
                                data-native-key="report-11-1015"
                                onClick={(event) => ui.activate("report-11-1015", event)}
                              >
                                <td data-native-key="report-11-1016">
                                  {ui.text("report-11-1017", "Aluminium & non-ferrous")}
                                </td>
                                <td data-native-key="report-11-1018">{ui.text("report-11-1019", "2")}</td>
                              </tr>
                            )}
                            {ui.visible("report-11-1020") && (
                              <tr
                                data-native-key="report-11-1020"
                                onClick={(event) => ui.activate("report-11-1020", event)}
                              >
                                <td data-native-key="report-11-1021">
                                  {ui.text("report-11-1022", "Forging & heat treatment")}
                                </td>
                                <td data-native-key="report-11-1023">{ui.text("report-11-1024", "2")}</td>
                              </tr>
                            )}
                            {ui.visible("report-11-1025") && (
                              <tr
                                data-native-key="report-11-1025"
                                onClick={(event) => ui.activate("report-11-1025", event)}
                              >
                                <td data-native-key="report-11-1026">
                                  {ui.text("report-11-1027", "Other plant types")}
                                </td>
                                <td data-native-key="report-11-1028">{ui.text("report-11-1029", "13")}</td>
                              </tr>
                            )}
                          </>,
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
                {ui.text("report-11-1030", "\n  ")}
              </div>
              {ui.text("report-11-1031", "\n  ")}
              <div
                className={ui.className("report-11-1032", "rc-grid one")}
                data-rvd={""}
                style={{ display: "none" }}
                data-native-key="report-11-1032"
                onClick={(event) => ui.activate("report-11-1032", event)}
              >
                {ui.text("report-11-1033", "\n    ")}
                <div
                  className={ui.className("report-11-1034", "rc-card v11box")}
                  data-chart={"source"}
                  style={{}}
                  data-native-key="report-11-1034"
                  onClick={(event) => ui.activate("report-11-1034", event)}
                >
                  {ui.text("report-11-1035", "\n  ")}
                  <div
                    className={ui.className("report-11-1036", "rc-h v11h")}
                    aria-expanded={"true"}
                    tabIndex={"0"}
                    data-native-key="report-11-1036"
                    onClick={(event) => ui.fold("report-11-1036", event)}
                  >
                    <div data-native-key="report-11-1037">
                      <h4
                        data-native-key="report-11-1038"
                        onClick={(event) => ui.fold("report-11-1038", event)}
                      >
                        {ui.text("report-11-1039", "Leads by source")}
                        <span
                          className={ui.className("report-11-1040", "mk")}
                          data-native-key="report-11-1040"
                        >
                          {ui.text("report-11-1041", "4")}
                        </span>
                      </h4>
                      <div className={ui.className("report-11-1042", "sub")} data-native-key="report-11-1042">
                        {ui.text("report-11-1043", "Share of all leads created in the range")}
                      </div>
                    </div>
                    {ui.text("report-11-1044", "\n    ")}
                    <div
                      className={ui.className("report-11-1045", "rc-tools")}
                      data-native-key="report-11-1045"
                    >
                      <button
                        type={"button"}
                        data-view={"chart"}
                        className={ui.className("report-11-1046", "on")}
                        data-native-key="report-11-1046"
                        onClick={(event) => ui.activate("report-11-1046", event)}
                      >
                        {ui.text("report-11-1047", "Chart")}
                      </button>
                      <button
                        type={"button"}
                        data-view={"table"}
                        data-native-key="report-11-1048"
                        onClick={(event) => ui.activate("report-11-1048", event)}
                      >
                        {ui.text("report-11-1049", "Table")}
                      </button>
                      <button
                        type={"button"}
                        data-csv={""}
                        title={"Download this chart's data as CSV"}
                        data-native-key="report-11-1050"
                        onClick={(event) => ui.activate("report-11-1050", event)}
                      >
                        {ui.text("report-11-1051", "CSV")}
                      </button>
                    </div>
                    <button
                      type={"button"}
                      className={ui.className("report-11-1052", "v11chev")}
                      aria-label={"Fold or open this box"}
                      tabIndex={"-1"}
                      data-native-key="report-11-1052"
                      onClick={(event) => ui.activate("report-11-1052", event)}
                    ></button>
                  </div>
                  {ui.text("report-11-1053", "\n  ")}
                  <div className={ui.className("report-11-1054", "rc-plot")} data-native-key="report-11-1054">
                    <div
                      className={ui.className("report-11-1055", "rc-legend")}
                      data-native-key="report-11-1055"
                    >
                      <span data-native-key="report-11-1056">
                        <i style={{ background: "#2a78d6" }} data-native-key="report-11-1057"></i>
                        {ui.text("report-11-1058", "Tender / award list · 12")}
                      </span>
                      <span data-native-key="report-11-1059">
                        <i style={{ background: "#eb6834" }} data-native-key="report-11-1060"></i>
                        {ui.text("report-11-1061", "Referral · 19")}
                      </span>
                      <span data-native-key="report-11-1062">
                        <i style={{ background: "#1baf7a" }} data-native-key="report-11-1063"></i>
                        {ui.text("report-11-1064", "Cold outreach · 13")}
                      </span>
                      <span data-native-key="report-11-1065">
                        <i style={{ background: "#eda100" }} data-native-key="report-11-1066"></i>
                        {ui.text("report-11-1067", "Website / inbound · 6")}
                      </span>
                      <span data-native-key="report-11-1068">
                        <i style={{ background: "#8a847c" }} data-native-key="report-11-1069"></i>
                        {ui.text("report-11-1070", "Other · 3")}
                      </span>
                    </div>
                    <svg
                      viewBox={"0 0 1000 62"}
                      width={"100%"}
                      role={"img"}
                      style={{ display: "block", overflow: "visible", fontFamily: "var(--font-body)" }}
                      data-native-key="report-11-1071"
                      onClick={(event) => ui.activate("report-11-1071", event)}
                    >
                      <g
                        className={ui.className("report-11-1072", "mk")}
                        tabIndex={"0"}
                        data-tv={"12 leads · 23 %"}
                        data-tn={"of leads created"}
                        data-tt={"Tender / award list"}
                        data-tc={"#2a78d6"}
                        data-native-key="report-11-1072"
                        onClick={(event) => ui.activate("report-11-1072", event)}
                      >
                        <rect
                          x={"0"}
                          y={"10"}
                          width={"224.41509433962264"}
                          height={"30"}
                          rx={"3"}
                          fill={"#2a78d6"}
                          data-native-key="report-11-1073"
                        ></rect>
                        <text
                          x={"112.20754716981132"}
                          y={"30"}
                          fontSize={"11"}
                          fill={"#fff"}
                          textAnchor={"middle"}
                          fontWeight={"700"}
                          data-native-key="report-11-1074"
                        >
                          {ui.text("report-11-1075", "23 %")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-11-1076", "mk")}
                        tabIndex={"0"}
                        data-tv={"19 leads · 36 %"}
                        data-tn={"of leads created"}
                        data-tt={"Referral"}
                        data-tc={"#eb6834"}
                        data-native-key="report-11-1076"
                        onClick={(event) => ui.activate("report-11-1076", event)}
                      >
                        <rect
                          x={"226.41509433962264"}
                          y={"10"}
                          width={"356.49056603773585"}
                          height={"30"}
                          rx={"3"}
                          fill={"#eb6834"}
                          data-native-key="report-11-1077"
                        ></rect>
                        <text
                          x={"404.66037735849056"}
                          y={"30"}
                          fontSize={"11"}
                          fill={"#fff"}
                          textAnchor={"middle"}
                          fontWeight={"700"}
                          data-native-key="report-11-1078"
                        >
                          {ui.text("report-11-1079", "36 %")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-11-1080", "mk")}
                        tabIndex={"0"}
                        data-tv={"13 leads · 25 %"}
                        data-tn={"of leads created"}
                        data-tt={"Cold outreach"}
                        data-tc={"#1baf7a"}
                        data-native-key="report-11-1080"
                        onClick={(event) => ui.activate("report-11-1080", event)}
                      >
                        <rect
                          x={"584.9056603773585"}
                          y={"10"}
                          width={"243.28301886792454"}
                          height={"30"}
                          rx={"3"}
                          fill={"#1baf7a"}
                          data-native-key="report-11-1081"
                        ></rect>
                        <text
                          x={"706.5471698113207"}
                          y={"30"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"700"}
                          data-native-key="report-11-1082"
                        >
                          {ui.text("report-11-1083", "25 %")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-11-1084", "mk")}
                        tabIndex={"0"}
                        data-tv={"6 leads · 11 %"}
                        data-tn={"of leads created"}
                        data-tt={"Website / inbound"}
                        data-tc={"#eda100"}
                        data-native-key="report-11-1084"
                        onClick={(event) => ui.activate("report-11-1084", event)}
                      >
                        <rect
                          x={"830.188679245283"}
                          y={"10"}
                          width={"111.20754716981132"}
                          height={"30"}
                          rx={"3"}
                          fill={"#eda100"}
                          data-native-key="report-11-1085"
                        ></rect>
                        <text
                          x={"885.7924528301886"}
                          y={"30"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"700"}
                          data-native-key="report-11-1086"
                        >
                          {ui.text("report-11-1087", "11 %")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-11-1088", "mk")}
                        tabIndex={"0"}
                        data-tv={"3 leads · 6 %"}
                        data-tn={"of leads created"}
                        data-tt={"Other"}
                        data-tc={"#8a847c"}
                        data-native-key="report-11-1088"
                        onClick={(event) => ui.activate("report-11-1088", event)}
                      >
                        <rect
                          x={"943.3962264150942"}
                          y={"10"}
                          width={"56.60377358490566"}
                          height={"30"}
                          rx={"3"}
                          fill={"#8a847c"}
                          data-native-key="report-11-1089"
                        ></rect>
                        <text
                          x={"971.6981132075471"}
                          y={"30"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"700"}
                          data-native-key="report-11-1090"
                        >
                          {ui.text("report-11-1091", "6 %")}
                        </text>
                      </g>
                      <text
                        x={"0"}
                        y={"56"}
                        fontSize={"10"}
                        fill={"#8A847C"}
                        textAnchor={"start"}
                        data-native-key="report-11-1092"
                      >
                        {ui.text("report-11-1093", "0 %")}
                      </text>
                      <text
                        x={"1000"}
                        y={"56"}
                        fontSize={"10"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="report-11-1094"
                      >
                        {ui.text("report-11-1095", "100 %")}
                      </text>
                    </svg>
                  </div>
                  <div
                    className={ui.className("report-11-1096", "rc-table")}
                    hidden={true}
                    data-native-key="report-11-1096"
                  >
                    <table data-native-key="report-11-1097">
                      <thead data-native-key="report-11-1098">
                        <tr
                          data-native-key="report-11-1099"
                          onClick={(event) => ui.activate("report-11-1099", event)}
                        >
                          <th
                            className={ui.className("report-11-1100", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Lead source"}
                            aria-sort={"none"}
                            data-native-key="report-11-1100"
                            onClick={(event) => ui.activate("report-11-1100", event)}
                          >
                            {ui.text("report-11-1101", "Lead source")}
                          </th>
                          <th
                            className={ui.className("report-11-1102", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Leads"}
                            aria-sort={"none"}
                            data-native-key="report-11-1102"
                            onClick={(event) => ui.activate("report-11-1102", event)}
                          >
                            {ui.text("report-11-1103", "Leads")}
                          </th>
                          <th
                            className={ui.className("report-11-1104", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Share"}
                            aria-sort={"none"}
                            data-native-key="report-11-1104"
                            onClick={(event) => ui.activate("report-11-1104", event)}
                          >
                            {ui.text("report-11-1105", "Share")}
                          </th>
                        </tr>
                      </thead>
                      <tbody data-native-key="report-11-1106">
                        {ui.rows(
                          "report-11-1106",
                          <>
                            {ui.visible("report-11-1107") && (
                              <tr
                                data-native-key="report-11-1107"
                                onClick={(event) => ui.activate("report-11-1107", event)}
                              >
                                <td data-native-key="report-11-1108">
                                  {ui.text("report-11-1109", "Tender / award list")}
                                </td>
                                <td data-native-key="report-11-1110">{ui.text("report-11-1111", "12")}</td>
                                <td data-native-key="report-11-1112">{ui.text("report-11-1113", "23 %")}</td>
                              </tr>
                            )}
                            {ui.visible("report-11-1114") && (
                              <tr
                                data-native-key="report-11-1114"
                                onClick={(event) => ui.activate("report-11-1114", event)}
                              >
                                <td data-native-key="report-11-1115">
                                  {ui.text("report-11-1116", "Referral")}
                                </td>
                                <td data-native-key="report-11-1117">{ui.text("report-11-1118", "19")}</td>
                                <td data-native-key="report-11-1119">{ui.text("report-11-1120", "36 %")}</td>
                              </tr>
                            )}
                            {ui.visible("report-11-1121") && (
                              <tr
                                data-native-key="report-11-1121"
                                onClick={(event) => ui.activate("report-11-1121", event)}
                              >
                                <td data-native-key="report-11-1122">
                                  {ui.text("report-11-1123", "Cold outreach")}
                                </td>
                                <td data-native-key="report-11-1124">{ui.text("report-11-1125", "13")}</td>
                                <td data-native-key="report-11-1126">{ui.text("report-11-1127", "25 %")}</td>
                              </tr>
                            )}
                            {ui.visible("report-11-1128") && (
                              <tr
                                data-native-key="report-11-1128"
                                onClick={(event) => ui.activate("report-11-1128", event)}
                              >
                                <td data-native-key="report-11-1129">
                                  {ui.text("report-11-1130", "Website / inbound")}
                                </td>
                                <td data-native-key="report-11-1131">{ui.text("report-11-1132", "6")}</td>
                                <td data-native-key="report-11-1133">{ui.text("report-11-1134", "11 %")}</td>
                              </tr>
                            )}
                            {ui.visible("report-11-1135") && (
                              <tr
                                data-native-key="report-11-1135"
                                onClick={(event) => ui.activate("report-11-1135", event)}
                              >
                                <td data-native-key="report-11-1136">{ui.text("report-11-1137", "Other")}</td>
                                <td data-native-key="report-11-1138">{ui.text("report-11-1139", "3")}</td>
                                <td data-native-key="report-11-1140">{ui.text("report-11-1141", "6 %")}</td>
                              </tr>
                            )}
                          </>,
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
                {ui.text("report-11-1142", "\n  ")}
              </div>
              {ui.text("report-11-1143", "\n\n  ")}
              <div
                className={ui.className("report-11-1144", "rc-sec v11box")}
                data-rvd={""}
                style={{ display: "none" }}
                data-native-key="report-11-1144"
                onClick={(event) => ui.activate("report-11-1144", event)}
              >
                <h3
                  className={ui.className("report-11-1145", "v11h")}
                  aria-expanded={"true"}
                  tabIndex={"0"}
                  data-native-key="report-11-1145"
                  onClick={(event) => ui.fold("report-11-1145", event)}
                >
                  {ui.text("report-11-1146", "Savings & impact")}
                  <button
                    type={"button"}
                    className={ui.className("report-11-1147", "v11chev")}
                    aria-label={"Fold or open this box"}
                    tabIndex={"-1"}
                    data-native-key="report-11-1147"
                    onClick={(event) => ui.activate("report-11-1147", event)}
                  ></button>
                </h3>
                <span data-native-key="report-11-1148">
                  {ui.text("report-11-1149", "What the pipeline is worth to the customer")}
                </span>
              </div>
              {ui.text("report-11-1150", "\n  ")}
              <div
                className={ui.className("report-11-1151", "rc-grid")}
                data-rvd={""}
                style={{ display: "none" }}
                data-native-key="report-11-1151"
                onClick={(event) => ui.activate("report-11-1151", event)}
              >
                {ui.text("report-11-1152", "\n    ")}
                <div
                  className={ui.className("report-11-1153", "rc-card v11box")}
                  data-chart={"saveStage"}
                  style={{}}
                  data-native-key="report-11-1153"
                  onClick={(event) => ui.activate("report-11-1153", event)}
                >
                  {ui.text("report-11-1154", "\n  ")}
                  <div
                    className={ui.className("report-11-1155", "rc-h v11h")}
                    aria-expanded={"true"}
                    tabIndex={"0"}
                    data-native-key="report-11-1155"
                    onClick={(event) => ui.fold("report-11-1155", event)}
                  >
                    <div data-native-key="report-11-1156">
                      <h4
                        data-native-key="report-11-1157"
                        onClick={(event) => ui.fold("report-11-1157", event)}
                      >
                        {ui.text("report-11-1158", "Customer saving by stage")}
                        <span
                          className={ui.className("report-11-1159", "mk")}
                          data-native-key="report-11-1159"
                        >
                          {ui.text("report-11-1160", "5")}
                        </span>
                      </h4>
                      <div className={ui.className("report-11-1161", "sub")} data-native-key="report-11-1161">
                        {ui.text(
                          "report-11-1162",
                          "Estimated saving on today's fuel bill, ₹ Cr per year — from the same estimate engine as the lead page",
                        )}
                      </div>
                    </div>
                    {ui.text("report-11-1163", "\n    ")}
                    <div
                      className={ui.className("report-11-1164", "rc-tools")}
                      data-native-key="report-11-1164"
                    >
                      <button
                        type={"button"}
                        data-view={"chart"}
                        className={ui.className("report-11-1165", "on")}
                        data-native-key="report-11-1165"
                        onClick={(event) => ui.activate("report-11-1165", event)}
                      >
                        {ui.text("report-11-1166", "Chart")}
                      </button>
                      <button
                        type={"button"}
                        data-view={"table"}
                        data-native-key="report-11-1167"
                        onClick={(event) => ui.activate("report-11-1167", event)}
                      >
                        {ui.text("report-11-1168", "Table")}
                      </button>
                      <button
                        type={"button"}
                        data-csv={""}
                        title={"Download this chart's data as CSV"}
                        data-native-key="report-11-1169"
                        onClick={(event) => ui.activate("report-11-1169", event)}
                      >
                        {ui.text("report-11-1170", "CSV")}
                      </button>
                    </div>
                    <button
                      type={"button"}
                      className={ui.className("report-11-1171", "v11chev")}
                      aria-label={"Fold or open this box"}
                      tabIndex={"-1"}
                      data-native-key="report-11-1171"
                      onClick={(event) => ui.activate("report-11-1171", event)}
                    ></button>
                  </div>
                  {ui.text("report-11-1172", "\n  ")}
                  <div className={ui.className("report-11-1173", "rc-plot")} data-native-key="report-11-1173">
                    <svg
                      viewBox={"0 0 560 224"}
                      width={"100%"}
                      role={"img"}
                      style={{ display: "block", overflow: "visible", fontFamily: "var(--font-body)" }}
                      data-native-key="report-11-1174"
                      onClick={(event) => ui.activate("report-11-1174", event)}
                    >
                      <line
                        x1={"40"}
                        x2={"550"}
                        y1={"198"}
                        y2={"198"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-11-1175"
                      ></line>
                      <text
                        x={"32"}
                        y={"202"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="report-11-1176"
                      >
                        {ui.text("report-11-1177", "0")}
                      </text>
                      <line
                        x1={"40"}
                        x2={"550"}
                        y1={"154"}
                        y2={"154"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-11-1178"
                      ></line>
                      <text
                        x={"32"}
                        y={"158"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="report-11-1179"
                      >
                        {ui.text("report-11-1180", "12.5")}
                      </text>
                      <line
                        x1={"40"}
                        x2={"550"}
                        y1={"110"}
                        y2={"110"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-11-1181"
                      ></line>
                      <text
                        x={"32"}
                        y={"114"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="report-11-1182"
                      >
                        {ui.text("report-11-1183", "25")}
                      </text>
                      <line
                        x1={"40"}
                        x2={"550"}
                        y1={"66"}
                        y2={"66"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-11-1184"
                      ></line>
                      <text
                        x={"32"}
                        y={"70"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="report-11-1185"
                      >
                        {ui.text("report-11-1186", "37.5")}
                      </text>
                      <line
                        x1={"40"}
                        x2={"550"}
                        y1={"22"}
                        y2={"22"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-11-1187"
                      ></line>
                      <text
                        x={"32"}
                        y={"26"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="report-11-1188"
                      >
                        {ui.text("report-11-1189", "50")}
                      </text>
                      <g
                        className={ui.className("report-11-1190", "mk")}
                        tabIndex={"0"}
                        data-tv={"2.79 Cr / yr"}
                        data-tn={"customer saving / year, leads created in the range"}
                        data-tt={"New"}
                        data-tc={"#86b59c"}
                        data-native-key="report-11-1190"
                        onClick={(event) => ui.activate("report-11-1190", event)}
                      >
                        <rect
                          x={"40"}
                          y={"22"}
                          width={"85"}
                          height={"202"}
                          fill={"transparent"}
                          data-native-key="report-11-1191"
                        ></rect>
                        <path
                          d={"M70.5 198v-5.8208a4 4 0 0 1 4 -4h16a4 4 0 0 1 4 4v5.8208z"}
                          fill={"#86b59c"}
                          data-native-key="report-11-1192"
                        ></path>
                      </g>
                      <text
                        x={"82.5"}
                        y={"216"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-11-1193"
                      >
                        {ui.text("report-11-1194", "New")}
                      </text>
                      <g
                        className={ui.className("report-11-1195", "mk")}
                        tabIndex={"0"}
                        data-tv={"3.97 Cr / yr"}
                        data-tn={"customer saving / year, leads created in the range"}
                        data-tt={"Contacted"}
                        data-tc={"#68a083"}
                        data-native-key="report-11-1195"
                        onClick={(event) => ui.activate("report-11-1195", event)}
                      >
                        <rect
                          x={"125"}
                          y={"22"}
                          width={"85"}
                          height={"202"}
                          fill={"transparent"}
                          data-native-key="report-11-1196"
                        ></rect>
                        <path
                          d={"M155.5 198v-9.9744a4 4 0 0 1 4 -4h16a4 4 0 0 1 4 4v9.9744z"}
                          fill={"#68a083"}
                          data-native-key="report-11-1197"
                        ></path>
                      </g>
                      <text
                        x={"167.5"}
                        y={"216"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-11-1198"
                      >
                        {ui.text("report-11-1199", "Contacted")}
                      </text>
                      <g
                        className={ui.className("report-11-1200", "mk")}
                        tabIndex={"0"}
                        data-tv={"1.27 Cr / yr"}
                        data-tn={"customer saving / year, leads created in the range"}
                        data-tt={"Qualified"}
                        data-tc={"#4a8a69"}
                        data-native-key="report-11-1200"
                        onClick={(event) => ui.activate("report-11-1200", event)}
                      >
                        <rect
                          x={"210"}
                          y={"22"}
                          width={"85"}
                          height={"202"}
                          fill={"transparent"}
                          data-native-key="report-11-1201"
                        ></rect>
                        <path
                          d={
                            "M240.5 198v-2.2352a2.2352 2.2352 0 0 1 2.2352 -2.2352h19.529600000000002a2.2352 2.2352 0 0 1 2.2352 2.2352v2.2352z"
                          }
                          fill={"#4a8a69"}
                          data-native-key="report-11-1202"
                        ></path>
                      </g>
                      <text
                        x={"252.5"}
                        y={"216"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-11-1203"
                      >
                        {ui.text("report-11-1204", "Qualified")}
                      </text>
                      <g
                        className={ui.className("report-11-1205", "mk")}
                        tabIndex={"0"}
                        data-tv={"10.29 Cr / yr"}
                        data-tn={"customer saving / year, leads created in the range"}
                        data-tt={"Site survey"}
                        data-tc={"#2f7051"}
                        data-native-key="report-11-1205"
                        onClick={(event) => ui.activate("report-11-1205", event)}
                      >
                        <rect
                          x={"295"}
                          y={"22"}
                          width={"85"}
                          height={"202"}
                          fill={"transparent"}
                          data-native-key="report-11-1206"
                        ></rect>
                        <path
                          d={"M325.5 198v-32.2208a4 4 0 0 1 4 -4h16a4 4 0 0 1 4 4v32.2208z"}
                          fill={"#2f7051"}
                          data-native-key="report-11-1207"
                        ></path>
                      </g>
                      <text
                        x={"337.5"}
                        y={"216"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-11-1208"
                      >
                        {ui.text("report-11-1209", "Site survey")}
                      </text>
                      <g
                        className={ui.className("report-11-1210", "mk")}
                        tabIndex={"0"}
                        data-tv={"40.56 Cr / yr"}
                        data-tn={"customer saving / year, leads created in the range"}
                        data-tt={"Proposal & neg."}
                        data-tc={"#1b5e3f"}
                        data-native-key="report-11-1210"
                        onClick={(event) => ui.activate("report-11-1210", event)}
                      >
                        <rect
                          x={"380"}
                          y={"22"}
                          width={"85"}
                          height={"202"}
                          fill={"transparent"}
                          data-native-key="report-11-1211"
                        ></rect>
                        <path
                          d={"M410.5 198v-138.7712a4 4 0 0 1 4 -4h16a4 4 0 0 1 4 4v138.7712z"}
                          fill={"#1b5e3f"}
                          data-native-key="report-11-1212"
                        ></path>
                      </g>
                      <text
                        x={"422.5"}
                        y={"49.22880000000001"}
                        fontSize={"11"}
                        fill={"#1F2421"}
                        textAnchor={"middle"}
                        fontWeight={"600"}
                        data-native-key="report-11-1213"
                      >
                        {ui.text("report-11-1214", "40.56")}
                      </text>
                      <text
                        x={"422.5"}
                        y={"216"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-11-1215"
                      >
                        {ui.text("report-11-1216", "Proposal & neg.")}
                      </text>
                      <g
                        className={ui.className("report-11-1217", "mk")}
                        tabIndex={"0"}
                        data-tv={"4.14 Cr / yr"}
                        data-tn={"customer saving / year, leads created in the range"}
                        data-tt={"Won"}
                        data-tc={"#0f3d27"}
                        data-native-key="report-11-1217"
                        onClick={(event) => ui.activate("report-11-1217", event)}
                      >
                        <rect
                          x={"465"}
                          y={"22"}
                          width={"85"}
                          height={"202"}
                          fill={"transparent"}
                          data-native-key="report-11-1218"
                        ></rect>
                        <path
                          d={
                            "M495.5 198v-10.572799999999999a4 4 0 0 1 4 -4h16a4 4 0 0 1 4 4v10.572799999999999z"
                          }
                          fill={"#0f3d27"}
                          data-native-key="report-11-1219"
                        ></path>
                      </g>
                      <text
                        x={"507.5"}
                        y={"177.4272"}
                        fontSize={"11"}
                        fill={"#1F2421"}
                        textAnchor={"middle"}
                        fontWeight={"600"}
                        data-native-key="report-11-1220"
                      >
                        {ui.text("report-11-1221", "4.14")}
                      </text>
                      <text
                        x={"507.5"}
                        y={"216"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-11-1222"
                      >
                        {ui.text("report-11-1223", "Won")}
                      </text>
                    </svg>
                  </div>
                  <div
                    className={ui.className("report-11-1224", "rc-table")}
                    hidden={true}
                    data-native-key="report-11-1224"
                  >
                    <table data-native-key="report-11-1225">
                      <thead data-native-key="report-11-1226">
                        <tr
                          data-native-key="report-11-1227"
                          onClick={(event) => ui.activate("report-11-1227", event)}
                        >
                          <th
                            className={ui.className("report-11-1228", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Stage today"}
                            aria-sort={"none"}
                            data-native-key="report-11-1228"
                            onClick={(event) => ui.activate("report-11-1228", event)}
                          >
                            {ui.text("report-11-1229", "Stage today")}
                          </th>
                          <th
                            className={ui.className("report-11-1230", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Saving ₹ Cr / year"}
                            aria-sort={"none"}
                            data-native-key="report-11-1230"
                            onClick={(event) => ui.activate("report-11-1230", event)}
                          >
                            {ui.text("report-11-1231", "Saving ₹ Cr / year")}
                          </th>
                        </tr>
                      </thead>
                      <tbody data-native-key="report-11-1232">
                        {ui.rows(
                          "report-11-1232",
                          <>
                            {ui.visible("report-11-1233") && (
                              <tr
                                data-native-key="report-11-1233"
                                onClick={(event) => ui.activate("report-11-1233", event)}
                              >
                                <td data-native-key="report-11-1234">{ui.text("report-11-1235", "New")}</td>
                                <td data-native-key="report-11-1236">
                                  {ui.text("report-11-1237", "2.79 Cr / yr")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-11-1238") && (
                              <tr
                                data-native-key="report-11-1238"
                                onClick={(event) => ui.activate("report-11-1238", event)}
                              >
                                <td data-native-key="report-11-1239">
                                  {ui.text("report-11-1240", "Contacted")}
                                </td>
                                <td data-native-key="report-11-1241">
                                  {ui.text("report-11-1242", "3.97 Cr / yr")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-11-1243") && (
                              <tr
                                data-native-key="report-11-1243"
                                onClick={(event) => ui.activate("report-11-1243", event)}
                              >
                                <td data-native-key="report-11-1244">
                                  {ui.text("report-11-1245", "Qualified")}
                                </td>
                                <td data-native-key="report-11-1246">
                                  {ui.text("report-11-1247", "1.27 Cr / yr")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-11-1248") && (
                              <tr
                                data-native-key="report-11-1248"
                                onClick={(event) => ui.activate("report-11-1248", event)}
                              >
                                <td data-native-key="report-11-1249">
                                  {ui.text("report-11-1250", "Site survey")}
                                </td>
                                <td data-native-key="report-11-1251">
                                  {ui.text("report-11-1252", "10.29 Cr / yr")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-11-1253") && (
                              <tr
                                data-native-key="report-11-1253"
                                onClick={(event) => ui.activate("report-11-1253", event)}
                              >
                                <td data-native-key="report-11-1254">
                                  {ui.text("report-11-1255", "Proposal & neg.")}
                                </td>
                                <td data-native-key="report-11-1256">
                                  {ui.text("report-11-1257", "40.56 Cr / yr")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-11-1258") && (
                              <tr
                                data-native-key="report-11-1258"
                                onClick={(event) => ui.activate("report-11-1258", event)}
                              >
                                <td data-native-key="report-11-1259">{ui.text("report-11-1260", "Won")}</td>
                                <td data-native-key="report-11-1261">
                                  {ui.text("report-11-1262", "4.14 Cr / yr")}
                                </td>
                              </tr>
                            )}
                          </>,
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
                {ui.text("report-11-1263", "\n    ")}
                <div
                  className={ui.className("report-11-1264", "rc-card v11box")}
                  data-chart={"lpg"}
                  style={{}}
                  data-native-key="report-11-1264"
                  onClick={(event) => ui.activate("report-11-1264", event)}
                >
                  {ui.text("report-11-1265", "\n  ")}
                  <div
                    className={ui.className("report-11-1266", "rc-h v11h")}
                    aria-expanded={"true"}
                    tabIndex={"0"}
                    data-native-key="report-11-1266"
                    onClick={(event) => ui.fold("report-11-1266", event)}
                  >
                    <div data-native-key="report-11-1267">
                      <h4
                        data-native-key="report-11-1268"
                        onClick={(event) => ui.fold("report-11-1268", event)}
                      >
                        {ui.text("report-11-1269", "LPG volume committed by won leads")}
                        <span
                          className={ui.className("report-11-1270", "mk")}
                          data-native-key="report-11-1270"
                        >
                          {ui.text("report-11-1271", "5")}
                        </span>
                      </h4>
                      <div className={ui.className("report-11-1272", "sub")} data-native-key="report-11-1272">
                        {ui.text(
                          "report-11-1273",
                          "Cumulative, tonnes per month · industrial bulk and retail cylinders",
                        )}
                      </div>
                    </div>
                    {ui.text("report-11-1274", "\n    ")}
                    <div
                      className={ui.className("report-11-1275", "rc-tools")}
                      data-native-key="report-11-1275"
                    >
                      <button
                        type={"button"}
                        data-view={"chart"}
                        className={ui.className("report-11-1276", "on")}
                        data-native-key="report-11-1276"
                        onClick={(event) => ui.activate("report-11-1276", event)}
                      >
                        {ui.text("report-11-1277", "Chart")}
                      </button>
                      <button
                        type={"button"}
                        data-view={"table"}
                        data-native-key="report-11-1278"
                        onClick={(event) => ui.activate("report-11-1278", event)}
                      >
                        {ui.text("report-11-1279", "Table")}
                      </button>
                      <button
                        type={"button"}
                        data-csv={""}
                        title={"Download this chart's data as CSV"}
                        data-native-key="report-11-1280"
                        onClick={(event) => ui.activate("report-11-1280", event)}
                      >
                        {ui.text("report-11-1281", "CSV")}
                      </button>
                    </div>
                    <button
                      type={"button"}
                      className={ui.className("report-11-1282", "v11chev")}
                      aria-label={"Fold or open this box"}
                      tabIndex={"-1"}
                      data-native-key="report-11-1282"
                      onClick={(event) => ui.activate("report-11-1282", event)}
                    ></button>
                  </div>
                  {ui.text("report-11-1283", "\n  ")}
                  <div className={ui.className("report-11-1284", "rc-plot")} data-native-key="report-11-1284">
                    <svg
                      viewBox={"0 0 560 236"}
                      width={"100%"}
                      role={"img"}
                      style={{ display: "block", overflow: "visible", fontFamily: "var(--font-body)" }}
                      data-native-key="report-11-1285"
                      onClick={(event) => ui.activate("report-11-1285", event)}
                    >
                      <line
                        x1={"38"}
                        x2={"502"}
                        y1={"208"}
                        y2={"208"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-11-1286"
                      ></line>
                      <text
                        x={"30"}
                        y={"212"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="report-11-1287"
                      >
                        {ui.text("report-11-1288", "0")}
                      </text>
                      <line
                        x1={"38"}
                        x2={"502"}
                        y1={"159.5"}
                        y2={"159.5"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-11-1289"
                      ></line>
                      <text
                        x={"30"}
                        y={"163.5"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="report-11-1290"
                      >
                        {ui.text("report-11-1291", "125")}
                      </text>
                      <line
                        x1={"38"}
                        x2={"502"}
                        y1={"111"}
                        y2={"111"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-11-1292"
                      ></line>
                      <text
                        x={"30"}
                        y={"115"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="report-11-1293"
                      >
                        {ui.text("report-11-1294", "250")}
                      </text>
                      <line
                        x1={"38"}
                        x2={"502"}
                        y1={"62.5"}
                        y2={"62.5"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-11-1295"
                      ></line>
                      <text
                        x={"30"}
                        y={"66.5"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="report-11-1296"
                      >
                        {ui.text("report-11-1297", "375")}
                      </text>
                      <line
                        x1={"38"}
                        x2={"502"}
                        y1={"14"}
                        y2={"14"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-11-1298"
                      ></line>
                      <text
                        x={"30"}
                        y={"18"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="report-11-1299"
                      >
                        {ui.text("report-11-1300", "500")}
                      </text>
                      <text
                        x={"38"}
                        y={"228"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-11-1301"
                      >
                        {ui.text("report-11-1302", "Jun 26")}
                      </text>
                      <text
                        x={"130.8"}
                        y={"228"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-11-1303"
                      >
                        {ui.text("report-11-1304", "Jul 26")}
                      </text>
                      <text
                        x={"223.6"}
                        y={"228"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-11-1305"
                      >
                        {ui.text("report-11-1306", "Aug 26")}
                      </text>
                      <text
                        x={"316.4"}
                        y={"228"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-11-1307"
                      >
                        {ui.text("report-11-1308", "Sep 26")}
                      </text>
                      <text
                        x={"409.2"}
                        y={"228"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-11-1309"
                      >
                        {ui.text("report-11-1310", "Oct 26")}
                      </text>
                      <text
                        x={"502"}
                        y={"228"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-11-1311"
                      >
                        {ui.text("report-11-1312", "Nov 26")}
                      </text>
                      <polygon
                        points={
                          "38,208 38,208 130.8,176.96 223.6,95.48 316.4,94.3548 409.2,93.152 502,93.152 502,208"
                        }
                        fill={"#1B5E3F"}
                        opacity={".1"}
                        data-native-key="report-11-1313"
                      ></polygon>
                      <polyline
                        points={"38,208 130.8,176.96 223.6,95.48 316.4,94.3548 409.2,93.152 502,93.152"}
                        fill={"none"}
                        stroke={"#1B5E3F"}
                        strokeWidth={"2"}
                        strokeLinejoin={"round"}
                        strokeLinecap={"round"}
                        data-native-key="report-11-1314"
                      ></polyline>
                      <circle
                        cx={"502"}
                        cy={"93.152"}
                        r={"4"}
                        fill={"#1B5E3F"}
                        stroke={"#FFFFFF"}
                        strokeWidth={"2"}
                        data-native-key="report-11-1315"
                      ></circle>
                      <text
                        x={"511"}
                        y={"97.152"}
                        fontSize={"11"}
                        fill={"#1F2421"}
                        textAnchor={"start"}
                        fontWeight={"600"}
                        data-native-key="report-11-1316"
                      >
                        {ui.text("report-11-1317", "296")}
                      </text>
                      <line
                        className={ui.className("report-11-1318", "xh")}
                        x1={"0"}
                        x2={"0"}
                        y1={"14"}
                        y2={"208"}
                        stroke={"#8A847C"}
                        strokeWidth={"1"}
                        style={{ display: "none" }}
                        data-native-key="report-11-1318"
                      ></line>
                      <g
                        className={ui.className("report-11-1319", "xd")}
                        data-native-key="report-11-1319"
                      ></g>
                      <rect
                        className={ui.className("report-11-1320", "xhit")}
                        x={"38"}
                        y={"14"}
                        width={"464"}
                        height={"194"}
                        fill={"transparent"}
                        data-native-key="report-11-1320"
                      ></rect>
                    </svg>
                  </div>
                  <div
                    className={ui.className("report-11-1321", "rc-table")}
                    hidden={true}
                    data-native-key="report-11-1321"
                  >
                    <table data-native-key="report-11-1322">
                      <thead data-native-key="report-11-1323">
                        <tr
                          data-native-key="report-11-1324"
                          onClick={(event) => ui.activate("report-11-1324", event)}
                        >
                          <th
                            className={ui.className("report-11-1325", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Month"}
                            aria-sort={"none"}
                            data-native-key="report-11-1325"
                            onClick={(event) => ui.activate("report-11-1325", event)}
                          >
                            {ui.text("report-11-1326", "Month")}
                          </th>
                          <th
                            className={ui.className("report-11-1327", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Committed LPG, tonnes / month (cumulative)"}
                            aria-sort={"none"}
                            data-native-key="report-11-1327"
                            onClick={(event) => ui.activate("report-11-1327", event)}
                          >
                            {ui.text("report-11-1328", "Committed LPG, tonnes / month (cumulative)")}
                          </th>
                        </tr>
                      </thead>
                      <tbody data-native-key="report-11-1329">
                        {ui.rows(
                          "report-11-1329",
                          <>
                            {ui.visible("report-11-1330") && (
                              <tr
                                data-native-key="report-11-1330"
                                onClick={(event) => ui.activate("report-11-1330", event)}
                              >
                                <td data-native-key="report-11-1331">
                                  {ui.text("report-11-1332", "Jun 26")}
                                </td>
                                <td data-native-key="report-11-1333">{ui.text("report-11-1334", "0")}</td>
                              </tr>
                            )}
                            {ui.visible("report-11-1335") && (
                              <tr
                                data-native-key="report-11-1335"
                                onClick={(event) => ui.activate("report-11-1335", event)}
                              >
                                <td data-native-key="report-11-1336">
                                  {ui.text("report-11-1337", "Jul 26")}
                                </td>
                                <td data-native-key="report-11-1338">{ui.text("report-11-1339", "80")}</td>
                              </tr>
                            )}
                            {ui.visible("report-11-1340") && (
                              <tr
                                data-native-key="report-11-1340"
                                onClick={(event) => ui.activate("report-11-1340", event)}
                              >
                                <td data-native-key="report-11-1341">
                                  {ui.text("report-11-1342", "Aug 26")}
                                </td>
                                <td data-native-key="report-11-1343">{ui.text("report-11-1344", "290")}</td>
                              </tr>
                            )}
                            {ui.visible("report-11-1345") && (
                              <tr
                                data-native-key="report-11-1345"
                                onClick={(event) => ui.activate("report-11-1345", event)}
                              >
                                <td data-native-key="report-11-1346">
                                  {ui.text("report-11-1347", "Sep 26")}
                                </td>
                                <td data-native-key="report-11-1348">{ui.text("report-11-1349", "292.9")}</td>
                              </tr>
                            )}
                            {ui.visible("report-11-1350") && (
                              <tr
                                data-native-key="report-11-1350"
                                onClick={(event) => ui.activate("report-11-1350", event)}
                              >
                                <td data-native-key="report-11-1351">
                                  {ui.text("report-11-1352", "Oct 26")}
                                </td>
                                <td data-native-key="report-11-1353">{ui.text("report-11-1354", "296")}</td>
                              </tr>
                            )}
                            {ui.visible("report-11-1355") && (
                              <tr
                                data-native-key="report-11-1355"
                                onClick={(event) => ui.activate("report-11-1355", event)}
                              >
                                <td data-native-key="report-11-1356">
                                  {ui.text("report-11-1357", "Nov 26")}
                                </td>
                                <td data-native-key="report-11-1358">{ui.text("report-11-1359", "296")}</td>
                              </tr>
                            )}
                          </>,
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
                {ui.text("report-11-1360", "\n  ")}
              </div>
              <div
                className={ui.className("report-11-1361", "card v7pbr")}
                data-rvd={""}
                style={{ display: "none" }}
                data-native-key="report-11-1361"
                onClick={(event) => ui.activate("report-11-1361", event)}
              >
                <div
                  className={ui.className("report-11-1362", "rc-h")}
                  data-native-key="report-11-1362"
                  onClick={(event) => ui.fold("report-11-1362", event)}
                >
                  <div data-native-key="report-11-1363">
                    <h4
                      data-native-key="report-11-1364"
                      onClick={(event) => ui.fold("report-11-1364", event)}
                    >
                      {ui.text("report-11-1365", "Price basis used by these reports")}
                      <span className={ui.className("report-11-1366", "mk")} data-native-key="report-11-1366">
                        {ui.text("report-11-1367", "5")}
                      </span>
                    </h4>
                    <div className={ui.className("report-11-1368", "sub")} data-native-key="report-11-1368">
                      {ui.text(
                        "report-11-1369",
                        "Savings, scores and estimates for each month use the prices recorded in Priority parameters for that month — never today’s price applied backwards. A change in the middle of a month applies from its date.",
                      )}
                    </div>
                  </div>
                  <div
                    className={ui.className("report-11-1370", "rc-tools")}
                    data-native-key="report-11-1370"
                  >
                    <button
                      type={"button"}
                      className={ui.className("report-11-1371", "v7pbgo")}
                      data-native-key="report-11-1371"
                      onClick={(event) => ui.activate("report-11-1371", event)}
                    >
                      {ui.text("report-11-1372", "Open price history")}
                    </button>
                  </div>
                </div>
                <div className={ui.className("report-11-1373", "tablewrap")} data-native-key="report-11-1373">
                  <table className={ui.className("report-11-1374", "v7pbt")} data-native-key="report-11-1374">
                    <thead data-native-key="report-11-1375">
                      <tr
                        data-native-key="report-11-1376"
                        onClick={(event) => ui.activate("report-11-1376", event)}
                      >
                        <th
                          className={ui.className("report-11-1377", "gs-h")}
                          tabIndex={"0"}
                          title={"Sort by Month"}
                          aria-sort={"none"}
                          data-native-key="report-11-1377"
                          onClick={(event) => ui.activate("report-11-1377", event)}
                        >
                          {ui.text("report-11-1378", "Month")}
                        </th>
                        <th
                          className={ui.className("report-11-1379", "r gs-h")}
                          tabIndex={"0"}
                          title={"Sort by LPG ₹/kg"}
                          aria-sort={"none"}
                          data-native-key="report-11-1379"
                          onClick={(event) => ui.activate("report-11-1379", event)}
                        >
                          {ui.text("report-11-1380", "LPG ₹/kg")}
                        </th>
                        <th
                          style={{ width: "28%" }}
                          data-native-key="report-11-1381"
                          onClick={(event) => ui.activate("report-11-1381", event)}
                        ></th>
                        <th
                          className={ui.className("report-11-1382", "r gs-h")}
                          tabIndex={"0"}
                          title={"Sort by LDO ₹/L"}
                          aria-sort={"none"}
                          data-native-key="report-11-1382"
                          onClick={(event) => ui.activate("report-11-1382", event)}
                        >
                          {ui.text("report-11-1383", "LDO ₹/L")}
                        </th>
                        <th
                          className={ui.className("report-11-1384", "r gs-h")}
                          tabIndex={"0"}
                          title={"Sort by FO ₹/L"}
                          aria-sort={"none"}
                          data-native-key="report-11-1384"
                          onClick={(event) => ui.activate("report-11-1384", event)}
                        >
                          {ui.text("report-11-1385", "FO ₹/L")}
                        </th>
                        <th
                          className={ui.className("report-11-1386", "r gs-h")}
                          tabIndex={"0"}
                          title={"Sort by HSD ₹/L"}
                          aria-sort={"none"}
                          data-native-key="report-11-1386"
                          onClick={(event) => ui.activate("report-11-1386", event)}
                        >
                          {ui.text("report-11-1387", "HSD ₹/L")}
                        </th>
                        <th
                          className={ui.className("report-11-1388", "gs-h")}
                          tabIndex={"0"}
                          title={"Sort by Records"}
                          aria-sort={"none"}
                          data-native-key="report-11-1388"
                          onClick={(event) => ui.activate("report-11-1388", event)}
                        >
                          {ui.text("report-11-1389", "Records")}
                        </th>
                      </tr>
                    </thead>
                    <tbody data-native-key="report-11-1390">
                      {ui.rows(
                        "report-11-1390",
                        <>
                          {ui.visible("report-11-1391") && (
                            <tr
                              data-native-key="report-11-1391"
                              onClick={(event) => ui.activate("report-11-1391", event)}
                            >
                              <td
                                className={ui.className("report-11-1392", "nowrap")}
                                data-native-key="report-11-1392"
                              >
                                <b data-native-key="report-11-1393">
                                  {ui.text("report-11-1394", "Jul-2026")}
                                </b>
                              </td>
                              <td
                                className={ui.className("report-11-1395", "r mono")}
                                data-native-key="report-11-1395"
                              >
                                {ui.text("report-11-1396", "128.40")}
                              </td>
                              <td data-native-key="report-11-1397">
                                <span
                                  className={ui.className("report-11-1398", "v7bar")}
                                  style={{ width: "23%" }}
                                  data-native-key="report-11-1398"
                                ></span>
                              </td>
                              <td
                                className={ui.className("report-11-1399", "r mono")}
                                data-native-key="report-11-1399"
                              >
                                {ui.text("report-11-1400", "104.50")}
                              </td>
                              <td
                                className={ui.className("report-11-1401", "r mono")}
                                data-native-key="report-11-1401"
                              >
                                {ui.text("report-11-1402", "71.20")}
                              </td>
                              <td
                                className={ui.className("report-11-1403", "r mono")}
                                data-native-key="report-11-1403"
                              >
                                {ui.text("report-11-1404", "94.10")}
                              </td>
                              <td data-native-key="report-11-1405">
                                {ui.text("report-11-1406", "1 record")}
                              </td>
                            </tr>
                          )}
                          {ui.visible("report-11-1407") && (
                            <tr
                              data-native-key="report-11-1407"
                              onClick={(event) => ui.activate("report-11-1407", event)}
                            >
                              <td
                                className={ui.className("report-11-1408", "nowrap")}
                                data-native-key="report-11-1408"
                              >
                                <b data-native-key="report-11-1409">
                                  {ui.text("report-11-1410", "Aug-2026")}
                                </b>
                              </td>
                              <td
                                className={ui.className("report-11-1411", "r mono")}
                                data-native-key="report-11-1411"
                              >
                                {ui.text("report-11-1412", "130.15")}
                              </td>
                              <td data-native-key="report-11-1413">
                                <span
                                  className={ui.className("report-11-1414", "v7bar")}
                                  style={{ width: "43%" }}
                                  data-native-key="report-11-1414"
                                ></span>
                              </td>
                              <td
                                className={ui.className("report-11-1415", "r mono")}
                                data-native-key="report-11-1415"
                              >
                                {ui.text("report-11-1416", "105.80")}
                              </td>
                              <td
                                className={ui.className("report-11-1417", "r mono")}
                                data-native-key="report-11-1417"
                              >
                                {ui.text("report-11-1418", "72.00")}
                              </td>
                              <td
                                className={ui.className("report-11-1419", "r mono")}
                                data-native-key="report-11-1419"
                              >
                                {ui.text("report-11-1420", "94.60")}
                              </td>
                              <td data-native-key="report-11-1421">
                                {ui.text("report-11-1422", "1 record")}
                              </td>
                            </tr>
                          )}
                          {ui.visible("report-11-1423") && (
                            <tr
                              data-native-key="report-11-1423"
                              onClick={(event) => ui.activate("report-11-1423", event)}
                            >
                              <td
                                className={ui.className("report-11-1424", "nowrap")}
                                data-native-key="report-11-1424"
                              >
                                <b data-native-key="report-11-1425">
                                  {ui.text("report-11-1426", "Sep-2026")}
                                </b>
                              </td>
                              <td
                                className={ui.className("report-11-1427", "r mono")}
                                data-native-key="report-11-1427"
                              >
                                {ui.text("report-11-1428", "133.63")}
                              </td>
                              <td data-native-key="report-11-1429">
                                <span
                                  className={ui.className("report-11-1430", "v7bar")}
                                  style={{ width: "83%" }}
                                  data-native-key="report-11-1430"
                                ></span>
                              </td>
                              <td
                                className={ui.className("report-11-1431", "r mono")}
                                data-native-key="report-11-1431"
                              >
                                {ui.text("report-11-1432", "107.00")}
                              </td>
                              <td
                                className={ui.className("report-11-1433", "r mono")}
                                data-native-key="report-11-1433"
                              >
                                {ui.text("report-11-1434", "73.30")}
                              </td>
                              <td
                                className={ui.className("report-11-1435", "r mono")}
                                data-native-key="report-11-1435"
                              >
                                {ui.text("report-11-1436", "95.65")}
                              </td>
                              <td data-native-key="report-11-1437">
                                {ui.text("report-11-1438", "1 record")}
                              </td>
                            </tr>
                          )}
                          {ui.visible("report-11-1439") && (
                            <tr
                              data-native-key="report-11-1439"
                              onClick={(event) => ui.activate("report-11-1439", event)}
                            >
                              <td
                                className={ui.className("report-11-1440", "nowrap")}
                                data-native-key="report-11-1440"
                              >
                                <b data-native-key="report-11-1441">
                                  {ui.text("report-11-1442", "Oct-2026")}
                                </b>
                              </td>
                              <td
                                className={ui.className("report-11-1443", "r mono")}
                                data-native-key="report-11-1443"
                              >
                                {ui.text("report-11-1444", "135.10")}
                              </td>
                              <td data-native-key="report-11-1445">
                                <span
                                  className={ui.className("report-11-1446", "v7bar")}
                                  style={{ width: "100%" }}
                                  data-native-key="report-11-1446"
                                ></span>
                              </td>
                              <td
                                className={ui.className("report-11-1447", "r mono")}
                                data-native-key="report-11-1447"
                              >
                                {ui.text("report-11-1448", "108.20")}
                              </td>
                              <td
                                className={ui.className("report-11-1449", "r mono")}
                                data-native-key="report-11-1449"
                              >
                                {ui.text("report-11-1450", "73.90")}
                              </td>
                              <td
                                className={ui.className("report-11-1451", "r mono")}
                                data-native-key="report-11-1451"
                              >
                                {ui.text("report-11-1452", "96.10")}
                              </td>
                              <td data-native-key="report-11-1453">
                                {ui.text("report-11-1454", "1 record")}
                              </td>
                            </tr>
                          )}
                          {ui.visible("report-11-1455") && (
                            <tr
                              data-native-key="report-11-1455"
                              onClick={(event) => ui.activate("report-11-1455", event)}
                            >
                              <td
                                className={ui.className("report-11-1456", "nowrap")}
                                data-native-key="report-11-1456"
                              >
                                <b data-native-key="report-11-1457">
                                  {ui.text("report-11-1458", "Nov-2026")}
                                </b>
                              </td>
                              <td
                                className={ui.className("report-11-1459", "r mono")}
                                data-native-key="report-11-1459"
                              >
                                {ui.text("report-11-1460", "131.85")}
                              </td>
                              <td data-native-key="report-11-1461">
                                <span
                                  className={ui.className("report-11-1462", "v7bar")}
                                  style={{ width: "63%" }}
                                  data-native-key="report-11-1462"
                                ></span>
                              </td>
                              <td
                                className={ui.className("report-11-1463", "r mono")}
                                data-native-key="report-11-1463"
                              >
                                <s
                                  className={ui.className("report-11-1464", "muted")}
                                  data-native-key="report-11-1464"
                                >
                                  {ui.text("report-11-1465", "109.00")}
                                </s>
                                {ui.text("report-11-1466", " 111.50")}
                              </td>
                              <td
                                className={ui.className("report-11-1467", "r mono")}
                                data-native-key="report-11-1467"
                              >
                                {ui.text("report-11-1468", "74.40")}
                              </td>
                              <td
                                className={ui.className("report-11-1469", "r mono")}
                                data-native-key="report-11-1469"
                              >
                                {ui.text("report-11-1470", "96.40")}
                              </td>
                              <td data-native-key="report-11-1471">
                                {ui.text("report-11-1472", "2 records ")}
                                <span
                                  className={ui.className("report-11-1473", "pill warn")}
                                  data-native-key="report-11-1473"
                                >
                                  {ui.text("report-11-1474", "changed 16-Nov")}
                                </span>
                              </td>
                            </tr>
                          )}
                          {ui.visible("report-11-1475") && (
                            <tr
                              data-native-key="report-11-1475"
                              onClick={(event) => ui.activate("report-11-1475", event)}
                            >
                              <td
                                className={ui.className("report-11-1476", "nowrap")}
                                data-native-key="report-11-1476"
                              >
                                <b data-native-key="report-11-1477">
                                  {ui.text("report-11-1478", "Dec-2026")}
                                </b>
                              </td>
                              <td
                                className={ui.className("report-11-1479", "r mono")}
                                data-native-key="report-11-1479"
                              >
                                {ui.text("report-11-1480", "129.70")}
                              </td>
                              <td data-native-key="report-11-1481">
                                <span
                                  className={ui.className("report-11-1482", "v7bar")}
                                  style={{ width: "38%" }}
                                  data-native-key="report-11-1482"
                                ></span>
                              </td>
                              <td
                                className={ui.className("report-11-1483", "r mono")}
                                data-native-key="report-11-1483"
                              >
                                {ui.text("report-11-1484", "111.50")}
                              </td>
                              <td
                                className={ui.className("report-11-1485", "r mono")}
                                data-native-key="report-11-1485"
                              >
                                {ui.text("report-11-1486", "74.80")}
                              </td>
                              <td
                                className={ui.className("report-11-1487", "r mono")}
                                data-native-key="report-11-1487"
                              >
                                {ui.text("report-11-1488", "96.90")}
                              </td>
                              <td data-native-key="report-11-1489">
                                {ui.text("report-11-1490", "1 record")}
                              </td>
                            </tr>
                          )}
                        </>,
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
              {ui.text("report-11-1491", "\n\n  ")}
              <div
                className={ui.className("report-11-1492", "rc-sec v11box")}
                data-rvd={""}
                style={{ display: "none" }}
                data-native-key="report-11-1492"
                onClick={(event) => ui.activate("report-11-1492", event)}
              >
                <h3
                  className={ui.className("report-11-1493", "v11h")}
                  aria-expanded={"true"}
                  tabIndex={"0"}
                  data-native-key="report-11-1493"
                  onClick={(event) => ui.fold("report-11-1493", event)}
                >
                  {ui.text("report-11-1494", "Field activity")}
                  <button
                    type={"button"}
                    className={ui.className("report-11-1495", "v11chev")}
                    aria-label={"Fold or open this box"}
                    tabIndex={"-1"}
                    data-native-key="report-11-1495"
                    onClick={(event) => ui.activate("report-11-1495", event)}
                  ></button>
                </h3>
                <span data-native-key="report-11-1496">
                  {ui.text("report-11-1497", "Site visits from check-in / check-out")}
                </span>
              </div>
              {ui.text("report-11-1498", "\n  ")}
              <div
                className={ui.className("report-11-1499", "rc-grid")}
                data-rvd={""}
                style={{ display: "none" }}
                data-native-key="report-11-1499"
                onClick={(event) => ui.activate("report-11-1499", event)}
              >
                {ui.text("report-11-1500", "\n    ")}
                <div
                  className={ui.className("report-11-1501", "rc-card v11box")}
                  data-chart={"visits"}
                  style={{}}
                  data-native-key="report-11-1501"
                  onClick={(event) => ui.activate("report-11-1501", event)}
                >
                  {ui.text("report-11-1502", "\n  ")}
                  <div
                    className={ui.className("report-11-1503", "rc-h v11h")}
                    aria-expanded={"true"}
                    tabIndex={"0"}
                    data-native-key="report-11-1503"
                    onClick={(event) => ui.fold("report-11-1503", event)}
                  >
                    <div data-native-key="report-11-1504">
                      <h4
                        data-native-key="report-11-1505"
                        onClick={(event) => ui.fold("report-11-1505", event)}
                      >
                        {ui.text("report-11-1506", "Visits per month")}
                        <span
                          className={ui.className("report-11-1507", "mk")}
                          data-native-key="report-11-1507"
                        >
                          {ui.text("report-11-1508", "6")}
                        </span>
                      </h4>
                      <div className={ui.className("report-11-1509", "sub")} data-native-key="report-11-1509">
                        {ui.text(
                          "report-11-1510",
                          "Site visits and online meetings recorded in Field Activity",
                        )}
                      </div>
                    </div>
                    {ui.text("report-11-1511", "\n    ")}
                    <div
                      className={ui.className("report-11-1512", "rc-tools")}
                      data-native-key="report-11-1512"
                    >
                      <button
                        type={"button"}
                        data-view={"chart"}
                        className={ui.className("report-11-1513", "on")}
                        data-native-key="report-11-1513"
                        onClick={(event) => ui.activate("report-11-1513", event)}
                      >
                        {ui.text("report-11-1514", "Chart")}
                      </button>
                      <button
                        type={"button"}
                        data-view={"table"}
                        data-native-key="report-11-1515"
                        onClick={(event) => ui.activate("report-11-1515", event)}
                      >
                        {ui.text("report-11-1516", "Table")}
                      </button>
                      <button
                        type={"button"}
                        data-csv={""}
                        title={"Download this chart's data as CSV"}
                        data-native-key="report-11-1517"
                        onClick={(event) => ui.activate("report-11-1517", event)}
                      >
                        {ui.text("report-11-1518", "CSV")}
                      </button>
                    </div>
                    <button
                      type={"button"}
                      className={ui.className("report-11-1519", "v11chev")}
                      aria-label={"Fold or open this box"}
                      tabIndex={"-1"}
                      data-native-key="report-11-1519"
                      onClick={(event) => ui.activate("report-11-1519", event)}
                    ></button>
                  </div>
                  {ui.text("report-11-1520", "\n  ")}
                  <div className={ui.className("report-11-1521", "rc-plot")} data-native-key="report-11-1521">
                    <svg
                      viewBox={"0 0 560 224"}
                      width={"100%"}
                      role={"img"}
                      style={{ display: "block", overflow: "visible", fontFamily: "var(--font-body)" }}
                      data-native-key="report-11-1522"
                      onClick={(event) => ui.activate("report-11-1522", event)}
                    >
                      <line
                        x1={"40"}
                        x2={"550"}
                        y1={"198"}
                        y2={"198"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-11-1523"
                      ></line>
                      <text
                        x={"32"}
                        y={"202"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="report-11-1524"
                      >
                        {ui.text("report-11-1525", "0")}
                      </text>
                      <line
                        x1={"40"}
                        x2={"550"}
                        y1={"154"}
                        y2={"154"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-11-1526"
                      ></line>
                      <text
                        x={"32"}
                        y={"158"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="report-11-1527"
                      >
                        {ui.text("report-11-1528", "250")}
                      </text>
                      <line
                        x1={"40"}
                        x2={"550"}
                        y1={"110"}
                        y2={"110"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-11-1529"
                      ></line>
                      <text
                        x={"32"}
                        y={"114"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="report-11-1530"
                      >
                        {ui.text("report-11-1531", "500")}
                      </text>
                      <line
                        x1={"40"}
                        x2={"550"}
                        y1={"66"}
                        y2={"66"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-11-1532"
                      ></line>
                      <text
                        x={"32"}
                        y={"70"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="report-11-1533"
                      >
                        {ui.text("report-11-1534", "750")}
                      </text>
                      <line
                        x1={"40"}
                        x2={"550"}
                        y1={"22"}
                        y2={"22"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-11-1535"
                      ></line>
                      <text
                        x={"32"}
                        y={"26"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="report-11-1536"
                      >
                        {ui.text("report-11-1537", "1,000")}
                      </text>
                      <g
                        className={ui.className("report-11-1538", "mk")}
                        tabIndex={"0"}
                        data-tv={"471"}
                        data-tn={"visits recorded in Field Activity"}
                        data-tt={"Jun 26"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-11-1538"
                        onClick={(event) => ui.activate("report-11-1538", event)}
                      >
                        <rect
                          x={"40"}
                          y={"22"}
                          width={"85"}
                          height={"202"}
                          fill={"transparent"}
                          data-native-key="report-11-1539"
                        ></rect>
                        <path
                          d={"M70.5 198v-78.896a4 4 0 0 1 4 -4h16a4 4 0 0 1 4 4v78.896z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-11-1540"
                        ></path>
                      </g>
                      <text
                        x={"82.5"}
                        y={"216"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-11-1541"
                      >
                        {ui.text("report-11-1542", "Jun 26")}
                      </text>
                      <g
                        className={ui.className("report-11-1543", "mk")}
                        tabIndex={"0"}
                        data-tv={"495"}
                        data-tn={"visits recorded in Field Activity"}
                        data-tt={"Jul 26"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-11-1543"
                        onClick={(event) => ui.activate("report-11-1543", event)}
                      >
                        <rect
                          x={"125"}
                          y={"22"}
                          width={"85"}
                          height={"202"}
                          fill={"transparent"}
                          data-native-key="report-11-1544"
                        ></rect>
                        <path
                          d={"M155.5 198v-83.12a4 4 0 0 1 4 -4h16a4 4 0 0 1 4 4v83.12z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-11-1545"
                        ></path>
                      </g>
                      <text
                        x={"167.5"}
                        y={"104.88"}
                        fontSize={"11"}
                        fill={"#1F2421"}
                        textAnchor={"middle"}
                        fontWeight={"600"}
                        data-native-key="report-11-1546"
                      >
                        {ui.text("report-11-1547", "495")}
                      </text>
                      <text
                        x={"167.5"}
                        y={"216"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-11-1548"
                      >
                        {ui.text("report-11-1549", "Jul 26")}
                      </text>
                      <g
                        className={ui.className("report-11-1550", "mk")}
                        tabIndex={"0"}
                        data-tv={"478"}
                        data-tn={"visits recorded in Field Activity"}
                        data-tt={"Aug 26"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-11-1550"
                        onClick={(event) => ui.activate("report-11-1550", event)}
                      >
                        <rect
                          x={"210"}
                          y={"22"}
                          width={"85"}
                          height={"202"}
                          fill={"transparent"}
                          data-native-key="report-11-1551"
                        ></rect>
                        <path
                          d={"M240.5 198v-80.128a4 4 0 0 1 4 -4h16a4 4 0 0 1 4 4v80.128z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-11-1552"
                        ></path>
                      </g>
                      <text
                        x={"252.5"}
                        y={"216"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-11-1553"
                      >
                        {ui.text("report-11-1554", "Aug 26")}
                      </text>
                      <g
                        className={ui.className("report-11-1555", "mk")}
                        tabIndex={"0"}
                        data-tv={"471"}
                        data-tn={"visits recorded in Field Activity"}
                        data-tt={"Sep 26"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-11-1555"
                        onClick={(event) => ui.activate("report-11-1555", event)}
                      >
                        <rect
                          x={"295"}
                          y={"22"}
                          width={"85"}
                          height={"202"}
                          fill={"transparent"}
                          data-native-key="report-11-1556"
                        ></rect>
                        <path
                          d={"M325.5 198v-78.896a4 4 0 0 1 4 -4h16a4 4 0 0 1 4 4v78.896z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-11-1557"
                        ></path>
                      </g>
                      <text
                        x={"337.5"}
                        y={"216"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-11-1558"
                      >
                        {ui.text("report-11-1559", "Sep 26")}
                      </text>
                      <g
                        className={ui.className("report-11-1560", "mk")}
                        tabIndex={"0"}
                        data-tv={"474"}
                        data-tn={"visits recorded in Field Activity"}
                        data-tt={"Oct 26"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-11-1560"
                        onClick={(event) => ui.activate("report-11-1560", event)}
                      >
                        <rect
                          x={"380"}
                          y={"22"}
                          width={"85"}
                          height={"202"}
                          fill={"transparent"}
                          data-native-key="report-11-1561"
                        ></rect>
                        <path
                          d={
                            "M410.5 198v-79.42399999999999a4 4 0 0 1 4 -4h16a4 4 0 0 1 4 4v79.42399999999999z"
                          }
                          fill={"#1B5E3F"}
                          data-native-key="report-11-1562"
                        ></path>
                      </g>
                      <text
                        x={"422.5"}
                        y={"216"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-11-1563"
                      >
                        {ui.text("report-11-1564", "Oct 26")}
                      </text>
                      <g
                        className={ui.className("report-11-1565", "mk")}
                        tabIndex={"0"}
                        data-tv={"457"}
                        data-tn={"visits recorded in Field Activity"}
                        data-tt={"Nov 26"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-11-1565"
                        onClick={(event) => ui.activate("report-11-1565", event)}
                      >
                        <rect
                          x={"465"}
                          y={"22"}
                          width={"85"}
                          height={"202"}
                          fill={"transparent"}
                          data-native-key="report-11-1566"
                        ></rect>
                        <path
                          d={"M495.5 198v-76.432a4 4 0 0 1 4 -4h16a4 4 0 0 1 4 4v76.432z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-11-1567"
                        ></path>
                      </g>
                      <text
                        x={"507.5"}
                        y={"111.568"}
                        fontSize={"11"}
                        fill={"#1F2421"}
                        textAnchor={"middle"}
                        fontWeight={"600"}
                        data-native-key="report-11-1568"
                      >
                        {ui.text("report-11-1569", "457")}
                      </text>
                      <text
                        x={"507.5"}
                        y={"216"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-11-1570"
                      >
                        {ui.text("report-11-1571", "Nov 26")}
                      </text>
                    </svg>
                  </div>
                  <div
                    className={ui.className("report-11-1572", "rc-table")}
                    hidden={true}
                    data-native-key="report-11-1572"
                  >
                    <table data-native-key="report-11-1573">
                      <thead data-native-key="report-11-1574">
                        <tr
                          data-native-key="report-11-1575"
                          onClick={(event) => ui.activate("report-11-1575", event)}
                        >
                          <th
                            className={ui.className("report-11-1576", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Month"}
                            aria-sort={"none"}
                            data-native-key="report-11-1576"
                            onClick={(event) => ui.activate("report-11-1576", event)}
                          >
                            {ui.text("report-11-1577", "Month")}
                          </th>
                          <th
                            className={ui.className("report-11-1578", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Visits"}
                            aria-sort={"none"}
                            data-native-key="report-11-1578"
                            onClick={(event) => ui.activate("report-11-1578", event)}
                          >
                            {ui.text("report-11-1579", "Visits")}
                          </th>
                        </tr>
                      </thead>
                      <tbody data-native-key="report-11-1580">
                        {ui.rows(
                          "report-11-1580",
                          <>
                            {ui.visible("report-11-1581") && (
                              <tr
                                data-native-key="report-11-1581"
                                onClick={(event) => ui.activate("report-11-1581", event)}
                              >
                                <td data-native-key="report-11-1582">
                                  {ui.text("report-11-1583", "Jun 26")}
                                </td>
                                <td data-native-key="report-11-1584">{ui.text("report-11-1585", "471")}</td>
                              </tr>
                            )}
                            {ui.visible("report-11-1586") && (
                              <tr
                                data-native-key="report-11-1586"
                                onClick={(event) => ui.activate("report-11-1586", event)}
                              >
                                <td data-native-key="report-11-1587">
                                  {ui.text("report-11-1588", "Jul 26")}
                                </td>
                                <td data-native-key="report-11-1589">{ui.text("report-11-1590", "495")}</td>
                              </tr>
                            )}
                            {ui.visible("report-11-1591") && (
                              <tr
                                data-native-key="report-11-1591"
                                onClick={(event) => ui.activate("report-11-1591", event)}
                              >
                                <td data-native-key="report-11-1592">
                                  {ui.text("report-11-1593", "Aug 26")}
                                </td>
                                <td data-native-key="report-11-1594">{ui.text("report-11-1595", "478")}</td>
                              </tr>
                            )}
                            {ui.visible("report-11-1596") && (
                              <tr
                                data-native-key="report-11-1596"
                                onClick={(event) => ui.activate("report-11-1596", event)}
                              >
                                <td data-native-key="report-11-1597">
                                  {ui.text("report-11-1598", "Sep 26")}
                                </td>
                                <td data-native-key="report-11-1599">{ui.text("report-11-1600", "471")}</td>
                              </tr>
                            )}
                            {ui.visible("report-11-1601") && (
                              <tr
                                data-native-key="report-11-1601"
                                onClick={(event) => ui.activate("report-11-1601", event)}
                              >
                                <td data-native-key="report-11-1602">
                                  {ui.text("report-11-1603", "Oct 26")}
                                </td>
                                <td data-native-key="report-11-1604">{ui.text("report-11-1605", "474")}</td>
                              </tr>
                            )}
                            {ui.visible("report-11-1606") && (
                              <tr
                                data-native-key="report-11-1606"
                                onClick={(event) => ui.activate("report-11-1606", event)}
                              >
                                <td data-native-key="report-11-1607">
                                  {ui.text("report-11-1608", "Nov 26")}
                                </td>
                                <td data-native-key="report-11-1609">{ui.text("report-11-1610", "457")}</td>
                              </tr>
                            )}
                          </>,
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
                {ui.text("report-11-1611", "\n    ")}
                <div
                  className={ui.className("report-11-1612", "rc-card v11box")}
                  data-chart={"outcome"}
                  style={{}}
                  data-native-key="report-11-1612"
                  onClick={(event) => ui.activate("report-11-1612", event)}
                >
                  {ui.text("report-11-1613", "\n  ")}
                  <div
                    className={ui.className("report-11-1614", "rc-h v11h")}
                    aria-expanded={"true"}
                    tabIndex={"0"}
                    data-native-key="report-11-1614"
                    onClick={(event) => ui.fold("report-11-1614", event)}
                  >
                    <div data-native-key="report-11-1615">
                      <h4
                        data-native-key="report-11-1616"
                        onClick={(event) => ui.fold("report-11-1616", event)}
                      >
                        {ui.text("report-11-1617", "Visit outcomes")}
                        <span
                          className={ui.className("report-11-1618", "mk")}
                          data-native-key="report-11-1618"
                        >
                          {ui.text("report-11-1619", "6")}
                        </span>
                      </h4>
                      <div className={ui.className("report-11-1620", "sub")} data-native-key="report-11-1620">
                        {ui.text("report-11-1621", "What engineers recorded at check-out")}
                      </div>
                    </div>
                    {ui.text("report-11-1622", "\n    ")}
                    <div
                      className={ui.className("report-11-1623", "rc-tools")}
                      data-native-key="report-11-1623"
                    >
                      <button
                        type={"button"}
                        data-view={"chart"}
                        className={ui.className("report-11-1624", "on")}
                        data-native-key="report-11-1624"
                        onClick={(event) => ui.activate("report-11-1624", event)}
                      >
                        {ui.text("report-11-1625", "Chart")}
                      </button>
                      <button
                        type={"button"}
                        data-view={"table"}
                        data-native-key="report-11-1626"
                        onClick={(event) => ui.activate("report-11-1626", event)}
                      >
                        {ui.text("report-11-1627", "Table")}
                      </button>
                      <button
                        type={"button"}
                        data-csv={""}
                        title={"Download this chart's data as CSV"}
                        data-native-key="report-11-1628"
                        onClick={(event) => ui.activate("report-11-1628", event)}
                      >
                        {ui.text("report-11-1629", "CSV")}
                      </button>
                    </div>
                    <button
                      type={"button"}
                      className={ui.className("report-11-1630", "v11chev")}
                      aria-label={"Fold or open this box"}
                      tabIndex={"-1"}
                      data-native-key="report-11-1630"
                      onClick={(event) => ui.activate("report-11-1630", event)}
                    ></button>
                  </div>
                  {ui.text("report-11-1631", "\n  ")}
                  <div className={ui.className("report-11-1632", "rc-plot")} data-native-key="report-11-1632">
                    <svg
                      viewBox={"0 0 560 336"}
                      width={"100%"}
                      role={"img"}
                      style={{ display: "block", overflow: "visible", fontFamily: "var(--font-body)" }}
                      data-native-key="report-11-1633"
                      onClick={(event) => ui.activate("report-11-1633", event)}
                    >
                      <g
                        className={ui.className("report-11-1634", "mk")}
                        tabIndex={"0"}
                        data-tv={"667"}
                        data-tn={"visits in the range"}
                        data-tt={"Refill / order booked"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-11-1634"
                        onClick={(event) => ui.activate("report-11-1634", event)}
                      >
                        <rect
                          x={"0"}
                          y={"3"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-11-1635"
                        ></rect>
                        <text
                          x={"0"}
                          y={"20"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-11-1636"
                        >
                          {ui.text("report-11-1637", "Refill / order booked")}
                        </text>
                        <path
                          d={"M160 6h206.77200000000002a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-206.77200000000002z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-11-1638"
                        ></path>
                        <text
                          x={"378.77200000000005"}
                          y={"20"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-11-1639"
                        >
                          {ui.text("report-11-1640", "667")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-11-1641", "mk")}
                        tabIndex={"0"}
                        data-tv={"569"}
                        data-tn={"visits in the range"}
                        data-tt={"Follow-up fixed"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-11-1641"
                        onClick={(event) => ui.activate("report-11-1641", event)}
                      >
                        <rect
                          x={"0"}
                          y={"33"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-11-1642"
                        ></rect>
                        <text
                          x={"0"}
                          y={"50"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-11-1643"
                        >
                          {ui.text("report-11-1644", "Follow-up fixed")}
                        </text>
                        <path
                          d={
                            "M160 36h175.80399999999997a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-175.80399999999997z"
                          }
                          fill={"#1B5E3F"}
                          data-native-key="report-11-1645"
                        ></path>
                        <text
                          x={"347.804"}
                          y={"50"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-11-1646"
                        >
                          {ui.text("report-11-1647", "569")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-11-1648", "mk")}
                        tabIndex={"0"}
                        data-tv={"430"}
                        data-tn={"visits in the range"}
                        data-tt={"Service check done"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-11-1648"
                        onClick={(event) => ui.activate("report-11-1648", event)}
                      >
                        <rect
                          x={"0"}
                          y={"63"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-11-1649"
                        ></rect>
                        <text
                          x={"0"}
                          y={"80"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-11-1650"
                        >
                          {ui.text("report-11-1651", "Service check done")}
                        </text>
                        <path
                          d={"M160 66h131.88a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-131.88z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-11-1652"
                        ></path>
                        <text
                          x={"303.88"}
                          y={"80"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-11-1653"
                        >
                          {ui.text("report-11-1654", "430")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-11-1655", "mk")}
                        tabIndex={"0"}
                        data-tv={"249"}
                        data-tn={"visits in the range"}
                        data-tt={"Interested"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-11-1655"
                        onClick={(event) => ui.activate("report-11-1655", event)}
                      >
                        <rect
                          x={"0"}
                          y={"93"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-11-1656"
                        ></rect>
                        <text
                          x={"0"}
                          y={"110"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-11-1657"
                        >
                          {ui.text("report-11-1658", "Interested")}
                        </text>
                        <path
                          d={"M160 96h74.684a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-74.684z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-11-1659"
                        ></path>
                        <text
                          x={"246.684"}
                          y={"110"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-11-1660"
                        >
                          {ui.text("report-11-1661", "249")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-11-1662", "mk")}
                        tabIndex={"0"}
                        data-tv={"243"}
                        data-tn={"visits in the range"}
                        data-tt={"Decision maker away"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-11-1662"
                        onClick={(event) => ui.activate("report-11-1662", event)}
                      >
                        <rect
                          x={"0"}
                          y={"123"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-11-1663"
                        ></rect>
                        <text
                          x={"0"}
                          y={"140"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-11-1664"
                        >
                          {ui.text("report-11-1665", "Decision maker away")}
                        </text>
                        <path
                          d={"M160 126h72.788a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-72.788z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-11-1666"
                        ></path>
                        <text
                          x={"244.788"}
                          y={"140"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-11-1667"
                        >
                          {ui.text("report-11-1668", "243")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-11-1669", "mk")}
                        tabIndex={"0"}
                        data-tv={"190"}
                        data-tn={"visits in the range"}
                        data-tt={"Complaint noted"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-11-1669"
                        onClick={(event) => ui.activate("report-11-1669", event)}
                      >
                        <rect
                          x={"0"}
                          y={"153"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-11-1670"
                        ></rect>
                        <text
                          x={"0"}
                          y={"170"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-11-1671"
                        >
                          {ui.text("report-11-1672", "Complaint noted")}
                        </text>
                        <path
                          d={"M160 156h56.04a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-56.04z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-11-1673"
                        ></path>
                        <text
                          x={"228.04"}
                          y={"170"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-11-1674"
                        >
                          {ui.text("report-11-1675", "190")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-11-1676", "mk")}
                        tabIndex={"0"}
                        data-tv={"159"}
                        data-tn={"visits in the range"}
                        data-tt={"Not interested"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-11-1676"
                        onClick={(event) => ui.activate("report-11-1676", event)}
                      >
                        <rect
                          x={"0"}
                          y={"183"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-11-1677"
                        ></rect>
                        <text
                          x={"0"}
                          y={"200"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-11-1678"
                        >
                          {ui.text("report-11-1679", "Not interested")}
                        </text>
                        <path
                          d={"M160 186h46.244a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-46.244z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-11-1680"
                        ></path>
                        <text
                          x={"218.244"}
                          y={"200"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-11-1681"
                        >
                          {ui.text("report-11-1682", "159")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-11-1683", "mk")}
                        tabIndex={"0"}
                        data-tv={"131"}
                        data-tn={"visits in the range"}
                        data-tt={"Asked for proposal"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-11-1683"
                        onClick={(event) => ui.activate("report-11-1683", event)}
                      >
                        <rect
                          x={"0"}
                          y={"213"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-11-1684"
                        ></rect>
                        <text
                          x={"0"}
                          y={"230"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-11-1685"
                        >
                          {ui.text("report-11-1686", "Asked for proposal")}
                        </text>
                        <path
                          d={"M160 216h37.396a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-37.396z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-11-1687"
                        ></path>
                        <text
                          x={"209.39600000000002"}
                          y={"230"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-11-1688"
                        >
                          {ui.text("report-11-1689", "131")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-11-1690", "mk")}
                        tabIndex={"0"}
                        data-tv={"95"}
                        data-tn={"visits in the range"}
                        data-tt={"Quote shared"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-11-1690"
                        onClick={(event) => ui.activate("report-11-1690", event)}
                      >
                        <rect
                          x={"0"}
                          y={"243"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-11-1691"
                        ></rect>
                        <text
                          x={"0"}
                          y={"260"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-11-1692"
                        >
                          {ui.text("report-11-1693", "Quote shared")}
                        </text>
                        <path
                          d={"M160 246h26.02a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-26.02z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-11-1694"
                        ></path>
                        <text
                          x={"198.02"}
                          y={"260"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-11-1695"
                        >
                          {ui.text("report-11-1696", "95")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-11-1697", "mk")}
                        tabIndex={"0"}
                        data-tv={"90"}
                        data-tn={"visits in the range"}
                        data-tt={"Trial agreed"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-11-1697"
                        onClick={(event) => ui.activate("report-11-1697", event)}
                      >
                        <rect
                          x={"0"}
                          y={"273"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-11-1698"
                        ></rect>
                        <text
                          x={"0"}
                          y={"290"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-11-1699"
                        >
                          {ui.text("report-11-1700", "Trial agreed")}
                        </text>
                        <path
                          d={
                            "M160 276h24.439999999999998a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-24.439999999999998z"
                          }
                          fill={"#1B5E3F"}
                          data-native-key="report-11-1701"
                        ></path>
                        <text
                          x={"196.44"}
                          y={"290"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-11-1702"
                        >
                          {ui.text("report-11-1703", "90")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-11-1704", "mk")}
                        tabIndex={"0"}
                        data-tv={"23"}
                        data-tn={"visits in the range"}
                        data-tt={"Price negotiated"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-11-1704"
                        onClick={(event) => ui.activate("report-11-1704", event)}
                      >
                        <rect
                          x={"0"}
                          y={"303"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-11-1705"
                        ></rect>
                        <text
                          x={"0"}
                          y={"320"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-11-1706"
                        >
                          {ui.text("report-11-1707", "Price negotiated")}
                        </text>
                        <path
                          d={
                            "M160 306h3.634a3.634 3.634 0 0 1 3.634 3.634v10.732a3.634 3.634 0 0 1 -3.634 3.634h-3.634z"
                          }
                          fill={"#1B5E3F"}
                          data-native-key="report-11-1708"
                        ></path>
                        <text
                          x={"175.268"}
                          y={"320"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-11-1709"
                        >
                          {ui.text("report-11-1710", "23")}
                        </text>
                      </g>
                    </svg>
                  </div>
                  <div
                    className={ui.className("report-11-1711", "rc-table")}
                    hidden={true}
                    data-native-key="report-11-1711"
                  >
                    <table data-native-key="report-11-1712">
                      <thead data-native-key="report-11-1713">
                        <tr
                          data-native-key="report-11-1714"
                          onClick={(event) => ui.activate("report-11-1714", event)}
                        >
                          <th
                            className={ui.className("report-11-1715", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Visit outcome"}
                            aria-sort={"none"}
                            data-native-key="report-11-1715"
                            onClick={(event) => ui.activate("report-11-1715", event)}
                          >
                            {ui.text("report-11-1716", "Visit outcome")}
                          </th>
                          <th
                            className={ui.className("report-11-1717", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Visits"}
                            aria-sort={"none"}
                            data-native-key="report-11-1717"
                            onClick={(event) => ui.activate("report-11-1717", event)}
                          >
                            {ui.text("report-11-1718", "Visits")}
                          </th>
                        </tr>
                      </thead>
                      <tbody data-native-key="report-11-1719">
                        {ui.rows(
                          "report-11-1719",
                          <>
                            {ui.visible("report-11-1720") && (
                              <tr
                                data-native-key="report-11-1720"
                                onClick={(event) => ui.activate("report-11-1720", event)}
                              >
                                <td data-native-key="report-11-1721">
                                  {ui.text("report-11-1722", "Refill / order booked")}
                                </td>
                                <td data-native-key="report-11-1723">{ui.text("report-11-1724", "667")}</td>
                              </tr>
                            )}
                            {ui.visible("report-11-1725") && (
                              <tr
                                data-native-key="report-11-1725"
                                onClick={(event) => ui.activate("report-11-1725", event)}
                              >
                                <td data-native-key="report-11-1726">
                                  {ui.text("report-11-1727", "Follow-up fixed")}
                                </td>
                                <td data-native-key="report-11-1728">{ui.text("report-11-1729", "569")}</td>
                              </tr>
                            )}
                            {ui.visible("report-11-1730") && (
                              <tr
                                data-native-key="report-11-1730"
                                onClick={(event) => ui.activate("report-11-1730", event)}
                              >
                                <td data-native-key="report-11-1731">
                                  {ui.text("report-11-1732", "Service check done")}
                                </td>
                                <td data-native-key="report-11-1733">{ui.text("report-11-1734", "430")}</td>
                              </tr>
                            )}
                            {ui.visible("report-11-1735") && (
                              <tr
                                data-native-key="report-11-1735"
                                onClick={(event) => ui.activate("report-11-1735", event)}
                              >
                                <td data-native-key="report-11-1736">
                                  {ui.text("report-11-1737", "Interested")}
                                </td>
                                <td data-native-key="report-11-1738">{ui.text("report-11-1739", "249")}</td>
                              </tr>
                            )}
                            {ui.visible("report-11-1740") && (
                              <tr
                                data-native-key="report-11-1740"
                                onClick={(event) => ui.activate("report-11-1740", event)}
                              >
                                <td data-native-key="report-11-1741">
                                  {ui.text("report-11-1742", "Decision maker away")}
                                </td>
                                <td data-native-key="report-11-1743">{ui.text("report-11-1744", "243")}</td>
                              </tr>
                            )}
                            {ui.visible("report-11-1745") && (
                              <tr
                                data-native-key="report-11-1745"
                                onClick={(event) => ui.activate("report-11-1745", event)}
                              >
                                <td data-native-key="report-11-1746">
                                  {ui.text("report-11-1747", "Complaint noted")}
                                </td>
                                <td data-native-key="report-11-1748">{ui.text("report-11-1749", "190")}</td>
                              </tr>
                            )}
                            {ui.visible("report-11-1750") && (
                              <tr
                                data-native-key="report-11-1750"
                                onClick={(event) => ui.activate("report-11-1750", event)}
                              >
                                <td data-native-key="report-11-1751">
                                  {ui.text("report-11-1752", "Not interested")}
                                </td>
                                <td data-native-key="report-11-1753">{ui.text("report-11-1754", "159")}</td>
                              </tr>
                            )}
                            {ui.visible("report-11-1755") && (
                              <tr
                                data-native-key="report-11-1755"
                                onClick={(event) => ui.activate("report-11-1755", event)}
                              >
                                <td data-native-key="report-11-1756">
                                  {ui.text("report-11-1757", "Asked for proposal")}
                                </td>
                                <td data-native-key="report-11-1758">{ui.text("report-11-1759", "131")}</td>
                              </tr>
                            )}
                            {ui.visible("report-11-1760") && (
                              <tr
                                data-native-key="report-11-1760"
                                onClick={(event) => ui.activate("report-11-1760", event)}
                              >
                                <td data-native-key="report-11-1761">
                                  {ui.text("report-11-1762", "Quote shared")}
                                </td>
                                <td data-native-key="report-11-1763">{ui.text("report-11-1764", "95")}</td>
                              </tr>
                            )}
                            {ui.visible("report-11-1765") && (
                              <tr
                                data-native-key="report-11-1765"
                                onClick={(event) => ui.activate("report-11-1765", event)}
                              >
                                <td data-native-key="report-11-1766">
                                  {ui.text("report-11-1767", "Trial agreed")}
                                </td>
                                <td data-native-key="report-11-1768">{ui.text("report-11-1769", "90")}</td>
                              </tr>
                            )}
                            {ui.visible("report-11-1770") && (
                              <tr
                                data-native-key="report-11-1770"
                                onClick={(event) => ui.activate("report-11-1770", event)}
                              >
                                <td data-native-key="report-11-1771">
                                  {ui.text("report-11-1772", "Price negotiated")}
                                </td>
                                <td data-native-key="report-11-1773">{ui.text("report-11-1774", "23")}</td>
                              </tr>
                            )}
                          </>,
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
                {ui.text("report-11-1775", "\n    ")}
                <div
                  className={ui.className("report-11-1776", "rc-card v11box")}
                  data-chart={"engineer"}
                  style={{}}
                  data-native-key="report-11-1776"
                  onClick={(event) => ui.activate("report-11-1776", event)}
                >
                  {ui.text("report-11-1777", "\n  ")}
                  <div
                    className={ui.className("report-11-1778", "rc-h v11h")}
                    aria-expanded={"true"}
                    tabIndex={"0"}
                    data-native-key="report-11-1778"
                    onClick={(event) => ui.fold("report-11-1778", event)}
                  >
                    <div data-native-key="report-11-1779">
                      <h4
                        data-native-key="report-11-1780"
                        onClick={(event) => ui.fold("report-11-1780", event)}
                      >
                        {ui.text("report-11-1781", "Visits by engineer")}
                        <span
                          className={ui.className("report-11-1782", "mk")}
                          data-native-key="report-11-1782"
                        >
                          {ui.text("report-11-1783", "6")}
                        </span>
                      </h4>
                      <div className={ui.className("report-11-1784", "sub")} data-native-key="report-11-1784">
                        {ui.text(
                          "report-11-1785",
                          "With the share of check-ins made inside the 200 m site radius",
                        )}
                      </div>
                    </div>
                    {ui.text("report-11-1786", "\n    ")}
                    <div
                      className={ui.className("report-11-1787", "rc-tools")}
                      data-native-key="report-11-1787"
                    >
                      <button
                        type={"button"}
                        data-view={"chart"}
                        className={ui.className("report-11-1788", "on")}
                        data-native-key="report-11-1788"
                        onClick={(event) => ui.activate("report-11-1788", event)}
                      >
                        {ui.text("report-11-1789", "Chart")}
                      </button>
                      <button
                        type={"button"}
                        data-view={"table"}
                        data-native-key="report-11-1790"
                        onClick={(event) => ui.activate("report-11-1790", event)}
                      >
                        {ui.text("report-11-1791", "Table")}
                      </button>
                      <button
                        type={"button"}
                        data-csv={""}
                        title={"Download this chart's data as CSV"}
                        data-native-key="report-11-1792"
                        onClick={(event) => ui.activate("report-11-1792", event)}
                      >
                        {ui.text("report-11-1793", "CSV")}
                      </button>
                    </div>
                    <button
                      type={"button"}
                      className={ui.className("report-11-1794", "v11chev")}
                      aria-label={"Fold or open this box"}
                      tabIndex={"-1"}
                      data-native-key="report-11-1794"
                      onClick={(event) => ui.activate("report-11-1794", event)}
                    ></button>
                  </div>
                  {ui.text("report-11-1795", "\n  ")}
                  <div className={ui.className("report-11-1796", "rc-plot")} data-native-key="report-11-1796">
                    <svg
                      viewBox={"0 0 560 186"}
                      width={"100%"}
                      role={"img"}
                      style={{ display: "block", overflow: "visible", fontFamily: "var(--font-body)" }}
                      data-native-key="report-11-1797"
                      onClick={(event) => ui.activate("report-11-1797", event)}
                    >
                      <g
                        className={ui.className("report-11-1798", "mk")}
                        tabIndex={"0"}
                        data-tv={"528"}
                        data-tn={"87 % of site check-ins inside the 200 m radius (432 of 495)"}
                        data-tt={"Akshay"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-11-1798"
                        onClick={(event) => ui.activate("report-11-1798", event)}
                      >
                        <rect
                          x={"0"}
                          y={"3"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-11-1799"
                        ></rect>
                        <text
                          x={"0"}
                          y={"20"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-11-1800"
                        >
                          {ui.text("report-11-1801", "Akshay")}
                        </text>
                        <path
                          d={"M130 6h101.60000000000001a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-101.60000000000001z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-11-1802"
                        ></path>
                        <text
                          x={"243.60000000000002"}
                          y={"20"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-11-1803"
                        >
                          {ui.text("report-11-1804", "528 visits")}
                        </text>
                        <text
                          x={"319.6"}
                          y={"20"}
                          fontSize={"10.5"}
                          fill={"#8A847C"}
                          textAnchor={"start"}
                          data-native-key="report-11-1805"
                        >
                          {ui.text("report-11-1806", "· 87 % of check-ins inside radius")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-11-1807", "mk")}
                        tabIndex={"0"}
                        data-tv={"519"}
                        data-tn={"90 % of site check-ins inside the 200 m radius (433 of 479)"}
                        data-tt={"Sneha Verma"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-11-1807"
                        onClick={(event) => ui.activate("report-11-1807", event)}
                      >
                        <rect
                          x={"0"}
                          y={"33"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-11-1808"
                        ></rect>
                        <text
                          x={"0"}
                          y={"50"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-11-1809"
                        >
                          {ui.text("report-11-1810", "Sneha Verma")}
                        </text>
                        <path
                          d={"M130 36h99.8a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-99.8z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-11-1811"
                        ></path>
                        <text
                          x={"241.8"}
                          y={"50"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-11-1812"
                        >
                          {ui.text("report-11-1813", "519 visits")}
                        </text>
                        <text
                          x={"317.8"}
                          y={"50"}
                          fontSize={"10.5"}
                          fill={"#8A847C"}
                          textAnchor={"start"}
                          data-native-key="report-11-1814"
                        >
                          {ui.text("report-11-1815", "· 90 % of check-ins inside radius")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-11-1816", "mk")}
                        tabIndex={"0"}
                        data-tv={"511"}
                        data-tn={"87 % of site check-ins inside the 200 m radius (401 of 462)"}
                        data-tt={"Ravi Kumar"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-11-1816"
                        onClick={(event) => ui.activate("report-11-1816", event)}
                      >
                        <rect
                          x={"0"}
                          y={"63"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-11-1817"
                        ></rect>
                        <text
                          x={"0"}
                          y={"80"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-11-1818"
                        >
                          {ui.text("report-11-1819", "Ravi Kumar")}
                        </text>
                        <path
                          d={"M130 66h98.2a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-98.2z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-11-1820"
                        ></path>
                        <text
                          x={"240.2"}
                          y={"80"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-11-1821"
                        >
                          {ui.text("report-11-1822", "511 visits")}
                        </text>
                        <text
                          x={"316.2"}
                          y={"80"}
                          fontSize={"10.5"}
                          fill={"#8A847C"}
                          textAnchor={"start"}
                          data-native-key="report-11-1823"
                        >
                          {ui.text("report-11-1824", "· 87 % of check-ins inside radius")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-11-1825", "mk")}
                        tabIndex={"0"}
                        data-tv={"507"}
                        data-tn={"85 % of site check-ins inside the 200 m radius (401 of 474)"}
                        data-tt={"Priya"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-11-1825"
                        onClick={(event) => ui.activate("report-11-1825", event)}
                      >
                        <rect
                          x={"0"}
                          y={"93"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-11-1826"
                        ></rect>
                        <text
                          x={"0"}
                          y={"110"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-11-1827"
                        >
                          {ui.text("report-11-1828", "Priya")}
                        </text>
                        <path
                          d={"M130 96h97.4a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-97.4z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-11-1829"
                        ></path>
                        <text
                          x={"239.4"}
                          y={"110"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-11-1830"
                        >
                          {ui.text("report-11-1831", "507 visits")}
                        </text>
                        <text
                          x={"315.4"}
                          y={"110"}
                          fontSize={"10.5"}
                          fill={"#8A847C"}
                          textAnchor={"start"}
                          data-native-key="report-11-1832"
                        >
                          {ui.text("report-11-1833", "· 85 % of check-ins inside radius")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-11-1834", "mk")}
                        tabIndex={"0"}
                        data-tv={"487"}
                        data-tn={"87 % of site check-ins inside the 200 m radius (398 of 456)"}
                        data-tt={"Amit Patil"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-11-1834"
                        onClick={(event) => ui.activate("report-11-1834", event)}
                      >
                        <rect
                          x={"0"}
                          y={"123"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-11-1835"
                        ></rect>
                        <text
                          x={"0"}
                          y={"140"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-11-1836"
                        >
                          {ui.text("report-11-1837", "Amit Patil")}
                        </text>
                        <path
                          d={"M130 126h93.39999999999999a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-93.39999999999999z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-11-1838"
                        ></path>
                        <text
                          x={"235.39999999999998"}
                          y={"140"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-11-1839"
                        >
                          {ui.text("report-11-1840", "487 visits")}
                        </text>
                        <text
                          x={"311.4"}
                          y={"140"}
                          fontSize={"10.5"}
                          fill={"#8A847C"}
                          textAnchor={"start"}
                          data-native-key="report-11-1841"
                        >
                          {ui.text("report-11-1842", "· 87 % of check-ins inside radius")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-11-1843", "mk")}
                        tabIndex={"0"}
                        data-tv={"294"}
                        data-tn={"86 % of site check-ins inside the 200 m radius (227 of 264)"}
                        data-tt={"Anil"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-11-1843"
                        onClick={(event) => ui.activate("report-11-1843", event)}
                      >
                        <rect
                          x={"0"}
                          y={"153"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-11-1844"
                        ></rect>
                        <text
                          x={"0"}
                          y={"170"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-11-1845"
                        >
                          {ui.text("report-11-1846", "Anil")}
                        </text>
                        <path
                          d={"M130 156h54.8a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-54.8z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-11-1847"
                        ></path>
                        <text
                          x={"196.8"}
                          y={"170"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-11-1848"
                        >
                          {ui.text("report-11-1849", "294 visits")}
                        </text>
                        <text
                          x={"272.8"}
                          y={"170"}
                          fontSize={"10.5"}
                          fill={"#8A847C"}
                          textAnchor={"start"}
                          data-native-key="report-11-1850"
                        >
                          {ui.text("report-11-1851", "· 86 % of check-ins inside radius")}
                        </text>
                      </g>
                    </svg>
                  </div>
                  <div
                    className={ui.className("report-11-1852", "rc-table")}
                    hidden={true}
                    data-native-key="report-11-1852"
                  >
                    <table data-native-key="report-11-1853">
                      <thead data-native-key="report-11-1854">
                        <tr
                          data-native-key="report-11-1855"
                          onClick={(event) => ui.activate("report-11-1855", event)}
                        >
                          <th
                            className={ui.className("report-11-1856", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Engineer"}
                            aria-sort={"none"}
                            data-native-key="report-11-1856"
                            onClick={(event) => ui.activate("report-11-1856", event)}
                          >
                            {ui.text("report-11-1857", "Engineer")}
                          </th>
                          <th
                            className={ui.className("report-11-1858", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Visits"}
                            aria-sort={"none"}
                            data-native-key="report-11-1858"
                            onClick={(event) => ui.activate("report-11-1858", event)}
                          >
                            {ui.text("report-11-1859", "Visits")}
                          </th>
                          <th
                            className={ui.className("report-11-1860", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Site check-ins inside 200 m"}
                            aria-sort={"none"}
                            data-native-key="report-11-1860"
                            onClick={(event) => ui.activate("report-11-1860", event)}
                          >
                            {ui.text("report-11-1861", "Site check-ins inside 200 m")}
                          </th>
                        </tr>
                      </thead>
                      <tbody data-native-key="report-11-1862">
                        {ui.rows(
                          "report-11-1862",
                          <>
                            {ui.visible("report-11-1863") && (
                              <tr
                                data-native-key="report-11-1863"
                                onClick={(event) => ui.activate("report-11-1863", event)}
                              >
                                <td data-native-key="report-11-1864">
                                  {ui.text("report-11-1865", "Akshay")}
                                </td>
                                <td data-native-key="report-11-1866">{ui.text("report-11-1867", "528")}</td>
                                <td data-native-key="report-11-1868">
                                  {ui.text("report-11-1869", "87 % of check-ins inside radius")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-11-1870") && (
                              <tr
                                data-native-key="report-11-1870"
                                onClick={(event) => ui.activate("report-11-1870", event)}
                              >
                                <td data-native-key="report-11-1871">
                                  {ui.text("report-11-1872", "Sneha Verma")}
                                </td>
                                <td data-native-key="report-11-1873">{ui.text("report-11-1874", "519")}</td>
                                <td data-native-key="report-11-1875">
                                  {ui.text("report-11-1876", "90 % of check-ins inside radius")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-11-1877") && (
                              <tr
                                data-native-key="report-11-1877"
                                onClick={(event) => ui.activate("report-11-1877", event)}
                              >
                                <td data-native-key="report-11-1878">
                                  {ui.text("report-11-1879", "Ravi Kumar")}
                                </td>
                                <td data-native-key="report-11-1880">{ui.text("report-11-1881", "511")}</td>
                                <td data-native-key="report-11-1882">
                                  {ui.text("report-11-1883", "87 % of check-ins inside radius")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-11-1884") && (
                              <tr
                                data-native-key="report-11-1884"
                                onClick={(event) => ui.activate("report-11-1884", event)}
                              >
                                <td data-native-key="report-11-1885">{ui.text("report-11-1886", "Priya")}</td>
                                <td data-native-key="report-11-1887">{ui.text("report-11-1888", "507")}</td>
                                <td data-native-key="report-11-1889">
                                  {ui.text("report-11-1890", "85 % of check-ins inside radius")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-11-1891") && (
                              <tr
                                data-native-key="report-11-1891"
                                onClick={(event) => ui.activate("report-11-1891", event)}
                              >
                                <td data-native-key="report-11-1892">
                                  {ui.text("report-11-1893", "Amit Patil")}
                                </td>
                                <td data-native-key="report-11-1894">{ui.text("report-11-1895", "487")}</td>
                                <td data-native-key="report-11-1896">
                                  {ui.text("report-11-1897", "87 % of check-ins inside radius")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-11-1898") && (
                              <tr
                                data-native-key="report-11-1898"
                                onClick={(event) => ui.activate("report-11-1898", event)}
                              >
                                <td data-native-key="report-11-1899">{ui.text("report-11-1900", "Anil")}</td>
                                <td data-native-key="report-11-1901">{ui.text("report-11-1902", "294")}</td>
                                <td data-native-key="report-11-1903">
                                  {ui.text("report-11-1904", "86 % of check-ins inside radius")}
                                </td>
                              </tr>
                            )}
                          </>,
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
                {ui.text("report-11-1905", "\n    ")}
                <div
                  className={ui.className("report-11-1906", "rc-card v11box")}
                  data-chart={"heat"}
                  style={{}}
                  data-native-key="report-11-1906"
                  onClick={(event) => ui.activate("report-11-1906", event)}
                >
                  {ui.text("report-11-1907", "\n  ")}
                  <div
                    className={ui.className("report-11-1908", "rc-h v11h")}
                    aria-expanded={"true"}
                    tabIndex={"0"}
                    data-native-key="report-11-1908"
                    onClick={(event) => ui.fold("report-11-1908", event)}
                  >
                    <div data-native-key="report-11-1909">
                      <h4
                        data-native-key="report-11-1910"
                        onClick={(event) => ui.fold("report-11-1910", event)}
                      >
                        {ui.text("report-11-1911", "When visits happen")}
                        <span
                          className={ui.className("report-11-1912", "mk")}
                          data-native-key="report-11-1912"
                        >
                          {ui.text("report-11-1913", "6")}
                        </span>
                      </h4>
                      <div className={ui.className("report-11-1914", "sub")} data-native-key="report-11-1914">
                        {ui.text("report-11-1915", "Visits by weekday and time of day")}
                      </div>
                    </div>
                    {ui.text("report-11-1916", "\n    ")}
                    <div
                      className={ui.className("report-11-1917", "rc-tools")}
                      data-native-key="report-11-1917"
                    >
                      <button
                        type={"button"}
                        data-view={"chart"}
                        className={ui.className("report-11-1918", "on")}
                        data-native-key="report-11-1918"
                        onClick={(event) => ui.activate("report-11-1918", event)}
                      >
                        {ui.text("report-11-1919", "Chart")}
                      </button>
                      <button
                        type={"button"}
                        data-view={"table"}
                        data-native-key="report-11-1920"
                        onClick={(event) => ui.activate("report-11-1920", event)}
                      >
                        {ui.text("report-11-1921", "Table")}
                      </button>
                      <button
                        type={"button"}
                        data-csv={""}
                        title={"Download this chart's data as CSV"}
                        data-native-key="report-11-1922"
                        onClick={(event) => ui.activate("report-11-1922", event)}
                      >
                        {ui.text("report-11-1923", "CSV")}
                      </button>
                    </div>
                    <button
                      type={"button"}
                      className={ui.className("report-11-1924", "v11chev")}
                      aria-label={"Fold or open this box"}
                      tabIndex={"-1"}
                      data-native-key="report-11-1924"
                      onClick={(event) => ui.activate("report-11-1924", event)}
                    ></button>
                  </div>
                  {ui.text("report-11-1925", "\n  ")}
                  <div className={ui.className("report-11-1926", "rc-plot")} data-native-key="report-11-1926">
                    <svg
                      viewBox={"0 0 560 220"}
                      width={"100%"}
                      role={"img"}
                      style={{ display: "block", overflow: "visible", fontFamily: "var(--font-body)" }}
                      data-native-key="report-11-1927"
                      onClick={(event) => ui.activate("report-11-1927", event)}
                    >
                      <text
                        x={"95.6"}
                        y={"12"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-11-1928"
                      >
                        {ui.text("report-11-1929", "8–10")}
                      </text>
                      <text
                        x={"198.79999999999998"}
                        y={"12"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-11-1930"
                      >
                        {ui.text("report-11-1931", "10–12")}
                      </text>
                      <text
                        x={"302"}
                        y={"12"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-11-1932"
                      >
                        {ui.text("report-11-1933", "12–2")}
                      </text>
                      <text
                        x={"405.20000000000005"}
                        y={"12"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-11-1934"
                      >
                        {ui.text("report-11-1935", "2–4")}
                      </text>
                      <text
                        x={"508.40000000000003"}
                        y={"12"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-11-1936"
                      >
                        {ui.text("report-11-1937", "4–6")}
                      </text>
                      <text
                        x={"0"}
                        y={"42"}
                        fontSize={"11.5"}
                        fill={"#1F2421"}
                        textAnchor={"start"}
                        data-native-key="report-11-1938"
                      >
                        {ui.text("report-11-1939", "Mon")}
                      </text>
                      <g
                        className={ui.className("report-11-1940", "mk")}
                        tabIndex={"0"}
                        data-tv={"30 visits"}
                        data-tn={"8–10 h"}
                        data-tt={"Mon"}
                        data-tc={"#c3dccf"}
                        data-native-key="report-11-1940"
                        onClick={(event) => ui.activate("report-11-1940", event)}
                      >
                        <rect
                          x={"45"}
                          y={"23"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#c3dccf"}
                          data-native-key="report-11-1941"
                        ></rect>
                        <text
                          x={"95.6"}
                          y={"42"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-11-1942"
                        >
                          {ui.text("report-11-1943", "30")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-11-1944", "mk")}
                        tabIndex={"0"}
                        data-tv={"237 visits"}
                        data-tn={"10–12 h"}
                        data-tt={"Mon"}
                        data-tc={"#0f3d27"}
                        data-native-key="report-11-1944"
                        onClick={(event) => ui.activate("report-11-1944", event)}
                      >
                        <rect
                          x={"148.2"}
                          y={"23"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#0f3d27"}
                          data-native-key="report-11-1945"
                        ></rect>
                        <text
                          x={"198.79999999999998"}
                          y={"42"}
                          fontSize={"11"}
                          fill={"#fff"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-11-1946"
                        >
                          {ui.text("report-11-1947", "237")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-11-1948", "mk")}
                        tabIndex={"0"}
                        data-tv={"150 visits"}
                        data-tn={"12–2 h"}
                        data-tt={"Mon"}
                        data-tc={"#3f8663"}
                        data-native-key="report-11-1948"
                        onClick={(event) => ui.activate("report-11-1948", event)}
                      >
                        <rect
                          x={"251.4"}
                          y={"23"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#3f8663"}
                          data-native-key="report-11-1949"
                        ></rect>
                        <text
                          x={"302"}
                          y={"42"}
                          fontSize={"11"}
                          fill={"#fff"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-11-1950"
                        >
                          {ui.text("report-11-1951", "150")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-11-1952", "mk")}
                        tabIndex={"0"}
                        data-tv={"69 visits"}
                        data-tn={"2–4 h"}
                        data-tt={"Mon"}
                        data-tc={"#98c2ab"}
                        data-native-key="report-11-1952"
                        onClick={(event) => ui.activate("report-11-1952", event)}
                      >
                        <rect
                          x={"354.6"}
                          y={"23"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#98c2ab"}
                          data-native-key="report-11-1953"
                        ></rect>
                        <text
                          x={"405.20000000000005"}
                          y={"42"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-11-1954"
                        >
                          {ui.text("report-11-1955", "69")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-11-1956", "mk")}
                        tabIndex={"0"}
                        data-tv={"0 visits"}
                        data-tn={"4–6 h"}
                        data-tt={"Mon"}
                        data-tc={"#e6efea"}
                        data-native-key="report-11-1956"
                        onClick={(event) => ui.activate("report-11-1956", event)}
                      >
                        <rect
                          x={"457.8"}
                          y={"23"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#e6efea"}
                          data-native-key="report-11-1957"
                        ></rect>
                        <text
                          x={"508.40000000000003"}
                          y={"42"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-11-1958"
                        >
                          {ui.text("report-11-1959", "0")}
                        </text>
                      </g>
                      <text
                        x={"0"}
                        y={"74"}
                        fontSize={"11.5"}
                        fill={"#1F2421"}
                        textAnchor={"start"}
                        data-native-key="report-11-1960"
                      >
                        {ui.text("report-11-1961", "Tue")}
                      </text>
                      <g
                        className={ui.className("report-11-1962", "mk")}
                        tabIndex={"0"}
                        data-tv={"25 visits"}
                        data-tn={"8–10 h"}
                        data-tt={"Tue"}
                        data-tc={"#c3dccf"}
                        data-native-key="report-11-1962"
                        onClick={(event) => ui.activate("report-11-1962", event)}
                      >
                        <rect
                          x={"45"}
                          y={"55"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#c3dccf"}
                          data-native-key="report-11-1963"
                        ></rect>
                        <text
                          x={"95.6"}
                          y={"74"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-11-1964"
                        >
                          {ui.text("report-11-1965", "25")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-11-1966", "mk")}
                        tabIndex={"0"}
                        data-tv={"236 visits"}
                        data-tn={"10–12 h"}
                        data-tt={"Tue"}
                        data-tc={"#0f3d27"}
                        data-native-key="report-11-1966"
                        onClick={(event) => ui.activate("report-11-1966", event)}
                      >
                        <rect
                          x={"148.2"}
                          y={"55"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#0f3d27"}
                          data-native-key="report-11-1967"
                        ></rect>
                        <text
                          x={"198.79999999999998"}
                          y={"74"}
                          fontSize={"11"}
                          fill={"#fff"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-11-1968"
                        >
                          {ui.text("report-11-1969", "236")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-11-1970", "mk")}
                        tabIndex={"0"}
                        data-tv={"148 visits"}
                        data-tn={"12–2 h"}
                        data-tt={"Tue"}
                        data-tc={"#3f8663"}
                        data-native-key="report-11-1970"
                        onClick={(event) => ui.activate("report-11-1970", event)}
                      >
                        <rect
                          x={"251.4"}
                          y={"55"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#3f8663"}
                          data-native-key="report-11-1971"
                        ></rect>
                        <text
                          x={"302"}
                          y={"74"}
                          fontSize={"11"}
                          fill={"#fff"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-11-1972"
                        >
                          {ui.text("report-11-1973", "148")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-11-1974", "mk")}
                        tabIndex={"0"}
                        data-tv={"58 visits"}
                        data-tn={"2–4 h"}
                        data-tt={"Tue"}
                        data-tc={"#98c2ab"}
                        data-native-key="report-11-1974"
                        onClick={(event) => ui.activate("report-11-1974", event)}
                      >
                        <rect
                          x={"354.6"}
                          y={"55"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#98c2ab"}
                          data-native-key="report-11-1975"
                        ></rect>
                        <text
                          x={"405.20000000000005"}
                          y={"74"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-11-1976"
                        >
                          {ui.text("report-11-1977", "58")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-11-1978", "mk")}
                        tabIndex={"0"}
                        data-tv={"1 visits"}
                        data-tn={"4–6 h"}
                        data-tt={"Tue"}
                        data-tc={"#c3dccf"}
                        data-native-key="report-11-1978"
                        onClick={(event) => ui.activate("report-11-1978", event)}
                      >
                        <rect
                          x={"457.8"}
                          y={"55"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#c3dccf"}
                          data-native-key="report-11-1979"
                        ></rect>
                        <text
                          x={"508.40000000000003"}
                          y={"74"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-11-1980"
                        >
                          {ui.text("report-11-1981", "1")}
                        </text>
                      </g>
                      <text
                        x={"0"}
                        y={"106"}
                        fontSize={"11.5"}
                        fill={"#1F2421"}
                        textAnchor={"start"}
                        data-native-key="report-11-1982"
                      >
                        {ui.text("report-11-1983", "Wed")}
                      </text>
                      <g
                        className={ui.className("report-11-1984", "mk")}
                        tabIndex={"0"}
                        data-tv={"28 visits"}
                        data-tn={"8–10 h"}
                        data-tt={"Wed"}
                        data-tc={"#c3dccf"}
                        data-native-key="report-11-1984"
                        onClick={(event) => ui.activate("report-11-1984", event)}
                      >
                        <rect
                          x={"45"}
                          y={"87"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#c3dccf"}
                          data-native-key="report-11-1985"
                        ></rect>
                        <text
                          x={"95.6"}
                          y={"106"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-11-1986"
                        >
                          {ui.text("report-11-1987", "28")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-11-1988", "mk")}
                        tabIndex={"0"}
                        data-tv={"235 visits"}
                        data-tn={"10–12 h"}
                        data-tt={"Wed"}
                        data-tc={"#0f3d27"}
                        data-native-key="report-11-1988"
                        onClick={(event) => ui.activate("report-11-1988", event)}
                      >
                        <rect
                          x={"148.2"}
                          y={"87"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#0f3d27"}
                          data-native-key="report-11-1989"
                        ></rect>
                        <text
                          x={"198.79999999999998"}
                          y={"106"}
                          fontSize={"11"}
                          fill={"#fff"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-11-1990"
                        >
                          {ui.text("report-11-1991", "235")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-11-1992", "mk")}
                        tabIndex={"0"}
                        data-tv={"153 visits"}
                        data-tn={"12–2 h"}
                        data-tt={"Wed"}
                        data-tc={"#3f8663"}
                        data-native-key="report-11-1992"
                        onClick={(event) => ui.activate("report-11-1992", event)}
                      >
                        <rect
                          x={"251.4"}
                          y={"87"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#3f8663"}
                          data-native-key="report-11-1993"
                        ></rect>
                        <text
                          x={"302"}
                          y={"106"}
                          fontSize={"11"}
                          fill={"#fff"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-11-1994"
                        >
                          {ui.text("report-11-1995", "153")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-11-1996", "mk")}
                        tabIndex={"0"}
                        data-tv={"63 visits"}
                        data-tn={"2–4 h"}
                        data-tt={"Wed"}
                        data-tc={"#98c2ab"}
                        data-native-key="report-11-1996"
                        onClick={(event) => ui.activate("report-11-1996", event)}
                      >
                        <rect
                          x={"354.6"}
                          y={"87"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#98c2ab"}
                          data-native-key="report-11-1997"
                        ></rect>
                        <text
                          x={"405.20000000000005"}
                          y={"106"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-11-1998"
                        >
                          {ui.text("report-11-1999", "63")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-11-2000", "mk")}
                        tabIndex={"0"}
                        data-tv={"0 visits"}
                        data-tn={"4–6 h"}
                        data-tt={"Wed"}
                        data-tc={"#e6efea"}
                        data-native-key="report-11-2000"
                        onClick={(event) => ui.activate("report-11-2000", event)}
                      >
                        <rect
                          x={"457.8"}
                          y={"87"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#e6efea"}
                          data-native-key="report-11-2001"
                        ></rect>
                        <text
                          x={"508.40000000000003"}
                          y={"106"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-11-2002"
                        >
                          {ui.text("report-11-2003", "0")}
                        </text>
                      </g>
                      <text
                        x={"0"}
                        y={"138"}
                        fontSize={"11.5"}
                        fill={"#1F2421"}
                        textAnchor={"start"}
                        data-native-key="report-11-2004"
                      >
                        {ui.text("report-11-2005", "Thu")}
                      </text>
                      <g
                        className={ui.className("report-11-2006", "mk")}
                        tabIndex={"0"}
                        data-tv={"28 visits"}
                        data-tn={"8–10 h"}
                        data-tt={"Thu"}
                        data-tc={"#c3dccf"}
                        data-native-key="report-11-2006"
                        onClick={(event) => ui.activate("report-11-2006", event)}
                      >
                        <rect
                          x={"45"}
                          y={"119"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#c3dccf"}
                          data-native-key="report-11-2007"
                        ></rect>
                        <text
                          x={"95.6"}
                          y={"138"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-11-2008"
                        >
                          {ui.text("report-11-2009", "28")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-11-2010", "mk")}
                        tabIndex={"0"}
                        data-tv={"232 visits"}
                        data-tn={"10–12 h"}
                        data-tt={"Thu"}
                        data-tc={"#0f3d27"}
                        data-native-key="report-11-2010"
                        onClick={(event) => ui.activate("report-11-2010", event)}
                      >
                        <rect
                          x={"148.2"}
                          y={"119"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#0f3d27"}
                          data-native-key="report-11-2011"
                        ></rect>
                        <text
                          x={"198.79999999999998"}
                          y={"138"}
                          fontSize={"11"}
                          fill={"#fff"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-11-2012"
                        >
                          {ui.text("report-11-2013", "232")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-11-2014", "mk")}
                        tabIndex={"0"}
                        data-tv={"147 visits"}
                        data-tn={"12–2 h"}
                        data-tt={"Thu"}
                        data-tc={"#3f8663"}
                        data-native-key="report-11-2014"
                        onClick={(event) => ui.activate("report-11-2014", event)}
                      >
                        <rect
                          x={"251.4"}
                          y={"119"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#3f8663"}
                          data-native-key="report-11-2015"
                        ></rect>
                        <text
                          x={"302"}
                          y={"138"}
                          fontSize={"11"}
                          fill={"#fff"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-11-2016"
                        >
                          {ui.text("report-11-2017", "147")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-11-2018", "mk")}
                        tabIndex={"0"}
                        data-tv={"68 visits"}
                        data-tn={"2–4 h"}
                        data-tt={"Thu"}
                        data-tc={"#98c2ab"}
                        data-native-key="report-11-2018"
                        onClick={(event) => ui.activate("report-11-2018", event)}
                      >
                        <rect
                          x={"354.6"}
                          y={"119"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#98c2ab"}
                          data-native-key="report-11-2019"
                        ></rect>
                        <text
                          x={"405.20000000000005"}
                          y={"138"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-11-2020"
                        >
                          {ui.text("report-11-2021", "68")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-11-2022", "mk")}
                        tabIndex={"0"}
                        data-tv={"0 visits"}
                        data-tn={"4–6 h"}
                        data-tt={"Thu"}
                        data-tc={"#e6efea"}
                        data-native-key="report-11-2022"
                        onClick={(event) => ui.activate("report-11-2022", event)}
                      >
                        <rect
                          x={"457.8"}
                          y={"119"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#e6efea"}
                          data-native-key="report-11-2023"
                        ></rect>
                        <text
                          x={"508.40000000000003"}
                          y={"138"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-11-2024"
                        >
                          {ui.text("report-11-2025", "0")}
                        </text>
                      </g>
                      <text
                        x={"0"}
                        y={"170"}
                        fontSize={"11.5"}
                        fill={"#1F2421"}
                        textAnchor={"start"}
                        data-native-key="report-11-2026"
                      >
                        {ui.text("report-11-2027", "Fri")}
                      </text>
                      <g
                        className={ui.className("report-11-2028", "mk")}
                        tabIndex={"0"}
                        data-tv={"18 visits"}
                        data-tn={"8–10 h"}
                        data-tt={"Fri"}
                        data-tc={"#c3dccf"}
                        data-native-key="report-11-2028"
                        onClick={(event) => ui.activate("report-11-2028", event)}
                      >
                        <rect
                          x={"45"}
                          y={"151"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#c3dccf"}
                          data-native-key="report-11-2029"
                        ></rect>
                        <text
                          x={"95.6"}
                          y={"170"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-11-2030"
                        >
                          {ui.text("report-11-2031", "18")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-11-2032", "mk")}
                        tabIndex={"0"}
                        data-tv={"238 visits"}
                        data-tn={"10–12 h"}
                        data-tt={"Fri"}
                        data-tc={"#0f3d27"}
                        data-native-key="report-11-2032"
                        onClick={(event) => ui.activate("report-11-2032", event)}
                      >
                        <rect
                          x={"148.2"}
                          y={"151"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#0f3d27"}
                          data-native-key="report-11-2033"
                        ></rect>
                        <text
                          x={"198.79999999999998"}
                          y={"170"}
                          fontSize={"11"}
                          fill={"#fff"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-11-2034"
                        >
                          {ui.text("report-11-2035", "238")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-11-2036", "mk")}
                        tabIndex={"0"}
                        data-tv={"150 visits"}
                        data-tn={"12–2 h"}
                        data-tt={"Fri"}
                        data-tc={"#3f8663"}
                        data-native-key="report-11-2036"
                        onClick={(event) => ui.activate("report-11-2036", event)}
                      >
                        <rect
                          x={"251.4"}
                          y={"151"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#3f8663"}
                          data-native-key="report-11-2037"
                        ></rect>
                        <text
                          x={"302"}
                          y={"170"}
                          fontSize={"11"}
                          fill={"#fff"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-11-2038"
                        >
                          {ui.text("report-11-2039", "150")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-11-2040", "mk")}
                        tabIndex={"0"}
                        data-tv={"68 visits"}
                        data-tn={"2–4 h"}
                        data-tt={"Fri"}
                        data-tc={"#98c2ab"}
                        data-native-key="report-11-2040"
                        onClick={(event) => ui.activate("report-11-2040", event)}
                      >
                        <rect
                          x={"354.6"}
                          y={"151"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#98c2ab"}
                          data-native-key="report-11-2041"
                        ></rect>
                        <text
                          x={"405.20000000000005"}
                          y={"170"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-11-2042"
                        >
                          {ui.text("report-11-2043", "68")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-11-2044", "mk")}
                        tabIndex={"0"}
                        data-tv={"0 visits"}
                        data-tn={"4–6 h"}
                        data-tt={"Fri"}
                        data-tc={"#e6efea"}
                        data-native-key="report-11-2044"
                        onClick={(event) => ui.activate("report-11-2044", event)}
                      >
                        <rect
                          x={"457.8"}
                          y={"151"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#e6efea"}
                          data-native-key="report-11-2045"
                        ></rect>
                        <text
                          x={"508.40000000000003"}
                          y={"170"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-11-2046"
                        >
                          {ui.text("report-11-2047", "0")}
                        </text>
                      </g>
                      <text
                        x={"0"}
                        y={"202"}
                        fontSize={"11.5"}
                        fill={"#1F2421"}
                        textAnchor={"start"}
                        data-native-key="report-11-2048"
                      >
                        {ui.text("report-11-2049", "Sat")}
                      </text>
                      <g
                        className={ui.className("report-11-2050", "mk")}
                        tabIndex={"0"}
                        data-tv={"19 visits"}
                        data-tn={"8–10 h"}
                        data-tt={"Sat"}
                        data-tc={"#c3dccf"}
                        data-native-key="report-11-2050"
                        onClick={(event) => ui.activate("report-11-2050", event)}
                      >
                        <rect
                          x={"45"}
                          y={"183"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#c3dccf"}
                          data-native-key="report-11-2051"
                        ></rect>
                        <text
                          x={"95.6"}
                          y={"202"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-11-2052"
                        >
                          {ui.text("report-11-2053", "19")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-11-2054", "mk")}
                        tabIndex={"0"}
                        data-tv={"236 visits"}
                        data-tn={"10–12 h"}
                        data-tt={"Sat"}
                        data-tc={"#0f3d27"}
                        data-native-key="report-11-2054"
                        onClick={(event) => ui.activate("report-11-2054", event)}
                      >
                        <rect
                          x={"148.2"}
                          y={"183"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#0f3d27"}
                          data-native-key="report-11-2055"
                        ></rect>
                        <text
                          x={"198.79999999999998"}
                          y={"202"}
                          fontSize={"11"}
                          fill={"#fff"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-11-2056"
                        >
                          {ui.text("report-11-2057", "236")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-11-2058", "mk")}
                        tabIndex={"0"}
                        data-tv={"149 visits"}
                        data-tn={"12–2 h"}
                        data-tt={"Sat"}
                        data-tc={"#3f8663"}
                        data-native-key="report-11-2058"
                        onClick={(event) => ui.activate("report-11-2058", event)}
                      >
                        <rect
                          x={"251.4"}
                          y={"183"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#3f8663"}
                          data-native-key="report-11-2059"
                        ></rect>
                        <text
                          x={"302"}
                          y={"202"}
                          fontSize={"11"}
                          fill={"#fff"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-11-2060"
                        >
                          {ui.text("report-11-2061", "149")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-11-2062", "mk")}
                        tabIndex={"0"}
                        data-tv={"60 visits"}
                        data-tn={"2–4 h"}
                        data-tt={"Sat"}
                        data-tc={"#98c2ab"}
                        data-native-key="report-11-2062"
                        onClick={(event) => ui.activate("report-11-2062", event)}
                      >
                        <rect
                          x={"354.6"}
                          y={"183"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#98c2ab"}
                          data-native-key="report-11-2063"
                        ></rect>
                        <text
                          x={"405.20000000000005"}
                          y={"202"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-11-2064"
                        >
                          {ui.text("report-11-2065", "60")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-11-2066", "mk")}
                        tabIndex={"0"}
                        data-tv={"0 visits"}
                        data-tn={"4–6 h"}
                        data-tt={"Sat"}
                        data-tc={"#e6efea"}
                        data-native-key="report-11-2066"
                        onClick={(event) => ui.activate("report-11-2066", event)}
                      >
                        <rect
                          x={"457.8"}
                          y={"183"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#e6efea"}
                          data-native-key="report-11-2067"
                        ></rect>
                        <text
                          x={"508.40000000000003"}
                          y={"202"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-11-2068"
                        >
                          {ui.text("report-11-2069", "0")}
                        </text>
                      </g>
                    </svg>
                    <div
                      className={ui.className("report-11-2070", "rc-scale")}
                      data-native-key="report-11-2070"
                    >
                      <span data-native-key="report-11-2071">{ui.text("report-11-2072", "fewer")}</span>
                      <i style={{ background: "#e6efea" }} data-native-key="report-11-2073"></i>
                      <i style={{ background: "#c3dccf" }} data-native-key="report-11-2074"></i>
                      <i style={{ background: "#98c2ab" }} data-native-key="report-11-2075"></i>
                      <i style={{ background: "#6ba587" }} data-native-key="report-11-2076"></i>
                      <i style={{ background: "#3f8663" }} data-native-key="report-11-2077"></i>
                      <i style={{ background: "#1b5e3f" }} data-native-key="report-11-2078"></i>
                      <i style={{ background: "#0f3d27" }} data-native-key="report-11-2079"></i>
                      <span data-native-key="report-11-2080">{ui.text("report-11-2081", "more visits")}</span>
                    </div>
                  </div>
                  <div
                    className={ui.className("report-11-2082", "rc-table")}
                    hidden={true}
                    data-native-key="report-11-2082"
                  >
                    <table data-native-key="report-11-2083">
                      <thead data-native-key="report-11-2084">
                        <tr
                          data-native-key="report-11-2085"
                          onClick={(event) => ui.activate("report-11-2085", event)}
                        >
                          <th
                            className={ui.className("report-11-2086", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Day"}
                            aria-sort={"none"}
                            data-native-key="report-11-2086"
                            onClick={(event) => ui.activate("report-11-2086", event)}
                          >
                            {ui.text("report-11-2087", "Day")}
                          </th>
                          <th
                            className={ui.className("report-11-2088", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by 8–10 h"}
                            aria-sort={"none"}
                            data-native-key="report-11-2088"
                            onClick={(event) => ui.activate("report-11-2088", event)}
                          >
                            {ui.text("report-11-2089", "8–10 h")}
                          </th>
                          <th
                            className={ui.className("report-11-2090", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by 10–12 h"}
                            aria-sort={"none"}
                            data-native-key="report-11-2090"
                            onClick={(event) => ui.activate("report-11-2090", event)}
                          >
                            {ui.text("report-11-2091", "10–12 h")}
                          </th>
                          <th
                            className={ui.className("report-11-2092", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by 12–2 h"}
                            aria-sort={"none"}
                            data-native-key="report-11-2092"
                            onClick={(event) => ui.activate("report-11-2092", event)}
                          >
                            {ui.text("report-11-2093", "12–2 h")}
                          </th>
                          <th
                            className={ui.className("report-11-2094", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by 2–4 h"}
                            aria-sort={"none"}
                            data-native-key="report-11-2094"
                            onClick={(event) => ui.activate("report-11-2094", event)}
                          >
                            {ui.text("report-11-2095", "2–4 h")}
                          </th>
                          <th
                            className={ui.className("report-11-2096", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by 4–6 h"}
                            aria-sort={"none"}
                            data-native-key="report-11-2096"
                            onClick={(event) => ui.activate("report-11-2096", event)}
                          >
                            {ui.text("report-11-2097", "4–6 h")}
                          </th>
                        </tr>
                      </thead>
                      <tbody data-native-key="report-11-2098">
                        {ui.rows(
                          "report-11-2098",
                          <>
                            {ui.visible("report-11-2099") && (
                              <tr
                                data-native-key="report-11-2099"
                                onClick={(event) => ui.activate("report-11-2099", event)}
                              >
                                <td data-native-key="report-11-2100">{ui.text("report-11-2101", "Mon")}</td>
                                <td data-native-key="report-11-2102">{ui.text("report-11-2103", "30")}</td>
                                <td data-native-key="report-11-2104">{ui.text("report-11-2105", "237")}</td>
                                <td data-native-key="report-11-2106">{ui.text("report-11-2107", "150")}</td>
                                <td data-native-key="report-11-2108">{ui.text("report-11-2109", "69")}</td>
                                <td data-native-key="report-11-2110">{ui.text("report-11-2111", "0")}</td>
                              </tr>
                            )}
                            {ui.visible("report-11-2112") && (
                              <tr
                                data-native-key="report-11-2112"
                                onClick={(event) => ui.activate("report-11-2112", event)}
                              >
                                <td data-native-key="report-11-2113">{ui.text("report-11-2114", "Tue")}</td>
                                <td data-native-key="report-11-2115">{ui.text("report-11-2116", "25")}</td>
                                <td data-native-key="report-11-2117">{ui.text("report-11-2118", "236")}</td>
                                <td data-native-key="report-11-2119">{ui.text("report-11-2120", "148")}</td>
                                <td data-native-key="report-11-2121">{ui.text("report-11-2122", "58")}</td>
                                <td data-native-key="report-11-2123">{ui.text("report-11-2124", "1")}</td>
                              </tr>
                            )}
                            {ui.visible("report-11-2125") && (
                              <tr
                                data-native-key="report-11-2125"
                                onClick={(event) => ui.activate("report-11-2125", event)}
                              >
                                <td data-native-key="report-11-2126">{ui.text("report-11-2127", "Wed")}</td>
                                <td data-native-key="report-11-2128">{ui.text("report-11-2129", "28")}</td>
                                <td data-native-key="report-11-2130">{ui.text("report-11-2131", "235")}</td>
                                <td data-native-key="report-11-2132">{ui.text("report-11-2133", "153")}</td>
                                <td data-native-key="report-11-2134">{ui.text("report-11-2135", "63")}</td>
                                <td data-native-key="report-11-2136">{ui.text("report-11-2137", "0")}</td>
                              </tr>
                            )}
                            {ui.visible("report-11-2138") && (
                              <tr
                                data-native-key="report-11-2138"
                                onClick={(event) => ui.activate("report-11-2138", event)}
                              >
                                <td data-native-key="report-11-2139">{ui.text("report-11-2140", "Thu")}</td>
                                <td data-native-key="report-11-2141">{ui.text("report-11-2142", "28")}</td>
                                <td data-native-key="report-11-2143">{ui.text("report-11-2144", "232")}</td>
                                <td data-native-key="report-11-2145">{ui.text("report-11-2146", "147")}</td>
                                <td data-native-key="report-11-2147">{ui.text("report-11-2148", "68")}</td>
                                <td data-native-key="report-11-2149">{ui.text("report-11-2150", "0")}</td>
                              </tr>
                            )}
                            {ui.visible("report-11-2151") && (
                              <tr
                                data-native-key="report-11-2151"
                                onClick={(event) => ui.activate("report-11-2151", event)}
                              >
                                <td data-native-key="report-11-2152">{ui.text("report-11-2153", "Fri")}</td>
                                <td data-native-key="report-11-2154">{ui.text("report-11-2155", "18")}</td>
                                <td data-native-key="report-11-2156">{ui.text("report-11-2157", "238")}</td>
                                <td data-native-key="report-11-2158">{ui.text("report-11-2159", "150")}</td>
                                <td data-native-key="report-11-2160">{ui.text("report-11-2161", "68")}</td>
                                <td data-native-key="report-11-2162">{ui.text("report-11-2163", "0")}</td>
                              </tr>
                            )}
                            {ui.visible("report-11-2164") && (
                              <tr
                                data-native-key="report-11-2164"
                                onClick={(event) => ui.activate("report-11-2164", event)}
                              >
                                <td data-native-key="report-11-2165">{ui.text("report-11-2166", "Sat")}</td>
                                <td data-native-key="report-11-2167">{ui.text("report-11-2168", "19")}</td>
                                <td data-native-key="report-11-2169">{ui.text("report-11-2170", "236")}</td>
                                <td data-native-key="report-11-2171">{ui.text("report-11-2172", "149")}</td>
                                <td data-native-key="report-11-2173">{ui.text("report-11-2174", "60")}</td>
                                <td data-native-key="report-11-2175">{ui.text("report-11-2176", "0")}</td>
                              </tr>
                            )}
                          </>,
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
                {ui.text("report-11-2177", "\n  ")}
              </div>
              {ui.text("report-11-2178", "\n\n  ")}
              <div
                className={ui.className("report-11-2179", "rc-sec v11box")}
                data-rvd={""}
                style={{ display: "none" }}
                data-native-key="report-11-2179"
                onClick={(event) => ui.activate("report-11-2179", event)}
              >
                <h3
                  className={ui.className("report-11-2180", "v11h")}
                  aria-expanded={"true"}
                  tabIndex={"0"}
                  data-native-key="report-11-2180"
                  onClick={(event) => ui.fold("report-11-2180", event)}
                >
                  {ui.text("report-11-2181", "Vendors & procurement")}
                  <button
                    type={"button"}
                    className={ui.className("report-11-2182", "v11chev")}
                    aria-label={"Fold or open this box"}
                    tabIndex={"-1"}
                    data-native-key="report-11-2182"
                    onClick={(event) => ui.activate("report-11-2182", event)}
                  ></button>
                </h3>
                <span data-native-key="report-11-2183">
                  {ui.text("report-11-2184", "The Vendors module")}
                </span>
              </div>
              {ui.text("report-11-2185", "\n  ")}
              <div
                className={ui.className("report-11-2186", "rc-grid")}
                data-rvd={""}
                style={{ display: "none" }}
                data-native-key="report-11-2186"
                onClick={(event) => ui.activate("report-11-2186", event)}
              >
                {ui.text("report-11-2187", "\n    ")}
                <div
                  className={ui.className("report-11-2188", "rc-card v11box")}
                  data-chart={"vcat"}
                  style={{}}
                  data-native-key="report-11-2188"
                  onClick={(event) => ui.activate("report-11-2188", event)}
                >
                  {ui.text("report-11-2189", "\n  ")}
                  <div
                    className={ui.className("report-11-2190", "rc-h v11h")}
                    aria-expanded={"true"}
                    tabIndex={"0"}
                    data-native-key="report-11-2190"
                    onClick={(event) => ui.fold("report-11-2190", event)}
                  >
                    <div data-native-key="report-11-2191">
                      <h4
                        data-native-key="report-11-2192"
                        onClick={(event) => ui.fold("report-11-2192", event)}
                      >
                        {ui.text("report-11-2193", "Vendors by item category")}
                        <span
                          className={ui.className("report-11-2194", "mk")}
                          data-native-key="report-11-2194"
                        >
                          {ui.text("report-11-2195", "7")}
                        </span>
                      </h4>
                      <div className={ui.className("report-11-2196", "sub")} data-native-key="report-11-2196">
                        {ui.text("report-11-2197", "Active vendors that supply each category — top 10")}
                      </div>
                    </div>
                    {ui.text("report-11-2198", "\n    ")}
                    <div
                      className={ui.className("report-11-2199", "rc-tools")}
                      data-native-key="report-11-2199"
                    >
                      <button
                        type={"button"}
                        data-view={"chart"}
                        className={ui.className("report-11-2200", "on")}
                        data-native-key="report-11-2200"
                        onClick={(event) => ui.activate("report-11-2200", event)}
                      >
                        {ui.text("report-11-2201", "Chart")}
                      </button>
                      <button
                        type={"button"}
                        data-view={"table"}
                        data-native-key="report-11-2202"
                        onClick={(event) => ui.activate("report-11-2202", event)}
                      >
                        {ui.text("report-11-2203", "Table")}
                      </button>
                      <button
                        type={"button"}
                        data-csv={""}
                        title={"Download this chart's data as CSV"}
                        data-native-key="report-11-2204"
                        onClick={(event) => ui.activate("report-11-2204", event)}
                      >
                        {ui.text("report-11-2205", "CSV")}
                      </button>
                    </div>
                    <button
                      type={"button"}
                      className={ui.className("report-11-2206", "v11chev")}
                      aria-label={"Fold or open this box"}
                      tabIndex={"-1"}
                      data-native-key="report-11-2206"
                      onClick={(event) => ui.activate("report-11-2206", event)}
                    ></button>
                  </div>
                  {ui.text("report-11-2207", "\n  ")}
                  <div className={ui.className("report-11-2208", "rc-plot")} data-native-key="report-11-2208">
                    <svg
                      viewBox={"0 0 560 306"}
                      width={"100%"}
                      role={"img"}
                      style={{ display: "block", overflow: "visible", fontFamily: "var(--font-body)" }}
                      data-native-key="report-11-2209"
                      onClick={(event) => ui.activate("report-11-2209", event)}
                    >
                      <g
                        className={ui.className("report-11-2210", "mk")}
                        tabIndex={"0"}
                        data-tv={"4"}
                        data-tn={"active vendors supplying this category"}
                        data-tt={"Pipes & fittings"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-11-2210"
                        onClick={(event) => ui.activate("report-11-2210", event)}
                      >
                        <rect
                          x={"0"}
                          y={"3"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-11-2211"
                        ></rect>
                        <text
                          x={"0"}
                          y={"20"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-11-2212"
                        >
                          {ui.text("report-11-2213", "Pipes & fittings")}
                        </text>
                        <path
                          d={"M168 6h242.4a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-242.4z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-11-2214"
                        ></path>
                        <text
                          x={"422.4"}
                          y={"20"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-11-2215"
                        >
                          {ui.text("report-11-2216", "4")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-11-2217", "mk")}
                        tabIndex={"0"}
                        data-tv={"3"}
                        data-tn={"active vendors supplying this category"}
                        data-tt={"Valves"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-11-2217"
                        onClick={(event) => ui.activate("report-11-2217", event)}
                      >
                        <rect
                          x={"0"}
                          y={"33"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-11-2218"
                        ></rect>
                        <text
                          x={"0"}
                          y={"50"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-11-2219"
                        >
                          {ui.text("report-11-2220", "Valves")}
                        </text>
                        <path
                          d={
                            "M168 36h180.79999999999998a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-180.79999999999998z"
                          }
                          fill={"#1B5E3F"}
                          data-native-key="report-11-2221"
                        ></path>
                        <text
                          x={"360.79999999999995"}
                          y={"50"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-11-2222"
                        >
                          {ui.text("report-11-2223", "3")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-11-2224", "mk")}
                        tabIndex={"0"}
                        data-tv={"2"}
                        data-tn={"active vendors supplying this category"}
                        data-tt={"Burners"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-11-2224"
                        onClick={(event) => ui.activate("report-11-2224", event)}
                      >
                        <rect
                          x={"0"}
                          y={"63"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-11-2225"
                        ></rect>
                        <text
                          x={"0"}
                          y={"80"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-11-2226"
                        >
                          {ui.text("report-11-2227", "Burners")}
                        </text>
                        <path
                          d={"M168 66h119.2a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-119.2z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-11-2228"
                        ></path>
                        <text
                          x={"299.2"}
                          y={"80"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-11-2229"
                        >
                          {ui.text("report-11-2230", "2")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-11-2231", "mk")}
                        tabIndex={"0"}
                        data-tv={"2"}
                        data-tn={"active vendors supplying this category"}
                        data-tt={"Regulators"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-11-2231"
                        onClick={(event) => ui.activate("report-11-2231", event)}
                      >
                        <rect
                          x={"0"}
                          y={"93"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-11-2232"
                        ></rect>
                        <text
                          x={"0"}
                          y={"110"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-11-2233"
                        >
                          {ui.text("report-11-2234", "Regulators")}
                        </text>
                        <path
                          d={"M168 96h119.2a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-119.2z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-11-2235"
                        ></path>
                        <text
                          x={"299.2"}
                          y={"110"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-11-2236"
                        >
                          {ui.text("report-11-2237", "2")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-11-2238", "mk")}
                        tabIndex={"0"}
                        data-tv={"2"}
                        data-tn={"active vendors supplying this category"}
                        data-tt={"Filters & strainers"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-11-2238"
                        onClick={(event) => ui.activate("report-11-2238", event)}
                      >
                        <rect
                          x={"0"}
                          y={"123"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-11-2239"
                        ></rect>
                        <text
                          x={"0"}
                          y={"140"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-11-2240"
                        >
                          {ui.text("report-11-2241", "Filters & strainers")}
                        </text>
                        <path
                          d={"M168 126h119.2a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-119.2z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-11-2242"
                        ></path>
                        <text
                          x={"299.2"}
                          y={"140"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-11-2243"
                        >
                          {ui.text("report-11-2244", "2")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-11-2245", "mk")}
                        tabIndex={"0"}
                        data-tv={"2"}
                        data-tn={"active vendors supplying this category"}
                        data-tt={"Vaporisers"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-11-2245"
                        onClick={(event) => ui.activate("report-11-2245", event)}
                      >
                        <rect
                          x={"0"}
                          y={"153"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-11-2246"
                        ></rect>
                        <text
                          x={"0"}
                          y={"170"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-11-2247"
                        >
                          {ui.text("report-11-2248", "Vaporisers")}
                        </text>
                        <path
                          d={"M168 156h119.2a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-119.2z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-11-2249"
                        ></path>
                        <text
                          x={"299.2"}
                          y={"170"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-11-2250"
                        >
                          {ui.text("report-11-2251", "2")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-11-2252", "mk")}
                        tabIndex={"0"}
                        data-tv={"2"}
                        data-tn={"active vendors supplying this category"}
                        data-tt={"Cylinders & LPG"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-11-2252"
                        onClick={(event) => ui.activate("report-11-2252", event)}
                      >
                        <rect
                          x={"0"}
                          y={"183"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-11-2253"
                        ></rect>
                        <text
                          x={"0"}
                          y={"200"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-11-2254"
                        >
                          {ui.text("report-11-2255", "Cylinders & LPG")}
                        </text>
                        <path
                          d={"M168 186h119.2a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-119.2z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-11-2256"
                        ></path>
                        <text
                          x={"299.2"}
                          y={"200"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-11-2257"
                        >
                          {ui.text("report-11-2258", "2")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-11-2259", "mk")}
                        tabIndex={"0"}
                        data-tv={"2"}
                        data-tn={"active vendors supplying this category"}
                        data-tt={"Civil & fabrication"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-11-2259"
                        onClick={(event) => ui.activate("report-11-2259", event)}
                      >
                        <rect
                          x={"0"}
                          y={"213"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-11-2260"
                        ></rect>
                        <text
                          x={"0"}
                          y={"230"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-11-2261"
                        >
                          {ui.text("report-11-2262", "Civil & fabrication")}
                        </text>
                        <path
                          d={"M168 216h119.2a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-119.2z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-11-2263"
                        ></path>
                        <text
                          x={"299.2"}
                          y={"230"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-11-2264"
                        >
                          {ui.text("report-11-2265", "2")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-11-2266", "mk")}
                        tabIndex={"0"}
                        data-tv={"1"}
                        data-tn={"active vendors supplying this category"}
                        data-tt={"Electrical & cables"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-11-2266"
                        onClick={(event) => ui.activate("report-11-2266", event)}
                      >
                        <rect
                          x={"0"}
                          y={"243"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-11-2267"
                        ></rect>
                        <text
                          x={"0"}
                          y={"260"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-11-2268"
                        >
                          {ui.text("report-11-2269", "Electrical & cables")}
                        </text>
                        <path
                          d={"M168 246h57.6a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-57.6z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-11-2270"
                        ></path>
                        <text
                          x={"237.6"}
                          y={"260"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-11-2271"
                        >
                          {ui.text("report-11-2272", "1")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-11-2273", "mk")}
                        tabIndex={"0"}
                        data-tv={"1"}
                        data-tn={"active vendors supplying this category"}
                        data-tt={"Gauges & instruments"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-11-2273"
                        onClick={(event) => ui.activate("report-11-2273", event)}
                      >
                        <rect
                          x={"0"}
                          y={"273"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-11-2274"
                        ></rect>
                        <text
                          x={"0"}
                          y={"290"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-11-2275"
                        >
                          {ui.text("report-11-2276", "Gauges & instruments")}
                        </text>
                        <path
                          d={"M168 276h57.6a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-57.6z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-11-2277"
                        ></path>
                        <text
                          x={"237.6"}
                          y={"290"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-11-2278"
                        >
                          {ui.text("report-11-2279", "1")}
                        </text>
                      </g>
                    </svg>
                  </div>
                  <div
                    className={ui.className("report-11-2280", "rc-table")}
                    hidden={true}
                    data-native-key="report-11-2280"
                  >
                    <table data-native-key="report-11-2281">
                      <thead data-native-key="report-11-2282">
                        <tr
                          data-native-key="report-11-2283"
                          onClick={(event) => ui.activate("report-11-2283", event)}
                        >
                          <th
                            className={ui.className("report-11-2284", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Category"}
                            aria-sort={"none"}
                            data-native-key="report-11-2284"
                            onClick={(event) => ui.activate("report-11-2284", event)}
                          >
                            {ui.text("report-11-2285", "Category")}
                          </th>
                          <th
                            className={ui.className("report-11-2286", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Vendors"}
                            aria-sort={"none"}
                            data-native-key="report-11-2286"
                            onClick={(event) => ui.activate("report-11-2286", event)}
                          >
                            {ui.text("report-11-2287", "Vendors")}
                          </th>
                        </tr>
                      </thead>
                      <tbody data-native-key="report-11-2288">
                        {ui.rows(
                          "report-11-2288",
                          <>
                            {ui.visible("report-11-2289") && (
                              <tr
                                data-native-key="report-11-2289"
                                onClick={(event) => ui.activate("report-11-2289", event)}
                              >
                                <td data-native-key="report-11-2290">
                                  {ui.text("report-11-2291", "Pipes & fittings")}
                                </td>
                                <td data-native-key="report-11-2292">{ui.text("report-11-2293", "4")}</td>
                              </tr>
                            )}
                            {ui.visible("report-11-2294") && (
                              <tr
                                data-native-key="report-11-2294"
                                onClick={(event) => ui.activate("report-11-2294", event)}
                              >
                                <td data-native-key="report-11-2295">
                                  {ui.text("report-11-2296", "Valves")}
                                </td>
                                <td data-native-key="report-11-2297">{ui.text("report-11-2298", "3")}</td>
                              </tr>
                            )}
                            {ui.visible("report-11-2299") && (
                              <tr
                                data-native-key="report-11-2299"
                                onClick={(event) => ui.activate("report-11-2299", event)}
                              >
                                <td data-native-key="report-11-2300">
                                  {ui.text("report-11-2301", "Burners")}
                                </td>
                                <td data-native-key="report-11-2302">{ui.text("report-11-2303", "2")}</td>
                              </tr>
                            )}
                            {ui.visible("report-11-2304") && (
                              <tr
                                data-native-key="report-11-2304"
                                onClick={(event) => ui.activate("report-11-2304", event)}
                              >
                                <td data-native-key="report-11-2305">
                                  {ui.text("report-11-2306", "Regulators")}
                                </td>
                                <td data-native-key="report-11-2307">{ui.text("report-11-2308", "2")}</td>
                              </tr>
                            )}
                            {ui.visible("report-11-2309") && (
                              <tr
                                data-native-key="report-11-2309"
                                onClick={(event) => ui.activate("report-11-2309", event)}
                              >
                                <td data-native-key="report-11-2310">
                                  {ui.text("report-11-2311", "Filters & strainers")}
                                </td>
                                <td data-native-key="report-11-2312">{ui.text("report-11-2313", "2")}</td>
                              </tr>
                            )}
                            {ui.visible("report-11-2314") && (
                              <tr
                                data-native-key="report-11-2314"
                                onClick={(event) => ui.activate("report-11-2314", event)}
                              >
                                <td data-native-key="report-11-2315">
                                  {ui.text("report-11-2316", "Vaporisers")}
                                </td>
                                <td data-native-key="report-11-2317">{ui.text("report-11-2318", "2")}</td>
                              </tr>
                            )}
                            {ui.visible("report-11-2319") && (
                              <tr
                                data-native-key="report-11-2319"
                                onClick={(event) => ui.activate("report-11-2319", event)}
                              >
                                <td data-native-key="report-11-2320">
                                  {ui.text("report-11-2321", "Cylinders & LPG")}
                                </td>
                                <td data-native-key="report-11-2322">{ui.text("report-11-2323", "2")}</td>
                              </tr>
                            )}
                            {ui.visible("report-11-2324") && (
                              <tr
                                data-native-key="report-11-2324"
                                onClick={(event) => ui.activate("report-11-2324", event)}
                              >
                                <td data-native-key="report-11-2325">
                                  {ui.text("report-11-2326", "Civil & fabrication")}
                                </td>
                                <td data-native-key="report-11-2327">{ui.text("report-11-2328", "2")}</td>
                              </tr>
                            )}
                            {ui.visible("report-11-2329") && (
                              <tr
                                data-native-key="report-11-2329"
                                onClick={(event) => ui.activate("report-11-2329", event)}
                              >
                                <td data-native-key="report-11-2330">
                                  {ui.text("report-11-2331", "Electrical & cables")}
                                </td>
                                <td data-native-key="report-11-2332">{ui.text("report-11-2333", "1")}</td>
                              </tr>
                            )}
                            {ui.visible("report-11-2334") && (
                              <tr
                                data-native-key="report-11-2334"
                                onClick={(event) => ui.activate("report-11-2334", event)}
                              >
                                <td data-native-key="report-11-2335">
                                  {ui.text("report-11-2336", "Gauges & instruments")}
                                </td>
                                <td data-native-key="report-11-2337">{ui.text("report-11-2338", "1")}</td>
                              </tr>
                            )}
                          </>,
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
                {ui.text("report-11-2339", "\n    ")}
                <div
                  className={ui.className("report-11-2340", "rc-card v11box")}
                  data-chart={"cover"}
                  style={{}}
                  data-native-key="report-11-2340"
                  onClick={(event) => ui.activate("report-11-2340", event)}
                >
                  {ui.text("report-11-2341", "\n  ")}
                  <div
                    className={ui.className("report-11-2342", "rc-h v11h")}
                    aria-expanded={"true"}
                    tabIndex={"0"}
                    data-native-key="report-11-2342"
                    onClick={(event) => ui.fold("report-11-2342", event)}
                  >
                    <div data-native-key="report-11-2343">
                      <h4
                        data-native-key="report-11-2344"
                        onClick={(event) => ui.fold("report-11-2344", event)}
                      >
                        {ui.text("report-11-2345", "BOQ coverage")}
                        <span
                          className={ui.className("report-11-2346", "mk")}
                          data-native-key="report-11-2346"
                        >
                          {ui.text("report-11-2347", "7")}
                        </span>
                      </h4>
                      <div className={ui.className("report-11-2348", "sub")} data-native-key="report-11-2348">
                        {ui.text(
                          "report-11-2349",
                          "Heads of the standard installation BOQ that have an active vendor",
                        )}
                      </div>
                    </div>
                    {ui.text("report-11-2350", "\n    ")}
                    <div
                      className={ui.className("report-11-2351", "rc-tools")}
                      data-native-key="report-11-2351"
                    >
                      <button
                        type={"button"}
                        data-view={"chart"}
                        className={ui.className("report-11-2352", "on")}
                        data-native-key="report-11-2352"
                        onClick={(event) => ui.activate("report-11-2352", event)}
                      >
                        {ui.text("report-11-2353", "Chart")}
                      </button>
                      <button
                        type={"button"}
                        data-view={"table"}
                        data-native-key="report-11-2354"
                        onClick={(event) => ui.activate("report-11-2354", event)}
                      >
                        {ui.text("report-11-2355", "Table")}
                      </button>
                      <button
                        type={"button"}
                        data-csv={""}
                        title={"Download this chart's data as CSV"}
                        data-native-key="report-11-2356"
                        onClick={(event) => ui.activate("report-11-2356", event)}
                      >
                        {ui.text("report-11-2357", "CSV")}
                      </button>
                    </div>
                    <button
                      type={"button"}
                      className={ui.className("report-11-2358", "v11chev")}
                      aria-label={"Fold or open this box"}
                      tabIndex={"-1"}
                      data-native-key="report-11-2358"
                      onClick={(event) => ui.activate("report-11-2358", event)}
                    ></button>
                  </div>
                  {ui.text("report-11-2359", "\n  ")}
                  <div className={ui.className("report-11-2360", "rc-plot")} data-native-key="report-11-2360">
                    <div
                      className={ui.className("report-11-2361", "rc-meter")}
                      data-native-key="report-11-2361"
                    >
                      <div
                        className={ui.className("report-11-2362", "m-top")}
                        data-native-key="report-11-2362"
                      >
                        <b data-native-key="report-11-2363">{ui.text("report-11-2364", "9 of 13")}</b>
                        {ui.text("report-11-2365", " heads have an active vendor")}
                        <span data-native-key="report-11-2366">{ui.text("report-11-2367", "69 %")}</span>
                      </div>
                      <div
                        className={ui.className("report-11-2368", "m-track")}
                        data-native-key="report-11-2368"
                      >
                        <i style={{ width: "69.23076923076923%" }} data-native-key="report-11-2369"></i>
                      </div>
                      <div
                        className={ui.className("report-11-2370", "m-note")}
                        data-native-key="report-11-2370"
                      >
                        {ui.text(
                          "report-11-2371",
                          "Without an active vendor: Thermal insulation · Instrumentation & telemetry · Civil & foundation · Commissioning gases. Add a vendor from the Vendors list to close the gap.",
                        )}
                      </div>
                    </div>
                  </div>
                  <div
                    className={ui.className("report-11-2372", "rc-table")}
                    hidden={true}
                    data-native-key="report-11-2372"
                  >
                    <table data-native-key="report-11-2373">
                      <thead data-native-key="report-11-2374">
                        <tr
                          data-native-key="report-11-2375"
                          onClick={(event) => ui.activate("report-11-2375", event)}
                        >
                          <th
                            className={ui.className("report-11-2376", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Measure"}
                            aria-sort={"none"}
                            data-native-key="report-11-2376"
                            onClick={(event) => ui.activate("report-11-2376", event)}
                          >
                            {ui.text("report-11-2377", "Measure")}
                          </th>
                          <th
                            className={ui.className("report-11-2378", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Value"}
                            aria-sort={"none"}
                            data-native-key="report-11-2378"
                            onClick={(event) => ui.activate("report-11-2378", event)}
                          >
                            {ui.text("report-11-2379", "Value")}
                          </th>
                        </tr>
                      </thead>
                      <tbody data-native-key="report-11-2380">
                        {ui.rows(
                          "report-11-2380",
                          <>
                            {ui.visible("report-11-2381") && (
                              <tr
                                data-native-key="report-11-2381"
                                onClick={(event) => ui.activate("report-11-2381", event)}
                              >
                                <td data-native-key="report-11-2382">
                                  {ui.text("report-11-2383", "Heads with an active vendor")}
                                </td>
                                <td data-native-key="report-11-2384">{ui.text("report-11-2385", "9")}</td>
                              </tr>
                            )}
                            {ui.visible("report-11-2386") && (
                              <tr
                                data-native-key="report-11-2386"
                                onClick={(event) => ui.activate("report-11-2386", event)}
                              >
                                <td data-native-key="report-11-2387">
                                  {ui.text("report-11-2388", "Heads in the BOQ")}
                                </td>
                                <td data-native-key="report-11-2389">{ui.text("report-11-2390", "13")}</td>
                              </tr>
                            )}
                            {ui.visible("report-11-2391") && (
                              <tr
                                data-native-key="report-11-2391"
                                onClick={(event) => ui.activate("report-11-2391", event)}
                              >
                                <td data-native-key="report-11-2392">
                                  {ui.text("report-11-2393", "Coverage")}
                                </td>
                                <td data-native-key="report-11-2394">{ui.text("report-11-2395", "69 %")}</td>
                              </tr>
                            )}
                          </>,
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
                {ui.text("report-11-2396", "\n  ")}
              </div>
              {ui.text("report-11-2397", "\n  ")}
              <div
                className={ui.className("report-11-2398", "rc-grid one")}
                data-rvd={""}
                style={{ display: "none" }}
                data-native-key="report-11-2398"
                onClick={(event) => ui.activate("report-11-2398", event)}
              >
                {ui.text("report-11-2399", "\n    ")}
                <div
                  className={ui.className("report-11-2400", "rc-card v11box")}
                  data-chart={"spread"}
                  style={{}}
                  data-native-key="report-11-2400"
                  onClick={(event) => ui.activate("report-11-2400", event)}
                >
                  {ui.text("report-11-2401", "\n  ")}
                  <div
                    className={ui.className("report-11-2402", "rc-h v11h")}
                    aria-expanded={"true"}
                    tabIndex={"0"}
                    data-native-key="report-11-2402"
                    onClick={(event) => ui.fold("report-11-2402", event)}
                  >
                    <div data-native-key="report-11-2403">
                      <h4
                        data-native-key="report-11-2404"
                        onClick={(event) => ui.fold("report-11-2404", event)}
                      >
                        {ui.text("report-11-2405", "Price spread between quotes")}
                        <span
                          className={ui.className("report-11-2406", "mk")}
                          data-native-key="report-11-2406"
                        >
                          {ui.text("report-11-2407", "7")}
                        </span>
                      </h4>
                      <div className={ui.className("report-11-2408", "sub")} data-native-key="report-11-2408">
                        {ui.text(
                          "report-11-2409",
                          "How far the highest quote sits above L1 — the saving from picking L1",
                        )}
                      </div>
                    </div>
                    {ui.text("report-11-2410", "\n    ")}
                    <div
                      className={ui.className("report-11-2411", "rc-tools")}
                      data-native-key="report-11-2411"
                    >
                      <button
                        type={"button"}
                        data-view={"chart"}
                        className={ui.className("report-11-2412", "on")}
                        data-native-key="report-11-2412"
                        onClick={(event) => ui.activate("report-11-2412", event)}
                      >
                        {ui.text("report-11-2413", "Chart")}
                      </button>
                      <button
                        type={"button"}
                        data-view={"table"}
                        data-native-key="report-11-2414"
                        onClick={(event) => ui.activate("report-11-2414", event)}
                      >
                        {ui.text("report-11-2415", "Table")}
                      </button>
                      <button
                        type={"button"}
                        data-csv={""}
                        title={"Download this chart's data as CSV"}
                        data-native-key="report-11-2416"
                        onClick={(event) => ui.activate("report-11-2416", event)}
                      >
                        {ui.text("report-11-2417", "CSV")}
                      </button>
                    </div>
                    <button
                      type={"button"}
                      className={ui.className("report-11-2418", "v11chev")}
                      aria-label={"Fold or open this box"}
                      tabIndex={"-1"}
                      data-native-key="report-11-2418"
                      onClick={(event) => ui.activate("report-11-2418", event)}
                    ></button>
                  </div>
                  {ui.text("report-11-2419", "\n  ")}
                  <div className={ui.className("report-11-2420", "rc-plot")} data-native-key="report-11-2420">
                    <div
                      className={ui.className("report-11-2421", "rc-legend")}
                      data-native-key="report-11-2421"
                    >
                      <span data-native-key="report-11-2422">
                        <i style={{ background: "#1B5E3F" }} data-native-key="report-11-2423"></i>
                        {ui.text("report-11-2424", "L1 (lowest quote)")}
                      </span>
                      <span data-native-key="report-11-2425">
                        <i style={{ background: "#86b59c" }} data-native-key="report-11-2426"></i>
                        {ui.text("report-11-2427", "Highest quote")}
                      </span>
                    </div>
                    <svg
                      viewBox={"0 0 1000 234"}
                      width={"100%"}
                      role={"img"}
                      style={{ display: "block", overflow: "visible", fontFamily: "var(--font-body)" }}
                      data-native-key="report-11-2428"
                      onClick={(event) => ui.activate("report-11-2428", event)}
                    >
                      <line
                        x1={"230"}
                        x2={"230"}
                        y1={"16"}
                        y2={"228"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-11-2429"
                      ></line>
                      <text
                        x={"230"}
                        y={"10"}
                        fontSize={"10"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-11-2430"
                      >
                        {ui.text("report-11-2431", "L1")}
                      </text>
                      <line
                        x1={"350"}
                        x2={"350"}
                        y1={"16"}
                        y2={"228"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-11-2432"
                      ></line>
                      <text
                        x={"350"}
                        y={"10"}
                        fontSize={"10"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-11-2433"
                      >
                        {ui.text("report-11-2434", "+10 %")}
                      </text>
                      <line
                        x1={"470"}
                        x2={"470"}
                        y1={"16"}
                        y2={"228"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-11-2435"
                      ></line>
                      <text
                        x={"470"}
                        y={"10"}
                        fontSize={"10"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-11-2436"
                      >
                        {ui.text("report-11-2437", "+20 %")}
                      </text>
                      <line
                        x1={"590"}
                        x2={"590"}
                        y1={"16"}
                        y2={"228"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-11-2438"
                      ></line>
                      <text
                        x={"590"}
                        y={"10"}
                        fontSize={"10"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-11-2439"
                      >
                        {ui.text("report-11-2440", "+30 %")}
                      </text>
                      <line
                        x1={"710"}
                        x2={"710"}
                        y1={"16"}
                        y2={"228"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-11-2441"
                      ></line>
                      <text
                        x={"710"}
                        y={"10"}
                        fontSize={"10"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-11-2442"
                      >
                        {ui.text("report-11-2443", "+40 %")}
                      </text>
                      <line
                        x1={"830"}
                        x2={"830"}
                        y1={"16"}
                        y2={"228"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-11-2444"
                      ></line>
                      <text
                        x={"830"}
                        y={"10"}
                        fontSize={"10"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-11-2445"
                      >
                        {ui.text("report-11-2446", "+50 %")}
                      </text>
                      <g
                        className={ui.className("report-11-2447", "mk")}
                        tabIndex={"0"}
                        data-tv={"+35 % above L1"}
                        data-tn={"L1 ₹18,400 · highest ₹24,900"}
                        data-tt={"Gas filter DN50"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-11-2447"
                        onClick={(event) => ui.activate("report-11-2447", event)}
                      >
                        <rect
                          x={"0"}
                          y={"18"}
                          width={"1000"}
                          height={"34"}
                          fill={"transparent"}
                          data-native-key="report-11-2448"
                        ></rect>
                        <text
                          x={"0"}
                          y={"38"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-11-2449"
                        >
                          {ui.text("report-11-2450", "Gas filter DN50")}
                        </text>
                        <line
                          x1={"230"}
                          x2={"650"}
                          y1={"34"}
                          y2={"34"}
                          stroke={"#86b59c"}
                          strokeWidth={"2"}
                          data-native-key="report-11-2451"
                        ></line>
                        <circle
                          cx={"230"}
                          cy={"34"}
                          r={"5"}
                          fill={"#1B5E3F"}
                          stroke={"#fff"}
                          strokeWidth={"2"}
                          data-native-key="report-11-2452"
                        ></circle>
                        <circle
                          cx={"650"}
                          cy={"34"}
                          r={"5"}
                          fill={"#86b59c"}
                          stroke={"#fff"}
                          strokeWidth={"2"}
                          data-native-key="report-11-2453"
                        ></circle>
                        <text
                          x={"662"}
                          y={"38"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-11-2454"
                        >
                          {ui.text("report-11-2455", "₹6,500 saved / unit")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-11-2456", "mk")}
                        tabIndex={"0"}
                        data-tv={"+42 % above L1"}
                        data-tn={"L1 ₹3,150 · highest ₹4,480"}
                        data-tt={"Ball valve DN50"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-11-2456"
                        onClick={(event) => ui.activate("report-11-2456", event)}
                      >
                        <rect
                          x={"0"}
                          y={"52"}
                          width={"1000"}
                          height={"34"}
                          fill={"transparent"}
                          data-native-key="report-11-2457"
                        ></rect>
                        <text
                          x={"0"}
                          y={"72"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-11-2458"
                        >
                          {ui.text("report-11-2459", "Ball valve DN50")}
                        </text>
                        <line
                          x1={"230"}
                          x2={"734"}
                          y1={"68"}
                          y2={"68"}
                          stroke={"#86b59c"}
                          strokeWidth={"2"}
                          data-native-key="report-11-2460"
                        ></line>
                        <circle
                          cx={"230"}
                          cy={"68"}
                          r={"5"}
                          fill={"#1B5E3F"}
                          stroke={"#fff"}
                          strokeWidth={"2"}
                          data-native-key="report-11-2461"
                        ></circle>
                        <circle
                          cx={"734"}
                          cy={"68"}
                          r={"5"}
                          fill={"#86b59c"}
                          stroke={"#fff"}
                          strokeWidth={"2"}
                          data-native-key="report-11-2462"
                        ></circle>
                        <text
                          x={"746"}
                          y={"72"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-11-2463"
                        >
                          {ui.text("report-11-2464", "₹1,330 saved / unit")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-11-2465", "mk")}
                        tabIndex={"0"}
                        data-tv={"+25 % above L1"}
                        data-tn={"L1 ₹9,800 · highest ₹12,250"}
                        data-tt={"Regulator 2 bar"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-11-2465"
                        onClick={(event) => ui.activate("report-11-2465", event)}
                      >
                        <rect
                          x={"0"}
                          y={"86"}
                          width={"1000"}
                          height={"34"}
                          fill={"transparent"}
                          data-native-key="report-11-2466"
                        ></rect>
                        <text
                          x={"0"}
                          y={"106"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-11-2467"
                        >
                          {ui.text("report-11-2468", "Regulator 2 bar")}
                        </text>
                        <line
                          x1={"230"}
                          x2={"530"}
                          y1={"102"}
                          y2={"102"}
                          stroke={"#86b59c"}
                          strokeWidth={"2"}
                          data-native-key="report-11-2469"
                        ></line>
                        <circle
                          cx={"230"}
                          cy={"102"}
                          r={"5"}
                          fill={"#1B5E3F"}
                          stroke={"#fff"}
                          strokeWidth={"2"}
                          data-native-key="report-11-2470"
                        ></circle>
                        <circle
                          cx={"530"}
                          cy={"102"}
                          r={"5"}
                          fill={"#86b59c"}
                          stroke={"#fff"}
                          strokeWidth={"2"}
                          data-native-key="report-11-2471"
                        ></circle>
                        <text
                          x={"542"}
                          y={"106"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-11-2472"
                        >
                          {ui.text("report-11-2473", "₹2,450 saved / unit")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-11-2474", "mk")}
                        tabIndex={"0"}
                        data-tv={"+22 % above L1"}
                        data-tn={"L1 ₹1,68,000 · highest ₹2,05,000"}
                        data-tt={"Gas train DN80"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-11-2474"
                        onClick={(event) => ui.activate("report-11-2474", event)}
                      >
                        <rect
                          x={"0"}
                          y={"120"}
                          width={"1000"}
                          height={"34"}
                          fill={"transparent"}
                          data-native-key="report-11-2475"
                        ></rect>
                        <text
                          x={"0"}
                          y={"140"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-11-2476"
                        >
                          {ui.text("report-11-2477", "Gas train DN80")}
                        </text>
                        <line
                          x1={"230"}
                          x2={"494"}
                          y1={"136"}
                          y2={"136"}
                          stroke={"#86b59c"}
                          strokeWidth={"2"}
                          data-native-key="report-11-2478"
                        ></line>
                        <circle
                          cx={"230"}
                          cy={"136"}
                          r={"5"}
                          fill={"#1B5E3F"}
                          stroke={"#fff"}
                          strokeWidth={"2"}
                          data-native-key="report-11-2479"
                        ></circle>
                        <circle
                          cx={"494"}
                          cy={"136"}
                          r={"5"}
                          fill={"#86b59c"}
                          stroke={"#fff"}
                          strokeWidth={"2"}
                          data-native-key="report-11-2480"
                        ></circle>
                        <text
                          x={"506"}
                          y={"140"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-11-2481"
                        >
                          {ui.text("report-11-2482", "₹37,000 saved / unit")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-11-2483", "mk")}
                        tabIndex={"0"}
                        data-tv={"+24 % above L1"}
                        data-tn={"L1 ₹268 · highest ₹331"}
                        data-tt={"MS pipe 1"}
                        c={""}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-11-2483"
                        onClick={(event) => ui.activate("report-11-2483", event)}
                      >
                        <rect
                          x={"0"}
                          y={"154"}
                          width={"1000"}
                          height={"34"}
                          fill={"transparent"}
                          data-native-key="report-11-2484"
                        ></rect>
                        <text
                          x={"0"}
                          y={"174"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-11-2485"
                        >
                          {ui.text("report-11-2486", 'MS pipe 1" C class (per m)')}
                        </text>
                        <line
                          x1={"230"}
                          x2={"518"}
                          y1={"170"}
                          y2={"170"}
                          stroke={"#86b59c"}
                          strokeWidth={"2"}
                          data-native-key="report-11-2487"
                        ></line>
                        <circle
                          cx={"230"}
                          cy={"170"}
                          r={"5"}
                          fill={"#1B5E3F"}
                          stroke={"#fff"}
                          strokeWidth={"2"}
                          data-native-key="report-11-2488"
                        ></circle>
                        <circle
                          cx={"518"}
                          cy={"170"}
                          r={"5"}
                          fill={"#86b59c"}
                          stroke={"#fff"}
                          strokeWidth={"2"}
                          data-native-key="report-11-2489"
                        ></circle>
                        <text
                          x={"530"}
                          y={"174"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-11-2490"
                        >
                          {ui.text("report-11-2491", "₹63 saved / unit")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-11-2492", "mk")}
                        tabIndex={"0"}
                        data-tv={"+18 % above L1"}
                        data-tn={"L1 ₹3,42,000 · highest ₹4,05,000"}
                        data-tt={"Vaporiser 150 kg/hr"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-11-2492"
                        onClick={(event) => ui.activate("report-11-2492", event)}
                      >
                        <rect
                          x={"0"}
                          y={"188"}
                          width={"1000"}
                          height={"34"}
                          fill={"transparent"}
                          data-native-key="report-11-2493"
                        ></rect>
                        <text
                          x={"0"}
                          y={"208"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-11-2494"
                        >
                          {ui.text("report-11-2495", "Vaporiser 150 kg/hr")}
                        </text>
                        <line
                          x1={"230"}
                          x2={"446"}
                          y1={"204"}
                          y2={"204"}
                          stroke={"#86b59c"}
                          strokeWidth={"2"}
                          data-native-key="report-11-2496"
                        ></line>
                        <circle
                          cx={"230"}
                          cy={"204"}
                          r={"5"}
                          fill={"#1B5E3F"}
                          stroke={"#fff"}
                          strokeWidth={"2"}
                          data-native-key="report-11-2497"
                        ></circle>
                        <circle
                          cx={"446"}
                          cy={"204"}
                          r={"5"}
                          fill={"#86b59c"}
                          stroke={"#fff"}
                          strokeWidth={"2"}
                          data-native-key="report-11-2498"
                        ></circle>
                        <text
                          x={"458"}
                          y={"208"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-11-2499"
                        >
                          {ui.text("report-11-2500", "₹63,000 saved / unit")}
                        </text>
                      </g>
                    </svg>
                  </div>
                  <div
                    className={ui.className("report-11-2501", "rc-table")}
                    hidden={true}
                    data-native-key="report-11-2501"
                  >
                    <table data-native-key="report-11-2502">
                      <thead data-native-key="report-11-2503">
                        <tr
                          data-native-key="report-11-2504"
                          onClick={(event) => ui.activate("report-11-2504", event)}
                        >
                          <th
                            className={ui.className("report-11-2505", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Item"}
                            aria-sort={"none"}
                            data-native-key="report-11-2505"
                            onClick={(event) => ui.activate("report-11-2505", event)}
                          >
                            {ui.text("report-11-2506", "Item")}
                          </th>
                          <th
                            className={ui.className("report-11-2507", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by L1 ₹"}
                            aria-sort={"none"}
                            data-native-key="report-11-2507"
                            onClick={(event) => ui.activate("report-11-2507", event)}
                          >
                            {ui.text("report-11-2508", "L1 ₹")}
                          </th>
                          <th
                            className={ui.className("report-11-2509", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Highest ₹"}
                            aria-sort={"none"}
                            data-native-key="report-11-2509"
                            onClick={(event) => ui.activate("report-11-2509", event)}
                          >
                            {ui.text("report-11-2510", "Highest ₹")}
                          </th>
                          <th
                            className={ui.className("report-11-2511", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Spread"}
                            aria-sort={"none"}
                            data-native-key="report-11-2511"
                            onClick={(event) => ui.activate("report-11-2511", event)}
                          >
                            {ui.text("report-11-2512", "Spread")}
                          </th>
                        </tr>
                      </thead>
                      <tbody data-native-key="report-11-2513">
                        {ui.rows(
                          "report-11-2513",
                          <>
                            {ui.visible("report-11-2514") && (
                              <tr
                                data-native-key="report-11-2514"
                                onClick={(event) => ui.activate("report-11-2514", event)}
                              >
                                <td data-native-key="report-11-2515">
                                  {ui.text("report-11-2516", "Gas filter DN50")}
                                </td>
                                <td data-native-key="report-11-2517">
                                  {ui.text("report-11-2518", "18,400")}
                                </td>
                                <td data-native-key="report-11-2519">
                                  {ui.text("report-11-2520", "24,900")}
                                </td>
                                <td data-native-key="report-11-2521">{ui.text("report-11-2522", "+35 %")}</td>
                              </tr>
                            )}
                            {ui.visible("report-11-2523") && (
                              <tr
                                data-native-key="report-11-2523"
                                onClick={(event) => ui.activate("report-11-2523", event)}
                              >
                                <td data-native-key="report-11-2524">
                                  {ui.text("report-11-2525", "Ball valve DN50")}
                                </td>
                                <td data-native-key="report-11-2526">{ui.text("report-11-2527", "3,150")}</td>
                                <td data-native-key="report-11-2528">{ui.text("report-11-2529", "4,480")}</td>
                                <td data-native-key="report-11-2530">{ui.text("report-11-2531", "+42 %")}</td>
                              </tr>
                            )}
                            {ui.visible("report-11-2532") && (
                              <tr
                                data-native-key="report-11-2532"
                                onClick={(event) => ui.activate("report-11-2532", event)}
                              >
                                <td data-native-key="report-11-2533">
                                  {ui.text("report-11-2534", "Regulator 2 bar")}
                                </td>
                                <td data-native-key="report-11-2535">{ui.text("report-11-2536", "9,800")}</td>
                                <td data-native-key="report-11-2537">
                                  {ui.text("report-11-2538", "12,250")}
                                </td>
                                <td data-native-key="report-11-2539">{ui.text("report-11-2540", "+25 %")}</td>
                              </tr>
                            )}
                            {ui.visible("report-11-2541") && (
                              <tr
                                data-native-key="report-11-2541"
                                onClick={(event) => ui.activate("report-11-2541", event)}
                              >
                                <td data-native-key="report-11-2542">
                                  {ui.text("report-11-2543", "Gas train DN80")}
                                </td>
                                <td data-native-key="report-11-2544">
                                  {ui.text("report-11-2545", "1,68,000")}
                                </td>
                                <td data-native-key="report-11-2546">
                                  {ui.text("report-11-2547", "2,05,000")}
                                </td>
                                <td data-native-key="report-11-2548">{ui.text("report-11-2549", "+22 %")}</td>
                              </tr>
                            )}
                            {ui.visible("report-11-2550") && (
                              <tr
                                data-native-key="report-11-2550"
                                onClick={(event) => ui.activate("report-11-2550", event)}
                              >
                                <td data-native-key="report-11-2551">
                                  {ui.text("report-11-2552", 'MS pipe 1" C class (per m)')}
                                </td>
                                <td data-native-key="report-11-2553">{ui.text("report-11-2554", "268")}</td>
                                <td data-native-key="report-11-2555">{ui.text("report-11-2556", "331")}</td>
                                <td data-native-key="report-11-2557">{ui.text("report-11-2558", "+24 %")}</td>
                              </tr>
                            )}
                            {ui.visible("report-11-2559") && (
                              <tr
                                data-native-key="report-11-2559"
                                onClick={(event) => ui.activate("report-11-2559", event)}
                              >
                                <td data-native-key="report-11-2560">
                                  {ui.text("report-11-2561", "Vaporiser 150 kg/hr")}
                                </td>
                                <td data-native-key="report-11-2562">
                                  {ui.text("report-11-2563", "3,42,000")}
                                </td>
                                <td data-native-key="report-11-2564">
                                  {ui.text("report-11-2565", "4,05,000")}
                                </td>
                                <td data-native-key="report-11-2566">{ui.text("report-11-2567", "+18 %")}</td>
                              </tr>
                            )}
                          </>,
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
                {ui.text("report-11-2568", "\n  ")}
              </div>
              {ui.text("report-11-2569", "\n")}
              <div className={ui.className("report-11-2570", "rv")} data-native-key="report-11-2570">
                <div className={ui.className("report-11-2571", "rv-hero")} data-native-key="report-11-2571">
                  <button
                    type={"button"}
                    className={ui.className("report-11-2572", "rv-back")}
                    data-rv={"back"}
                    data-native-key="report-11-2572"
                    onClick={(event) => ui.activate("report-11-2572", event)}
                  >
                    {ui.text("report-11-2573", "‹ All reports")}
                  </button>
                  <div className={ui.className("report-11-2574", "rv-hrow")} data-native-key="report-11-2574">
                    <div
                      className={ui.className("report-11-2575", "rv-htxt")}
                      data-native-key="report-11-2575"
                    >
                      <span
                        className={ui.className("report-11-2576", "rv-no")}
                        data-native-key="report-11-2576"
                      >
                        {ui.text("report-11-2577", "REPORT 11")}
                      </span>
                      <h2
                        data-native-key="report-11-2578"
                        onClick={(event) => ui.fold("report-11-2578", event)}
                      >
                        {ui.text("report-11-2579", "Proposals")}
                      </h2>
                      <p data-native-key="report-11-2580">
                        {ui.text(
                          "report-11-2581",
                          "Every proposal from the Proposal Builder with the price basis it used, so a September proposal shows September’s LPG and fuel prices.",
                        )}
                      </p>
                    </div>
                    <div className={ui.className("report-11-2582", "rv-dl")} data-native-key="report-11-2582">
                      <button
                        type={"button"}
                        className={ui.className("report-11-2583", "x")}
                        data-rv={"xlsx"}
                        data-native-key="report-11-2583"
                        onClick={(event) => ui.activate("report-11-2583", event)}
                      >
                        {ui.text("report-11-2584", "⬇ Excel")}
                      </button>
                      <button
                        type={"button"}
                        className={ui.className("report-11-2585", "p")}
                        data-rv={"pdf"}
                        data-native-key="report-11-2585"
                        onClick={(event) => ui.activate("report-11-2585", event)}
                      >
                        {ui.text("report-11-2586", "⬇ PDF")}
                      </button>
                    </div>
                  </div>
                </div>
                <div
                  className={ui.className("report-11-2587", "card rv-ctl")}
                  data-native-key="report-11-2587"
                >
                  <label data-native-key="report-11-2588">
                    {ui.text("report-11-2589", "Period")}
                    <select
                      className={ui.className("report-11-2590", "select")}
                      data-rv={"p"}
                      data-native-key="report-11-2590"
                      value={ui.value("report-11-2590", "all")}
                      onChange={(event) => ui.change("report-11-2590", event.target.value, event)}
                    >
                      <option data-native-key="report-11-2591">
                        {ui.text("report-11-2592", "Whole report")}
                      </option>
                      <option data-native-key="report-11-2593">{ui.text("report-11-2594", "Today")}</option>
                      <option data-native-key="report-11-2595">
                        {ui.text("report-11-2596", "Yesterday")}
                      </option>
                      <option data-native-key="report-11-2597">
                        {ui.text("report-11-2598", "This week")}
                      </option>
                      <option data-native-key="report-11-2599">
                        {ui.text("report-11-2600", "Last week")}
                      </option>
                      <option data-native-key="report-11-2601">
                        {ui.text("report-11-2602", "This month")}
                      </option>
                      <option data-native-key="report-11-2603">
                        {ui.text("report-11-2604", "Last month")}
                      </option>
                      <option data-native-key="report-11-2605">
                        {ui.text("report-11-2606", "Last 3 months")}
                      </option>
                      <option data-native-key="report-11-2607">
                        {ui.text("report-11-2608", "Custom dates…")}
                      </option>
                    </select>
                  </label>
                  <label data-native-key="report-11-2609">
                    {ui.text("report-11-2610", "Owner")}
                    <select
                      className={ui.className("report-11-2611", "select")}
                      data-rvf={"owner"}
                      data-native-key="report-11-2611"
                      value={ui.value("report-11-2611", "")}
                      onChange={(event) => ui.change("report-11-2611", event.target.value, event)}
                    >
                      <option data-native-key="report-11-2612">{ui.text("report-11-2613", "All")}</option>
                      <option data-native-key="report-11-2614">
                        {ui.text("report-11-2615", "Amit Patil")}
                      </option>
                      <option data-native-key="report-11-2616">
                        {ui.text("report-11-2617", "Bijay Nayak")}
                      </option>
                      <option data-native-key="report-11-2618">{ui.text("report-11-2619", "Dhiraj")}</option>
                      <option data-native-key="report-11-2620">
                        {ui.text("report-11-2621", "Ravi Kumar")}
                      </option>
                      <option data-native-key="report-11-2622">
                        {ui.text("report-11-2623", "Ravi Teja")}
                      </option>
                      <option data-native-key="report-11-2624">
                        {ui.text("report-11-2625", "Sneha Verma")}
                      </option>
                    </select>
                  </label>
                  <label data-native-key="report-11-2626">
                    {ui.text("report-11-2627", "Status")}
                    <select
                      className={ui.className("report-11-2628", "select")}
                      data-rvf={"st"}
                      data-native-key="report-11-2628"
                      value={ui.value("report-11-2628", "")}
                      onChange={(event) => ui.change("report-11-2628", event.target.value, event)}
                    >
                      <option data-native-key="report-11-2629">{ui.text("report-11-2630", "All")}</option>
                      <option data-native-key="report-11-2631">
                        {ui.text("report-11-2632", "Accepted")}
                      </option>
                      <option data-native-key="report-11-2633">{ui.text("report-11-2634", "Lost")}</option>
                      <option data-native-key="report-11-2635">{ui.text("report-11-2636", "Revised")}</option>
                      <option data-native-key="report-11-2637">{ui.text("report-11-2638", "Sent")}</option>
                    </select>
                  </label>
                  <label data-native-key="report-11-2639">
                    {ui.text("report-11-2640", "Month")}
                    <select
                      className={ui.className("report-11-2641", "select")}
                      data-rvf={"m"}
                      data-native-key="report-11-2641"
                      value={ui.value("report-11-2641", "")}
                      onChange={(event) => ui.change("report-11-2641", event.target.value, event)}
                    >
                      <option data-native-key="report-11-2642">{ui.text("report-11-2643", "All")}</option>
                      <option data-native-key="report-11-2644">
                        {ui.text("report-11-2645", "Jul-2026")}
                      </option>
                      <option data-native-key="report-11-2646">
                        {ui.text("report-11-2647", "Aug-2026")}
                      </option>
                      <option data-native-key="report-11-2648">
                        {ui.text("report-11-2649", "Sep-2026")}
                      </option>
                      <option data-native-key="report-11-2650">
                        {ui.text("report-11-2651", "Oct-2026")}
                      </option>
                      <option data-native-key="report-11-2652">
                        {ui.text("report-11-2653", "Nov-2026")}
                      </option>
                    </select>
                  </label>
                  <button
                    type={"button"}
                    className={ui.className("report-11-2654", "btn")}
                    data-rv={"reset"}
                    data-native-key="report-11-2654"
                    onClick={(event) => ui.activate("report-11-2654", event)}
                  >
                    {ui.text("report-11-2655", "Reset")}
                  </button>
                  <div
                    className={ui.className("report-11-2656", "rv-scope")}
                    data-native-key="report-11-2656"
                  >
                    <b data-native-key="report-11-2657">
                      {ui.text("report-11-2658", "Proposals sent 01-Jul-2026 to 03-Dec-2026")}
                    </b>
                    {ui.text("report-11-2659", " · No filters (everything) · 28 of 28 rows")}
                    <span
                      className={ui.className("report-11-2660", "rv-hint")}
                      data-native-key="report-11-2660"
                    >
                      {ui.text("report-11-2661", "Click any bar, slice or number to see the rows behind it")}
                    </span>
                  </div>
                </div>
                <div className={ui.className("report-11-2662", "rv-tiles")} data-native-key="report-11-2662">
                  <div
                    className={ui.className("report-11-2663", "rv-tile")}
                    data-kpi={"0"}
                    title={"Click to see the rows behind Proposals sent"}
                    style={{ "--a": "#1B5E3F", "--t": "#E6F0EA" }}
                    data-native-key="report-11-2663"
                    onClick={(event) => ui.activate("report-11-2663", event)}
                  >
                    <div className={ui.className("report-11-2664", "l")} data-native-key="report-11-2664">
                      {ui.text("report-11-2665", "Proposals sent")}
                    </div>
                    <div className={ui.className("report-11-2666", "v")} data-native-key="report-11-2666">
                      {ui.text("report-11-2667", "28")}
                    </div>
                    <div
                      className={ui.className("report-11-2668", "s")}
                      data-native-key="report-11-2668"
                    ></div>
                  </div>
                  <div
                    className={ui.className("report-11-2669", "rv-tile")}
                    data-kpi={"1"}
                    title={"Click to see the rows behind Accepted"}
                    style={{ "--a": "#23875A", "--t": "#E3F1E7" }}
                    data-native-key="report-11-2669"
                    onClick={(event) => ui.activate("report-11-2669", event)}
                  >
                    <div className={ui.className("report-11-2670", "l")} data-native-key="report-11-2670">
                      {ui.text("report-11-2671", "Accepted")}
                    </div>
                    <div className={ui.className("report-11-2672", "v")} data-native-key="report-11-2672">
                      {ui.text("report-11-2673", "3")}
                    </div>
                    <div
                      className={ui.className("report-11-2674", "s")}
                      data-native-key="report-11-2674"
                    ></div>
                  </div>
                  <div
                    className={ui.className("report-11-2675", "rv-tile")}
                    data-kpi={"2"}
                    title={"Click to see the rows behind Win rate"}
                    style={{ "--a": "#B5462B", "--t": "#F8E5DF" }}
                    data-native-key="report-11-2675"
                    onClick={(event) => ui.activate("report-11-2675", event)}
                  >
                    <div className={ui.className("report-11-2676", "l")} data-native-key="report-11-2676">
                      {ui.text("report-11-2677", "Win rate")}
                    </div>
                    <div className={ui.className("report-11-2678", "v")} data-native-key="report-11-2678">
                      {ui.text("report-11-2679", "21.4%")}
                    </div>
                    <div className={ui.className("report-11-2680", "s")} data-native-key="report-11-2680">
                      {ui.text("report-11-2681", "accepted ÷ proposals sent (latest version)")}
                    </div>
                  </div>
                  <div
                    className={ui.className("report-11-2682", "rv-tile")}
                    data-kpi={"3"}
                    title={"Click to see the rows behind Open (awaiting reply)"}
                    style={{ "--a": "#2F5D8A", "--t": "#E3EBF4" }}
                    data-native-key="report-11-2682"
                    onClick={(event) => ui.activate("report-11-2682", event)}
                  >
                    <div className={ui.className("report-11-2683", "l")} data-native-key="report-11-2683">
                      {ui.text("report-11-2684", "Open (awaiting reply)")}
                    </div>
                    <div className={ui.className("report-11-2685", "v")} data-native-key="report-11-2685">
                      {ui.text("report-11-2686", "7")}
                    </div>
                    <div
                      className={ui.className("report-11-2687", "s")}
                      data-native-key="report-11-2687"
                    ></div>
                  </div>
                  <div
                    className={ui.className("report-11-2688", "rv-tile")}
                    data-kpi={"4"}
                    title={"Click to see the rows behind LPG accepted"}
                    style={{ "--a": "#6B4E8C", "--t": "#EEE8F3" }}
                    data-native-key="report-11-2688"
                    onClick={(event) => ui.activate("report-11-2688", event)}
                  >
                    <div className={ui.className("report-11-2689", "l")} data-native-key="report-11-2689">
                      {ui.text("report-11-2690", "LPG accepted")}
                    </div>
                    <div className={ui.className("report-11-2691", "v sm")} data-native-key="report-11-2691">
                      {ui.text("report-11-2692", "2,90,000 kg")}
                    </div>
                    <div className={ui.className("report-11-2693", "s")} data-native-key="report-11-2693">
                      {ui.text("report-11-2694", "kg / month")}
                    </div>
                  </div>
                  <div
                    className={ui.className("report-11-2695", "rv-tile")}
                    data-kpi={"5"}
                    title={"Click to see the rows behind Avg LPG price used"}
                    style={{ "--a": "#2E7D74", "--t": "#E2F0EE" }}
                    data-native-key="report-11-2695"
                    onClick={(event) => ui.activate("report-11-2695", event)}
                  >
                    <div className={ui.className("report-11-2696", "l")} data-native-key="report-11-2696">
                      {ui.text("report-11-2697", "Avg LPG price used")}
                    </div>
                    <div className={ui.className("report-11-2698", "v")} data-native-key="report-11-2698">
                      {ui.text("report-11-2699", "₹132.17")}
                    </div>
                    <div className={ui.className("report-11-2700", "s")} data-native-key="report-11-2700">
                      {ui.text("report-11-2701", "₹/kg, from the price basis")}
                    </div>
                  </div>
                </div>
                <div className={ui.className("report-11-2702", "rv-bd")} data-native-key="report-11-2702">
                  <div
                    className={ui.className("report-11-2703", "rv-card")}
                    style={{ "--a": "#1B5E3F" }}
                    data-native-key="report-11-2703"
                  >
                    <h4
                      data-native-key="report-11-2704"
                      onClick={(event) => ui.fold("report-11-2704", event)}
                    >
                      {ui.text("report-11-2705", "Proposals per month, by status")}
                    </h4>
                    <div className={ui.className("report-11-2706", "sub")} data-native-key="report-11-2706">
                      {ui.text("report-11-2707", "Count of rows")}
                    </div>
                    <div
                      className={ui.className("report-11-2708", "rvc-leg")}
                      data-native-key="report-11-2708"
                    >
                      <span data-native-key="report-11-2709">
                        <i style={{ background: "#2E8B57" }} data-native-key="report-11-2710"></i>
                        {ui.text("report-11-2711", "Accepted")}
                      </span>
                      <span data-native-key="report-11-2712">
                        <i style={{ background: "#D4A017" }} data-native-key="report-11-2713"></i>
                        {ui.text("report-11-2714", "Sent")}
                      </span>
                      <span data-native-key="report-11-2715">
                        <i style={{ background: "#D4A017" }} data-native-key="report-11-2716"></i>
                        {ui.text("report-11-2717", "Revised")}
                      </span>
                      <span data-native-key="report-11-2718">
                        <i style={{ background: "#C0392B" }} data-native-key="report-11-2719"></i>
                        {ui.text("report-11-2720", "Lost")}
                      </span>
                    </div>
                    <svg
                      viewBox={"0 0 560 230"}
                      width={"100%"}
                      role={"img"}
                      style={{ display: "block", fontFamily: "inherit", overflow: "visible" }}
                      data-native-key="report-11-2721"
                      onClick={(event) => ui.activate("report-11-2721", event)}
                    >
                      <line
                        x1={"46"}
                        x2={"552"}
                        y1={"200"}
                        y2={"200"}
                        stroke={"#ECE6D8"}
                        data-native-key="report-11-2722"
                      ></line>
                      <text
                        x={"40"}
                        y={"204"}
                        fontSize={"10"}
                        fill={"#5E6A63"}
                        textAnchor={"end"}
                        data-native-key="report-11-2723"
                      >
                        {ui.text("report-11-2724", "0")}
                      </text>
                      <line
                        x1={"46"}
                        x2={"552"}
                        y1={"155.5"}
                        y2={"155.5"}
                        stroke={"#ECE6D8"}
                        data-native-key="report-11-2725"
                      ></line>
                      <text
                        x={"40"}
                        y={"159.5"}
                        fontSize={"10"}
                        fill={"#5E6A63"}
                        textAnchor={"end"}
                        data-native-key="report-11-2726"
                      >
                        {ui.text("report-11-2727", "3")}
                      </text>
                      <line
                        x1={"46"}
                        x2={"552"}
                        y1={"111"}
                        y2={"111"}
                        stroke={"#ECE6D8"}
                        data-native-key="report-11-2728"
                      ></line>
                      <text
                        x={"40"}
                        y={"115"}
                        fontSize={"10"}
                        fill={"#5E6A63"}
                        textAnchor={"end"}
                        data-native-key="report-11-2729"
                      >
                        {ui.text("report-11-2730", "5")}
                      </text>
                      <line
                        x1={"46"}
                        x2={"552"}
                        y1={"66.5"}
                        y2={"66.5"}
                        stroke={"#ECE6D8"}
                        data-native-key="report-11-2731"
                      ></line>
                      <text
                        x={"40"}
                        y={"70.5"}
                        fontSize={"10"}
                        fill={"#5E6A63"}
                        textAnchor={"end"}
                        data-native-key="report-11-2732"
                      >
                        {ui.text("report-11-2733", "8")}
                      </text>
                      <line
                        x1={"46"}
                        x2={"552"}
                        y1={"22"}
                        y2={"22"}
                        stroke={"#ECE6D8"}
                        data-native-key="report-11-2734"
                      ></line>
                      <text
                        x={"40"}
                        y={"26"}
                        fontSize={"10"}
                        fill={"#5E6A63"}
                        textAnchor={"end"}
                        data-native-key="report-11-2735"
                      >
                        {ui.text("report-11-2736", "10")}
                      </text>
                      <g
                        className={ui.className("report-11-2737", "dd")}
                        data-dd={"0"}
                        data-cat={"Jul-2026"}
                        data-native-key="report-11-2737"
                        onClick={(event) => ui.activate("report-11-2737", event)}
                      >
                        <rect
                          x={"46"}
                          y={"22"}
                          width={"101.2"}
                          height={"208"}
                          fill={"transparent"}
                          data-native-key="report-11-2738"
                        ></rect>
                        <text
                          x={"96.6"}
                          y={"220"}
                          fontSize={"10"}
                          fill={"#5E6A63"}
                          textAnchor={"middle"}
                          data-native-key="report-11-2739"
                        >
                          {ui.text("report-11-2740", "Jul-2026")}
                        </text>
                      </g>
                      <rect
                        className={ui.className("report-11-2741", "dd")}
                        data-dd={"0"}
                        data-cat={"Jul-2026"}
                        data-sv={"Revised"}
                        x={"79.6"}
                        y={"164.4"}
                        width={"34"}
                        height={"35.6"}
                        rx={"0"}
                        fill={"#D4A017"}
                        data-native-key="report-11-2741"
                        onClick={(event) => ui.activate("report-11-2741", event)}
                      ></rect>
                      <rect
                        className={ui.className("report-11-2743", "dd")}
                        data-dd={"0"}
                        data-cat={"Jul-2026"}
                        data-sv={"Lost"}
                        x={"79.6"}
                        y={"146.6"}
                        width={"34"}
                        height={"17.8"}
                        rx={"3"}
                        fill={"#C0392B"}
                        data-native-key="report-11-2743"
                        onClick={(event) => ui.activate("report-11-2743", event)}
                      ></rect>
                      <g
                        className={ui.className("report-11-2745", "dd")}
                        data-dd={"0"}
                        data-cat={"Jul-2026"}
                        data-native-key="report-11-2745"
                        onClick={(event) => ui.activate("report-11-2745", event)}
                      >
                        <text
                          x={"96.6"}
                          y={"141.6"}
                          fontSize={"10.5"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"700"}
                          data-native-key="report-11-2746"
                        >
                          {ui.text("report-11-2747", "3")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-11-2748", "dd")}
                        data-dd={"0"}
                        data-cat={"Aug-2026"}
                        data-native-key="report-11-2748"
                        onClick={(event) => ui.activate("report-11-2748", event)}
                      >
                        <rect
                          x={"147.2"}
                          y={"22"}
                          width={"101.2"}
                          height={"208"}
                          fill={"transparent"}
                          data-native-key="report-11-2749"
                        ></rect>
                        <text
                          x={"197.79999999999998"}
                          y={"220"}
                          fontSize={"10"}
                          fill={"#5E6A63"}
                          textAnchor={"middle"}
                          data-native-key="report-11-2750"
                        >
                          {ui.text("report-11-2751", "Aug-2026")}
                        </text>
                      </g>
                      <rect
                        className={ui.className("report-11-2752", "dd")}
                        data-dd={"0"}
                        data-cat={"Aug-2026"}
                        data-sv={"Revised"}
                        x={"180.79999999999998"}
                        y={"93.2"}
                        width={"34"}
                        height={"106.8"}
                        rx={"0"}
                        fill={"#D4A017"}
                        data-native-key="report-11-2752"
                        onClick={(event) => ui.activate("report-11-2752", event)}
                      ></rect>
                      <rect
                        className={ui.className("report-11-2754", "dd")}
                        data-dd={"0"}
                        data-cat={"Aug-2026"}
                        data-sv={"Lost"}
                        x={"180.79999999999998"}
                        y={"75.4"}
                        width={"34"}
                        height={"17.8"}
                        rx={"3"}
                        fill={"#C0392B"}
                        data-native-key="report-11-2754"
                        onClick={(event) => ui.activate("report-11-2754", event)}
                      ></rect>
                      <g
                        className={ui.className("report-11-2756", "dd")}
                        data-dd={"0"}
                        data-cat={"Aug-2026"}
                        data-native-key="report-11-2756"
                        onClick={(event) => ui.activate("report-11-2756", event)}
                      >
                        <text
                          x={"197.79999999999998"}
                          y={"70.4"}
                          fontSize={"10.5"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"700"}
                          data-native-key="report-11-2757"
                        >
                          {ui.text("report-11-2758", "7")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-11-2759", "dd")}
                        data-dd={"0"}
                        data-cat={"Sep-2026"}
                        data-native-key="report-11-2759"
                        onClick={(event) => ui.activate("report-11-2759", event)}
                      >
                        <rect
                          x={"248.4"}
                          y={"22"}
                          width={"101.2"}
                          height={"208"}
                          fill={"transparent"}
                          data-native-key="report-11-2760"
                        ></rect>
                        <text
                          x={"299"}
                          y={"220"}
                          fontSize={"10"}
                          fill={"#5E6A63"}
                          textAnchor={"middle"}
                          data-native-key="report-11-2761"
                        >
                          {ui.text("report-11-2762", "Sep-2026")}
                        </text>
                      </g>
                      <rect
                        className={ui.className("report-11-2763", "dd")}
                        data-dd={"0"}
                        data-cat={"Sep-2026"}
                        data-sv={"Accepted"}
                        x={"282"}
                        y={"146.6"}
                        width={"34"}
                        height={"53.4"}
                        rx={"0"}
                        fill={"#2E8B57"}
                        data-native-key="report-11-2763"
                        onClick={(event) => ui.activate("report-11-2763", event)}
                      ></rect>
                      <g
                        className={ui.className("report-11-2765", "dd")}
                        data-dd={"0"}
                        data-cat={"Sep-2026"}
                        data-native-key="report-11-2765"
                        onClick={(event) => ui.activate("report-11-2765", event)}
                      >
                        <text
                          x={"299"}
                          y={"141.6"}
                          fontSize={"10.5"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"700"}
                          data-native-key="report-11-2766"
                        >
                          {ui.text("report-11-2767", "3")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-11-2768", "dd")}
                        data-dd={"0"}
                        data-cat={"Oct-2026"}
                        data-native-key="report-11-2768"
                        onClick={(event) => ui.activate("report-11-2768", event)}
                      >
                        <rect
                          x={"349.6"}
                          y={"22"}
                          width={"101.2"}
                          height={"208"}
                          fill={"transparent"}
                          data-native-key="report-11-2769"
                        ></rect>
                        <text
                          x={"400.20000000000005"}
                          y={"220"}
                          fontSize={"10"}
                          fill={"#5E6A63"}
                          textAnchor={"middle"}
                          data-native-key="report-11-2770"
                        >
                          {ui.text("report-11-2771", "Oct-2026")}
                        </text>
                      </g>
                      <rect
                        className={ui.className("report-11-2772", "dd")}
                        data-dd={"0"}
                        data-cat={"Oct-2026"}
                        data-sv={"Sent"}
                        x={"383.20000000000005"}
                        y={"146.6"}
                        width={"34"}
                        height={"53.4"}
                        rx={"0"}
                        fill={"#D4A017"}
                        data-native-key="report-11-2772"
                        onClick={(event) => ui.activate("report-11-2772", event)}
                      ></rect>
                      <rect
                        className={ui.className("report-11-2774", "dd")}
                        data-dd={"0"}
                        data-cat={"Oct-2026"}
                        data-sv={"Revised"}
                        x={"383.20000000000005"}
                        y={"75.39999999999999"}
                        width={"34"}
                        height={"71.2"}
                        rx={"0"}
                        fill={"#D4A017"}
                        data-native-key="report-11-2774"
                        onClick={(event) => ui.activate("report-11-2774", event)}
                      ></rect>
                      <rect
                        className={ui.className("report-11-2776", "dd")}
                        data-dd={"0"}
                        data-cat={"Oct-2026"}
                        data-sv={"Lost"}
                        x={"383.20000000000005"}
                        y={"57.599999999999994"}
                        width={"34"}
                        height={"17.8"}
                        rx={"3"}
                        fill={"#C0392B"}
                        data-native-key="report-11-2776"
                        onClick={(event) => ui.activate("report-11-2776", event)}
                      ></rect>
                      <g
                        className={ui.className("report-11-2778", "dd")}
                        data-dd={"0"}
                        data-cat={"Oct-2026"}
                        data-native-key="report-11-2778"
                        onClick={(event) => ui.activate("report-11-2778", event)}
                      >
                        <text
                          x={"400.20000000000005"}
                          y={"52.599999999999994"}
                          fontSize={"10.5"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"700"}
                          data-native-key="report-11-2779"
                        >
                          {ui.text("report-11-2780", "8")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-11-2781", "dd")}
                        data-dd={"0"}
                        data-cat={"Nov-2026"}
                        data-native-key="report-11-2781"
                        onClick={(event) => ui.activate("report-11-2781", event)}
                      >
                        <rect
                          x={"450.8"}
                          y={"22"}
                          width={"101.2"}
                          height={"208"}
                          fill={"transparent"}
                          data-native-key="report-11-2782"
                        ></rect>
                        <text
                          x={"501.40000000000003"}
                          y={"220"}
                          fontSize={"10"}
                          fill={"#5E6A63"}
                          textAnchor={"middle"}
                          data-native-key="report-11-2783"
                        >
                          {ui.text("report-11-2784", "Nov-2026")}
                        </text>
                      </g>
                      <rect
                        className={ui.className("report-11-2785", "dd")}
                        data-dd={"0"}
                        data-cat={"Nov-2026"}
                        data-sv={"Sent"}
                        x={"484.40000000000003"}
                        y={"128.8"}
                        width={"34"}
                        height={"71.2"}
                        rx={"0"}
                        fill={"#D4A017"}
                        data-native-key="report-11-2785"
                        onClick={(event) => ui.activate("report-11-2785", event)}
                      ></rect>
                      <rect
                        className={ui.className("report-11-2787", "dd")}
                        data-dd={"0"}
                        data-cat={"Nov-2026"}
                        data-sv={"Revised"}
                        x={"484.40000000000003"}
                        y={"93.20000000000002"}
                        width={"34"}
                        height={"35.6"}
                        rx={"0"}
                        fill={"#D4A017"}
                        data-native-key="report-11-2787"
                        onClick={(event) => ui.activate("report-11-2787", event)}
                      ></rect>
                      <rect
                        className={ui.className("report-11-2789", "dd")}
                        data-dd={"0"}
                        data-cat={"Nov-2026"}
                        data-sv={"Lost"}
                        x={"484.40000000000003"}
                        y={"75.40000000000002"}
                        width={"34"}
                        height={"17.8"}
                        rx={"3"}
                        fill={"#C0392B"}
                        data-native-key="report-11-2789"
                        onClick={(event) => ui.activate("report-11-2789", event)}
                      ></rect>
                      <g
                        className={ui.className("report-11-2791", "dd")}
                        data-dd={"0"}
                        data-cat={"Nov-2026"}
                        data-native-key="report-11-2791"
                        onClick={(event) => ui.activate("report-11-2791", event)}
                      >
                        <text
                          x={"501.40000000000003"}
                          y={"70.40000000000002"}
                          fontSize={"10.5"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"700"}
                          data-native-key="report-11-2792"
                        >
                          {ui.text("report-11-2793", "7")}
                        </text>
                      </g>
                    </svg>
                  </div>
                  <div
                    className={ui.className("report-11-2794", "rv-card")}
                    style={{ "--a": "#C08A1E" }}
                    data-native-key="report-11-2794"
                  >
                    <h4
                      data-native-key="report-11-2795"
                      onClick={(event) => ui.fold("report-11-2795", event)}
                    >
                      {ui.text("report-11-2796", "LPG price used in proposals")}
                    </h4>
                    <div className={ui.className("report-11-2797", "sub")} data-native-key="report-11-2797">
                      {ui.text(
                        "report-11-2798",
                        "₹/kg — follows the price basis in force when each was sent",
                      )}
                    </div>
                    <svg
                      viewBox={"0 0 560 230"}
                      width={"100%"}
                      role={"img"}
                      style={{ display: "block", fontFamily: "inherit", overflow: "visible" }}
                      data-native-key="report-11-2799"
                      onClick={(event) => ui.activate("report-11-2799", event)}
                    >
                      <line
                        x1={"46"}
                        x2={"552"}
                        y1={"200"}
                        y2={"200"}
                        stroke={"#ECE6D8"}
                        data-native-key="report-11-2800"
                      ></line>
                      <text
                        x={"40"}
                        y={"204"}
                        fontSize={"10"}
                        fill={"#5E6A63"}
                        textAnchor={"end"}
                        data-native-key="report-11-2801"
                      >
                        {ui.text("report-11-2802", "0")}
                      </text>
                      <line
                        x1={"46"}
                        x2={"552"}
                        y1={"155.5"}
                        y2={"155.5"}
                        stroke={"#ECE6D8"}
                        data-native-key="report-11-2803"
                      ></line>
                      <text
                        x={"40"}
                        y={"159.5"}
                        fontSize={"10"}
                        fill={"#5E6A63"}
                        textAnchor={"end"}
                        data-native-key="report-11-2804"
                      >
                        {ui.text("report-11-2805", "50")}
                      </text>
                      <line
                        x1={"46"}
                        x2={"552"}
                        y1={"111"}
                        y2={"111"}
                        stroke={"#ECE6D8"}
                        data-native-key="report-11-2806"
                      ></line>
                      <text
                        x={"40"}
                        y={"115"}
                        fontSize={"10"}
                        fill={"#5E6A63"}
                        textAnchor={"end"}
                        data-native-key="report-11-2807"
                      >
                        {ui.text("report-11-2808", "100")}
                      </text>
                      <line
                        x1={"46"}
                        x2={"552"}
                        y1={"66.5"}
                        y2={"66.5"}
                        stroke={"#ECE6D8"}
                        data-native-key="report-11-2809"
                      ></line>
                      <text
                        x={"40"}
                        y={"70.5"}
                        fontSize={"10"}
                        fill={"#5E6A63"}
                        textAnchor={"end"}
                        data-native-key="report-11-2810"
                      >
                        {ui.text("report-11-2811", "150")}
                      </text>
                      <line
                        x1={"46"}
                        x2={"552"}
                        y1={"22"}
                        y2={"22"}
                        stroke={"#ECE6D8"}
                        data-native-key="report-11-2812"
                      ></line>
                      <text
                        x={"40"}
                        y={"26"}
                        fontSize={"10"}
                        fill={"#5E6A63"}
                        textAnchor={"end"}
                        data-native-key="report-11-2813"
                      >
                        {ui.text("report-11-2814", "200")}
                      </text>
                      <g
                        className={ui.className("report-11-2815", "dd")}
                        data-dd={"1"}
                        data-cat={"Jul-2026"}
                        data-native-key="report-11-2815"
                        onClick={(event) => ui.activate("report-11-2815", event)}
                      >
                        <rect
                          x={"46"}
                          y={"22"}
                          width={"101.2"}
                          height={"208"}
                          fill={"transparent"}
                          data-native-key="report-11-2816"
                        ></rect>
                        <text
                          x={"96.6"}
                          y={"220"}
                          fontSize={"10"}
                          fill={"#5E6A63"}
                          textAnchor={"middle"}
                          data-native-key="report-11-2817"
                        >
                          {ui.text("report-11-2818", "Jul-2026")}
                        </text>
                      </g>
                      <rect
                        className={ui.className("report-11-2819", "dd")}
                        data-dd={"1"}
                        data-cat={"Jul-2026"}
                        x={"79.6"}
                        y={"85.724"}
                        width={"34"}
                        height={"114.276"}
                        rx={"3"}
                        fill={"#C08A1E"}
                        data-native-key="report-11-2819"
                        onClick={(event) => ui.activate("report-11-2819", event)}
                      ></rect>
                      <g
                        className={ui.className("report-11-2821", "dd")}
                        data-dd={"1"}
                        data-cat={"Jul-2026"}
                        data-native-key="report-11-2821"
                        onClick={(event) => ui.activate("report-11-2821", event)}
                      >
                        <text
                          x={"96.6"}
                          y={"80.724"}
                          fontSize={"10.5"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"700"}
                          data-native-key="report-11-2822"
                        >
                          {ui.text("report-11-2823", "128")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-11-2824", "dd")}
                        data-dd={"1"}
                        data-cat={"Aug-2026"}
                        data-native-key="report-11-2824"
                        onClick={(event) => ui.activate("report-11-2824", event)}
                      >
                        <rect
                          x={"147.2"}
                          y={"22"}
                          width={"101.2"}
                          height={"208"}
                          fill={"transparent"}
                          data-native-key="report-11-2825"
                        ></rect>
                        <text
                          x={"197.79999999999998"}
                          y={"220"}
                          fontSize={"10"}
                          fill={"#5E6A63"}
                          textAnchor={"middle"}
                          data-native-key="report-11-2826"
                        >
                          {ui.text("report-11-2827", "Aug-2026")}
                        </text>
                      </g>
                      <rect
                        className={ui.className("report-11-2828", "dd")}
                        data-dd={"1"}
                        data-cat={"Aug-2026"}
                        x={"180.79999999999998"}
                        y={"84.16649999999998"}
                        width={"34"}
                        height={"115.83350000000002"}
                        rx={"3"}
                        fill={"#C08A1E"}
                        data-native-key="report-11-2828"
                        onClick={(event) => ui.activate("report-11-2828", event)}
                      ></rect>
                      <g
                        className={ui.className("report-11-2830", "dd")}
                        data-dd={"1"}
                        data-cat={"Aug-2026"}
                        data-native-key="report-11-2830"
                        onClick={(event) => ui.activate("report-11-2830", event)}
                      >
                        <text
                          x={"197.79999999999998"}
                          y={"79.16649999999998"}
                          fontSize={"10.5"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"700"}
                          data-native-key="report-11-2831"
                        >
                          {ui.text("report-11-2832", "130")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-11-2833", "dd")}
                        data-dd={"1"}
                        data-cat={"Sep-2026"}
                        data-native-key="report-11-2833"
                        onClick={(event) => ui.activate("report-11-2833", event)}
                      >
                        <rect
                          x={"248.4"}
                          y={"22"}
                          width={"101.2"}
                          height={"208"}
                          fill={"transparent"}
                          data-native-key="report-11-2834"
                        ></rect>
                        <text
                          x={"299"}
                          y={"220"}
                          fontSize={"10"}
                          fill={"#5E6A63"}
                          textAnchor={"middle"}
                          data-native-key="report-11-2835"
                        >
                          {ui.text("report-11-2836", "Sep-2026")}
                        </text>
                      </g>
                      <rect
                        className={ui.className("report-11-2837", "dd")}
                        data-dd={"1"}
                        data-cat={"Sep-2026"}
                        x={"282"}
                        y={"81.0693"}
                        width={"34"}
                        height={"118.9307"}
                        rx={"3"}
                        fill={"#C08A1E"}
                        data-native-key="report-11-2837"
                        onClick={(event) => ui.activate("report-11-2837", event)}
                      ></rect>
                      <g
                        className={ui.className("report-11-2839", "dd")}
                        data-dd={"1"}
                        data-cat={"Sep-2026"}
                        data-native-key="report-11-2839"
                        onClick={(event) => ui.activate("report-11-2839", event)}
                      >
                        <text
                          x={"299"}
                          y={"76.0693"}
                          fontSize={"10.5"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"700"}
                          data-native-key="report-11-2840"
                        >
                          {ui.text("report-11-2841", "134")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-11-2842", "dd")}
                        data-dd={"1"}
                        data-cat={"Oct-2026"}
                        data-native-key="report-11-2842"
                        onClick={(event) => ui.activate("report-11-2842", event)}
                      >
                        <rect
                          x={"349.6"}
                          y={"22"}
                          width={"101.2"}
                          height={"208"}
                          fill={"transparent"}
                          data-native-key="report-11-2843"
                        ></rect>
                        <text
                          x={"400.20000000000005"}
                          y={"220"}
                          fontSize={"10"}
                          fill={"#5E6A63"}
                          textAnchor={"middle"}
                          data-native-key="report-11-2844"
                        >
                          {ui.text("report-11-2845", "Oct-2026")}
                        </text>
                      </g>
                      <rect
                        className={ui.className("report-11-2846", "dd")}
                        data-dd={"1"}
                        data-cat={"Oct-2026"}
                        x={"383.20000000000005"}
                        y={"79.761"}
                        width={"34"}
                        height={"120.239"}
                        rx={"3"}
                        fill={"#C08A1E"}
                        data-native-key="report-11-2846"
                        onClick={(event) => ui.activate("report-11-2846", event)}
                      ></rect>
                      <g
                        className={ui.className("report-11-2848", "dd")}
                        data-dd={"1"}
                        data-cat={"Oct-2026"}
                        data-native-key="report-11-2848"
                        onClick={(event) => ui.activate("report-11-2848", event)}
                      >
                        <text
                          x={"400.20000000000005"}
                          y={"74.761"}
                          fontSize={"10.5"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"700"}
                          data-native-key="report-11-2849"
                        >
                          {ui.text("report-11-2850", "135")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-11-2851", "dd")}
                        data-dd={"1"}
                        data-cat={"Nov-2026"}
                        data-native-key="report-11-2851"
                        onClick={(event) => ui.activate("report-11-2851", event)}
                      >
                        <rect
                          x={"450.8"}
                          y={"22"}
                          width={"101.2"}
                          height={"208"}
                          fill={"transparent"}
                          data-native-key="report-11-2852"
                        ></rect>
                        <text
                          x={"501.40000000000003"}
                          y={"220"}
                          fontSize={"10"}
                          fill={"#5E6A63"}
                          textAnchor={"middle"}
                          data-native-key="report-11-2853"
                        >
                          {ui.text("report-11-2854", "Nov-2026")}
                        </text>
                      </g>
                      <rect
                        className={ui.className("report-11-2855", "dd")}
                        data-dd={"1"}
                        data-cat={"Nov-2026"}
                        x={"484.40000000000003"}
                        y={"82.6535"}
                        width={"34"}
                        height={"117.3465"}
                        rx={"3"}
                        fill={"#C08A1E"}
                        data-native-key="report-11-2855"
                        onClick={(event) => ui.activate("report-11-2855", event)}
                      ></rect>
                      <g
                        className={ui.className("report-11-2857", "dd")}
                        data-dd={"1"}
                        data-cat={"Nov-2026"}
                        data-native-key="report-11-2857"
                        onClick={(event) => ui.activate("report-11-2857", event)}
                      >
                        <text
                          x={"501.40000000000003"}
                          y={"77.6535"}
                          fontSize={"10.5"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"700"}
                          data-native-key="report-11-2858"
                        >
                          {ui.text("report-11-2859", "132")}
                        </text>
                      </g>
                    </svg>
                  </div>
                  <div
                    className={ui.className("report-11-2860", "rv-card")}
                    style={{ "--a": "#B5462B" }}
                    data-native-key="report-11-2860"
                  >
                    <h4
                      data-native-key="report-11-2861"
                      onClick={(event) => ui.fold("report-11-2861", event)}
                    >
                      {ui.text("report-11-2862", "Proposals by owner")}
                    </h4>
                    <div className={ui.className("report-11-2863", "sub")} data-native-key="report-11-2863">
                      {ui.text("report-11-2864", "Count of rows")}
                    </div>
                    <div
                      className={ui.className("report-11-2865", "rvc-leg")}
                      data-native-key="report-11-2865"
                    >
                      <span data-native-key="report-11-2866">
                        <i style={{ background: "#2E8B57" }} data-native-key="report-11-2867"></i>
                        {ui.text("report-11-2868", "Accepted")}
                      </span>
                      <span data-native-key="report-11-2869">
                        <i style={{ background: "#D4A017" }} data-native-key="report-11-2870"></i>
                        {ui.text("report-11-2871", "Sent")}
                      </span>
                      <span data-native-key="report-11-2872">
                        <i style={{ background: "#D4A017" }} data-native-key="report-11-2873"></i>
                        {ui.text("report-11-2874", "Revised")}
                      </span>
                      <span data-native-key="report-11-2875">
                        <i style={{ background: "#C0392B" }} data-native-key="report-11-2876"></i>
                        {ui.text("report-11-2877", "Lost")}
                      </span>
                    </div>
                    <svg
                      viewBox={"0 0 560 160"}
                      width={"100%"}
                      role={"img"}
                      style={{ display: "block", fontFamily: "inherit", overflow: "visible" }}
                      data-native-key="report-11-2878"
                      onClick={(event) => ui.activate("report-11-2878", event)}
                    >
                      <g
                        className={ui.className("report-11-2879", "dd")}
                        data-dd={"2"}
                        data-cat={"Sneha Verma"}
                        data-native-key="report-11-2879"
                        onClick={(event) => ui.activate("report-11-2879", event)}
                      >
                        <rect
                          x={"0"}
                          y={"4"}
                          width={"560"}
                          height={"24"}
                          fill={"transparent"}
                          data-native-key="report-11-2880"
                        ></rect>
                        <rect
                          x={"180"}
                          y={"7"}
                          width={"284"}
                          height={"16"}
                          rx={"4"}
                          fill={"#F4F1EA"}
                          data-native-key="report-11-2881"
                        ></rect>
                        <text
                          x={"0"}
                          y={"19"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-11-2882"
                        >
                          {ui.text("report-11-2883", "Sneha Verma")}
                        </text>
                        <text
                          x={"560"}
                          y={"19"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"end"}
                          fontWeight={"700"}
                          data-native-key="report-11-2884"
                        >
                          {ui.text("report-11-2885", "15")}
                        </text>
                      </g>
                      <rect
                        className={ui.className("report-11-2886", "dd")}
                        data-dd={"2"}
                        data-cat={"Sneha Verma"}
                        data-sv={"Accepted"}
                        x={"180"}
                        y={"7"}
                        width={"37.86666666666667"}
                        height={"16"}
                        rx={"0"}
                        fill={"#2E8B57"}
                        data-native-key="report-11-2886"
                        onClick={(event) => ui.activate("report-11-2886", event)}
                      ></rect>
                      <rect
                        className={ui.className("report-11-2888", "dd")}
                        data-dd={"2"}
                        data-cat={"Sneha Verma"}
                        data-sv={"Sent"}
                        x={"217.86666666666667"}
                        y={"7"}
                        width={"75.73333333333333"}
                        height={"16"}
                        rx={"0"}
                        fill={"#D4A017"}
                        data-native-key="report-11-2888"
                        onClick={(event) => ui.activate("report-11-2888", event)}
                      ></rect>
                      <rect
                        className={ui.className("report-11-2890", "dd")}
                        data-dd={"2"}
                        data-cat={"Sneha Verma"}
                        data-sv={"Revised"}
                        x={"293.6"}
                        y={"7"}
                        width={"170.4"}
                        height={"16"}
                        rx={"0"}
                        fill={"#D4A017"}
                        data-native-key="report-11-2890"
                        onClick={(event) => ui.activate("report-11-2890", event)}
                      ></rect>
                      <g
                        className={ui.className("report-11-2892", "dd")}
                        data-dd={"2"}
                        data-cat={"Dhiraj"}
                        data-native-key="report-11-2892"
                        onClick={(event) => ui.activate("report-11-2892", event)}
                      >
                        <rect
                          x={"0"}
                          y={"30"}
                          width={"560"}
                          height={"24"}
                          fill={"transparent"}
                          data-native-key="report-11-2893"
                        ></rect>
                        <rect
                          x={"180"}
                          y={"33"}
                          width={"284"}
                          height={"16"}
                          rx={"4"}
                          fill={"#F4F1EA"}
                          data-native-key="report-11-2894"
                        ></rect>
                        <text
                          x={"0"}
                          y={"45"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-11-2895"
                        >
                          {ui.text("report-11-2896", "Dhiraj")}
                        </text>
                        <text
                          x={"560"}
                          y={"45"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"end"}
                          fontWeight={"700"}
                          data-native-key="report-11-2897"
                        >
                          {ui.text("report-11-2898", "5")}
                        </text>
                      </g>
                      <rect
                        className={ui.className("report-11-2899", "dd")}
                        data-dd={"2"}
                        data-cat={"Dhiraj"}
                        data-sv={"Accepted"}
                        x={"180"}
                        y={"33"}
                        width={"18.933333333333334"}
                        height={"16"}
                        rx={"0"}
                        fill={"#2E8B57"}
                        data-native-key="report-11-2899"
                        onClick={(event) => ui.activate("report-11-2899", event)}
                      ></rect>
                      <rect
                        className={ui.className("report-11-2901", "dd")}
                        data-dd={"2"}
                        data-cat={"Dhiraj"}
                        data-sv={"Revised"}
                        x={"198.93333333333334"}
                        y={"33"}
                        width={"56.800000000000004"}
                        height={"16"}
                        rx={"0"}
                        fill={"#D4A017"}
                        data-native-key="report-11-2901"
                        onClick={(event) => ui.activate("report-11-2901", event)}
                      ></rect>
                      <rect
                        className={ui.className("report-11-2903", "dd")}
                        data-dd={"2"}
                        data-cat={"Dhiraj"}
                        data-sv={"Lost"}
                        x={"255.73333333333335"}
                        y={"33"}
                        width={"18.933333333333334"}
                        height={"16"}
                        rx={"0"}
                        fill={"#C0392B"}
                        data-native-key="report-11-2903"
                        onClick={(event) => ui.activate("report-11-2903", event)}
                      ></rect>
                      <g
                        className={ui.className("report-11-2905", "dd")}
                        data-dd={"2"}
                        data-cat={"Ravi Kumar"}
                        data-native-key="report-11-2905"
                        onClick={(event) => ui.activate("report-11-2905", event)}
                      >
                        <rect
                          x={"0"}
                          y={"56"}
                          width={"560"}
                          height={"24"}
                          fill={"transparent"}
                          data-native-key="report-11-2906"
                        ></rect>
                        <rect
                          x={"180"}
                          y={"59"}
                          width={"284"}
                          height={"16"}
                          rx={"4"}
                          fill={"#F4F1EA"}
                          data-native-key="report-11-2907"
                        ></rect>
                        <text
                          x={"0"}
                          y={"71"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-11-2908"
                        >
                          {ui.text("report-11-2909", "Ravi Kumar")}
                        </text>
                        <text
                          x={"560"}
                          y={"71"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"end"}
                          fontWeight={"700"}
                          data-native-key="report-11-2910"
                        >
                          {ui.text("report-11-2911", "3")}
                        </text>
                      </g>
                      <rect
                        className={ui.className("report-11-2912", "dd")}
                        data-dd={"2"}
                        data-cat={"Ravi Kumar"}
                        data-sv={"Sent"}
                        x={"180"}
                        y={"59"}
                        width={"18.933333333333334"}
                        height={"16"}
                        rx={"0"}
                        fill={"#D4A017"}
                        data-native-key="report-11-2912"
                        onClick={(event) => ui.activate("report-11-2912", event)}
                      ></rect>
                      <rect
                        className={ui.className("report-11-2914", "dd")}
                        data-dd={"2"}
                        data-cat={"Ravi Kumar"}
                        data-sv={"Revised"}
                        x={"198.93333333333334"}
                        y={"59"}
                        width={"18.933333333333334"}
                        height={"16"}
                        rx={"0"}
                        fill={"#D4A017"}
                        data-native-key="report-11-2914"
                        onClick={(event) => ui.activate("report-11-2914", event)}
                      ></rect>
                      <rect
                        className={ui.className("report-11-2916", "dd")}
                        data-dd={"2"}
                        data-cat={"Ravi Kumar"}
                        data-sv={"Lost"}
                        x={"217.86666666666667"}
                        y={"59"}
                        width={"18.933333333333334"}
                        height={"16"}
                        rx={"0"}
                        fill={"#C0392B"}
                        data-native-key="report-11-2916"
                        onClick={(event) => ui.activate("report-11-2916", event)}
                      ></rect>
                      <g
                        className={ui.className("report-11-2918", "dd")}
                        data-dd={"2"}
                        data-cat={"Bijay Nayak"}
                        data-native-key="report-11-2918"
                        onClick={(event) => ui.activate("report-11-2918", event)}
                      >
                        <rect
                          x={"0"}
                          y={"82"}
                          width={"560"}
                          height={"24"}
                          fill={"transparent"}
                          data-native-key="report-11-2919"
                        ></rect>
                        <rect
                          x={"180"}
                          y={"85"}
                          width={"284"}
                          height={"16"}
                          rx={"4"}
                          fill={"#F4F1EA"}
                          data-native-key="report-11-2920"
                        ></rect>
                        <text
                          x={"0"}
                          y={"97"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-11-2921"
                        >
                          {ui.text("report-11-2922", "Bijay Nayak")}
                        </text>
                        <text
                          x={"560"}
                          y={"97"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"end"}
                          fontWeight={"700"}
                          data-native-key="report-11-2923"
                        >
                          {ui.text("report-11-2924", "2")}
                        </text>
                      </g>
                      <rect
                        className={ui.className("report-11-2925", "dd")}
                        data-dd={"2"}
                        data-cat={"Bijay Nayak"}
                        data-sv={"Sent"}
                        x={"180"}
                        y={"85"}
                        width={"18.933333333333334"}
                        height={"16"}
                        rx={"0"}
                        fill={"#D4A017"}
                        data-native-key="report-11-2925"
                        onClick={(event) => ui.activate("report-11-2925", event)}
                      ></rect>
                      <rect
                        className={ui.className("report-11-2927", "dd")}
                        data-dd={"2"}
                        data-cat={"Bijay Nayak"}
                        data-sv={"Lost"}
                        x={"198.93333333333334"}
                        y={"85"}
                        width={"18.933333333333334"}
                        height={"16"}
                        rx={"0"}
                        fill={"#C0392B"}
                        data-native-key="report-11-2927"
                        onClick={(event) => ui.activate("report-11-2927", event)}
                      ></rect>
                      <g
                        className={ui.className("report-11-2929", "dd")}
                        data-dd={"2"}
                        data-cat={"Ravi Teja"}
                        data-native-key="report-11-2929"
                        onClick={(event) => ui.activate("report-11-2929", event)}
                      >
                        <rect
                          x={"0"}
                          y={"108"}
                          width={"560"}
                          height={"24"}
                          fill={"transparent"}
                          data-native-key="report-11-2930"
                        ></rect>
                        <rect
                          x={"180"}
                          y={"111"}
                          width={"284"}
                          height={"16"}
                          rx={"4"}
                          fill={"#F4F1EA"}
                          data-native-key="report-11-2931"
                        ></rect>
                        <text
                          x={"0"}
                          y={"123"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-11-2932"
                        >
                          {ui.text("report-11-2933", "Ravi Teja")}
                        </text>
                        <text
                          x={"560"}
                          y={"123"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"end"}
                          fontWeight={"700"}
                          data-native-key="report-11-2934"
                        >
                          {ui.text("report-11-2935", "2")}
                        </text>
                      </g>
                      <rect
                        className={ui.className("report-11-2936", "dd")}
                        data-dd={"2"}
                        data-cat={"Ravi Teja"}
                        data-sv={"Sent"}
                        x={"180"}
                        y={"111"}
                        width={"18.933333333333334"}
                        height={"16"}
                        rx={"0"}
                        fill={"#D4A017"}
                        data-native-key="report-11-2936"
                        onClick={(event) => ui.activate("report-11-2936", event)}
                      ></rect>
                      <rect
                        className={ui.className("report-11-2938", "dd")}
                        data-dd={"2"}
                        data-cat={"Ravi Teja"}
                        data-sv={"Revised"}
                        x={"198.93333333333334"}
                        y={"111"}
                        width={"18.933333333333334"}
                        height={"16"}
                        rx={"0"}
                        fill={"#D4A017"}
                        data-native-key="report-11-2938"
                        onClick={(event) => ui.activate("report-11-2938", event)}
                      ></rect>
                      <g
                        className={ui.className("report-11-2940", "dd")}
                        data-dd={"2"}
                        data-cat={"Amit Patil"}
                        data-native-key="report-11-2940"
                        onClick={(event) => ui.activate("report-11-2940", event)}
                      >
                        <rect
                          x={"0"}
                          y={"134"}
                          width={"560"}
                          height={"24"}
                          fill={"transparent"}
                          data-native-key="report-11-2941"
                        ></rect>
                        <rect
                          x={"180"}
                          y={"137"}
                          width={"284"}
                          height={"16"}
                          rx={"4"}
                          fill={"#F4F1EA"}
                          data-native-key="report-11-2942"
                        ></rect>
                        <text
                          x={"0"}
                          y={"149"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-11-2943"
                        >
                          {ui.text("report-11-2944", "Amit Patil")}
                        </text>
                        <text
                          x={"560"}
                          y={"149"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"end"}
                          fontWeight={"700"}
                          data-native-key="report-11-2945"
                        >
                          {ui.text("report-11-2946", "1")}
                        </text>
                      </g>
                      <rect
                        className={ui.className("report-11-2947", "dd")}
                        data-dd={"2"}
                        data-cat={"Amit Patil"}
                        data-sv={"Lost"}
                        x={"180"}
                        y={"137"}
                        width={"18.933333333333334"}
                        height={"16"}
                        rx={"0"}
                        fill={"#C0392B"}
                        data-native-key="report-11-2947"
                        onClick={(event) => ui.activate("report-11-2947", event)}
                      ></rect>
                    </svg>
                  </div>
                  <div
                    className={ui.className("report-11-2949", "rv-card")}
                    style={{ "--a": "#2F5D8A" }}
                    data-native-key="report-11-2949"
                  >
                    <h4
                      data-native-key="report-11-2950"
                      onClick={(event) => ui.fold("report-11-2950", event)}
                    >
                      {ui.text("report-11-2951", "Saving offered by fuel replaced")}
                    </h4>
                    <div className={ui.className("report-11-2952", "sub")} data-native-key="report-11-2952">
                      {ui.text("report-11-2953", "Total saving ₹/month")}
                    </div>
                    <svg
                      viewBox={"0 0 540 190"}
                      width={"100%"}
                      role={"img"}
                      style={{ display: "block", fontFamily: "inherit", overflow: "visible" }}
                      data-native-key="report-11-2954"
                      onClick={(event) => ui.activate("report-11-2954", event)}
                    >
                      <path
                        className={ui.className("report-11-2955", "dd")}
                        data-dd={"3"}
                        data-cat={"LDO"}
                        d={"M92.00 12.00 A80 80 0 1 1 12.35 99.43 L42.22 96.65 A50 50 0 1 0 92.00 42.00 Z"}
                        fill={"#1B5E3F"}
                        stroke={"#fff"}
                        strokeWidth={"2"}
                        data-native-key="report-11-2955"
                        onClick={(event) => ui.activate("report-11-2955", event)}
                      ></path>
                      <path
                        className={ui.className("report-11-2957", "dd")}
                        data-dd={"3"}
                        data-cat={"HSD / diesel"}
                        d={"M12.35 99.43 A80 80 0 0 1 31.49 39.66 L54.18 59.29 A50 50 0 0 0 42.22 96.65 Z"}
                        fill={"#C08A1E"}
                        stroke={"#fff"}
                        strokeWidth={"2"}
                        data-native-key="report-11-2957"
                        onClick={(event) => ui.activate("report-11-2957", event)}
                      ></path>
                      <path
                        className={ui.className("report-11-2959", "dd")}
                        data-dd={"3"}
                        data-cat={"Already on LPG"}
                        d={"M31.49 39.66 A80 80 0 0 1 68.88 15.41 L77.55 44.13 A50 50 0 0 0 54.18 59.29 Z"}
                        fill={"#2F5D8A"}
                        stroke={"#fff"}
                        strokeWidth={"2"}
                        data-native-key="report-11-2959"
                        onClick={(event) => ui.activate("report-11-2959", event)}
                      ></path>
                      <path
                        className={ui.className("report-11-2961", "dd")}
                        data-dd={"3"}
                        data-cat={"Furnace oil"}
                        d={"M68.88 15.41 A80 80 0 0 1 92.00 12.00 L92.00 42.00 A50 50 0 0 0 77.55 44.13 Z"}
                        fill={"#B5462B"}
                        stroke={"#fff"}
                        strokeWidth={"2"}
                        data-native-key="report-11-2961"
                        onClick={(event) => ui.activate("report-11-2961", event)}
                      ></path>
                      <text
                        x={"92"}
                        y={"90"}
                        fontSize={"20"}
                        fill={"#1F2421"}
                        textAnchor={"middle"}
                        fontWeight={"700"}
                        data-native-key="report-11-2963"
                      >
                        {ui.text("report-11-2964", "₹1.2Cr")}
                      </text>
                      <text
                        x={"92"}
                        y={"108"}
                        fontSize={"10.5"}
                        fill={"#5E6A63"}
                        textAnchor={"middle"}
                        data-native-key="report-11-2965"
                      >
                        {ui.text("report-11-2966", "total")}
                      </text>
                      <g
                        className={ui.className("report-11-2967", "dd")}
                        data-dd={"3"}
                        data-cat={"LDO"}
                        data-native-key="report-11-2967"
                        onClick={(event) => ui.activate("report-11-2967", event)}
                      >
                        <rect
                          x={"204"}
                          y={"7"}
                          width={"322"}
                          height={"21"}
                          fill={"transparent"}
                          data-native-key="report-11-2968"
                        ></rect>
                        <rect
                          x={"210"}
                          y={"12"}
                          width={"12"}
                          height={"12"}
                          rx={"3"}
                          fill={"#1B5E3F"}
                          data-native-key="report-11-2969"
                        ></rect>
                        <text
                          x={"230"}
                          y={"22"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-11-2970"
                        >
                          {ui.text("report-11-2971", "LDO")}
                        </text>
                        <text
                          x={"520"}
                          y={"22"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"end"}
                          fontWeight={"600"}
                          data-native-key="report-11-2972"
                        >
                          {ui.text("report-11-2973", "₹87.8L  ·  74%")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-11-2974", "dd")}
                        data-dd={"3"}
                        data-cat={"HSD / diesel"}
                        data-native-key="report-11-2974"
                        onClick={(event) => ui.activate("report-11-2974", event)}
                      >
                        <rect
                          x={"204"}
                          y={"29"}
                          width={"322"}
                          height={"21"}
                          fill={"transparent"}
                          data-native-key="report-11-2975"
                        ></rect>
                        <rect
                          x={"210"}
                          y={"34"}
                          width={"12"}
                          height={"12"}
                          rx={"3"}
                          fill={"#C08A1E"}
                          data-native-key="report-11-2976"
                        ></rect>
                        <text
                          x={"230"}
                          y={"44"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-11-2977"
                        >
                          {ui.text("report-11-2978", "HSD / diesel")}
                        </text>
                        <text
                          x={"520"}
                          y={"44"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"end"}
                          fontWeight={"600"}
                          data-native-key="report-11-2979"
                        >
                          {ui.text("report-11-2980", "₹15.3L  ·  13%")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-11-2981", "dd")}
                        data-dd={"3"}
                        data-cat={"Already on LPG"}
                        data-native-key="report-11-2981"
                        onClick={(event) => ui.activate("report-11-2981", event)}
                      >
                        <rect
                          x={"204"}
                          y={"51"}
                          width={"322"}
                          height={"21"}
                          fill={"transparent"}
                          data-native-key="report-11-2982"
                        ></rect>
                        <rect
                          x={"210"}
                          y={"56"}
                          width={"12"}
                          height={"12"}
                          rx={"3"}
                          fill={"#2F5D8A"}
                          data-native-key="report-11-2983"
                        ></rect>
                        <text
                          x={"230"}
                          y={"66"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-11-2984"
                        >
                          {ui.text("report-11-2985", "Already on LPG")}
                        </text>
                        <text
                          x={"520"}
                          y={"66"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"end"}
                          fontWeight={"600"}
                          data-native-key="report-11-2986"
                        >
                          {ui.text("report-11-2987", "₹10.7L  ·  9%")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-11-2988", "dd")}
                        data-dd={"3"}
                        data-cat={"Furnace oil"}
                        data-native-key="report-11-2988"
                        onClick={(event) => ui.activate("report-11-2988", event)}
                      >
                        <rect
                          x={"204"}
                          y={"73"}
                          width={"322"}
                          height={"21"}
                          fill={"transparent"}
                          data-native-key="report-11-2989"
                        ></rect>
                        <rect
                          x={"210"}
                          y={"78"}
                          width={"12"}
                          height={"12"}
                          rx={"3"}
                          fill={"#B5462B"}
                          data-native-key="report-11-2990"
                        ></rect>
                        <text
                          x={"230"}
                          y={"88"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-11-2991"
                        >
                          {ui.text("report-11-2992", "Furnace oil")}
                        </text>
                        <text
                          x={"520"}
                          y={"88"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"end"}
                          fontWeight={"600"}
                          data-native-key="report-11-2993"
                        >
                          {ui.text("report-11-2994", "₹5.6L  ·  5%")}
                        </text>
                      </g>
                    </svg>
                  </div>
                </div>
                <div
                  className={ui.className("report-11-2995", "rv-card rv-rows")}
                  style={{ "--a": "#2F5D8A" }}
                  data-native-key="report-11-2995"
                >
                  <h4 data-native-key="report-11-2996" onClick={(event) => ui.fold("report-11-2996", event)}>
                    {ui.text("report-11-2997", "All rows")}
                  </h4>
                  <div className={ui.className("report-11-2998", "sub")} data-native-key="report-11-2998">
                    {ui.text(
                      "report-11-2999",
                      "Exactly what the Excel Data sheet holds · click a lead to open it · source: Proposal Builder (Generate proposal from the lead page) and Priority parameters › Price basis history",
                    )}
                  </div>
                  <div className={ui.className("report-11-3000", "rv-tbl")} data-native-key="report-11-3000">
                    <table
                      className={ui.className("report-11-3001", "rv-t")}
                      data-native-key="report-11-3001"
                    >
                      <thead data-native-key="report-11-3002">
                        <tr
                          data-native-key="report-11-3003"
                          onClick={(event) => ui.activate("report-11-3003", event)}
                        >
                          <th
                            className={ui.className("report-11-3004", "r gs-h stk")}
                            data-rvs={"sno"}
                            tabIndex={"0"}
                            title={"Sort by S.No"}
                            aria-sort={"none"}
                            data-native-key="report-11-3004"
                            onClick={(event) => ui.activate("report-11-3004", event)}
                          >
                            {ui.text("report-11-3005", "S.No")}
                          </th>
                          <th
                            className={ui.className("report-11-3006", "gs-h stk stk2")}
                            data-rvs={"no"}
                            tabIndex={"0"}
                            title={"Sort by Proposal"}
                            aria-sort={"none"}
                            style={{ left: "0px" }}
                            data-native-key="report-11-3006"
                            onClick={(event) => ui.activate("report-11-3006", event)}
                          >
                            {ui.text("report-11-3007", "Proposal")}
                          </th>
                          <th
                            className={ui.className("report-11-3008", "gs-h")}
                            data-rvs={"lead"}
                            tabIndex={"0"}
                            title={"Sort by Lead ID"}
                            aria-sort={"none"}
                            data-native-key="report-11-3008"
                            onClick={(event) => ui.activate("report-11-3008", event)}
                          >
                            {ui.text("report-11-3009", "Lead ID")}
                          </th>
                          <th
                            className={ui.className("report-11-3010", "w gs-h")}
                            data-rvs={"n"}
                            tabIndex={"0"}
                            title={"Sort by Customer"}
                            aria-sort={"none"}
                            data-native-key="report-11-3010"
                            onClick={(event) => ui.activate("report-11-3010", event)}
                          >
                            {ui.text("report-11-3011", "Customer")}
                          </th>
                          <th
                            className={ui.className("report-11-3012", "gs-h")}
                            data-rvs={"owner"}
                            tabIndex={"0"}
                            title={"Sort by Owner"}
                            aria-sort={"none"}
                            data-native-key="report-11-3012"
                            onClick={(event) => ui.activate("report-11-3012", event)}
                          >
                            {ui.text("report-11-3013", "Owner")}
                          </th>
                          <th
                            className={ui.className("report-11-3014", "gs-h")}
                            data-rvs={"d"}
                            tabIndex={"0"}
                            title={"Sort by Sent on"}
                            aria-sort={"none"}
                            data-native-key="report-11-3014"
                            onClick={(event) => ui.activate("report-11-3014", event)}
                          >
                            {ui.text("report-11-3015", "Sent on")}
                          </th>
                          <th
                            className={ui.className("report-11-3016", "gs-h")}
                            data-rvs={"m"}
                            tabIndex={"0"}
                            title={"Sort by Month"}
                            aria-sort={"none"}
                            data-native-key="report-11-3016"
                            onClick={(event) => ui.activate("report-11-3016", event)}
                          >
                            {ui.text("report-11-3017", "Month")}
                          </th>
                          <th
                            className={ui.className("report-11-3018", "gs-h")}
                            data-rvs={"pb"}
                            tabIndex={"0"}
                            title={"Sort by Price basis"}
                            aria-sort={"none"}
                            data-native-key="report-11-3018"
                            onClick={(event) => ui.activate("report-11-3018", event)}
                          >
                            {ui.text("report-11-3019", "Price basis")}
                          </th>
                          <th
                            className={ui.className("report-11-3020", "gs-h")}
                            data-rvs={"pbm"}
                            tabIndex={"0"}
                            title={"Sort by Basis month"}
                            aria-sort={"none"}
                            data-native-key="report-11-3020"
                            onClick={(event) => ui.activate("report-11-3020", event)}
                          >
                            {ui.text("report-11-3021", "Basis month")}
                          </th>
                          <th
                            className={ui.className("report-11-3022", "r gs-h")}
                            data-rvs={"lpg"}
                            tabIndex={"0"}
                            title={"Sort by LPG ₹/kg used"}
                            aria-sort={"none"}
                            data-native-key="report-11-3022"
                            onClick={(event) => ui.activate("report-11-3022", event)}
                          >
                            {ui.text("report-11-3023", "LPG ₹/kg used")}
                          </th>
                          <th
                            className={ui.className("report-11-3024", "gs-h")}
                            data-rvs={"fuel"}
                            tabIndex={"0"}
                            title={"Sort by Fuel replaced"}
                            aria-sort={"none"}
                            data-native-key="report-11-3024"
                            onClick={(event) => ui.activate("report-11-3024", event)}
                          >
                            {ui.text("report-11-3025", "Fuel replaced")}
                          </th>
                          <th
                            className={ui.className("report-11-3026", "r gs-h")}
                            data-rvs={"fp"}
                            tabIndex={"0"}
                            title={"Sort by Fuel price used"}
                            aria-sort={"none"}
                            data-native-key="report-11-3026"
                            onClick={(event) => ui.activate("report-11-3026", event)}
                          >
                            {ui.text("report-11-3027", "Fuel price used")}
                          </th>
                          <th
                            className={ui.className("report-11-3028", "r gs-h")}
                            data-rvs={"kg"}
                            tabIndex={"0"}
                            title={"Sort by LPG kg/month"}
                            aria-sort={"none"}
                            data-native-key="report-11-3028"
                            onClick={(event) => ui.activate("report-11-3028", event)}
                          >
                            {ui.text("report-11-3029", "LPG kg/month")}
                          </th>
                          <th
                            className={ui.className("report-11-3030", "r gs-h")}
                            data-rvs={"sav"}
                            tabIndex={"0"}
                            title={"Sort by Saving ₹/month"}
                            aria-sort={"none"}
                            data-native-key="report-11-3030"
                            onClick={(event) => ui.activate("report-11-3030", event)}
                          >
                            {ui.text("report-11-3031", "Saving ₹/month")}
                          </th>
                          <th
                            className={ui.className("report-11-3032", "r gs-h")}
                            data-rvs={"ver"}
                            tabIndex={"0"}
                            title={"Sort by Version"}
                            aria-sort={"none"}
                            data-native-key="report-11-3032"
                            onClick={(event) => ui.activate("report-11-3032", event)}
                          >
                            {ui.text("report-11-3033", "Version")}
                          </th>
                          <th
                            className={ui.className("report-11-3034", "gs-h")}
                            data-rvs={"st"}
                            tabIndex={"0"}
                            title={"Sort by Status"}
                            aria-sort={"none"}
                            data-native-key="report-11-3034"
                            onClick={(event) => ui.activate("report-11-3034", event)}
                          >
                            {ui.text("report-11-3035", "Status")}
                          </th>
                          <th
                            className={ui.className("report-11-3036", "gs-h")}
                            data-rvs={"valid"}
                            tabIndex={"0"}
                            title={"Sort by Valid till"}
                            aria-sort={"none"}
                            data-native-key="report-11-3036"
                            onClick={(event) => ui.activate("report-11-3036", event)}
                          >
                            {ui.text("report-11-3037", "Valid till")}
                          </th>
                          <th
                            className={ui.className("report-11-3038", "r gs-h")}
                            data-rvs={"tesa"}
                            tabIndex={"0"}
                            title={"Sort by TESA years"}
                            aria-sort={"none"}
                            data-native-key="report-11-3038"
                            onClick={(event) => ui.activate("report-11-3038", event)}
                          >
                            {ui.text("report-11-3039", "TESA years")}
                          </th>
                          <th
                            className={ui.className("report-11-3040", "r gs-h")}
                            data-rvs={"pages"}
                            tabIndex={"0"}
                            title={"Sort by Pages"}
                            aria-sort={"none"}
                            data-native-key="report-11-3040"
                            onClick={(event) => ui.activate("report-11-3040", event)}
                          >
                            {ui.text("report-11-3041", "Pages")}
                          </th>
                        </tr>
                      </thead>
                      <tbody data-native-key="report-11-3042">
                        {ui.rows(
                          "report-11-3042",
                          <>
                            {ui.visible("report-11-3043") && (
                              <tr
                                data-lead={"L-0288"}
                                title={"Open L-0288"}
                                data-native-key="report-11-3043"
                                onClick={(event) => ui.activate("report-11-3043", event)}
                              >
                                <td
                                  className={ui.className("report-11-3044", "r num stk")}
                                  data-native-key="report-11-3044"
                                >
                                  {ui.text("report-11-3045", "1")}
                                </td>
                                <td
                                  className={ui.className("report-11-3046", "stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-11-3046"
                                >
                                  {ui.text("report-11-3047", "CE/UB/LPG/2026-01")}
                                </td>
                                <td data-native-key="report-11-3048">
                                  {ui.text("report-11-3049", "L-0288")}
                                </td>
                                <td
                                  className={ui.className("report-11-3050", "w")}
                                  data-native-key="report-11-3050"
                                >
                                  {ui.text("report-11-3051", "Unibic Biscuits")}
                                </td>
                                <td data-native-key="report-11-3052">
                                  {ui.text("report-11-3053", "Sneha Verma")}
                                </td>
                                <td data-native-key="report-11-3054">
                                  {ui.text("report-11-3055", "02-Jul-2026")}
                                </td>
                                <td data-native-key="report-11-3056">
                                  {ui.text("report-11-3057", "Jul-2026")}
                                </td>
                                <td data-native-key="report-11-3058">
                                  {ui.text("report-11-3059", "PB-007")}
                                </td>
                                <td data-native-key="report-11-3060">
                                  {ui.text("report-11-3061", "Jul-2026")}
                                </td>
                                <td
                                  className={ui.className("report-11-3062", "r num")}
                                  data-native-key="report-11-3062"
                                >
                                  {ui.text("report-11-3063", "₹128.40")}
                                </td>
                                <td data-native-key="report-11-3064">
                                  {ui.text("report-11-3065", "Already on LPG")}
                                </td>
                                <td
                                  className={ui.className("report-11-3066", "r num")}
                                  data-native-key="report-11-3066"
                                >
                                  {ui.text("report-11-3067", "₹104.50")}
                                </td>
                                <td
                                  className={ui.className("report-11-3068", "r num")}
                                  data-native-key="report-11-3068"
                                >
                                  {ui.text("report-11-3069", "80,000")}
                                </td>
                                <td
                                  className={ui.className("report-11-3070", "r num")}
                                  data-native-key="report-11-3070"
                                >
                                  {ui.text("report-11-3071", "₹3.40 L")}
                                </td>
                                <td
                                  className={ui.className("report-11-3072", "r num")}
                                  data-native-key="report-11-3072"
                                >
                                  {ui.text("report-11-3073", "1")}
                                </td>
                                <td data-native-key="report-11-3074">
                                  <span
                                    className={ui.className("report-11-3075", "rv-pill")}
                                    style={{ background: "#FFF2CC", color: "#8A6400" }}
                                    data-native-key="report-11-3075"
                                  >
                                    {ui.text("report-11-3076", "Revised")}
                                  </span>
                                </td>
                                <td data-native-key="report-11-3077">
                                  {ui.text("report-11-3078", "01-Aug-2026")}
                                </td>
                                <td
                                  className={ui.className("report-11-3079", "r num")}
                                  data-native-key="report-11-3079"
                                >
                                  {ui.text("report-11-3080", "7")}
                                </td>
                                <td
                                  className={ui.className("report-11-3081", "r num")}
                                  data-native-key="report-11-3081"
                                >
                                  {ui.text("report-11-3082", "17")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-11-3083") && (
                              <tr
                                data-lead={"L-0176"}
                                title={"Open L-0176"}
                                data-native-key="report-11-3083"
                                onClick={(event) => ui.activate("report-11-3083", event)}
                              >
                                <td
                                  className={ui.className("report-11-3084", "r num stk")}
                                  data-native-key="report-11-3084"
                                >
                                  {ui.text("report-11-3085", "2")}
                                </td>
                                <td
                                  className={ui.className("report-11-3086", "stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-11-3086"
                                >
                                  {ui.text("report-11-3087", "CE/BP/LPG/2026-01")}
                                </td>
                                <td data-native-key="report-11-3088">
                                  {ui.text("report-11-3089", "L-0176")}
                                </td>
                                <td
                                  className={ui.className("report-11-3090", "w")}
                                  data-native-key="report-11-3090"
                                >
                                  {ui.text("report-11-3091", "Bharat Polymers")}
                                </td>
                                <td data-native-key="report-11-3092">
                                  {ui.text("report-11-3093", "Ravi Kumar")}
                                </td>
                                <td data-native-key="report-11-3094">
                                  {ui.text("report-11-3095", "07-Jul-2026")}
                                </td>
                                <td data-native-key="report-11-3096">
                                  {ui.text("report-11-3097", "Jul-2026")}
                                </td>
                                <td data-native-key="report-11-3098">
                                  {ui.text("report-11-3099", "PB-007")}
                                </td>
                                <td data-native-key="report-11-3100">
                                  {ui.text("report-11-3101", "Jul-2026")}
                                </td>
                                <td
                                  className={ui.className("report-11-3102", "r num")}
                                  data-native-key="report-11-3102"
                                >
                                  {ui.text("report-11-3103", "₹128.40")}
                                </td>
                                <td data-native-key="report-11-3104">
                                  {ui.text("report-11-3105", "HSD / diesel")}
                                </td>
                                <td
                                  className={ui.className("report-11-3106", "r num")}
                                  data-native-key="report-11-3106"
                                >
                                  {ui.text("report-11-3107", "₹94.10")}
                                </td>
                                <td
                                  className={ui.className("report-11-3108", "r num")}
                                  data-native-key="report-11-3108"
                                >
                                  {ui.text("report-11-3109", "3,900")}
                                </td>
                                <td
                                  className={ui.className("report-11-3110", "r num")}
                                  data-native-key="report-11-3110"
                                >
                                  {ui.text("report-11-3111", "₹1.07 L")}
                                </td>
                                <td
                                  className={ui.className("report-11-3112", "r num")}
                                  data-native-key="report-11-3112"
                                >
                                  {ui.text("report-11-3113", "1")}
                                </td>
                                <td data-native-key="report-11-3114">
                                  <span
                                    className={ui.className("report-11-3115", "rv-pill")}
                                    style={{ background: "#FBE4E0", color: "#A3241F" }}
                                    data-native-key="report-11-3115"
                                  >
                                    {ui.text("report-11-3116", "Lost")}
                                  </span>
                                </td>
                                <td data-native-key="report-11-3117">
                                  {ui.text("report-11-3118", "06-Aug-2026")}
                                </td>
                                <td
                                  className={ui.className("report-11-3119", "r num")}
                                  data-native-key="report-11-3119"
                                >
                                  {ui.text("report-11-3120", "10")}
                                </td>
                                <td
                                  className={ui.className("report-11-3121", "r num")}
                                  data-native-key="report-11-3121"
                                >
                                  {ui.text("report-11-3122", "18")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-11-3123") && (
                              <tr
                                data-lead={"L-0288"}
                                title={"Open L-0288"}
                                data-native-key="report-11-3123"
                                onClick={(event) => ui.activate("report-11-3123", event)}
                              >
                                <td
                                  className={ui.className("report-11-3124", "r num stk")}
                                  data-native-key="report-11-3124"
                                >
                                  {ui.text("report-11-3125", "3")}
                                </td>
                                <td
                                  className={ui.className("report-11-3126", "stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-11-3126"
                                >
                                  {ui.text("report-11-3127", "CE/UB/LPG/2026-02")}
                                </td>
                                <td data-native-key="report-11-3128">
                                  {ui.text("report-11-3129", "L-0288")}
                                </td>
                                <td
                                  className={ui.className("report-11-3130", "w")}
                                  data-native-key="report-11-3130"
                                >
                                  {ui.text("report-11-3131", "Unibic Biscuits")}
                                </td>
                                <td data-native-key="report-11-3132">
                                  {ui.text("report-11-3133", "Sneha Verma")}
                                </td>
                                <td data-native-key="report-11-3134">
                                  {ui.text("report-11-3135", "13-Jul-2026")}
                                </td>
                                <td data-native-key="report-11-3136">
                                  {ui.text("report-11-3137", "Jul-2026")}
                                </td>
                                <td data-native-key="report-11-3138">
                                  {ui.text("report-11-3139", "PB-007")}
                                </td>
                                <td data-native-key="report-11-3140">
                                  {ui.text("report-11-3141", "Jul-2026")}
                                </td>
                                <td
                                  className={ui.className("report-11-3142", "r num")}
                                  data-native-key="report-11-3142"
                                >
                                  {ui.text("report-11-3143", "₹128.40")}
                                </td>
                                <td data-native-key="report-11-3144">
                                  {ui.text("report-11-3145", "Already on LPG")}
                                </td>
                                <td
                                  className={ui.className("report-11-3146", "r num")}
                                  data-native-key="report-11-3146"
                                >
                                  {ui.text("report-11-3147", "₹104.50")}
                                </td>
                                <td
                                  className={ui.className("report-11-3148", "r num")}
                                  data-native-key="report-11-3148"
                                >
                                  {ui.text("report-11-3149", "80,000")}
                                </td>
                                <td
                                  className={ui.className("report-11-3150", "r num")}
                                  data-native-key="report-11-3150"
                                >
                                  {ui.text("report-11-3151", "₹3.40 L")}
                                </td>
                                <td
                                  className={ui.className("report-11-3152", "r num")}
                                  data-native-key="report-11-3152"
                                >
                                  {ui.text("report-11-3153", "2")}
                                </td>
                                <td data-native-key="report-11-3154">
                                  <span
                                    className={ui.className("report-11-3155", "rv-pill")}
                                    style={{ background: "#FFF2CC", color: "#8A6400" }}
                                    data-native-key="report-11-3155"
                                  >
                                    {ui.text("report-11-3156", "Revised")}
                                  </span>
                                </td>
                                <td data-native-key="report-11-3157">
                                  {ui.text("report-11-3158", "12-Aug-2026")}
                                </td>
                                <td
                                  className={ui.className("report-11-3159", "r num")}
                                  data-native-key="report-11-3159"
                                >
                                  {ui.text("report-11-3160", "7")}
                                </td>
                                <td
                                  className={ui.className("report-11-3161", "r num")}
                                  data-native-key="report-11-3161"
                                >
                                  {ui.text("report-11-3162", "19")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-11-3163") && (
                              <tr
                                data-lead={"L-0372"}
                                title={"Open L-0372"}
                                data-native-key="report-11-3163"
                                onClick={(event) => ui.activate("report-11-3163", event)}
                              >
                                <td
                                  className={ui.className("report-11-3164", "r num stk")}
                                  data-native-key="report-11-3164"
                                >
                                  {ui.text("report-11-3165", "4")}
                                </td>
                                <td
                                  className={ui.className("report-11-3166", "stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-11-3166"
                                >
                                  {ui.text("report-11-3167", "CE/SI/LPG/2026-01")}
                                </td>
                                <td data-native-key="report-11-3168">
                                  {ui.text("report-11-3169", "L-0372")}
                                </td>
                                <td
                                  className={ui.className("report-11-3170", "w")}
                                  data-native-key="report-11-3170"
                                >
                                  {ui.text("report-11-3171", "SAPL Industries")}
                                </td>
                                <td data-native-key="report-11-3172">
                                  {ui.text("report-11-3173", "Dhiraj")}
                                </td>
                                <td data-native-key="report-11-3174">
                                  {ui.text("report-11-3175", "06-Aug-2026")}
                                </td>
                                <td data-native-key="report-11-3176">
                                  {ui.text("report-11-3177", "Aug-2026")}
                                </td>
                                <td data-native-key="report-11-3178">
                                  {ui.text("report-11-3179", "PB-008")}
                                </td>
                                <td data-native-key="report-11-3180">
                                  {ui.text("report-11-3181", "Aug-2026")}
                                </td>
                                <td
                                  className={ui.className("report-11-3182", "r num")}
                                  data-native-key="report-11-3182"
                                >
                                  {ui.text("report-11-3183", "₹130.15")}
                                </td>
                                <td data-native-key="report-11-3184">
                                  {ui.text("report-11-3185", "HSD / diesel")}
                                </td>
                                <td
                                  className={ui.className("report-11-3186", "r num")}
                                  data-native-key="report-11-3186"
                                >
                                  {ui.text("report-11-3187", "₹94.60")}
                                </td>
                                <td
                                  className={ui.className("report-11-3188", "r num")}
                                  data-native-key="report-11-3188"
                                >
                                  {ui.text("report-11-3189", "7,800")}
                                </td>
                                <td
                                  className={ui.className("report-11-3190", "r num")}
                                  data-native-key="report-11-3190"
                                >
                                  {ui.text("report-11-3191", "₹2.06 L")}
                                </td>
                                <td
                                  className={ui.className("report-11-3192", "r num")}
                                  data-native-key="report-11-3192"
                                >
                                  {ui.text("report-11-3193", "1")}
                                </td>
                                <td data-native-key="report-11-3194">
                                  <span
                                    className={ui.className("report-11-3195", "rv-pill")}
                                    style={{ background: "#FFF2CC", color: "#8A6400" }}
                                    data-native-key="report-11-3195"
                                  >
                                    {ui.text("report-11-3196", "Revised")}
                                  </span>
                                </td>
                                <td data-native-key="report-11-3197">
                                  {ui.text("report-11-3198", "05-Sep-2026")}
                                </td>
                                <td
                                  className={ui.className("report-11-3199", "r num")}
                                  data-native-key="report-11-3199"
                                >
                                  {ui.text("report-11-3200", "5")}
                                </td>
                                <td
                                  className={ui.className("report-11-3201", "r num")}
                                  data-native-key="report-11-3201"
                                >
                                  {ui.text("report-11-3202", "15")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-11-3203") && (
                              <tr
                                data-lead={"L-0296"}
                                title={"Open L-0296"}
                                data-native-key="report-11-3203"
                                onClick={(event) => ui.activate("report-11-3203", event)}
                              >
                                <td
                                  className={ui.className("report-11-3204", "r num stk")}
                                  data-native-key="report-11-3204"
                                >
                                  {ui.text("report-11-3205", "5")}
                                </td>
                                <td
                                  className={ui.className("report-11-3206", "stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-11-3206"
                                >
                                  {ui.text("report-11-3207", "CE/SFL/LPG/2026-01")}
                                </td>
                                <td data-native-key="report-11-3208">
                                  {ui.text("report-11-3209", "L-0296")}
                                </td>
                                <td
                                  className={ui.className("report-11-3210", "w")}
                                  data-native-key="report-11-3210"
                                >
                                  {ui.text("report-11-3211", "Sheela Foam Limited")}
                                </td>
                                <td data-native-key="report-11-3212">
                                  {ui.text("report-11-3213", "Dhiraj")}
                                </td>
                                <td data-native-key="report-11-3214">
                                  {ui.text("report-11-3215", "07-Aug-2026")}
                                </td>
                                <td data-native-key="report-11-3216">
                                  {ui.text("report-11-3217", "Aug-2026")}
                                </td>
                                <td data-native-key="report-11-3218">
                                  {ui.text("report-11-3219", "PB-008")}
                                </td>
                                <td data-native-key="report-11-3220">
                                  {ui.text("report-11-3221", "Aug-2026")}
                                </td>
                                <td
                                  className={ui.className("report-11-3222", "r num")}
                                  data-native-key="report-11-3222"
                                >
                                  {ui.text("report-11-3223", "₹130.15")}
                                </td>
                                <td data-native-key="report-11-3224">
                                  {ui.text("report-11-3225", "Already on LPG")}
                                </td>
                                <td
                                  className={ui.className("report-11-3226", "r num")}
                                  data-native-key="report-11-3226"
                                >
                                  {ui.text("report-11-3227", "₹105.80")}
                                </td>
                                <td
                                  className={ui.className("report-11-3228", "r num")}
                                  data-native-key="report-11-3228"
                                >
                                  {ui.text("report-11-3229", "60,000")}
                                </td>
                                <td
                                  className={ui.className("report-11-3230", "r num")}
                                  data-native-key="report-11-3230"
                                >
                                  {ui.text("report-11-3231", "₹2.51 L")}
                                </td>
                                <td
                                  className={ui.className("report-11-3232", "r num")}
                                  data-native-key="report-11-3232"
                                >
                                  {ui.text("report-11-3233", "1")}
                                </td>
                                <td data-native-key="report-11-3234">
                                  <span
                                    className={ui.className("report-11-3235", "rv-pill")}
                                    style={{ background: "#FFF2CC", color: "#8A6400" }}
                                    data-native-key="report-11-3235"
                                  >
                                    {ui.text("report-11-3236", "Revised")}
                                  </span>
                                </td>
                                <td data-native-key="report-11-3237">
                                  {ui.text("report-11-3238", "06-Sep-2026")}
                                </td>
                                <td
                                  className={ui.className("report-11-3239", "r num")}
                                  data-native-key="report-11-3239"
                                >
                                  {ui.text("report-11-3240", "5")}
                                </td>
                                <td
                                  className={ui.className("report-11-3241", "r num")}
                                  data-native-key="report-11-3241"
                                >
                                  {ui.text("report-11-3242", "13")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-11-3243") && (
                              <tr
                                data-lead={"L-0288"}
                                title={"Open L-0288"}
                                data-native-key="report-11-3243"
                                onClick={(event) => ui.activate("report-11-3243", event)}
                              >
                                <td
                                  className={ui.className("report-11-3244", "r num stk")}
                                  data-native-key="report-11-3244"
                                >
                                  {ui.text("report-11-3245", "6")}
                                </td>
                                <td
                                  className={ui.className("report-11-3246", "stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-11-3246"
                                >
                                  {ui.text("report-11-3247", "CE/UB/LPG/2026-03")}
                                </td>
                                <td data-native-key="report-11-3248">
                                  {ui.text("report-11-3249", "L-0288")}
                                </td>
                                <td
                                  className={ui.className("report-11-3250", "w")}
                                  data-native-key="report-11-3250"
                                >
                                  {ui.text("report-11-3251", "Unibic Biscuits")}
                                </td>
                                <td data-native-key="report-11-3252">
                                  {ui.text("report-11-3253", "Sneha Verma")}
                                </td>
                                <td data-native-key="report-11-3254">
                                  {ui.text("report-11-3255", "08-Aug-2026")}
                                </td>
                                <td data-native-key="report-11-3256">
                                  {ui.text("report-11-3257", "Aug-2026")}
                                </td>
                                <td data-native-key="report-11-3258">
                                  {ui.text("report-11-3259", "PB-008")}
                                </td>
                                <td data-native-key="report-11-3260">
                                  {ui.text("report-11-3261", "Aug-2026")}
                                </td>
                                <td
                                  className={ui.className("report-11-3262", "r num")}
                                  data-native-key="report-11-3262"
                                >
                                  {ui.text("report-11-3263", "₹130.15")}
                                </td>
                                <td data-native-key="report-11-3264">
                                  {ui.text("report-11-3265", "Already on LPG")}
                                </td>
                                <td
                                  className={ui.className("report-11-3266", "r num")}
                                  data-native-key="report-11-3266"
                                >
                                  {ui.text("report-11-3267", "₹105.80")}
                                </td>
                                <td
                                  className={ui.className("report-11-3268", "r num")}
                                  data-native-key="report-11-3268"
                                >
                                  {ui.text("report-11-3269", "80,000")}
                                </td>
                                <td
                                  className={ui.className("report-11-3270", "r num")}
                                  data-native-key="report-11-3270"
                                >
                                  {ui.text("report-11-3271", "₹3.34 L")}
                                </td>
                                <td
                                  className={ui.className("report-11-3272", "r num")}
                                  data-native-key="report-11-3272"
                                >
                                  {ui.text("report-11-3273", "3")}
                                </td>
                                <td data-native-key="report-11-3274">
                                  <span
                                    className={ui.className("report-11-3275", "rv-pill")}
                                    style={{ background: "#FFF2CC", color: "#8A6400" }}
                                    data-native-key="report-11-3275"
                                  >
                                    {ui.text("report-11-3276", "Revised")}
                                  </span>
                                </td>
                                <td data-native-key="report-11-3277">
                                  {ui.text("report-11-3278", "07-Sep-2026")}
                                </td>
                                <td
                                  className={ui.className("report-11-3279", "r num")}
                                  data-native-key="report-11-3279"
                                >
                                  {ui.text("report-11-3280", "7")}
                                </td>
                                <td
                                  className={ui.className("report-11-3281", "r num")}
                                  data-native-key="report-11-3281"
                                >
                                  {ui.text("report-11-3282", "14")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-11-3283") && (
                              <tr
                                data-lead={"L-0301"}
                                title={"Open L-0301"}
                                data-native-key="report-11-3283"
                                onClick={(event) => ui.activate("report-11-3283", event)}
                              >
                                <td
                                  className={ui.className("report-11-3284", "r num stk")}
                                  data-native-key="report-11-3284"
                                >
                                  {ui.text("report-11-3285", "7")}
                                </td>
                                <td
                                  className={ui.className("report-11-3286", "stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-11-3286"
                                >
                                  {ui.text("report-11-3287", "CE/TF/LPG/2026-01")}
                                </td>
                                <td data-native-key="report-11-3288">
                                  {ui.text("report-11-3289", "L-0301")}
                                </td>
                                <td
                                  className={ui.className("report-11-3290", "w")}
                                  data-native-key="report-11-3290"
                                >
                                  {ui.text("report-11-3291", "Telangana Foods")}
                                </td>
                                <td data-native-key="report-11-3292">
                                  {ui.text("report-11-3293", "Sneha Verma")}
                                </td>
                                <td data-native-key="report-11-3294">
                                  {ui.text("report-11-3295", "10-Aug-2026")}
                                </td>
                                <td data-native-key="report-11-3296">
                                  {ui.text("report-11-3297", "Aug-2026")}
                                </td>
                                <td data-native-key="report-11-3298">
                                  {ui.text("report-11-3299", "PB-008")}
                                </td>
                                <td data-native-key="report-11-3300">
                                  {ui.text("report-11-3301", "Aug-2026")}
                                </td>
                                <td
                                  className={ui.className("report-11-3302", "r num")}
                                  data-native-key="report-11-3302"
                                >
                                  {ui.text("report-11-3303", "₹130.15")}
                                </td>
                                <td data-native-key="report-11-3304">
                                  {ui.text("report-11-3305", "Already on LPG")}
                                </td>
                                <td
                                  className={ui.className("report-11-3306", "r num")}
                                  data-native-key="report-11-3306"
                                >
                                  {ui.text("report-11-3307", "₹105.80")}
                                </td>
                                <td
                                  className={ui.className("report-11-3308", "r num")}
                                  data-native-key="report-11-3308"
                                >
                                  {ui.text("report-11-3309", "1,50,000")}
                                </td>
                                <td
                                  className={ui.className("report-11-3310", "r num")}
                                  data-native-key="report-11-3310"
                                >
                                  {ui.text("report-11-3311", "₹9.22 L")}
                                </td>
                                <td
                                  className={ui.className("report-11-3312", "r num")}
                                  data-native-key="report-11-3312"
                                >
                                  {ui.text("report-11-3313", "1")}
                                </td>
                                <td data-native-key="report-11-3314">
                                  <span
                                    className={ui.className("report-11-3315", "rv-pill")}
                                    style={{ background: "#FFF2CC", color: "#8A6400" }}
                                    data-native-key="report-11-3315"
                                  >
                                    {ui.text("report-11-3316", "Revised")}
                                  </span>
                                </td>
                                <td data-native-key="report-11-3317">
                                  {ui.text("report-11-3318", "09-Sep-2026")}
                                </td>
                                <td
                                  className={ui.className("report-11-3319", "r num")}
                                  data-native-key="report-11-3319"
                                >
                                  {ui.text("report-11-3320", "10")}
                                </td>
                                <td
                                  className={ui.className("report-11-3321", "r num")}
                                  data-native-key="report-11-3321"
                                >
                                  {ui.text("report-11-3322", "16")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-11-3323") && (
                              <tr
                                data-lead={"L-0301"}
                                title={"Open L-0301"}
                                data-native-key="report-11-3323"
                                onClick={(event) => ui.activate("report-11-3323", event)}
                              >
                                <td
                                  className={ui.className("report-11-3324", "r num stk")}
                                  data-native-key="report-11-3324"
                                >
                                  {ui.text("report-11-3325", "8")}
                                </td>
                                <td
                                  className={ui.className("report-11-3326", "stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-11-3326"
                                >
                                  {ui.text("report-11-3327", "CE/TF/LPG/2026-02")}
                                </td>
                                <td data-native-key="report-11-3328">
                                  {ui.text("report-11-3329", "L-0301")}
                                </td>
                                <td
                                  className={ui.className("report-11-3330", "w")}
                                  data-native-key="report-11-3330"
                                >
                                  {ui.text("report-11-3331", "Telangana Foods")}
                                </td>
                                <td data-native-key="report-11-3332">
                                  {ui.text("report-11-3333", "Sneha Verma")}
                                </td>
                                <td data-native-key="report-11-3334">
                                  {ui.text("report-11-3335", "25-Aug-2026")}
                                </td>
                                <td data-native-key="report-11-3336">
                                  {ui.text("report-11-3337", "Aug-2026")}
                                </td>
                                <td data-native-key="report-11-3338">
                                  {ui.text("report-11-3339", "PB-008")}
                                </td>
                                <td data-native-key="report-11-3340">
                                  {ui.text("report-11-3341", "Aug-2026")}
                                </td>
                                <td
                                  className={ui.className("report-11-3342", "r num")}
                                  data-native-key="report-11-3342"
                                >
                                  {ui.text("report-11-3343", "₹130.15")}
                                </td>
                                <td data-native-key="report-11-3344">
                                  {ui.text("report-11-3345", "Already on LPG")}
                                </td>
                                <td
                                  className={ui.className("report-11-3346", "r num")}
                                  data-native-key="report-11-3346"
                                >
                                  {ui.text("report-11-3347", "₹105.80")}
                                </td>
                                <td
                                  className={ui.className("report-11-3348", "r num")}
                                  data-native-key="report-11-3348"
                                >
                                  {ui.text("report-11-3349", "1,50,000")}
                                </td>
                                <td
                                  className={ui.className("report-11-3350", "r num")}
                                  data-native-key="report-11-3350"
                                >
                                  {ui.text("report-11-3351", "₹9.22 L")}
                                </td>
                                <td
                                  className={ui.className("report-11-3352", "r num")}
                                  data-native-key="report-11-3352"
                                >
                                  {ui.text("report-11-3353", "2")}
                                </td>
                                <td data-native-key="report-11-3354">
                                  <span
                                    className={ui.className("report-11-3355", "rv-pill")}
                                    style={{ background: "#FFF2CC", color: "#8A6400" }}
                                    data-native-key="report-11-3355"
                                  >
                                    {ui.text("report-11-3356", "Revised")}
                                  </span>
                                </td>
                                <td data-native-key="report-11-3357">
                                  {ui.text("report-11-3358", "24-Sep-2026")}
                                </td>
                                <td
                                  className={ui.className("report-11-3359", "r num")}
                                  data-native-key="report-11-3359"
                                >
                                  {ui.text("report-11-3360", "7")}
                                </td>
                                <td
                                  className={ui.className("report-11-3361", "r num")}
                                  data-native-key="report-11-3361"
                                >
                                  {ui.text("report-11-3362", "14")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-11-3363") && (
                              <tr
                                data-lead={"L-0372"}
                                title={"Open L-0372"}
                                data-native-key="report-11-3363"
                                onClick={(event) => ui.activate("report-11-3363", event)}
                              >
                                <td
                                  className={ui.className("report-11-3364", "r num stk")}
                                  data-native-key="report-11-3364"
                                >
                                  {ui.text("report-11-3365", "9")}
                                </td>
                                <td
                                  className={ui.className("report-11-3366", "stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-11-3366"
                                >
                                  {ui.text("report-11-3367", "CE/SI/LPG/2026-02")}
                                </td>
                                <td data-native-key="report-11-3368">
                                  {ui.text("report-11-3369", "L-0372")}
                                </td>
                                <td
                                  className={ui.className("report-11-3370", "w")}
                                  data-native-key="report-11-3370"
                                >
                                  {ui.text("report-11-3371", "SAPL Industries")}
                                </td>
                                <td data-native-key="report-11-3372">
                                  {ui.text("report-11-3373", "Dhiraj")}
                                </td>
                                <td data-native-key="report-11-3374">
                                  {ui.text("report-11-3375", "27-Aug-2026")}
                                </td>
                                <td data-native-key="report-11-3376">
                                  {ui.text("report-11-3377", "Aug-2026")}
                                </td>
                                <td data-native-key="report-11-3378">
                                  {ui.text("report-11-3379", "PB-008")}
                                </td>
                                <td data-native-key="report-11-3380">
                                  {ui.text("report-11-3381", "Aug-2026")}
                                </td>
                                <td
                                  className={ui.className("report-11-3382", "r num")}
                                  data-native-key="report-11-3382"
                                >
                                  {ui.text("report-11-3383", "₹130.15")}
                                </td>
                                <td data-native-key="report-11-3384">
                                  {ui.text("report-11-3385", "HSD / diesel")}
                                </td>
                                <td
                                  className={ui.className("report-11-3386", "r num")}
                                  data-native-key="report-11-3386"
                                >
                                  {ui.text("report-11-3387", "₹94.60")}
                                </td>
                                <td
                                  className={ui.className("report-11-3388", "r num")}
                                  data-native-key="report-11-3388"
                                >
                                  {ui.text("report-11-3389", "7,800")}
                                </td>
                                <td
                                  className={ui.className("report-11-3390", "r num")}
                                  data-native-key="report-11-3390"
                                >
                                  {ui.text("report-11-3391", "₹2.06 L")}
                                </td>
                                <td
                                  className={ui.className("report-11-3392", "r num")}
                                  data-native-key="report-11-3392"
                                >
                                  {ui.text("report-11-3393", "2")}
                                </td>
                                <td data-native-key="report-11-3394">
                                  <span
                                    className={ui.className("report-11-3395", "rv-pill")}
                                    style={{ background: "#FBE4E0", color: "#A3241F" }}
                                    data-native-key="report-11-3395"
                                  >
                                    {ui.text("report-11-3396", "Lost")}
                                  </span>
                                </td>
                                <td data-native-key="report-11-3397">
                                  {ui.text("report-11-3398", "26-Sep-2026")}
                                </td>
                                <td
                                  className={ui.className("report-11-3399", "r num")}
                                  data-native-key="report-11-3399"
                                >
                                  {ui.text("report-11-3400", "10")}
                                </td>
                                <td
                                  className={ui.className("report-11-3401", "r num")}
                                  data-native-key="report-11-3401"
                                >
                                  {ui.text("report-11-3402", "13")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-11-3403") && (
                              <tr
                                data-lead={"L-0296"}
                                title={"Open L-0296"}
                                data-native-key="report-11-3403"
                                onClick={(event) => ui.activate("report-11-3403", event)}
                              >
                                <td
                                  className={ui.className("report-11-3404", "r num stk")}
                                  data-native-key="report-11-3404"
                                >
                                  {ui.text("report-11-3405", "10")}
                                </td>
                                <td
                                  className={ui.className("report-11-3406", "stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-11-3406"
                                >
                                  {ui.text("report-11-3407", "CE/SFL/LPG/2026-02")}
                                </td>
                                <td data-native-key="report-11-3408">
                                  {ui.text("report-11-3409", "L-0296")}
                                </td>
                                <td
                                  className={ui.className("report-11-3410", "w")}
                                  data-native-key="report-11-3410"
                                >
                                  {ui.text("report-11-3411", "Sheela Foam Limited")}
                                </td>
                                <td data-native-key="report-11-3412">
                                  {ui.text("report-11-3413", "Dhiraj")}
                                </td>
                                <td data-native-key="report-11-3414">
                                  {ui.text("report-11-3415", "31-Aug-2026")}
                                </td>
                                <td data-native-key="report-11-3416">
                                  {ui.text("report-11-3417", "Aug-2026")}
                                </td>
                                <td data-native-key="report-11-3418">
                                  {ui.text("report-11-3419", "PB-008")}
                                </td>
                                <td data-native-key="report-11-3420">
                                  {ui.text("report-11-3421", "Aug-2026")}
                                </td>
                                <td
                                  className={ui.className("report-11-3422", "r num")}
                                  data-native-key="report-11-3422"
                                >
                                  {ui.text("report-11-3423", "₹130.15")}
                                </td>
                                <td data-native-key="report-11-3424">
                                  {ui.text("report-11-3425", "Already on LPG")}
                                </td>
                                <td
                                  className={ui.className("report-11-3426", "r num")}
                                  data-native-key="report-11-3426"
                                >
                                  {ui.text("report-11-3427", "₹105.80")}
                                </td>
                                <td
                                  className={ui.className("report-11-3428", "r num")}
                                  data-native-key="report-11-3428"
                                >
                                  {ui.text("report-11-3429", "60,000")}
                                </td>
                                <td
                                  className={ui.className("report-11-3430", "r num")}
                                  data-native-key="report-11-3430"
                                >
                                  {ui.text("report-11-3431", "₹2.51 L")}
                                </td>
                                <td
                                  className={ui.className("report-11-3432", "r num")}
                                  data-native-key="report-11-3432"
                                >
                                  {ui.text("report-11-3433", "2")}
                                </td>
                                <td data-native-key="report-11-3434">
                                  <span
                                    className={ui.className("report-11-3435", "rv-pill")}
                                    style={{ background: "#FFF2CC", color: "#8A6400" }}
                                    data-native-key="report-11-3435"
                                  >
                                    {ui.text("report-11-3436", "Revised")}
                                  </span>
                                </td>
                                <td data-native-key="report-11-3437">
                                  {ui.text("report-11-3438", "30-Sep-2026")}
                                </td>
                                <td
                                  className={ui.className("report-11-3439", "r num")}
                                  data-native-key="report-11-3439"
                                >
                                  {ui.text("report-11-3440", "7")}
                                </td>
                                <td
                                  className={ui.className("report-11-3441", "r num")}
                                  data-native-key="report-11-3441"
                                >
                                  {ui.text("report-11-3442", "19")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-11-3443") && (
                              <tr
                                data-lead={"L-0288"}
                                title={"Open L-0288"}
                                data-native-key="report-11-3443"
                                onClick={(event) => ui.activate("report-11-3443", event)}
                              >
                                <td
                                  className={ui.className("report-11-3444", "r num stk")}
                                  data-native-key="report-11-3444"
                                >
                                  {ui.text("report-11-3445", "11")}
                                </td>
                                <td
                                  className={ui.className("report-11-3446", "stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-11-3446"
                                >
                                  {ui.text("report-11-3447", "CE/UB/LPG/2026-04")}
                                </td>
                                <td data-native-key="report-11-3448">
                                  {ui.text("report-11-3449", "L-0288")}
                                </td>
                                <td
                                  className={ui.className("report-11-3450", "w")}
                                  data-native-key="report-11-3450"
                                >
                                  {ui.text("report-11-3451", "Unibic Biscuits")}
                                </td>
                                <td data-native-key="report-11-3452">
                                  {ui.text("report-11-3453", "Sneha Verma")}
                                </td>
                                <td data-native-key="report-11-3454">
                                  {ui.text("report-11-3455", "02-Sep-2026")}
                                </td>
                                <td data-native-key="report-11-3456">
                                  {ui.text("report-11-3457", "Sep-2026")}
                                </td>
                                <td data-native-key="report-11-3458">
                                  {ui.text("report-11-3459", "PB-009")}
                                </td>
                                <td data-native-key="report-11-3460">
                                  {ui.text("report-11-3461", "Sep-2026")}
                                </td>
                                <td
                                  className={ui.className("report-11-3462", "r num")}
                                  data-native-key="report-11-3462"
                                >
                                  {ui.text("report-11-3463", "₹133.63")}
                                </td>
                                <td data-native-key="report-11-3464">
                                  {ui.text("report-11-3465", "Already on LPG")}
                                </td>
                                <td
                                  className={ui.className("report-11-3466", "r num")}
                                  data-native-key="report-11-3466"
                                >
                                  {ui.text("report-11-3467", "₹107.00")}
                                </td>
                                <td
                                  className={ui.className("report-11-3468", "r num")}
                                  data-native-key="report-11-3468"
                                >
                                  {ui.text("report-11-3469", "80,000")}
                                </td>
                                <td
                                  className={ui.className("report-11-3470", "r num")}
                                  data-native-key="report-11-3470"
                                >
                                  {ui.text("report-11-3471", "₹1.75 L")}
                                </td>
                                <td
                                  className={ui.className("report-11-3472", "r num")}
                                  data-native-key="report-11-3472"
                                >
                                  {ui.text("report-11-3473", "4")}
                                </td>
                                <td data-native-key="report-11-3474">
                                  <span
                                    className={ui.className("report-11-3475", "rv-pill")}
                                    style={{ background: "#E3F1E7", color: "#1B5E3F" }}
                                    data-native-key="report-11-3475"
                                  >
                                    {ui.text("report-11-3476", "Accepted")}
                                  </span>
                                </td>
                                <td data-native-key="report-11-3477">
                                  {ui.text("report-11-3478", "02-Oct-2026")}
                                </td>
                                <td
                                  className={ui.className("report-11-3479", "r num")}
                                  data-native-key="report-11-3479"
                                >
                                  {ui.text("report-11-3480", "10")}
                                </td>
                                <td
                                  className={ui.className("report-11-3481", "r num")}
                                  data-native-key="report-11-3481"
                                >
                                  {ui.text("report-11-3482", "19")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-11-3483") && (
                              <tr
                                data-lead={"L-0301"}
                                title={"Open L-0301"}
                                data-native-key="report-11-3483"
                                onClick={(event) => ui.activate("report-11-3483", event)}
                              >
                                <td
                                  className={ui.className("report-11-3484", "r num stk")}
                                  data-native-key="report-11-3484"
                                >
                                  {ui.text("report-11-3485", "12")}
                                </td>
                                <td
                                  className={ui.className("report-11-3486", "stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-11-3486"
                                >
                                  {ui.text("report-11-3487", "CE/TF/LPG/2026-03")}
                                </td>
                                <td data-native-key="report-11-3488">
                                  {ui.text("report-11-3489", "L-0301")}
                                </td>
                                <td
                                  className={ui.className("report-11-3490", "w")}
                                  data-native-key="report-11-3490"
                                >
                                  {ui.text("report-11-3491", "Telangana Foods")}
                                </td>
                                <td data-native-key="report-11-3492">
                                  {ui.text("report-11-3493", "Sneha Verma")}
                                </td>
                                <td data-native-key="report-11-3494">
                                  {ui.text("report-11-3495", "13-Sep-2026")}
                                </td>
                                <td data-native-key="report-11-3496">
                                  {ui.text("report-11-3497", "Sep-2026")}
                                </td>
                                <td data-native-key="report-11-3498">
                                  {ui.text("report-11-3499", "PB-009")}
                                </td>
                                <td data-native-key="report-11-3500">
                                  {ui.text("report-11-3501", "Sep-2026")}
                                </td>
                                <td
                                  className={ui.className("report-11-3502", "r num")}
                                  data-native-key="report-11-3502"
                                >
                                  {ui.text("report-11-3503", "₹133.63")}
                                </td>
                                <td data-native-key="report-11-3504">
                                  {ui.text("report-11-3505", "Already on LPG")}
                                </td>
                                <td
                                  className={ui.className("report-11-3506", "r num")}
                                  data-native-key="report-11-3506"
                                >
                                  {ui.text("report-11-3507", "₹107.00")}
                                </td>
                                <td
                                  className={ui.className("report-11-3508", "r num")}
                                  data-native-key="report-11-3508"
                                >
                                  {ui.text("report-11-3509", "1,50,000")}
                                </td>
                                <td
                                  className={ui.className("report-11-3510", "r num")}
                                  data-native-key="report-11-3510"
                                >
                                  {ui.text("report-11-3511", "₹7.67 L")}
                                </td>
                                <td
                                  className={ui.className("report-11-3512", "r num")}
                                  data-native-key="report-11-3512"
                                >
                                  {ui.text("report-11-3513", "3")}
                                </td>
                                <td data-native-key="report-11-3514">
                                  <span
                                    className={ui.className("report-11-3515", "rv-pill")}
                                    style={{ background: "#E3F1E7", color: "#1B5E3F" }}
                                    data-native-key="report-11-3515"
                                  >
                                    {ui.text("report-11-3516", "Accepted")}
                                  </span>
                                </td>
                                <td data-native-key="report-11-3517">
                                  {ui.text("report-11-3518", "13-Oct-2026")}
                                </td>
                                <td
                                  className={ui.className("report-11-3519", "r num")}
                                  data-native-key="report-11-3519"
                                >
                                  {ui.text("report-11-3520", "10")}
                                </td>
                                <td
                                  className={ui.className("report-11-3521", "r num")}
                                  data-native-key="report-11-3521"
                                >
                                  {ui.text("report-11-3522", "19")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-11-3523") && (
                              <tr
                                data-lead={"L-0296"}
                                title={"Open L-0296"}
                                data-native-key="report-11-3523"
                                onClick={(event) => ui.activate("report-11-3523", event)}
                              >
                                <td
                                  className={ui.className("report-11-3524", "r num stk")}
                                  data-native-key="report-11-3524"
                                >
                                  {ui.text("report-11-3525", "13")}
                                </td>
                                <td
                                  className={ui.className("report-11-3526", "stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-11-3526"
                                >
                                  {ui.text("report-11-3527", "CE/SFL/LPG/2026-03")}
                                </td>
                                <td data-native-key="report-11-3528">
                                  {ui.text("report-11-3529", "L-0296")}
                                </td>
                                <td
                                  className={ui.className("report-11-3530", "w")}
                                  data-native-key="report-11-3530"
                                >
                                  {ui.text("report-11-3531", "Sheela Foam Limited")}
                                </td>
                                <td data-native-key="report-11-3532">
                                  {ui.text("report-11-3533", "Dhiraj")}
                                </td>
                                <td data-native-key="report-11-3534">
                                  {ui.text("report-11-3535", "22-Sep-2026")}
                                </td>
                                <td data-native-key="report-11-3536">
                                  {ui.text("report-11-3537", "Sep-2026")}
                                </td>
                                <td data-native-key="report-11-3538">
                                  {ui.text("report-11-3539", "PB-009")}
                                </td>
                                <td data-native-key="report-11-3540">
                                  {ui.text("report-11-3541", "Sep-2026")}
                                </td>
                                <td
                                  className={ui.className("report-11-3542", "r num")}
                                  data-native-key="report-11-3542"
                                >
                                  {ui.text("report-11-3543", "₹133.63")}
                                </td>
                                <td data-native-key="report-11-3544">
                                  {ui.text("report-11-3545", "Already on LPG")}
                                </td>
                                <td
                                  className={ui.className("report-11-3546", "r num")}
                                  data-native-key="report-11-3546"
                                >
                                  {ui.text("report-11-3547", "₹107.00")}
                                </td>
                                <td
                                  className={ui.className("report-11-3548", "r num")}
                                  data-native-key="report-11-3548"
                                >
                                  {ui.text("report-11-3549", "60,000")}
                                </td>
                                <td
                                  className={ui.className("report-11-3550", "r num")}
                                  data-native-key="report-11-3550"
                                >
                                  {ui.text("report-11-3551", "₹1.31 L")}
                                </td>
                                <td
                                  className={ui.className("report-11-3552", "r num")}
                                  data-native-key="report-11-3552"
                                >
                                  {ui.text("report-11-3553", "3")}
                                </td>
                                <td data-native-key="report-11-3554">
                                  <span
                                    className={ui.className("report-11-3555", "rv-pill")}
                                    style={{ background: "#E3F1E7", color: "#1B5E3F" }}
                                    data-native-key="report-11-3555"
                                  >
                                    {ui.text("report-11-3556", "Accepted")}
                                  </span>
                                </td>
                                <td data-native-key="report-11-3557">
                                  {ui.text("report-11-3558", "22-Oct-2026")}
                                </td>
                                <td
                                  className={ui.className("report-11-3559", "r num")}
                                  data-native-key="report-11-3559"
                                >
                                  {ui.text("report-11-3560", "7")}
                                </td>
                                <td
                                  className={ui.className("report-11-3561", "r num")}
                                  data-native-key="report-11-3561"
                                >
                                  {ui.text("report-11-3562", "18")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-11-3563") && (
                              <tr
                                data-lead={"L-0198"}
                                title={"Open L-0198"}
                                data-native-key="report-11-3563"
                                onClick={(event) => ui.activate("report-11-3563", event)}
                              >
                                <td
                                  className={ui.className("report-11-3564", "r num stk")}
                                  data-native-key="report-11-3564"
                                >
                                  {ui.text("report-11-3565", "14")}
                                </td>
                                <td
                                  className={ui.className("report-11-3566", "stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-11-3566"
                                >
                                  {ui.text("report-11-3567", "CE/KF/LPG/2026-01")}
                                </td>
                                <td data-native-key="report-11-3568">
                                  {ui.text("report-11-3569", "L-0198")}
                                </td>
                                <td
                                  className={ui.className("report-11-3570", "w")}
                                  data-native-key="report-11-3570"
                                >
                                  {ui.text("report-11-3571", "Kakatiya Foods")}
                                </td>
                                <td data-native-key="report-11-3572">
                                  {ui.text("report-11-3573", "Ravi Kumar")}
                                </td>
                                <td data-native-key="report-11-3574">
                                  {ui.text("report-11-3575", "07-Oct-2026")}
                                </td>
                                <td data-native-key="report-11-3576">
                                  {ui.text("report-11-3577", "Oct-2026")}
                                </td>
                                <td data-native-key="report-11-3578">
                                  {ui.text("report-11-3579", "PB-010")}
                                </td>
                                <td data-native-key="report-11-3580">
                                  {ui.text("report-11-3581", "Oct-2026")}
                                </td>
                                <td
                                  className={ui.className("report-11-3582", "r num")}
                                  data-native-key="report-11-3582"
                                >
                                  {ui.text("report-11-3583", "₹135.10")}
                                </td>
                                <td data-native-key="report-11-3584">
                                  {ui.text("report-11-3585", "HSD / diesel")}
                                </td>
                                <td
                                  className={ui.className("report-11-3586", "r num")}
                                  data-native-key="report-11-3586"
                                >
                                  {ui.text("report-11-3587", "₹96.10")}
                                </td>
                                <td
                                  className={ui.className("report-11-3588", "r num")}
                                  data-native-key="report-11-3588"
                                >
                                  {ui.text("report-11-3589", "5,850")}
                                </td>
                                <td
                                  className={ui.className("report-11-3590", "r num")}
                                  data-native-key="report-11-3590"
                                >
                                  {ui.text("report-11-3591", "₹1.40 L")}
                                </td>
                                <td
                                  className={ui.className("report-11-3592", "r num")}
                                  data-native-key="report-11-3592"
                                >
                                  {ui.text("report-11-3593", "1")}
                                </td>
                                <td data-native-key="report-11-3594">
                                  <span
                                    className={ui.className("report-11-3595", "rv-pill")}
                                    style={{ background: "#FFF2CC", color: "#8A6400" }}
                                    data-native-key="report-11-3595"
                                  >
                                    {ui.text("report-11-3596", "Revised")}
                                  </span>
                                </td>
                                <td data-native-key="report-11-3597">
                                  {ui.text("report-11-3598", "06-Nov-2026")}
                                </td>
                                <td
                                  className={ui.className("report-11-3599", "r num")}
                                  data-native-key="report-11-3599"
                                >
                                  {ui.text("report-11-3600", "10")}
                                </td>
                                <td
                                  className={ui.className("report-11-3601", "r num")}
                                  data-native-key="report-11-3601"
                                >
                                  {ui.text("report-11-3602", "15")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-11-3603") && (
                              <tr
                                data-lead={"L-0161"}
                                title={"Open L-0161"}
                                data-native-key="report-11-3603"
                                onClick={(event) => ui.activate("report-11-3603", event)}
                              >
                                <td
                                  className={ui.className("report-11-3604", "r num stk")}
                                  data-native-key="report-11-3604"
                                >
                                  {ui.text("report-11-3605", "15")}
                                </td>
                                <td
                                  className={ui.className("report-11-3606", "stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-11-3606"
                                >
                                  {ui.text("report-11-3607", "CE/MC/LPG/2026-01")}
                                </td>
                                <td data-native-key="report-11-3608">
                                  {ui.text("report-11-3609", "L-0161")}
                                </td>
                                <td
                                  className={ui.className("report-11-3610", "w")}
                                  data-native-key="report-11-3610"
                                >
                                  {ui.text("report-11-3611", "MRK Castings")}
                                </td>
                                <td data-native-key="report-11-3612">
                                  {ui.text("report-11-3613", "Sneha Verma")}
                                </td>
                                <td data-native-key="report-11-3614">
                                  {ui.text("report-11-3615", "10-Oct-2026")}
                                </td>
                                <td data-native-key="report-11-3616">
                                  {ui.text("report-11-3617", "Oct-2026")}
                                </td>
                                <td data-native-key="report-11-3618">
                                  {ui.text("report-11-3619", "PB-010")}
                                </td>
                                <td data-native-key="report-11-3620">
                                  {ui.text("report-11-3621", "Oct-2026")}
                                </td>
                                <td
                                  className={ui.className("report-11-3622", "r num")}
                                  data-native-key="report-11-3622"
                                >
                                  {ui.text("report-11-3623", "₹135.10")}
                                </td>
                                <td data-native-key="report-11-3624">{ui.text("report-11-3625", "LDO")}</td>
                                <td
                                  className={ui.className("report-11-3626", "r num")}
                                  data-native-key="report-11-3626"
                                >
                                  {ui.text("report-11-3627", "₹108.20")}
                                </td>
                                <td
                                  className={ui.className("report-11-3628", "r num")}
                                  data-native-key="report-11-3628"
                                >
                                  {ui.text("report-11-3629", "6,120")}
                                </td>
                                <td
                                  className={ui.className("report-11-3630", "r num")}
                                  data-native-key="report-11-3630"
                                >
                                  {ui.text("report-11-3631", "₹2.03 L")}
                                </td>
                                <td
                                  className={ui.className("report-11-3632", "r num")}
                                  data-native-key="report-11-3632"
                                >
                                  {ui.text("report-11-3633", "1")}
                                </td>
                                <td data-native-key="report-11-3634">
                                  <span
                                    className={ui.className("report-11-3635", "rv-pill")}
                                    style={{ background: "#FFF2CC", color: "#8A6400" }}
                                    data-native-key="report-11-3635"
                                  >
                                    {ui.text("report-11-3636", "Revised")}
                                  </span>
                                </td>
                                <td data-native-key="report-11-3637">
                                  {ui.text("report-11-3638", "09-Nov-2026")}
                                </td>
                                <td
                                  className={ui.className("report-11-3639", "r num")}
                                  data-native-key="report-11-3639"
                                >
                                  {ui.text("report-11-3640", "10")}
                                </td>
                                <td
                                  className={ui.className("report-11-3641", "r num")}
                                  data-native-key="report-11-3641"
                                >
                                  {ui.text("report-11-3642", "16")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-11-3643") && (
                              <tr
                                data-lead={"L-0447"}
                                title={"Open L-0447"}
                                data-native-key="report-11-3643"
                                onClick={(event) => ui.activate("report-11-3643", event)}
                              >
                                <td
                                  className={ui.className("report-11-3644", "r num stk")}
                                  data-native-key="report-11-3644"
                                >
                                  {ui.text("report-11-3645", "16")}
                                </td>
                                <td
                                  className={ui.className("report-11-3646", "stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-11-3646"
                                >
                                  {ui.text("report-11-3647", "CE/DAPL/LPG/2026-01")}
                                </td>
                                <td data-native-key="report-11-3648">
                                  {ui.text("report-11-3649", "L-0447")}
                                </td>
                                <td
                                  className={ui.className("report-11-3650", "w")}
                                  data-native-key="report-11-3650"
                                >
                                  {ui.text("report-11-3651", "Deccan Alloys Pvt Ltd")}
                                </td>
                                <td data-native-key="report-11-3652">
                                  {ui.text("report-11-3653", "Sneha Verma")}
                                </td>
                                <td data-native-key="report-11-3654">
                                  {ui.text("report-11-3655", "17-Oct-2026")}
                                </td>
                                <td data-native-key="report-11-3656">
                                  {ui.text("report-11-3657", "Oct-2026")}
                                </td>
                                <td data-native-key="report-11-3658">
                                  {ui.text("report-11-3659", "PB-010")}
                                </td>
                                <td data-native-key="report-11-3660">
                                  {ui.text("report-11-3661", "Oct-2026")}
                                </td>
                                <td
                                  className={ui.className("report-11-3662", "r num")}
                                  data-native-key="report-11-3662"
                                >
                                  {ui.text("report-11-3663", "₹135.10")}
                                </td>
                                <td data-native-key="report-11-3664">
                                  {ui.text("report-11-3665", "Furnace oil")}
                                </td>
                                <td
                                  className={ui.className("report-11-3666", "r num")}
                                  data-native-key="report-11-3666"
                                >
                                  {ui.text("report-11-3667", "₹73.90")}
                                </td>
                                <td
                                  className={ui.className("report-11-3668", "r num")}
                                  data-native-key="report-11-3668"
                                >
                                  {ui.text("report-11-3669", "9,600")}
                                </td>
                                <td
                                  className={ui.className("report-11-3670", "r num")}
                                  data-native-key="report-11-3670"
                                >
                                  {ui.text("report-11-3671", "₹19,256")}
                                </td>
                                <td
                                  className={ui.className("report-11-3672", "r num")}
                                  data-native-key="report-11-3672"
                                >
                                  {ui.text("report-11-3673", "1")}
                                </td>
                                <td data-native-key="report-11-3674">
                                  <span
                                    className={ui.className("report-11-3675", "rv-pill")}
                                    style={{ background: "#FFF2CC", color: "#8A6400" }}
                                    data-native-key="report-11-3675"
                                  >
                                    {ui.text("report-11-3676", "Revised")}
                                  </span>
                                </td>
                                <td data-native-key="report-11-3677">
                                  {ui.text("report-11-3678", "16-Nov-2026")}
                                </td>
                                <td
                                  className={ui.className("report-11-3679", "r num")}
                                  data-native-key="report-11-3679"
                                >
                                  {ui.text("report-11-3680", "10")}
                                </td>
                                <td
                                  className={ui.className("report-11-3681", "r num")}
                                  data-native-key="report-11-3681"
                                >
                                  {ui.text("report-11-3682", "18")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-11-3683") && (
                              <tr
                                data-lead={"L-0501"}
                                title={"Open L-0501"}
                                data-native-key="report-11-3683"
                                onClick={(event) => ui.activate("report-11-3683", event)}
                              >
                                <td
                                  className={ui.className("report-11-3684", "r num stk")}
                                  data-native-key="report-11-3684"
                                >
                                  {ui.text("report-11-3685", "17")}
                                </td>
                                <td
                                  className={ui.className("report-11-3686", "stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-11-3686"
                                >
                                  {ui.text("report-11-3687", "CE/RSRM/LPG/2026-01")}
                                </td>
                                <td data-native-key="report-11-3688">
                                  {ui.text("report-11-3689", "L-0501")}
                                </td>
                                <td
                                  className={ui.className("report-11-3690", "w")}
                                  data-native-key="report-11-3690"
                                >
                                  {ui.text("report-11-3691", "Rourkela Steel Re-Rolling Mills Ltd")}
                                </td>
                                <td data-native-key="report-11-3692">
                                  {ui.text("report-11-3693", "Bijay Nayak")}
                                </td>
                                <td data-native-key="report-11-3694">
                                  {ui.text("report-11-3695", "23-Oct-2026")}
                                </td>
                                <td data-native-key="report-11-3696">
                                  {ui.text("report-11-3697", "Oct-2026")}
                                </td>
                                <td data-native-key="report-11-3698">
                                  {ui.text("report-11-3699", "PB-010")}
                                </td>
                                <td data-native-key="report-11-3700">
                                  {ui.text("report-11-3701", "Oct-2026")}
                                </td>
                                <td
                                  className={ui.className("report-11-3702", "r num")}
                                  data-native-key="report-11-3702"
                                >
                                  {ui.text("report-11-3703", "₹135.10")}
                                </td>
                                <td data-native-key="report-11-3704">
                                  {ui.text("report-11-3705", "Furnace oil")}
                                </td>
                                <td
                                  className={ui.className("report-11-3706", "r num")}
                                  data-native-key="report-11-3706"
                                >
                                  {ui.text("report-11-3707", "₹73.90")}
                                </td>
                                <td
                                  className={ui.className("report-11-3708", "r num")}
                                  data-native-key="report-11-3708"
                                >
                                  {ui.text("report-11-3709", "93,600")}
                                </td>
                                <td
                                  className={ui.className("report-11-3710", "r num")}
                                  data-native-key="report-11-3710"
                                >
                                  {ui.text("report-11-3711", "₹1.88 L")}
                                </td>
                                <td
                                  className={ui.className("report-11-3712", "r num")}
                                  data-native-key="report-11-3712"
                                >
                                  {ui.text("report-11-3713", "1")}
                                </td>
                                <td data-native-key="report-11-3714">
                                  <span
                                    className={ui.className("report-11-3715", "rv-pill")}
                                    style={{ background: "#FBE4E0", color: "#A3241F" }}
                                    data-native-key="report-11-3715"
                                  >
                                    {ui.text("report-11-3716", "Lost")}
                                  </span>
                                </td>
                                <td data-native-key="report-11-3717">
                                  {ui.text("report-11-3718", "22-Nov-2026")}
                                </td>
                                <td
                                  className={ui.className("report-11-3719", "r num")}
                                  data-native-key="report-11-3719"
                                >
                                  {ui.text("report-11-3720", "10")}
                                </td>
                                <td
                                  className={ui.className("report-11-3721", "r num")}
                                  data-native-key="report-11-3721"
                                >
                                  {ui.text("report-11-3722", "16")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-11-3723") && (
                              <tr
                                data-lead={"L-0198"}
                                title={"Open L-0198"}
                                data-native-key="report-11-3723"
                                onClick={(event) => ui.activate("report-11-3723", event)}
                              >
                                <td
                                  className={ui.className("report-11-3724", "r num stk")}
                                  data-native-key="report-11-3724"
                                >
                                  {ui.text("report-11-3725", "18")}
                                </td>
                                <td
                                  className={ui.className("report-11-3726", "stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-11-3726"
                                >
                                  {ui.text("report-11-3727", "CE/KF/LPG/2026-02")}
                                </td>
                                <td data-native-key="report-11-3728">
                                  {ui.text("report-11-3729", "L-0198")}
                                </td>
                                <td
                                  className={ui.className("report-11-3730", "w")}
                                  data-native-key="report-11-3730"
                                >
                                  {ui.text("report-11-3731", "Kakatiya Foods")}
                                </td>
                                <td data-native-key="report-11-3732">
                                  {ui.text("report-11-3733", "Ravi Kumar")}
                                </td>
                                <td data-native-key="report-11-3734">
                                  {ui.text("report-11-3735", "27-Oct-2026")}
                                </td>
                                <td data-native-key="report-11-3736">
                                  {ui.text("report-11-3737", "Oct-2026")}
                                </td>
                                <td data-native-key="report-11-3738">
                                  {ui.text("report-11-3739", "PB-010")}
                                </td>
                                <td data-native-key="report-11-3740">
                                  {ui.text("report-11-3741", "Oct-2026")}
                                </td>
                                <td
                                  className={ui.className("report-11-3742", "r num")}
                                  data-native-key="report-11-3742"
                                >
                                  {ui.text("report-11-3743", "₹135.10")}
                                </td>
                                <td data-native-key="report-11-3744">
                                  {ui.text("report-11-3745", "HSD / diesel")}
                                </td>
                                <td
                                  className={ui.className("report-11-3746", "r num")}
                                  data-native-key="report-11-3746"
                                >
                                  {ui.text("report-11-3747", "₹96.10")}
                                </td>
                                <td
                                  className={ui.className("report-11-3748", "r num")}
                                  data-native-key="report-11-3748"
                                >
                                  {ui.text("report-11-3749", "5,850")}
                                </td>
                                <td
                                  className={ui.className("report-11-3750", "r num")}
                                  data-native-key="report-11-3750"
                                >
                                  {ui.text("report-11-3751", "₹1.40 L")}
                                </td>
                                <td
                                  className={ui.className("report-11-3752", "r num")}
                                  data-native-key="report-11-3752"
                                >
                                  {ui.text("report-11-3753", "2")}
                                </td>
                                <td data-native-key="report-11-3754">
                                  <span
                                    className={ui.className("report-11-3755", "rv-pill")}
                                    style={{ background: "#FFF2CC", color: "#8A6400" }}
                                    data-native-key="report-11-3755"
                                  >
                                    {ui.text("report-11-3756", "Sent")}
                                  </span>
                                </td>
                                <td data-native-key="report-11-3757">
                                  {ui.text("report-11-3758", "26-Nov-2026")}
                                </td>
                                <td
                                  className={ui.className("report-11-3759", "r num")}
                                  data-native-key="report-11-3759"
                                >
                                  {ui.text("report-11-3760", "7")}
                                </td>
                                <td
                                  className={ui.className("report-11-3761", "r num")}
                                  data-native-key="report-11-3761"
                                >
                                  {ui.text("report-11-3762", "19")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-11-3763") && (
                              <tr
                                data-lead={"L-0161"}
                                title={"Open L-0161"}
                                data-native-key="report-11-3763"
                                onClick={(event) => ui.activate("report-11-3763", event)}
                              >
                                <td
                                  className={ui.className("report-11-3764", "r num stk")}
                                  data-native-key="report-11-3764"
                                >
                                  {ui.text("report-11-3765", "19")}
                                </td>
                                <td
                                  className={ui.className("report-11-3766", "stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-11-3766"
                                >
                                  {ui.text("report-11-3767", "CE/MC/LPG/2026-02")}
                                </td>
                                <td data-native-key="report-11-3768">
                                  {ui.text("report-11-3769", "L-0161")}
                                </td>
                                <td
                                  className={ui.className("report-11-3770", "w")}
                                  data-native-key="report-11-3770"
                                >
                                  {ui.text("report-11-3771", "MRK Castings")}
                                </td>
                                <td data-native-key="report-11-3772">
                                  {ui.text("report-11-3773", "Sneha Verma")}
                                </td>
                                <td data-native-key="report-11-3774">
                                  {ui.text("report-11-3775", "28-Oct-2026")}
                                </td>
                                <td data-native-key="report-11-3776">
                                  {ui.text("report-11-3777", "Oct-2026")}
                                </td>
                                <td data-native-key="report-11-3778">
                                  {ui.text("report-11-3779", "PB-010")}
                                </td>
                                <td data-native-key="report-11-3780">
                                  {ui.text("report-11-3781", "Oct-2026")}
                                </td>
                                <td
                                  className={ui.className("report-11-3782", "r num")}
                                  data-native-key="report-11-3782"
                                >
                                  {ui.text("report-11-3783", "₹135.10")}
                                </td>
                                <td data-native-key="report-11-3784">{ui.text("report-11-3785", "LDO")}</td>
                                <td
                                  className={ui.className("report-11-3786", "r num")}
                                  data-native-key="report-11-3786"
                                >
                                  {ui.text("report-11-3787", "₹108.20")}
                                </td>
                                <td
                                  className={ui.className("report-11-3788", "r num")}
                                  data-native-key="report-11-3788"
                                >
                                  {ui.text("report-11-3789", "6,120")}
                                </td>
                                <td
                                  className={ui.className("report-11-3790", "r num")}
                                  data-native-key="report-11-3790"
                                >
                                  {ui.text("report-11-3791", "₹2.03 L")}
                                </td>
                                <td
                                  className={ui.className("report-11-3792", "r num")}
                                  data-native-key="report-11-3792"
                                >
                                  {ui.text("report-11-3793", "2")}
                                </td>
                                <td data-native-key="report-11-3794">
                                  <span
                                    className={ui.className("report-11-3795", "rv-pill")}
                                    style={{ background: "#FFF2CC", color: "#8A6400" }}
                                    data-native-key="report-11-3795"
                                  >
                                    {ui.text("report-11-3796", "Sent")}
                                  </span>
                                </td>
                                <td data-native-key="report-11-3797">
                                  {ui.text("report-11-3798", "27-Nov-2026")}
                                </td>
                                <td
                                  className={ui.className("report-11-3799", "r num")}
                                  data-native-key="report-11-3799"
                                >
                                  {ui.text("report-11-3800", "5")}
                                </td>
                                <td
                                  className={ui.className("report-11-3801", "r num")}
                                  data-native-key="report-11-3801"
                                >
                                  {ui.text("report-11-3802", "16")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-11-3803") && (
                              <tr
                                data-lead={"L-0421"}
                                title={"Open L-0421"}
                                data-native-key="report-11-3803"
                                onClick={(event) => ui.activate("report-11-3803", event)}
                              >
                                <td
                                  className={ui.className("report-11-3804", "r num stk")}
                                  data-native-key="report-11-3804"
                                >
                                  {ui.text("report-11-3805", "20")}
                                </td>
                                <td
                                  className={ui.className("report-11-3806", "stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-11-3806"
                                >
                                  {ui.text("report-11-3807", "CE/SIPP/LPG/2026-01")}
                                </td>
                                <td data-native-key="report-11-3808">
                                  {ui.text("report-11-3809", "L-0421")}
                                </td>
                                <td
                                  className={ui.className("report-11-3810", "w")}
                                  data-native-key="report-11-3810"
                                >
                                  {ui.text("report-11-3811", "SLMI Infra Projects Pvt Ltd")}
                                </td>
                                <td data-native-key="report-11-3812">
                                  {ui.text("report-11-3813", "Sneha Verma")}
                                </td>
                                <td data-native-key="report-11-3814">
                                  {ui.text("report-11-3815", "29-Oct-2026")}
                                </td>
                                <td data-native-key="report-11-3816">
                                  {ui.text("report-11-3817", "Oct-2026")}
                                </td>
                                <td data-native-key="report-11-3818">
                                  {ui.text("report-11-3819", "PB-010")}
                                </td>
                                <td data-native-key="report-11-3820">
                                  {ui.text("report-11-3821", "Oct-2026")}
                                </td>
                                <td
                                  className={ui.className("report-11-3822", "r num")}
                                  data-native-key="report-11-3822"
                                >
                                  {ui.text("report-11-3823", "₹135.10")}
                                </td>
                                <td data-native-key="report-11-3824">{ui.text("report-11-3825", "LDO")}</td>
                                <td
                                  className={ui.className("report-11-3826", "r num")}
                                  data-native-key="report-11-3826"
                                >
                                  {ui.text("report-11-3827", "₹108.20")}
                                </td>
                                <td
                                  className={ui.className("report-11-3828", "r num")}
                                  data-native-key="report-11-3828"
                                >
                                  {ui.text("report-11-3829", "75,000")}
                                </td>
                                <td
                                  className={ui.className("report-11-3830", "r num neg")}
                                  data-native-key="report-11-3830"
                                >
                                  {ui.text("report-11-3831", "₹-3.82 L")}
                                </td>
                                <td
                                  className={ui.className("report-11-3832", "r num")}
                                  data-native-key="report-11-3832"
                                >
                                  {ui.text("report-11-3833", "1")}
                                </td>
                                <td data-native-key="report-11-3834">
                                  <span
                                    className={ui.className("report-11-3835", "rv-pill")}
                                    style={{ background: "#FFF2CC", color: "#8A6400" }}
                                    data-native-key="report-11-3835"
                                  >
                                    {ui.text("report-11-3836", "Sent")}
                                  </span>
                                </td>
                                <td data-native-key="report-11-3837">
                                  {ui.text("report-11-3838", "28-Nov-2026")}
                                </td>
                                <td
                                  className={ui.className("report-11-3839", "r num")}
                                  data-native-key="report-11-3839"
                                >
                                  {ui.text("report-11-3840", "7")}
                                </td>
                                <td
                                  className={ui.className("report-11-3841", "r num")}
                                  data-native-key="report-11-3841"
                                >
                                  {ui.text("report-11-3842", "17")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-11-3843") && (
                              <tr
                                data-lead={"L-0412"}
                                title={"Open L-0412"}
                                data-native-key="report-11-3843"
                                onClick={(event) => ui.activate("report-11-3843", event)}
                              >
                                <td
                                  className={ui.className("report-11-3844", "r num stk")}
                                  data-native-key="report-11-3844"
                                >
                                  {ui.text("report-11-3845", "21")}
                                </td>
                                <td
                                  className={ui.className("report-11-3846", "stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-11-3846"
                                >
                                  {ui.text("report-11-3847", "CE/KIL/LPG/2026-01")}
                                </td>
                                <td data-native-key="report-11-3848">
                                  {ui.text("report-11-3849", "L-0412")}
                                </td>
                                <td
                                  className={ui.className("report-11-3850", "w")}
                                  data-native-key="report-11-3850"
                                >
                                  {ui.text("report-11-3851", "K2 Infragen Ltd")}
                                </td>
                                <td data-native-key="report-11-3852">
                                  {ui.text("report-11-3853", "Sneha Verma")}
                                </td>
                                <td data-native-key="report-11-3854">
                                  {ui.text("report-11-3855", "30-Oct-2026")}
                                </td>
                                <td data-native-key="report-11-3856">
                                  {ui.text("report-11-3857", "Oct-2026")}
                                </td>
                                <td data-native-key="report-11-3858">
                                  {ui.text("report-11-3859", "PB-010")}
                                </td>
                                <td data-native-key="report-11-3860">
                                  {ui.text("report-11-3861", "Oct-2026")}
                                </td>
                                <td
                                  className={ui.className("report-11-3862", "r num")}
                                  data-native-key="report-11-3862"
                                >
                                  {ui.text("report-11-3863", "₹135.10")}
                                </td>
                                <td data-native-key="report-11-3864">{ui.text("report-11-3865", "LDO")}</td>
                                <td
                                  className={ui.className("report-11-3866", "r num")}
                                  data-native-key="report-11-3866"
                                >
                                  {ui.text("report-11-3867", "₹108.20")}
                                </td>
                                <td
                                  className={ui.className("report-11-3868", "r num")}
                                  data-native-key="report-11-3868"
                                >
                                  {ui.text("report-11-3869", "1,83,600")}
                                </td>
                                <td
                                  className={ui.className("report-11-3870", "r num")}
                                  data-native-key="report-11-3870"
                                >
                                  {ui.text("report-11-3871", "₹60.92 L")}
                                </td>
                                <td
                                  className={ui.className("report-11-3872", "r num")}
                                  data-native-key="report-11-3872"
                                >
                                  {ui.text("report-11-3873", "1")}
                                </td>
                                <td data-native-key="report-11-3874">
                                  <span
                                    className={ui.className("report-11-3875", "rv-pill")}
                                    style={{ background: "#FFF2CC", color: "#8A6400" }}
                                    data-native-key="report-11-3875"
                                  >
                                    {ui.text("report-11-3876", "Revised")}
                                  </span>
                                </td>
                                <td data-native-key="report-11-3877">
                                  {ui.text("report-11-3878", "29-Nov-2026")}
                                </td>
                                <td
                                  className={ui.className("report-11-3879", "r num")}
                                  data-native-key="report-11-3879"
                                >
                                  {ui.text("report-11-3880", "7")}
                                </td>
                                <td
                                  className={ui.className("report-11-3881", "r num")}
                                  data-native-key="report-11-3881"
                                >
                                  {ui.text("report-11-3882", "15")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-11-3883") && (
                              <tr
                                data-lead={"L-0447"}
                                title={"Open L-0447"}
                                data-native-key="report-11-3883"
                                onClick={(event) => ui.activate("report-11-3883", event)}
                              >
                                <td
                                  className={ui.className("report-11-3884", "r num stk")}
                                  data-native-key="report-11-3884"
                                >
                                  {ui.text("report-11-3885", "22")}
                                </td>
                                <td
                                  className={ui.className("report-11-3886", "stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-11-3886"
                                >
                                  {ui.text("report-11-3887", "CE/DAPL/LPG/2026-02")}
                                </td>
                                <td data-native-key="report-11-3888">
                                  {ui.text("report-11-3889", "L-0447")}
                                </td>
                                <td
                                  className={ui.className("report-11-3890", "w")}
                                  data-native-key="report-11-3890"
                                >
                                  {ui.text("report-11-3891", "Deccan Alloys Pvt Ltd")}
                                </td>
                                <td data-native-key="report-11-3892">
                                  {ui.text("report-11-3893", "Sneha Verma")}
                                </td>
                                <td data-native-key="report-11-3894">
                                  {ui.text("report-11-3895", "03-Nov-2026")}
                                </td>
                                <td data-native-key="report-11-3896">
                                  {ui.text("report-11-3897", "Nov-2026")}
                                </td>
                                <td data-native-key="report-11-3898">
                                  {ui.text("report-11-3899", "PB-011")}
                                </td>
                                <td data-native-key="report-11-3900">
                                  {ui.text("report-11-3901", "Nov-2026")}
                                </td>
                                <td
                                  className={ui.className("report-11-3902", "r num")}
                                  data-native-key="report-11-3902"
                                >
                                  {ui.text("report-11-3903", "₹131.85")}
                                </td>
                                <td data-native-key="report-11-3904">
                                  {ui.text("report-11-3905", "Furnace oil")}
                                </td>
                                <td
                                  className={ui.className("report-11-3906", "r num")}
                                  data-native-key="report-11-3906"
                                >
                                  {ui.text("report-11-3907", "₹74.40")}
                                </td>
                                <td
                                  className={ui.className("report-11-3908", "r num")}
                                  data-native-key="report-11-3908"
                                >
                                  {ui.text("report-11-3909", "9,600")}
                                </td>
                                <td
                                  className={ui.className("report-11-3910", "r num")}
                                  data-native-key="report-11-3910"
                                >
                                  {ui.text("report-11-3911", "₹59,131")}
                                </td>
                                <td
                                  className={ui.className("report-11-3912", "r num")}
                                  data-native-key="report-11-3912"
                                >
                                  {ui.text("report-11-3913", "2")}
                                </td>
                                <td data-native-key="report-11-3914">
                                  <span
                                    className={ui.className("report-11-3915", "rv-pill")}
                                    style={{ background: "#FFF2CC", color: "#8A6400" }}
                                    data-native-key="report-11-3915"
                                  >
                                    {ui.text("report-11-3916", "Sent")}
                                  </span>
                                </td>
                                <td data-native-key="report-11-3917">
                                  {ui.text("report-11-3918", "03-Dec-2026")}
                                </td>
                                <td
                                  className={ui.className("report-11-3919", "r num")}
                                  data-native-key="report-11-3919"
                                >
                                  {ui.text("report-11-3920", "7")}
                                </td>
                                <td
                                  className={ui.className("report-11-3921", "r num")}
                                  data-native-key="report-11-3921"
                                >
                                  {ui.text("report-11-3922", "13")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-11-3923") && (
                              <tr
                                data-lead={"L-0540"}
                                title={"Open L-0540"}
                                data-native-key="report-11-3923"
                                onClick={(event) => ui.activate("report-11-3923", event)}
                              >
                                <td
                                  className={ui.className("report-11-3924", "r num stk")}
                                  data-native-key="report-11-3924"
                                >
                                  {ui.text("report-11-3925", "23")}
                                </td>
                                <td
                                  className={ui.className("report-11-3926", "stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-11-3926"
                                >
                                  {ui.text("report-11-3927", "CE/NBPL/LPG/2026-01")}
                                </td>
                                <td data-native-key="report-11-3928">
                                  {ui.text("report-11-3929", "L-0540")}
                                </td>
                                <td
                                  className={ui.className("report-11-3930", "w")}
                                  data-native-key="report-11-3930"
                                >
                                  {ui.text("report-11-3931", "Nashik Bio Pharma Ltd")}
                                </td>
                                <td data-native-key="report-11-3932">
                                  {ui.text("report-11-3933", "Amit Patil")}
                                </td>
                                <td data-native-key="report-11-3934">
                                  {ui.text("report-11-3935", "17-Nov-2026")}
                                </td>
                                <td data-native-key="report-11-3936">
                                  {ui.text("report-11-3937", "Nov-2026")}
                                </td>
                                <td data-native-key="report-11-3938">
                                  {ui.text("report-11-3939", "PB-012")}
                                </td>
                                <td data-native-key="report-11-3940">
                                  {ui.text("report-11-3941", "Nov-2026")}
                                </td>
                                <td
                                  className={ui.className("report-11-3942", "r num")}
                                  data-native-key="report-11-3942"
                                >
                                  {ui.text("report-11-3943", "₹131.85")}
                                </td>
                                <td data-native-key="report-11-3944">
                                  {ui.text("report-11-3945", "HSD / diesel")}
                                </td>
                                <td
                                  className={ui.className("report-11-3946", "r num")}
                                  data-native-key="report-11-3946"
                                >
                                  {ui.text("report-11-3947", "₹96.40")}
                                </td>
                                <td
                                  className={ui.className("report-11-3948", "r num")}
                                  data-native-key="report-11-3948"
                                >
                                  {ui.text("report-11-3949", "39,000")}
                                </td>
                                <td
                                  className={ui.className("report-11-3950", "r num")}
                                  data-native-key="report-11-3950"
                                >
                                  {ui.text("report-11-3951", "₹10.79 L")}
                                </td>
                                <td
                                  className={ui.className("report-11-3952", "r num")}
                                  data-native-key="report-11-3952"
                                >
                                  {ui.text("report-11-3953", "1")}
                                </td>
                                <td data-native-key="report-11-3954">
                                  <span
                                    className={ui.className("report-11-3955", "rv-pill")}
                                    style={{ background: "#FBE4E0", color: "#A3241F" }}
                                    data-native-key="report-11-3955"
                                  >
                                    {ui.text("report-11-3956", "Lost")}
                                  </span>
                                </td>
                                <td data-native-key="report-11-3957">
                                  {ui.text("report-11-3958", "17-Dec-2026")}
                                </td>
                                <td
                                  className={ui.className("report-11-3959", "r num")}
                                  data-native-key="report-11-3959"
                                >
                                  {ui.text("report-11-3960", "7")}
                                </td>
                                <td
                                  className={ui.className("report-11-3961", "r num")}
                                  data-native-key="report-11-3961"
                                >
                                  {ui.text("report-11-3962", "12")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-11-3963") && (
                              <tr
                                data-lead={"L-0533"}
                                title={"Open L-0533"}
                                data-native-key="report-11-3963"
                                onClick={(event) => ui.activate("report-11-3963", event)}
                              >
                                <td
                                  className={ui.className("report-11-3964", "r num stk")}
                                  data-native-key="report-11-3964"
                                >
                                  {ui.text("report-11-3965", "24")}
                                </td>
                                <td
                                  className={ui.className("report-11-3966", "stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-11-3966"
                                >
                                  {ui.text("report-11-3967", "CE/PFW/LPG/2026-01")}
                                </td>
                                <td data-native-key="report-11-3968">
                                  {ui.text("report-11-3969", "L-0533")}
                                </td>
                                <td
                                  className={ui.className("report-11-3970", "w")}
                                  data-native-key="report-11-3970"
                                >
                                  {ui.text("report-11-3971", "Peenya Forge Works")}
                                </td>
                                <td data-native-key="report-11-3972">
                                  {ui.text("report-11-3973", "Ravi Teja")}
                                </td>
                                <td data-native-key="report-11-3974">
                                  {ui.text("report-11-3975", "18-Nov-2026")}
                                </td>
                                <td data-native-key="report-11-3976">
                                  {ui.text("report-11-3977", "Nov-2026")}
                                </td>
                                <td data-native-key="report-11-3978">
                                  {ui.text("report-11-3979", "PB-012")}
                                </td>
                                <td data-native-key="report-11-3980">
                                  {ui.text("report-11-3981", "Nov-2026")}
                                </td>
                                <td
                                  className={ui.className("report-11-3982", "r num")}
                                  data-native-key="report-11-3982"
                                >
                                  {ui.text("report-11-3983", "₹131.85")}
                                </td>
                                <td data-native-key="report-11-3984">{ui.text("report-11-3985", "LDO")}</td>
                                <td
                                  className={ui.className("report-11-3986", "r num")}
                                  data-native-key="report-11-3986"
                                >
                                  {ui.text("report-11-3987", "₹111.50")}
                                </td>
                                <td
                                  className={ui.className("report-11-3988", "r num")}
                                  data-native-key="report-11-3988"
                                >
                                  {ui.text("report-11-3989", "31,824")}
                                </td>
                                <td
                                  className={ui.className("report-11-3990", "r num")}
                                  data-native-key="report-11-3990"
                                >
                                  {ui.text("report-11-3991", "₹13.24 L")}
                                </td>
                                <td
                                  className={ui.className("report-11-3992", "r num")}
                                  data-native-key="report-11-3992"
                                >
                                  {ui.text("report-11-3993", "1")}
                                </td>
                                <td data-native-key="report-11-3994">
                                  <span
                                    className={ui.className("report-11-3995", "rv-pill")}
                                    style={{ background: "#FFF2CC", color: "#8A6400" }}
                                    data-native-key="report-11-3995"
                                  >
                                    {ui.text("report-11-3996", "Revised")}
                                  </span>
                                </td>
                                <td data-native-key="report-11-3997">
                                  {ui.text("report-11-3998", "18-Dec-2026")}
                                </td>
                                <td
                                  className={ui.className("report-11-3999", "r num")}
                                  data-native-key="report-11-3999"
                                >
                                  {ui.text("report-11-4000", "7")}
                                </td>
                                <td
                                  className={ui.className("report-11-4001", "r num")}
                                  data-native-key="report-11-4001"
                                >
                                  {ui.text("report-11-4002", "15")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-11-4003") && (
                              <tr
                                data-lead={"L-0412"}
                                title={"Open L-0412"}
                                data-native-key="report-11-4003"
                                onClick={(event) => ui.activate("report-11-4003", event)}
                              >
                                <td
                                  className={ui.className("report-11-4004", "r num stk")}
                                  data-native-key="report-11-4004"
                                >
                                  {ui.text("report-11-4005", "25")}
                                </td>
                                <td
                                  className={ui.className("report-11-4006", "stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-11-4006"
                                >
                                  {ui.text("report-11-4007", "CE/KIL/LPG/2026-02")}
                                </td>
                                <td data-native-key="report-11-4008">
                                  {ui.text("report-11-4009", "L-0412")}
                                </td>
                                <td
                                  className={ui.className("report-11-4010", "w")}
                                  data-native-key="report-11-4010"
                                >
                                  {ui.text("report-11-4011", "K2 Infragen Ltd")}
                                </td>
                                <td data-native-key="report-11-4012">
                                  {ui.text("report-11-4013", "Sneha Verma")}
                                </td>
                                <td data-native-key="report-11-4014">
                                  {ui.text("report-11-4015", "22-Nov-2026")}
                                </td>
                                <td data-native-key="report-11-4016">
                                  {ui.text("report-11-4017", "Nov-2026")}
                                </td>
                                <td data-native-key="report-11-4018">
                                  {ui.text("report-11-4019", "PB-012")}
                                </td>
                                <td data-native-key="report-11-4020">
                                  {ui.text("report-11-4021", "Nov-2026")}
                                </td>
                                <td
                                  className={ui.className("report-11-4022", "r num")}
                                  data-native-key="report-11-4022"
                                >
                                  {ui.text("report-11-4023", "₹131.85")}
                                </td>
                                <td data-native-key="report-11-4024">{ui.text("report-11-4025", "LDO")}</td>
                                <td
                                  className={ui.className("report-11-4026", "r num")}
                                  data-native-key="report-11-4026"
                                >
                                  {ui.text("report-11-4027", "₹111.50")}
                                </td>
                                <td
                                  className={ui.className("report-11-4028", "r num")}
                                  data-native-key="report-11-4028"
                                >
                                  {ui.text("report-11-4029", "1,83,600")}
                                </td>
                                <td
                                  className={ui.className("report-11-4030", "r num")}
                                  data-native-key="report-11-4030"
                                >
                                  {ui.text("report-11-4031", "₹76.36 L")}
                                </td>
                                <td
                                  className={ui.className("report-11-4032", "r num")}
                                  data-native-key="report-11-4032"
                                >
                                  {ui.text("report-11-4033", "2")}
                                </td>
                                <td data-native-key="report-11-4034">
                                  <span
                                    className={ui.className("report-11-4035", "rv-pill")}
                                    style={{ background: "#FFF2CC", color: "#8A6400" }}
                                    data-native-key="report-11-4035"
                                  >
                                    {ui.text("report-11-4036", "Sent")}
                                  </span>
                                </td>
                                <td data-native-key="report-11-4037">
                                  {ui.text("report-11-4038", "22-Dec-2026")}
                                </td>
                                <td
                                  className={ui.className("report-11-4039", "r num")}
                                  data-native-key="report-11-4039"
                                >
                                  {ui.text("report-11-4040", "5")}
                                </td>
                                <td
                                  className={ui.className("report-11-4041", "r num")}
                                  data-native-key="report-11-4041"
                                >
                                  {ui.text("report-11-4042", "18")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-11-4043") && (
                              <tr
                                data-lead={"L-0512"}
                                title={"Open L-0512"}
                                data-native-key="report-11-4043"
                                onClick={(event) => ui.activate("report-11-4043", event)}
                              >
                                <td
                                  className={ui.className("report-11-4044", "r num stk")}
                                  data-native-key="report-11-4044"
                                >
                                  {ui.text("report-11-4045", "26")}
                                </td>
                                <td
                                  className={ui.className("report-11-4046", "stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-11-4046"
                                >
                                  {ui.text("report-11-4047", "CE/CAOL/LPG/2026-01")}
                                </td>
                                <td data-native-key="report-11-4048">
                                  {ui.text("report-11-4049", "L-0512")}
                                </td>
                                <td
                                  className={ui.className("report-11-4050", "w")}
                                  data-native-key="report-11-4050"
                                >
                                  {ui.text("report-11-4051", "Cuttack Agro Oils Ltd")}
                                </td>
                                <td data-native-key="report-11-4052">
                                  {ui.text("report-11-4053", "Bijay Nayak")}
                                </td>
                                <td data-native-key="report-11-4054">
                                  {ui.text("report-11-4055", "28-Nov-2026")}
                                </td>
                                <td data-native-key="report-11-4056">
                                  {ui.text("report-11-4057", "Nov-2026")}
                                </td>
                                <td data-native-key="report-11-4058">
                                  {ui.text("report-11-4059", "PB-012")}
                                </td>
                                <td data-native-key="report-11-4060">
                                  {ui.text("report-11-4061", "Nov-2026")}
                                </td>
                                <td
                                  className={ui.className("report-11-4062", "r num")}
                                  data-native-key="report-11-4062"
                                >
                                  {ui.text("report-11-4063", "₹131.85")}
                                </td>
                                <td data-native-key="report-11-4064">
                                  {ui.text("report-11-4065", "Furnace oil")}
                                </td>
                                <td
                                  className={ui.className("report-11-4066", "r num")}
                                  data-native-key="report-11-4066"
                                >
                                  {ui.text("report-11-4067", "₹74.40")}
                                </td>
                                <td
                                  className={ui.className("report-11-4068", "r num")}
                                  data-native-key="report-11-4068"
                                >
                                  {ui.text("report-11-4069", "50,400")}
                                </td>
                                <td
                                  className={ui.className("report-11-4070", "r num")}
                                  data-native-key="report-11-4070"
                                >
                                  {ui.text("report-11-4071", "₹3.10 L")}
                                </td>
                                <td
                                  className={ui.className("report-11-4072", "r num")}
                                  data-native-key="report-11-4072"
                                >
                                  {ui.text("report-11-4073", "1")}
                                </td>
                                <td data-native-key="report-11-4074">
                                  <span
                                    className={ui.className("report-11-4075", "rv-pill")}
                                    style={{ background: "#FFF2CC", color: "#8A6400" }}
                                    data-native-key="report-11-4075"
                                  >
                                    {ui.text("report-11-4076", "Sent")}
                                  </span>
                                </td>
                                <td data-native-key="report-11-4077">
                                  {ui.text("report-11-4078", "28-Dec-2026")}
                                </td>
                                <td
                                  className={ui.className("report-11-4079", "r num")}
                                  data-native-key="report-11-4079"
                                >
                                  {ui.text("report-11-4080", "5")}
                                </td>
                                <td
                                  className={ui.className("report-11-4081", "r num")}
                                  data-native-key="report-11-4081"
                                >
                                  {ui.text("report-11-4082", "18")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-11-4083") && (
                              <tr
                                data-lead={"L-0398"}
                                title={"Open L-0398"}
                                data-native-key="report-11-4083"
                                onClick={(event) => ui.activate("report-11-4083", event)}
                              >
                                <td
                                  className={ui.className("report-11-4084", "r num stk")}
                                  data-native-key="report-11-4084"
                                >
                                  {ui.text("report-11-4085", "27")}
                                </td>
                                <td
                                  className={ui.className("report-11-4086", "stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-11-4086"
                                >
                                  {ui.text("report-11-4087", "CE/KCL/LPG/2026-01")}
                                </td>
                                <td data-native-key="report-11-4088">
                                  {ui.text("report-11-4089", "L-0398")}
                                </td>
                                <td
                                  className={ui.className("report-11-4090", "w")}
                                  data-native-key="report-11-4090"
                                >
                                  {ui.text("report-11-4091", "KNR Constructions Ltd")}
                                </td>
                                <td data-native-key="report-11-4092">
                                  {ui.text("report-11-4093", "Sneha Verma")}
                                </td>
                                <td data-native-key="report-11-4094">
                                  {ui.text("report-11-4095", "29-Nov-2026")}
                                </td>
                                <td data-native-key="report-11-4096">
                                  {ui.text("report-11-4097", "Nov-2026")}
                                </td>
                                <td data-native-key="report-11-4098">
                                  {ui.text("report-11-4099", "PB-012")}
                                </td>
                                <td data-native-key="report-11-4100">
                                  {ui.text("report-11-4101", "Nov-2026")}
                                </td>
                                <td
                                  className={ui.className("report-11-4102", "r num")}
                                  data-native-key="report-11-4102"
                                >
                                  {ui.text("report-11-4103", "₹131.85")}
                                </td>
                                <td data-native-key="report-11-4104">{ui.text("report-11-4105", "LDO")}</td>
                                <td
                                  className={ui.className("report-11-4106", "r num")}
                                  data-native-key="report-11-4106"
                                >
                                  {ui.text("report-11-4107", "₹111.50")}
                                </td>
                                <td
                                  className={ui.className("report-11-4108", "r num")}
                                  data-native-key="report-11-4108"
                                >
                                  {ui.text("report-11-4109", "1,42,800")}
                                </td>
                                <td
                                  className={ui.className("report-11-4110", "r num")}
                                  data-native-key="report-11-4110"
                                >
                                  {ui.text("report-11-4111", "₹59.39 L")}
                                </td>
                                <td
                                  className={ui.className("report-11-4112", "r num")}
                                  data-native-key="report-11-4112"
                                >
                                  {ui.text("report-11-4113", "1")}
                                </td>
                                <td data-native-key="report-11-4114">
                                  <span
                                    className={ui.className("report-11-4115", "rv-pill")}
                                    style={{ background: "#FFF2CC", color: "#8A6400" }}
                                    data-native-key="report-11-4115"
                                  >
                                    {ui.text("report-11-4116", "Revised")}
                                  </span>
                                </td>
                                <td data-native-key="report-11-4117">
                                  {ui.text("report-11-4118", "29-Dec-2026")}
                                </td>
                                <td
                                  className={ui.className("report-11-4119", "r num")}
                                  data-native-key="report-11-4119"
                                >
                                  {ui.text("report-11-4120", "7")}
                                </td>
                                <td
                                  className={ui.className("report-11-4121", "r num")}
                                  data-native-key="report-11-4121"
                                >
                                  {ui.text("report-11-4122", "14")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-11-4123") && (
                              <tr
                                data-lead={"L-0533"}
                                title={"Open L-0533"}
                                data-native-key="report-11-4123"
                                onClick={(event) => ui.activate("report-11-4123", event)}
                              >
                                <td
                                  className={ui.className("report-11-4124", "r num stk")}
                                  data-native-key="report-11-4124"
                                >
                                  {ui.text("report-11-4125", "28")}
                                </td>
                                <td
                                  className={ui.className("report-11-4126", "stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-11-4126"
                                >
                                  {ui.text("report-11-4127", "CE/PFW/LPG/2026-02")}
                                </td>
                                <td data-native-key="report-11-4128">
                                  {ui.text("report-11-4129", "L-0533")}
                                </td>
                                <td
                                  className={ui.className("report-11-4130", "w")}
                                  data-native-key="report-11-4130"
                                >
                                  {ui.text("report-11-4131", "Peenya Forge Works")}
                                </td>
                                <td data-native-key="report-11-4132">
                                  {ui.text("report-11-4133", "Ravi Teja")}
                                </td>
                                <td data-native-key="report-11-4134">
                                  {ui.text("report-11-4135", "29-Nov-2026")}
                                </td>
                                <td data-native-key="report-11-4136">
                                  {ui.text("report-11-4137", "Nov-2026")}
                                </td>
                                <td data-native-key="report-11-4138">
                                  {ui.text("report-11-4139", "PB-012")}
                                </td>
                                <td data-native-key="report-11-4140">
                                  {ui.text("report-11-4141", "Nov-2026")}
                                </td>
                                <td
                                  className={ui.className("report-11-4142", "r num")}
                                  data-native-key="report-11-4142"
                                >
                                  {ui.text("report-11-4143", "₹131.85")}
                                </td>
                                <td data-native-key="report-11-4144">{ui.text("report-11-4145", "LDO")}</td>
                                <td
                                  className={ui.className("report-11-4146", "r num")}
                                  data-native-key="report-11-4146"
                                >
                                  {ui.text("report-11-4147", "₹111.50")}
                                </td>
                                <td
                                  className={ui.className("report-11-4148", "r num")}
                                  data-native-key="report-11-4148"
                                >
                                  {ui.text("report-11-4149", "31,824")}
                                </td>
                                <td
                                  className={ui.className("report-11-4150", "r num")}
                                  data-native-key="report-11-4150"
                                >
                                  {ui.text("report-11-4151", "₹13.24 L")}
                                </td>
                                <td
                                  className={ui.className("report-11-4152", "r num")}
                                  data-native-key="report-11-4152"
                                >
                                  {ui.text("report-11-4153", "2")}
                                </td>
                                <td data-native-key="report-11-4154">
                                  <span
                                    className={ui.className("report-11-4155", "rv-pill")}
                                    style={{ background: "#FFF2CC", color: "#8A6400" }}
                                    data-native-key="report-11-4155"
                                  >
                                    {ui.text("report-11-4156", "Sent")}
                                  </span>
                                </td>
                                <td data-native-key="report-11-4157">
                                  {ui.text("report-11-4158", "29-Dec-2026")}
                                </td>
                                <td
                                  className={ui.className("report-11-4159", "r num")}
                                  data-native-key="report-11-4159"
                                >
                                  {ui.text("report-11-4160", "7")}
                                </td>
                                <td
                                  className={ui.className("report-11-4161", "r num")}
                                  data-native-key="report-11-4161"
                                >
                                  {ui.text("report-11-4162", "18")}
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
        {ui.text("report-11-4164", "\n")}
        <div
          className={ui.className("report-11-4165", "rc-tip")}
          hidden={true}
          data-native-key="report-11-4165"
        ></div>
      </section>
    </div>
  );
}
