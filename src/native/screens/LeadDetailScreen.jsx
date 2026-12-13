// Native JSX migrated from the supplied Grid design. No HTML parser or runtime scripts.
export default function LeadDetailScreen({ ui }) {
  return (
    <div className="native-document native-outer" data-native-screen="lead-detail">
      <section
        className={ui.className("lead-detail-1", "mockup-section active")}
        id={"lead-detail"}
        data-native-key="lead-detail-1"
      >
        {ui.text("lead-detail-2", "\n  \n  ")}
        <div className={ui.className("lead-detail-3", "app-shell")} data-native-key="lead-detail-3">
          <aside className={ui.className("lead-detail-4", "app-side")} data-native-key="lead-detail-4">
            {ui.text("lead-detail-5", "\n  ")}
            <a
              className={ui.className("lead-detail-6", "brand")}
              href={"#overview"}
              title={"Back to the overview"}
              data-native-key="lead-detail-6"
              onClick={(event) => ui.activate("lead-detail-6", event)}
            >
              <span
                className={ui.className("lead-detail-7", "brand-logo")}
                role={"img"}
                aria-label={"Clear Energy"}
                data-native-key="lead-detail-7"
                onClick={(event) => ui.activate("lead-detail-7", event)}
              ></span>
            </a>
            {ui.text("lead-detail-8", "\n  ")}
            <nav className={ui.className("lead-detail-9", "app-nav")} data-native-key="lead-detail-9">
              {ui.text("lead-detail-10", "\n    ")}
              <div className={ui.className("lead-detail-11", "nav-group")} data-native-key="lead-detail-11">
                <a
                  className={ui.className("lead-detail-12", "nav-item")}
                  href={"#today"}
                  data-v4tab={"today"}
                  title={"Opens web tab 21 · Today"}
                  data-native-key="lead-detail-12"
                  onClick={(event) => ui.activate("lead-detail-12", event)}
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
                    data-native-key="lead-detail-13"
                  >
                    <circle cx={"12"} cy={"12"} r={"10"} data-native-key="lead-detail-14"></circle>
                    <path d={"M12 6v6l4 2"} data-native-key="lead-detail-15"></path>
                  </svg>
                  {ui.text("lead-detail-16", "Today ")}
                  <span
                    className={ui.className("lead-detail-17", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="lead-detail-17"
                  >
                    {ui.text("lead-detail-18", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("lead-detail-19", "nav-item")}
                  href={"#dashboard"}
                  data-v4tab={"dashboard"}
                  title={"Opens web tab 22 · Dashboard"}
                  data-native-key="lead-detail-19"
                  onClick={(event) => ui.activate("lead-detail-19", event)}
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
                    data-native-key="lead-detail-20"
                  >
                    <rect x={"3"} y={"3"} width={"7"} height={"7"} data-native-key="lead-detail-21"></rect>
                    <rect x={"14"} y={"3"} width={"7"} height={"7"} data-native-key="lead-detail-22"></rect>
                    <rect x={"3"} y={"14"} width={"7"} height={"7"} data-native-key="lead-detail-23"></rect>
                    <rect x={"14"} y={"14"} width={"7"} height={"7"} data-native-key="lead-detail-24"></rect>
                  </svg>
                  {ui.text("lead-detail-25", "Dashboard ")}
                  <span
                    className={ui.className("lead-detail-26", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="lead-detail-26"
                  >
                    {ui.text("lead-detail-27", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("lead-detail-28", "nav-item")}
                  href={"#task-filters"}
                  data-v4tab={"task-filters"}
                  title={"Opens web tab 15 · Task filters"}
                  data-native-key="lead-detail-28"
                  onClick={(event) => ui.activate("lead-detail-28", event)}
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
                    data-native-key="lead-detail-29"
                  >
                    <rect
                      x={"3"}
                      y={"3"}
                      width={"18"}
                      height={"18"}
                      rx={"2"}
                      data-native-key="lead-detail-30"
                    ></rect>
                    <path d={"M9 11l2 2 4-4"} data-native-key="lead-detail-31"></path>
                  </svg>
                  {ui.text("lead-detail-32", "Tasks")}
                  <span
                    className={ui.className("lead-detail-33", "cnt")}
                    data-v6cnt={"task-filters"}
                    data-native-key="lead-detail-33"
                    onClick={(event) => ui.activate("lead-detail-33", event)}
                  >
                    {ui.text("lead-detail-34", "11")}
                  </span>
                </a>
                <a
                  className={ui.className("lead-detail-35", "nav-item active")}
                  href={"#leads"}
                  data-v4tab={"leads"}
                  title={"Opens web tab 1 · Leads grid"}
                  data-native-key="lead-detail-35"
                  onClick={(event) => ui.activate("lead-detail-35", event)}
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
                    data-native-key="lead-detail-36"
                  >
                    <path d={"M3 3v18h18M7 14l4-4 4 4 5-5"} data-native-key="lead-detail-37"></path>
                  </svg>
                  {ui.text("lead-detail-38", "Leads")}
                  <span
                    className={ui.className("lead-detail-39", "cnt")}
                    data-v6cnt={"leads"}
                    data-native-key="lead-detail-39"
                    onClick={(event) => ui.activate("lead-detail-39", event)}
                  >
                    {ui.text("lead-detail-40", "26")}
                  </span>
                </a>
                <a
                  className={ui.className("lead-detail-41", "nav-item")}
                  href={"#vendors"}
                  data-v4tab={"vendors"}
                  title={"Opens web tab 4 · Vendors"}
                  data-native-key="lead-detail-41"
                  onClick={(event) => ui.activate("lead-detail-41", event)}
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
                    data-native-key="lead-detail-42"
                  >
                    <path d={"M3 7h11v8H3zM14 10h4l3 3v2h-7z"} data-native-key="lead-detail-43"></path>
                    <circle cx={"7"} cy={"17"} r={"2"} data-native-key="lead-detail-44"></circle>
                    <circle cx={"17"} cy={"17"} r={"2"} data-native-key="lead-detail-45"></circle>
                  </svg>
                  {ui.text("lead-detail-46", "Vendors")}
                  <span
                    className={ui.className("lead-detail-47", "cnt")}
                    data-v6cnt={"vendors"}
                    data-native-key="lead-detail-47"
                    onClick={(event) => ui.activate("lead-detail-47", event)}
                  >
                    {ui.text("lead-detail-48", "11")}
                  </span>
                </a>
                <a
                  className={ui.className("lead-detail-49", "nav-item")}
                  href={"#inventory"}
                  data-v4tab={"inventory"}
                  title={"Opens web tab 24 · Inventory"}
                  data-native-key="lead-detail-49"
                  onClick={(event) => ui.activate("lead-detail-49", event)}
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
                    data-native-key="lead-detail-50"
                  >
                    <path d={"M21 8l-9-5-9 5v8l9 5 9-5z"} data-native-key="lead-detail-51"></path>
                    <path d={"M3 8l9 5 9-5M12 13v8"} data-native-key="lead-detail-52"></path>
                  </svg>
                  {ui.text("lead-detail-53", "Inventory ")}
                  <span
                    className={ui.className("lead-detail-54", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="lead-detail-54"
                  >
                    {ui.text("lead-detail-55", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("lead-detail-56", "nav-item")}
                  href={"#people"}
                  data-v4tab={"people"}
                  title={"Opens web tab 23 · People"}
                  data-native-key="lead-detail-56"
                  onClick={(event) => ui.activate("lead-detail-56", event)}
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
                    data-native-key="lead-detail-57"
                  >
                    <circle cx={"9"} cy={"7"} r={"4"} data-native-key="lead-detail-58"></circle>
                    <path
                      d={"M2 21v-2a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v2"}
                      data-native-key="lead-detail-59"
                    ></path>
                  </svg>
                  {ui.text("lead-detail-60", "People ")}
                  <span
                    className={ui.className("lead-detail-61", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="lead-detail-61"
                  >
                    {ui.text("lead-detail-62", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("lead-detail-63", "nav-item")}
                  href={"#leave-appeals"}
                  data-v4tab={"leave-appeals"}
                  title={"Opens web tab 18 · Leave appeals"}
                  data-native-key="lead-detail-63"
                  onClick={(event) => ui.activate("lead-detail-63", event)}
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
                    data-native-key="lead-detail-64"
                  >
                    <rect
                      x={"3"}
                      y={"5"}
                      width={"18"}
                      height={"16"}
                      rx={"2"}
                      data-native-key="lead-detail-65"
                    ></rect>
                    <path d={"M3 10h18M8 3v4M16 3v4M9 15l2 2 4-4"} data-native-key="lead-detail-66"></path>
                  </svg>
                  {ui.text("lead-detail-67", "Leave ")}
                  <span
                    className={ui.className("lead-detail-68", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="lead-detail-68"
                  >
                    {ui.text("lead-detail-69", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("lead-detail-70", "nav-item")}
                  href={"#field-activity"}
                  data-v4tab={"field-activity"}
                  title={"Opens tab 13 · Field Activity"}
                  data-native-key="lead-detail-70"
                  onClick={(event) => ui.activate("lead-detail-70", event)}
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
                    data-native-key="lead-detail-71"
                  >
                    <circle cx={"12"} cy={"10"} r={"3"} data-native-key="lead-detail-72"></circle>
                    <path
                      d={"M12 2a8 8 0 0 0-8 8c0 6 8 12 8 12s8-6 8-12a8 8 0 0 0-8-8z"}
                      data-native-key="lead-detail-73"
                    ></path>
                  </svg>
                  {ui.text("lead-detail-74", "Field Activity")}
                </a>
                <a
                  className={ui.className("lead-detail-75", "nav-item")}
                  href={"#announcements"}
                  data-v4tab={"announcements"}
                  title={"Opens web tab 19 · Announcements"}
                  data-native-key="lead-detail-75"
                  onClick={(event) => ui.activate("lead-detail-75", event)}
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
                    data-native-key="lead-detail-76"
                  >
                    <path
                      d={
                        "M3 11v2a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1zM15 8.5a5 5 0 0 1 0 7M18 6a8.5 8.5 0 0 1 0 12"
                      }
                      data-native-key="lead-detail-77"
                    ></path>
                  </svg>
                  {ui.text("lead-detail-78", "Announcements ")}
                  <span
                    className={ui.className("lead-detail-79", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="lead-detail-79"
                  >
                    {ui.text("lead-detail-80", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("lead-detail-81", "nav-item")}
                  href={"#reports"}
                  data-v4tab={"reports"}
                  title={"Opens web tab 10 · Reports & analytics"}
                  data-native-key="lead-detail-81"
                  onClick={(event) => ui.activate("lead-detail-81", event)}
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
                    data-native-key="lead-detail-82"
                  >
                    <path d={"M3 3v18h18"} data-native-key="lead-detail-83"></path>
                    <rect x={"7"} y={"13"} width={"3"} height={"5"} data-native-key="lead-detail-84"></rect>
                    <rect x={"12"} y={"9"} width={"3"} height={"9"} data-native-key="lead-detail-85"></rect>
                    <rect x={"17"} y={"6"} width={"3"} height={"12"} data-native-key="lead-detail-86"></rect>
                  </svg>
                  {ui.text("lead-detail-87", "Reports")}
                </a>
              </div>
              {ui.text("lead-detail-88", "\n    ")}
              <div className={ui.className("lead-detail-89", "nav-group")} data-native-key="lead-detail-89">
                <h6 data-native-key="lead-detail-90">{ui.text("lead-detail-91", "Admin")}</h6>
                <a
                  className={ui.className("lead-detail-92", "nav-item")}
                  href={"#priority"}
                  data-v4tab={"priority"}
                  title={"Opens web tab 9 · Priority parameters"}
                  data-native-key="lead-detail-92"
                  onClick={(event) => ui.activate("lead-detail-92", event)}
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
                    data-native-key="lead-detail-93"
                  >
                    <path
                      d={"M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"}
                      data-native-key="lead-detail-94"
                    ></path>
                  </svg>
                  {ui.text("lead-detail-95", "Priority parameters")}
                </a>
                <a
                  className={ui.className("lead-detail-96", "nav-item")}
                  href={"#masters"}
                  data-v4tab={"masters"}
                  title={"Opens web tab 11 · Masters"}
                  data-native-key="lead-detail-96"
                  onClick={(event) => ui.activate("lead-detail-96", event)}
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
                    data-native-key="lead-detail-97"
                  >
                    <ellipse cx={"12"} cy={"5"} rx={"8"} ry={"3"} data-native-key="lead-detail-98"></ellipse>
                    <path
                      d={"M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"}
                      data-native-key="lead-detail-99"
                    ></path>
                  </svg>
                  {ui.text("lead-detail-100", "Masters")}
                  <span
                    className={ui.className("lead-detail-101", "cnt v10cnt")}
                    title={"2 new items waiting for approval"}
                    data-native-key="lead-detail-101"
                  >
                    {ui.text("lead-detail-102", "2")}
                  </span>
                </a>
                <a
                  className={ui.className("lead-detail-103", "nav-item")}
                  href={"#reporting-timings"}
                  data-v4tab={"reporting-timings:roles"}
                  title={"Opens web tab 20 · Settings › Roles & permissions"}
                  data-native-key="lead-detail-103"
                  onClick={(event) => ui.activate("lead-detail-103", event)}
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
                    data-native-key="lead-detail-104"
                  >
                    <path
                      d={"M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"}
                      data-native-key="lead-detail-105"
                    ></path>
                    <path d={"M9 12l2 2 4-4"} data-native-key="lead-detail-106"></path>
                  </svg>
                  {ui.text("lead-detail-107", "Users & permissions")}
                </a>
                <a
                  className={ui.className("lead-detail-108", "nav-item")}
                  href={"#reporting-timings"}
                  data-v4tab={"reporting-timings:offices"}
                  title={"Opens web tab 20 · Settings › Offices"}
                  data-native-key="lead-detail-108"
                  onClick={(event) => ui.activate("lead-detail-108", event)}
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
                    data-native-key="lead-detail-109"
                  >
                    <path
                      d={"M4 21V5l8-3v19M12 8h8v13M2 21h20M8 9h.01M8 13h.01M8 17h.01M16 12h.01M16 16h.01"}
                      data-native-key="lead-detail-110"
                    ></path>
                  </svg>
                  {ui.text("lead-detail-111", "Offices")}
                </a>
                <a
                  className={ui.className("lead-detail-112", "nav-item")}
                  href={"#system-activity"}
                  data-v4tab={"system-activity"}
                  title={"Opens web tab 14 · System Activity"}
                  data-native-key="lead-detail-112"
                  onClick={(event) => ui.activate("lead-detail-112", event)}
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
                    data-native-key="lead-detail-113"
                  >
                    <path d={"M3 12h4l3-8 4 16 3-8h4"} data-native-key="lead-detail-114"></path>
                  </svg>
                  {ui.text("lead-detail-115", "System activity ")}
                  <span
                    className={ui.className("lead-detail-116", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="lead-detail-116"
                  >
                    {ui.text("lead-detail-117", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("lead-detail-118", "nav-item")}
                  href={"#reporting-timings"}
                  data-v4tab={"reporting-timings:timings"}
                  title={"Opens web tab 20 · Settings › Reporting timings"}
                  data-native-key="lead-detail-118"
                  onClick={(event) => ui.activate("lead-detail-118", event)}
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
                    data-native-key="lead-detail-119"
                  >
                    <circle cx={"12"} cy={"13"} r={"8"} data-native-key="lead-detail-120"></circle>
                    <path d={"M12 9v4l2 2M10 2h4"} data-native-key="lead-detail-121"></path>
                  </svg>
                  {ui.text("lead-detail-122", "Reporting timings ")}
                  <span
                    className={ui.className("lead-detail-123", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="lead-detail-123"
                  >
                    {ui.text("lead-detail-124", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("lead-detail-125", "nav-item")}
                  href={"#reporting-timings"}
                  data-v4tab={"reporting-timings:general"}
                  title={"Opens web tab 20 · Settings › General"}
                  data-native-key="lead-detail-125"
                  onClick={(event) => ui.activate("lead-detail-125", event)}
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
                    data-native-key="lead-detail-126"
                  >
                    <circle cx={"12"} cy={"12"} r={"3"} data-native-key="lead-detail-127"></circle>
                    <path
                      d={
                        "M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1 7 17M17 7l2.1-2.1"
                      }
                      data-native-key="lead-detail-128"
                    ></path>
                  </svg>
                  {ui.text("lead-detail-129", "Settings")}
                </a>
                <a
                  className={ui.className("lead-detail-130", "nav-item")}
                  href={"#task-filters"}
                  data-v4tab={"task-filters:trash"}
                  title={"Opens web tab 15 · Admin › Trash"}
                  data-native-key="lead-detail-130"
                  onClick={(event) => ui.activate("lead-detail-130", event)}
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
                    data-native-key="lead-detail-131"
                  >
                    <path
                      d={"M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14M10 11v6M14 11v6"}
                      data-native-key="lead-detail-132"
                    ></path>
                  </svg>
                  {ui.text("lead-detail-133", "Trash ")}
                  <span
                    className={ui.className("lead-detail-134", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="lead-detail-134"
                  >
                    {ui.text("lead-detail-135", "new")}
                  </span>
                </a>
              </div>
              {ui.text("lead-detail-136", "\n  ")}
            </nav>
            {ui.text("lead-detail-137", "\n  ")}
            <div
              className={ui.className("lead-detail-138", "side-foot v5me")}
              role={"button"}
              tabIndex={"0"}
              aria-haspopup={"menu"}
              title={"Account · profile, help, sign out"}
              data-native-key="lead-detail-138"
              onClick={(event) => ui.account(event)}
            >
              <div className={ui.className("lead-detail-139", "avatar")} data-native-key="lead-detail-139">
                {ui.identity("initials")}
              </div>
              <div data-native-key="lead-detail-141">
                <div className={ui.className("lead-detail-142", "ws-name")} data-native-key="lead-detail-142">
                  {ui.identity("name")}
                </div>
                <div className={ui.className("lead-detail-144", "ws-meta")} data-native-key="lead-detail-144">
                  {ui.identity("meta")}
                </div>
              </div>
            </div>
            {ui.text("lead-detail-146", "\n")}
          </aside>
          <div className={ui.className("lead-detail-147", "app-main")} data-native-key="lead-detail-147">
            <div className={ui.className("lead-detail-148", "topbar")} data-native-key="lead-detail-148">
              <div data-native-key="lead-detail-149">
                <div className={ui.className("lead-detail-150", "crumb")} data-native-key="lead-detail-150">
                  <a
                    href={"#today"}
                    className={ui.className("lead-detail-151", "v7cl")}
                    data-native-key="lead-detail-151"
                    onClick={(event) => ui.activate("lead-detail-151", event)}
                  >
                    {ui.text("lead-detail-152", "Workspace")}
                  </a>
                  {ui.text("lead-detail-153", " ")}
                  <i className={ui.className("lead-detail-154", "v7cs")} data-native-key="lead-detail-154">
                    {ui.text("lead-detail-155", "›")}
                  </i>
                  {ui.text("lead-detail-156", " ")}
                  <a
                    href={"#leads"}
                    className={ui.className("lead-detail-157", "v7cl")}
                    data-native-key="lead-detail-157"
                    onClick={(event) => ui.activate("lead-detail-157", event)}
                  >
                    {ui.text("lead-detail-158", "Leads")}
                  </a>
                  {ui.text("lead-detail-159", " ")}
                  <i className={ui.className("lead-detail-160", "v7cs")} data-native-key="lead-detail-160">
                    {ui.text("lead-detail-161", "›")}
                  </i>
                  {ui.text("lead-detail-162", " ")}
                  <b data-native-key="lead-detail-163">{ui.text("lead-detail-164", "L-0421")}</b>
                </div>
                <h1 data-native-key="lead-detail-165">
                  {ui.heading("lead-detail-166", "SLMI Infra Projects Pvt Ltd")}
                </h1>
              </div>
              <span className={ui.className("lead-detail-167", "v6stgw")} data-native-key="lead-detail-167">
                <span
                  className={ui.className("lead-detail-168", "pill stage v6stg v4menu-b")}
                  style={{ marginLeft: "12px" }}
                  role={"button"}
                  tabIndex={"0"}
                  aria-haspopup={"menu"}
                  title={"Change the stage — the follow-up date and task follow"}
                  data-native-key="lead-detail-168"
                  onClick={(event) => ui.activate("lead-detail-168", event)}
                >
                  {ui.text("lead-detail-169", "Proposal Sent ▾")}
                </span>
              </span>
              <span className={ui.className("lead-detail-170", "pill hot")} data-native-key="lead-detail-170">
                {ui.text("lead-detail-171", "High · 85")}
              </span>
              <span
                className={ui.className("lead-detail-172", "pill v7ci")}
                role={"button"}
                tabIndex={"0"}
                title={"Site check-ins on this lead — open the visits"}
                data-native-key="lead-detail-172"
                onClick={(event) => ui.activate("lead-detail-172", event)}
              >
                {ui.text("lead-detail-173", "📍 0 check-ins")}
              </span>
              <div
                className={ui.className("lead-detail-174", "cmdk")}
                role={"button"}
                tabIndex={"0"}
                title={"Search · ⌘K"}
                data-native-key="lead-detail-174"
                onClick={(event) => ui.activate("lead-detail-174", event)}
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
                  data-native-key="lead-detail-175"
                >
                  <circle cx={"11"} cy={"11"} r={"7"} data-native-key="lead-detail-176"></circle>
                  <path d={"M20 20l-3.5-3.5"} data-native-key="lead-detail-177"></path>
                </svg>
                {ui.text("lead-detail-178", " Search leads, tasks, vendors… ")}
                <kbd data-native-key="lead-detail-179">{ui.text("lead-detail-180", "⌘K")}</kbd>
              </div>
            </div>
            {ui.text("lead-detail-181", "\n")}
            <div className={ui.className("lead-detail-182", "content")} data-native-key="lead-detail-182">
              {ui.text("lead-detail-183", "\n  ")}
              <div className={ui.className("lead-detail-184", "stepper")} data-native-key="lead-detail-184">
                <div
                  className={ui.className("lead-detail-185", "step done")}
                  title={"Move the lead to New"}
                  data-native-key="lead-detail-185"
                >
                  {ui.text("lead-detail-186", "New")}
                  <span className={ui.className("lead-detail-187", "d")} data-native-key="lead-detail-187">
                    {ui.text("lead-detail-188", "✓")}
                  </span>
                </div>
                <div
                  className={ui.className("lead-detail-189", "step done")}
                  title={"Move the lead to Contacted"}
                  data-native-key="lead-detail-189"
                >
                  {ui.text("lead-detail-190", "Contacted")}
                  <span className={ui.className("lead-detail-191", "d")} data-native-key="lead-detail-191">
                    {ui.text("lead-detail-192", "✓")}
                  </span>
                </div>
                <div
                  className={ui.className("lead-detail-193", "step done")}
                  title={"Move the lead to Qualified"}
                  data-native-key="lead-detail-193"
                >
                  {ui.text("lead-detail-194", "Qualified")}
                  <span className={ui.className("lead-detail-195", "d")} data-native-key="lead-detail-195">
                    {ui.text("lead-detail-196", "✓")}
                  </span>
                </div>
                <div
                  className={ui.className("lead-detail-197", "step done")}
                  title={"Move the lead to Site Survey"}
                  data-native-key="lead-detail-197"
                >
                  {ui.text("lead-detail-198", "Site Survey")}
                  <span className={ui.className("lead-detail-199", "d")} data-native-key="lead-detail-199">
                    {ui.text("lead-detail-200", "✓")}
                  </span>
                </div>
                <div
                  className={ui.className("lead-detail-201", "step cur")}
                  title={"Move the lead to Proposal Sent"}
                  data-native-key="lead-detail-201"
                >
                  {ui.text("lead-detail-202", "Proposal Sent")}
                  <span className={ui.className("lead-detail-203", "d")} data-native-key="lead-detail-203">
                    {ui.text("lead-detail-204", "now")}
                  </span>
                </div>
                <div
                  className={ui.className("lead-detail-205", "step ")}
                  title={"Move the lead to Negotiation"}
                  data-native-key="lead-detail-205"
                >
                  {ui.text("lead-detail-206", "Negotiation")}
                  <span className={ui.className("lead-detail-207", "d")} data-native-key="lead-detail-207">
                    {ui.text("lead-detail-208", "—")}
                  </span>
                </div>
                <div
                  className={ui.className("lead-detail-209", "step ")}
                  title={"Move the lead to Won"}
                  data-native-key="lead-detail-209"
                >
                  {ui.text("lead-detail-210", "Won")}
                  <span className={ui.className("lead-detail-211", "d")} data-native-key="lead-detail-211">
                    {ui.text("lead-detail-212", "—")}
                  </span>
                </div>
              </div>
              {ui.text("lead-detail-213", "\n  ")}
              <div className={ui.className("lead-detail-214", "quick")} data-native-key="lead-detail-214">
                {ui.text("lead-detail-215", "\n    ")}
                <a
                  className={ui.className("lead-detail-216", "btn")}
                  href={"tel:+919000020421"}
                  title={"Call Venu Komuravelli · +91 90000 20421"}
                  data-native-key="lead-detail-216"
                  onClick={(event) => ui.activate("lead-detail-216", event)}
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
                    data-native-key="lead-detail-217"
                  >
                    <path
                      d={
                        "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.6a2 2 0 0 1-.5 2.1L8 9.7a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.8.3 1.7.5 2.6.7a2 2 0 0 1 1.7 2z"
                      }
                      data-native-key="lead-detail-218"
                    ></path>
                  </svg>
                  {ui.text("lead-detail-219", " Call")}
                </a>
                <a
                  className={ui.className("lead-detail-220", "btn")}
                  href={
                    "https://wa.me/919000020421?text=Hello%20Venu%2C%20this%20is%20Sneha%20Verma%20from%20Clear%20Energy%20about%20the%20LPG%20conversion%20for%20SLMI%20Infra%20Projects%20Pvt%20Ltd."
                  }
                  style={{ color: "#1E8E3E" }}
                  title={"WhatsApp +91 90000 20421"}
                  target={"_blank"}
                  rel={"noopener"}
                  data-native-key="lead-detail-220"
                  onClick={(event) => ui.activate("lead-detail-220", event)}
                >
                  <svg
                    width={"13"}
                    height={"13"}
                    viewBox={"0 0 24 24"}
                    fill={"currentColor"}
                    data-native-key="lead-detail-221"
                  >
                    <path
                      d={
                        "M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1l-.9 1.1c-.2.2-.3.2-.6.1-1.6-.8-2.9-2-3.9-3.7-.1-.3 0-.4.1-.6l.6-.8c.1-.2.1-.4 0-.6l-.9-2.1c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.1 1.1-1.1 2.7s1.2 3.2 1.3 3.4c.2.2 2.3 3.6 5.7 5 .8.3 1.4.5 1.9.7.8.2 1.5.2 2.1.1.6-.1 1.8-.8 2.1-1.5.3-.7.3-1.3.2-1.5-.1-.1-.3-.2-.7-.3zM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z"
                      }
                      data-native-key="lead-detail-222"
                    ></path>
                  </svg>
                  {ui.text("lead-detail-223", " WhatsApp")}
                </a>
                <a
                  className={ui.className("lead-detail-224", "btn")}
                  href={
                    "mailto:?subject=SLMI%20Infra%20Projects%20Pvt%20Ltd%20%C2%B7%20LPG%20conversion%20%E2%80%94%20Clear%20Energy&body=Dear%20Venu%2C%0A%0A"
                  }
                  title={"Email Venu Komuravelli (no address on file yet — add it on the lead)"}
                  data-native-key="lead-detail-224"
                  onClick={(event) => ui.activate("lead-detail-224", event)}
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
                    data-native-key="lead-detail-225"
                  >
                    <rect
                      x={"3"}
                      y={"5"}
                      width={"18"}
                      height={"14"}
                      rx={"2"}
                      data-native-key="lead-detail-226"
                    ></rect>
                    <path d={"M3 7l9 6 9-6"} data-native-key="lead-detail-227"></path>
                  </svg>
                  {ui.text("lead-detail-228", " Email")}
                </a>
                <span className={ui.className("lead-detail-229", "mk")} data-native-key="lead-detail-229">
                  {ui.text("lead-detail-230", "2")}
                </span>
                {ui.text("lead-detail-231", "\n    ")}
                <button
                  className={ui.className("lead-detail-232", "btn")}
                  type={"button"}
                  data-native-key="lead-detail-232"
                  onClick={(event) => ui.activate("lead-detail-232", event)}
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
                    data-native-key="lead-detail-233"
                  >
                    <rect
                      x={"3"}
                      y={"3"}
                      width={"18"}
                      height={"18"}
                      rx={"2"}
                      data-native-key="lead-detail-234"
                    ></rect>
                    <path d={"M9 11l2 2 4-4"} data-native-key="lead-detail-235"></path>
                  </svg>
                  {ui.text("lead-detail-236", " Create task")}
                </button>
                <button
                  className={ui.className("lead-detail-237", "btn pb-gen")}
                  type={"button"}
                  data-native-key="lead-detail-237"
                  onClick={(event) => ui.activate("lead-detail-237", event)}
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
                    data-native-key="lead-detail-238"
                  >
                    <path d={"M6 2h8l6 6v14H6z"} data-native-key="lead-detail-239"></path>
                    <path d={"M14 2v6h6M9 13h6M9 17h6"} data-native-key="lead-detail-240"></path>
                  </svg>
                  {ui.text("lead-detail-241", " Generate proposal")}
                </button>
                <span className={ui.className("lead-detail-242", "mk")} data-native-key="lead-detail-242">
                  {ui.text("lead-detail-243", "3")}
                </span>
                {ui.text("lead-detail-244", "\n    ")}
                <button
                  className={ui.className("lead-detail-245", "btn")}
                  id={"qVisit"}
                  style={{ borderColor: "var(--primary)", color: "var(--primary)", fontWeight: "700" }}
                  type={"button"}
                  data-native-key="lead-detail-245"
                  onClick={(event) => ui.activate("lead-detail-245", event)}
                >
                  {ui.text("lead-detail-246", "📍 Check in")}
                </button>
                <span className={ui.className("lead-detail-247", "mk")} data-native-key="lead-detail-247">
                  {ui.text("lead-detail-248", "7")}
                </span>
                {ui.text("lead-detail-249", "\n    ")}
                <button
                  className={ui.className("lead-detail-250", "btn")}
                  type={"button"}
                  data-native-key="lead-detail-250"
                  onClick={(event) => ui.activate("lead-detail-250", event)}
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
                    data-native-key="lead-detail-251"
                  >
                    <path d={"M12 3v12M6 11l6 6 6-6M4 21h16"} data-native-key="lead-detail-252"></path>
                  </svg>
                  {ui.text("lead-detail-253", " Download estimate")}
                </button>
                {ui.text("lead-detail-254", "\n    ")}
                <span style={{ flex: "1" }} data-native-key="lead-detail-255"></span>
                <button
                  className={ui.className("lead-detail-256", "btn")}
                  type={"button"}
                  data-native-key="lead-detail-256"
                  onClick={(event) => ui.activate("lead-detail-256", event)}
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
                    data-native-key="lead-detail-257"
                  >
                    <path d={"M4 20h4l10-10-4-4L4 16z"} data-native-key="lead-detail-258"></path>
                  </svg>
                  {ui.text("lead-detail-259", " Edit")}
                </button>
                <button
                  className={ui.className("lead-detail-260", "btn danger")}
                  type={"button"}
                  data-native-key="lead-detail-260"
                  onClick={(event) => ui.activate("lead-detail-260", event)}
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
                    data-native-key="lead-detail-261"
                  >
                    <path d={"M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14"} data-native-key="lead-detail-262"></path>
                  </svg>
                  {ui.text("lead-detail-263", " Trash")}
                </button>
                {ui.text("lead-detail-264", "\n  ")}
              </div>
              {ui.text("lead-detail-265", "\n  ")}
              <div
                className={ui.className("lead-detail-266", "detail-layout")}
                data-native-key="lead-detail-266"
              >
                {ui.text("lead-detail-267", "\n    ")}
                <div className={ui.className("lead-detail-268", "stack")} data-native-key="lead-detail-268">
                  {ui.text("lead-detail-269", "\n      ")}
                  <div
                    className={ui.className("lead-detail-270", "est")}
                    style={{ gridTemplateColumns: "repeat(4,1fr)" }}
                    data-native-key="lead-detail-270"
                  >
                    <div
                      className={ui.className("lead-detail-271", "tile pos")}
                      data-native-key="lead-detail-271"
                    >
                      <div className={ui.className("lead-detail-272", "v")} data-native-key="lead-detail-272">
                        {ui.text("lead-detail-273", "₹3,22,290")}
                      </div>
                      <div className={ui.className("lead-detail-274", "l")} data-native-key="lead-detail-274">
                        {ui.text("lead-detail-275", "saving / month")}
                      </div>
                    </div>
                    <div
                      className={ui.className("lead-detail-276", "tile pos")}
                      data-native-key="lead-detail-276"
                    >
                      <div className={ui.className("lead-detail-277", "v")} data-native-key="lead-detail-277">
                        {ui.text("lead-detail-278", "₹38.67 L")}
                      </div>
                      <div className={ui.className("lead-detail-279", "l")} data-native-key="lead-detail-279">
                        {ui.text("lead-detail-280", "saving / year")}
                      </div>
                    </div>
                    <div
                      className={ui.className("lead-detail-281", "tile")}
                      data-native-key="lead-detail-281"
                    >
                      <div className={ui.className("lead-detail-282", "v")} data-native-key="lead-detail-282">
                        {ui.text("lead-detail-283", "75,000 kg")}
                      </div>
                      <div className={ui.className("lead-detail-284", "l")} data-native-key="lead-detail-284">
                        {ui.text("lead-detail-285", "LPG / month")}
                      </div>
                    </div>
                    <div
                      className={ui.className("lead-detail-286", "tile")}
                      data-native-key="lead-detail-286"
                    >
                      <div className={ui.className("lead-detail-287", "v")} data-native-key="lead-detail-287">
                        {ui.text("lead-detail-288", "2,134 t")}
                      </div>
                      <div className={ui.className("lead-detail-289", "l")} data-native-key="lead-detail-289">
                        {ui.text("lead-detail-290", "CO₂ avoided / yr")}
                      </div>
                    </div>
                  </div>
                  {ui.text("lead-detail-291", "\n      ")}
                  <div className={ui.className("lead-detail-292", "grid2")} data-native-key="lead-detail-292">
                    {ui.text("lead-detail-293", "\n        ")}
                    <div
                      className={ui.className("lead-detail-294", "card v11box")}
                      data-native-key="lead-detail-294"
                    >
                      <h3
                        className={ui.className("lead-detail-295", "v11h")}
                        aria-expanded={"true"}
                        tabIndex={"0"}
                        data-native-key="lead-detail-295"
                        onClick={(event) => ui.fold("lead-detail-295", event)}
                      >
                        {ui.text("lead-detail-296", "Contact")}
                        <button
                          type={"button"}
                          className={ui.className("lead-detail-297", "v11chev")}
                          aria-label={"Fold or open this box"}
                          tabIndex={"-1"}
                          data-native-key="lead-detail-297"
                          onClick={(event) => ui.activate("lead-detail-297", event)}
                        ></button>
                      </h3>
                      <dl
                        className={ui.className("lead-detail-298", "kv")}
                        style={{ marginTop: "0" }}
                        data-native-key="lead-detail-298"
                      >
                        <dt data-native-key="lead-detail-299">{ui.text("lead-detail-300", "Person")}</dt>
                        <dd data-native-key="lead-detail-301">
                          <b data-native-key="lead-detail-302">
                            {ui.text("lead-detail-303", "Venu Komuravelli")}
                          </b>
                          {ui.text("lead-detail-304", " · Project Coordinator")}
                        </dd>
                        <dt data-native-key="lead-detail-305">{ui.text("lead-detail-306", "Mobile")}</dt>
                        <dd
                          className={ui.className("lead-detail-307", "mono")}
                          data-native-key="lead-detail-307"
                        >
                          {ui.text("lead-detail-308", "+91 90000 20421 ")}
                          <a
                            className={ui.className("lead-detail-309", "ico")}
                            href={"tel:+919000020421"}
                            title={"Call +91 90000 20421"}
                            data-native-key="lead-detail-309"
                            onClick={(event) => ui.activate("lead-detail-309", event)}
                          >
                            <svg
                              width={"13"}
                              height={"13"}
                              viewBox={"0 0 24 24"}
                              fill={"none"}
                              stroke={"currentColor"}
                              strokeWidth={"1.8"}
                              strokeLinecap={"round"}
                              strokeLinejoin={"round"}
                              data-native-key="lead-detail-310"
                            >
                              <path
                                d={
                                  "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"
                                }
                                data-native-key="lead-detail-311"
                              ></path>
                            </svg>
                          </a>
                          <a
                            className={ui.className("lead-detail-312", "ico wa")}
                            href={"https://wa.me/919000020421"}
                            title={"WhatsApp +91 90000 20421"}
                            target={"_blank"}
                            rel={"noopener"}
                            data-native-key="lead-detail-312"
                            onClick={(event) => ui.activate("lead-detail-312", event)}
                          >
                            <svg
                              width={"13"}
                              height={"13"}
                              viewBox={"0 0 24 24"}
                              fill={"none"}
                              stroke={"currentColor"}
                              strokeWidth={"1.8"}
                              strokeLinecap={"round"}
                              strokeLinejoin={"round"}
                              data-native-key="lead-detail-313"
                            >
                              <path
                                d={"M21 11.5a8.4 8.4 0 0 1-12.6 7.3L3 21l2.2-5.4A8.4 8.4 0 1 1 21 11.5z"}
                                data-native-key="lead-detail-314"
                              ></path>
                            </svg>
                          </a>
                        </dd>
                        <dt data-native-key="lead-detail-315">{ui.text("lead-detail-316", "Email")}</dt>
                        <dd
                          className={ui.className("lead-detail-317", "muted")}
                          data-native-key="lead-detail-317"
                        >
                          {ui.text("lead-detail-318", "— add")}
                        </dd>
                        <dt data-native-key="lead-detail-319">{ui.text("lead-detail-320", "Office")}</dt>
                        <dd data-native-key="lead-detail-321">
                          {ui.text("lead-detail-322", "Nalgonda, Telangana")}
                        </dd>
                        <dt data-native-key="lead-detail-323">{ui.text("lead-detail-324", "GSTIN")}</dt>
                        <dd
                          className={ui.className("lead-detail-325", "muted")}
                          data-native-key="lead-detail-325"
                        >
                          {ui.text("lead-detail-326", "— add")}
                        </dd>
                        <dt data-native-key="lead-detail-327">{ui.text("lead-detail-328", "Owner")}</dt>
                        <dd data-native-key="lead-detail-329">{ui.text("lead-detail-330", "Sneha Verma")}</dd>
                        <dt data-native-key="lead-detail-331">{ui.text("lead-detail-332", "Lead source")}</dt>
                        <dd className={ui.className("lead-detail-333", "")} data-native-key="lead-detail-333">
                          {ui.text("lead-detail-334", "Tender / award list")}
                        </dd>
                      </dl>
                    </div>
                    {ui.text("lead-detail-335", "\n        ")}
                    <div
                      className={ui.className("lead-detail-336", "card v11box")}
                      data-native-key="lead-detail-336"
                    >
                      <h3
                        className={ui.className("lead-detail-337", "v11h")}
                        aria-expanded={"true"}
                        tabIndex={"0"}
                        data-native-key="lead-detail-337"
                        onClick={(event) => ui.fold("lead-detail-337", event)}
                      >
                        {ui.text("lead-detail-338", "Plant & fuel")}
                        <button
                          type={"button"}
                          className={ui.className("lead-detail-339", "v11chev")}
                          aria-label={"Fold or open this box"}
                          tabIndex={"-1"}
                          data-native-key="lead-detail-339"
                          onClick={(event) => ui.activate("lead-detail-339", event)}
                        ></button>
                      </h3>
                      <dl
                        className={ui.className("lead-detail-340", "kv")}
                        style={{ marginTop: "0" }}
                        data-native-key="lead-detail-340"
                      >
                        <dt data-native-key="lead-detail-341">{ui.text("lead-detail-342", "Equipment")}</dt>
                        <dd data-native-key="lead-detail-343">
                          {ui.text("lead-detail-344", "Dryer drum burner · 160 TPH batch mix")}
                        </dd>
                        <dt data-native-key="lead-detail-345">{ui.text("lead-detail-346", "Location")}</dt>
                        <dd data-native-key="lead-detail-347">
                          {ui.text("lead-detail-348", "Nalgonda, Telangana")}
                        </dd>
                        <dt data-native-key="lead-detail-349">{ui.text("lead-detail-350", "Plant type")}</dt>
                        <dd data-native-key="lead-detail-351">
                          {ui.text("lead-detail-352", "Asphalt / hot mix plants")}
                        </dd>
                        <dt data-native-key="lead-detail-353">{ui.text("lead-detail-354", "Fuel")}</dt>
                        <dd data-native-key="lead-detail-355">
                          {ui.text("lead-detail-356", "Tyre pyrolysis oil (sold as LDO)")}
                        </dd>
                        <dt data-native-key="lead-detail-357">{ui.text("lead-detail-358", "Consumption")}</dt>
                        <dd data-native-key="lead-detail-359">
                          {ui.text("lead-detail-360", "1,50,000 L/month · 625 L/hr")}
                        </dd>
                        <dt data-native-key="lead-detail-361">{ui.text("lead-detail-362", "Operating")}</dt>
                        <dd data-native-key="lead-detail-363">{ui.text("lead-detail-364", "8 hrs/day")}</dd>
                        <dt data-native-key="lead-detail-365">{ui.text("lead-detail-366", "LPG")}</dt>
                        <dd data-native-key="lead-detail-367">
                          {ui.text("lead-detail-368", "75,000 kg/month · 313 kg/hr")}
                        </dd>
                        <dt data-native-key="lead-detail-369">{ui.text("lead-detail-370", "Saving")}</dt>
                        <dd data-native-key="lead-detail-371">
                          {ui.text("lead-detail-372", "₹1,343/hr · 3.4%")}
                        </dd>
                      </dl>
                    </div>
                    {ui.text("lead-detail-373", "\n      ")}
                  </div>
                  {ui.text("lead-detail-374", "\n      ")}
                  <div
                    className={ui.className("lead-detail-375", "card v11box")}
                    id={"visitCard"}
                    data-native-key="lead-detail-375"
                  >
                    <h3
                      className={ui.className("lead-detail-376", "v11h")}
                      aria-expanded={"true"}
                      tabIndex={"0"}
                      data-native-key="lead-detail-376"
                      onClick={(event) => ui.fold("lead-detail-376", event)}
                    >
                      {ui.text("lead-detail-377", "Site visit — check-in / check-out ")}
                      <small data-native-key="lead-detail-378">
                        {ui.text("lead-detail-379", "Google Maps location · Nalgonda")}
                      </small>
                      <span
                        className={ui.className("lead-detail-380", "mk")}
                        data-native-key="lead-detail-380"
                      >
                        {ui.text("lead-detail-381", "7")}
                      </span>
                      <span
                        className={ui.className("lead-detail-382", "v7vc")}
                        data-native-key="lead-detail-382"
                      >
                        {ui.text("lead-detail-383", "0 check-ins on this lead")}
                      </span>
                      <button
                        type={"button"}
                        className={ui.className("lead-detail-384", "v11chev")}
                        aria-label={"Fold or open this box"}
                        tabIndex={"-1"}
                        data-native-key="lead-detail-384"
                        onClick={(event) => ui.activate("lead-detail-384", event)}
                      ></button>
                    </h3>
                    {ui.text("lead-detail-385", "\n  ")}
                    <div
                      className={ui.className("lead-detail-386", "vm-rules")}
                      data-native-key="lead-detail-386"
                    >
                      <div data-native-key="lead-detail-387">
                        <span
                          className={ui.className("lead-detail-388", "n")}
                          data-native-key="lead-detail-388"
                        >
                          {ui.text("lead-detail-389", "1")}
                        </span>
                        <div data-native-key="lead-detail-390">
                          <b data-native-key="lead-detail-391">
                            {ui.text("lead-detail-392", "Check in — at the site.")}
                          </b>
                          {ui.text(
                            "lead-detail-393",
                            " The engineer must be inside the 200 m site radius (or give a reason).",
                          )}
                        </div>
                      </div>
                      <div data-native-key="lead-detail-394">
                        <span
                          className={ui.className("lead-detail-395", "n")}
                          data-native-key="lead-detail-395"
                        >
                          {ui.text("lead-detail-396", "2")}
                        </span>
                        <div data-native-key="lead-detail-397">
                          <b data-native-key="lead-detail-398">
                            {ui.text("lead-detail-399", "Check out — from anywhere.")}
                          </b>
                          {ui.text(
                            "lead-detail-400",
                            " At the site, on the road or at the next customer — no radius, no reason. The place is saved with the visit.",
                          )}
                        </div>
                      </div>
                    </div>
                    {ui.text("lead-detail-401", "\n  ")}
                    <div
                      className={ui.className("lead-detail-402", "vm-grid")}
                      data-native-key="lead-detail-402"
                    >
                      {ui.text("lead-detail-403", "\n    ")}
                      <div data-native-key="lead-detail-404">
                        <div
                          className={ui.className("lead-detail-405", "vm-map")}
                          data-native-key="lead-detail-405"
                        >
                          <svg
                            id={"vmMap"}
                            viewBox={"0 0 420 230"}
                            width={"100%"}
                            style={{ display: "block", borderRadius: "10px", background: "#EAF1E4" }}
                            data-native-key="lead-detail-406"
                          >
                            {ui.text("lead-detail-407", "\n  ")}
                            <rect
                              width={"420"}
                              height={"230"}
                              fill={"#EDF2E6"}
                              data-native-key="lead-detail-408"
                            ></rect>
                            {ui.text("lead-detail-409", "\n  ")}
                            <path
                              d={"M0 150 C90 130 150 170 230 120 S360 70 420 90"}
                              stroke={"#fff"}
                              strokeWidth={"14"}
                              fill={"none"}
                              data-native-key="lead-detail-410"
                            ></path>
                            <path
                              d={"M0 150 C90 130 150 170 230 120 S360 70 420 90"}
                              stroke={"#F4D58A"}
                              strokeWidth={"9"}
                              fill={"none"}
                              data-native-key="lead-detail-411"
                            ></path>
                            {ui.text("lead-detail-412", "\n  ")}
                            <path
                              d={"M60 0 L110 230"}
                              stroke={"#fff"}
                              strokeWidth={"8"}
                              data-native-key="lead-detail-413"
                            ></path>
                            <path
                              d={"M290 0 L250 230"}
                              stroke={"#fff"}
                              strokeWidth={"8"}
                              data-native-key="lead-detail-414"
                            ></path>
                            <path
                              d={"M0 40 L420 60"}
                              stroke={"#fff"}
                              strokeWidth={"6"}
                              data-native-key="lead-detail-415"
                            ></path>
                            <path
                              d={"M0 205 L420 190"}
                              stroke={"#fff"}
                              strokeWidth={"6"}
                              data-native-key="lead-detail-416"
                            ></path>
                            {ui.text("lead-detail-417", "\n  ")}
                            <rect
                              x={"140"}
                              y={"20"}
                              width={"70"}
                              height={"40"}
                              rx={"6"}
                              fill={"#D5E3C6"}
                              data-native-key="lead-detail-418"
                            ></rect>
                            <rect
                              x={"320"}
                              y={"150"}
                              width={"70"}
                              height={"50"}
                              rx={"6"}
                              fill={"#D5E3C6"}
                              data-native-key="lead-detail-419"
                            ></rect>
                            <rect
                              x={"20"}
                              y={"170"}
                              width={"60"}
                              height={"40"}
                              rx={"6"}
                              fill={"#DCE8CF"}
                              data-native-key="lead-detail-420"
                            ></rect>
                            {ui.text("lead-detail-421", "\n  ")}
                            <text
                              x={"300"}
                              y={"82"}
                              fontSize={"9"}
                              fill={"#7a7a6e"}
                              fontFamily={"Inter,sans-serif"}
                              transform={"rotate(-8 300 82)"}
                              data-native-key="lead-detail-422"
                            >
                              {ui.text("lead-detail-423", "NH-565 · Nalgonda bypass")}
                            </text>
                            {ui.text("lead-detail-424", "\n  ")}
                            <circle
                              id={"vmFence"}
                              cx={"205"}
                              cy={"118"}
                              r={"34"}
                              fill={"rgba(27,94,63,.12)"}
                              stroke={"#1B5E3F"}
                              strokeWidth={"1.5"}
                              strokeDasharray={"5 4"}
                              data-native-key="lead-detail-425"
                            ></circle>
                            {ui.text("lead-detail-426", "\n  ")}
                            <g
                              id={"vmSite"}
                              transform={"translate(205 118)"}
                              data-native-key="lead-detail-427"
                            >
                              <path
                                d={"M0 0 C-10 -14 -10 -26 0 -26 C10 -26 10 -14 0 0Z"}
                                transform={"translate(0 6)"}
                                fill={"#C8183A"}
                                data-native-key="lead-detail-428"
                              ></path>
                              <circle
                                cx={"0"}
                                cy={"-14"}
                                r={"4"}
                                fill={"#fff"}
                                data-native-key="lead-detail-429"
                              ></circle>
                            </g>
                            {ui.text("lead-detail-430", "\n  ")}
                            <line
                              id={"vmLine"}
                              x1={"205"}
                              y1={"118"}
                              x2={"205"}
                              y2={"118"}
                              stroke={"#B3261E"}
                              strokeWidth={"1.5"}
                              strokeDasharray={"4 3"}
                              opacity={"0"}
                              data-native-key="lead-detail-431"
                            ></line>
                            {ui.text("lead-detail-432", "\n  ")}
                            <g id={"vmMe"} style={{ opacity: "0" }} data-native-key="lead-detail-433">
                              <circle
                                id={"vmAcc"}
                                r={"16"}
                                fill={"rgba(47,93,138,.18)"}
                                data-native-key="lead-detail-434"
                              ></circle>
                              <circle
                                r={"6"}
                                fill={"#2F5D8A"}
                                stroke={"#fff"}
                                strokeWidth={"2"}
                                data-native-key="lead-detail-435"
                              ></circle>
                            </g>
                            {ui.text("lead-detail-436", "\n")}
                          </svg>
                          <span
                            className={ui.className("lead-detail-437", "vm-badge")}
                            data-native-key="lead-detail-437"
                          >
                            {ui.text("lead-detail-438", "Google Maps")}
                          </span>
                          <span
                            className={ui.className("lead-detail-439", "vm-leg")}
                            data-native-key="lead-detail-439"
                          >
                            <i style={{ background: "#C8183A" }} data-native-key="lead-detail-440"></i>
                            {ui.text("lead-detail-441", "Lead site pin ")}
                            <i style={{ background: "#2F5D8A" }} data-native-key="lead-detail-442"></i>
                            {ui.text("lead-detail-443", "You ")}
                            <i
                              className={ui.className("lead-detail-444", "ring")}
                              data-native-key="lead-detail-444"
                            ></i>
                            {ui.text("lead-detail-445", "Check-in radius 200 m")}
                          </span>
                        </div>
                        {ui.text("lead-detail-446", "\n      ")}
                        <div
                          className={ui.className("lead-detail-447", "vm-meta")}
                          data-native-key="lead-detail-447"
                        >
                          <span data-native-key="lead-detail-448">
                            {ui.text("lead-detail-449", "Site pin ")}
                            <b
                              className={ui.className("lead-detail-450", "mono")}
                              data-native-key="lead-detail-450"
                            >
                              {ui.text("lead-detail-451", "17.0575, 79.2684")}
                            </b>
                          </span>
                          <a
                            href={"https://www.google.com/maps?q=17.0575,79.2684"}
                            target={"_blank"}
                            rel={"noopener"}
                            data-native-key="lead-detail-452"
                            onClick={(event) => ui.activate("lead-detail-452", event)}
                          >
                            {ui.text("lead-detail-453", "Open in Google Maps ↗")}
                          </a>
                        </div>
                      </div>
                      {ui.text("lead-detail-454", "\n    ")}
                      <div
                        className={ui.className("lead-detail-455", "vm-side")}
                        data-native-key="lead-detail-455"
                      >
                        {ui.text("lead-detail-456", "\n      ")}
                        <div
                          className={ui.className("lead-detail-457", "vm-demo")}
                          data-native-key="lead-detail-457"
                        >
                          <label data-native-key="lead-detail-458">
                            {ui.text("lead-detail-459", "Mockup only — simulate the phone's location")}
                          </label>
                          <select
                            className={ui.className("lead-detail-460", "select")}
                            id={"vmMode"}
                            data-native-key="lead-detail-460"
                            value={ui.value("lead-detail-460", "at")}
                            onChange={(event) => ui.change("lead-detail-460", event.target.value, event)}
                          >
                            <option data-native-key="lead-detail-461">
                              {ui.text("lead-detail-462", "At the site (38 m from the pin)")}
                            </option>
                            <option data-native-key="lead-detail-463">
                              {ui.text("lead-detail-464", "Off site (2.4 km away)")}
                            </option>
                            <option data-native-key="lead-detail-465">
                              {ui.text("lead-detail-466", "Location permission blocked")}
                            </option>
                          </select>
                        </div>
                        {ui.text("lead-detail-467", "\n      ")}
                        <div
                          className={ui.className("lead-detail-468", "vm-state")}
                          id={"vmState"}
                          data-native-key="lead-detail-468"
                        >
                          {ui.text("lead-detail-469", "Not checked in")}
                        </div>
                        {ui.text("lead-detail-470", "\n      ")}
                        <button
                          type={"button"}
                          className={ui.className("lead-detail-471", "btn")}
                          id={"vmDetect"}
                          data-native-key="lead-detail-471"
                          onClick={(event) => ui.activate("lead-detail-471", event)}
                        >
                          {ui.text("lead-detail-472", "📍 Detect my location")}
                        </button>
                        {ui.text("lead-detail-473", "\n      ")}
                        <div
                          className={ui.className("lead-detail-474", "vm-read")}
                          id={"vmRead"}
                          hidden={true}
                          data-native-key="lead-detail-474"
                        >
                          {ui.text("lead-detail-475", "\n        ")}
                          <dl
                            className={ui.className("lead-detail-476", "kv")}
                            style={{ margin: "0" }}
                            data-native-key="lead-detail-476"
                          >
                            <dt data-native-key="lead-detail-477">
                              {ui.text("lead-detail-478", "Coordinates")}
                            </dt>
                            <dd
                              className={ui.className("lead-detail-479", "mono")}
                              id={"vmLL"}
                              data-native-key="lead-detail-479"
                            >
                              {ui.text("lead-detail-480", "—")}
                            </dd>
                            <dt data-native-key="lead-detail-481">
                              {ui.text("lead-detail-482", "Accuracy")}
                            </dt>
                            <dd id={"vmAccT"} data-native-key="lead-detail-483">
                              {ui.text("lead-detail-484", "—")}
                            </dd>
                            <dt data-native-key="lead-detail-485">{ui.text("lead-detail-486", "Address")}</dt>
                            <dd id={"vmAddr"} data-native-key="lead-detail-487">
                              {ui.text("lead-detail-488", "—")}
                            </dd>
                            <dt data-native-key="lead-detail-489">
                              {ui.text("lead-detail-490", "From site pin")}
                            </dt>
                            <dd id={"vmDist"} data-native-key="lead-detail-491">
                              {ui.text("lead-detail-492", "—")}
                            </dd>
                          </dl>
                          {ui.text("lead-detail-493", "\n        ")}
                          <div
                            className={ui.className("lead-detail-494", "vm-flag")}
                            id={"vmFlag"}
                            data-native-key="lead-detail-494"
                          ></div>
                          {ui.text("lead-detail-495", "\n        ")}
                          <div id={"vmReasonW"} hidden={true} data-native-key="lead-detail-496">
                            <label
                              className={ui.className("lead-detail-497", "vm-l")}
                              data-native-key="lead-detail-497"
                            >
                              {ui.text("lead-detail-498", "Reason for checking in away from the site")}
                            </label>
                            <select
                              className={ui.className("lead-detail-499", "select")}
                              id={"vmReason"}
                              data-native-key="lead-detail-499"
                              value={ui.value("lead-detail-499", "")}
                              onChange={(event) => ui.change("lead-detail-499", event.target.value, event)}
                            >
                              <option data-native-key="lead-detail-500">
                                {ui.text("lead-detail-501", "Select a reason…")}
                              </option>
                              <option data-native-key="lead-detail-502">
                                {ui.text("lead-detail-503", "Met the customer at another office")}
                              </option>
                              <option data-native-key="lead-detail-504">
                                {ui.text("lead-detail-505", "Site gate is on a different road")}
                              </option>
                              <option data-native-key="lead-detail-506">
                                {ui.text("lead-detail-507", "GPS drift / weak signal")}
                              </option>
                              <option data-native-key="lead-detail-508">
                                {ui.text("lead-detail-509", "Other (write below)")}
                              </option>
                            </select>
                            <input
                              className={ui.className("lead-detail-510", "input")}
                              id={"vmReasonTxt"}
                              placeholder={"Add a short note"}
                              style={{ marginTop: "6px" }}
                              data-native-key="lead-detail-510"
                              value={ui.value("lead-detail-510", "")}
                              onChange={(event) => ui.change("lead-detail-510", event.target.value, event)}
                            />
                          </div>
                          {ui.text("lead-detail-511", "\n      ")}
                        </div>
                        {ui.text("lead-detail-512", "\n      ")}
                        <div
                          className={ui.className("lead-detail-513", "vm-blocked")}
                          id={"vmBlocked"}
                          hidden={true}
                          data-native-key="lead-detail-513"
                        >
                          <b data-native-key="lead-detail-514">
                            {ui.text("lead-detail-515", "Location is blocked.")}
                          </b>
                          {ui.text(
                            "lead-detail-516",
                            " Allow location for Grid in the browser / phone settings and tap Detect again. Or check in by pinning the spot on the map and giving a reason — the visit is then marked ",
                          )}
                          <i data-native-key="lead-detail-517">{ui.text("lead-detail-518", "manual")}</i>
                          {ui.text("lead-detail-519", " for the manager.")}
                        </div>
                        {ui.text("lead-detail-520", "\n      ")}
                        <div
                          className={ui.className("lead-detail-521", "vm-actions")}
                          data-native-key="lead-detail-521"
                        >
                          <button
                            type={"button"}
                            className={ui.className("lead-detail-522", "btn primary")}
                            id={"vmIn"}
                            disabled={ui.disabled("lead-detail-522", true)}
                            data-native-key="lead-detail-522"
                            onClick={(event) => ui.activate("lead-detail-522", event)}
                          >
                            {ui.text("lead-detail-523", "Check in")}
                          </button>
                          <span
                            className={ui.className("lead-detail-524", "vm-timer")}
                            id={"vmTimer"}
                            hidden={true}
                            data-native-key="lead-detail-524"
                          >
                            {ui.text("lead-detail-525", "● ")}
                            <b id={"vmClock"} data-native-key="lead-detail-526">
                              {ui.text("lead-detail-527", "00:00:00")}
                            </b>
                            {ui.text("lead-detail-528", " on site")}
                          </span>
                        </div>
                        {ui.text("lead-detail-529", "\n      ")}
                        <div id={"vmOutW"} hidden={true} data-native-key="lead-detail-530">
                          {ui.text("lead-detail-531", "\n        ")}
                          <div
                            className={ui.className("lead-detail-532", "vf-head")}
                            data-native-key="lead-detail-532"
                          >
                            <b data-native-key="lead-detail-533">
                              {ui.text("lead-detail-534", "Log the visit while you are on it")}
                            </b>
                            <span data-native-key="lead-detail-535">
                              {ui.text(
                                "lead-detail-536",
                                "Fill these in after check-in — then check out. Outcome and next step are required.",
                              )}
                            </span>
                          </div>
                          {ui.text("lead-detail-537", "\n        ")}
                          <div
                            className={ui.className("lead-detail-538", "vf-steps")}
                            data-native-key="lead-detail-538"
                          >
                            {ui.text("lead-detail-539", "\n          ")}
                            <div
                              className={ui.className("lead-detail-540", "vf-s")}
                              data-native-key="lead-detail-540"
                            >
                              <span
                                className={ui.className("lead-detail-541", "n done")}
                                data-native-key="lead-detail-541"
                              >
                                {ui.text("lead-detail-542", "1")}
                              </span>
                              <div
                                className={ui.className("lead-detail-543", "vf-b")}
                                data-native-key="lead-detail-543"
                              >
                                <div
                                  className={ui.className("lead-detail-544", "vf-t")}
                                  data-native-key="lead-detail-544"
                                >
                                  {ui.text("lead-detail-545", "Check in")}
                                </div>
                                <div
                                  className={ui.className("lead-detail-546", "vf-ok")}
                                  id={"vfInTxt"}
                                  data-native-key="lead-detail-546"
                                >
                                  {ui.text("lead-detail-547", "Done")}
                                </div>
                              </div>
                            </div>
                            {ui.text("lead-detail-548", "\n          ")}
                            <div
                              className={ui.className("lead-detail-549", "vf-s")}
                              data-native-key="lead-detail-549"
                            >
                              <span
                                className={ui.className("lead-detail-550", "n")}
                                data-native-key="lead-detail-550"
                              >
                                {ui.text("lead-detail-551", "2")}
                              </span>
                              <div
                                className={ui.className("lead-detail-552", "vf-b")}
                                data-native-key="lead-detail-552"
                              >
                                <div
                                  className={ui.className("lead-detail-553", "vf-t")}
                                  data-native-key="lead-detail-553"
                                >
                                  {ui.text("lead-detail-554", "Outcome")}
                                </div>
                                {ui.text("lead-detail-555", "\n            ")}
                                <select
                                  className={ui.className("lead-detail-556", "select")}
                                  id={"vmOutcome"}
                                  data-native-key="lead-detail-556"
                                  value={ui.value(
                                    "lead-detail-556",
                                    "Positive — technical agreement, commercial pending",
                                  )}
                                  onChange={(event) =>
                                    ui.change("lead-detail-556", event.target.value, event)
                                  }
                                >
                                  <option data-native-key="lead-detail-557">
                                    {ui.text(
                                      "lead-detail-558",
                                      "Positive — technical agreement, commercial pending",
                                    )}
                                  </option>
                                  <option data-native-key="lead-detail-559">
                                    {ui.text("lead-detail-560", "Positive — ready for proposal")}
                                  </option>
                                  <option data-native-key="lead-detail-561">
                                    {ui.text("lead-detail-562", "Neutral — more information needed")}
                                  </option>
                                  <option data-native-key="lead-detail-563">
                                    {ui.text("lead-detail-564", "Customer not available")}
                                  </option>
                                  <option data-native-key="lead-detail-565">
                                    {ui.text("lead-detail-566", "Negative — not interested")}
                                  </option>
                                </select>
                                {ui.text("lead-detail-567", "\n            ")}
                                <div
                                  className={ui.className("lead-detail-568", "vf-seg")}
                                  id={"vfMet"}
                                  data-native-key="lead-detail-568"
                                >
                                  <button
                                    type={"button"}
                                    data-v={"Met"}
                                    className={ui.className("lead-detail-569", "on")}
                                    data-native-key="lead-detail-569"
                                    onClick={(event) => ui.activate("lead-detail-569", event)}
                                  >
                                    {ui.text("lead-detail-570", "Met")}
                                  </button>
                                  <button
                                    type={"button"}
                                    data-v={"Partly met"}
                                    data-native-key="lead-detail-571"
                                    onClick={(event) => ui.activate("lead-detail-571", event)}
                                  >
                                    {ui.text("lead-detail-572", "Partly met")}
                                  </button>
                                  <button
                                    type={"button"}
                                    data-v={"Not met"}
                                    data-native-key="lead-detail-573"
                                    onClick={(event) => ui.activate("lead-detail-573", event)}
                                  >
                                    {ui.text("lead-detail-574", "Not met")}
                                  </button>
                                </div>
                                {ui.text("lead-detail-575", "\n            ")}
                                <div
                                  className={ui.className("lead-detail-576", "vf-hint")}
                                  data-native-key="lead-detail-576"
                                >
                                  {ui.text(
                                    "lead-detail-577",
                                    "Met = the objective set for this visit was achieved.",
                                  )}
                                </div>
                              </div>
                            </div>
                            {ui.text("lead-detail-578", "\n          ")}
                            <div
                              className={ui.className("lead-detail-579", "vf-s")}
                              data-native-key="lead-detail-579"
                            >
                              <span
                                className={ui.className("lead-detail-580", "n")}
                                data-native-key="lead-detail-580"
                              >
                                {ui.text("lead-detail-581", "3")}
                              </span>
                              <div
                                className={ui.className("lead-detail-582", "vf-b")}
                                data-native-key="lead-detail-582"
                              >
                                <div
                                  className={ui.className("lead-detail-583", "vf-t")}
                                  data-native-key="lead-detail-583"
                                >
                                  {ui.text("lead-detail-584", "Next step")}
                                </div>
                                {ui.text("lead-detail-585", "\n            ")}
                                <select
                                  className={ui.className("lead-detail-586", "select")}
                                  id={"vmNext"}
                                  data-native-key="lead-detail-586"
                                  value={ui.value("lead-detail-586", "")}
                                  onChange={(event) =>
                                    ui.change("lead-detail-586", event.target.value, event)
                                  }
                                >
                                  <option data-native-key="lead-detail-587">
                                    {ui.text("lead-detail-588", "Select the next step…")}
                                  </option>
                                  <option data-native-key="lead-detail-589">
                                    {ui.text("lead-detail-590", "Send revised commercial with 7-year TESA")}
                                  </option>
                                  <option data-native-key="lead-detail-591">
                                    {ui.text("lead-detail-592", "Send quotation")}
                                  </option>
                                  <option data-native-key="lead-detail-593">
                                    {ui.text("lead-detail-594", "Schedule technical meeting")}
                                  </option>
                                  <option data-native-key="lead-detail-595">
                                    {ui.text("lead-detail-596", "Arrange detailed site survey")}
                                  </option>
                                  <option data-native-key="lead-detail-597">
                                    {ui.text("lead-detail-598", "Follow up on purchase order")}
                                  </option>
                                  <option data-native-key="lead-detail-599">
                                    {ui.text("lead-detail-600", "Customer to revert")}
                                  </option>
                                  <option data-native-key="lead-detail-601">
                                    {ui.text("lead-detail-602", "Close lead — not interested")}
                                  </option>
                                  <option data-native-key="lead-detail-603">
                                    {ui.text("lead-detail-604", "Other (write below)")}
                                  </option>
                                </select>
                                {ui.text("lead-detail-605", "\n            ")}
                                <input
                                  className={ui.className("lead-detail-606", "input")}
                                  id={"vmNextTxt"}
                                  placeholder={"Describe the next step"}
                                  style={{ marginTop: "6px" }}
                                  hidden={true}
                                  data-native-key="lead-detail-606"
                                  value={ui.value("lead-detail-606", "")}
                                  onChange={(event) =>
                                    ui.change("lead-detail-606", event.target.value, event)
                                  }
                                />
                                {ui.text("lead-detail-607", "\n            ")}
                                <div
                                  className={ui.className("lead-detail-608", "vf-due")}
                                  data-native-key="lead-detail-608"
                                >
                                  <div data-native-key="lead-detail-609">
                                    <span
                                      className={ui.className("lead-detail-610", "vf-sm")}
                                      data-native-key="lead-detail-610"
                                    >
                                      {ui.text("lead-detail-611", "Next follow-up")}
                                    </span>
                                    <input
                                      type={"date"}
                                      className={ui.className("lead-detail-612", "input")}
                                      id={"vmDue"}
                                      data-auto={"1"}
                                      data-native-key="lead-detail-612"
                                      value={ui.value("lead-detail-612", "")}
                                      onChange={(event) =>
                                        ui.change("lead-detail-612", event.target.value, event)
                                      }
                                    />
                                  </div>
                                  <span
                                    className={ui.className("lead-detail-613", "vf-sm")}
                                    id={"vmDueWhy"}
                                    data-native-key="lead-detail-613"
                                  >
                                    {ui.text("lead-detail-614", "auto · Negotiation +2 days")}
                                  </span>
                                </div>
                              </div>
                            </div>
                            {ui.text("lead-detail-615", "\n          ")}
                            <div
                              className={ui.className("lead-detail-616", "vf-s")}
                              data-native-key="lead-detail-616"
                            >
                              <span
                                className={ui.className("lead-detail-617", "n")}
                                data-native-key="lead-detail-617"
                              >
                                {ui.text("lead-detail-618", "4")}
                              </span>
                              <div
                                className={ui.className("lead-detail-619", "vf-b")}
                                data-native-key="lead-detail-619"
                              >
                                <div
                                  className={ui.className("lead-detail-620", "vf-t")}
                                  data-native-key="lead-detail-620"
                                >
                                  {ui.text("lead-detail-621", "Notes, photos and voice")}
                                </div>
                                {ui.text("lead-detail-622", "\n            ")}
                                <textarea
                                  className={ui.className("lead-detail-623", "input")}
                                  id={"vmNote"}
                                  placeholder={
                                    "What happened on this visit — e.g. burner spec accepted, customer asked for a 12-month LPG price lock"
                                  }
                                  style={{ minHeight: "58px" }}
                                  data-native-key="lead-detail-623"
                                  value={ui.value("lead-detail-623", "")}
                                  onChange={(event) =>
                                    ui.change("lead-detail-623", event.target.value, event)
                                  }
                                ></textarea>
                                {ui.text("lead-detail-624", "\n            ")}
                                <div
                                  className={ui.className("lead-detail-625", "vf-att")}
                                  data-native-key="lead-detail-625"
                                >
                                  <button
                                    type={"button"}
                                    className={ui.className("lead-detail-626", "btn")}
                                    id={"vmPhoto"}
                                    data-native-key="lead-detail-626"
                                    onClick={(event) => ui.activate("lead-detail-626", event)}
                                  >
                                    {ui.text("lead-detail-627", "📷 Add photo")}
                                  </button>
                                  <button
                                    type={"button"}
                                    className={ui.className("lead-detail-628", "btn")}
                                    id={"vmVoice"}
                                    data-native-key="lead-detail-628"
                                    onClick={(event) => ui.activate("lead-detail-628", event)}
                                  >
                                    {ui.text("lead-detail-629", "🎙 Record voice note")}
                                  </button>
                                </div>
                                {ui.text("lead-detail-630", "\n            ")}
                                <div
                                  className={ui.className("lead-detail-631", "vf-chips")}
                                  id={"vmAtt"}
                                  data-native-key="lead-detail-631"
                                ></div>
                              </div>
                            </div>
                            {ui.text("lead-detail-632", "\n          ")}
                            <div
                              className={ui.className("lead-detail-633", "vf-s last")}
                              data-native-key="lead-detail-633"
                            >
                              <span
                                className={ui.className("lead-detail-634", "n")}
                                data-native-key="lead-detail-634"
                              >
                                {ui.text("lead-detail-635", "5")}
                              </span>
                              <div
                                className={ui.className("lead-detail-636", "vf-b")}
                                data-native-key="lead-detail-636"
                              >
                                <div
                                  className={ui.className("lead-detail-637", "vf-t")}
                                  data-native-key="lead-detail-637"
                                >
                                  {ui.text("lead-detail-638", "Check out")}
                                </div>
                                {ui.text("lead-detail-639", "\n            ")}
                                <div
                                  className={ui.className("lead-detail-640", "vf-hint")}
                                  id={"vmOutHint"}
                                  data-native-key="lead-detail-640"
                                >
                                  {ui.text(
                                    "lead-detail-641",
                                    "Choose the next step to enable check-out. Check-out works from anywhere.",
                                  )}
                                </div>
                                {ui.text("lead-detail-642", "\n            ")}
                                <button
                                  type={"button"}
                                  className={ui.className("lead-detail-643", "btn danger")}
                                  id={"vmOut"}
                                  style={{ marginTop: "6px" }}
                                  disabled={ui.disabled("lead-detail-643", true)}
                                  data-native-key="lead-detail-643"
                                  onClick={(event) => ui.activate("lead-detail-643", event)}
                                >
                                  {ui.text("lead-detail-644", "📍 Detect location & check out")}
                                </button>
                              </div>
                            </div>
                            {ui.text("lead-detail-645", "\n        ")}
                          </div>
                          {ui.text("lead-detail-646", "\n      ")}
                        </div>
                        {ui.text("lead-detail-647", "\n    ")}
                      </div>
                      {ui.text("lead-detail-648", "\n  ")}
                    </div>
                    {ui.text("lead-detail-649", "\n  ")}
                    <div
                      style={{
                        overflowX: "auto",
                        marginTop: "12px",
                        border: "1px solid var(--border)",
                        borderRadius: "10px",
                      }}
                      data-native-key="lead-detail-650"
                    >
                      <table
                        style={{ minWidth: "760px", width: "100%", fontSize: "12px" }}
                        data-native-key="lead-detail-651"
                      >
                        <thead data-native-key="lead-detail-652">
                          <tr
                            data-native-key="lead-detail-653"
                            onClick={(event) => ui.activate("lead-detail-653", event)}
                          >
                            <th
                              data-native-key="lead-detail-654"
                              onClick={(event) => ui.activate("lead-detail-654", event)}
                            >
                              {ui.text("lead-detail-655", "Visit")}
                            </th>
                            <th
                              data-native-key="lead-detail-656"
                              onClick={(event) => ui.activate("lead-detail-656", event)}
                            >
                              {ui.text("lead-detail-657", "Check-in")}
                            </th>
                            <th
                              data-native-key="lead-detail-658"
                              onClick={(event) => ui.activate("lead-detail-658", event)}
                            >
                              {ui.text("lead-detail-659", "Check-out")}
                            </th>
                            <th
                              data-native-key="lead-detail-660"
                              onClick={(event) => ui.activate("lead-detail-660", event)}
                            >
                              {ui.text("lead-detail-661", "On site · from pin")}
                            </th>
                            <th
                              style={{ minWidth: "170px" }}
                              data-native-key="lead-detail-662"
                              onClick={(event) => ui.activate("lead-detail-662", event)}
                            >
                              {ui.text("lead-detail-663", "Outcome")}
                            </th>
                          </tr>
                        </thead>
                        <tbody id={"vmLog"} data-native-key="lead-detail-664">
                          {ui.rows(
                            "lead-detail-664",
                            <>
                              {ui.text("lead-detail-665", "\n    ")}
                              {ui.visible("lead-detail-666") && (
                                <tr
                                  data-native-key="lead-detail-666"
                                  onClick={(event) => ui.activate("lead-detail-666", event)}
                                >
                                  <td
                                    className={ui.className("lead-detail-667", "nowrap")}
                                    data-native-key="lead-detail-667"
                                  >
                                    <b data-native-key="lead-detail-668">
                                      {ui.text("lead-detail-669", "27-Nov-2026")}
                                    </b>
                                    <span
                                      className={ui.className("lead-detail-670", "sub")}
                                      data-native-key="lead-detail-670"
                                    >
                                      {ui.text("lead-detail-671", "Sneha Verma")}
                                    </span>
                                  </td>
                                  <td
                                    className={ui.className("lead-detail-672", "mono nowrap")}
                                    data-native-key="lead-detail-672"
                                  >
                                    {ui.text("lead-detail-673", "11:20")}
                                    <span
                                      className={ui.className("lead-detail-674", "sub")}
                                      data-native-key="lead-detail-674"
                                    >
                                      {ui.text("lead-detail-675", "17.0577, 79.2681")}
                                    </span>
                                  </td>
                                  <td
                                    className={ui.className("lead-detail-676", "mono nowrap")}
                                    data-native-key="lead-detail-676"
                                  >
                                    {ui.text("lead-detail-677", "13:05")}
                                    <span
                                      className={ui.className("lead-detail-678", "sub")}
                                      data-native-key="lead-detail-678"
                                    >
                                      {ui.text("lead-detail-679", "17.0576, 79.2683")}
                                    </span>
                                  </td>
                                  <td data-native-key="lead-detail-680">
                                    <span
                                      className={ui.className("lead-detail-681", "mono")}
                                      data-native-key="lead-detail-681"
                                    >
                                      {ui.text("lead-detail-682", "1 h 45 m")}
                                    </span>
                                    <span
                                      className={ui.className("lead-detail-683", "sub")}
                                      data-native-key="lead-detail-683"
                                    >
                                      <span
                                        className={ui.className("lead-detail-684", "pill active")}
                                        data-native-key="lead-detail-684"
                                      >
                                        {ui.text("lead-detail-685", "21 m · on site")}
                                      </span>
                                    </span>
                                  </td>
                                  <td data-native-key="lead-detail-686">
                                    {ui.text("lead-detail-687", "Survey completed — gas-bank area confirmed")}
                                    <span
                                      className={ui.className("lead-detail-688", "sub")}
                                      data-native-key="lead-detail-688"
                                    >
                                      <a
                                        href={"https://www.google.com/maps?q=17.0577,79.2681"}
                                        target={"_blank"}
                                        rel={"noopener"}
                                        data-native-key="lead-detail-689"
                                        onClick={(event) => ui.activate("lead-detail-689", event)}
                                      >
                                        {ui.text("lead-detail-690", "Open in Google Maps ↗")}
                                      </a>
                                    </span>
                                  </td>
                                </tr>
                              )}
                              {ui.text("lead-detail-691", "\n  ")}
                            </>,
                          )}
                        </tbody>
                      </table>
                    </div>
                    {ui.text("lead-detail-692", "\n")}
                  </div>
                  {ui.text("lead-detail-693", "\n      ")}
                  <div
                    className={ui.className("lead-detail-694", "card v11box")}
                    data-native-key="lead-detail-694"
                  >
                    <h3
                      className={ui.className("lead-detail-695", "v11h")}
                      aria-expanded={"true"}
                      tabIndex={"0"}
                      data-native-key="lead-detail-695"
                      onClick={(event) => ui.fold("lead-detail-695", event)}
                    >
                      {ui.text("lead-detail-696", "Activity & follow-ups ")}
                      <small data-native-key="lead-detail-697">
                        {ui.text("lead-detail-698", "synced with Tasks")}
                      </small>
                      <span
                        className={ui.className("lead-detail-699", "mk")}
                        data-native-key="lead-detail-699"
                      >
                        {ui.text("lead-detail-700", "4")}
                      </span>
                      {ui.text("lead-detail-701", " ")}
                      <small
                        className={ui.className("lead-detail-702", "v6n")}
                        data-native-key="lead-detail-702"
                      >
                        {ui.text("lead-detail-703", "synced with Tasks and Follow-ups")}
                      </small>
                      <button
                        type={"button"}
                        className={ui.className("lead-detail-704", "v11chev")}
                        aria-label={"Fold or open this box"}
                        tabIndex={"-1"}
                        data-native-key="lead-detail-704"
                        onClick={(event) => ui.activate("lead-detail-704", event)}
                      ></button>
                    </h3>
                    {ui.text("lead-detail-705", "\n        ")}
                    <div
                      className={ui.className("lead-detail-706", "v6fu")}
                      data-native-key="lead-detail-706"
                    >
                      <span
                        className={ui.className("lead-detail-707", "lbl")}
                        data-native-key="lead-detail-707"
                      >
                        {ui.text("lead-detail-708", "Next follow-up")}
                      </span>
                      <input
                        type={"date"}
                        id={"v6fuDate"}
                        className={ui.className("lead-detail-709", "input")}
                        min={"2026-12-03"}
                        data-native-key="lead-detail-709"
                        value={ui.value("lead-detail-709", "2026-12-03")}
                        onChange={(event) => ui.change("lead-detail-709", event.target.value, event)}
                      />
                      <span
                        className={ui.className("lead-detail-710", "due")}
                        data-native-key="lead-detail-710"
                      >
                        {ui.text("lead-detail-711", "due today")}
                      </span>
                      <button
                        type={"button"}
                        className={ui.className("lead-detail-712", "btn sm")}
                        data-v6={"done"}
                        data-native-key="lead-detail-712"
                        onClick={(event) => ui.activate("lead-detail-712", event)}
                      >
                        {ui.text("lead-detail-713", "✓ Log follow-up done")}
                      </button>
                      <a
                        href={"#"}
                        className={ui.className("lead-detail-714", "v4-x")}
                        data-v6={"thread"}
                        data-native-key="lead-detail-714"
                        onClick={(event) => ui.activate("lead-detail-714", event)}
                      >
                        {ui.text("lead-detail-715", "Follow-up thread · 1 comments")}
                      </a>
                    </div>
                    <div
                      className={ui.className("lead-detail-716", "timeline")}
                      data-native-key="lead-detail-716"
                    >
                      <div
                        className={ui.className("lead-detail-717", "tl")}
                        data-native-key="lead-detail-717"
                      >
                        <div
                          className={ui.className("lead-detail-718", "dot task")}
                          data-native-key="lead-detail-718"
                        ></div>
                        <div data-native-key="lead-detail-719">
                          <div
                            className={ui.className("lead-detail-720", "t")}
                            data-native-key="lead-detail-720"
                          >
                            <a
                              href={"#"}
                              className={ui.className("lead-detail-721", "v6tl")}
                              data-v6task={"TSK-1911"}
                              data-native-key="lead-detail-721"
                              onClick={(event) => ui.activate("lead-detail-721", event)}
                            >
                              <b data-native-key="lead-detail-722">
                                {ui.text("lead-detail-723", "Task · Follow up · SLMI Infra Projects Pvt Ltd")}
                              </b>
                            </a>
                            {ui.text("lead-detail-724", " — due 03-Dec-2026 · assigned Sneha ")}
                            <span
                              className={ui.className("lead-detail-725", "pill hold")}
                              data-native-key="lead-detail-725"
                            >
                              {ui.text("lead-detail-726", "Open")}
                            </span>
                          </div>
                          <div
                            className={ui.className("lead-detail-727", "m")}
                            data-native-key="lead-detail-727"
                          >
                            {ui.text(
                              "lead-detail-728",
                              "auto-created from the follow-up date · 30-Nov-2026 · TSK-1911",
                            )}
                          </div>
                        </div>
                      </div>
                      <div
                        className={ui.className("lead-detail-729", "tl")}
                        data-native-key="lead-detail-729"
                      >
                        <div
                          className={ui.className("lead-detail-730", "dot note")}
                          data-native-key="lead-detail-730"
                        ></div>
                        <div data-native-key="lead-detail-731">
                          <div
                            className={ui.className("lead-detail-732", "t")}
                            data-native-key="lead-detail-732"
                          >
                            <a
                              href={"#"}
                              className={ui.className("lead-detail-733", "v6tl")}
                              data-v6thr={"1"}
                              data-native-key="lead-detail-733"
                              onClick={(event) => ui.activate("lead-detail-733", event)}
                            >
                              <b data-native-key="lead-detail-734">{ui.text("lead-detail-735", "Note")}</b>
                            </a>
                            {ui.text(
                              "lead-detail-736",
                              " — Venu wants the 19-month FO benchmark table explained on a call before it goes to the MD. Plant moves to the next package in Mar-2027 — relocation clause matters.",
                            )}
                          </div>
                          <div
                            className={ui.className("lead-detail-737", "m")}
                            data-native-key="lead-detail-737"
                          >
                            {ui.text("lead-detail-738", "02-Dec-2026 18:20 · Sneha · team only")}
                          </div>
                        </div>
                      </div>
                      <div
                        className={ui.className("lead-detail-739", "tl")}
                        data-native-key="lead-detail-739"
                      >
                        <div
                          className={ui.className("lead-detail-740", "dot ")}
                          data-native-key="lead-detail-740"
                        ></div>
                        <div data-native-key="lead-detail-741">
                          <div
                            className={ui.className("lead-detail-742", "t")}
                            data-native-key="lead-detail-742"
                          >
                            <b data-native-key="lead-detail-743">
                              {ui.text("lead-detail-744", "Email · incoming")}
                            </b>
                            {ui.text(
                              "lead-detail-745",
                              " Spoke / replied — Venu asked for the 19-month FO benchmark as an Excel sheet before the MD review.",
                            )}
                          </div>
                          <div
                            className={ui.className("lead-detail-746", "m")}
                            data-native-key="lead-detail-746"
                          >
                            {ui.text("lead-detail-747", "01-Dec-2026 11:40 · Sneha")}
                          </div>
                        </div>
                      </div>
                      <div
                        className={ui.className("lead-detail-748", "tl")}
                        data-native-key="lead-detail-748"
                      >
                        <div
                          className={ui.className("lead-detail-749", "dot wa")}
                          data-native-key="lead-detail-749"
                        ></div>
                        <div data-native-key="lead-detail-750">
                          <div
                            className={ui.className("lead-detail-751", "t")}
                            data-native-key="lead-detail-751"
                          >
                            <b data-native-key="lead-detail-752">{ui.text("lead-detail-753", "WhatsApp")}</b>
                            {ui.text(
                              "lead-detail-754",
                              " sent a WhatsApp to Venu K.: “Sharing the tyre-oil-to-LPG proposal for the Nalgonda plant…” · delivered",
                            )}
                          </div>
                          <div
                            className={ui.className("lead-detail-755", "m")}
                            data-native-key="lead-detail-755"
                          >
                            {ui.text("lead-detail-756", "28-Nov-2026 17:41 · Sneha")}
                          </div>
                        </div>
                      </div>
                      <div
                        className={ui.className("lead-detail-757", "tl")}
                        data-native-key="lead-detail-757"
                      >
                        <div
                          className={ui.className("lead-detail-758", "dot ")}
                          data-native-key="lead-detail-758"
                        ></div>
                        <div data-native-key="lead-detail-759">
                          <div
                            className={ui.className("lead-detail-760", "t")}
                            data-native-key="lead-detail-760"
                          >
                            <b data-native-key="lead-detail-761">
                              {ui.text("lead-detail-762", "Proposal sent")}
                            </b>
                            {ui.text(
                              "lead-detail-763",
                              " sent proposal CE/SLMI/LPG/2026-01 (PDF, 17 pages) by email · stage → Proposal Sent",
                            )}
                          </div>
                          <div
                            className={ui.className("lead-detail-764", "m")}
                            data-native-key="lead-detail-764"
                          >
                            {ui.text("lead-detail-765", "28-Nov-2026 17:38 · Sneha")}
                          </div>
                        </div>
                      </div>
                      <div
                        className={ui.className("lead-detail-766", "tl")}
                        data-native-key="lead-detail-766"
                      >
                        <div
                          className={ui.className("lead-detail-767", "dot done")}
                          data-native-key="lead-detail-767"
                        ></div>
                        <div data-native-key="lead-detail-768">
                          <div
                            className={ui.className("lead-detail-769", "t")}
                            data-native-key="lead-detail-769"
                          >
                            <b data-native-key="lead-detail-770">
                              {ui.text("lead-detail-771", "Site survey completed")}
                            </b>
                            {ui.text(
                              "lead-detail-772",
                              " completed the site survey — gas-bank location 25 m × 6 m confirmed near dryer; truck access OK; burner: TBR FGR 16 A.C.250 proposed · check-in at site (GPS)",
                            )}
                          </div>
                          <div
                            className={ui.className("lead-detail-773", "m")}
                            data-native-key="lead-detail-773"
                          >
                            {ui.text("lead-detail-774", "27-Nov-2026 11:20 · Sneha")}
                          </div>
                        </div>
                      </div>
                      <div
                        className={ui.className("lead-detail-775", "tl")}
                        data-native-key="lead-detail-775"
                      >
                        <div
                          className={ui.className("lead-detail-776", "dot ")}
                          data-native-key="lead-detail-776"
                        ></div>
                        <div data-native-key="lead-detail-777">
                          <div
                            className={ui.className("lead-detail-778", "t")}
                            data-native-key="lead-detail-778"
                          >
                            <b data-native-key="lead-detail-779">{ui.text("lead-detail-780", "Call")}</b>
                            {ui.text(
                              "lead-detail-781",
                              " called · 6 min — consumption confirmed 5 KL/day, 8 hrs; tyre oil at ₹58/L; stage → Qualified",
                            )}
                          </div>
                          <div
                            className={ui.className("lead-detail-782", "m")}
                            data-native-key="lead-detail-782"
                          >
                            {ui.text("lead-detail-783", "24-Nov-2026 15:05 · Sneha")}
                          </div>
                        </div>
                      </div>
                      <div
                        className={ui.className("lead-detail-784", "tl")}
                        data-native-key="lead-detail-784"
                      >
                        <div
                          className={ui.className("lead-detail-785", "dot ")}
                          data-native-key="lead-detail-785"
                        ></div>
                        <div data-native-key="lead-detail-786">
                          <div
                            className={ui.className("lead-detail-787", "t")}
                            data-native-key="lead-detail-787"
                          >
                            <b data-native-key="lead-detail-788">
                              {ui.text("lead-detail-789", "Lead created")}
                            </b>
                          </div>
                          <div
                            className={ui.className("lead-detail-790", "m")}
                            data-native-key="lead-detail-790"
                          >
                            {ui.text("lead-detail-791", "18-Aug-2026 10:00 · Sneha")}
                          </div>
                        </div>
                      </div>
                    </div>
                    {ui.text("lead-detail-792", "\n      ")}
                  </div>
                  <div
                    className={ui.className("lead-detail-793", "card v7cmts v11box")}
                    data-native-key="lead-detail-793"
                  >
                    <h3
                      className={ui.className("lead-detail-794", "v11h")}
                      aria-expanded={"true"}
                      tabIndex={"0"}
                      data-native-key="lead-detail-794"
                      onClick={(event) => ui.fold("lead-detail-794", event)}
                    >
                      {ui.text("lead-detail-795", "Comments ")}
                      <small
                        className={ui.className("lead-detail-796", "v7cc")}
                        data-native-key="lead-detail-796"
                      >
                        {ui.text("lead-detail-797", "0 comments · same thread as Lead follow-ups")}
                      </small>
                      <button
                        type={"button"}
                        className={ui.className("lead-detail-798", "v11chev")}
                        aria-label={"Fold or open this box"}
                        tabIndex={"-1"}
                        data-native-key="lead-detail-798"
                        onClick={(event) => ui.activate("lead-detail-798", event)}
                      ></button>
                    </h3>
                    <div
                      className={ui.className("lead-detail-799", "v7clist")}
                      data-native-key="lead-detail-799"
                    >
                      <div
                        className={ui.className("lead-detail-800", "note")}
                        data-native-key="lead-detail-800"
                      >
                        {ui.text("lead-detail-801", "No comments yet — start the conversation below.")}
                      </div>
                    </div>
                    <div
                      className={ui.className("lead-detail-802", "v7comp")}
                      data-native-key="lead-detail-802"
                    >
                      <div
                        className={ui.className("lead-detail-803", "v7rep")}
                        hidden={true}
                        data-native-key="lead-detail-803"
                      ></div>
                      <textarea
                        placeholder={"Write a comment… type @ and a name to tell someone"}
                        data-native-key="lead-detail-804"
                        value={ui.value("lead-detail-804", "")}
                        onChange={(event) => ui.change("lead-detail-804", event.target.value, event)}
                      ></textarea>
                      <div
                        className={ui.className("lead-detail-805", "v7files")}
                        data-native-key="lead-detail-805"
                      ></div>
                      <div
                        className={ui.className("lead-detail-806", "toolbar")}
                        data-native-key="lead-detail-806"
                      >
                        <button
                          type={"button"}
                          className={ui.className("lead-detail-807", "btn sm v7att")}
                          data-native-key="lead-detail-807"
                          onClick={(event) => ui.activate("lead-detail-807", event)}
                        >
                          {ui.text("lead-detail-808", "📎 Attach")}
                        </button>
                        <input
                          type={"file"}
                          multiple={true}
                          hidden={true}
                          className={ui.className("lead-detail-809", "v7fi")}
                          data-native-key="lead-detail-809"
                          onChange={(event) => ui.file("lead-detail-809", event.target.files)}
                        />
                        <span style={{ flex: "1" }} data-native-key="lead-detail-810"></span>
                        <button
                          type={"button"}
                          className={ui.className("lead-detail-811", "btn primary sm v7post")}
                          data-native-key="lead-detail-811"
                          onClick={(event) => ui.activate("lead-detail-811", event)}
                        >
                          {ui.text("lead-detail-812", "Post comment")}
                        </button>
                      </div>
                    </div>
                  </div>
                  {ui.text("lead-detail-813", "\n    ")}
                </div>
                {ui.text("lead-detail-814", "\n    ")}
                <div className={ui.className("lead-detail-815", "stack")} data-native-key="lead-detail-815">
                  {ui.text("lead-detail-816", "\n      ")}
                  <div
                    className={ui.className("lead-detail-817", "card v11box")}
                    data-native-key="lead-detail-817"
                  >
                    <h3
                      className={ui.className("lead-detail-818", "v11h")}
                      aria-expanded={"true"}
                      tabIndex={"0"}
                      data-native-key="lead-detail-818"
                      onClick={(event) => ui.fold("lead-detail-818", event)}
                    >
                      {ui.text("lead-detail-819", "Score & priority")}
                      <button
                        type={"button"}
                        className={ui.className("lead-detail-820", "v11chev")}
                        aria-label={"Fold or open this box"}
                        tabIndex={"-1"}
                        data-native-key="lead-detail-820"
                        onClick={(event) => ui.activate("lead-detail-820", event)}
                      ></button>
                    </h3>
                    {ui.text("lead-detail-821", "\n        ")}
                    <div
                      className={ui.className("lead-detail-822", "big-score")}
                      data-native-key="lead-detail-822"
                    >
                      <span
                        className={ui.className("lead-detail-823", "n")}
                        data-native-key="lead-detail-823"
                      >
                        {ui.text("lead-detail-824", "85")}
                      </span>
                      <span
                        className={ui.className("lead-detail-825", "pill hot")}
                        data-native-key="lead-detail-825"
                      >
                        {ui.text("lead-detail-826", "High")}
                      </span>
                    </div>
                    {ui.text("lead-detail-827", "\n        ")}
                    <div
                      className={ui.className("lead-detail-828", "breakdown")}
                      data-native-key="lead-detail-828"
                    >
                      <span data-native-key="lead-detail-829">{ui.text("lead-detail-830", "Volume")}</span>
                      <span
                        className={ui.className("lead-detail-831", "bar")}
                        data-native-key="lead-detail-831"
                      >
                        <i style={{ width: "100%" }} data-native-key="lead-detail-832"></i>
                      </span>
                      <span data-native-key="lead-detail-833">{ui.text("lead-detail-834", "30 / 30")}</span>
                      <span data-native-key="lead-detail-835">{ui.text("lead-detail-836", "Savings")}</span>
                      <span
                        className={ui.className("lead-detail-837", "bar")}
                        data-native-key="lead-detail-837"
                      >
                        <i style={{ width: "80%" }} data-native-key="lead-detail-838"></i>
                      </span>
                      <span data-native-key="lead-detail-839">{ui.text("lead-detail-840", "16 / 20")}</span>
                      <span data-native-key="lead-detail-841">{ui.text("lead-detail-842", "Fuel fit")}</span>
                      <span
                        className={ui.className("lead-detail-843", "bar")}
                        data-native-key="lead-detail-843"
                      >
                        <i style={{ width: "100%" }} data-native-key="lead-detail-844"></i>
                      </span>
                      <span data-native-key="lead-detail-845">{ui.text("lead-detail-846", "15 / 15")}</span>
                      <span data-native-key="lead-detail-847">{ui.text("lead-detail-848", "Contact")}</span>
                      <span
                        className={ui.className("lead-detail-849", "bar")}
                        data-native-key="lead-detail-849"
                      >
                        <i style={{ width: "60%" }} data-native-key="lead-detail-850"></i>
                      </span>
                      <span data-native-key="lead-detail-851">{ui.text("lead-detail-852", "9 / 15")}</span>
                      <span data-native-key="lead-detail-853">{ui.text("lead-detail-854", "Stage")}</span>
                      <span
                        className={ui.className("lead-detail-855", "bar")}
                        data-native-key="lead-detail-855"
                      >
                        <i style={{ width: "75%" }} data-native-key="lead-detail-856"></i>
                      </span>
                      <span data-native-key="lead-detail-857">{ui.text("lead-detail-858", "15 / 20")}</span>
                    </div>
                    {ui.text("lead-detail-859", "\n        ")}
                    <div
                      className={ui.className("lead-detail-860", "callout")}
                      style={{ marginTop: "10px" }}
                      data-native-key="lead-detail-860"
                    >
                      {ui.text(
                        "lead-detail-861",
                        "+3 points if an email is added · +3 when stage moves to Negotiation",
                      )}
                    </div>
                    {ui.text("lead-detail-862", "\n      ")}
                  </div>
                  {ui.text("lead-detail-863", "\n      ")}
                  <div
                    className={ui.className("lead-detail-864", "card notes v11box")}
                    data-native-key="lead-detail-864"
                  >
                    <h3
                      className={ui.className("lead-detail-865", "v11h")}
                      aria-expanded={"true"}
                      tabIndex={"0"}
                      data-native-key="lead-detail-865"
                      onClick={(event) => ui.fold("lead-detail-865", event)}
                    >
                      {ui.text("lead-detail-866", "Notes ")}
                      <small data-native-key="lead-detail-867">
                        {ui.text("lead-detail-868", "private to team")}
                      </small>
                      <span
                        className={ui.className("lead-detail-869", "mk")}
                        data-native-key="lead-detail-869"
                      >
                        {ui.text("lead-detail-870", "6")}
                      </span>
                      <button
                        type={"button"}
                        className={ui.className("lead-detail-871", "v11chev")}
                        aria-label={"Fold or open this box"}
                        tabIndex={"-1"}
                        data-native-key="lead-detail-871"
                        onClick={(event) => ui.activate("lead-detail-871", event)}
                      ></button>
                    </h3>
                    <div
                      className={ui.className("lead-detail-872", "v4notes")}
                      data-native-key="lead-detail-872"
                    >
                      <div className={ui.className("lead-detail-873", "n")} data-native-key="lead-detail-873">
                        <small data-native-key="lead-detail-874">
                          <b data-native-key="lead-detail-875">{ui.text("lead-detail-876", "Sneha Verma")}</b>
                          {ui.text("lead-detail-877", " · 02-Dec-2026 18:20")}
                        </small>
                        {ui.text(
                          "lead-detail-878",
                          "Venu wants the 19-month FO benchmark table explained on a call before it goes to the MD. Plant moves to the next package in Mar-2027 — relocation clause matters.",
                        )}
                      </div>
                    </div>
                    <textarea
                      placeholder={
                        "Write a note for the team… (shows on the lead page and in the follow-up thread)"
                      }
                      data-native-key="lead-detail-879"
                      value={ui.value(
                        "lead-detail-879",
                        "Venu wants the 19-month FO benchmark table explained on a call before it goes to the MD. Plant moves to the next package in Mar-2027 — relocation clause matters.",
                      )}
                      onChange={(event) => ui.change("lead-detail-879", event.target.value, event)}
                    ></textarea>
                    <div
                      className={ui.className("lead-detail-880", "v7files v7nf")}
                      data-native-key="lead-detail-880"
                    ></div>
                    <div
                      className={ui.className("lead-detail-881", "toolbar")}
                      style={{ marginTop: "8px" }}
                      data-native-key="lead-detail-881"
                    >
                      <span
                        className={ui.className("lead-detail-882", "count")}
                        data-native-key="lead-detail-882"
                      >
                        {ui.text("lead-detail-883", "Last note 02-Dec-2026 18:20 · Sneha")}
                      </span>
                      <span style={{ flex: "1" }} data-native-key="lead-detail-884"></span>
                      <button
                        className={ui.className("lead-detail-885", "btn sm v7natt")}
                        type={"button"}
                        data-native-key="lead-detail-885"
                        onClick={(event) => ui.activate("lead-detail-885", event)}
                      >
                        {ui.text("lead-detail-886", "📎 Attach")}
                      </button>
                      <input
                        type={"file"}
                        multiple={true}
                        hidden={true}
                        data-native-key="lead-detail-887"
                        onChange={(event) => ui.file("lead-detail-887", event.target.files)}
                      />
                      <button
                        className={ui.className("lead-detail-888", "btn sm")}
                        type={"button"}
                        data-native-key="lead-detail-888"
                        onClick={(event) => ui.activate("lead-detail-888", event)}
                      >
                        {ui.text("lead-detail-889", "Add note")}
                      </button>
                    </div>
                  </div>
                  <div
                    className={ui.className("lead-detail-890", "card v7con v11box")}
                    data-native-key="lead-detail-890"
                  >
                    <h3
                      className={ui.className("lead-detail-891", "v11h")}
                      aria-expanded={"true"}
                      tabIndex={"0"}
                      data-native-key="lead-detail-891"
                      onClick={(event) => ui.fold("lead-detail-891", event)}
                    >
                      {ui.text("lead-detail-892", "Contact history ")}
                      <small data-native-key="lead-detail-893">
                        {ui.text("lead-detail-894", "calls · WhatsApp · email · meetings")}
                      </small>
                      <button
                        type={"button"}
                        className={ui.className("lead-detail-895", "v11chev")}
                        aria-label={"Fold or open this box"}
                        tabIndex={"-1"}
                        data-native-key="lead-detail-895"
                        onClick={(event) => ui.activate("lead-detail-895", event)}
                      ></button>
                    </h3>
                    <div
                      className={ui.className("lead-detail-896", "v7chips")}
                      data-native-key="lead-detail-896"
                    >
                      <button
                        type={"button"}
                        className={ui.className("lead-detail-897", "chip on")}
                        data-cf={"All"}
                        data-native-key="lead-detail-897"
                        onClick={(event) => ui.activate("lead-detail-897", event)}
                      >
                        {ui.text("lead-detail-898", "All ")}
                        <span
                          className={ui.className("lead-detail-899", "cnt")}
                          data-native-key="lead-detail-899"
                        >
                          {ui.text("lead-detail-900", "3")}
                        </span>
                      </button>
                      <button
                        type={"button"}
                        className={ui.className("lead-detail-901", "chip")}
                        data-cf={"Call"}
                        data-native-key="lead-detail-901"
                        onClick={(event) => ui.activate("lead-detail-901", event)}
                      >
                        {ui.text("lead-detail-902", "Call ")}
                        <span
                          className={ui.className("lead-detail-903", "cnt")}
                          data-native-key="lead-detail-903"
                        >
                          {ui.text("lead-detail-904", "1")}
                        </span>
                      </button>
                      <button
                        type={"button"}
                        className={ui.className("lead-detail-905", "chip")}
                        data-cf={"WhatsApp"}
                        data-native-key="lead-detail-905"
                        onClick={(event) => ui.activate("lead-detail-905", event)}
                      >
                        {ui.text("lead-detail-906", "WhatsApp ")}
                        <span
                          className={ui.className("lead-detail-907", "cnt")}
                          data-native-key="lead-detail-907"
                        >
                          {ui.text("lead-detail-908", "1")}
                        </span>
                      </button>
                      <button
                        type={"button"}
                        className={ui.className("lead-detail-909", "chip")}
                        data-cf={"Email"}
                        data-native-key="lead-detail-909"
                        onClick={(event) => ui.activate("lead-detail-909", event)}
                      >
                        {ui.text("lead-detail-910", "Email ")}
                        <span
                          className={ui.className("lead-detail-911", "cnt")}
                          data-native-key="lead-detail-911"
                        >
                          {ui.text("lead-detail-912", "1")}
                        </span>
                      </button>
                      <button
                        type={"button"}
                        className={ui.className("lead-detail-913", "chip")}
                        data-cf={"Meeting"}
                        data-native-key="lead-detail-913"
                        onClick={(event) => ui.activate("lead-detail-913", event)}
                      >
                        {ui.text("lead-detail-914", "Meeting ")}
                        <span
                          className={ui.className("lead-detail-915", "cnt")}
                          data-native-key="lead-detail-915"
                        >
                          {ui.text("lead-detail-916", "0")}
                        </span>
                      </button>
                    </div>
                    <div
                      className={ui.className("lead-detail-917", "v7clog")}
                      data-native-key="lead-detail-917"
                    >
                      <div
                        className={ui.className("lead-detail-918", "v7cl")}
                        data-native-key="lead-detail-918"
                      >
                        <span
                          className={ui.className("lead-detail-919", "v7ico email")}
                          data-native-key="lead-detail-919"
                        >
                          {ui.text("lead-detail-920", "✉️")}
                        </span>
                        <div data-native-key="lead-detail-921">
                          <b data-native-key="lead-detail-922">
                            {ui.text("lead-detail-923", "Email · incoming")}
                          </b>
                          {ui.text("lead-detail-924", " ")}
                          <span
                            className={ui.className("lead-detail-925", "muted")}
                            data-native-key="lead-detail-925"
                          >
                            {ui.text("lead-detail-926", "Spoke / replied")}
                          </span>
                          <div data-native-key="lead-detail-927">
                            {ui.text(
                              "lead-detail-928",
                              "Venu asked for the 19-month FO benchmark as an Excel sheet before the MD review.",
                            )}
                          </div>
                          <small
                            className={ui.className("lead-detail-929", "muted")}
                            data-native-key="lead-detail-929"
                          >
                            {ui.text("lead-detail-930", "01-Dec-2026 11:40 · Sneha")}
                          </small>
                        </div>
                      </div>
                      <div
                        className={ui.className("lead-detail-931", "v7cl")}
                        data-native-key="lead-detail-931"
                      >
                        <span
                          className={ui.className("lead-detail-932", "v7ico whatsapp")}
                          data-native-key="lead-detail-932"
                        >
                          {ui.text("lead-detail-933", "💬")}
                        </span>
                        <div data-native-key="lead-detail-934">
                          <b data-native-key="lead-detail-935">
                            {ui.text("lead-detail-936", "WhatsApp · outgoing")}
                          </b>
                          {ui.text("lead-detail-937", " ")}
                          <span
                            className={ui.className("lead-detail-938", "muted")}
                            data-native-key="lead-detail-938"
                          >
                            {ui.text("lead-detail-939", "Sent document")}
                          </span>
                          <div data-native-key="lead-detail-940">
                            {ui.text(
                              "lead-detail-941",
                              "sent a WhatsApp to Venu K.: “Sharing the tyre-oil-to-LPG proposal for the Nalgonda plant…” · delivered",
                            )}
                          </div>
                          <small
                            className={ui.className("lead-detail-942", "muted")}
                            data-native-key="lead-detail-942"
                          >
                            {ui.text("lead-detail-943", "28-Nov-2026 17:41 · Sneha")}
                          </small>
                        </div>
                      </div>
                      <div
                        className={ui.className("lead-detail-944", "v7cl")}
                        data-native-key="lead-detail-944"
                      >
                        <span
                          className={ui.className("lead-detail-945", "v7ico call")}
                          data-native-key="lead-detail-945"
                        >
                          {ui.text("lead-detail-946", "📞")}
                        </span>
                        <div data-native-key="lead-detail-947">
                          <b data-native-key="lead-detail-948">
                            {ui.text("lead-detail-949", "Call · outgoing")}
                          </b>
                          {ui.text("lead-detail-950", " ")}
                          <span
                            className={ui.className("lead-detail-951", "muted")}
                            data-native-key="lead-detail-951"
                          >
                            {ui.text("lead-detail-952", "Spoke / replied")}
                          </span>
                          <div data-native-key="lead-detail-953">
                            {ui.text(
                              "lead-detail-954",
                              "called · 6 min — consumption confirmed 5 KL/day, 8 hrs; tyre oil at ₹58/L; stage → Qualified",
                            )}
                          </div>
                          <small
                            className={ui.className("lead-detail-955", "muted")}
                            data-native-key="lead-detail-955"
                          >
                            {ui.text("lead-detail-956", "24-Nov-2026 15:05 · Sneha")}
                          </small>
                        </div>
                      </div>
                    </div>
                    <div
                      className={ui.className("lead-detail-957", "v7cform")}
                      data-native-key="lead-detail-957"
                    >
                      <div
                        className={ui.className("lead-detail-958", "grid2")}
                        data-native-key="lead-detail-958"
                      >
                        <div
                          className={ui.className("lead-detail-959", "field")}
                          data-native-key="lead-detail-959"
                        >
                          <label data-native-key="lead-detail-960">
                            {ui.text("lead-detail-961", "Channel")}
                          </label>
                          <select
                            className={ui.className("lead-detail-962", "select v7ch")}
                            data-native-key="lead-detail-962"
                            value={ui.value("lead-detail-962", "Call")}
                            onChange={(event) => ui.change("lead-detail-962", event.target.value, event)}
                          >
                            <option data-native-key="lead-detail-963">
                              {ui.text("lead-detail-964", "Call")}
                            </option>
                            <option data-native-key="lead-detail-965">
                              {ui.text("lead-detail-966", "WhatsApp")}
                            </option>
                            <option data-native-key="lead-detail-967">
                              {ui.text("lead-detail-968", "Email")}
                            </option>
                            <option data-native-key="lead-detail-969">
                              {ui.text("lead-detail-970", "Meeting")}
                            </option>
                          </select>
                        </div>
                        <div
                          className={ui.className("lead-detail-971", "field")}
                          data-native-key="lead-detail-971"
                        >
                          <label data-native-key="lead-detail-972">
                            {ui.text("lead-detail-973", "Direction")}
                          </label>
                          <select
                            className={ui.className("lead-detail-974", "select v7dir")}
                            data-native-key="lead-detail-974"
                            value={ui.value("lead-detail-974", "Outgoing")}
                            onChange={(event) => ui.change("lead-detail-974", event.target.value, event)}
                          >
                            <option data-native-key="lead-detail-975">
                              {ui.text("lead-detail-976", "Outgoing")}
                            </option>
                            <option data-native-key="lead-detail-977">
                              {ui.text("lead-detail-978", "Incoming")}
                            </option>
                          </select>
                        </div>
                        <div
                          className={ui.className("lead-detail-979", "field")}
                          data-native-key="lead-detail-979"
                        >
                          <label data-native-key="lead-detail-980">
                            {ui.text("lead-detail-981", "When")}
                          </label>
                          <input
                            type={"datetime-local"}
                            className={ui.className("lead-detail-982", "input v7when")}
                            max={"2026-12-03T23:59"}
                            data-native-key="lead-detail-982"
                            value={ui.value("lead-detail-982", "")}
                            onChange={(event) => ui.change("lead-detail-982", event.target.value, event)}
                          />
                        </div>
                        <div
                          className={ui.className("lead-detail-983", "field")}
                          data-native-key="lead-detail-983"
                        >
                          <label data-native-key="lead-detail-984">
                            {ui.text("lead-detail-985", "Outcome")}
                          </label>
                          <select
                            className={ui.className("lead-detail-986", "select v7oc")}
                            data-native-key="lead-detail-986"
                            value={ui.value("lead-detail-986", "Spoke / replied")}
                            onChange={(event) => ui.change("lead-detail-986", event.target.value, event)}
                          >
                            <option data-native-key="lead-detail-987">
                              {ui.text("lead-detail-988", "Spoke / replied")}
                            </option>
                            <option data-native-key="lead-detail-989">
                              {ui.text("lead-detail-990", "No answer")}
                            </option>
                            <option data-native-key="lead-detail-991">
                              {ui.text("lead-detail-992", "Left a message")}
                            </option>
                            <option data-native-key="lead-detail-993">
                              {ui.text("lead-detail-994", "Sent document")}
                            </option>
                          </select>
                        </div>
                      </div>
                      <div
                        className={ui.className("lead-detail-995", "field")}
                        data-native-key="lead-detail-995"
                      >
                        <label data-native-key="lead-detail-996">
                          {ui.text("lead-detail-997", "What was said")}
                        </label>
                        <textarea
                          className={ui.className("lead-detail-998", "input v7sum")}
                          rows={"2"}
                          placeholder={
                            "e.g. Shared the revised quote on WhatsApp; Mahesh will confirm with accounts by Friday"
                          }
                          data-native-key="lead-detail-998"
                          value={ui.value("lead-detail-998", "")}
                          onChange={(event) => ui.change("lead-detail-998", event.target.value, event)}
                        ></textarea>
                      </div>
                      <div
                        className={ui.className("lead-detail-999", "v7files v7cfl")}
                        data-native-key="lead-detail-999"
                      ></div>
                      <div
                        className={ui.className("lead-detail-1000", "toolbar")}
                        data-native-key="lead-detail-1000"
                      >
                        <button
                          type={"button"}
                          className={ui.className("lead-detail-1001", "btn sm v7catt")}
                          data-native-key="lead-detail-1001"
                          onClick={(event) => ui.activate("lead-detail-1001", event)}
                        >
                          {ui.text("lead-detail-1002", "📎 Attach")}
                        </button>
                        <input
                          type={"file"}
                          multiple={true}
                          hidden={true}
                          className={ui.className("lead-detail-1003", "v7cfi")}
                          data-native-key="lead-detail-1003"
                          onChange={(event) => ui.file("lead-detail-1003", event.target.files)}
                        />
                        <span
                          className={ui.className("lead-detail-1004", "v7perm muted")}
                          data-native-key="lead-detail-1004"
                        >
                          {ui.text("lead-detail-1005", "You own this lead")}
                        </span>
                        <span style={{ flex: "1" }} data-native-key="lead-detail-1006"></span>
                        <button
                          type={"button"}
                          className={ui.className("lead-detail-1007", "btn primary sm v7log")}
                          data-native-key="lead-detail-1007"
                          onClick={(event) => ui.activate("lead-detail-1007", event)}
                        >
                          {ui.text("lead-detail-1008", "Log contact")}
                        </button>
                      </div>
                    </div>
                  </div>
                  {ui.text("lead-detail-1009", "\n    ")}
                </div>
                {ui.text("lead-detail-1010", "\n  ")}
              </div>
              {ui.text("lead-detail-1011", "\n")}
            </div>
          </div>
        </div>
        {ui.text("lead-detail-1012", "\n  ")}
        {ui.text("lead-detail-1014", "\n  \n")}
      </section>
    </div>
  );
}
