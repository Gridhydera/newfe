// Native JSX migrated from the supplied Grid design. No HTML parser or runtime scripts.
export default function LeadFormScreen({ ui }) {
  return (
    <div className="native-document native-outer" data-native-screen="lead-form">
      <section
        className={ui.className("lead-form-1", "mockup-section active")}
        id={"lead-form"}
        data-native-key="lead-form-1"
      >
        {ui.text("lead-form-2", "\n  \n  ")}
        <div className={ui.className("lead-form-3", "app-shell")} data-native-key="lead-form-3">
          <aside className={ui.className("lead-form-4", "app-side")} data-native-key="lead-form-4">
            {ui.text("lead-form-5", "\n  ")}
            <a
              className={ui.className("lead-form-6", "brand")}
              href={"#overview"}
              title={"Back to the overview"}
              data-native-key="lead-form-6"
              onClick={(event) => ui.activate("lead-form-6", event)}
            >
              <span
                className={ui.className("lead-form-7", "brand-logo")}
                role={"img"}
                aria-label={"Clear Energy"}
                data-native-key="lead-form-7"
                onClick={(event) => ui.activate("lead-form-7", event)}
              ></span>
            </a>
            {ui.text("lead-form-8", "\n  ")}
            <nav className={ui.className("lead-form-9", "app-nav")} data-native-key="lead-form-9">
              {ui.text("lead-form-10", "\n    ")}
              <div className={ui.className("lead-form-11", "nav-group")} data-native-key="lead-form-11">
                <a
                  className={ui.className("lead-form-12", "nav-item")}
                  href={"#today"}
                  data-v4tab={"today"}
                  title={"Opens web tab 21 · Today"}
                  data-native-key="lead-form-12"
                  onClick={(event) => ui.activate("lead-form-12", event)}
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
                    data-native-key="lead-form-13"
                  >
                    <circle cx={"12"} cy={"12"} r={"10"} data-native-key="lead-form-14"></circle>
                    <path d={"M12 6v6l4 2"} data-native-key="lead-form-15"></path>
                  </svg>
                  {ui.text("lead-form-16", "Today ")}
                  <span
                    className={ui.className("lead-form-17", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="lead-form-17"
                  >
                    {ui.text("lead-form-18", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("lead-form-19", "nav-item")}
                  href={"#dashboard"}
                  data-v4tab={"dashboard"}
                  title={"Opens web tab 22 · Dashboard"}
                  data-native-key="lead-form-19"
                  onClick={(event) => ui.activate("lead-form-19", event)}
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
                    data-native-key="lead-form-20"
                  >
                    <rect x={"3"} y={"3"} width={"7"} height={"7"} data-native-key="lead-form-21"></rect>
                    <rect x={"14"} y={"3"} width={"7"} height={"7"} data-native-key="lead-form-22"></rect>
                    <rect x={"3"} y={"14"} width={"7"} height={"7"} data-native-key="lead-form-23"></rect>
                    <rect x={"14"} y={"14"} width={"7"} height={"7"} data-native-key="lead-form-24"></rect>
                  </svg>
                  {ui.text("lead-form-25", "Dashboard ")}
                  <span
                    className={ui.className("lead-form-26", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="lead-form-26"
                  >
                    {ui.text("lead-form-27", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("lead-form-28", "nav-item")}
                  href={"#task-filters"}
                  data-v4tab={"task-filters"}
                  title={"Opens web tab 15 · Task filters"}
                  data-native-key="lead-form-28"
                  onClick={(event) => ui.activate("lead-form-28", event)}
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
                    data-native-key="lead-form-29"
                  >
                    <rect
                      x={"3"}
                      y={"3"}
                      width={"18"}
                      height={"18"}
                      rx={"2"}
                      data-native-key="lead-form-30"
                    ></rect>
                    <path d={"M9 11l2 2 4-4"} data-native-key="lead-form-31"></path>
                  </svg>
                  {ui.text("lead-form-32", "Tasks")}
                  <span
                    className={ui.className("lead-form-33", "cnt")}
                    data-v6cnt={"task-filters"}
                    data-native-key="lead-form-33"
                    onClick={(event) => ui.activate("lead-form-33", event)}
                  >
                    {ui.text("lead-form-34", "11")}
                  </span>
                </a>
                <a
                  className={ui.className("lead-form-35", "nav-item active")}
                  href={"#leads"}
                  data-v4tab={"leads"}
                  title={"Opens web tab 1 · Leads grid"}
                  data-native-key="lead-form-35"
                  onClick={(event) => ui.activate("lead-form-35", event)}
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
                    data-native-key="lead-form-36"
                  >
                    <path d={"M3 3v18h18M7 14l4-4 4 4 5-5"} data-native-key="lead-form-37"></path>
                  </svg>
                  {ui.text("lead-form-38", "Leads")}
                  <span
                    className={ui.className("lead-form-39", "cnt")}
                    data-v6cnt={"leads"}
                    data-native-key="lead-form-39"
                    onClick={(event) => ui.activate("lead-form-39", event)}
                  >
                    {ui.text("lead-form-40", "26")}
                  </span>
                </a>
                <a
                  className={ui.className("lead-form-41", "nav-item")}
                  href={"#vendors"}
                  data-v4tab={"vendors"}
                  title={"Opens web tab 4 · Vendors"}
                  data-native-key="lead-form-41"
                  onClick={(event) => ui.activate("lead-form-41", event)}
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
                    data-native-key="lead-form-42"
                  >
                    <path d={"M3 7h11v8H3zM14 10h4l3 3v2h-7z"} data-native-key="lead-form-43"></path>
                    <circle cx={"7"} cy={"17"} r={"2"} data-native-key="lead-form-44"></circle>
                    <circle cx={"17"} cy={"17"} r={"2"} data-native-key="lead-form-45"></circle>
                  </svg>
                  {ui.text("lead-form-46", "Vendors")}
                  <span
                    className={ui.className("lead-form-47", "cnt")}
                    data-v6cnt={"vendors"}
                    data-native-key="lead-form-47"
                    onClick={(event) => ui.activate("lead-form-47", event)}
                  >
                    {ui.text("lead-form-48", "11")}
                  </span>
                </a>
                <a
                  className={ui.className("lead-form-49", "nav-item")}
                  href={"#inventory"}
                  data-v4tab={"inventory"}
                  title={"Opens web tab 24 · Inventory"}
                  data-native-key="lead-form-49"
                  onClick={(event) => ui.activate("lead-form-49", event)}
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
                    data-native-key="lead-form-50"
                  >
                    <path d={"M21 8l-9-5-9 5v8l9 5 9-5z"} data-native-key="lead-form-51"></path>
                    <path d={"M3 8l9 5 9-5M12 13v8"} data-native-key="lead-form-52"></path>
                  </svg>
                  {ui.text("lead-form-53", "Inventory ")}
                  <span
                    className={ui.className("lead-form-54", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="lead-form-54"
                  >
                    {ui.text("lead-form-55", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("lead-form-56", "nav-item")}
                  href={"#people"}
                  data-v4tab={"people"}
                  title={"Opens web tab 23 · People"}
                  data-native-key="lead-form-56"
                  onClick={(event) => ui.activate("lead-form-56", event)}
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
                    data-native-key="lead-form-57"
                  >
                    <circle cx={"9"} cy={"7"} r={"4"} data-native-key="lead-form-58"></circle>
                    <path
                      d={"M2 21v-2a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v2"}
                      data-native-key="lead-form-59"
                    ></path>
                  </svg>
                  {ui.text("lead-form-60", "People ")}
                  <span
                    className={ui.className("lead-form-61", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="lead-form-61"
                  >
                    {ui.text("lead-form-62", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("lead-form-63", "nav-item")}
                  href={"#leave-appeals"}
                  data-v4tab={"leave-appeals"}
                  title={"Opens web tab 18 · Leave appeals"}
                  data-native-key="lead-form-63"
                  onClick={(event) => ui.activate("lead-form-63", event)}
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
                    data-native-key="lead-form-64"
                  >
                    <rect
                      x={"3"}
                      y={"5"}
                      width={"18"}
                      height={"16"}
                      rx={"2"}
                      data-native-key="lead-form-65"
                    ></rect>
                    <path d={"M3 10h18M8 3v4M16 3v4M9 15l2 2 4-4"} data-native-key="lead-form-66"></path>
                  </svg>
                  {ui.text("lead-form-67", "Leave ")}
                  <span
                    className={ui.className("lead-form-68", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="lead-form-68"
                  >
                    {ui.text("lead-form-69", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("lead-form-70", "nav-item")}
                  href={"#field-activity"}
                  data-v4tab={"field-activity"}
                  title={"Opens tab 13 · Field Activity"}
                  data-native-key="lead-form-70"
                  onClick={(event) => ui.activate("lead-form-70", event)}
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
                    data-native-key="lead-form-71"
                  >
                    <circle cx={"12"} cy={"10"} r={"3"} data-native-key="lead-form-72"></circle>
                    <path
                      d={"M12 2a8 8 0 0 0-8 8c0 6 8 12 8 12s8-6 8-12a8 8 0 0 0-8-8z"}
                      data-native-key="lead-form-73"
                    ></path>
                  </svg>
                  {ui.text("lead-form-74", "Field Activity")}
                </a>
                <a
                  className={ui.className("lead-form-75", "nav-item")}
                  href={"#announcements"}
                  data-v4tab={"announcements"}
                  title={"Opens web tab 19 · Announcements"}
                  data-native-key="lead-form-75"
                  onClick={(event) => ui.activate("lead-form-75", event)}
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
                    data-native-key="lead-form-76"
                  >
                    <path
                      d={
                        "M3 11v2a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1zM15 8.5a5 5 0 0 1 0 7M18 6a8.5 8.5 0 0 1 0 12"
                      }
                      data-native-key="lead-form-77"
                    ></path>
                  </svg>
                  {ui.text("lead-form-78", "Announcements ")}
                  <span
                    className={ui.className("lead-form-79", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="lead-form-79"
                  >
                    {ui.text("lead-form-80", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("lead-form-81", "nav-item")}
                  href={"#reports"}
                  data-v4tab={"reports"}
                  title={"Opens web tab 10 · Reports & analytics"}
                  data-native-key="lead-form-81"
                  onClick={(event) => ui.activate("lead-form-81", event)}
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
                    data-native-key="lead-form-82"
                  >
                    <path d={"M3 3v18h18"} data-native-key="lead-form-83"></path>
                    <rect x={"7"} y={"13"} width={"3"} height={"5"} data-native-key="lead-form-84"></rect>
                    <rect x={"12"} y={"9"} width={"3"} height={"9"} data-native-key="lead-form-85"></rect>
                    <rect x={"17"} y={"6"} width={"3"} height={"12"} data-native-key="lead-form-86"></rect>
                  </svg>
                  {ui.text("lead-form-87", "Reports")}
                </a>
              </div>
              {ui.text("lead-form-88", "\n    ")}
              <div className={ui.className("lead-form-89", "nav-group")} data-native-key="lead-form-89">
                <h6 data-native-key="lead-form-90">{ui.text("lead-form-91", "Admin")}</h6>
                <a
                  className={ui.className("lead-form-92", "nav-item")}
                  href={"#priority"}
                  data-v4tab={"priority"}
                  title={"Opens web tab 9 · Priority parameters"}
                  data-native-key="lead-form-92"
                  onClick={(event) => ui.activate("lead-form-92", event)}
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
                    data-native-key="lead-form-93"
                  >
                    <path
                      d={"M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"}
                      data-native-key="lead-form-94"
                    ></path>
                  </svg>
                  {ui.text("lead-form-95", "Priority parameters")}
                </a>
                <a
                  className={ui.className("lead-form-96", "nav-item")}
                  href={"#masters"}
                  data-v4tab={"masters"}
                  title={"Opens web tab 11 · Masters"}
                  data-native-key="lead-form-96"
                  onClick={(event) => ui.activate("lead-form-96", event)}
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
                    data-native-key="lead-form-97"
                  >
                    <ellipse cx={"12"} cy={"5"} rx={"8"} ry={"3"} data-native-key="lead-form-98"></ellipse>
                    <path
                      d={"M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"}
                      data-native-key="lead-form-99"
                    ></path>
                  </svg>
                  {ui.text("lead-form-100", "Masters")}
                  <span
                    className={ui.className("lead-form-101", "cnt v10cnt")}
                    title={"2 new items waiting for approval"}
                    data-native-key="lead-form-101"
                  >
                    {ui.text("lead-form-102", "2")}
                  </span>
                </a>
                <a
                  className={ui.className("lead-form-103", "nav-item")}
                  href={"#reporting-timings"}
                  data-v4tab={"reporting-timings:roles"}
                  title={"Opens web tab 20 · Settings › Roles & permissions"}
                  data-native-key="lead-form-103"
                  onClick={(event) => ui.activate("lead-form-103", event)}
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
                    data-native-key="lead-form-104"
                  >
                    <path
                      d={"M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"}
                      data-native-key="lead-form-105"
                    ></path>
                    <path d={"M9 12l2 2 4-4"} data-native-key="lead-form-106"></path>
                  </svg>
                  {ui.text("lead-form-107", "Users & permissions")}
                </a>
                <a
                  className={ui.className("lead-form-108", "nav-item")}
                  href={"#reporting-timings"}
                  data-v4tab={"reporting-timings:offices"}
                  title={"Opens web tab 20 · Settings › Offices"}
                  data-native-key="lead-form-108"
                  onClick={(event) => ui.activate("lead-form-108", event)}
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
                    data-native-key="lead-form-109"
                  >
                    <path
                      d={"M4 21V5l8-3v19M12 8h8v13M2 21h20M8 9h.01M8 13h.01M8 17h.01M16 12h.01M16 16h.01"}
                      data-native-key="lead-form-110"
                    ></path>
                  </svg>
                  {ui.text("lead-form-111", "Offices")}
                </a>
                <a
                  className={ui.className("lead-form-112", "nav-item")}
                  href={"#system-activity"}
                  data-v4tab={"system-activity"}
                  title={"Opens web tab 14 · System Activity"}
                  data-native-key="lead-form-112"
                  onClick={(event) => ui.activate("lead-form-112", event)}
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
                    data-native-key="lead-form-113"
                  >
                    <path d={"M3 12h4l3-8 4 16 3-8h4"} data-native-key="lead-form-114"></path>
                  </svg>
                  {ui.text("lead-form-115", "System activity ")}
                  <span
                    className={ui.className("lead-form-116", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="lead-form-116"
                  >
                    {ui.text("lead-form-117", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("lead-form-118", "nav-item")}
                  href={"#reporting-timings"}
                  data-v4tab={"reporting-timings:timings"}
                  title={"Opens web tab 20 · Settings › Reporting timings"}
                  data-native-key="lead-form-118"
                  onClick={(event) => ui.activate("lead-form-118", event)}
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
                    data-native-key="lead-form-119"
                  >
                    <circle cx={"12"} cy={"13"} r={"8"} data-native-key="lead-form-120"></circle>
                    <path d={"M12 9v4l2 2M10 2h4"} data-native-key="lead-form-121"></path>
                  </svg>
                  {ui.text("lead-form-122", "Reporting timings ")}
                  <span
                    className={ui.className("lead-form-123", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="lead-form-123"
                  >
                    {ui.text("lead-form-124", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("lead-form-125", "nav-item")}
                  href={"#reporting-timings"}
                  data-v4tab={"reporting-timings:general"}
                  title={"Opens web tab 20 · Settings › General"}
                  data-native-key="lead-form-125"
                  onClick={(event) => ui.activate("lead-form-125", event)}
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
                    data-native-key="lead-form-126"
                  >
                    <circle cx={"12"} cy={"12"} r={"3"} data-native-key="lead-form-127"></circle>
                    <path
                      d={
                        "M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1 7 17M17 7l2.1-2.1"
                      }
                      data-native-key="lead-form-128"
                    ></path>
                  </svg>
                  {ui.text("lead-form-129", "Settings")}
                </a>
                <a
                  className={ui.className("lead-form-130", "nav-item")}
                  href={"#task-filters"}
                  data-v4tab={"task-filters:trash"}
                  title={"Opens web tab 15 · Admin › Trash"}
                  data-native-key="lead-form-130"
                  onClick={(event) => ui.activate("lead-form-130", event)}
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
                    data-native-key="lead-form-131"
                  >
                    <path
                      d={"M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14M10 11v6M14 11v6"}
                      data-native-key="lead-form-132"
                    ></path>
                  </svg>
                  {ui.text("lead-form-133", "Trash ")}
                  <span
                    className={ui.className("lead-form-134", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="lead-form-134"
                  >
                    {ui.text("lead-form-135", "new")}
                  </span>
                </a>
              </div>
              {ui.text("lead-form-136", "\n  ")}
            </nav>
            {ui.text("lead-form-137", "\n  ")}
            <div
              className={ui.className("lead-form-138", "side-foot v5me")}
              role={"button"}
              tabIndex={"0"}
              aria-haspopup={"menu"}
              title={"Account · profile, help, sign out"}
              data-native-key="lead-form-138"
              onClick={(event) => ui.account(event)}
            >
              <div className={ui.className("lead-form-139", "avatar")} data-native-key="lead-form-139">
                {ui.identity("initials")}
              </div>
              <div data-native-key="lead-form-141">
                <div className={ui.className("lead-form-142", "ws-name")} data-native-key="lead-form-142">
                  {ui.identity("name")}
                </div>
                <div className={ui.className("lead-form-144", "ws-meta")} data-native-key="lead-form-144">
                  {ui.identity("meta")}
                </div>
              </div>
            </div>
            {ui.text("lead-form-146", "\n")}
          </aside>
          <div className={ui.className("lead-form-147", "app-main")} data-native-key="lead-form-147">
            <div className={ui.className("lead-form-148", "topbar")} data-native-key="lead-form-148">
              <div data-native-key="lead-form-149">
                <div className={ui.className("lead-form-150", "crumb")} data-native-key="lead-form-150">
                  <a
                    href={"#today"}
                    className={ui.className("lead-form-151", "v7cl")}
                    data-native-key="lead-form-151"
                    onClick={(event) => ui.activate("lead-form-151", event)}
                  >
                    {ui.text("lead-form-152", "Workspace")}
                  </a>
                  {ui.text("lead-form-153", " ")}
                  <i className={ui.className("lead-form-154", "v7cs")} data-native-key="lead-form-154">
                    {ui.text("lead-form-155", "›")}
                  </i>
                  {ui.text("lead-form-156", " ")}
                  <a
                    href={"#leads"}
                    className={ui.className("lead-form-157", "v7cl")}
                    data-native-key="lead-form-157"
                    onClick={(event) => ui.activate("lead-form-157", event)}
                  >
                    {ui.text("lead-form-158", "Leads")}
                  </a>
                  {ui.text("lead-form-159", " ")}
                  <i className={ui.className("lead-form-160", "v7cs")} data-native-key="lead-form-160">
                    {ui.text("lead-form-161", "›")}
                  </i>
                  {ui.text("lead-form-162", " ")}
                  <b data-native-key="lead-form-163">
                    {ui.text("lead-form-164", "Vintage Coffee and Beverages Ltd")}
                  </b>
                </div>
                <h1 data-native-key="lead-form-165">{ui.heading("lead-form-166", "Edit lead")}</h1>
              </div>
              <span
                className={ui.className("lead-form-167", "pill stage")}
                style={{ marginLeft: "12px" }}
                data-native-key="lead-form-167"
              >
                {ui.text("lead-form-168", "Qualified")}
              </span>
              <span className={ui.className("lead-form-169", "pill warm")} data-native-key="lead-form-169">
                {ui.text("lead-form-170", "Medium · 66")}
              </span>
              <div
                className={ui.className("lead-form-171", "cmdk")}
                role={"button"}
                tabIndex={"0"}
                title={"Search · ⌘K"}
                data-native-key="lead-form-171"
                onClick={(event) => ui.activate("lead-form-171", event)}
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
                  data-native-key="lead-form-172"
                >
                  <circle cx={"11"} cy={"11"} r={"7"} data-native-key="lead-form-173"></circle>
                  <path d={"M20 20l-3.5-3.5"} data-native-key="lead-form-174"></path>
                </svg>
                {ui.text("lead-form-175", " Search leads, tasks, vendors… ")}
                <kbd data-native-key="lead-form-176">{ui.text("lead-form-177", "⌘K")}</kbd>
              </div>
            </div>
            {ui.text("lead-form-178", "\n")}
            <div className={ui.className("lead-form-179", "content")} data-native-key="lead-form-179">
              {ui.text("lead-form-180", "\n")}
              <div className={ui.className("lead-form-181", "form-layout")} data-native-key="lead-form-181">
                {ui.text("lead-form-182", "\n  ")}
                <div className={ui.className("lead-form-183", "stack")} data-native-key="lead-form-183">
                  <div
                    className={ui.className("lead-form-184", "card v11box")}
                    data-native-key="lead-form-184"
                  >
                    <h3
                      className={ui.className("lead-form-185", "v11h")}
                      aria-expanded={"true"}
                      tabIndex={"0"}
                      data-native-key="lead-form-185"
                      onClick={(event) => ui.fold("lead-form-185", event)}
                    >
                      {ui.text("lead-form-186", "Lead type ")}
                      <small data-native-key="lead-form-187">
                        {ui.text("lead-form-188", "decides which sections the form shows")}
                      </small>
                      <button
                        type={"button"}
                        className={ui.className("lead-form-189", "v11chev")}
                        aria-label={"Fold or open this box"}
                        tabIndex={"-1"}
                        data-native-key="lead-form-189"
                        onClick={(event) => ui.activate("lead-form-189", event)}
                      ></button>
                    </h3>
                    <div
                      className={ui.className("lead-form-190", "v12type")}
                      role={"group"}
                      aria-label={"Lead type"}
                      data-native-key="lead-form-190"
                      onClick={(event) => ui.activate("lead-form-190", event)}
                    >
                      <button
                        type={"button"}
                        data-m={"ind"}
                        className={ui.className("lead-form-191", "on")}
                        aria-pressed={"true"}
                        data-native-key="lead-form-191"
                        onClick={(event) => ui.activate("lead-form-191", event)}
                      >
                        <b data-native-key="lead-form-192">{ui.text("lead-form-193", "Industrial")}</b>
                        <span data-native-key="lead-form-194">
                          {ui.text(
                            "lead-form-195",
                            "LPG conversion of a plant — fuel, equipment, consumption, estimate",
                          )}
                        </span>
                      </button>
                      <button
                        type={"button"}
                        data-m={"retail"}
                        aria-pressed={"false"}
                        data-native-key="lead-form-196"
                        onClick={(event) => ui.activate("lead-form-196", event)}
                      >
                        <b data-native-key="lead-form-197">{ui.text("lead-form-198", "Retail Business")}</b>
                        <span data-native-key="lead-form-199">
                          {ui.text(
                            "lead-form-200",
                            "Cylinders for hotels, restaurants, canteens, hostels, hospitals",
                          )}
                        </span>
                      </button>
                      <button
                        type={"button"}
                        data-m={"teaas"}
                        aria-pressed={"false"}
                        data-native-key="lead-form-201"
                        onClick={(event) => ui.activate("lead-form-201", event)}
                      >
                        <b data-native-key="lead-form-202">{ui.text("lead-form-203", "SAAS / TEaaS")}</b>
                        <span data-native-key="lead-form-204">
                          {ui.text(
                            "lead-form-205",
                            "We run the boiler or heater and bill steam or heat by tariff",
                          )}
                        </span>
                      </button>
                    </div>
                    <div
                      className={ui.className("lead-form-206", "grid3")}
                      style={{ marginTop: "12px" }}
                      data-native-key="lead-form-206"
                    >
                      <div className={ui.className("lead-form-207", "field")} data-native-key="lead-form-207">
                        <label htmlFor={"v12src"} data-native-key="lead-form-208">
                          {ui.text("lead-form-209", "Lead source ")}
                          <span
                            className={ui.className("lead-form-210", "req")}
                            data-native-key="lead-form-210"
                          >
                            {ui.text("lead-form-211", "*")}
                          </span>
                        </label>
                        <select
                          className={ui.className("lead-form-212", "select")}
                          id={"v12src"}
                          data-native-key="lead-form-212"
                          value={ui.value("lead-form-212", "")}
                          onChange={(event) => ui.change("lead-form-212", event.target.value, event)}
                        >
                          <option data-native-key="lead-form-213">
                            {ui.text("lead-form-214", "Pick where the lead came from")}
                          </option>
                          <option data-native-key="lead-form-215">
                            {ui.text("lead-form-216", "Tender / award list")}
                          </option>
                          <option data-native-key="lead-form-217">
                            {ui.text("lead-form-218", "Referral")}
                          </option>
                          <option data-native-key="lead-form-219">
                            {ui.text("lead-form-220", "Cold outreach")}
                          </option>
                          <option data-native-key="lead-form-221">
                            {ui.text("lead-form-222", "Website / inbound")}
                          </option>
                          <option data-native-key="lead-form-223">{ui.text("lead-form-224", "Other")}</option>
                        </select>
                      </div>
                    </div>
                  </div>
                  {ui.text("lead-form-225", "\n    ")}
                  <div
                    className={ui.className("lead-form-226", "card v11box")}
                    data-native-key="lead-form-226"
                  >
                    <h3
                      className={ui.className("lead-form-227", "v11h")}
                      aria-expanded={"true"}
                      tabIndex={"0"}
                      data-native-key="lead-form-227"
                      onClick={(event) => ui.fold("lead-form-227", event)}
                    >
                      {ui.text("lead-form-228", "Company & contact")}
                      <button
                        type={"button"}
                        className={ui.className("lead-form-229", "v11chev")}
                        aria-label={"Fold or open this box"}
                        tabIndex={"-1"}
                        data-native-key="lead-form-229"
                        onClick={(event) => ui.activate("lead-form-229", event)}
                      ></button>
                    </h3>
                    <div className={ui.className("lead-form-230", "grid2")} data-native-key="lead-form-230">
                      {ui.text("lead-form-231", "\n      ")}
                      <div
                        className={ui.className("lead-form-232", "field wide")}
                        data-native-key="lead-form-232"
                      >
                        <label data-native-key="lead-form-233">
                          {ui.text("lead-form-234", "Company ")}
                          <span
                            className={ui.className("lead-form-235", "req")}
                            data-native-key="lead-form-235"
                          >
                            {ui.text("lead-form-236", "*")}
                          </span>
                        </label>
                        <input
                          className={ui.className("lead-form-237", "input")}
                          data-native-key="lead-form-237"
                          value={ui.value("lead-form-237", "Vintage Coffee and Beverages Ltd")}
                          onChange={(event) => ui.change("lead-form-237", event.target.value, event)}
                        />
                      </div>
                      {ui.text("lead-form-238", "\n      ")}
                      <div className={ui.className("lead-form-239", "field")} data-native-key="lead-form-239">
                        <label data-native-key="lead-form-240">
                          {ui.text("lead-form-241", "Plant type (industry)")}
                          <span
                            className={ui.className("lead-form-242", "mk")}
                            data-native-key="lead-form-242"
                          >
                            {ui.text("lead-form-243", "9")}
                          </span>
                        </label>
                        <select
                          className={ui.className("lead-form-244", "select")}
                          id={"plantSel"}
                          data-other={"1"}
                          data-native-key="lead-form-244"
                          value={ui.value("lead-form-244", "Agro processing (rice, spices, tea, seeds)")}
                          onChange={(event) => ui.change("lead-form-244", event.target.value, event)}
                        >
                          <optgroup label={"Plant types"} data-native-key="lead-form-245">
                            <option data-native-key="lead-form-246">
                              {ui.text("lead-form-247", "Asphalt / hot mix plants")}
                            </option>
                            <option data-native-key="lead-form-248">
                              {ui.text("lead-form-249", "Hot-dip galvanizing")}
                            </option>
                            <option data-native-key="lead-form-250">
                              {ui.text("lead-form-251", "Pharma & bulk drugs")}
                            </option>
                            <option data-native-key="lead-form-252">
                              {ui.text("lead-form-253", "Food processing")}
                            </option>
                            <option data-native-key="lead-form-254">
                              {ui.text("lead-form-255", "Bakery & biscuits")}
                            </option>
                            <option data-native-key="lead-form-256">
                              {ui.text("lead-form-257", "Dairy")}
                            </option>
                            <option data-native-key="lead-form-258">
                              {ui.text("lead-form-259", "Edible oil refinery / solvent extraction")}
                            </option>
                            <option data-native-key="lead-form-260">
                              {ui.text("lead-form-261", "Textiles, dyeing & processing")}
                            </option>
                            <option data-native-key="lead-form-262">
                              {ui.text("lead-form-263", "Chemicals, dyes & paints")}
                            </option>
                            <option data-native-key="lead-form-264">
                              {ui.text("lead-form-265", "Powder coating & paint shops")}
                            </option>
                            <option data-native-key="lead-form-266">
                              {ui.text("lead-form-267", "Forging & heat treatment")}
                            </option>
                            <option data-native-key="lead-form-268">
                              {ui.text("lead-form-269", "Foundry")}
                            </option>
                            <option data-native-key="lead-form-270">
                              {ui.text("lead-form-271", "Steel re-rolling mills")}
                            </option>
                            <option data-native-key="lead-form-272">
                              {ui.text("lead-form-273", "Aluminium & non-ferrous")}
                            </option>
                            <option data-native-key="lead-form-274">
                              {ui.text("lead-form-275", "Ceramics, tiles & sanitaryware")}
                            </option>
                            <option data-native-key="lead-form-276">
                              {ui.text("lead-form-277", "Glass")}
                            </option>
                            <option data-native-key="lead-form-278">
                              {ui.text("lead-form-279", "Rubber & tyre")}
                            </option>
                            <option data-native-key="lead-form-280">
                              {ui.text("lead-form-281", "Paper & corrugated packaging")}
                            </option>
                            <option data-native-key="lead-form-282">
                              {ui.text("lead-form-283", "Distillery & brewery")}
                            </option>
                            <option data-native-key="lead-form-284">
                              {ui.text("lead-form-285", "Hotels, hospitals & laundries")}
                            </option>
                            <option data-native-key="lead-form-286">
                              {ui.text("lead-form-287", "Agro processing (rice, spices, tea, seeds)")}
                            </option>
                            <option data-native-key="lead-form-288">
                              {ui.text("lead-form-289", "Plastics & PVC")}
                            </option>
                          </optgroup>
                          <optgroup label={"Other"} data-native-key="lead-form-290">
                            <option data-native-key="lead-form-291">
                              {ui.text("lead-form-292", "Other — write the name below")}
                            </option>
                          </optgroup>
                          <optgroup
                            label={"More plant types (Admin-enabled)"}
                            data-native-key="lead-form-293"
                          >
                            <option data-native-key="lead-form-294">
                              {ui.text("lead-form-295", "Bitumen emulsion / modified bitumen")}
                            </option>
                            <option data-native-key="lead-form-296">
                              {ui.text("lead-form-297", "Ready-mix concrete / aggregate & sand drying")}
                            </option>
                            <option data-native-key="lead-form-298">
                              {ui.text("lead-form-299", "Precast concrete / AAC blocks")}
                            </option>
                            <option data-native-key="lead-form-300">
                              {ui.text("lead-form-301", "Cement & lime (mini kilns)")}
                            </option>
                            <option data-native-key="lead-form-302">
                              {ui.text("lead-form-303", "Wire drawing & annealing")}
                            </option>
                            <option data-native-key="lead-form-304">
                              {ui.text("lead-form-305", "Steel pipe & tube")}
                            </option>
                            <option data-native-key="lead-form-306">
                              {ui.text("lead-form-307", "Lead / zinc / battery recycling")}
                            </option>
                            <option data-native-key="lead-form-308">
                              {ui.text("lead-form-309", "Auto components")}
                            </option>
                            <option data-native-key="lead-form-310">
                              {ui.text("lead-form-311", "Electroplating / anodising")}
                            </option>
                            <option data-native-key="lead-form-312">
                              {ui.text("lead-form-313", "Agrochemicals & fertilisers")}
                            </option>
                            <option data-native-key="lead-form-314">
                              {ui.text("lead-form-315", "Resins, adhesives & polymers")}
                            </option>
                            <option data-native-key="lead-form-316">
                              {ui.text("lead-form-317", "Soap, detergent & cosmetics")}
                            </option>
                            <option data-native-key="lead-form-318">
                              {ui.text("lead-form-319", "Lubricants & grease blending")}
                            </option>
                            <option data-native-key="lead-form-320">
                              {ui.text("lead-form-321", "Solvent recovery / incineration")}
                            </option>
                            <option data-native-key="lead-form-322">
                              {ui.text("lead-form-323", "Snacks, namkeen & noodles")}
                            </option>
                            <option data-native-key="lead-form-324">
                              {ui.text("lead-form-325", "Beverages & bottling")}
                            </option>
                            <option data-native-key="lead-form-326">
                              {ui.text("lead-form-327", "Sugar & jaggery")}
                            </option>
                            <option data-native-key="lead-form-328">
                              {ui.text("lead-form-329", "Cashew & nut processing")}
                            </option>
                            <option data-native-key="lead-form-330">
                              {ui.text("lead-form-331", "Feed mills (cattle / poultry / aqua)")}
                            </option>
                            <option data-native-key="lead-form-332">
                              {ui.text("lead-form-333", "Seafood, meat & poultry processing")}
                            </option>
                            <option data-native-key="lead-form-334">
                              {ui.text("lead-form-335", "Tobacco curing")}
                            </option>
                            <option data-native-key="lead-form-336">
                              {ui.text("lead-form-337", "Cold storage / ice plants (absorption)")}
                            </option>
                            <option data-native-key="lead-form-338">
                              {ui.text("lead-form-339", "Spinning & weaving (sizing)")}
                            </option>
                            <option data-native-key="lead-form-340">
                              {ui.text("lead-form-341", "Garment laundry & finishing")}
                            </option>
                            <option data-native-key="lead-form-342">
                              {ui.text("lead-form-343", "Leather tanning & finishing")}
                            </option>
                            <option data-native-key="lead-form-344">
                              {ui.text("lead-form-345", "Printing & lamination")}
                            </option>
                            <option data-native-key="lead-form-346">
                              {ui.text("lead-form-347", "Refractory & insulation")}
                            </option>
                            <option data-native-key="lead-form-348">
                              {ui.text("lead-form-349", "Enamel, frit & glaze")}
                            </option>
                            <option data-native-key="lead-form-350">
                              {ui.text("lead-form-351", "FRP & composites")}
                            </option>
                            <option data-native-key="lead-form-352">
                              {ui.text("lead-form-353", "Foam, mattress & coir")}
                            </option>
                            <option data-native-key="lead-form-354">
                              {ui.text("lead-form-355", "Plywood, timber & MDF")}
                            </option>
                            <option data-native-key="lead-form-356">
                              {ui.text("lead-form-357", "Match, agarbatti & candles")}
                            </option>
                            <option data-native-key="lead-form-358">
                              {ui.text("lead-form-359", "Crematoria")}
                            </option>
                            <option data-native-key="lead-form-360">
                              {ui.text("lead-form-361", "Laboratories & R&D")}
                            </option>
                            <option data-native-key="lead-form-362">
                              {ui.text("lead-form-363", "DG-set / captive power")}
                            </option>
                            <option data-native-key="lead-form-364">
                              {ui.text("lead-form-365", "Captive steam / hot-water utility")}
                            </option>
                            <option data-native-key="lead-form-366">
                              {ui.text("lead-form-367", "Cooling via absorption chiller")}
                            </option>
                          </optgroup>
                        </select>
                      </div>
                      {ui.text("lead-form-368", "\n      ")}
                      <div className={ui.className("lead-form-369", "field")} data-native-key="lead-form-369">
                        <label data-native-key="lead-form-370">
                          {ui.text("lead-form-371", "If Other — name of the plant type")}
                        </label>
                        <input
                          className={ui.className("lead-form-372", "input other-input")}
                          data-for={"plantSel"}
                          placeholder={"Write the plant type / industry"}
                          disabled={ui.disabled("lead-form-372", true)}
                          data-native-key="lead-form-372"
                          value={ui.value("lead-form-372", "")}
                          onChange={(event) => ui.change("lead-form-372", event.target.value, event)}
                        />
                      </div>
                      {ui.text("lead-form-373", "\n      ")}
                      <div className={ui.className("lead-form-374", "field")} data-native-key="lead-form-374">
                        <label data-native-key="lead-form-375">{ui.text("lead-form-376", "GSTIN")}</label>
                        <input
                          className={ui.className("lead-form-377", "input mono")}
                          data-native-key="lead-form-377"
                          value={ui.value("lead-form-377", "36AABCV1234A1Z5")}
                          onChange={(event) => ui.change("lead-form-377", event.target.value, event)}
                        />
                        <span className={ui.className("lead-form-378", "ok")} data-native-key="lead-form-378">
                          {ui.text("lead-form-379", "✓ 15 characters, check digit valid")}
                          <span
                            className={ui.className("lead-form-380", "mk")}
                            data-native-key="lead-form-380"
                          >
                            {ui.text("lead-form-381", "6")}
                          </span>
                        </span>
                      </div>
                      {ui.text("lead-form-382", "\n      ")}
                      <div className={ui.className("lead-form-383", "field")} data-native-key="lead-form-383">
                        <label data-native-key="lead-form-384">
                          {ui.text("lead-form-385", "City / Location")}
                        </label>
                        <input
                          className={ui.className("lead-form-386", "input")}
                          data-native-key="lead-form-386"
                          value={ui.value("lead-form-386", "Mahabubnagar")}
                          onChange={(event) => ui.change("lead-form-386", event.target.value, event)}
                        />
                      </div>
                      {ui.text("lead-form-387", "\n      ")}
                      <div
                        className={ui.className("lead-form-388", "field wide")}
                        data-native-key="lead-form-388"
                      >
                        <label data-native-key="lead-form-389">
                          {ui.text("lead-form-390", "Site location — used for check-in ")}
                          <span
                            className={ui.className("lead-form-391", "muted")}
                            data-native-key="lead-form-391"
                          >
                            {ui.text("lead-form-392", "· pin on Google Maps")}
                          </span>
                          <span
                            className={ui.className("lead-form-393", "mk")}
                            data-native-key="lead-form-393"
                          >
                            {ui.text("lead-form-394", "12")}
                          </span>
                        </label>
                        <div
                          className={ui.className("lead-form-395", "eqadd")}
                          data-native-key="lead-form-395"
                        >
                          <input
                            className={ui.className("lead-form-396", "input mono")}
                            id={"siteLL"}
                            readOnly={true}
                            data-native-key="lead-form-396"
                            value={ui.value("lead-form-396", "16.7488, 77.9855")}
                            onChange={(event) => ui.change("lead-form-396", event.target.value, event)}
                          />
                          <button
                            type={"button"}
                            className={ui.className("lead-form-397", "btn sm")}
                            id={"siteUse"}
                            data-native-key="lead-form-397"
                            onClick={(event) => ui.activate("lead-form-397", event)}
                          >
                            {ui.text("lead-form-398", "📍 Use my current location")}
                          </button>
                          <button
                            type={"button"}
                            className={ui.className("lead-form-399", "btn sm")}
                            id={"sitePin"}
                            data-native-key="lead-form-399"
                            onClick={(event) => ui.activate("lead-form-399", event)}
                          >
                            {ui.text("lead-form-400", "Pin on map")}
                          </button>
                        </div>
                        <span
                          className={ui.className("lead-form-401", "hint")}
                          id={"siteHint"}
                          data-native-key="lead-form-401"
                        >
                          {ui.text(
                            "lead-form-402",
                            "Pin set · visits are checked against this point (200 m radius)",
                          )}
                        </span>
                      </div>
                      {ui.text("lead-form-403", "\n      ")}
                      <div className={ui.className("lead-form-404", "field")} data-native-key="lead-form-404">
                        <label data-native-key="lead-form-405">{ui.text("lead-form-406", "State")}</label>
                        <input
                          className={ui.className("lead-form-407", "input")}
                          data-native-key="lead-form-407"
                          value={ui.value("lead-form-407", "Telangana")}
                          onChange={(event) => ui.change("lead-form-407", event.target.value, event)}
                        />
                      </div>
                      {ui.text("lead-form-408", "\n      ")}
                      <div className={ui.className("lead-form-409", "field")} data-native-key="lead-form-409">
                        <label data-native-key="lead-form-410">
                          {ui.text("lead-form-411", "Contact person")}
                        </label>
                        <input
                          className={ui.className("lead-form-412", "input")}
                          data-native-key="lead-form-412"
                          value={ui.value("lead-form-412", "Plant head (name to confirm)")}
                          onChange={(event) => ui.change("lead-form-412", event.target.value, event)}
                        />
                      </div>
                      {ui.text("lead-form-413", "\n      ")}
                      <div className={ui.className("lead-form-414", "field")} data-native-key="lead-form-414">
                        <label data-native-key="lead-form-415">
                          {ui.text("lead-form-416", "Designation")}
                        </label>
                        <input
                          className={ui.className("lead-form-417", "input")}
                          data-native-key="lead-form-417"
                          value={ui.value("lead-form-417", "Plant Head")}
                          onChange={(event) => ui.change("lead-form-417", event.target.value, event)}
                        />
                        <span
                          className={ui.className("lead-form-418", "hint")}
                          data-native-key="lead-form-418"
                        >
                          {ui.text(
                            "lead-form-419",
                            "Decision-maker titles (MD, Director, Owner, GM, Plant Head…) add 8 score points",
                          )}
                        </span>
                      </div>
                      {ui.text("lead-form-420", "\n      ")}
                      <div className={ui.className("lead-form-421", "field")} data-native-key="lead-form-421">
                        <label data-native-key="lead-form-422">
                          {ui.text("lead-form-423", "Phone / Mobile")}
                        </label>
                        <input
                          className={ui.className("lead-form-424", "input mono")}
                          data-native-key="lead-form-424"
                          value={ui.value("lead-form-424", "+91 98XXX XXXXX")}
                          onChange={(event) => ui.change("lead-form-424", event.target.value, event)}
                        />
                      </div>
                      {ui.text("lead-form-425", "\n      ")}
                      <div className={ui.className("lead-form-426", "field")} data-native-key="lead-form-426">
                        <label data-native-key="lead-form-427">{ui.text("lead-form-428", "Email")}</label>
                        <input
                          className={ui.className("lead-form-429", "input")}
                          data-native-key="lead-form-429"
                          value={ui.value("lead-form-429", "plant@vintagecoffee…")}
                          onChange={(event) => ui.change("lead-form-429", event.target.value, event)}
                        />
                      </div>
                      {ui.text("lead-form-430", "\n      ")}
                      <div className={ui.className("lead-form-431", "field")} data-native-key="lead-form-431">
                        <label data-native-key="lead-form-432">
                          {ui.text("lead-form-433", "Owner (sales engineer)")}
                        </label>
                        <select
                          className={ui.className("lead-form-434", "select")}
                          data-native-key="lead-form-434"
                          value={ui.value("lead-form-434", "Sneha Verma")}
                          onChange={(event) => ui.change("lead-form-434", event.target.value, event)}
                        >
                          <option data-native-key="lead-form-435">
                            {ui.text("lead-form-436", "Sneha Verma")}
                          </option>
                        </select>
                        <span className={ui.className("lead-form-437", "mk")} data-native-key="lead-form-437">
                          {ui.text("lead-form-438", "7")}
                        </span>
                      </div>
                      {ui.text("lead-form-439", "\n    ")}
                    </div>
                  </div>
                  {ui.text("lead-form-440", "\n\n    ")}
                  <div
                    className={ui.className("lead-form-441", "card v11box")}
                    hidden={true}
                    data-native-key="lead-form-441"
                  >
                    <h3
                      className={ui.className("lead-form-442", "v11h")}
                      aria-expanded={"true"}
                      tabIndex={"0"}
                      data-native-key="lead-form-442"
                      onClick={(event) => ui.fold("lead-form-442", event)}
                    >
                      {ui.text("lead-form-443", "Retail details ")}
                      <small data-native-key="lead-form-444">
                        {ui.text("lead-form-445", "one line per brand and cylinder type")}
                      </small>
                      <button
                        type={"button"}
                        className={ui.className("lead-form-446", "v11chev")}
                        aria-label={"Fold or open this box"}
                        tabIndex={"-1"}
                        data-native-key="lead-form-446"
                        onClick={(event) => ui.activate("lead-form-446", event)}
                      ></button>
                    </h3>
                    <div className={ui.className("lead-form-447", "grid3")} data-native-key="lead-form-447">
                      <div className={ui.className("lead-form-448", "field")} data-native-key="lead-form-448">
                        <label data-native-key="lead-form-449">
                          {ui.text("lead-form-450", "Business type ")}
                          <span
                            className={ui.className("lead-form-451", "req")}
                            data-native-key="lead-form-451"
                          >
                            {ui.text("lead-form-452", "*")}
                          </span>
                        </label>
                        <select
                          className={ui.className("lead-form-453", "select")}
                          id={"v12biz"}
                          data-native-key="lead-form-453"
                          value={ui.value("lead-form-453", "Hotel")}
                          onChange={(event) => ui.change("lead-form-453", event.target.value, event)}
                        >
                          <option data-native-key="lead-form-454">{ui.text("lead-form-455", "Hotel")}</option>
                          <option data-native-key="lead-form-456">
                            {ui.text("lead-form-457", "Restaurant")}
                          </option>
                          <option data-native-key="lead-form-458">{ui.text("lead-form-459", "Dhaba")}</option>
                          <option data-native-key="lead-form-460">
                            {ui.text("lead-form-461", "Tiffin centre")}
                          </option>
                          <option data-native-key="lead-form-462">
                            {ui.text("lead-form-463", "Bakery")}
                          </option>
                          <option data-native-key="lead-form-464">
                            {ui.text("lead-form-465", "Sweet shop")}
                          </option>
                          <option data-native-key="lead-form-466">
                            {ui.text("lead-form-467", "Hostel")}
                          </option>
                          <option data-native-key="lead-form-468">
                            {ui.text("lead-form-469", "Hospital")}
                          </option>
                          <option data-native-key="lead-form-470">
                            {ui.text("lead-form-471", "Industrial canteen")}
                          </option>
                          <option data-native-key="lead-form-472">
                            {ui.text("lead-form-473", "Caterer")}
                          </option>
                          <option data-native-key="lead-form-474">{ui.text("lead-form-475", "Other")}</option>
                        </select>
                      </div>
                      <div className={ui.className("lead-form-476", "field")} data-native-key="lead-form-476">
                        <label data-native-key="lead-form-477">
                          {ui.text("lead-form-478", "If Other — type of business")}
                        </label>
                        <input
                          className={ui.className("lead-form-479", "input")}
                          id={"v12bizO"}
                          placeholder={"Write the business type"}
                          disabled={ui.disabled("lead-form-479", true)}
                          data-native-key="lead-form-479"
                          value={ui.value("lead-form-479", "")}
                          onChange={(event) => ui.change("lead-form-479", event.target.value, event)}
                        />
                      </div>
                      <div className={ui.className("lead-form-480", "field")} data-native-key="lead-form-480">
                        <label data-native-key="lead-form-481">
                          {ui.text("lead-form-482", "Existing vendor name")}
                        </label>
                        <input
                          className={ui.className("lead-form-483", "input")}
                          id={"v12vend"}
                          placeholder={"Enter vendor or ‘New connection’"}
                          data-native-key="lead-form-483"
                          value={ui.value("lead-form-483", "")}
                          onChange={(event) => ui.change("lead-form-483", event.target.value, event)}
                        />
                      </div>
                    </div>
                    <div
                      className={ui.className("lead-form-484", "tablewrap")}
                      style={{ border: "0", marginTop: "10px", overflow: "auto" }}
                      data-native-key="lead-form-484"
                    >
                      <table
                        className={ui.className("lead-form-485", "v12lines")}
                        data-native-key="lead-form-485"
                      >
                        <thead id={"v12lh2"} data-native-key="lead-form-486"></thead>
                        <tbody id={"v12lb"} data-native-key="lead-form-487">
                          {ui.rows("lead-form-487", <></>)}
                        </tbody>
                      </table>
                    </div>
                    <div
                      style={{ display: "flex", gap: "10px", alignItems: "center", marginTop: "8px" }}
                      data-native-key="lead-form-488"
                    >
                      <button
                        type={"button"}
                        className={ui.className("lead-form-489", "btn sm")}
                        id={"v12addl"}
                        data-native-key="lead-form-489"
                        onClick={(event) => ui.activate("lead-form-489", event)}
                      >
                        {ui.text("lead-form-490", "+ Add cylinder line")}
                      </button>
                      <span
                        className={ui.className("lead-form-491", "hint")}
                        id={"v12lh"}
                        data-native-key="lead-form-491"
                      >
                        {ui.text(
                          "lead-form-492",
                          "Our price fills from the Admin price list (Dec-2026) — change it if you quoted something else.",
                        )}
                      </span>
                    </div>
                  </div>
                  <div
                    className={ui.className("lead-form-493", "card v11box")}
                    hidden={true}
                    data-native-key="lead-form-493"
                  >
                    <h3
                      className={ui.className("lead-form-494", "v11h")}
                      aria-expanded={"true"}
                      tabIndex={"0"}
                      data-native-key="lead-form-494"
                      onClick={(event) => ui.fold("lead-form-494", event)}
                    >
                      {ui.text("lead-form-495", "SAAS / TEaaS details ")}
                      <small data-native-key="lead-form-496">
                        {ui.text("lead-form-497", "equipment follows the industry")}
                      </small>
                      <button
                        type={"button"}
                        className={ui.className("lead-form-498", "v11chev")}
                        aria-label={"Fold or open this box"}
                        tabIndex={"-1"}
                        data-native-key="lead-form-498"
                        onClick={(event) => ui.activate("lead-form-498", event)}
                      ></button>
                    </h3>
                    <div className={ui.className("lead-form-499", "field")} data-native-key="lead-form-499">
                      <label data-native-key="lead-form-500">
                        {ui.text("lead-form-501", "Add equipment ")}
                        <span
                          className={ui.className("lead-form-502", "req")}
                          data-native-key="lead-form-502"
                        >
                          {ui.text("lead-form-503", "*")}
                        </span>
                        {ui.text("lead-form-504", " ")}
                        <span
                          className={ui.className("lead-form-505", "muted")}
                          id={"v12eqfor"}
                          data-native-key="lead-form-505"
                        ></span>
                      </label>
                      <div
                        className={ui.className("lead-form-506", "v12addeq")}
                        data-native-key="lead-form-506"
                      >
                        <select
                          className={ui.className("lead-form-507", "select")}
                          id={"v12eqsel"}
                          data-native-key="lead-form-507"
                          value={ui.value("lead-form-507", "")}
                          onChange={(event) => ui.change("lead-form-507", event.target.value, event)}
                        ></select>
                        <button
                          type={"button"}
                          className={ui.className("lead-form-508", "btn sm primary")}
                          id={"v12eqadd"}
                          data-native-key="lead-form-508"
                          onClick={(event) => ui.activate("lead-form-508", event)}
                        >
                          {ui.text("lead-form-509", "+ Add")}
                        </button>
                      </div>
                      <span className={ui.className("lead-form-510", "hint")} data-native-key="lead-form-510">
                        {ui.text(
                          "lead-form-511",
                          "Add each boiler or heater separately — each keeps its own specs.",
                        )}
                      </span>
                    </div>
                    <div id={"v12eqlist"} data-native-key="lead-form-512"></div>
                    <div
                      className={ui.className("lead-form-513", "grid3")}
                      style={{ marginTop: "14px" }}
                      data-native-key="lead-form-513"
                    >
                      <div className={ui.className("lead-form-514", "field")} data-native-key="lead-form-514">
                        <label data-native-key="lead-form-515">
                          {ui.text("lead-form-516", "Fuel we would supply")}
                        </label>
                        <div
                          className={ui.className("lead-form-517", "v12checks")}
                          data-native-key="lead-form-517"
                        >
                          <label data-native-key="lead-form-518">
                            <input
                              type={"checkbox"}
                              id={"v12gas"}
                              data-native-key="lead-form-519"
                              checked={ui.checked("lead-form-519", true)}
                              onChange={(event) => ui.change("lead-form-519", event.target.checked, event)}
                            />
                            {ui.text("lead-form-520", " Gas")}
                          </label>
                          <label data-native-key="lead-form-521">
                            <input
                              type={"checkbox"}
                              id={"v12bio"}
                              data-native-key="lead-form-522"
                              checked={ui.checked("lead-form-522", false)}
                              onChange={(event) => ui.change("lead-form-522", event.target.checked, event)}
                            />
                            {ui.text("lead-form-523", " Biomass")}
                          </label>
                        </div>
                      </div>
                      <div className={ui.className("lead-form-524", "field")} data-native-key="lead-form-524">
                        <label data-native-key="lead-form-525">
                          {ui.text("lead-form-526", "Biomass type")}
                        </label>
                        <select
                          className={ui.className("lead-form-527", "select")}
                          id={"v12biot"}
                          disabled={ui.disabled("lead-form-527", true)}
                          data-native-key="lead-form-527"
                          value={ui.value("lead-form-527", "")}
                          onChange={(event) => ui.change("lead-form-527", event.target.value, event)}
                        >
                          <option data-native-key="lead-form-528">{ui.text("lead-form-529", "—")}</option>
                          <option data-native-key="lead-form-530">
                            {ui.text("lead-form-531", "Rice husk")}
                          </option>
                          <option data-native-key="lead-form-532">
                            {ui.text("lead-form-533", "Wood chips")}
                          </option>
                          <option data-native-key="lead-form-534">
                            {ui.text("lead-form-535", "Briquettes")}
                          </option>
                          <option data-native-key="lead-form-536">
                            {ui.text("lead-form-537", "Pellets")}
                          </option>
                          <option data-native-key="lead-form-538">
                            {ui.text("lead-form-539", "Other biomass")}
                          </option>
                        </select>
                      </div>
                      <div className={ui.className("lead-form-540", "field")} data-native-key="lead-form-540">
                        <label data-native-key="lead-form-541">
                          {ui.text("lead-form-542", "Contract tenure")}
                        </label>
                        <select
                          className={ui.className("lead-form-543", "select")}
                          id={"v12ten"}
                          data-native-key="lead-form-543"
                          value={ui.value("lead-form-543", "10")}
                          onChange={(event) => ui.change("lead-form-543", event.target.value, event)}
                        >
                          <option data-native-key="lead-form-544">
                            {ui.text("lead-form-545", "5 years")}
                          </option>
                          <option data-native-key="lead-form-546">
                            {ui.text("lead-form-547", "7 years")}
                          </option>
                          <option data-native-key="lead-form-548">
                            {ui.text("lead-form-549", "10 years")}
                          </option>
                          <option data-native-key="lead-form-550">
                            {ui.text("lead-form-551", "15 years")}
                          </option>
                        </select>
                      </div>
                      <div className={ui.className("lead-form-552", "field")} data-native-key="lead-form-552">
                        <label data-native-key="lead-form-553">
                          {ui.text("lead-form-554", "Current fuel")}
                        </label>
                        <select
                          className={ui.className("lead-form-555", "select")}
                          id={"v12cfuel"}
                          data-native-key="lead-form-555"
                          value={ui.value("lead-form-555", "Furnace oil (FO)")}
                          onChange={(event) => ui.change("lead-form-555", event.target.value, event)}
                        >
                          <optgroup label={"Liquid fuels"} data-native-key="lead-form-556">
                            <option data-native-key="lead-form-557">
                              {ui.text("lead-form-558", "Furnace oil (FO)")}
                            </option>
                            <option data-native-key="lead-form-559">
                              {ui.text("lead-form-560", "LSHS (low-sulphur heavy stock)")}
                            </option>
                            <option data-native-key="lead-form-561">
                              {ui.text("lead-form-562", "Light diesel oil (LDO)")}
                            </option>
                            <option data-native-key="lead-form-563">
                              {ui.text("lead-form-564", "HSD / diesel")}
                            </option>
                            <option data-native-key="lead-form-565">
                              {ui.text("lead-form-566", "SKO / kerosene")}
                            </option>
                            <option data-native-key="lead-form-567">
                              {ui.text("lead-form-568", "Tyre pyrolysis oil (sold as LDO)")}
                            </option>
                            <option data-native-key="lead-form-569">
                              {ui.text("lead-form-570", "Plastic pyrolysis oil")}
                            </option>
                            <option data-native-key="lead-form-571">
                              {ui.text("lead-form-572", "Used / waste lube oil")}
                            </option>
                            <option data-native-key="lead-form-573">
                              {ui.text("lead-form-574", "Biodiesel (B100)")}
                            </option>
                            <option data-native-key="lead-form-575">
                              {ui.text("lead-form-576", "Naphtha")}
                            </option>
                            <option data-native-key="lead-form-577">
                              {ui.text("lead-form-578", "Spent solvent (co-fired)")}
                            </option>
                          </optgroup>
                          <optgroup label={"Solid fuels"} data-native-key="lead-form-579">
                            <option data-native-key="lead-form-580">
                              {ui.text("lead-form-581", "Indian coal (G-grade)")}
                            </option>
                            <option data-native-key="lead-form-582">
                              {ui.text("lead-form-583", "Imported coal")}
                            </option>
                            <option data-native-key="lead-form-584">
                              {ui.text("lead-form-585", "Lignite")}
                            </option>
                            <option data-native-key="lead-form-586">
                              {ui.text("lead-form-587", "Pet coke")}
                            </option>
                            <option data-native-key="lead-form-588">
                              {ui.text("lead-form-589", "Met / foundry coke")}
                            </option>
                            <option data-native-key="lead-form-590">
                              {ui.text("lead-form-591", "Firewood")}
                            </option>
                            <option data-native-key="lead-form-592">
                              {ui.text("lead-form-593", "Biomass briquettes / pellets")}
                            </option>
                            <option data-native-key="lead-form-594">
                              {ui.text("lead-form-595", "Rice husk")}
                            </option>
                            <option data-native-key="lead-form-596">
                              {ui.text("lead-form-597", "Bagasse")}
                            </option>
                            <option data-native-key="lead-form-598">
                              {ui.text("lead-form-599", "Saw dust / wood chips")}
                            </option>
                            <option data-native-key="lead-form-600">
                              {ui.text("lead-form-601", "Groundnut / coconut shell")}
                            </option>
                            <option data-native-key="lead-form-602">
                              {ui.text("lead-form-603", "Agro-waste (mustard husk, cotton stalk)")}
                            </option>
                            <option data-native-key="lead-form-604">
                              {ui.text("lead-form-605", "Charcoal")}
                            </option>
                            <option data-native-key="lead-form-606">
                              {ui.text("lead-form-607", "Cow-dung cake")}
                            </option>
                            <option data-native-key="lead-form-608">
                              {ui.text("lead-form-609", "RDF / MSW pellets")}
                            </option>
                          </optgroup>
                          <optgroup label={"Other"} data-native-key="lead-form-610">
                            <option data-native-key="lead-form-611">
                              {ui.text("lead-form-612", "Other — write the name below")}
                            </option>
                          </optgroup>
                        </select>
                      </div>
                      <div className={ui.className("lead-form-613", "field")} data-native-key="lead-form-613">
                        <label data-native-key="lead-form-614">
                          {ui.text("lead-form-615", "Monthly quantity")}
                        </label>
                        <div className={ui.className("lead-form-616", "qty")} data-native-key="lead-form-616">
                          <input
                            className={ui.className("lead-form-617", "input mono")}
                            id={"v12cqty"}
                            placeholder={"e.g. 60,000"}
                            data-native-key="lead-form-617"
                            value={ui.value("lead-form-617", "")}
                            onChange={(event) => ui.change("lead-form-617", event.target.value, event)}
                          />
                          <select
                            className={ui.className("lead-form-618", "select")}
                            id={"v12cunit"}
                            style={{ width: "80px" }}
                            data-native-key="lead-form-618"
                            value={ui.value("lead-form-618", "L")}
                            onChange={(event) => ui.change("lead-form-618", event.target.value, event)}
                          >
                            <option data-native-key="lead-form-619">{ui.text("lead-form-620", "L")}</option>
                            <option data-native-key="lead-form-621">{ui.text("lead-form-622", "kg")}</option>
                            <option data-native-key="lead-form-623">{ui.text("lead-form-624", "SCM")}</option>
                          </select>
                        </div>
                      </div>
                      <div className={ui.className("lead-form-625", "field")} data-native-key="lead-form-625">
                        <label data-native-key="lead-form-626">
                          {ui.text("lead-form-627", "Their price ₹ per unit")}
                        </label>
                        <input
                          className={ui.className("lead-form-628", "input mono")}
                          id={"v12cpr"}
                          placeholder={"e.g. 74.00"}
                          data-native-key="lead-form-628"
                          value={ui.value("lead-form-628", "")}
                          onChange={(event) => ui.change("lead-form-628", event.target.value, event)}
                        />
                      </div>
                      <div className={ui.className("lead-form-629", "field")} data-native-key="lead-form-629">
                        <label data-native-key="lead-form-630">
                          {ui.text("lead-form-631", "Tariff · ₹ per tonne of steam")}
                        </label>
                        <input
                          className={ui.className("lead-form-632", "input mono")}
                          id={"v12tst"}
                          placeholder={"for boilers"}
                          data-native-key="lead-form-632"
                          value={ui.value("lead-form-632", "")}
                          onChange={(event) => ui.change("lead-form-632", event.target.value, event)}
                        />
                      </div>
                      <div className={ui.className("lead-form-633", "field")} data-native-key="lead-form-633">
                        <label data-native-key="lead-form-634">
                          {ui.text("lead-form-635", "Tariff · ₹ per 1,000 kcal")}
                        </label>
                        <input
                          className={ui.className("lead-form-636", "input mono")}
                          id={"v12tkc"}
                          placeholder={"for heaters"}
                          data-native-key="lead-form-636"
                          value={ui.value("lead-form-636", "")}
                          onChange={(event) => ui.change("lead-form-636", event.target.value, event)}
                        />
                      </div>
                      <div className={ui.className("lead-form-637", "field")} data-native-key="lead-form-637">
                        <label data-native-key="lead-form-638">{ui.text("lead-form-639", " ")}</label>
                        <span
                          className={ui.className("lead-form-640", "hint")}
                          data-native-key="lead-form-640"
                        >
                          {ui.text("lead-form-641", "Leave a tariff blank if it does not apply.")}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div
                    className={ui.className("lead-form-642", "card v11box")}
                    data-native-key="lead-form-642"
                  >
                    <h3
                      className={ui.className("lead-form-643", "v11h")}
                      aria-expanded={"true"}
                      tabIndex={"0"}
                      data-native-key="lead-form-643"
                      onClick={(event) => ui.fold("lead-form-643", event)}
                    >
                      {ui.text("lead-form-644", "Fuel & consumption ")}
                      <small data-native-key="lead-form-645">{ui.text("lead-form-646", "industrial")}</small>
                      <button
                        type={"button"}
                        className={ui.className("lead-form-647", "v11chev")}
                        aria-label={"Fold or open this box"}
                        tabIndex={"-1"}
                        data-native-key="lead-form-647"
                        onClick={(event) => ui.activate("lead-form-647", event)}
                      ></button>
                    </h3>
                    <div className={ui.className("lead-form-648", "grid3")} data-native-key="lead-form-648">
                      {ui.text("lead-form-649", "\n      ")}
                      <div className={ui.className("lead-form-650", "field")} data-native-key="lead-form-650">
                        <label data-native-key="lead-form-651">
                          {ui.text("lead-form-652", "Current fuel ")}
                          <span
                            className={ui.className("lead-form-653", "req")}
                            data-native-key="lead-form-653"
                          >
                            {ui.text("lead-form-654", "*")}
                          </span>
                          <span
                            className={ui.className("lead-form-655", "mk")}
                            data-native-key="lead-form-655"
                          >
                            {ui.text("lead-form-656", "8")}
                          </span>
                        </label>
                        <select
                          className={ui.className("lead-form-657", "select")}
                          id={"fuelSel"}
                          data-other={"1"}
                          data-native-key="lead-form-657"
                          value={ui.value("lead-form-657", "Furnace oil (FO)")}
                          onChange={(event) => ui.change("lead-form-657", event.target.value, event)}
                        >
                          <optgroup label={"Liquid fuels"} data-native-key="lead-form-658">
                            <option data-native-key="lead-form-659">
                              {ui.text("lead-form-660", "Furnace oil (FO)")}
                            </option>
                            <option data-native-key="lead-form-661">
                              {ui.text("lead-form-662", "LSHS (low-sulphur heavy stock)")}
                            </option>
                            <option data-native-key="lead-form-663">
                              {ui.text("lead-form-664", "Light diesel oil (LDO)")}
                            </option>
                            <option data-native-key="lead-form-665">
                              {ui.text("lead-form-666", "HSD / diesel")}
                            </option>
                            <option data-native-key="lead-form-667">
                              {ui.text("lead-form-668", "SKO / kerosene")}
                            </option>
                            <option data-native-key="lead-form-669">
                              {ui.text("lead-form-670", "Tyre pyrolysis oil (sold as LDO)")}
                            </option>
                            <option data-native-key="lead-form-671">
                              {ui.text("lead-form-672", "Plastic pyrolysis oil")}
                            </option>
                            <option data-native-key="lead-form-673">
                              {ui.text("lead-form-674", "Used / waste lube oil")}
                            </option>
                            <option data-native-key="lead-form-675">
                              {ui.text("lead-form-676", "Biodiesel (B100)")}
                            </option>
                            <option data-native-key="lead-form-677">
                              {ui.text("lead-form-678", "Naphtha")}
                            </option>
                            <option data-native-key="lead-form-679">
                              {ui.text("lead-form-680", "Spent solvent (co-fired)")}
                            </option>
                          </optgroup>
                          <optgroup label={"Solid fuels"} data-native-key="lead-form-681">
                            <option data-native-key="lead-form-682">
                              {ui.text("lead-form-683", "Indian coal (G-grade)")}
                            </option>
                            <option data-native-key="lead-form-684">
                              {ui.text("lead-form-685", "Imported coal")}
                            </option>
                            <option data-native-key="lead-form-686">
                              {ui.text("lead-form-687", "Lignite")}
                            </option>
                            <option data-native-key="lead-form-688">
                              {ui.text("lead-form-689", "Pet coke")}
                            </option>
                            <option data-native-key="lead-form-690">
                              {ui.text("lead-form-691", "Met / foundry coke")}
                            </option>
                            <option data-native-key="lead-form-692">
                              {ui.text("lead-form-693", "Firewood")}
                            </option>
                            <option data-native-key="lead-form-694">
                              {ui.text("lead-form-695", "Biomass briquettes / pellets")}
                            </option>
                            <option data-native-key="lead-form-696">
                              {ui.text("lead-form-697", "Rice husk")}
                            </option>
                            <option data-native-key="lead-form-698">
                              {ui.text("lead-form-699", "Bagasse")}
                            </option>
                            <option data-native-key="lead-form-700">
                              {ui.text("lead-form-701", "Saw dust / wood chips")}
                            </option>
                            <option data-native-key="lead-form-702">
                              {ui.text("lead-form-703", "Groundnut / coconut shell")}
                            </option>
                            <option data-native-key="lead-form-704">
                              {ui.text("lead-form-705", "Agro-waste (mustard husk, cotton stalk)")}
                            </option>
                            <option data-native-key="lead-form-706">
                              {ui.text("lead-form-707", "Charcoal")}
                            </option>
                            <option data-native-key="lead-form-708">
                              {ui.text("lead-form-709", "Cow-dung cake")}
                            </option>
                            <option data-native-key="lead-form-710">
                              {ui.text("lead-form-711", "RDF / MSW pellets")}
                            </option>
                          </optgroup>
                          <optgroup label={"Other"} data-native-key="lead-form-712">
                            <option data-native-key="lead-form-713">
                              {ui.text("lead-form-714", "Other — write the name below")}
                            </option>
                          </optgroup>
                        </select>
                      </div>
                      {ui.text("lead-form-715", "\n      ")}
                      <div className={ui.className("lead-form-716", "field")} data-native-key="lead-form-716">
                        <label data-native-key="lead-form-717">
                          {ui.text("lead-form-718", "If Other — name of the fuel")}
                        </label>
                        <input
                          className={ui.className("lead-form-719", "input other-input")}
                          data-for={"fuelSel"}
                          placeholder={"Write the fuel"}
                          disabled={ui.disabled("lead-form-719", true)}
                          data-native-key="lead-form-719"
                          value={ui.value("lead-form-719", "")}
                          onChange={(event) => ui.change("lead-form-719", event.target.value, event)}
                        />
                      </div>
                      {ui.text("lead-form-720", "\n      ")}
                      <div className={ui.className("lead-form-721", "field")} data-native-key="lead-form-721">
                        <label data-native-key="lead-form-722">{ui.text("lead-form-723", "Plant is")}</label>
                        <select
                          className={ui.className("lead-form-724", "select")}
                          data-native-key="lead-form-724"
                          value={ui.value("lead-form-724", "Fixed at this site")}
                          onChange={(event) => ui.change("lead-form-724", event.target.value, event)}
                        >
                          <option data-native-key="lead-form-725">
                            {ui.text("lead-form-726", "Fixed at this site")}
                          </option>
                          <option data-native-key="lead-form-727">
                            {ui.text("lead-form-728", "Mobile (moves with project)")}
                          </option>
                        </select>
                      </div>
                      {ui.text("lead-form-729", "\n      ")}
                      <div
                        className={ui.className("lead-form-730", "field")}
                        style={{ gridColumn: "span 2" }}
                        data-native-key="lead-form-730"
                      >
                        <label data-native-key="lead-form-731">
                          {ui.text("lead-form-732", "Main equipment to change for LPG ")}
                          <span
                            className={ui.className("lead-form-733", "muted")}
                            data-native-key="lead-form-733"
                          >
                            {ui.text(
                              "lead-form-734",
                              "— list follows the plant type · tap an item to select it",
                            )}
                          </span>
                          <span
                            className={ui.className("lead-form-735", "mk")}
                            data-native-key="lead-form-735"
                          >
                            {ui.text("lead-form-736", "10")}
                          </span>
                        </label>
                        <select
                          className={ui.className("lead-form-737", "select")}
                          id={"equipSel"}
                          data-other={"1"}
                          data-native-key="lead-form-737"
                          value={ui.value("lead-form-737", "")}
                          onChange={(event) => ui.change("lead-form-737", event.target.value, event)}
                        >
                          <option data-native-key="lead-form-738">
                            {ui.text("lead-form-739", "Select more equipment… (2 selected)")}
                          </option>
                          <option data-native-key="lead-form-740">
                            {ui.text("lead-form-741", "✓ Dryer — selected")}
                          </option>
                          <option data-native-key="lead-form-742">
                            {ui.text("lead-form-743", "✓ Parboiling boiler — selected")}
                          </option>
                          <option data-native-key="lead-form-744">
                            {ui.text("lead-form-745", "Husk-fired boiler")}
                          </option>
                          <option data-native-key="lead-form-746">
                            {ui.text("lead-form-747", "Rice mill dryer")}
                          </option>
                          <option data-native-key="lead-form-748">
                            {ui.text("lead-form-749", "Spice roaster / sterilizer")}
                          </option>
                          <option data-native-key="lead-form-750">
                            {ui.text("lead-form-751", "Tea dryer (fluid-bed)")}
                          </option>
                          <option data-native-key="lead-form-752">
                            {ui.text("lead-form-753", "Other — write the name in the box")}
                          </option>
                        </select>
                      </div>
                      {ui.text("lead-form-754", "\n      ")}
                      <div className={ui.className("lead-form-755", "field")} data-native-key="lead-form-755">
                        <label data-native-key="lead-form-756">
                          {ui.text("lead-form-757", "If Other — name of the equipment")}
                        </label>
                        <div
                          className={ui.className("lead-form-758", "eqadd")}
                          data-native-key="lead-form-758"
                        >
                          <input
                            className={ui.className("lead-form-759", "input other-input")}
                            id={"eqOth"}
                            data-for={"equipSel"}
                            placeholder={"Write the equipment"}
                            disabled={ui.disabled("lead-form-759", true)}
                            data-native-key="lead-form-759"
                            value={ui.value("lead-form-759", "")}
                            onChange={(event) => ui.change("lead-form-759", event.target.value, event)}
                          />
                          <button
                            type={"button"}
                            className={ui.className("lead-form-760", "btn sm primary")}
                            id={"eqAdd"}
                            data-native-key="lead-form-760"
                            onClick={(event) => ui.activate("lead-form-760", event)}
                          >
                            {ui.text("lead-form-761", "+ Add")}
                          </button>
                        </div>
                      </div>
                      {ui.text("lead-form-762", "\n      ")}
                      <div
                        className={ui.className("lead-form-763", "field")}
                        style={{ gridColumn: "1/-1" }}
                        data-native-key="lead-form-763"
                      >
                        <label data-native-key="lead-form-764">
                          {ui.text("lead-form-765", "Selected equipment ")}
                          <span
                            className={ui.className("lead-form-766", "muted")}
                            id={"eqCount"}
                            data-native-key="lead-form-766"
                          >
                            {ui.text("lead-form-767", "(2 selected)")}
                          </span>
                        </label>
                        <div
                          className={ui.className("lead-form-768", "mchips eqsel")}
                          id={"eqChips"}
                          data-native-key="lead-form-768"
                        >
                          <span
                            className={ui.className("lead-form-769", "chip on")}
                            data-eq={"Dryer"}
                            data-native-key="lead-form-769"
                            onClick={(event) => ui.activate("lead-form-769", event)}
                          >
                            {ui.text("lead-form-770", "✓ Dryer ")}
                            <input
                              className={ui.className("lead-form-771", "cap")}
                              placeholder={"capacity"}
                              data-native-key="lead-form-771"
                              value={ui.value("lead-form-771", "2 t/hr")}
                              onChange={(event) => ui.change("lead-form-771", event.target.value, event)}
                            />
                            {ui.text("lead-form-772", " ")}
                            <span
                              className={ui.className("lead-form-773", "x")}
                              title={"Remove"}
                              data-native-key="lead-form-773"
                            >
                              {ui.text("lead-form-774", "✕")}
                            </span>
                          </span>
                          <span
                            className={ui.className("lead-form-775", "chip on")}
                            data-eq={"Parboiling boiler"}
                            data-native-key="lead-form-775"
                            onClick={(event) => ui.activate("lead-form-775", event)}
                          >
                            {ui.text("lead-form-776", "✓ Parboiling boiler ")}
                            <input
                              className={ui.className("lead-form-777", "cap")}
                              placeholder={"capacity"}
                              data-native-key="lead-form-777"
                              value={ui.value("lead-form-777", "")}
                              onChange={(event) => ui.change("lead-form-777", event.target.value, event)}
                            />
                            {ui.text("lead-form-778", " ")}
                            <span
                              className={ui.className("lead-form-779", "x")}
                              title={"Remove"}
                              data-native-key="lead-form-779"
                            >
                              {ui.text("lead-form-780", "✕")}
                            </span>
                          </span>
                        </div>
                      </div>
                      {ui.text("lead-form-781", "\n      ")}
                      <div className={ui.className("lead-form-782", "field")} data-native-key="lead-form-782">
                        <label data-native-key="lead-form-783">
                          {ui.text("lead-form-784", "Daily consumption")}
                        </label>
                        <div className={ui.className("lead-form-785", "qty")} data-native-key="lead-form-785">
                          <input
                            className={ui.className("lead-form-786", "input mono")}
                            data-native-key="lead-form-786"
                            value={ui.value("lead-form-786", "1.8–2.2")}
                            onChange={(event) => ui.change("lead-form-786", event.target.value, event)}
                          />
                          <span
                            className={ui.className("lead-form-787", "unit")}
                            data-native-key="lead-form-787"
                          >
                            <span data-native-key="lead-form-788">{ui.text("lead-form-789", "L")}</span>
                            <span
                              className={ui.className("lead-form-790", "on")}
                              data-native-key="lead-form-790"
                            >
                              {ui.text("lead-form-791", "KL")}
                            </span>
                          </span>
                        </div>
                        <span className={ui.className("lead-form-792", "ok")} data-native-key="lead-form-792">
                          {ui.text("lead-form-793", "Range kept as 1,800–2,200 L · estimate uses 2,000 L")}
                          <span
                            className={ui.className("lead-form-794", "mk")}
                            data-native-key="lead-form-794"
                          >
                            {ui.text("lead-form-795", "1")}
                          </span>
                        </span>
                      </div>
                      {ui.text("lead-form-796", "\n      ")}
                      <div className={ui.className("lead-form-797", "field")} data-native-key="lead-form-797">
                        <label data-native-key="lead-form-798">
                          {ui.text("lead-form-799", "Monthly consumption")}
                        </label>
                        <div className={ui.className("lead-form-800", "qty")} data-native-key="lead-form-800">
                          <input
                            className={ui.className("lead-form-801", "input mono")}
                            placeholder={"52,000"}
                            data-native-key="lead-form-801"
                            value={ui.value("lead-form-801", "")}
                            onChange={(event) => ui.change("lead-form-801", event.target.value, event)}
                          />
                          <span
                            className={ui.className("lead-form-802", "unit")}
                            data-native-key="lead-form-802"
                          >
                            <span
                              className={ui.className("lead-form-803", "on")}
                              data-native-key="lead-form-803"
                            >
                              {ui.text("lead-form-804", "L")}
                            </span>
                            <span data-native-key="lead-form-805">{ui.text("lead-form-806", "KL")}</span>
                          </span>
                        </div>
                        <span
                          className={ui.className("lead-form-807", "hint")}
                          data-native-key="lead-form-807"
                        >
                          {ui.text("lead-form-808", "Blank → daily × working days = 52,000 L")}
                          <span
                            className={ui.className("lead-form-809", "mk")}
                            data-native-key="lead-form-809"
                          >
                            {ui.text("lead-form-810", "2")}
                          </span>
                        </span>
                      </div>
                      {ui.text("lead-form-811", "\n      ")}
                      <div className={ui.className("lead-form-812", "field")} data-native-key="lead-form-812">
                        <label data-native-key="lead-form-813">
                          {ui.text("lead-form-814", "Their fuel price (₹/L before GST)")}
                        </label>
                        <input
                          className={ui.className("lead-form-815", "input mono")}
                          placeholder={"benchmark ₹73.30"}
                          data-native-key="lead-form-815"
                          value={ui.value("lead-form-815", "")}
                          onChange={(event) => ui.change("lead-form-815", event.target.value, event)}
                        />
                        <span
                          className={ui.className("lead-form-816", "hint")}
                          data-native-key="lead-form-816"
                        >
                          {ui.text("lead-form-817", "Blank → benchmark from Priority parameters")}
                          <span
                            className={ui.className("lead-form-818", "mk")}
                            data-native-key="lead-form-818"
                          >
                            {ui.text("lead-form-819", "3")}
                          </span>
                        </span>
                      </div>
                      {ui.text("lead-form-820", "\n      ")}
                      <div className={ui.className("lead-form-821", "field")} data-native-key="lead-form-821">
                        <label data-native-key="lead-form-822">
                          {ui.text("lead-form-823", "Operating hours / day")}
                        </label>
                        <input
                          className={ui.className("lead-form-824", "input mono")}
                          data-native-key="lead-form-824"
                          value={ui.value("lead-form-824", "10")}
                          onChange={(event) => ui.change("lead-form-824", event.target.value, event)}
                        />
                      </div>
                      {ui.text("lead-form-825", "\n      ")}
                      <div className={ui.className("lead-form-826", "field")} data-native-key="lead-form-826">
                        <label data-native-key="lead-form-827">
                          {ui.text("lead-form-828", "Working days / month")}
                        </label>
                        <input
                          className={ui.className("lead-form-829", "input mono")}
                          data-native-key="lead-form-829"
                          value={ui.value("lead-form-829", "26")}
                          onChange={(event) => ui.change("lead-form-829", event.target.value, event)}
                        />
                      </div>
                      {ui.text("lead-form-830", "\n      ")}
                      <div
                        className={ui.className("lead-form-831", "field")}
                        style={{ gridColumn: "1/-1" }}
                        data-native-key="lead-form-831"
                      >
                        <label data-native-key="lead-form-832">
                          {ui.text("lead-form-833", "Notes — fuel & consumption")}
                          <span
                            className={ui.className("lead-form-834", "mk")}
                            data-native-key="lead-form-834"
                          >
                            {ui.text("lead-form-835", "11")}
                          </span>
                        </label>
                        <textarea
                          className={ui.className("lead-form-836", "input")}
                          style={{ minHeight: "64px" }}
                          placeholder={
                            "Anything about the fuel or the way it is used that the fields above do not capture"
                          }
                          data-native-key="lead-form-836"
                          value={ui.value(
                            "lead-form-836",
                            "Buys FO from a local dealer in 10 KL tankers, about twice a week; 20 KL storage tank on site. Consumption higher in Nov–Feb (drying season). Plant head says steam demand is steady, so the estimate uses the daily figure.",
                          )}
                          onChange={(event) => ui.change("lead-form-836", event.target.value, event)}
                        ></textarea>
                        <span
                          className={ui.className("lead-form-837", "hint")}
                          data-native-key="lead-form-837"
                        >
                          {ui.text(
                            "lead-form-838",
                            "Free text · kept with the lead and shown on the lead page under Fuel & consumption",
                          )}
                        </span>
                      </div>
                      {ui.text("lead-form-839", "\n    ")}
                    </div>
                  </div>
                  {ui.text("lead-form-840", "\n\n    ")}
                  <div
                    className={ui.className("lead-form-841", "card v11box")}
                    data-native-key="lead-form-841"
                  >
                    <h3
                      className={ui.className("lead-form-842", "v11h")}
                      aria-expanded={"true"}
                      tabIndex={"0"}
                      data-native-key="lead-form-842"
                      onClick={(event) => ui.fold("lead-form-842", event)}
                    >
                      {ui.text("lead-form-843", "Pipeline")}
                      <button
                        type={"button"}
                        className={ui.className("lead-form-844", "v11chev")}
                        aria-label={"Fold or open this box"}
                        tabIndex={"-1"}
                        data-native-key="lead-form-844"
                        onClick={(event) => ui.activate("lead-form-844", event)}
                      ></button>
                    </h3>
                    <div className={ui.className("lead-form-845", "grid2")} data-native-key="lead-form-845">
                      {ui.text("lead-form-846", "\n      ")}
                      <div className={ui.className("lead-form-847", "field")} data-native-key="lead-form-847">
                        <label data-native-key="lead-form-848">{ui.text("lead-form-849", "Stage")}</label>
                        <select
                          className={ui.className("lead-form-850", "select")}
                          data-native-key="lead-form-850"
                          value={ui.value("lead-form-850", "Qualified")}
                          onChange={(event) => ui.change("lead-form-850", event.target.value, event)}
                        >
                          <option data-native-key="lead-form-851">
                            {ui.text("lead-form-852", "Qualified")}
                          </option>
                        </select>
                      </div>
                      {ui.text("lead-form-853", "\n      ")}
                      <div className={ui.className("lead-form-854", "field")} data-native-key="lead-form-854">
                        <label data-native-key="lead-form-855">
                          {ui.text("lead-form-856", "Follow-up date")}
                        </label>
                        <input
                          className={ui.className("lead-form-857", "input mono")}
                          data-native-key="lead-form-857"
                          value={ui.value("lead-form-857", "10-Dec-2026")}
                          onChange={(event) => ui.change("lead-form-857", event.target.value, event)}
                        />
                        <span
                          className={ui.className("lead-form-858", "hint")}
                          data-native-key="lead-form-858"
                        >
                          {ui.text(
                            "lead-form-859",
                            'Suggested +7 days for "Qualified" — a Task is created on save',
                          )}
                          <span
                            className={ui.className("lead-form-860", "mk")}
                            data-native-key="lead-form-860"
                          >
                            {ui.text("lead-form-861", "5")}
                          </span>
                        </span>
                      </div>
                      {ui.text("lead-form-862", "\n      ")}
                      <div
                        className={ui.className("lead-form-863", "field wide")}
                        data-native-key="lead-form-863"
                      >
                        <label data-native-key="lead-form-864">
                          {ui.text("lead-form-865", "Notes / Remarks")}
                        </label>
                        <textarea
                          className={ui.className("lead-form-866", "input")}
                          style={{ minHeight: "70px" }}
                          data-native-key="lead-form-866"
                          value={ui.value(
                            "lead-form-866",
                            "Coffee drying on FO — plant head confirmed ~2 KL/day, 10 hrs. Space for gas bank near boiler house looks adequate (to verify 25 m × 6 m and truck access on visit).",
                          )}
                          onChange={(event) => ui.change("lead-form-866", event.target.value, event)}
                        ></textarea>
                      </div>
                      {ui.text("lead-form-867", "\n    ")}
                    </div>
                  </div>
                  {ui.text("lead-form-868", "\n  ")}
                </div>
                {ui.text("lead-form-869", "\n\n  ")}
                <div className={ui.className("lead-form-870", "stack")} data-native-key="lead-form-870">
                  <div
                    className={ui.className("lead-form-871", "card v12sum")}
                    hidden={true}
                    data-native-key="lead-form-871"
                  ></div>
                  {ui.text("lead-form-872", "\n    ")}
                  <div
                    className={ui.className("lead-form-873", "card v11box")}
                    data-native-key="lead-form-873"
                  >
                    <h3
                      className={ui.className("lead-form-874", "v11h")}
                      aria-expanded={"true"}
                      tabIndex={"0"}
                      data-native-key="lead-form-874"
                      onClick={(event) => ui.fold("lead-form-874", event)}
                    >
                      {ui.text("lead-form-875", "Estimate ")}
                      <small data-native-key="lead-form-876">
                        {ui.text("lead-form-877", "Dec-2026 prices")}
                      </small>
                      <span className={ui.className("lead-form-878", "mk")} data-native-key="lead-form-878">
                        {ui.text("lead-form-879", "4")}
                      </span>
                      <button
                        type={"button"}
                        className={ui.className("lead-form-880", "v11chev")}
                        aria-label={"Fold or open this box"}
                        tabIndex={"-1"}
                        data-native-key="lead-form-880"
                        onClick={(event) => ui.activate("lead-form-880", event)}
                      ></button>
                    </h3>
                    {ui.text("lead-form-881", "\n      ")}
                    <div className={ui.className("lead-form-882", "est")} data-native-key="lead-form-882">
                      {ui.text("lead-form-883", "\n        ")}
                      <div
                        className={ui.className("lead-form-884", "tile pos")}
                        data-native-key="lead-form-884"
                      >
                        <div className={ui.className("lead-form-885", "v")} data-native-key="lead-form-885">
                          {ui.text("lead-form-886", "₹2,82,807")}
                        </div>
                        <div className={ui.className("lead-form-887", "l")} data-native-key="lead-form-887">
                          {ui.text("lead-form-888", "saving / month")}
                        </div>
                      </div>
                      {ui.text("lead-form-889", "\n        ")}
                      <div
                        className={ui.className("lead-form-890", "tile pos")}
                        data-native-key="lead-form-890"
                      >
                        <div className={ui.className("lead-form-891", "v")} data-native-key="lead-form-891">
                          {ui.text("lead-form-892", "₹33.94 L")}
                        </div>
                        <div className={ui.className("lead-form-893", "l")} data-native-key="lead-form-893">
                          {ui.text("lead-form-894", "saving / year")}
                        </div>
                      </div>
                      {ui.text("lead-form-895", "\n        ")}
                      <div className={ui.className("lead-form-896", "tile")} data-native-key="lead-form-896">
                        <div className={ui.className("lead-form-897", "v")} data-native-key="lead-form-897">
                          {ui.text("lead-form-898", "₹1,088")}
                        </div>
                        <div className={ui.className("lead-form-899", "l")} data-native-key="lead-form-899">
                          {ui.text("lead-form-900", "saving / hour")}
                        </div>
                      </div>
                      {ui.text("lead-form-901", "\n        ")}
                      <div className={ui.className("lead-form-902", "tile")} data-native-key="lead-form-902">
                        <div className={ui.className("lead-form-903", "v")} data-native-key="lead-form-903">
                          {ui.text("lead-form-904", "31,200 kg")}
                        </div>
                        <div className={ui.className("lead-form-905", "l")} data-native-key="lead-form-905">
                          {ui.text("lead-form-906", "LPG / month")}
                        </div>
                      </div>
                      {ui.text("lead-form-907", "\n      ")}
                    </div>
                    {ui.text("lead-form-908", "\n      ")}
                    <dl className={ui.className("lead-form-909", "kv")} data-native-key="lead-form-909">
                      {ui.text("lead-form-910", "\n        ")}
                      <dt data-native-key="lead-form-911">{ui.text("lead-form-912", "Liquid fuel")}</dt>
                      <dd data-native-key="lead-form-913">
                        {ui.text("lead-form-914", "200 L/hr · 2,000 L/day")}
                      </dd>
                      {ui.text("lead-form-915", "\n        ")}
                      <dt data-native-key="lead-form-916">{ui.text("lead-form-917", "LPG at 0.6 kg/L")}</dt>
                      <dd data-native-key="lead-form-918">
                        {ui.text("lead-form-919", "120 kg/hr · 1,200 kg/day")}
                      </dd>
                      {ui.text("lead-form-920", "\n        ")}
                      <dt data-native-key="lead-form-921">
                        {ui.text("lead-form-922", "Cylinders (425 kg) / day")}
                      </dt>
                      <dd data-native-key="lead-form-923">{ui.text("lead-form-924", "2.8")}</dd>
                      {ui.text("lead-form-925", "\n        ")}
                      <dt data-native-key="lead-form-926">{ui.text("lead-form-927", "FO all-in cost")}</dt>
                      <dd data-native-key="lead-form-928">{ui.text("lead-form-929", "₹78.42 /L")}</dd>
                      {ui.text("lead-form-930", "\n        ")}
                      <dt data-native-key="lead-form-931">
                        {ui.text("lead-form-932", "LPG per litre displaced")}
                      </dt>
                      <dd data-native-key="lead-form-933">{ui.text("lead-form-934", "₹72.98 /L")}</dd>
                      {ui.text("lead-form-935", "\n        ")}
                      <dt data-native-key="lead-form-936">{ui.text("lead-form-937", "Saving per litre")}</dt>
                      <dd data-native-key="lead-form-938">{ui.text("lead-form-939", "₹5.44 · 6.9 %")}</dd>
                      {ui.text("lead-form-940", "\n        ")}
                      <dt data-native-key="lead-form-941">{ui.text("lead-form-942", "CO₂ avoided")}</dt>
                      <dd data-native-key="lead-form-943">
                        {ui.text("lead-form-944", "68,173 kg/mo · 818 t/yr")}
                      </dd>
                      {ui.text("lead-form-945", "\n      ")}
                    </dl>
                    {ui.text("lead-form-946", "\n      ")}
                    <div
                      className={ui.className("lead-form-947", "callout info")}
                      style={{ marginTop: "10px" }}
                      data-native-key="lead-form-947"
                    >
                      {ui.text(
                        "lead-form-948",
                        "Re-calculates as you type. Shown to the sales engineer only; the customer proposal is generated from the Proposal Builder.",
                      )}
                    </div>
                    {ui.text("lead-form-949", "\n    ")}
                  </div>
                  {ui.text("lead-form-950", "\n    ")}
                  <div
                    className={ui.className("lead-form-951", "card v11box")}
                    data-native-key="lead-form-951"
                  >
                    <h3
                      className={ui.className("lead-form-952", "v11h")}
                      aria-expanded={"true"}
                      tabIndex={"0"}
                      data-native-key="lead-form-952"
                      onClick={(event) => ui.fold("lead-form-952", event)}
                    >
                      {ui.text("lead-form-953", "Score & priority")}
                      <button
                        type={"button"}
                        className={ui.className("lead-form-954", "v11chev")}
                        aria-label={"Fold or open this box"}
                        tabIndex={"-1"}
                        data-native-key="lead-form-954"
                        onClick={(event) => ui.activate("lead-form-954", event)}
                      ></button>
                    </h3>
                    {ui.text("lead-form-955", "\n      ")}
                    <div
                      className={ui.className("lead-form-956", "big-score")}
                      data-native-key="lead-form-956"
                    >
                      <span className={ui.className("lead-form-957", "n")} data-native-key="lead-form-957">
                        {ui.text("lead-form-958", "66")}
                      </span>
                      <span
                        className={ui.className("lead-form-959", "pill warm")}
                        data-native-key="lead-form-959"
                      >
                        {ui.text("lead-form-960", "Medium priority")}
                      </span>
                      <span className={ui.className("lead-form-961", "note")} data-native-key="lead-form-961">
                        {ui.text("lead-form-962", "High ≥ 70 · Medium 45–69 · Low < 45")}
                      </span>
                    </div>
                    {ui.text("lead-form-963", "\n      ")}
                    <div
                      className={ui.className("lead-form-964", "breakdown")}
                      data-native-key="lead-form-964"
                    >
                      <span data-native-key="lead-form-965">{ui.text("lead-form-966", "Volume")}</span>
                      <span className={ui.className("lead-form-967", "bar")} data-native-key="lead-form-967">
                        <i style={{ width: "60%" }} data-native-key="lead-form-968"></i>
                      </span>
                      <span className={ui.className("lead-form-969", "num")} data-native-key="lead-form-969">
                        {ui.text("lead-form-970", "18 / 30")}
                      </span>
                      <span data-native-key="lead-form-971">{ui.text("lead-form-972", "Savings")}</span>
                      <span className={ui.className("lead-form-973", "bar")} data-native-key="lead-form-973">
                        <i style={{ width: "60%" }} data-native-key="lead-form-974"></i>
                      </span>
                      <span className={ui.className("lead-form-975", "num")} data-native-key="lead-form-975">
                        {ui.text("lead-form-976", "12 / 20")}
                      </span>
                      <span data-native-key="lead-form-977">{ui.text("lead-form-978", "Fuel fit")}</span>
                      <span className={ui.className("lead-form-979", "bar")} data-native-key="lead-form-979">
                        <i style={{ width: "87%" }} data-native-key="lead-form-980"></i>
                      </span>
                      <span className={ui.className("lead-form-981", "num")} data-native-key="lead-form-981">
                        {ui.text("lead-form-982", "13 / 15")}
                      </span>
                      <span data-native-key="lead-form-983">{ui.text("lead-form-984", "Contact")}</span>
                      <span className={ui.className("lead-form-985", "bar")} data-native-key="lead-form-985">
                        <i style={{ width: "100%" }} data-native-key="lead-form-986"></i>
                      </span>
                      <span className={ui.className("lead-form-987", "num")} data-native-key="lead-form-987">
                        {ui.text("lead-form-988", "15 / 15")}
                      </span>
                      <span data-native-key="lead-form-989">{ui.text("lead-form-990", "Stage")}</span>
                      <span className={ui.className("lead-form-991", "bar")} data-native-key="lead-form-991">
                        <i style={{ width: "40%" }} data-native-key="lead-form-992"></i>
                      </span>
                      <span className={ui.className("lead-form-993", "num")} data-native-key="lead-form-993">
                        {ui.text("lead-form-994", "8 / 20")}
                      </span>
                    </div>
                    {ui.text("lead-form-995", "\n      ")}
                    <div
                      className={ui.className("lead-form-996", "note")}
                      style={{ marginTop: "8px" }}
                      data-native-key="lead-form-996"
                    >
                      {ui.text("lead-form-997", "Rubric lives in ")}
                      <b data-native-key="lead-form-998">
                        {ui.text("lead-form-999", "Admin › Priority parameters")}
                      </b>
                      {ui.text("lead-form-1000", "; the page shows why the lead scores what it does.")}
                    </div>
                    {ui.text("lead-form-1001", "\n    ")}
                  </div>
                  {ui.text("lead-form-1002", "\n  ")}
                </div>
                {ui.text("lead-form-1003", "\n")}
              </div>
              {ui.text("lead-form-1004", "\n")}
            </div>
            {ui.text("lead-form-1005", "\n")}
            <div className={ui.className("lead-form-1006", "form-foot")} data-native-key="lead-form-1006">
              <button
                className={ui.className("lead-form-1007", "btn danger")}
                type={"button"}
                data-native-key="lead-form-1007"
                onClick={(event) => ui.activate("lead-form-1007", event)}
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
                  data-native-key="lead-form-1008"
                >
                  <path d={"M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14"} data-native-key="lead-form-1009"></path>
                </svg>
                {ui.text("lead-form-1010", " Move to trash")}
              </button>
              <div
                className={ui.className("lead-form-1011", "spacer")}
                data-native-key="lead-form-1011"
              ></div>
              <button
                className={ui.className("lead-form-1012", "btn ghost")}
                type={"button"}
                data-native-key="lead-form-1012"
                onClick={(event) => ui.activate("lead-form-1012", event)}
              >
                {ui.text("lead-form-1013", "Cancel")}
              </button>
              <button
                className={ui.className("lead-form-1014", "btn")}
                type={"button"}
                data-native-key="lead-form-1014"
                onClick={(event) => ui.activate("lead-form-1014", event)}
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
                  data-native-key="lead-form-1015"
                >
                  <rect
                    x={"3"}
                    y={"3"}
                    width={"18"}
                    height={"18"}
                    rx={"2"}
                    data-native-key="lead-form-1016"
                  ></rect>
                  <path d={"M9 11l2 2 4-4"} data-native-key="lead-form-1017"></path>
                </svg>
                {ui.text("lead-form-1018", " Save & create task")}
              </button>
              <button
                className={ui.className("lead-form-1019", "btn primary")}
                type={"button"}
                data-native-key="lead-form-1019"
                onClick={(event) => ui.activate("lead-form-1019", event)}
              >
                {ui.text("lead-form-1020", "Save lead")}
              </button>
            </div>
          </div>
        </div>
        {ui.text("lead-form-1021", "\n  ")}
        {ui.text("lead-form-1023", "\n\n\n  \n")}
      </section>
    </div>
  );
}
