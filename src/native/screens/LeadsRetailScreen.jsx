// Native JSX migrated from the supplied Grid design. No HTML parser or runtime scripts.
export default function LeadsRetailScreen({ ui }) {
  return (
    <div className="native-document native-outer" data-native-screen="leads-retail">
      <section
        className={ui.className("leads-retail-1", "mockup-section active")}
        id={"leads"}
        data-native-key="leads-retail-1"
      >
        {ui.text("leads-retail-2", "\n  \n  ")}
        <div className={ui.className("leads-retail-3", "app-shell")} data-native-key="leads-retail-3">
          <aside className={ui.className("leads-retail-4", "app-side")} data-native-key="leads-retail-4">
            {ui.text("leads-retail-5", "\n  ")}
            <a
              className={ui.className("leads-retail-6", "brand")}
              href={"#overview"}
              title={"Back to the overview"}
              data-native-key="leads-retail-6"
              onClick={(event) => ui.activate("leads-retail-6", event)}
            >
              <span
                className={ui.className("leads-retail-7", "brand-logo")}
                role={"img"}
                aria-label={"Clear Energy"}
                data-native-key="leads-retail-7"
                onClick={(event) => ui.activate("leads-retail-7", event)}
              ></span>
            </a>
            {ui.text("leads-retail-8", "\n  ")}
            <nav className={ui.className("leads-retail-9", "app-nav")} data-native-key="leads-retail-9">
              {ui.text("leads-retail-10", "\n    ")}
              <div className={ui.className("leads-retail-11", "nav-group")} data-native-key="leads-retail-11">
                <a
                  className={ui.className("leads-retail-12", "nav-item")}
                  href={"#today"}
                  data-v4tab={"today"}
                  title={"Opens web tab 21 · Today"}
                  data-native-key="leads-retail-12"
                  onClick={(event) => ui.activate("leads-retail-12", event)}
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
                    data-native-key="leads-retail-13"
                  >
                    <circle cx={"12"} cy={"12"} r={"10"} data-native-key="leads-retail-14"></circle>
                    <path d={"M12 6v6l4 2"} data-native-key="leads-retail-15"></path>
                  </svg>
                  {ui.text("leads-retail-16", "Today ")}
                  <span
                    className={ui.className("leads-retail-17", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="leads-retail-17"
                  >
                    {ui.text("leads-retail-18", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("leads-retail-19", "nav-item")}
                  href={"#dashboard"}
                  data-v4tab={"dashboard"}
                  title={"Opens web tab 22 · Dashboard"}
                  data-native-key="leads-retail-19"
                  onClick={(event) => ui.activate("leads-retail-19", event)}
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
                    data-native-key="leads-retail-20"
                  >
                    <rect x={"3"} y={"3"} width={"7"} height={"7"} data-native-key="leads-retail-21"></rect>
                    <rect x={"14"} y={"3"} width={"7"} height={"7"} data-native-key="leads-retail-22"></rect>
                    <rect x={"3"} y={"14"} width={"7"} height={"7"} data-native-key="leads-retail-23"></rect>
                    <rect x={"14"} y={"14"} width={"7"} height={"7"} data-native-key="leads-retail-24"></rect>
                  </svg>
                  {ui.text("leads-retail-25", "Dashboard ")}
                  <span
                    className={ui.className("leads-retail-26", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="leads-retail-26"
                  >
                    {ui.text("leads-retail-27", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("leads-retail-28", "nav-item")}
                  href={"#task-filters"}
                  data-v4tab={"task-filters"}
                  title={"Opens web tab 15 · Task filters"}
                  data-native-key="leads-retail-28"
                  onClick={(event) => ui.activate("leads-retail-28", event)}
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
                    data-native-key="leads-retail-29"
                  >
                    <rect
                      x={"3"}
                      y={"3"}
                      width={"18"}
                      height={"18"}
                      rx={"2"}
                      data-native-key="leads-retail-30"
                    ></rect>
                    <path d={"M9 11l2 2 4-4"} data-native-key="leads-retail-31"></path>
                  </svg>
                  {ui.text("leads-retail-32", "Tasks")}
                  <span
                    className={ui.className("leads-retail-33", "cnt")}
                    data-v6cnt={"task-filters"}
                    data-native-key="leads-retail-33"
                    onClick={(event) => ui.activate("leads-retail-33", event)}
                  >
                    {ui.text("leads-retail-34", "11")}
                  </span>
                </a>
                <a
                  className={ui.className("leads-retail-35", "nav-item active")}
                  href={"#leads"}
                  data-v4tab={"leads"}
                  title={"Opens web tab 1 · Leads grid"}
                  data-native-key="leads-retail-35"
                  onClick={(event) => ui.activate("leads-retail-35", event)}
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
                    data-native-key="leads-retail-36"
                  >
                    <path d={"M3 3v18h18M7 14l4-4 4 4 5-5"} data-native-key="leads-retail-37"></path>
                  </svg>
                  {ui.text("leads-retail-38", "Leads")}
                  <span
                    className={ui.className("leads-retail-39", "cnt")}
                    data-v6cnt={"leads"}
                    data-native-key="leads-retail-39"
                    onClick={(event) => ui.activate("leads-retail-39", event)}
                  >
                    {ui.text("leads-retail-40", "26")}
                  </span>
                </a>
                <a
                  className={ui.className("leads-retail-41", "nav-item")}
                  href={"#vendors"}
                  data-v4tab={"vendors"}
                  title={"Opens web tab 4 · Vendors"}
                  data-native-key="leads-retail-41"
                  onClick={(event) => ui.activate("leads-retail-41", event)}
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
                    data-native-key="leads-retail-42"
                  >
                    <path d={"M3 7h11v8H3zM14 10h4l3 3v2h-7z"} data-native-key="leads-retail-43"></path>
                    <circle cx={"7"} cy={"17"} r={"2"} data-native-key="leads-retail-44"></circle>
                    <circle cx={"17"} cy={"17"} r={"2"} data-native-key="leads-retail-45"></circle>
                  </svg>
                  {ui.text("leads-retail-46", "Vendors")}
                  <span
                    className={ui.className("leads-retail-47", "cnt")}
                    data-v6cnt={"vendors"}
                    data-native-key="leads-retail-47"
                    onClick={(event) => ui.activate("leads-retail-47", event)}
                  >
                    {ui.text("leads-retail-48", "11")}
                  </span>
                </a>
                <a
                  className={ui.className("leads-retail-49", "nav-item")}
                  href={"#inventory"}
                  data-v4tab={"inventory"}
                  title={"Opens web tab 24 · Inventory"}
                  data-native-key="leads-retail-49"
                  onClick={(event) => ui.activate("leads-retail-49", event)}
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
                    data-native-key="leads-retail-50"
                  >
                    <path d={"M21 8l-9-5-9 5v8l9 5 9-5z"} data-native-key="leads-retail-51"></path>
                    <path d={"M3 8l9 5 9-5M12 13v8"} data-native-key="leads-retail-52"></path>
                  </svg>
                  {ui.text("leads-retail-53", "Inventory ")}
                  <span
                    className={ui.className("leads-retail-54", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="leads-retail-54"
                  >
                    {ui.text("leads-retail-55", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("leads-retail-56", "nav-item")}
                  href={"#people"}
                  data-v4tab={"people"}
                  title={"Opens web tab 23 · People"}
                  data-native-key="leads-retail-56"
                  onClick={(event) => ui.activate("leads-retail-56", event)}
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
                    data-native-key="leads-retail-57"
                  >
                    <circle cx={"9"} cy={"7"} r={"4"} data-native-key="leads-retail-58"></circle>
                    <path
                      d={"M2 21v-2a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v2"}
                      data-native-key="leads-retail-59"
                    ></path>
                  </svg>
                  {ui.text("leads-retail-60", "People ")}
                  <span
                    className={ui.className("leads-retail-61", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="leads-retail-61"
                  >
                    {ui.text("leads-retail-62", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("leads-retail-63", "nav-item")}
                  href={"#leave-appeals"}
                  data-v4tab={"leave-appeals"}
                  title={"Opens web tab 18 · Leave appeals"}
                  data-native-key="leads-retail-63"
                  onClick={(event) => ui.activate("leads-retail-63", event)}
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
                    data-native-key="leads-retail-64"
                  >
                    <rect
                      x={"3"}
                      y={"5"}
                      width={"18"}
                      height={"16"}
                      rx={"2"}
                      data-native-key="leads-retail-65"
                    ></rect>
                    <path d={"M3 10h18M8 3v4M16 3v4M9 15l2 2 4-4"} data-native-key="leads-retail-66"></path>
                  </svg>
                  {ui.text("leads-retail-67", "Leave ")}
                  <span
                    className={ui.className("leads-retail-68", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="leads-retail-68"
                  >
                    {ui.text("leads-retail-69", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("leads-retail-70", "nav-item")}
                  href={"#field-activity"}
                  data-v4tab={"field-activity"}
                  title={"Opens tab 13 · Field Activity"}
                  data-native-key="leads-retail-70"
                  onClick={(event) => ui.activate("leads-retail-70", event)}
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
                    data-native-key="leads-retail-71"
                  >
                    <circle cx={"12"} cy={"10"} r={"3"} data-native-key="leads-retail-72"></circle>
                    <path
                      d={"M12 2a8 8 0 0 0-8 8c0 6 8 12 8 12s8-6 8-12a8 8 0 0 0-8-8z"}
                      data-native-key="leads-retail-73"
                    ></path>
                  </svg>
                  {ui.text("leads-retail-74", "Field Activity")}
                </a>
                <a
                  className={ui.className("leads-retail-75", "nav-item")}
                  href={"#announcements"}
                  data-v4tab={"announcements"}
                  title={"Opens web tab 19 · Announcements"}
                  data-native-key="leads-retail-75"
                  onClick={(event) => ui.activate("leads-retail-75", event)}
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
                    data-native-key="leads-retail-76"
                  >
                    <path
                      d={
                        "M3 11v2a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1zM15 8.5a5 5 0 0 1 0 7M18 6a8.5 8.5 0 0 1 0 12"
                      }
                      data-native-key="leads-retail-77"
                    ></path>
                  </svg>
                  {ui.text("leads-retail-78", "Announcements ")}
                  <span
                    className={ui.className("leads-retail-79", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="leads-retail-79"
                  >
                    {ui.text("leads-retail-80", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("leads-retail-81", "nav-item")}
                  href={"#reports"}
                  data-v4tab={"reports"}
                  title={"Opens web tab 10 · Reports & analytics"}
                  data-native-key="leads-retail-81"
                  onClick={(event) => ui.activate("leads-retail-81", event)}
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
                    data-native-key="leads-retail-82"
                  >
                    <path d={"M3 3v18h18"} data-native-key="leads-retail-83"></path>
                    <rect x={"7"} y={"13"} width={"3"} height={"5"} data-native-key="leads-retail-84"></rect>
                    <rect x={"12"} y={"9"} width={"3"} height={"9"} data-native-key="leads-retail-85"></rect>
                    <rect x={"17"} y={"6"} width={"3"} height={"12"} data-native-key="leads-retail-86"></rect>
                  </svg>
                  {ui.text("leads-retail-87", "Reports")}
                </a>
              </div>
              {ui.text("leads-retail-88", "\n    ")}
              <div className={ui.className("leads-retail-89", "nav-group")} data-native-key="leads-retail-89">
                <h6 data-native-key="leads-retail-90">{ui.text("leads-retail-91", "Admin")}</h6>
                <a
                  className={ui.className("leads-retail-92", "nav-item")}
                  href={"#priority"}
                  data-v4tab={"priority"}
                  title={"Opens web tab 9 · Priority parameters"}
                  data-native-key="leads-retail-92"
                  onClick={(event) => ui.activate("leads-retail-92", event)}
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
                    data-native-key="leads-retail-93"
                  >
                    <path
                      d={"M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"}
                      data-native-key="leads-retail-94"
                    ></path>
                  </svg>
                  {ui.text("leads-retail-95", "Priority parameters")}
                </a>
                <a
                  className={ui.className("leads-retail-96", "nav-item")}
                  href={"#masters"}
                  data-v4tab={"masters"}
                  title={"Opens web tab 11 · Masters"}
                  data-native-key="leads-retail-96"
                  onClick={(event) => ui.activate("leads-retail-96", event)}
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
                    data-native-key="leads-retail-97"
                  >
                    <ellipse cx={"12"} cy={"5"} rx={"8"} ry={"3"} data-native-key="leads-retail-98"></ellipse>
                    <path
                      d={"M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"}
                      data-native-key="leads-retail-99"
                    ></path>
                  </svg>
                  {ui.text("leads-retail-100", "Masters")}
                  <span
                    className={ui.className("leads-retail-101", "cnt v10cnt")}
                    title={"2 new items waiting for approval"}
                    data-native-key="leads-retail-101"
                  >
                    {ui.text("leads-retail-102", "2")}
                  </span>
                </a>
                <a
                  className={ui.className("leads-retail-103", "nav-item")}
                  href={"#reporting-timings"}
                  data-v4tab={"reporting-timings:roles"}
                  title={"Opens web tab 20 · Settings › Roles & permissions"}
                  data-native-key="leads-retail-103"
                  onClick={(event) => ui.activate("leads-retail-103", event)}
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
                    data-native-key="leads-retail-104"
                  >
                    <path
                      d={"M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"}
                      data-native-key="leads-retail-105"
                    ></path>
                    <path d={"M9 12l2 2 4-4"} data-native-key="leads-retail-106"></path>
                  </svg>
                  {ui.text("leads-retail-107", "Users & permissions")}
                </a>
                <a
                  className={ui.className("leads-retail-108", "nav-item")}
                  href={"#reporting-timings"}
                  data-v4tab={"reporting-timings:offices"}
                  title={"Opens web tab 20 · Settings › Offices"}
                  data-native-key="leads-retail-108"
                  onClick={(event) => ui.activate("leads-retail-108", event)}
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
                    data-native-key="leads-retail-109"
                  >
                    <path
                      d={"M4 21V5l8-3v19M12 8h8v13M2 21h20M8 9h.01M8 13h.01M8 17h.01M16 12h.01M16 16h.01"}
                      data-native-key="leads-retail-110"
                    ></path>
                  </svg>
                  {ui.text("leads-retail-111", "Offices")}
                </a>
                <a
                  className={ui.className("leads-retail-112", "nav-item")}
                  href={"#system-activity"}
                  data-v4tab={"system-activity"}
                  title={"Opens web tab 14 · System Activity"}
                  data-native-key="leads-retail-112"
                  onClick={(event) => ui.activate("leads-retail-112", event)}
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
                    data-native-key="leads-retail-113"
                  >
                    <path d={"M3 12h4l3-8 4 16 3-8h4"} data-native-key="leads-retail-114"></path>
                  </svg>
                  {ui.text("leads-retail-115", "System activity ")}
                  <span
                    className={ui.className("leads-retail-116", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="leads-retail-116"
                  >
                    {ui.text("leads-retail-117", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("leads-retail-118", "nav-item")}
                  href={"#reporting-timings"}
                  data-v4tab={"reporting-timings:timings"}
                  title={"Opens web tab 20 · Settings › Reporting timings"}
                  data-native-key="leads-retail-118"
                  onClick={(event) => ui.activate("leads-retail-118", event)}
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
                    data-native-key="leads-retail-119"
                  >
                    <circle cx={"12"} cy={"13"} r={"8"} data-native-key="leads-retail-120"></circle>
                    <path d={"M12 9v4l2 2M10 2h4"} data-native-key="leads-retail-121"></path>
                  </svg>
                  {ui.text("leads-retail-122", "Reporting timings ")}
                  <span
                    className={ui.className("leads-retail-123", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="leads-retail-123"
                  >
                    {ui.text("leads-retail-124", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("leads-retail-125", "nav-item")}
                  href={"#reporting-timings"}
                  data-v4tab={"reporting-timings:general"}
                  title={"Opens web tab 20 · Settings › General"}
                  data-native-key="leads-retail-125"
                  onClick={(event) => ui.activate("leads-retail-125", event)}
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
                    data-native-key="leads-retail-126"
                  >
                    <circle cx={"12"} cy={"12"} r={"3"} data-native-key="leads-retail-127"></circle>
                    <path
                      d={
                        "M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1 7 17M17 7l2.1-2.1"
                      }
                      data-native-key="leads-retail-128"
                    ></path>
                  </svg>
                  {ui.text("leads-retail-129", "Settings")}
                </a>
                <a
                  className={ui.className("leads-retail-130", "nav-item")}
                  href={"#task-filters"}
                  data-v4tab={"task-filters:trash"}
                  title={"Opens web tab 15 · Admin › Trash"}
                  data-native-key="leads-retail-130"
                  onClick={(event) => ui.activate("leads-retail-130", event)}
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
                    data-native-key="leads-retail-131"
                  >
                    <path
                      d={"M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14M10 11v6M14 11v6"}
                      data-native-key="leads-retail-132"
                    ></path>
                  </svg>
                  {ui.text("leads-retail-133", "Trash ")}
                  <span
                    className={ui.className("leads-retail-134", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="leads-retail-134"
                  >
                    {ui.text("leads-retail-135", "new")}
                  </span>
                </a>
              </div>
              {ui.text("leads-retail-136", "\n  ")}
            </nav>
            {ui.text("leads-retail-137", "\n  ")}
            <div
              className={ui.className("leads-retail-138", "side-foot v5me")}
              role={"button"}
              tabIndex={"0"}
              aria-haspopup={"menu"}
              title={"Account · profile, help, sign out"}
              data-native-key="leads-retail-138"
              onClick={(event) => ui.account(event)}
            >
              <div className={ui.className("leads-retail-139", "avatar")} data-native-key="leads-retail-139">
                {ui.identity("initials")}
              </div>
              <div data-native-key="leads-retail-141">
                <div
                  className={ui.className("leads-retail-142", "ws-name")}
                  data-native-key="leads-retail-142"
                >
                  {ui.identity("name")}
                </div>
                <div
                  className={ui.className("leads-retail-144", "ws-meta")}
                  data-native-key="leads-retail-144"
                >
                  {ui.identity("meta")}
                </div>
              </div>
            </div>
            {ui.text("leads-retail-146", "\n")}
          </aside>
          <div className={ui.className("leads-retail-147", "app-main")} data-native-key="leads-retail-147">
            <div className={ui.className("leads-retail-148", "topbar")} data-native-key="leads-retail-148">
              <div data-native-key="leads-retail-149">
                <div className={ui.className("leads-retail-150", "crumb")} data-native-key="leads-retail-150">
                  <a
                    href={"#today"}
                    className={ui.className("leads-retail-151", "v7cl")}
                    data-native-key="leads-retail-151"
                    onClick={(event) => ui.activate("leads-retail-151", event)}
                  >
                    {ui.text("leads-retail-152", "Workspace")}
                  </a>
                  {ui.text("leads-retail-153", " ")}
                  <i className={ui.className("leads-retail-154", "v7cs")} data-native-key="leads-retail-154">
                    {ui.text("leads-retail-155", "›")}
                  </i>
                  {ui.text("leads-retail-156", " ")}
                  <a
                    href={"#leads"}
                    className={ui.className("leads-retail-157", "v7cl")}
                    data-native-key="leads-retail-157"
                    onClick={(event) => ui.activate("leads-retail-157", event)}
                  >
                    {ui.text("leads-retail-158", "Leads")}
                  </a>
                  {ui.text("leads-retail-159", " ")}
                  <i className={ui.className("leads-retail-160", "v7cs")} data-native-key="leads-retail-160">
                    {ui.text("leads-retail-161", "›")}
                  </i>
                  {ui.text("leads-retail-162", " ")}
                  <b data-native-key="leads-retail-163">{ui.text("leads-retail-164", "Retail Business")}</b>
                </div>
                <h1 data-native-key="leads-retail-165">{ui.heading("leads-retail-166", "Leads")}</h1>
              </div>
              <div
                className={ui.className("leads-retail-167", "seg v12tabs")}
                style={{ marginLeft: "14px" }}
                data-native-key="leads-retail-167"
              >
                <button
                  type={"button"}
                  data-seg={"ind"}
                  className={ui.className("leads-retail-168", "")}
                  aria-pressed={"false"}
                  data-native-key="leads-retail-168"
                  onClick={(event) => ui.activate("leads-retail-168", event)}
                >
                  {ui.text("leads-retail-169", "Industrial")}
                </button>
                <button
                  type={"button"}
                  data-seg={"retail"}
                  className={ui.className("leads-retail-170", "on")}
                  aria-pressed={"true"}
                  data-native-key="leads-retail-170"
                  onClick={(event) => ui.activate("leads-retail-170", event)}
                >
                  {ui.text("leads-retail-171", "Retail Business")}
                </button>
                <button
                  type={"button"}
                  data-seg={"teaas"}
                  aria-pressed={"false"}
                  data-native-key="leads-retail-172"
                  onClick={(event) => ui.activate("leads-retail-172", event)}
                >
                  {ui.text("leads-retail-173", "SAAS / TEaaS")}
                </button>
              </div>
              <span className={ui.className("leads-retail-174", "mk")} data-native-key="leads-retail-174">
                {ui.text("leads-retail-175", "1")}
              </span>
              <div
                className={ui.className("leads-retail-176", "cmdk")}
                role={"button"}
                tabIndex={"0"}
                title={"Search · ⌘K"}
                data-native-key="leads-retail-176"
                onClick={(event) => ui.activate("leads-retail-176", event)}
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
                  data-native-key="leads-retail-177"
                >
                  <circle cx={"11"} cy={"11"} r={"7"} data-native-key="leads-retail-178"></circle>
                  <path d={"M20 20l-3.5-3.5"} data-native-key="leads-retail-179"></path>
                </svg>
                {ui.text("leads-retail-180", " Search leads, tasks, vendors… ")}
                <kbd data-native-key="leads-retail-181">{ui.text("leads-retail-182", "⌘K")}</kbd>
              </div>
            </div>
            {ui.text("leads-retail-183", "\n")}
            <div className={ui.className("leads-retail-184", "content")} data-native-key="leads-retail-184">
              {ui.text("leads-retail-185", "\n  ")}
              <div
                className={ui.className("leads-retail-186", "kpis")}
                style={{ display: "none" }}
                data-native-key="leads-retail-186"
              >
                {ui.text("leads-retail-187", "\n    ")}
                <div className={ui.className("leads-retail-188", "kpi")} data-native-key="leads-retail-188">
                  <div
                    className={ui.className("leads-retail-189", "v")}
                    id={"kOpen"}
                    data-native-key="leads-retail-189"
                  >
                    {ui.text("leads-retail-190", "26")}
                  </div>
                  <div className={ui.className("leads-retail-191", "l")} data-native-key="leads-retail-191">
                    {ui.text("leads-retail-192", "Open leads")}
                  </div>
                  <div className={ui.className("leads-retail-193", "s")} data-native-key="leads-retail-193">
                    <span id={"kOpenS"} data-native-key="leads-retail-194">
                      {ui.text("leads-retail-195", "29 total · 3 won")}
                    </span>
                    <span
                      className={ui.className("leads-retail-196", "mk")}
                      data-native-key="leads-retail-196"
                    >
                      {ui.text("leads-retail-197", "2")}
                    </span>
                  </div>
                </div>
                {ui.text("leads-retail-198", "\n    ")}
                <div
                  className={ui.className("leads-retail-199", "kpi good")}
                  data-native-key="leads-retail-199"
                >
                  <div
                    className={ui.className("leads-retail-200", "v")}
                    id={"kHigh"}
                    data-native-key="leads-retail-200"
                  >
                    {ui.text("leads-retail-201", "13")}
                  </div>
                  <div className={ui.className("leads-retail-202", "l")} data-native-key="leads-retail-202">
                    {ui.text("leads-retail-203", "High priority")}
                  </div>
                  <div
                    className={ui.className("leads-retail-204", "s")}
                    id={"kHighS"}
                    data-native-key="leads-retail-204"
                  >
                    {ui.text("leads-retail-205", "score ≥ 70 · 8 medium · 5 low")}
                  </div>
                </div>
                {ui.text("leads-retail-206", "\n    ")}
                <div
                  className={ui.className("leads-retail-207", "kpi alert v4-card")}
                  data-v4tab={"lead-followups"}
                  title={"Opens web tab 17 · Lead follow-ups"}
                  data-native-key="leads-retail-207"
                  onClick={(event) => ui.activate("leads-retail-207", event)}
                >
                  <div
                    className={ui.className("leads-retail-208", "v")}
                    id={"kDue"}
                    data-native-key="leads-retail-208"
                  >
                    {ui.text("leads-retail-209", "9")}
                  </div>
                  <div className={ui.className("leads-retail-210", "l")} data-native-key="leads-retail-210">
                    {ui.text("leads-retail-211", "Follow-ups due")}
                  </div>
                  <div
                    className={ui.className("leads-retail-212", "s")}
                    id={"kDueS"}
                    data-native-key="leads-retail-212"
                  >
                    {ui.text("leads-retail-213", "6 overdue · 3 today")}
                  </div>
                  <span
                    className={ui.className("leads-retail-214", "v4-kl")}
                    data-native-key="leads-retail-214"
                  >
                    {ui.text("leads-retail-215", "Follow-up reminders →")}
                  </span>
                </div>
                {ui.text("leads-retail-216", "\n    ")}
                <div className={ui.className("leads-retail-217", "kpi")} data-native-key="leads-retail-217">
                  <div
                    className={ui.className("leads-retail-218", "v")}
                    id={"kKg"}
                    data-native-key="leads-retail-218"
                  >
                    {ui.text("leads-retail-219", "1,013 t")}
                  </div>
                  <div className={ui.className("leads-retail-220", "l")} data-native-key="leads-retail-220">
                    {ui.text("leads-retail-221", "Pipeline · LPG / month")}
                  </div>
                  <div
                    className={ui.className("leads-retail-222", "s")}
                    id={"kKgS"}
                    data-native-key="leads-retail-222"
                  >
                    {ui.text("leads-retail-223", "≈ 79 × 425 kg cylinders a day")}
                  </div>
                </div>
                {ui.text("leads-retail-224", "\n    ")}
                <div
                  className={ui.className("leads-retail-225", "kpi good")}
                  data-native-key="leads-retail-225"
                >
                  <div
                    className={ui.className("leads-retail-226", "v")}
                    id={"kSav"}
                    data-native-key="leads-retail-226"
                  >
                    {ui.text("leads-retail-227", "₹3.14 Cr")}
                  </div>
                  <div className={ui.className("leads-retail-228", "l")} data-native-key="leads-retail-228">
                    {ui.text("leads-retail-229", "Customer savings / month")}
                  </div>
                  <div className={ui.className("leads-retail-230", "s")} data-native-key="leads-retail-230">
                    {ui.text("leads-retail-231", "open leads at Dec-2026 prices")}
                  </div>
                </div>
                {ui.text("leads-retail-232", "\n    ")}
                <div className={ui.className("leads-retail-233", "kpi")} data-native-key="leads-retail-233">
                  <div
                    className={ui.className("leads-retail-234", "v")}
                    id={"kWon"}
                    data-native-key="leads-retail-234"
                  >
                    {ui.text("leads-retail-235", "290 t")}
                  </div>
                  <div className={ui.className("leads-retail-236", "l")} data-native-key="leads-retail-236">
                    {ui.text("leads-retail-237", "Won · LPG / month")}
                  </div>
                  <div
                    className={ui.className("leads-retail-238", "s")}
                    id={"kWonS"}
                    data-native-key="leads-retail-238"
                  >
                    {ui.text("leads-retail-239", "3 plants supplied")}
                  </div>
                </div>
                {ui.text("leads-retail-240", "\n  ")}
              </div>
              {ui.text("leads-retail-241", "\n  ")}
              <div
                className={ui.className("leads-retail-242", "toolbar")}
                style={{ flexWrap: "wrap", rowGap: "8px", display: "none" }}
                data-native-key="leads-retail-242"
              >
                {ui.text("leads-retail-243", "\n    ")}
                <div className={ui.className("leads-retail-244", "grow")} data-native-key="leads-retail-244">
                  <input
                    className={ui.className("leads-retail-245", "input")}
                    id={"ldQ"}
                    placeholder={"Search company, city, state, contact, phone, notes…"}
                    data-native-key="leads-retail-245"
                    value={ui.value("leads-retail-245", "")}
                    onChange={(event) => ui.change("leads-retail-245", event.target.value, event)}
                  />
                </div>
                {ui.text("leads-retail-246", "\n    ")}
                <select
                  className={ui.className("leads-retail-247", "select")}
                  id={"ldState"}
                  style={{ width: "150px" }}
                  data-native-key="leads-retail-247"
                  value={ui.value("leads-retail-247", "")}
                  onChange={(event) => ui.change("leads-retail-247", event.target.value, event)}
                >
                  <option data-native-key="leads-retail-248">
                    {ui.text("leads-retail-249", "All states")}
                  </option>
                  <option data-native-key="leads-retail-250">
                    {ui.text("leads-retail-251", "Telangana")}
                  </option>
                  <option data-native-key="leads-retail-252">
                    {ui.text("leads-retail-253", "Andhra Pradesh")}
                  </option>
                  <option data-native-key="leads-retail-254">
                    {ui.text("leads-retail-255", "Karnataka")}
                  </option>
                  <option data-native-key="leads-retail-256">{ui.text("leads-retail-257", "Odisha")}</option>
                  <option data-native-key="leads-retail-258">
                    {ui.text("leads-retail-259", "Maharashtra")}
                  </option>
                </select>
                {ui.text("leads-retail-260", "\n    ")}
                <select
                  className={ui.className("leads-retail-261", "select")}
                  id={"ldOwner"}
                  style={{ width: "210px" }}
                  data-native-key="leads-retail-261"
                  value={ui.value("leads-retail-261", "")}
                  onChange={(event) => ui.change("leads-retail-261", event.target.value, event)}
                >
                  <option data-native-key="leads-retail-262">
                    {ui.text("leads-retail-263", "All sales engineers")}
                  </option>
                  <option data-native-key="leads-retail-264">
                    {ui.text("leads-retail-265", "Sneha Verma · Telangana")}
                  </option>
                  <option data-native-key="leads-retail-266">
                    {ui.text("leads-retail-267", "Akshay · Telangana")}
                  </option>
                  <option data-native-key="leads-retail-268">
                    {ui.text("leads-retail-269", "Ravi Kumar · Telangana")}
                  </option>
                  <option data-native-key="leads-retail-270">
                    {ui.text("leads-retail-271", "Anil · Telangana")}
                  </option>
                  <option data-native-key="leads-retail-272">
                    {ui.text("leads-retail-273", "Dhiraj · Telangana")}
                  </option>
                  <option data-native-key="leads-retail-274">
                    {ui.text("leads-retail-275", "Naveen Kumar S · Andhra Pradesh")}
                  </option>
                  <option data-native-key="leads-retail-276">
                    {ui.text("leads-retail-277", "Ravi Teja · Karnataka")}
                  </option>
                  <option data-native-key="leads-retail-278">
                    {ui.text("leads-retail-279", "Bijay Nayak · Odisha")}
                  </option>
                  <option data-native-key="leads-retail-280">
                    {ui.text("leads-retail-281", "Amit Patil · Maharashtra")}
                  </option>
                  <option data-native-key="leads-retail-282">
                    {ui.text("leads-retail-283", "Unassigned")}
                  </option>
                </select>
                <span className={ui.className("leads-retail-284", "mk")} data-native-key="leads-retail-284">
                  {ui.text("leads-retail-285", "3")}
                </span>
                {ui.text("leads-retail-286", "\n    ")}
                <select
                  className={ui.className("leads-retail-287", "select")}
                  id={"ldStage"}
                  style={{ width: "140px" }}
                  data-native-key="leads-retail-287"
                  value={ui.value("leads-retail-287", "")}
                  onChange={(event) => ui.change("leads-retail-287", event.target.value, event)}
                >
                  <option data-native-key="leads-retail-288">
                    {ui.text("leads-retail-289", "All stages")}
                  </option>
                  <option data-native-key="leads-retail-290">{ui.text("leads-retail-291", "New")}</option>
                  <option data-native-key="leads-retail-292">
                    {ui.text("leads-retail-293", "Contacted")}
                  </option>
                  <option data-native-key="leads-retail-294">
                    {ui.text("leads-retail-295", "Qualified")}
                  </option>
                  <option data-native-key="leads-retail-296">
                    {ui.text("leads-retail-297", "Site Survey")}
                  </option>
                  <option data-native-key="leads-retail-298">
                    {ui.text("leads-retail-299", "Proposal Sent")}
                  </option>
                  <option data-native-key="leads-retail-300">
                    {ui.text("leads-retail-301", "Negotiation")}
                  </option>
                  <option data-native-key="leads-retail-302">{ui.text("leads-retail-303", "On Hold")}</option>
                  <option data-native-key="leads-retail-304">{ui.text("leads-retail-305", "Won")}</option>
                  <option data-native-key="leads-retail-306">{ui.text("leads-retail-307", "Lost")}</option>
                </select>
                {ui.text("leads-retail-308", "\n    ")}
                <select
                  className={ui.className("leads-retail-309", "select")}
                  id={"ldFuel"}
                  style={{ width: "130px" }}
                  data-native-key="leads-retail-309"
                  value={ui.value("leads-retail-309", "")}
                  onChange={(event) => ui.change("leads-retail-309", event.target.value, event)}
                >
                  <option data-native-key="leads-retail-310">
                    {ui.text("leads-retail-311", "All fuels")}
                  </option>
                  <optgroup label={"Liquid fuels"} data-native-key="leads-retail-312">
                    <option data-native-key="leads-retail-313">
                      {ui.text("leads-retail-314", "Furnace oil (FO)")}
                    </option>
                    <option data-native-key="leads-retail-315">
                      {ui.text("leads-retail-316", "LSHS (low-sulphur heavy stock)")}
                    </option>
                    <option data-native-key="leads-retail-317">
                      {ui.text("leads-retail-318", "Light diesel oil (LDO)")}
                    </option>
                    <option data-native-key="leads-retail-319">
                      {ui.text("leads-retail-320", "HSD / diesel")}
                    </option>
                    <option data-native-key="leads-retail-321">
                      {ui.text("leads-retail-322", "SKO / kerosene")}
                    </option>
                    <option data-native-key="leads-retail-323">
                      {ui.text("leads-retail-324", "Tyre pyrolysis oil (sold as LDO)")}
                    </option>
                    <option data-native-key="leads-retail-325">
                      {ui.text("leads-retail-326", "Plastic pyrolysis oil")}
                    </option>
                    <option data-native-key="leads-retail-327">
                      {ui.text("leads-retail-328", "Used / waste lube oil")}
                    </option>
                    <option data-native-key="leads-retail-329">
                      {ui.text("leads-retail-330", "Biodiesel (B100)")}
                    </option>
                    <option data-native-key="leads-retail-331">
                      {ui.text("leads-retail-332", "Naphtha")}
                    </option>
                    <option data-native-key="leads-retail-333">
                      {ui.text("leads-retail-334", "Spent solvent (co-fired)")}
                    </option>
                  </optgroup>
                  <optgroup label={"Solid fuels"} data-native-key="leads-retail-335">
                    <option data-native-key="leads-retail-336">
                      {ui.text("leads-retail-337", "Indian coal (G-grade)")}
                    </option>
                    <option data-native-key="leads-retail-338">
                      {ui.text("leads-retail-339", "Imported coal")}
                    </option>
                    <option data-native-key="leads-retail-340">
                      {ui.text("leads-retail-341", "Lignite")}
                    </option>
                    <option data-native-key="leads-retail-342">
                      {ui.text("leads-retail-343", "Pet coke")}
                    </option>
                    <option data-native-key="leads-retail-344">
                      {ui.text("leads-retail-345", "Met / foundry coke")}
                    </option>
                    <option data-native-key="leads-retail-346">
                      {ui.text("leads-retail-347", "Firewood")}
                    </option>
                    <option data-native-key="leads-retail-348">
                      {ui.text("leads-retail-349", "Biomass briquettes / pellets")}
                    </option>
                    <option data-native-key="leads-retail-350">
                      {ui.text("leads-retail-351", "Rice husk")}
                    </option>
                    <option data-native-key="leads-retail-352">
                      {ui.text("leads-retail-353", "Bagasse")}
                    </option>
                    <option data-native-key="leads-retail-354">
                      {ui.text("leads-retail-355", "Saw dust / wood chips")}
                    </option>
                    <option data-native-key="leads-retail-356">
                      {ui.text("leads-retail-357", "Groundnut / coconut shell")}
                    </option>
                    <option data-native-key="leads-retail-358">
                      {ui.text("leads-retail-359", "Agro-waste (mustard husk, cotton stalk)")}
                    </option>
                    <option data-native-key="leads-retail-360">
                      {ui.text("leads-retail-361", "Charcoal")}
                    </option>
                    <option data-native-key="leads-retail-362">
                      {ui.text("leads-retail-363", "Cow-dung cake")}
                    </option>
                    <option data-native-key="leads-retail-364">
                      {ui.text("leads-retail-365", "RDF / MSW pellets")}
                    </option>
                  </optgroup>
                </select>
                {ui.text("leads-retail-366", "\n    ")}
                <select
                  className={ui.className("leads-retail-367", "select")}
                  id={"ldPlant"}
                  style={{ width: "150px" }}
                  data-native-key="leads-retail-367"
                  value={ui.value("leads-retail-367", "")}
                  onChange={(event) => ui.change("leads-retail-367", event.target.value, event)}
                >
                  <option data-native-key="leads-retail-368">
                    {ui.text("leads-retail-369", "All plant types")}
                  </option>
                  <option data-native-key="leads-retail-370">
                    {ui.text("leads-retail-371", "Asphalt / hot mix plants")}
                  </option>
                  <option data-native-key="leads-retail-372">
                    {ui.text("leads-retail-373", "Hot-dip galvanizing")}
                  </option>
                  <option data-native-key="leads-retail-374">
                    {ui.text("leads-retail-375", "Pharma & bulk drugs")}
                  </option>
                  <option data-native-key="leads-retail-376">
                    {ui.text("leads-retail-377", "Food processing")}
                  </option>
                  <option data-native-key="leads-retail-378">
                    {ui.text("leads-retail-379", "Bakery & biscuits")}
                  </option>
                  <option data-native-key="leads-retail-380">{ui.text("leads-retail-381", "Dairy")}</option>
                  <option data-native-key="leads-retail-382">
                    {ui.text("leads-retail-383", "Edible oil refinery / solvent extraction")}
                  </option>
                  <option data-native-key="leads-retail-384">
                    {ui.text("leads-retail-385", "Textiles, dyeing & processing")}
                  </option>
                  <option data-native-key="leads-retail-386">
                    {ui.text("leads-retail-387", "Chemicals, dyes & paints")}
                  </option>
                  <option data-native-key="leads-retail-388">
                    {ui.text("leads-retail-389", "Powder coating & paint shops")}
                  </option>
                  <option data-native-key="leads-retail-390">
                    {ui.text("leads-retail-391", "Forging & heat treatment")}
                  </option>
                  <option data-native-key="leads-retail-392">{ui.text("leads-retail-393", "Foundry")}</option>
                  <option data-native-key="leads-retail-394">
                    {ui.text("leads-retail-395", "Steel re-rolling mills")}
                  </option>
                  <option data-native-key="leads-retail-396">
                    {ui.text("leads-retail-397", "Aluminium & non-ferrous")}
                  </option>
                  <option data-native-key="leads-retail-398">
                    {ui.text("leads-retail-399", "Ceramics, tiles & sanitaryware")}
                  </option>
                  <option data-native-key="leads-retail-400">{ui.text("leads-retail-401", "Glass")}</option>
                  <option data-native-key="leads-retail-402">
                    {ui.text("leads-retail-403", "Rubber & tyre")}
                  </option>
                  <option data-native-key="leads-retail-404">
                    {ui.text("leads-retail-405", "Paper & corrugated packaging")}
                  </option>
                  <option data-native-key="leads-retail-406">
                    {ui.text("leads-retail-407", "Distillery & brewery")}
                  </option>
                  <option data-native-key="leads-retail-408">
                    {ui.text("leads-retail-409", "Hotels, hospitals & laundries")}
                  </option>
                  <option data-native-key="leads-retail-410">
                    {ui.text("leads-retail-411", "Agro processing (rice, spices, tea, seeds)")}
                  </option>
                  <option data-native-key="leads-retail-412">
                    {ui.text("leads-retail-413", "Plastics & PVC")}
                  </option>
                  <option data-native-key="leads-retail-414">{ui.text("leads-retail-415", "Other")}</option>
                  <option data-native-key="leads-retail-416">
                    {ui.text("leads-retail-417", "Bitumen emulsion / modified bitumen")}
                  </option>
                  <option data-native-key="leads-retail-418">
                    {ui.text("leads-retail-419", "Ready-mix concrete / aggregate & sand drying")}
                  </option>
                  <option data-native-key="leads-retail-420">
                    {ui.text("leads-retail-421", "Precast concrete / AAC blocks")}
                  </option>
                  <option data-native-key="leads-retail-422">
                    {ui.text("leads-retail-423", "Cement & lime (mini kilns)")}
                  </option>
                  <option data-native-key="leads-retail-424">
                    {ui.text("leads-retail-425", "Wire drawing & annealing")}
                  </option>
                  <option data-native-key="leads-retail-426">
                    {ui.text("leads-retail-427", "Steel pipe & tube")}
                  </option>
                  <option data-native-key="leads-retail-428">
                    {ui.text("leads-retail-429", "Lead / zinc / battery recycling")}
                  </option>
                  <option data-native-key="leads-retail-430">
                    {ui.text("leads-retail-431", "Auto components")}
                  </option>
                  <option data-native-key="leads-retail-432">
                    {ui.text("leads-retail-433", "Electroplating / anodising")}
                  </option>
                  <option data-native-key="leads-retail-434">
                    {ui.text("leads-retail-435", "Agrochemicals & fertilisers")}
                  </option>
                  <option data-native-key="leads-retail-436">
                    {ui.text("leads-retail-437", "Resins, adhesives & polymers")}
                  </option>
                  <option data-native-key="leads-retail-438">
                    {ui.text("leads-retail-439", "Soap, detergent & cosmetics")}
                  </option>
                  <option data-native-key="leads-retail-440">
                    {ui.text("leads-retail-441", "Lubricants & grease blending")}
                  </option>
                  <option data-native-key="leads-retail-442">
                    {ui.text("leads-retail-443", "Solvent recovery / incineration")}
                  </option>
                  <option data-native-key="leads-retail-444">
                    {ui.text("leads-retail-445", "Snacks, namkeen & noodles")}
                  </option>
                  <option data-native-key="leads-retail-446">
                    {ui.text("leads-retail-447", "Beverages & bottling")}
                  </option>
                  <option data-native-key="leads-retail-448">
                    {ui.text("leads-retail-449", "Sugar & jaggery")}
                  </option>
                  <option data-native-key="leads-retail-450">
                    {ui.text("leads-retail-451", "Cashew & nut processing")}
                  </option>
                  <option data-native-key="leads-retail-452">
                    {ui.text("leads-retail-453", "Feed mills (cattle / poultry / aqua)")}
                  </option>
                  <option data-native-key="leads-retail-454">
                    {ui.text("leads-retail-455", "Seafood, meat & poultry processing")}
                  </option>
                  <option data-native-key="leads-retail-456">
                    {ui.text("leads-retail-457", "Tobacco curing")}
                  </option>
                  <option data-native-key="leads-retail-458">
                    {ui.text("leads-retail-459", "Cold storage / ice plants (absorption)")}
                  </option>
                  <option data-native-key="leads-retail-460">
                    {ui.text("leads-retail-461", "Spinning & weaving (sizing)")}
                  </option>
                  <option data-native-key="leads-retail-462">
                    {ui.text("leads-retail-463", "Garment laundry & finishing")}
                  </option>
                  <option data-native-key="leads-retail-464">
                    {ui.text("leads-retail-465", "Leather tanning & finishing")}
                  </option>
                  <option data-native-key="leads-retail-466">
                    {ui.text("leads-retail-467", "Printing & lamination")}
                  </option>
                  <option data-native-key="leads-retail-468">
                    {ui.text("leads-retail-469", "Refractory & insulation")}
                  </option>
                  <option data-native-key="leads-retail-470">
                    {ui.text("leads-retail-471", "Enamel, frit & glaze")}
                  </option>
                  <option data-native-key="leads-retail-472">
                    {ui.text("leads-retail-473", "FRP & composites")}
                  </option>
                  <option data-native-key="leads-retail-474">
                    {ui.text("leads-retail-475", "Foam, mattress & coir")}
                  </option>
                  <option data-native-key="leads-retail-476">
                    {ui.text("leads-retail-477", "Plywood, timber & MDF")}
                  </option>
                  <option data-native-key="leads-retail-478">
                    {ui.text("leads-retail-479", "Match, agarbatti & candles")}
                  </option>
                  <option data-native-key="leads-retail-480">
                    {ui.text("leads-retail-481", "Crematoria")}
                  </option>
                  <option data-native-key="leads-retail-482">
                    {ui.text("leads-retail-483", "Laboratories & R&D")}
                  </option>
                  <option data-native-key="leads-retail-484">
                    {ui.text("leads-retail-485", "DG-set / captive power")}
                  </option>
                  <option data-native-key="leads-retail-486">
                    {ui.text("leads-retail-487", "Captive steam / hot-water utility")}
                  </option>
                  <option data-native-key="leads-retail-488">
                    {ui.text("leads-retail-489", "Cooling via absorption chiller")}
                  </option>
                </select>
                {ui.text("leads-retail-490", "\n    ")}
                <select
                  className={ui.className("leads-retail-491", "select")}
                  id={"ldPrio"}
                  style={{ width: "130px" }}
                  data-native-key="leads-retail-491"
                  value={ui.value("leads-retail-491", "")}
                  onChange={(event) => ui.change("leads-retail-491", event.target.value, event)}
                >
                  <option data-native-key="leads-retail-492">
                    {ui.text("leads-retail-493", "All priorities")}
                  </option>
                  <option data-native-key="leads-retail-494">{ui.text("leads-retail-495", "High")}</option>
                  <option data-native-key="leads-retail-496">{ui.text("leads-retail-497", "Medium")}</option>
                  <option data-native-key="leads-retail-498">{ui.text("leads-retail-499", "Low")}</option>
                  <option data-native-key="leads-retail-500">{ui.text("leads-retail-501", "Won")}</option>
                </select>
                {ui.text("leads-retail-502", "\n  ")}
              </div>
              {ui.text("leads-retail-503", "\n  ")}
              <div
                className={ui.className("leads-retail-504", "toolbar")}
                style={{ marginTop: "-4px", display: "none" }}
                data-native-key="leads-retail-504"
              >
                {ui.text("leads-retail-505", "\n    ")}
                <span
                  className={ui.className("leads-retail-506", "chip")}
                  id={"ldMineChip"}
                  style={{ cursor: "pointer" }}
                  data-native-key="leads-retail-506"
                >
                  {ui.text("leads-retail-507", "My leads")}
                </span>
                {ui.text("leads-retail-508", "\n    ")}
                <span
                  className={ui.className("leads-retail-509", "chip")}
                  id={"ldDueChip"}
                  style={{ cursor: "pointer" }}
                  data-native-key="leads-retail-509"
                >
                  {ui.text("leads-retail-510", "Follow-ups due ")}
                  <span
                    className={ui.className("leads-retail-511", "cnt")}
                    data-native-key="leads-retail-511"
                  >
                    {ui.text("leads-retail-512", "9")}
                  </span>
                </span>
                {ui.text("leads-retail-513", "\n    ")}
                <span
                  className={ui.className("leads-retail-514", "chip")}
                  id={"ldOpenChip"}
                  style={{ cursor: "pointer" }}
                  data-native-key="leads-retail-514"
                >
                  {ui.text("leads-retail-515", "Open only")}
                </span>
                {ui.text("leads-retail-516", "\n    ")}
                <a
                  href={"#"}
                  id={"ldClear"}
                  hidden={true}
                  style={{ fontSize: "12px", fontWeight: "600", color: "var(--primary)" }}
                  data-native-key="leads-retail-517"
                  onClick={(event) => ui.activate("leads-retail-517", event)}
                >
                  {ui.text("leads-retail-518", "Clear filters")}
                </a>
                {ui.text("leads-retail-519", "\n    ")}
                <span
                  id={"ldScope"}
                  style={{ fontSize: "12px", color: "var(--muted)" }}
                  data-native-key="leads-retail-520"
                ></span>
                {ui.text("leads-retail-521", "\n    ")}
                <span style={{ flex: "1" }} data-native-key="leads-retail-522"></span>
                {ui.text("leads-retail-523", "\n    ")}
                <span
                  className={ui.className("leads-retail-524", "count")}
                  id={"ldCount"}
                  data-native-key="leads-retail-524"
                >
                  {ui.text("leads-retail-525", "29 of 29")}
                </span>
                {ui.text("leads-retail-526", "\n    ")}
                <button
                  className={ui.className("leads-retail-527", "btn")}
                  type={"button"}
                  data-native-key="leads-retail-527"
                  onClick={(event) => ui.activate("leads-retail-527", event)}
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
                    data-native-key="leads-retail-528"
                  >
                    <path d={"M12 21V9M6 13l6-6 6 6M4 3h16"} data-native-key="leads-retail-529"></path>
                  </svg>
                  {ui.text("leads-retail-530", " Import")}
                </button>
                {ui.text("leads-retail-531", "\n    ")}
                <button
                  className={ui.className("leads-retail-532", "btn")}
                  type={"button"}
                  data-native-key="leads-retail-532"
                  onClick={(event) => ui.activate("leads-retail-532", event)}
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
                    data-native-key="leads-retail-533"
                  >
                    <path d={"M12 3v12M6 11l6 6 6-6M4 21h16"} data-native-key="leads-retail-534"></path>
                  </svg>
                  {ui.text("leads-retail-535", " Download ")}
                  <span
                    className={ui.className("leads-retail-536", "muted")}
                    data-native-key="leads-retail-536"
                  >
                    {ui.text("leads-retail-537", "CSV · Excel")}
                  </span>
                </button>
                <span className={ui.className("leads-retail-538", "mk")} data-native-key="leads-retail-538">
                  {ui.text("leads-retail-539", "9")}
                </span>
                {ui.text("leads-retail-540", "\n    ")}
                <button
                  className={ui.className("leads-retail-541", "btn primary")}
                  type={"button"}
                  data-native-key="leads-retail-541"
                  onClick={(event) => ui.activate("leads-retail-541", event)}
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
                    data-native-key="leads-retail-542"
                  >
                    <path d={"M12 5v14M5 12h14"} data-native-key="leads-retail-543"></path>
                  </svg>
                  {ui.text("leads-retail-544", " New lead")}
                </button>
                {ui.text("leads-retail-545", "\n  ")}
              </div>
              {ui.text("leads-retail-546", "\n  ")}
              <div
                className={ui.className("leads-retail-547", "v12note")}
                style={{ display: "none" }}
                data-native-key="leads-retail-547"
              >
                {ui.text("leads-retail-548", "Sorted by ")}
                <b data-native-key="leads-retail-549">{ui.text("leads-retail-550", "Score")}</b>
                {ui.text(
                  "leads-retail-551",
                  ", high to low. Click any column heading to sort; click again to reverse.",
                )}
              </div>
              <div
                className={ui.className("leads-retail-552", "tablewrap")}
                style={{ display: "none" }}
                data-native-key="leads-retail-552"
              >
                <table data-native-key="leads-retail-553">
                  {ui.text("leads-retail-554", "\n    ")}
                  <thead data-native-key="leads-retail-555">
                    <tr
                      data-native-key="leads-retail-556"
                      onClick={(event) => ui.activate("leads-retail-556", event)}
                    >
                      <th
                        className={ui.className("leads-retail-557", "sno")}
                        data-native-key="leads-retail-557"
                        onClick={(event) => ui.activate("leads-retail-557", event)}
                      >
                        {ui.text("leads-retail-558", "S.No")}
                      </th>
                      <th
                        className={ui.className("leads-retail-559", "v12s")}
                        tabIndex={"0"}
                        title={"Sort by Company"}
                        aria-sort={"none"}
                        data-native-key="leads-retail-559"
                        onClick={(event) => ui.activate("leads-retail-559", event)}
                      >
                        {ui.text("leads-retail-560", "Company")}
                        <span
                          className={ui.className("leads-retail-561", "v12a")}
                          aria-hidden={"true"}
                          data-native-key="leads-retail-561"
                        >
                          {ui.text("leads-retail-562", "▾")}
                        </span>
                      </th>
                      <th
                        className={ui.className("leads-retail-563", "v12s")}
                        tabIndex={"0"}
                        title={"Sort by City"}
                        aria-sort={"none"}
                        data-native-key="leads-retail-563"
                        onClick={(event) => ui.activate("leads-retail-563", event)}
                      >
                        {ui.text("leads-retail-564", "City")}
                        <span
                          className={ui.className("leads-retail-565", "v12a")}
                          aria-hidden={"true"}
                          data-native-key="leads-retail-565"
                        >
                          {ui.text("leads-retail-566", "▾")}
                        </span>
                      </th>
                      <th
                        className={ui.className("leads-retail-567", "v12s")}
                        tabIndex={"0"}
                        title={"Sort by Plant type"}
                        aria-sort={"none"}
                        data-native-key="leads-retail-567"
                        onClick={(event) => ui.activate("leads-retail-567", event)}
                      >
                        {ui.text("leads-retail-568", "Plant type")}
                        <span
                          className={ui.className("leads-retail-569", "v12a")}
                          aria-hidden={"true"}
                          data-native-key="leads-retail-569"
                        >
                          {ui.text("leads-retail-570", "▾")}
                        </span>
                      </th>
                      <th
                        className={ui.className("leads-retail-571", "v12s")}
                        tabIndex={"0"}
                        title={"Sort by Contact"}
                        aria-sort={"none"}
                        data-native-key="leads-retail-571"
                        onClick={(event) => ui.activate("leads-retail-571", event)}
                      >
                        {ui.text("leads-retail-572", "Contact")}
                        <span
                          className={ui.className("leads-retail-573", "v12a")}
                          aria-hidden={"true"}
                          data-native-key="leads-retail-573"
                        >
                          {ui.text("leads-retail-574", "▾")}
                        </span>
                      </th>
                      <th
                        className={ui.className("leads-retail-575", "v12s")}
                        tabIndex={"0"}
                        title={"Sort by Fuel"}
                        aria-sort={"none"}
                        data-native-key="leads-retail-575"
                        onClick={(event) => ui.activate("leads-retail-575", event)}
                      >
                        {ui.text("leads-retail-576", "Fuel")}
                        <span
                          className={ui.className("leads-retail-577", "v12a")}
                          aria-hidden={"true"}
                          data-native-key="leads-retail-577"
                        >
                          {ui.text("leads-retail-578", "▾")}
                        </span>
                      </th>
                      <th
                        className={ui.className("leads-retail-579", "r v12s")}
                        tabIndex={"0"}
                        title={"Sort by Monthly L"}
                        aria-sort={"none"}
                        data-native-key="leads-retail-579"
                        onClick={(event) => ui.activate("leads-retail-579", event)}
                      >
                        {ui.text("leads-retail-580", "Monthly L")}
                        <span
                          className={ui.className("leads-retail-581", "v12a")}
                          aria-hidden={"true"}
                          data-native-key="leads-retail-581"
                        >
                          {ui.text("leads-retail-582", "▾")}
                        </span>
                        <span
                          className={ui.className("leads-retail-583", "mk")}
                          data-native-key="leads-retail-583"
                        >
                          {ui.text("leads-retail-584", "4")}
                        </span>
                      </th>
                      <th
                        className={ui.className("leads-retail-585", "r v12s")}
                        tabIndex={"0"}
                        title={"Sort by Hrs/day"}
                        aria-sort={"none"}
                        data-native-key="leads-retail-585"
                        onClick={(event) => ui.activate("leads-retail-585", event)}
                      >
                        {ui.text("leads-retail-586", "Hrs/day")}
                        <span
                          className={ui.className("leads-retail-587", "v12a")}
                          aria-hidden={"true"}
                          data-native-key="leads-retail-587"
                        >
                          {ui.text("leads-retail-588", "▾")}
                        </span>
                      </th>
                      <th
                        className={ui.className("leads-retail-589", "r v12s")}
                        tabIndex={"0"}
                        title={"Sort by LPG kg/mo"}
                        aria-sort={"none"}
                        data-native-key="leads-retail-589"
                        onClick={(event) => ui.activate("leads-retail-589", event)}
                      >
                        {ui.text("leads-retail-590", "LPG kg/mo")}
                        <span
                          className={ui.className("leads-retail-591", "v12a")}
                          aria-hidden={"true"}
                          data-native-key="leads-retail-591"
                        >
                          {ui.text("leads-retail-592", "▾")}
                        </span>
                        <span
                          className={ui.className("leads-retail-593", "mk")}
                          data-native-key="leads-retail-593"
                        >
                          {ui.text("leads-retail-594", "5")}
                        </span>
                      </th>
                      <th
                        className={ui.className("leads-retail-595", "r v12s")}
                        tabIndex={"0"}
                        title={"Sort by Saving ₹/mo"}
                        aria-sort={"none"}
                        data-native-key="leads-retail-595"
                        onClick={(event) => ui.activate("leads-retail-595", event)}
                      >
                        {ui.text("leads-retail-596", "Saving ₹/mo")}
                        <span
                          className={ui.className("leads-retail-597", "v12a")}
                          aria-hidden={"true"}
                          data-native-key="leads-retail-597"
                        >
                          {ui.text("leads-retail-598", "▾")}
                        </span>
                      </th>
                      <th
                        className={ui.className("leads-retail-599", "r sorted v12s")}
                        tabIndex={"0"}
                        title={"Sort by Score"}
                        aria-sort={"descending"}
                        data-native-key="leads-retail-599"
                        onClick={(event) => ui.activate("leads-retail-599", event)}
                      >
                        {ui.text("leads-retail-600", "Score")}
                        <span
                          className={ui.className("leads-retail-601", "v12a")}
                          aria-hidden={"true"}
                          data-native-key="leads-retail-601"
                        >
                          {ui.text("leads-retail-602", "▾")}
                        </span>
                        <span
                          className={ui.className("leads-retail-603", "mk")}
                          data-native-key="leads-retail-603"
                        >
                          {ui.text("leads-retail-604", "6")}
                        </span>
                      </th>
                      <th
                        className={ui.className("leads-retail-605", "v12s")}
                        tabIndex={"0"}
                        title={"Sort by Stage"}
                        aria-sort={"none"}
                        data-native-key="leads-retail-605"
                        onClick={(event) => ui.activate("leads-retail-605", event)}
                      >
                        {ui.text("leads-retail-606", "Stage")}
                        <span
                          className={ui.className("leads-retail-607", "v12a")}
                          aria-hidden={"true"}
                          data-native-key="leads-retail-607"
                        >
                          {ui.text("leads-retail-608", "▾")}
                        </span>
                      </th>
                      <th
                        className={ui.className("leads-retail-609", "v12s")}
                        tabIndex={"0"}
                        title={"Sort by Follow-up"}
                        aria-sort={"none"}
                        data-native-key="leads-retail-609"
                        onClick={(event) => ui.activate("leads-retail-609", event)}
                      >
                        {ui.text("leads-retail-610", "Follow-up")}
                        <span
                          className={ui.className("leads-retail-611", "v12a")}
                          aria-hidden={"true"}
                          data-native-key="leads-retail-611"
                        >
                          {ui.text("leads-retail-612", "▾")}
                        </span>
                        <span
                          className={ui.className("leads-retail-613", "mk")}
                          data-native-key="leads-retail-613"
                        >
                          {ui.text("leads-retail-614", "8")}
                        </span>
                      </th>
                      <th
                        className={ui.className("leads-retail-615", "v12s")}
                        tabIndex={"0"}
                        title={"Sort by Owner"}
                        aria-sort={"none"}
                        data-native-key="leads-retail-615"
                        onClick={(event) => ui.activate("leads-retail-615", event)}
                      >
                        {ui.text("leads-retail-616", "Owner")}
                        <span
                          className={ui.className("leads-retail-617", "v12a")}
                          aria-hidden={"true"}
                          data-native-key="leads-retail-617"
                        >
                          {ui.text("leads-retail-618", "▾")}
                        </span>
                      </th>
                      <th
                        aria-sort={"none"}
                        data-native-key="leads-retail-619"
                        onClick={(event) => ui.activate("leads-retail-619", event)}
                      ></th>
                    </tr>
                  </thead>
                  {ui.text("leads-retail-620", "\n    ")}
                  <tbody id={"ldBody"} data-native-key="leads-retail-621">
                    {ui.rows(
                      "leads-retail-621",
                      <>
                        {ui.visible("leads-retail-622") && (
                          <tr
                            className={ui.className("leads-retail-622", " ")}
                            data-lid={"L-0412"}
                            data-state={"Telangana"}
                            data-owner={"Sneha Verma"}
                            data-stage={"Negotiation"}
                            data-fuel={"Light diesel oil (LDO)"}
                            data-plant={"Asphalt / hot mix plants"}
                            data-prio={"High"}
                            data-open={"1"}
                            data-due={"0"}
                            data-over={"0"}
                            data-today={"0"}
                            data-kg={"183600"}
                            data-sav={"8031204"}
                            data-won={"0"}
                            data-text={
                              "k2 infragen ltd bhongir telangana d k raju 98xxx xxxxx site survey done; gas-bank layout confirmed; ldo-only burner to be replaced. 7-year tesa pending. l-0412 sneha verma asphalt / hot mix plants"
                            }
                            data-lead-id={"L-0412"}
                            data-native-key="leads-retail-622"
                            onClick={(event) => ui.activate("leads-retail-622", event)}
                          >
                            <td
                              className={ui.className("leads-retail-623", "sno")}
                              aria-label={"S.No"}
                              data-native-key="leads-retail-623"
                            ></td>
                            <td data-native-key="leads-retail-624">
                              <span
                                className={ui.className("leads-retail-625", "co v4lk")}
                                role={"link"}
                                tabIndex={"0"}
                                title={"Open the lead page"}
                                data-native-key="leads-retail-625"
                                onClick={(event) => ui.activate("leads-retail-625", event)}
                              >
                                {ui.text("leads-retail-626", "K2 Infragen Ltd")}
                              </span>
                              <span
                                className={ui.className("leads-retail-627", "sub")}
                                data-native-key="leads-retail-627"
                              >
                                {ui.text(
                                  "leads-retail-628",
                                  "Dryer drum burner · 160 TPH batch mix (Ammann) · ",
                                )}
                                <span
                                  className={ui.className("leads-retail-629", "mono")}
                                  data-native-key="leads-retail-629"
                                >
                                  {ui.text("leads-retail-630", "L-0412")}
                                </span>
                              </span>
                            </td>
                            <td data-native-key="leads-retail-631">
                              {ui.text("leads-retail-632", "Bhongir")}
                              <span
                                className={ui.className("leads-retail-633", "sub")}
                                data-native-key="leads-retail-633"
                              >
                                {ui.text("leads-retail-634", "Telangana")}
                              </span>
                            </td>
                            <td data-native-key="leads-retail-635">
                              {ui.text("leads-retail-636", "Asphalt / hot mix plants")}
                            </td>
                            <td data-native-key="leads-retail-637">
                              {ui.text("leads-retail-638", "D K Raju")}
                              <span
                                className={ui.className("leads-retail-639", "sub")}
                                data-native-key="leads-retail-639"
                              >
                                {ui.text("leads-retail-640", "Senior Vice President")}
                              </span>
                              <div style={{ marginTop: "4px" }} data-native-key="leads-retail-641">
                                <a
                                  className={ui.className("leads-retail-642", "ico")}
                                  href={"tel:+919000020412"}
                                  title={"Call +91 90000 20412"}
                                  data-native-key="leads-retail-642"
                                  onClick={(event) => ui.activate("leads-retail-642", event)}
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
                                    data-native-key="leads-retail-643"
                                  >
                                    <path
                                      d={
                                        "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.6a2 2 0 0 1-.5 2.1L8 9.7a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.8.3 1.7.5 2.6.7a2 2 0 0 1 1.7 2z"
                                      }
                                      data-native-key="leads-retail-644"
                                    ></path>
                                  </svg>
                                </a>
                                <a
                                  className={ui.className("leads-retail-645", "ico wa")}
                                  href={
                                    "https://wa.me/919000020412?text=Hello%20D%2C%20this%20is%20Sneha%20Verma%20from%20Clear%20Energy%20about%20LPG%20for%20K2%20Infragen%20Ltd."
                                  }
                                  title={"WhatsApp +91 90000 20412"}
                                  target={"_blank"}
                                  rel={"noopener"}
                                  data-native-key="leads-retail-645"
                                  onClick={(event) => ui.activate("leads-retail-645", event)}
                                >
                                  <svg
                                    width={"13"}
                                    height={"13"}
                                    viewBox={"0 0 24 24"}
                                    fill={"currentColor"}
                                    data-native-key="leads-retail-646"
                                  >
                                    <path
                                      d={
                                        "M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1l-.9 1.1c-.2.2-.3.2-.6.1-1.6-.8-2.9-2-3.9-3.7-.1-.3 0-.4.1-.6l.6-.8c.1-.2.1-.4 0-.6l-.9-2.1c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.1 1.1-1.1 2.7s1.2 3.2 1.3 3.4c.2.2 2.3 3.6 5.7 5 .8.3 1.4.5 1.9.7.8.2 1.5.2 2.1.1.6-.1 1.8-.8 2.1-1.5.3-.7.3-1.3.2-1.5-.1-.1-.3-.2-.7-.3zM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z"
                                      }
                                      data-native-key="leads-retail-647"
                                    ></path>
                                  </svg>
                                </a>
                                <span
                                  className={ui.className("leads-retail-648", "mk")}
                                  data-native-key="leads-retail-648"
                                >
                                  {ui.text("leads-retail-649", "7")}
                                </span>
                              </div>
                            </td>
                            <td
                              className={ui.className("leads-retail-650", "nowrap")}
                              data-native-key="leads-retail-650"
                            >
                              {ui.text("leads-retail-651", "Light diesel oil (LDO)")}
                            </td>
                            <td
                              className={ui.className("leads-retail-652", "r num")}
                              data-native-key="leads-retail-652"
                            >
                              {ui.text("leads-retail-653", "2,70,000")}
                              <span
                                className={ui.className("leads-retail-654", "sub")}
                                data-native-key="leads-retail-654"
                              >
                                {ui.text("leads-retail-655", "900 L/hr")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-retail-656", "r num")}
                              data-native-key="leads-retail-656"
                            >
                              {ui.text("leads-retail-657", "10")}
                            </td>
                            <td
                              className={ui.className("leads-retail-658", "r num")}
                              data-native-key="leads-retail-658"
                            >
                              {ui.text("leads-retail-659", "1,83,600")}
                              <span
                                className={ui.className("leads-retail-660", "sub")}
                                data-native-key="leads-retail-660"
                              >
                                {ui.text("leads-retail-661", "612 kg/hr")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-retail-662", "r num")}
                              data-native-key="leads-retail-662"
                            >
                              {ui.text("leads-retail-663", "₹80,31,204")}
                              <span
                                className={ui.className("leads-retail-664", "sub")}
                                data-native-key="leads-retail-664"
                              >
                                {ui.text("leads-retail-665", "₹26,771/hr · 26.5%")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-retail-666", "r num")}
                              data-native-key="leads-retail-666"
                            >
                              <b data-native-key="leads-retail-667">{ui.text("leads-retail-668", "95")}</b>
                              <span
                                className={ui.className("leads-retail-669", "scorebar")}
                                data-native-key="leads-retail-669"
                              >
                                <i style={{ width: "95%" }} data-native-key="leads-retail-670"></i>
                              </span>
                              <br data-native-key="leads-retail-671" />
                              <span
                                className={ui.className("leads-retail-672", "pill hot")}
                                data-native-key="leads-retail-672"
                              >
                                {ui.text("leads-retail-673", "High")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-retail-674", "nowrap")}
                              data-native-key="leads-retail-674"
                            >
                              <span
                                className={ui.className("leads-retail-675", "pill stage")}
                                data-native-key="leads-retail-675"
                              >
                                {ui.text("leads-retail-676", "Negotiation")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-retail-677", "nowrap ")}
                              data-native-key="leads-retail-677"
                            >
                              {ui.text("leads-retail-678", "04-Dec-2026")}
                            </td>
                            <td data-native-key="leads-retail-679">
                              {ui.text("leads-retail-680", "Sneha Verma")}
                              <span
                                className={ui.className("leads-retail-681", "sub")}
                                data-native-key="leads-retail-681"
                              >
                                {ui.text("leads-retail-682", "Telangana")}
                              </span>
                            </td>
                            <td data-native-key="leads-retail-683">
                              <div
                                className={ui.className("leads-retail-684", "menu")}
                                data-native-key="leads-retail-684"
                              >
                                <span
                                  className={ui.className("leads-retail-685", "ico v4menu-b")}
                                  role={"button"}
                                  tabIndex={"0"}
                                  aria-haspopup={"menu"}
                                  title={"More actions"}
                                  data-native-key="leads-retail-685"
                                  onClick={(event) => ui.activate("leads-retail-685", event)}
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
                                    data-native-key="leads-retail-686"
                                  >
                                    <circle
                                      cx={"5"}
                                      cy={"12"}
                                      r={"1.6"}
                                      fill={"currentColor"}
                                      data-native-key="leads-retail-687"
                                    ></circle>
                                    <circle
                                      cx={"12"}
                                      cy={"12"}
                                      r={"1.6"}
                                      fill={"currentColor"}
                                      data-native-key="leads-retail-688"
                                    ></circle>
                                    <circle
                                      cx={"19"}
                                      cy={"12"}
                                      r={"1.6"}
                                      fill={"currentColor"}
                                      data-native-key="leads-retail-689"
                                    ></circle>
                                  </svg>
                                </span>
                              </div>
                            </td>
                          </tr>
                        )}
                        {ui.visible("leads-retail-690") && (
                          <tr
                            className={ui.className("leads-retail-690", " ")}
                            data-lid={"L-0398"}
                            data-state={"Telangana"}
                            data-owner={"Sneha Verma"}
                            data-stage={"Proposal Sent"}
                            data-fuel={"Light diesel oil (LDO)"}
                            data-plant={"Asphalt / hot mix plants"}
                            data-prio={"High"}
                            data-open={"1"}
                            data-due={"1"}
                            data-over={"1"}
                            data-today={"0"}
                            data-kg={"142800"}
                            data-sav={"6246492"}
                            data-won={"0"}
                            data-text={
                              "knr constructions ltd hyderabad telangana a. sridhar reddy 98xxx xxxxx proposal ce/knr/lpg/2026-02 sent 22-nov. l-0398 sneha verma asphalt / hot mix plants"
                            }
                            data-lead-id={"L-0398"}
                            data-native-key="leads-retail-690"
                            onClick={(event) => ui.activate("leads-retail-690", event)}
                          >
                            <td
                              className={ui.className("leads-retail-691", "sno")}
                              aria-label={"S.No"}
                              data-native-key="leads-retail-691"
                            ></td>
                            <td data-native-key="leads-retail-692">
                              <span
                                className={ui.className("leads-retail-693", "co v4lk")}
                                role={"link"}
                                tabIndex={"0"}
                                title={"Open the lead page"}
                                data-native-key="leads-retail-693"
                                onClick={(event) => ui.activate("leads-retail-693", event)}
                              >
                                {ui.text("leads-retail-694", "KNR Constructions Ltd")}
                              </span>
                              <span
                                className={ui.className("leads-retail-695", "sub")}
                                data-native-key="leads-retail-695"
                              >
                                {ui.text(
                                  "leads-retail-696",
                                  "Dryer drum burner · 160 TPH batch mix (Ammann) · ",
                                )}
                                <span
                                  className={ui.className("leads-retail-697", "mono")}
                                  data-native-key="leads-retail-697"
                                >
                                  {ui.text("leads-retail-698", "L-0398")}
                                </span>
                              </span>
                            </td>
                            <td data-native-key="leads-retail-699">
                              {ui.text("leads-retail-700", "Hyderabad")}
                              <span
                                className={ui.className("leads-retail-701", "sub")}
                                data-native-key="leads-retail-701"
                              >
                                {ui.text("leads-retail-702", "Telangana")}
                              </span>
                            </td>
                            <td data-native-key="leads-retail-703">
                              {ui.text("leads-retail-704", "Asphalt / hot mix plants")}
                            </td>
                            <td data-native-key="leads-retail-705">
                              {ui.text("leads-retail-706", "A. Sridhar Reddy")}
                              <span
                                className={ui.className("leads-retail-707", "sub")}
                                data-native-key="leads-retail-707"
                              >
                                {ui.text("leads-retail-708", "DGM – Mechanical")}
                              </span>
                              <div style={{ marginTop: "4px" }} data-native-key="leads-retail-709">
                                <a
                                  className={ui.className("leads-retail-710", "ico")}
                                  href={"tel:+919000020398"}
                                  title={"Call +91 90000 20398"}
                                  data-native-key="leads-retail-710"
                                  onClick={(event) => ui.activate("leads-retail-710", event)}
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
                                    data-native-key="leads-retail-711"
                                  >
                                    <path
                                      d={
                                        "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.6a2 2 0 0 1-.5 2.1L8 9.7a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.8.3 1.7.5 2.6.7a2 2 0 0 1 1.7 2z"
                                      }
                                      data-native-key="leads-retail-712"
                                    ></path>
                                  </svg>
                                </a>
                                <a
                                  className={ui.className("leads-retail-713", "ico wa")}
                                  href={
                                    "https://wa.me/919000020398?text=Hello%20A.%2C%20this%20is%20Sneha%20Verma%20from%20Clear%20Energy%20about%20LPG%20for%20KNR%20Constructions%20Ltd."
                                  }
                                  title={"WhatsApp +91 90000 20398"}
                                  target={"_blank"}
                                  rel={"noopener"}
                                  data-native-key="leads-retail-713"
                                  onClick={(event) => ui.activate("leads-retail-713", event)}
                                >
                                  <svg
                                    width={"13"}
                                    height={"13"}
                                    viewBox={"0 0 24 24"}
                                    fill={"currentColor"}
                                    data-native-key="leads-retail-714"
                                  >
                                    <path
                                      d={
                                        "M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1l-.9 1.1c-.2.2-.3.2-.6.1-1.6-.8-2.9-2-3.9-3.7-.1-.3 0-.4.1-.6l.6-.8c.1-.2.1-.4 0-.6l-.9-2.1c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.1 1.1-1.1 2.7s1.2 3.2 1.3 3.4c.2.2 2.3 3.6 5.7 5 .8.3 1.4.5 1.9.7.8.2 1.5.2 2.1.1.6-.1 1.8-.8 2.1-1.5.3-.7.3-1.3.2-1.5-.1-.1-.3-.2-.7-.3zM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z"
                                      }
                                      data-native-key="leads-retail-715"
                                    ></path>
                                  </svg>
                                </a>
                              </div>
                            </td>
                            <td
                              className={ui.className("leads-retail-716", "nowrap")}
                              data-native-key="leads-retail-716"
                            >
                              {ui.text("leads-retail-717", "Light diesel oil (LDO)")}
                            </td>
                            <td
                              className={ui.className("leads-retail-718", "r num")}
                              data-native-key="leads-retail-718"
                            >
                              {ui.text("leads-retail-719", "2,10,000")}
                              <span
                                className={ui.className("leads-retail-720", "sub")}
                                data-native-key="leads-retail-720"
                              >
                                {ui.text("leads-retail-721", "700 L/hr")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-retail-722", "r num")}
                              data-native-key="leads-retail-722"
                            >
                              {ui.text("leads-retail-723", "10")}
                            </td>
                            <td
                              className={ui.className("leads-retail-724", "r num")}
                              data-native-key="leads-retail-724"
                            >
                              {ui.text("leads-retail-725", "1,42,800")}
                              <span
                                className={ui.className("leads-retail-726", "sub")}
                                data-native-key="leads-retail-726"
                              >
                                {ui.text("leads-retail-727", "476 kg/hr")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-retail-728", "r num")}
                              data-native-key="leads-retail-728"
                            >
                              {ui.text("leads-retail-729", "₹62,46,492")}
                              <span
                                className={ui.className("leads-retail-730", "sub")}
                                data-native-key="leads-retail-730"
                              >
                                {ui.text("leads-retail-731", "₹20,822/hr · 26.5%")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-retail-732", "r num")}
                              data-native-key="leads-retail-732"
                            >
                              <b data-native-key="leads-retail-733">{ui.text("leads-retail-734", "86")}</b>
                              <span
                                className={ui.className("leads-retail-735", "scorebar")}
                                data-native-key="leads-retail-735"
                              >
                                <i style={{ width: "86%" }} data-native-key="leads-retail-736"></i>
                              </span>
                              <br data-native-key="leads-retail-737" />
                              <span
                                className={ui.className("leads-retail-738", "pill hot")}
                                data-native-key="leads-retail-738"
                              >
                                {ui.text("leads-retail-739", "High")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-retail-740", "nowrap")}
                              data-native-key="leads-retail-740"
                            >
                              <span
                                className={ui.className("leads-retail-741", "pill stage")}
                                data-native-key="leads-retail-741"
                              >
                                {ui.text("leads-retail-742", "Proposal Sent")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-retail-743", "nowrap due-over")}
                              data-native-key="leads-retail-743"
                            >
                              {ui.text("leads-retail-744", "02-Dec-2026")}
                              <span
                                className={ui.className("leads-retail-745", "sub")}
                                data-native-key="leads-retail-745"
                              >
                                {ui.text("leads-retail-746", "overdue · task open")}
                              </span>
                            </td>
                            <td data-native-key="leads-retail-747">
                              {ui.text("leads-retail-748", "Sneha Verma")}
                              <span
                                className={ui.className("leads-retail-749", "sub")}
                                data-native-key="leads-retail-749"
                              >
                                {ui.text("leads-retail-750", "Telangana")}
                              </span>
                            </td>
                            <td data-native-key="leads-retail-751">
                              <div
                                className={ui.className("leads-retail-752", "menu")}
                                data-native-key="leads-retail-752"
                              >
                                <span
                                  className={ui.className("leads-retail-753", "ico v4menu-b")}
                                  role={"button"}
                                  tabIndex={"0"}
                                  aria-haspopup={"menu"}
                                  title={"More actions"}
                                  data-native-key="leads-retail-753"
                                  onClick={(event) => ui.activate("leads-retail-753", event)}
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
                                    data-native-key="leads-retail-754"
                                  >
                                    <circle
                                      cx={"5"}
                                      cy={"12"}
                                      r={"1.6"}
                                      fill={"currentColor"}
                                      data-native-key="leads-retail-755"
                                    ></circle>
                                    <circle
                                      cx={"12"}
                                      cy={"12"}
                                      r={"1.6"}
                                      fill={"currentColor"}
                                      data-native-key="leads-retail-756"
                                    ></circle>
                                    <circle
                                      cx={"19"}
                                      cy={"12"}
                                      r={"1.6"}
                                      fill={"currentColor"}
                                      data-native-key="leads-retail-757"
                                    ></circle>
                                  </svg>
                                </span>
                                <div
                                  className={ui.className("leads-retail-758", "dropdown")}
                                  hidden={true}
                                  data-native-key="leads-retail-758"
                                >
                                  <div data-native-key="leads-retail-759">
                                    <svg
                                      width={"16"}
                                      height={"16"}
                                      viewBox={"0 0 24 24"}
                                      fill={"none"}
                                      stroke={"currentColor"}
                                      strokeWidth={"1.8"}
                                      strokeLinecap={"round"}
                                      strokeLinejoin={"round"}
                                      data-native-key="leads-retail-760"
                                    >
                                      <path
                                        d={"M4 20h4l10-10-4-4L4 16z"}
                                        data-native-key="leads-retail-761"
                                      ></path>
                                    </svg>
                                    {ui.text("leads-retail-762", " Edit lead")}
                                  </div>
                                  <div data-native-key="leads-retail-763">
                                    <svg
                                      width={"16"}
                                      height={"16"}
                                      viewBox={"0 0 24 24"}
                                      fill={"none"}
                                      stroke={"currentColor"}
                                      strokeWidth={"1.8"}
                                      strokeLinecap={"round"}
                                      strokeLinejoin={"round"}
                                      data-native-key="leads-retail-764"
                                    >
                                      <rect
                                        x={"3"}
                                        y={"3"}
                                        width={"18"}
                                        height={"18"}
                                        rx={"2"}
                                        data-native-key="leads-retail-765"
                                      ></rect>
                                      <path d={"M9 11l2 2 4-4"} data-native-key="leads-retail-766"></path>
                                    </svg>
                                    {ui.text("leads-retail-767", " Create follow-up task")}
                                  </div>
                                  <div
                                    className={ui.className("leads-retail-768", "pb-gen")}
                                    data-native-key="leads-retail-768"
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
                                      data-native-key="leads-retail-769"
                                    >
                                      <path d={"M6 2h8l6 6v14H6z"} data-native-key="leads-retail-770"></path>
                                      <path
                                        d={"M14 2v6h6M9 13h6M9 17h6"}
                                        data-native-key="leads-retail-771"
                                      ></path>
                                    </svg>
                                    {ui.text("leads-retail-772", " Generate proposal")}
                                  </div>
                                  <div data-native-key="leads-retail-773">
                                    <svg
                                      width={"16"}
                                      height={"16"}
                                      viewBox={"0 0 24 24"}
                                      fill={"none"}
                                      stroke={"currentColor"}
                                      strokeWidth={"1.8"}
                                      strokeLinecap={"round"}
                                      strokeLinejoin={"round"}
                                      data-native-key="leads-retail-774"
                                    >
                                      <path
                                        d={"M12 3v12M6 11l6 6 6-6M4 21h16"}
                                        data-native-key="leads-retail-775"
                                      ></path>
                                    </svg>
                                    {ui.text("leads-retail-776", " Download estimate")}
                                  </div>
                                  <hr data-native-key="leads-retail-777" />
                                  <div
                                    className={ui.className("leads-retail-778", "danger")}
                                    data-native-key="leads-retail-778"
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
                                      data-native-key="leads-retail-779"
                                    >
                                      <path
                                        d={"M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14"}
                                        data-native-key="leads-retail-780"
                                      ></path>
                                    </svg>
                                    {ui.text("leads-retail-781", " Move to trash")}
                                  </div>
                                </div>
                                <span
                                  className={ui.className("leads-retail-782", "mk")}
                                  data-native-key="leads-retail-782"
                                >
                                  {ui.text("leads-retail-783", "10")}
                                </span>
                              </div>
                            </td>
                          </tr>
                        )}
                        {ui.visible("leads-retail-784") && (
                          <tr
                            className={ui.className("leads-retail-784", " ")}
                            data-lid={"L-0522"}
                            data-state={"Andhra Pradesh"}
                            data-owner={"Naveen Kumar S"}
                            data-stage={"Proposal Sent"}
                            data-fuel={"Light diesel oil (LDO)"}
                            data-plant={"Asphalt / hot mix plants"}
                            data-prio={"High"}
                            data-open={"1"}
                            data-due={"0"}
                            data-over={"0"}
                            data-today={"0"}
                            data-kg={"122400"}
                            data-sav={"5354136"}
                            data-won={"0"}
                            data-text={
                              "vizag hot mix infra pvt ltd visakhapatnam andhra pradesh k. ramana 98xxx xxxxx proposal ce/vzg/lpg/2026-03 sent 29-nov. l-0522 naveen kumar s asphalt / hot mix plants"
                            }
                            data-lead-id={"L-0522"}
                            data-native-key="leads-retail-784"
                            onClick={(event) => ui.activate("leads-retail-784", event)}
                          >
                            <td
                              className={ui.className("leads-retail-785", "sno")}
                              aria-label={"S.No"}
                              data-native-key="leads-retail-785"
                            ></td>
                            <td data-native-key="leads-retail-786">
                              <span
                                className={ui.className("leads-retail-787", "co v4lk")}
                                role={"link"}
                                tabIndex={"0"}
                                title={"Open the lead page"}
                                data-native-key="leads-retail-787"
                                onClick={(event) => ui.activate("leads-retail-787", event)}
                              >
                                {ui.text("leads-retail-788", "Vizag Hot Mix Infra Pvt Ltd")}
                              </span>
                              <span
                                className={ui.className("leads-retail-789", "sub")}
                                data-native-key="leads-retail-789"
                              >
                                {ui.text("leads-retail-790", "Dryer drum burner · 120 TPH drum mix · ")}
                                <span
                                  className={ui.className("leads-retail-791", "mono")}
                                  data-native-key="leads-retail-791"
                                >
                                  {ui.text("leads-retail-792", "L-0522")}
                                </span>
                              </span>
                            </td>
                            <td data-native-key="leads-retail-793">
                              {ui.text("leads-retail-794", "Visakhapatnam")}
                              <span
                                className={ui.className("leads-retail-795", "sub")}
                                data-native-key="leads-retail-795"
                              >
                                {ui.text("leads-retail-796", "Andhra Pradesh")}
                              </span>
                            </td>
                            <td data-native-key="leads-retail-797">
                              {ui.text("leads-retail-798", "Asphalt / hot mix plants")}
                            </td>
                            <td data-native-key="leads-retail-799">
                              {ui.text("leads-retail-800", "K. Ramana")}
                              <span
                                className={ui.className("leads-retail-801", "sub")}
                                data-native-key="leads-retail-801"
                              >
                                {ui.text("leads-retail-802", "Plant Manager")}
                              </span>
                              <div style={{ marginTop: "4px" }} data-native-key="leads-retail-803">
                                <a
                                  className={ui.className("leads-retail-804", "ico")}
                                  href={"tel:+919000020522"}
                                  title={"Call +91 90000 20522"}
                                  data-native-key="leads-retail-804"
                                  onClick={(event) => ui.activate("leads-retail-804", event)}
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
                                    data-native-key="leads-retail-805"
                                  >
                                    <path
                                      d={
                                        "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.6a2 2 0 0 1-.5 2.1L8 9.7a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.8.3 1.7.5 2.6.7a2 2 0 0 1 1.7 2z"
                                      }
                                      data-native-key="leads-retail-806"
                                    ></path>
                                  </svg>
                                </a>
                                <a
                                  className={ui.className("leads-retail-807", "ico wa")}
                                  href={
                                    "https://wa.me/919000020522?text=Hello%20K.%2C%20this%20is%20Sneha%20Verma%20from%20Clear%20Energy%20about%20LPG%20for%20Vizag%20Hot%20Mix%20Infra%20Pvt%20Ltd."
                                  }
                                  title={"WhatsApp +91 90000 20522"}
                                  target={"_blank"}
                                  rel={"noopener"}
                                  data-native-key="leads-retail-807"
                                  onClick={(event) => ui.activate("leads-retail-807", event)}
                                >
                                  <svg
                                    width={"13"}
                                    height={"13"}
                                    viewBox={"0 0 24 24"}
                                    fill={"currentColor"}
                                    data-native-key="leads-retail-808"
                                  >
                                    <path
                                      d={
                                        "M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1l-.9 1.1c-.2.2-.3.2-.6.1-1.6-.8-2.9-2-3.9-3.7-.1-.3 0-.4.1-.6l.6-.8c.1-.2.1-.4 0-.6l-.9-2.1c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.1 1.1-1.1 2.7s1.2 3.2 1.3 3.4c.2.2 2.3 3.6 5.7 5 .8.3 1.4.5 1.9.7.8.2 1.5.2 2.1.1.6-.1 1.8-.8 2.1-1.5.3-.7.3-1.3.2-1.5-.1-.1-.3-.2-.7-.3zM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z"
                                      }
                                      data-native-key="leads-retail-809"
                                    ></path>
                                  </svg>
                                </a>
                              </div>
                            </td>
                            <td
                              className={ui.className("leads-retail-810", "nowrap")}
                              data-native-key="leads-retail-810"
                            >
                              {ui.text("leads-retail-811", "Light diesel oil (LDO)")}
                            </td>
                            <td
                              className={ui.className("leads-retail-812", "r num")}
                              data-native-key="leads-retail-812"
                            >
                              {ui.text("leads-retail-813", "1,80,000")}
                              <span
                                className={ui.className("leads-retail-814", "sub")}
                                data-native-key="leads-retail-814"
                              >
                                {ui.text("leads-retail-815", "600 L/hr")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-retail-816", "r num")}
                              data-native-key="leads-retail-816"
                            >
                              {ui.text("leads-retail-817", "10")}
                            </td>
                            <td
                              className={ui.className("leads-retail-818", "r num")}
                              data-native-key="leads-retail-818"
                            >
                              {ui.text("leads-retail-819", "1,22,400")}
                              <span
                                className={ui.className("leads-retail-820", "sub")}
                                data-native-key="leads-retail-820"
                              >
                                {ui.text("leads-retail-821", "408 kg/hr")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-retail-822", "r num")}
                              data-native-key="leads-retail-822"
                            >
                              {ui.text("leads-retail-823", "₹53,54,136")}
                              <span
                                className={ui.className("leads-retail-824", "sub")}
                                data-native-key="leads-retail-824"
                              >
                                {ui.text("leads-retail-825", "₹17,847/hr · 26.5%")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-retail-826", "r num")}
                              data-native-key="leads-retail-826"
                            >
                              <b data-native-key="leads-retail-827">{ui.text("leads-retail-828", "86")}</b>
                              <span
                                className={ui.className("leads-retail-829", "scorebar")}
                                data-native-key="leads-retail-829"
                              >
                                <i style={{ width: "86%" }} data-native-key="leads-retail-830"></i>
                              </span>
                              <br data-native-key="leads-retail-831" />
                              <span
                                className={ui.className("leads-retail-832", "pill hot")}
                                data-native-key="leads-retail-832"
                              >
                                {ui.text("leads-retail-833", "High")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-retail-834", "nowrap")}
                              data-native-key="leads-retail-834"
                            >
                              <span
                                className={ui.className("leads-retail-835", "pill stage")}
                                data-native-key="leads-retail-835"
                              >
                                {ui.text("leads-retail-836", "Proposal Sent")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-retail-837", "nowrap ")}
                              data-native-key="leads-retail-837"
                            >
                              {ui.text("leads-retail-838", "06-Dec-2026")}
                            </td>
                            <td data-native-key="leads-retail-839">
                              {ui.text("leads-retail-840", "Naveen Kumar S")}
                              <span
                                className={ui.className("leads-retail-841", "sub")}
                                data-native-key="leads-retail-841"
                              >
                                {ui.text("leads-retail-842", "Andhra Pradesh")}
                              </span>
                            </td>
                            <td data-native-key="leads-retail-843">
                              <div
                                className={ui.className("leads-retail-844", "menu")}
                                data-native-key="leads-retail-844"
                              >
                                <span
                                  className={ui.className("leads-retail-845", "ico v4menu-b")}
                                  role={"button"}
                                  tabIndex={"0"}
                                  aria-haspopup={"menu"}
                                  title={"More actions"}
                                  data-native-key="leads-retail-845"
                                  onClick={(event) => ui.activate("leads-retail-845", event)}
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
                                    data-native-key="leads-retail-846"
                                  >
                                    <circle
                                      cx={"5"}
                                      cy={"12"}
                                      r={"1.6"}
                                      fill={"currentColor"}
                                      data-native-key="leads-retail-847"
                                    ></circle>
                                    <circle
                                      cx={"12"}
                                      cy={"12"}
                                      r={"1.6"}
                                      fill={"currentColor"}
                                      data-native-key="leads-retail-848"
                                    ></circle>
                                    <circle
                                      cx={"19"}
                                      cy={"12"}
                                      r={"1.6"}
                                      fill={"currentColor"}
                                      data-native-key="leads-retail-849"
                                    ></circle>
                                  </svg>
                                </span>
                              </div>
                            </td>
                          </tr>
                        )}
                        {ui.visible("leads-retail-850") && (
                          <tr
                            className={ui.className("leads-retail-850", " ")}
                            data-lid={"L-0421"}
                            data-state={"Telangana"}
                            data-owner={"Sneha Verma"}
                            data-stage={"Proposal Sent"}
                            data-fuel={"Tyre pyrolysis oil (sold as LDO) ₹58/L own price"}
                            data-plant={"Asphalt / hot mix plants"}
                            data-prio={"High"}
                            data-open={"1"}
                            data-due={"1"}
                            data-over={"0"}
                            data-today={"1"}
                            data-kg={"75000"}
                            data-sav={"322290"}
                            data-won={"0"}
                            data-text={
                              "slmi infra projects pvt ltd nalgonda telangana venu komuravelli 98xxx xxxxx proposal ce/slmi/lpg/2026-01 sent 28-nov; tyre oil at ₹58/l. l-0421 sneha verma asphalt / hot mix plants"
                            }
                            data-lead-id={"L-0421"}
                            data-native-key="leads-retail-850"
                            onClick={(event) => ui.activate("leads-retail-850", event)}
                          >
                            <td
                              className={ui.className("leads-retail-851", "sno")}
                              aria-label={"S.No"}
                              data-native-key="leads-retail-851"
                            ></td>
                            <td data-native-key="leads-retail-852">
                              <span
                                className={ui.className("leads-retail-853", "co v4lk")}
                                role={"link"}
                                tabIndex={"0"}
                                title={"Open the lead page"}
                                data-native-key="leads-retail-853"
                                onClick={(event) => ui.activate("leads-retail-853", event)}
                              >
                                {ui.text("leads-retail-854", "SLMI Infra Projects Pvt Ltd")}
                              </span>
                              <span
                                className={ui.className("leads-retail-855", "sub")}
                                data-native-key="leads-retail-855"
                              >
                                {ui.text("leads-retail-856", "Dryer drum burner · 160 TPH batch mix · ")}
                                <span
                                  className={ui.className("leads-retail-857", "mono")}
                                  data-native-key="leads-retail-857"
                                >
                                  {ui.text("leads-retail-858", "L-0421")}
                                </span>
                              </span>
                            </td>
                            <td data-native-key="leads-retail-859">
                              {ui.text("leads-retail-860", "Nalgonda")}
                              <span
                                className={ui.className("leads-retail-861", "sub")}
                                data-native-key="leads-retail-861"
                              >
                                {ui.text("leads-retail-862", "Telangana")}
                              </span>
                            </td>
                            <td data-native-key="leads-retail-863">
                              {ui.text("leads-retail-864", "Asphalt / hot mix plants")}
                            </td>
                            <td data-native-key="leads-retail-865">
                              {ui.text("leads-retail-866", "Venu Komuravelli")}
                              <span
                                className={ui.className("leads-retail-867", "sub")}
                                data-native-key="leads-retail-867"
                              >
                                {ui.text("leads-retail-868", "Project Coordinator")}
                              </span>
                              <div style={{ marginTop: "4px" }} data-native-key="leads-retail-869">
                                <a
                                  className={ui.className("leads-retail-870", "ico")}
                                  href={"tel:+919000020421"}
                                  title={"Call +91 90000 20421"}
                                  data-native-key="leads-retail-870"
                                  onClick={(event) => ui.activate("leads-retail-870", event)}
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
                                    data-native-key="leads-retail-871"
                                  >
                                    <path
                                      d={
                                        "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.6a2 2 0 0 1-.5 2.1L8 9.7a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.8.3 1.7.5 2.6.7a2 2 0 0 1 1.7 2z"
                                      }
                                      data-native-key="leads-retail-872"
                                    ></path>
                                  </svg>
                                </a>
                                <a
                                  className={ui.className("leads-retail-873", "ico wa")}
                                  href={
                                    "https://wa.me/919000020421?text=Hello%20Venu%2C%20this%20is%20Sneha%20Verma%20from%20Clear%20Energy%20about%20LPG%20for%20SLMI%20Infra%20Projects%20Pvt%20Ltd."
                                  }
                                  title={"WhatsApp +91 90000 20421"}
                                  target={"_blank"}
                                  rel={"noopener"}
                                  data-native-key="leads-retail-873"
                                  onClick={(event) => ui.activate("leads-retail-873", event)}
                                >
                                  <svg
                                    width={"13"}
                                    height={"13"}
                                    viewBox={"0 0 24 24"}
                                    fill={"currentColor"}
                                    data-native-key="leads-retail-874"
                                  >
                                    <path
                                      d={
                                        "M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1l-.9 1.1c-.2.2-.3.2-.6.1-1.6-.8-2.9-2-3.9-3.7-.1-.3 0-.4.1-.6l.6-.8c.1-.2.1-.4 0-.6l-.9-2.1c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.1 1.1-1.1 2.7s1.2 3.2 1.3 3.4c.2.2 2.3 3.6 5.7 5 .8.3 1.4.5 1.9.7.8.2 1.5.2 2.1.1.6-.1 1.8-.8 2.1-1.5.3-.7.3-1.3.2-1.5-.1-.1-.3-.2-.7-.3zM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z"
                                      }
                                      data-native-key="leads-retail-875"
                                    ></path>
                                  </svg>
                                </a>
                              </div>
                            </td>
                            <td
                              className={ui.className("leads-retail-876", "nowrap")}
                              data-native-key="leads-retail-876"
                            >
                              {ui.text("leads-retail-877", "Tyre pyrolysis oil (sold as LDO)")}
                              <span
                                className={ui.className("leads-retail-878", "sub")}
                                data-native-key="leads-retail-878"
                              >
                                {ui.text("leads-retail-879", "₹58/L own price")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-retail-880", "r num")}
                              data-native-key="leads-retail-880"
                            >
                              {ui.text("leads-retail-881", "1,50,000")}
                              <span
                                className={ui.className("leads-retail-882", "sub")}
                                data-native-key="leads-retail-882"
                              >
                                {ui.text("leads-retail-883", "625 L/hr")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-retail-884", "r num")}
                              data-native-key="leads-retail-884"
                            >
                              {ui.text("leads-retail-885", "8")}
                            </td>
                            <td
                              className={ui.className("leads-retail-886", "r num")}
                              data-native-key="leads-retail-886"
                            >
                              {ui.text("leads-retail-887", "75,000")}
                              <span
                                className={ui.className("leads-retail-888", "sub")}
                                data-native-key="leads-retail-888"
                              >
                                {ui.text("leads-retail-889", "313 kg/hr")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-retail-890", "r num")}
                              data-native-key="leads-retail-890"
                            >
                              {ui.text("leads-retail-891", "₹3,22,290")}
                              <span
                                className={ui.className("leads-retail-892", "sub")}
                                data-native-key="leads-retail-892"
                              >
                                {ui.text("leads-retail-893", "₹1,343/hr · 3.4%")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-retail-894", "r num")}
                              data-native-key="leads-retail-894"
                            >
                              <b data-native-key="leads-retail-895">{ui.text("leads-retail-896", "85")}</b>
                              <span
                                className={ui.className("leads-retail-897", "scorebar")}
                                data-native-key="leads-retail-897"
                              >
                                <i style={{ width: "85%" }} data-native-key="leads-retail-898"></i>
                              </span>
                              <br data-native-key="leads-retail-899" />
                              <span
                                className={ui.className("leads-retail-900", "pill hot")}
                                data-native-key="leads-retail-900"
                              >
                                {ui.text("leads-retail-901", "High")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-retail-902", "nowrap")}
                              data-native-key="leads-retail-902"
                            >
                              <span
                                className={ui.className("leads-retail-903", "pill stage")}
                                data-native-key="leads-retail-903"
                              >
                                {ui.text("leads-retail-904", "Proposal Sent")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-retail-905", "nowrap due-today")}
                              data-native-key="leads-retail-905"
                            >
                              {ui.text("leads-retail-906", "03-Dec-2026")}
                              <span
                                className={ui.className("leads-retail-907", "sub")}
                                data-native-key="leads-retail-907"
                              >
                                {ui.text("leads-retail-908", "today")}
                              </span>
                            </td>
                            <td data-native-key="leads-retail-909">
                              {ui.text("leads-retail-910", "Sneha Verma")}
                              <span
                                className={ui.className("leads-retail-911", "sub")}
                                data-native-key="leads-retail-911"
                              >
                                {ui.text("leads-retail-912", "Telangana")}
                              </span>
                            </td>
                            <td data-native-key="leads-retail-913">
                              <div
                                className={ui.className("leads-retail-914", "menu")}
                                data-native-key="leads-retail-914"
                              >
                                <span
                                  className={ui.className("leads-retail-915", "ico v4menu-b")}
                                  role={"button"}
                                  tabIndex={"0"}
                                  aria-haspopup={"menu"}
                                  title={"More actions"}
                                  data-native-key="leads-retail-915"
                                  onClick={(event) => ui.activate("leads-retail-915", event)}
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
                                    data-native-key="leads-retail-916"
                                  >
                                    <circle
                                      cx={"5"}
                                      cy={"12"}
                                      r={"1.6"}
                                      fill={"currentColor"}
                                      data-native-key="leads-retail-917"
                                    ></circle>
                                    <circle
                                      cx={"12"}
                                      cy={"12"}
                                      r={"1.6"}
                                      fill={"currentColor"}
                                      data-native-key="leads-retail-918"
                                    ></circle>
                                    <circle
                                      cx={"19"}
                                      cy={"12"}
                                      r={"1.6"}
                                      fill={"currentColor"}
                                      data-native-key="leads-retail-919"
                                    ></circle>
                                  </svg>
                                </span>
                              </div>
                            </td>
                          </tr>
                        )}
                        {ui.visible("leads-retail-920") && (
                          <tr
                            className={ui.className("leads-retail-920", " ")}
                            data-lid={"L-0512"}
                            data-state={"Odisha"}
                            data-owner={"Bijay Nayak"}
                            data-stage={"Proposal Sent"}
                            data-fuel={"Furnace oil (FO)"}
                            data-plant={"Edible oil refinery / solvent extraction"}
                            data-prio={"High"}
                            data-open={"1"}
                            data-due={"1"}
                            data-over={"1"}
                            data-today={"0"}
                            data-kg={"50400"}
                            data-sav={"456842"}
                            data-won={"0"}
                            data-text={
                              "cuttack agro oils ltd cuttack odisha p. das 98xxx xxxxx proposal sent 24-nov; md wants the cost of the gas bank explained. l-0512 bijay nayak edible oil refinery / solvent extraction"
                            }
                            data-lead-id={"L-0512"}
                            data-native-key="leads-retail-920"
                            onClick={(event) => ui.activate("leads-retail-920", event)}
                          >
                            <td
                              className={ui.className("leads-retail-921", "sno")}
                              aria-label={"S.No"}
                              data-native-key="leads-retail-921"
                            ></td>
                            <td data-native-key="leads-retail-922">
                              <span
                                className={ui.className("leads-retail-923", "co v4lk")}
                                role={"link"}
                                tabIndex={"0"}
                                title={"Open the lead page"}
                                data-native-key="leads-retail-923"
                                onClick={(event) => ui.activate("leads-retail-923", event)}
                              >
                                {ui.text("leads-retail-924", "Cuttack Agro Oils Ltd")}
                              </span>
                              <span
                                className={ui.className("leads-retail-925", "sub")}
                                data-native-key="leads-retail-925"
                              >
                                {ui.text("leads-retail-926", "Thermic fluid heater · 6 lakh kcal/hr · ")}
                                <span
                                  className={ui.className("leads-retail-927", "mono")}
                                  data-native-key="leads-retail-927"
                                >
                                  {ui.text("leads-retail-928", "L-0512")}
                                </span>
                              </span>
                            </td>
                            <td data-native-key="leads-retail-929">
                              {ui.text("leads-retail-930", "Cuttack")}
                              <span
                                className={ui.className("leads-retail-931", "sub")}
                                data-native-key="leads-retail-931"
                              >
                                {ui.text("leads-retail-932", "Odisha")}
                              </span>
                            </td>
                            <td data-native-key="leads-retail-933">
                              {ui.text("leads-retail-934", "Edible oil refinery / solvent extraction")}
                            </td>
                            <td data-native-key="leads-retail-935">
                              {ui.text("leads-retail-936", "P. Das")}
                              <span
                                className={ui.className("leads-retail-937", "sub")}
                                data-native-key="leads-retail-937"
                              >
                                {ui.text("leads-retail-938", "Plant Head")}
                              </span>
                              <div style={{ marginTop: "4px" }} data-native-key="leads-retail-939">
                                <a
                                  className={ui.className("leads-retail-940", "ico")}
                                  href={"tel:+919000020512"}
                                  title={"Call +91 90000 20512"}
                                  data-native-key="leads-retail-940"
                                  onClick={(event) => ui.activate("leads-retail-940", event)}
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
                                    data-native-key="leads-retail-941"
                                  >
                                    <path
                                      d={
                                        "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.6a2 2 0 0 1-.5 2.1L8 9.7a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.8.3 1.7.5 2.6.7a2 2 0 0 1 1.7 2z"
                                      }
                                      data-native-key="leads-retail-942"
                                    ></path>
                                  </svg>
                                </a>
                                <a
                                  className={ui.className("leads-retail-943", "ico wa")}
                                  href={
                                    "https://wa.me/919000020512?text=Hello%20P.%2C%20this%20is%20Sneha%20Verma%20from%20Clear%20Energy%20about%20LPG%20for%20Cuttack%20Agro%20Oils%20Ltd."
                                  }
                                  title={"WhatsApp +91 90000 20512"}
                                  target={"_blank"}
                                  rel={"noopener"}
                                  data-native-key="leads-retail-943"
                                  onClick={(event) => ui.activate("leads-retail-943", event)}
                                >
                                  <svg
                                    width={"13"}
                                    height={"13"}
                                    viewBox={"0 0 24 24"}
                                    fill={"currentColor"}
                                    data-native-key="leads-retail-944"
                                  >
                                    <path
                                      d={
                                        "M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1l-.9 1.1c-.2.2-.3.2-.6.1-1.6-.8-2.9-2-3.9-3.7-.1-.3 0-.4.1-.6l.6-.8c.1-.2.1-.4 0-.6l-.9-2.1c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.1 1.1-1.1 2.7s1.2 3.2 1.3 3.4c.2.2 2.3 3.6 5.7 5 .8.3 1.4.5 1.9.7.8.2 1.5.2 2.1.1.6-.1 1.8-.8 2.1-1.5.3-.7.3-1.3.2-1.5-.1-.1-.3-.2-.7-.3zM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z"
                                      }
                                      data-native-key="leads-retail-945"
                                    ></path>
                                  </svg>
                                </a>
                              </div>
                            </td>
                            <td
                              className={ui.className("leads-retail-946", "nowrap")}
                              data-native-key="leads-retail-946"
                            >
                              {ui.text("leads-retail-947", "Furnace oil (FO)")}
                            </td>
                            <td
                              className={ui.className("leads-retail-948", "r num")}
                              data-native-key="leads-retail-948"
                            >
                              {ui.text("leads-retail-949", "84,000")}
                              <span
                                className={ui.className("leads-retail-950", "sub")}
                                data-native-key="leads-retail-950"
                              >
                                {ui.text("leads-retail-951", "117 L/hr")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-retail-952", "r num")}
                              data-native-key="leads-retail-952"
                            >
                              {ui.text("leads-retail-953", "24")}
                            </td>
                            <td
                              className={ui.className("leads-retail-954", "r num")}
                              data-native-key="leads-retail-954"
                            >
                              {ui.text("leads-retail-955", "50,400")}
                              <span
                                className={ui.className("leads-retail-956", "sub")}
                                data-native-key="leads-retail-956"
                              >
                                {ui.text("leads-retail-957", "70 kg/hr")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-retail-958", "r num")}
                              data-native-key="leads-retail-958"
                            >
                              {ui.text("leads-retail-959", "₹4,56,842")}
                              <span
                                className={ui.className("leads-retail-960", "sub")}
                                data-native-key="leads-retail-960"
                              >
                                {ui.text("leads-retail-961", "₹635/hr · 6.9%")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-retail-962", "r num")}
                              data-native-key="leads-retail-962"
                            >
                              <b data-native-key="leads-retail-963">{ui.text("leads-retail-964", "81")}</b>
                              <span
                                className={ui.className("leads-retail-965", "scorebar")}
                                data-native-key="leads-retail-965"
                              >
                                <i style={{ width: "81%" }} data-native-key="leads-retail-966"></i>
                              </span>
                              <br data-native-key="leads-retail-967" />
                              <span
                                className={ui.className("leads-retail-968", "pill hot")}
                                data-native-key="leads-retail-968"
                              >
                                {ui.text("leads-retail-969", "High")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-retail-970", "nowrap")}
                              data-native-key="leads-retail-970"
                            >
                              <span
                                className={ui.className("leads-retail-971", "pill stage")}
                                data-native-key="leads-retail-971"
                              >
                                {ui.text("leads-retail-972", "Proposal Sent")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-retail-973", "nowrap due-over")}
                              data-native-key="leads-retail-973"
                            >
                              {ui.text("leads-retail-974", "01-Dec-2026")}
                              <span
                                className={ui.className("leads-retail-975", "sub")}
                                data-native-key="leads-retail-975"
                              >
                                {ui.text("leads-retail-976", "overdue · task open")}
                              </span>
                            </td>
                            <td data-native-key="leads-retail-977">
                              {ui.text("leads-retail-978", "Bijay Nayak")}
                              <span
                                className={ui.className("leads-retail-979", "sub")}
                                data-native-key="leads-retail-979"
                              >
                                {ui.text("leads-retail-980", "Odisha")}
                              </span>
                            </td>
                            <td data-native-key="leads-retail-981">
                              <div
                                className={ui.className("leads-retail-982", "menu")}
                                data-native-key="leads-retail-982"
                              >
                                <span
                                  className={ui.className("leads-retail-983", "ico v4menu-b")}
                                  role={"button"}
                                  tabIndex={"0"}
                                  aria-haspopup={"menu"}
                                  title={"More actions"}
                                  data-native-key="leads-retail-983"
                                  onClick={(event) => ui.activate("leads-retail-983", event)}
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
                                    data-native-key="leads-retail-984"
                                  >
                                    <circle
                                      cx={"5"}
                                      cy={"12"}
                                      r={"1.6"}
                                      fill={"currentColor"}
                                      data-native-key="leads-retail-985"
                                    ></circle>
                                    <circle
                                      cx={"12"}
                                      cy={"12"}
                                      r={"1.6"}
                                      fill={"currentColor"}
                                      data-native-key="leads-retail-986"
                                    ></circle>
                                    <circle
                                      cx={"19"}
                                      cy={"12"}
                                      r={"1.6"}
                                      fill={"currentColor"}
                                      data-native-key="leads-retail-987"
                                    ></circle>
                                  </svg>
                                </span>
                              </div>
                            </td>
                          </tr>
                        )}
                        {ui.visible("leads-retail-988") && (
                          <tr
                            className={ui.className("leads-retail-988", " ")}
                            data-lid={"L-0507"}
                            data-state={"Odisha"}
                            data-owner={"Bijay Nayak"}
                            data-stage={"Site Survey"}
                            data-fuel={"Light diesel oil (LDO)"}
                            data-plant={"Aluminium & non-ferrous"}
                            data-prio={"High"}
                            data-open={"1"}
                            data-due={"0"}
                            data-over={"0"}
                            data-today={"0"}
                            data-kg={"66640"}
                            data-sav={"2915030"}
                            data-won={"0"}
                            data-text={
                              "jharsuguda alu products pvt ltd jharsuguda odisha r. panda 98xxx xxxxx survey booked for saturday; gas-bank space near the melt shop. l-0507 bijay nayak aluminium & non-ferrous"
                            }
                            data-lead-id={"L-0507"}
                            data-native-key="leads-retail-988"
                            onClick={(event) => ui.activate("leads-retail-988", event)}
                          >
                            <td
                              className={ui.className("leads-retail-989", "sno")}
                              aria-label={"S.No"}
                              data-native-key="leads-retail-989"
                            ></td>
                            <td data-native-key="leads-retail-990">
                              <span
                                className={ui.className("leads-retail-991", "co v4lk")}
                                role={"link"}
                                tabIndex={"0"}
                                title={"Open the lead page"}
                                data-native-key="leads-retail-991"
                                onClick={(event) => ui.activate("leads-retail-991", event)}
                              >
                                {ui.text("leads-retail-992", "Jharsuguda Alu Products Pvt Ltd")}
                              </span>
                              <span
                                className={ui.className("leads-retail-993", "sub")}
                                data-native-key="leads-retail-993"
                              >
                                {ui.text("leads-retail-994", "Melting / holding furnace · 12 t melting · ")}
                                <span
                                  className={ui.className("leads-retail-995", "mono")}
                                  data-native-key="leads-retail-995"
                                >
                                  {ui.text("leads-retail-996", "L-0507")}
                                </span>
                              </span>
                            </td>
                            <td data-native-key="leads-retail-997">
                              {ui.text("leads-retail-998", "Jharsuguda")}
                              <span
                                className={ui.className("leads-retail-999", "sub")}
                                data-native-key="leads-retail-999"
                              >
                                {ui.text("leads-retail-1000", "Odisha")}
                              </span>
                            </td>
                            <td data-native-key="leads-retail-1001">
                              {ui.text("leads-retail-1002", "Aluminium & non-ferrous")}
                            </td>
                            <td data-native-key="leads-retail-1003">
                              {ui.text("leads-retail-1004", "R. Panda")}
                              <span
                                className={ui.className("leads-retail-1005", "sub")}
                                data-native-key="leads-retail-1005"
                              >
                                {ui.text("leads-retail-1006", "GM Operations")}
                              </span>
                              <div style={{ marginTop: "4px" }} data-native-key="leads-retail-1007">
                                <a
                                  className={ui.className("leads-retail-1008", "ico")}
                                  href={"tel:+919000020507"}
                                  title={"Call +91 90000 20507"}
                                  data-native-key="leads-retail-1008"
                                  onClick={(event) => ui.activate("leads-retail-1008", event)}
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
                                    data-native-key="leads-retail-1009"
                                  >
                                    <path
                                      d={
                                        "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.6a2 2 0 0 1-.5 2.1L8 9.7a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.8.3 1.7.5 2.6.7a2 2 0 0 1 1.7 2z"
                                      }
                                      data-native-key="leads-retail-1010"
                                    ></path>
                                  </svg>
                                </a>
                                <a
                                  className={ui.className("leads-retail-1011", "ico wa")}
                                  href={
                                    "https://wa.me/919000020507?text=Hello%20R.%2C%20this%20is%20Sneha%20Verma%20from%20Clear%20Energy%20about%20LPG%20for%20Jharsuguda%20Alu%20Products%20Pvt%20Ltd."
                                  }
                                  title={"WhatsApp +91 90000 20507"}
                                  target={"_blank"}
                                  rel={"noopener"}
                                  data-native-key="leads-retail-1011"
                                  onClick={(event) => ui.activate("leads-retail-1011", event)}
                                >
                                  <svg
                                    width={"13"}
                                    height={"13"}
                                    viewBox={"0 0 24 24"}
                                    fill={"currentColor"}
                                    data-native-key="leads-retail-1012"
                                  >
                                    <path
                                      d={
                                        "M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1l-.9 1.1c-.2.2-.3.2-.6.1-1.6-.8-2.9-2-3.9-3.7-.1-.3 0-.4.1-.6l.6-.8c.1-.2.1-.4 0-.6l-.9-2.1c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.1 1.1-1.1 2.7s1.2 3.2 1.3 3.4c.2.2 2.3 3.6 5.7 5 .8.3 1.4.5 1.9.7.8.2 1.5.2 2.1.1.6-.1 1.8-.8 2.1-1.5.3-.7.3-1.3.2-1.5-.1-.1-.3-.2-.7-.3zM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z"
                                      }
                                      data-native-key="leads-retail-1013"
                                    ></path>
                                  </svg>
                                </a>
                              </div>
                            </td>
                            <td
                              className={ui.className("leads-retail-1014", "nowrap")}
                              data-native-key="leads-retail-1014"
                            >
                              {ui.text("leads-retail-1015", "Light diesel oil (LDO)")}
                            </td>
                            <td
                              className={ui.className("leads-retail-1016", "r num")}
                              data-native-key="leads-retail-1016"
                            >
                              {ui.text("leads-retail-1017", "98,000")}
                              <span
                                className={ui.className("leads-retail-1018", "sub")}
                                data-native-key="leads-retail-1018"
                              >
                                {ui.text("leads-retail-1019", "194 L/hr")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-retail-1020", "r num")}
                              data-native-key="leads-retail-1020"
                            >
                              {ui.text("leads-retail-1021", "18")}
                            </td>
                            <td
                              className={ui.className("leads-retail-1022", "r num")}
                              data-native-key="leads-retail-1022"
                            >
                              {ui.text("leads-retail-1023", "66,640")}
                              <span
                                className={ui.className("leads-retail-1024", "sub")}
                                data-native-key="leads-retail-1024"
                              >
                                {ui.text("leads-retail-1025", "132 kg/hr")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-retail-1026", "r num")}
                              data-native-key="leads-retail-1026"
                            >
                              {ui.text("leads-retail-1027", "₹29,15,030")}
                              <span
                                className={ui.className("leads-retail-1028", "sub")}
                                data-native-key="leads-retail-1028"
                              >
                                {ui.text("leads-retail-1029", "₹5,784/hr · 26.5%")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-retail-1030", "r num")}
                              data-native-key="leads-retail-1030"
                            >
                              <b data-native-key="leads-retail-1031">{ui.text("leads-retail-1032", "81")}</b>
                              <span
                                className={ui.className("leads-retail-1033", "scorebar")}
                                data-native-key="leads-retail-1033"
                              >
                                <i style={{ width: "81%" }} data-native-key="leads-retail-1034"></i>
                              </span>
                              <br data-native-key="leads-retail-1035" />
                              <span
                                className={ui.className("leads-retail-1036", "pill hot")}
                                data-native-key="leads-retail-1036"
                              >
                                {ui.text("leads-retail-1037", "High")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-retail-1038", "nowrap")}
                              data-native-key="leads-retail-1038"
                            >
                              <span
                                className={ui.className("leads-retail-1039", "pill stage")}
                                data-native-key="leads-retail-1039"
                              >
                                {ui.text("leads-retail-1040", "Site Survey")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-retail-1041", "nowrap ")}
                              data-native-key="leads-retail-1041"
                            >
                              {ui.text("leads-retail-1042", "05-Dec-2026")}
                            </td>
                            <td data-native-key="leads-retail-1043">
                              {ui.text("leads-retail-1044", "Bijay Nayak")}
                              <span
                                className={ui.className("leads-retail-1045", "sub")}
                                data-native-key="leads-retail-1045"
                              >
                                {ui.text("leads-retail-1046", "Odisha")}
                              </span>
                            </td>
                            <td data-native-key="leads-retail-1047">
                              <div
                                className={ui.className("leads-retail-1048", "menu")}
                                data-native-key="leads-retail-1048"
                              >
                                <span
                                  className={ui.className("leads-retail-1049", "ico v4menu-b")}
                                  role={"button"}
                                  tabIndex={"0"}
                                  aria-haspopup={"menu"}
                                  title={"More actions"}
                                  data-native-key="leads-retail-1049"
                                  onClick={(event) => ui.activate("leads-retail-1049", event)}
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
                                    data-native-key="leads-retail-1050"
                                  >
                                    <circle
                                      cx={"5"}
                                      cy={"12"}
                                      r={"1.6"}
                                      fill={"currentColor"}
                                      data-native-key="leads-retail-1051"
                                    ></circle>
                                    <circle
                                      cx={"12"}
                                      cy={"12"}
                                      r={"1.6"}
                                      fill={"currentColor"}
                                      data-native-key="leads-retail-1052"
                                    ></circle>
                                    <circle
                                      cx={"19"}
                                      cy={"12"}
                                      r={"1.6"}
                                      fill={"currentColor"}
                                      data-native-key="leads-retail-1053"
                                    ></circle>
                                  </svg>
                                </span>
                              </div>
                            </td>
                          </tr>
                        )}
                        {ui.visible("leads-retail-1054") && (
                          <tr
                            className={ui.className("leads-retail-1054", " ")}
                            data-lid={"L-0533"}
                            data-state={"Karnataka"}
                            data-owner={"Ravi Teja"}
                            data-stage={"Negotiation"}
                            data-fuel={"Light diesel oil (LDO)"}
                            data-plant={"Forging & heat treatment"}
                            data-prio={"High"}
                            data-open={"1"}
                            data-due={"0"}
                            data-over={"0"}
                            data-today={"0"}
                            data-kg={"31824"}
                            data-sav={"1392075"}
                            data-won={"0"}
                            data-text={
                              "peenya forge works bengaluru karnataka t. gowda 98xxx xxxxx site survey done; pricing under negotiation. l-0533 ravi teja forging & heat treatment"
                            }
                            data-lead-id={"L-0533"}
                            data-native-key="leads-retail-1054"
                            onClick={(event) => ui.activate("leads-retail-1054", event)}
                          >
                            <td
                              className={ui.className("leads-retail-1055", "sno")}
                              aria-label={"S.No"}
                              data-native-key="leads-retail-1055"
                            ></td>
                            <td data-native-key="leads-retail-1056">
                              <span
                                className={ui.className("leads-retail-1057", "co v4lk")}
                                role={"link"}
                                tabIndex={"0"}
                                title={"Open the lead page"}
                                data-native-key="leads-retail-1057"
                                onClick={(event) => ui.activate("leads-retail-1057", event)}
                              >
                                {ui.text("leads-retail-1058", "Peenya Forge Works")}
                              </span>
                              <span
                                className={ui.className("leads-retail-1059", "sub")}
                                data-native-key="leads-retail-1059"
                              >
                                {ui.text("leads-retail-1060", "Forging furnace · 1 t/hr billets · ")}
                                <span
                                  className={ui.className("leads-retail-1061", "mono")}
                                  data-native-key="leads-retail-1061"
                                >
                                  {ui.text("leads-retail-1062", "L-0533")}
                                </span>
                              </span>
                            </td>
                            <td data-native-key="leads-retail-1063">
                              {ui.text("leads-retail-1064", "Bengaluru")}
                              <span
                                className={ui.className("leads-retail-1065", "sub")}
                                data-native-key="leads-retail-1065"
                              >
                                {ui.text("leads-retail-1066", "Karnataka")}
                              </span>
                            </td>
                            <td data-native-key="leads-retail-1067">
                              {ui.text("leads-retail-1068", "Forging & heat treatment")}
                            </td>
                            <td data-native-key="leads-retail-1069">
                              {ui.text("leads-retail-1070", "T. Gowda")}
                              <span
                                className={ui.className("leads-retail-1071", "sub")}
                                data-native-key="leads-retail-1071"
                              >
                                {ui.text("leads-retail-1072", "Managing Director")}
                              </span>
                              <div style={{ marginTop: "4px" }} data-native-key="leads-retail-1073">
                                <a
                                  className={ui.className("leads-retail-1074", "ico")}
                                  href={"tel:+919000020533"}
                                  title={"Call +91 90000 20533"}
                                  data-native-key="leads-retail-1074"
                                  onClick={(event) => ui.activate("leads-retail-1074", event)}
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
                                    data-native-key="leads-retail-1075"
                                  >
                                    <path
                                      d={
                                        "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.6a2 2 0 0 1-.5 2.1L8 9.7a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.8.3 1.7.5 2.6.7a2 2 0 0 1 1.7 2z"
                                      }
                                      data-native-key="leads-retail-1076"
                                    ></path>
                                  </svg>
                                </a>
                                <a
                                  className={ui.className("leads-retail-1077", "ico wa")}
                                  href={
                                    "https://wa.me/919000020533?text=Hello%20T.%2C%20this%20is%20Sneha%20Verma%20from%20Clear%20Energy%20about%20LPG%20for%20Peenya%20Forge%20Works."
                                  }
                                  title={"WhatsApp +91 90000 20533"}
                                  target={"_blank"}
                                  rel={"noopener"}
                                  data-native-key="leads-retail-1077"
                                  onClick={(event) => ui.activate("leads-retail-1077", event)}
                                >
                                  <svg
                                    width={"13"}
                                    height={"13"}
                                    viewBox={"0 0 24 24"}
                                    fill={"currentColor"}
                                    data-native-key="leads-retail-1078"
                                  >
                                    <path
                                      d={
                                        "M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1l-.9 1.1c-.2.2-.3.2-.6.1-1.6-.8-2.9-2-3.9-3.7-.1-.3 0-.4.1-.6l.6-.8c.1-.2.1-.4 0-.6l-.9-2.1c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.1 1.1-1.1 2.7s1.2 3.2 1.3 3.4c.2.2 2.3 3.6 5.7 5 .8.3 1.4.5 1.9.7.8.2 1.5.2 2.1.1.6-.1 1.8-.8 2.1-1.5.3-.7.3-1.3.2-1.5-.1-.1-.3-.2-.7-.3zM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z"
                                      }
                                      data-native-key="leads-retail-1079"
                                    ></path>
                                  </svg>
                                </a>
                              </div>
                            </td>
                            <td
                              className={ui.className("leads-retail-1080", "nowrap")}
                              data-native-key="leads-retail-1080"
                            >
                              {ui.text("leads-retail-1081", "Light diesel oil (LDO)")}
                            </td>
                            <td
                              className={ui.className("leads-retail-1082", "r num")}
                              data-native-key="leads-retail-1082"
                            >
                              {ui.text("leads-retail-1083", "46,800")}
                              <span
                                className={ui.className("leads-retail-1084", "sub")}
                                data-native-key="leads-retail-1084"
                              >
                                {ui.text("leads-retail-1085", "113 L/hr")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-retail-1086", "r num")}
                              data-native-key="leads-retail-1086"
                            >
                              {ui.text("leads-retail-1087", "16")}
                            </td>
                            <td
                              className={ui.className("leads-retail-1088", "r num")}
                              data-native-key="leads-retail-1088"
                            >
                              {ui.text("leads-retail-1089", "31,824")}
                              <span
                                className={ui.className("leads-retail-1090", "sub")}
                                data-native-key="leads-retail-1090"
                              >
                                {ui.text("leads-retail-1091", "77 kg/hr")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-retail-1092", "r num")}
                              data-native-key="leads-retail-1092"
                            >
                              {ui.text("leads-retail-1093", "₹13,92,075")}
                              <span
                                className={ui.className("leads-retail-1094", "sub")}
                                data-native-key="leads-retail-1094"
                              >
                                {ui.text("leads-retail-1095", "₹3,346/hr · 26.5%")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-retail-1096", "r num")}
                              data-native-key="leads-retail-1096"
                            >
                              <b data-native-key="leads-retail-1097">{ui.text("leads-retail-1098", "80")}</b>
                              <span
                                className={ui.className("leads-retail-1099", "scorebar")}
                                data-native-key="leads-retail-1099"
                              >
                                <i style={{ width: "80%" }} data-native-key="leads-retail-1100"></i>
                              </span>
                              <br data-native-key="leads-retail-1101" />
                              <span
                                className={ui.className("leads-retail-1102", "pill hot")}
                                data-native-key="leads-retail-1102"
                              >
                                {ui.text("leads-retail-1103", "High")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-retail-1104", "nowrap")}
                              data-native-key="leads-retail-1104"
                            >
                              <span
                                className={ui.className("leads-retail-1105", "pill stage")}
                                data-native-key="leads-retail-1105"
                              >
                                {ui.text("leads-retail-1106", "Negotiation")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-retail-1107", "nowrap ")}
                              data-native-key="leads-retail-1107"
                            >
                              {ui.text("leads-retail-1108", "05-Dec-2026")}
                            </td>
                            <td data-native-key="leads-retail-1109">
                              {ui.text("leads-retail-1110", "Ravi Teja")}
                              <span
                                className={ui.className("leads-retail-1111", "sub")}
                                data-native-key="leads-retail-1111"
                              >
                                {ui.text("leads-retail-1112", "Karnataka")}
                              </span>
                            </td>
                            <td data-native-key="leads-retail-1113">
                              <div
                                className={ui.className("leads-retail-1114", "menu")}
                                data-native-key="leads-retail-1114"
                              >
                                <span
                                  className={ui.className("leads-retail-1115", "ico v4menu-b")}
                                  role={"button"}
                                  tabIndex={"0"}
                                  aria-haspopup={"menu"}
                                  title={"More actions"}
                                  data-native-key="leads-retail-1115"
                                  onClick={(event) => ui.activate("leads-retail-1115", event)}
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
                                    data-native-key="leads-retail-1116"
                                  >
                                    <circle
                                      cx={"5"}
                                      cy={"12"}
                                      r={"1.6"}
                                      fill={"currentColor"}
                                      data-native-key="leads-retail-1117"
                                    ></circle>
                                    <circle
                                      cx={"12"}
                                      cy={"12"}
                                      r={"1.6"}
                                      fill={"currentColor"}
                                      data-native-key="leads-retail-1118"
                                    ></circle>
                                    <circle
                                      cx={"19"}
                                      cy={"12"}
                                      r={"1.6"}
                                      fill={"currentColor"}
                                      data-native-key="leads-retail-1119"
                                    ></circle>
                                  </svg>
                                </span>
                              </div>
                            </td>
                          </tr>
                        )}
                        {ui.visible("leads-retail-1120") && (
                          <tr
                            className={ui.className("leads-retail-1120", " ")}
                            data-lid={"L-0501"}
                            data-state={"Odisha"}
                            data-owner={"Bijay Nayak"}
                            data-stage={"Qualified"}
                            data-fuel={"Furnace oil (FO)"}
                            data-plant={"Steel re-rolling mills"}
                            data-prio={"High"}
                            data-open={"1"}
                            data-due={"0"}
                            data-over={"0"}
                            data-today={"0"}
                            data-kg={"93600"}
                            data-sav={"848422"}
                            data-won={"0"}
                            data-text={
                              "rourkela steel re-rolling mills ltd rourkela odisha s. k. mohanty 98xxx xxxxx two reheating furnaces on fo; wants a trial on one furnace first. l-0501 bijay nayak steel re-rolling mills"
                            }
                            data-lead-id={"L-0501"}
                            data-native-key="leads-retail-1120"
                            onClick={(event) => ui.activate("leads-retail-1120", event)}
                          >
                            <td
                              className={ui.className("leads-retail-1121", "sno")}
                              aria-label={"S.No"}
                              data-native-key="leads-retail-1121"
                            ></td>
                            <td data-native-key="leads-retail-1122">
                              <span
                                className={ui.className("leads-retail-1123", "co v4lk")}
                                role={"link"}
                                tabIndex={"0"}
                                title={"Open the lead page"}
                                data-native-key="leads-retail-1123"
                                onClick={(event) => ui.activate("leads-retail-1123", event)}
                              >
                                {ui.text("leads-retail-1124", "Rourkela Steel Re-Rolling Mills Ltd")}
                              </span>
                              <span
                                className={ui.className("leads-retail-1125", "sub")}
                                data-native-key="leads-retail-1125"
                              >
                                {ui.text("leads-retail-1126", "Reheating furnace · 40 TPH · ")}
                                <span
                                  className={ui.className("leads-retail-1127", "mono")}
                                  data-native-key="leads-retail-1127"
                                >
                                  {ui.text("leads-retail-1128", "L-0501")}
                                </span>
                              </span>
                            </td>
                            <td data-native-key="leads-retail-1129">
                              {ui.text("leads-retail-1130", "Rourkela")}
                              <span
                                className={ui.className("leads-retail-1131", "sub")}
                                data-native-key="leads-retail-1131"
                              >
                                {ui.text("leads-retail-1132", "Odisha")}
                              </span>
                            </td>
                            <td data-native-key="leads-retail-1133">
                              {ui.text("leads-retail-1134", "Steel re-rolling mills")}
                            </td>
                            <td data-native-key="leads-retail-1135">
                              {ui.text("leads-retail-1136", "S. K. Mohanty")}
                              <span
                                className={ui.className("leads-retail-1137", "sub")}
                                data-native-key="leads-retail-1137"
                              >
                                {ui.text("leads-retail-1138", "Works Manager")}
                              </span>
                              <div style={{ marginTop: "4px" }} data-native-key="leads-retail-1139">
                                <a
                                  className={ui.className("leads-retail-1140", "ico")}
                                  href={"tel:+919000020501"}
                                  title={"Call +91 90000 20501"}
                                  data-native-key="leads-retail-1140"
                                  onClick={(event) => ui.activate("leads-retail-1140", event)}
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
                                    data-native-key="leads-retail-1141"
                                  >
                                    <path
                                      d={
                                        "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.6a2 2 0 0 1-.5 2.1L8 9.7a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.8.3 1.7.5 2.6.7a2 2 0 0 1 1.7 2z"
                                      }
                                      data-native-key="leads-retail-1142"
                                    ></path>
                                  </svg>
                                </a>
                                <a
                                  className={ui.className("leads-retail-1143", "ico wa")}
                                  href={
                                    "https://wa.me/919000020501?text=Hello%20S.%2C%20this%20is%20Sneha%20Verma%20from%20Clear%20Energy%20about%20LPG%20for%20Rourkela%20Steel%20Re-Rolling%20Mills%20Ltd."
                                  }
                                  title={"WhatsApp +91 90000 20501"}
                                  target={"_blank"}
                                  rel={"noopener"}
                                  data-native-key="leads-retail-1143"
                                  onClick={(event) => ui.activate("leads-retail-1143", event)}
                                >
                                  <svg
                                    width={"13"}
                                    height={"13"}
                                    viewBox={"0 0 24 24"}
                                    fill={"currentColor"}
                                    data-native-key="leads-retail-1144"
                                  >
                                    <path
                                      d={
                                        "M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1l-.9 1.1c-.2.2-.3.2-.6.1-1.6-.8-2.9-2-3.9-3.7-.1-.3 0-.4.1-.6l.6-.8c.1-.2.1-.4 0-.6l-.9-2.1c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.1 1.1-1.1 2.7s1.2 3.2 1.3 3.4c.2.2 2.3 3.6 5.7 5 .8.3 1.4.5 1.9.7.8.2 1.5.2 2.1.1.6-.1 1.8-.8 2.1-1.5.3-.7.3-1.3.2-1.5-.1-.1-.3-.2-.7-.3zM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z"
                                      }
                                      data-native-key="leads-retail-1145"
                                    ></path>
                                  </svg>
                                </a>
                              </div>
                            </td>
                            <td
                              className={ui.className("leads-retail-1146", "nowrap")}
                              data-native-key="leads-retail-1146"
                            >
                              {ui.text("leads-retail-1147", "Furnace oil (FO)")}
                            </td>
                            <td
                              className={ui.className("leads-retail-1148", "r num")}
                              data-native-key="leads-retail-1148"
                            >
                              {ui.text("leads-retail-1149", "1,56,000")}
                              <span
                                className={ui.className("leads-retail-1150", "sub")}
                                data-native-key="leads-retail-1150"
                              >
                                {ui.text("leads-retail-1151", "300 L/hr")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-retail-1152", "r num")}
                              data-native-key="leads-retail-1152"
                            >
                              {ui.text("leads-retail-1153", "20")}
                            </td>
                            <td
                              className={ui.className("leads-retail-1154", "r num")}
                              data-native-key="leads-retail-1154"
                            >
                              {ui.text("leads-retail-1155", "93,600")}
                              <span
                                className={ui.className("leads-retail-1156", "sub")}
                                data-native-key="leads-retail-1156"
                              >
                                {ui.text("leads-retail-1157", "180 kg/hr")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-retail-1158", "r num")}
                              data-native-key="leads-retail-1158"
                            >
                              {ui.text("leads-retail-1159", "₹8,48,422")}
                              <span
                                className={ui.className("leads-retail-1160", "sub")}
                                data-native-key="leads-retail-1160"
                              >
                                {ui.text("leads-retail-1161", "₹1,632/hr · 6.9%")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-retail-1162", "r num")}
                              data-native-key="leads-retail-1162"
                            >
                              <b data-native-key="leads-retail-1163">{ui.text("leads-retail-1164", "80")}</b>
                              <span
                                className={ui.className("leads-retail-1165", "scorebar")}
                                data-native-key="leads-retail-1165"
                              >
                                <i style={{ width: "80%" }} data-native-key="leads-retail-1166"></i>
                              </span>
                              <br data-native-key="leads-retail-1167" />
                              <span
                                className={ui.className("leads-retail-1168", "pill hot")}
                                data-native-key="leads-retail-1168"
                              >
                                {ui.text("leads-retail-1169", "High")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-retail-1170", "nowrap")}
                              data-native-key="leads-retail-1170"
                            >
                              <span
                                className={ui.className("leads-retail-1171", "pill stage")}
                                data-native-key="leads-retail-1171"
                              >
                                {ui.text("leads-retail-1172", "Qualified")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-retail-1173", "nowrap ")}
                              data-native-key="leads-retail-1173"
                            >
                              {ui.text("leads-retail-1174", "07-Dec-2026")}
                            </td>
                            <td data-native-key="leads-retail-1175">
                              {ui.text("leads-retail-1176", "Bijay Nayak")}
                              <span
                                className={ui.className("leads-retail-1177", "sub")}
                                data-native-key="leads-retail-1177"
                              >
                                {ui.text("leads-retail-1178", "Odisha")}
                              </span>
                            </td>
                            <td data-native-key="leads-retail-1179">
                              <div
                                className={ui.className("leads-retail-1180", "menu")}
                                data-native-key="leads-retail-1180"
                              >
                                <span
                                  className={ui.className("leads-retail-1181", "ico v4menu-b")}
                                  role={"button"}
                                  tabIndex={"0"}
                                  aria-haspopup={"menu"}
                                  title={"More actions"}
                                  data-native-key="leads-retail-1181"
                                  onClick={(event) => ui.activate("leads-retail-1181", event)}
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
                                    data-native-key="leads-retail-1182"
                                  >
                                    <circle
                                      cx={"5"}
                                      cy={"12"}
                                      r={"1.6"}
                                      fill={"currentColor"}
                                      data-native-key="leads-retail-1183"
                                    ></circle>
                                    <circle
                                      cx={"12"}
                                      cy={"12"}
                                      r={"1.6"}
                                      fill={"currentColor"}
                                      data-native-key="leads-retail-1184"
                                    ></circle>
                                    <circle
                                      cx={"19"}
                                      cy={"12"}
                                      r={"1.6"}
                                      fill={"currentColor"}
                                      data-native-key="leads-retail-1185"
                                    ></circle>
                                  </svg>
                                </span>
                              </div>
                            </td>
                          </tr>
                        )}
                        {ui.visible("leads-retail-1186") && (
                          <tr
                            className={ui.className("leads-retail-1186", " ")}
                            data-lid={"L-0536"}
                            data-state={"Karnataka"}
                            data-owner={"Ravi Teja"}
                            data-stage={"Site Survey"}
                            data-fuel={"Furnace oil (FO)"}
                            data-plant={"Textiles, dyeing & processing"}
                            data-prio={"High"}
                            data-open={"1"}
                            data-due={"0"}
                            data-over={"0"}
                            data-today={"0"}
                            data-kg={"50400"}
                            data-sav={"456842"}
                            data-won={"0"}
                            data-text={
                              "hubli textile processors hubballi karnataka v. kulkarni 98xxx xxxxx survey booked for next week. l-0536 ravi teja textiles, dyeing & processing"
                            }
                            data-lead-id={"L-0536"}
                            data-native-key="leads-retail-1186"
                            onClick={(event) => ui.activate("leads-retail-1186", event)}
                          >
                            <td
                              className={ui.className("leads-retail-1187", "sno")}
                              aria-label={"S.No"}
                              data-native-key="leads-retail-1187"
                            ></td>
                            <td data-native-key="leads-retail-1188">
                              <span
                                className={ui.className("leads-retail-1189", "co v4lk")}
                                role={"link"}
                                tabIndex={"0"}
                                title={"Open the lead page"}
                                data-native-key="leads-retail-1189"
                                onClick={(event) => ui.activate("leads-retail-1189", event)}
                              >
                                {ui.text("leads-retail-1190", "Hubli Textile Processors")}
                              </span>
                              <span
                                className={ui.className("leads-retail-1191", "sub")}
                                data-native-key="leads-retail-1191"
                              >
                                {ui.text("leads-retail-1192", "Thermic fluid heater · 10 lakh kcal/hr · ")}
                                <span
                                  className={ui.className("leads-retail-1193", "mono")}
                                  data-native-key="leads-retail-1193"
                                >
                                  {ui.text("leads-retail-1194", "L-0536")}
                                </span>
                              </span>
                            </td>
                            <td data-native-key="leads-retail-1195">
                              {ui.text("leads-retail-1196", "Hubballi")}
                              <span
                                className={ui.className("leads-retail-1197", "sub")}
                                data-native-key="leads-retail-1197"
                              >
                                {ui.text("leads-retail-1198", "Karnataka")}
                              </span>
                            </td>
                            <td data-native-key="leads-retail-1199">
                              {ui.text("leads-retail-1200", "Textiles, dyeing & processing")}
                            </td>
                            <td data-native-key="leads-retail-1201">
                              {ui.text("leads-retail-1202", "V. Kulkarni")}
                              <span
                                className={ui.className("leads-retail-1203", "sub")}
                                data-native-key="leads-retail-1203"
                              >
                                {ui.text("leads-retail-1204", "GM")}
                              </span>
                              <div style={{ marginTop: "4px" }} data-native-key="leads-retail-1205">
                                <a
                                  className={ui.className("leads-retail-1206", "ico")}
                                  href={"tel:+919000020536"}
                                  title={"Call +91 90000 20536"}
                                  data-native-key="leads-retail-1206"
                                  onClick={(event) => ui.activate("leads-retail-1206", event)}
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
                                    data-native-key="leads-retail-1207"
                                  >
                                    <path
                                      d={
                                        "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.6a2 2 0 0 1-.5 2.1L8 9.7a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.8.3 1.7.5 2.6.7a2 2 0 0 1 1.7 2z"
                                      }
                                      data-native-key="leads-retail-1208"
                                    ></path>
                                  </svg>
                                </a>
                                <a
                                  className={ui.className("leads-retail-1209", "ico wa")}
                                  href={
                                    "https://wa.me/919000020536?text=Hello%20V.%2C%20this%20is%20Sneha%20Verma%20from%20Clear%20Energy%20about%20LPG%20for%20Hubli%20Textile%20Processors."
                                  }
                                  title={"WhatsApp +91 90000 20536"}
                                  target={"_blank"}
                                  rel={"noopener"}
                                  data-native-key="leads-retail-1209"
                                  onClick={(event) => ui.activate("leads-retail-1209", event)}
                                >
                                  <svg
                                    width={"13"}
                                    height={"13"}
                                    viewBox={"0 0 24 24"}
                                    fill={"currentColor"}
                                    data-native-key="leads-retail-1210"
                                  >
                                    <path
                                      d={
                                        "M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1l-.9 1.1c-.2.2-.3.2-.6.1-1.6-.8-2.9-2-3.9-3.7-.1-.3 0-.4.1-.6l.6-.8c.1-.2.1-.4 0-.6l-.9-2.1c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.1 1.1-1.1 2.7s1.2 3.2 1.3 3.4c.2.2 2.3 3.6 5.7 5 .8.3 1.4.5 1.9.7.8.2 1.5.2 2.1.1.6-.1 1.8-.8 2.1-1.5.3-.7.3-1.3.2-1.5-.1-.1-.3-.2-.7-.3zM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z"
                                      }
                                      data-native-key="leads-retail-1211"
                                    ></path>
                                  </svg>
                                </a>
                              </div>
                            </td>
                            <td
                              className={ui.className("leads-retail-1212", "nowrap")}
                              data-native-key="leads-retail-1212"
                            >
                              {ui.text("leads-retail-1213", "Furnace oil (FO)")}
                            </td>
                            <td
                              className={ui.className("leads-retail-1214", "r num")}
                              data-native-key="leads-retail-1214"
                            >
                              {ui.text("leads-retail-1215", "84,000")}
                              <span
                                className={ui.className("leads-retail-1216", "sub")}
                                data-native-key="leads-retail-1216"
                              >
                                {ui.text("leads-retail-1217", "150 L/hr")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-retail-1218", "r num")}
                              data-native-key="leads-retail-1218"
                            >
                              {ui.text("leads-retail-1219", "20")}
                            </td>
                            <td
                              className={ui.className("leads-retail-1220", "r num")}
                              data-native-key="leads-retail-1220"
                            >
                              {ui.text("leads-retail-1221", "50,400")}
                              <span
                                className={ui.className("leads-retail-1222", "sub")}
                                data-native-key="leads-retail-1222"
                              >
                                {ui.text("leads-retail-1223", "90 kg/hr")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-retail-1224", "r num")}
                              data-native-key="leads-retail-1224"
                            >
                              {ui.text("leads-retail-1225", "₹4,56,842")}
                              <span
                                className={ui.className("leads-retail-1226", "sub")}
                                data-native-key="leads-retail-1226"
                              >
                                {ui.text("leads-retail-1227", "₹816/hr · 6.9%")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-retail-1228", "r num")}
                              data-native-key="leads-retail-1228"
                            >
                              <b data-native-key="leads-retail-1229">{ui.text("leads-retail-1230", "78")}</b>
                              <span
                                className={ui.className("leads-retail-1231", "scorebar")}
                                data-native-key="leads-retail-1231"
                              >
                                <i style={{ width: "78%" }} data-native-key="leads-retail-1232"></i>
                              </span>
                              <br data-native-key="leads-retail-1233" />
                              <span
                                className={ui.className("leads-retail-1234", "pill hot")}
                                data-native-key="leads-retail-1234"
                              >
                                {ui.text("leads-retail-1235", "High")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-retail-1236", "nowrap")}
                              data-native-key="leads-retail-1236"
                            >
                              <span
                                className={ui.className("leads-retail-1237", "pill stage")}
                                data-native-key="leads-retail-1237"
                              >
                                {ui.text("leads-retail-1238", "Site Survey")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-retail-1239", "nowrap ")}
                              data-native-key="leads-retail-1239"
                            >
                              {ui.text("leads-retail-1240", "09-Dec-2026")}
                            </td>
                            <td data-native-key="leads-retail-1241">
                              {ui.text("leads-retail-1242", "Ravi Teja")}
                              <span
                                className={ui.className("leads-retail-1243", "sub")}
                                data-native-key="leads-retail-1243"
                              >
                                {ui.text("leads-retail-1244", "Karnataka")}
                              </span>
                            </td>
                            <td data-native-key="leads-retail-1245">
                              <div
                                className={ui.className("leads-retail-1246", "menu")}
                                data-native-key="leads-retail-1246"
                              >
                                <span
                                  className={ui.className("leads-retail-1247", "ico v4menu-b")}
                                  role={"button"}
                                  tabIndex={"0"}
                                  aria-haspopup={"menu"}
                                  title={"More actions"}
                                  data-native-key="leads-retail-1247"
                                  onClick={(event) => ui.activate("leads-retail-1247", event)}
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
                                    data-native-key="leads-retail-1248"
                                  >
                                    <circle
                                      cx={"5"}
                                      cy={"12"}
                                      r={"1.6"}
                                      fill={"currentColor"}
                                      data-native-key="leads-retail-1249"
                                    ></circle>
                                    <circle
                                      cx={"12"}
                                      cy={"12"}
                                      r={"1.6"}
                                      fill={"currentColor"}
                                      data-native-key="leads-retail-1250"
                                    ></circle>
                                    <circle
                                      cx={"19"}
                                      cy={"12"}
                                      r={"1.6"}
                                      fill={"currentColor"}
                                      data-native-key="leads-retail-1251"
                                    ></circle>
                                  </svg>
                                </span>
                              </div>
                            </td>
                          </tr>
                        )}
                        {ui.visible("leads-retail-1252") && (
                          <tr
                            className={ui.className("leads-retail-1252", " ")}
                            data-lid={"L-0161"}
                            data-state={"Telangana"}
                            data-owner={"Sneha Verma"}
                            data-stage={"Negotiation"}
                            data-fuel={"Light diesel oil (LDO)"}
                            data-plant={"Foundry"}
                            data-prio={"High"}
                            data-open={"1"}
                            data-due={"0"}
                            data-over={"0"}
                            data-today={"0"}
                            data-kg={"6120"}
                            data-sav={"267707"}
                            data-won={"0"}
                            data-text={
                              "mrk castings balanagar telangana mahesh 98xxx xxxxx revised quote with 3% discount on the burner package; 30% advance with the po. l-0161 sneha verma foundry"
                            }
                            data-lead-id={"L-0161"}
                            data-native-key="leads-retail-1252"
                            onClick={(event) => ui.activate("leads-retail-1252", event)}
                          >
                            <td
                              className={ui.className("leads-retail-1253", "sno")}
                              aria-label={"S.No"}
                              data-native-key="leads-retail-1253"
                            ></td>
                            <td data-native-key="leads-retail-1254">
                              <span
                                className={ui.className("leads-retail-1255", "co v4lk")}
                                role={"link"}
                                tabIndex={"0"}
                                title={"Open the lead page"}
                                data-native-key="leads-retail-1255"
                                onClick={(event) => ui.activate("leads-retail-1255", event)}
                              >
                                {ui.text("leads-retail-1256", "MRK Castings")}
                              </span>
                              <span
                                className={ui.className("leads-retail-1257", "sub")}
                                data-native-key="leads-retail-1257"
                              >
                                {ui.text("leads-retail-1258", "Ladle pre-heater · core oven · ")}
                                <span
                                  className={ui.className("leads-retail-1259", "mono")}
                                  data-native-key="leads-retail-1259"
                                >
                                  {ui.text("leads-retail-1260", "L-0161")}
                                </span>
                              </span>
                            </td>
                            <td data-native-key="leads-retail-1261">
                              {ui.text("leads-retail-1262", "Balanagar")}
                              <span
                                className={ui.className("leads-retail-1263", "sub")}
                                data-native-key="leads-retail-1263"
                              >
                                {ui.text("leads-retail-1264", "Telangana")}
                              </span>
                            </td>
                            <td data-native-key="leads-retail-1265">
                              {ui.text("leads-retail-1266", "Foundry")}
                            </td>
                            <td data-native-key="leads-retail-1267">
                              {ui.text("leads-retail-1268", "Mahesh")}
                              <span
                                className={ui.className("leads-retail-1269", "sub")}
                                data-native-key="leads-retail-1269"
                              >
                                {ui.text("leads-retail-1270", "Purchase Manager")}
                              </span>
                              <div style={{ marginTop: "4px" }} data-native-key="leads-retail-1271">
                                <a
                                  className={ui.className("leads-retail-1272", "ico")}
                                  href={"tel:+919000020161"}
                                  title={"Call +91 90000 20161"}
                                  data-native-key="leads-retail-1272"
                                  onClick={(event) => ui.activate("leads-retail-1272", event)}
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
                                    data-native-key="leads-retail-1273"
                                  >
                                    <path
                                      d={
                                        "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.6a2 2 0 0 1-.5 2.1L8 9.7a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.8.3 1.7.5 2.6.7a2 2 0 0 1 1.7 2z"
                                      }
                                      data-native-key="leads-retail-1274"
                                    ></path>
                                  </svg>
                                </a>
                                <a
                                  className={ui.className("leads-retail-1275", "ico wa")}
                                  href={
                                    "https://wa.me/919000020161?text=Hello%20Mahesh%2C%20this%20is%20Sneha%20Verma%20from%20Clear%20Energy%20about%20LPG%20for%20MRK%20Castings."
                                  }
                                  title={"WhatsApp +91 90000 20161"}
                                  target={"_blank"}
                                  rel={"noopener"}
                                  data-native-key="leads-retail-1275"
                                  onClick={(event) => ui.activate("leads-retail-1275", event)}
                                >
                                  <svg
                                    width={"13"}
                                    height={"13"}
                                    viewBox={"0 0 24 24"}
                                    fill={"currentColor"}
                                    data-native-key="leads-retail-1276"
                                  >
                                    <path
                                      d={
                                        "M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1l-.9 1.1c-.2.2-.3.2-.6.1-1.6-.8-2.9-2-3.9-3.7-.1-.3 0-.4.1-.6l.6-.8c.1-.2.1-.4 0-.6l-.9-2.1c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.1 1.1-1.1 2.7s1.2 3.2 1.3 3.4c.2.2 2.3 3.6 5.7 5 .8.3 1.4.5 1.9.7.8.2 1.5.2 2.1.1.6-.1 1.8-.8 2.1-1.5.3-.7.3-1.3.2-1.5-.1-.1-.3-.2-.7-.3zM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z"
                                      }
                                      data-native-key="leads-retail-1277"
                                    ></path>
                                  </svg>
                                </a>
                              </div>
                            </td>
                            <td
                              className={ui.className("leads-retail-1278", "nowrap")}
                              data-native-key="leads-retail-1278"
                            >
                              {ui.text("leads-retail-1279", "Light diesel oil (LDO)")}
                            </td>
                            <td
                              className={ui.className("leads-retail-1280", "r num")}
                              data-native-key="leads-retail-1280"
                            >
                              {ui.text("leads-retail-1281", "9,000")}
                              <span
                                className={ui.className("leads-retail-1282", "sub")}
                                data-native-key="leads-retail-1282"
                              >
                                {ui.text("leads-retail-1283", "19 L/hr")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-retail-1284", "r num")}
                              data-native-key="leads-retail-1284"
                            >
                              {ui.text("leads-retail-1285", "16")}
                            </td>
                            <td
                              className={ui.className("leads-retail-1286", "r num")}
                              data-native-key="leads-retail-1286"
                            >
                              {ui.text("leads-retail-1287", "6,120")}
                              <span
                                className={ui.className("leads-retail-1288", "sub")}
                                data-native-key="leads-retail-1288"
                              >
                                {ui.text("leads-retail-1289", "13 kg/hr")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-retail-1290", "r num")}
                              data-native-key="leads-retail-1290"
                            >
                              {ui.text("leads-retail-1291", "₹2,67,707")}
                              <span
                                className={ui.className("leads-retail-1292", "sub")}
                                data-native-key="leads-retail-1292"
                              >
                                {ui.text("leads-retail-1293", "₹558/hr · 26.5%")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-retail-1294", "r num")}
                              data-native-key="leads-retail-1294"
                            >
                              <b data-native-key="leads-retail-1295">{ui.text("leads-retail-1296", "78")}</b>
                              <span
                                className={ui.className("leads-retail-1297", "scorebar")}
                                data-native-key="leads-retail-1297"
                              >
                                <i style={{ width: "78%" }} data-native-key="leads-retail-1298"></i>
                              </span>
                              <br data-native-key="leads-retail-1299" />
                              <span
                                className={ui.className("leads-retail-1300", "pill hot")}
                                data-native-key="leads-retail-1300"
                              >
                                {ui.text("leads-retail-1301", "High")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-retail-1302", "nowrap")}
                              data-native-key="leads-retail-1302"
                            >
                              <span
                                className={ui.className("leads-retail-1303", "pill stage")}
                                data-native-key="leads-retail-1303"
                              >
                                {ui.text("leads-retail-1304", "Negotiation")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-retail-1305", "nowrap ")}
                              data-native-key="leads-retail-1305"
                            >
                              {ui.text("leads-retail-1306", "04-Dec-2026")}
                            </td>
                            <td data-native-key="leads-retail-1307">
                              {ui.text("leads-retail-1308", "Sneha Verma")}
                              <span
                                className={ui.className("leads-retail-1309", "sub")}
                                data-native-key="leads-retail-1309"
                              >
                                {ui.text("leads-retail-1310", "Telangana")}
                              </span>
                            </td>
                            <td data-native-key="leads-retail-1311">
                              <div
                                className={ui.className("leads-retail-1312", "menu")}
                                data-native-key="leads-retail-1312"
                              >
                                <span
                                  className={ui.className("leads-retail-1313", "ico v4menu-b")}
                                  role={"button"}
                                  tabIndex={"0"}
                                  aria-haspopup={"menu"}
                                  title={"More actions"}
                                  data-native-key="leads-retail-1313"
                                  onClick={(event) => ui.activate("leads-retail-1313", event)}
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
                                    data-native-key="leads-retail-1314"
                                  >
                                    <circle
                                      cx={"5"}
                                      cy={"12"}
                                      r={"1.6"}
                                      fill={"currentColor"}
                                      data-native-key="leads-retail-1315"
                                    ></circle>
                                    <circle
                                      cx={"12"}
                                      cy={"12"}
                                      r={"1.6"}
                                      fill={"currentColor"}
                                      data-native-key="leads-retail-1316"
                                    ></circle>
                                    <circle
                                      cx={"19"}
                                      cy={"12"}
                                      r={"1.6"}
                                      fill={"currentColor"}
                                      data-native-key="leads-retail-1317"
                                    ></circle>
                                  </svg>
                                </span>
                                <div
                                  className={ui.className("leads-retail-1318", "dropdown")}
                                  hidden={true}
                                  data-native-key="leads-retail-1318"
                                >
                                  <div data-native-key="leads-retail-1319">
                                    <svg
                                      width={"16"}
                                      height={"16"}
                                      viewBox={"0 0 24 24"}
                                      fill={"none"}
                                      stroke={"currentColor"}
                                      strokeWidth={"1.8"}
                                      strokeLinecap={"round"}
                                      strokeLinejoin={"round"}
                                      data-native-key="leads-retail-1320"
                                    >
                                      <path
                                        d={"M4 20h4l10-10-4-4L4 16z"}
                                        data-native-key="leads-retail-1321"
                                      ></path>
                                    </svg>
                                    {ui.text("leads-retail-1322", " Edit lead")}
                                  </div>
                                  <div data-native-key="leads-retail-1323">
                                    <svg
                                      width={"16"}
                                      height={"16"}
                                      viewBox={"0 0 24 24"}
                                      fill={"none"}
                                      stroke={"currentColor"}
                                      strokeWidth={"1.8"}
                                      strokeLinecap={"round"}
                                      strokeLinejoin={"round"}
                                      data-native-key="leads-retail-1324"
                                    >
                                      <rect
                                        x={"3"}
                                        y={"3"}
                                        width={"18"}
                                        height={"18"}
                                        rx={"2"}
                                        data-native-key="leads-retail-1325"
                                      ></rect>
                                      <path d={"M9 11l2 2 4-4"} data-native-key="leads-retail-1326"></path>
                                    </svg>
                                    {ui.text("leads-retail-1327", " Create follow-up task")}
                                  </div>
                                  <div
                                    className={ui.className("leads-retail-1328", "pb-gen")}
                                    data-native-key="leads-retail-1328"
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
                                      data-native-key="leads-retail-1329"
                                    >
                                      <path d={"M6 2h8l6 6v14H6z"} data-native-key="leads-retail-1330"></path>
                                      <path
                                        d={"M14 2v6h6M9 13h6M9 17h6"}
                                        data-native-key="leads-retail-1331"
                                      ></path>
                                    </svg>
                                    {ui.text("leads-retail-1332", " Generate proposal")}
                                  </div>
                                  <div data-native-key="leads-retail-1333">
                                    <svg
                                      width={"16"}
                                      height={"16"}
                                      viewBox={"0 0 24 24"}
                                      fill={"none"}
                                      stroke={"currentColor"}
                                      strokeWidth={"1.8"}
                                      strokeLinecap={"round"}
                                      strokeLinejoin={"round"}
                                      data-native-key="leads-retail-1334"
                                    >
                                      <path
                                        d={"M12 3v12M6 11l6 6 6-6M4 21h16"}
                                        data-native-key="leads-retail-1335"
                                      ></path>
                                    </svg>
                                    {ui.text("leads-retail-1336", " Download estimate")}
                                  </div>
                                  <hr data-native-key="leads-retail-1337" />
                                  <div
                                    className={ui.className("leads-retail-1338", "danger")}
                                    data-native-key="leads-retail-1338"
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
                                      data-native-key="leads-retail-1339"
                                    >
                                      <path
                                        d={"M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14"}
                                        data-native-key="leads-retail-1340"
                                      ></path>
                                    </svg>
                                    {ui.text("leads-retail-1341", " Move to trash")}
                                  </div>
                                </div>
                                <span
                                  className={ui.className("leads-retail-1342", "mk")}
                                  data-native-key="leads-retail-1342"
                                >
                                  {ui.text("leads-retail-1343", "10")}
                                </span>
                              </div>
                            </td>
                          </tr>
                        )}
                        {ui.visible("leads-retail-1344") && (
                          <tr
                            className={ui.className("leads-retail-1344", " ")}
                            data-lid={"L-0447"}
                            data-state={"Telangana"}
                            data-owner={"Sneha Verma"}
                            data-stage={"Negotiation"}
                            data-fuel={"Furnace oil (FO)"}
                            data-plant={"Aluminium & non-ferrous"}
                            data-prio={"High"}
                            data-open={"1"}
                            data-due={"0"}
                            data-over={"0"}
                            data-today={"0"}
                            data-kg={"9600"}
                            data-sav={"87018"}
                            data-won={"0"}
                            data-text={
                              "deccan alloys pvt ltd cherlapally telangana k. srinivas rao 98xxx xxxxx two furnaces on furnace oil; lpg for furnace 1 first. board approval needed above ₹30 l. l-0447 sneha verma aluminium & non-ferrous"
                            }
                            data-lead-id={"L-0447"}
                            data-native-key="leads-retail-1344"
                            onClick={(event) => ui.activate("leads-retail-1344", event)}
                          >
                            <td
                              className={ui.className("leads-retail-1345", "sno")}
                              aria-label={"S.No"}
                              data-native-key="leads-retail-1345"
                            ></td>
                            <td data-native-key="leads-retail-1346">
                              <span
                                className={ui.className("leads-retail-1347", "co v4lk")}
                                role={"link"}
                                tabIndex={"0"}
                                title={"Open the lead page"}
                                data-native-key="leads-retail-1347"
                                onClick={(event) => ui.activate("leads-retail-1347", event)}
                              >
                                {ui.text("leads-retail-1348", "Deccan Alloys Pvt Ltd")}
                              </span>
                              <span
                                className={ui.className("leads-retail-1349", "sub")}
                                data-native-key="leads-retail-1349"
                              >
                                {ui.text("leads-retail-1350", "Melting furnace × 2 · 4 t/hr · ")}
                                <span
                                  className={ui.className("leads-retail-1351", "mono")}
                                  data-native-key="leads-retail-1351"
                                >
                                  {ui.text("leads-retail-1352", "L-0447")}
                                </span>
                              </span>
                            </td>
                            <td data-native-key="leads-retail-1353">
                              {ui.text("leads-retail-1354", "Cherlapally")}
                              <span
                                className={ui.className("leads-retail-1355", "sub")}
                                data-native-key="leads-retail-1355"
                              >
                                {ui.text("leads-retail-1356", "Telangana")}
                              </span>
                            </td>
                            <td data-native-key="leads-retail-1357">
                              {ui.text("leads-retail-1358", "Aluminium & non-ferrous")}
                            </td>
                            <td data-native-key="leads-retail-1359">
                              {ui.text("leads-retail-1360", "K. Srinivas Rao")}
                              <span
                                className={ui.className("leads-retail-1361", "sub")}
                                data-native-key="leads-retail-1361"
                              >
                                {ui.text("leads-retail-1362", "Plant Head")}
                              </span>
                              <div style={{ marginTop: "4px" }} data-native-key="leads-retail-1363">
                                <a
                                  className={ui.className("leads-retail-1364", "ico")}
                                  href={"tel:+919000020447"}
                                  title={"Call +91 90000 20447"}
                                  data-native-key="leads-retail-1364"
                                  onClick={(event) => ui.activate("leads-retail-1364", event)}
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
                                    data-native-key="leads-retail-1365"
                                  >
                                    <path
                                      d={
                                        "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.6a2 2 0 0 1-.5 2.1L8 9.7a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.8.3 1.7.5 2.6.7a2 2 0 0 1 1.7 2z"
                                      }
                                      data-native-key="leads-retail-1366"
                                    ></path>
                                  </svg>
                                </a>
                                <a
                                  className={ui.className("leads-retail-1367", "ico wa")}
                                  href={
                                    "https://wa.me/919000020447?text=Hello%20K.%2C%20this%20is%20Sneha%20Verma%20from%20Clear%20Energy%20about%20LPG%20for%20Deccan%20Alloys%20Pvt%20Ltd."
                                  }
                                  title={"WhatsApp +91 90000 20447"}
                                  target={"_blank"}
                                  rel={"noopener"}
                                  data-native-key="leads-retail-1367"
                                  onClick={(event) => ui.activate("leads-retail-1367", event)}
                                >
                                  <svg
                                    width={"13"}
                                    height={"13"}
                                    viewBox={"0 0 24 24"}
                                    fill={"currentColor"}
                                    data-native-key="leads-retail-1368"
                                  >
                                    <path
                                      d={
                                        "M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1l-.9 1.1c-.2.2-.3.2-.6.1-1.6-.8-2.9-2-3.9-3.7-.1-.3 0-.4.1-.6l.6-.8c.1-.2.1-.4 0-.6l-.9-2.1c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.1 1.1-1.1 2.7s1.2 3.2 1.3 3.4c.2.2 2.3 3.6 5.7 5 .8.3 1.4.5 1.9.7.8.2 1.5.2 2.1.1.6-.1 1.8-.8 2.1-1.5.3-.7.3-1.3.2-1.5-.1-.1-.3-.2-.7-.3zM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z"
                                      }
                                      data-native-key="leads-retail-1369"
                                    ></path>
                                  </svg>
                                </a>
                              </div>
                            </td>
                            <td
                              className={ui.className("leads-retail-1370", "nowrap")}
                              data-native-key="leads-retail-1370"
                            >
                              {ui.text("leads-retail-1371", "Furnace oil (FO)")}
                            </td>
                            <td
                              className={ui.className("leads-retail-1372", "r num")}
                              data-native-key="leads-retail-1372"
                            >
                              {ui.text("leads-retail-1373", "16,000")}
                              <span
                                className={ui.className("leads-retail-1374", "sub")}
                                data-native-key="leads-retail-1374"
                              >
                                {ui.text("leads-retail-1375", "27 L/hr")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-retail-1376", "r num")}
                              data-native-key="leads-retail-1376"
                            >
                              {ui.text("leads-retail-1377", "20")}
                            </td>
                            <td
                              className={ui.className("leads-retail-1378", "r num")}
                              data-native-key="leads-retail-1378"
                            >
                              {ui.text("leads-retail-1379", "9,600")}
                              <span
                                className={ui.className("leads-retail-1380", "sub")}
                                data-native-key="leads-retail-1380"
                              >
                                {ui.text("leads-retail-1381", "16 kg/hr")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-retail-1382", "r num")}
                              data-native-key="leads-retail-1382"
                            >
                              {ui.text("leads-retail-1383", "₹87,018")}
                              <span
                                className={ui.className("leads-retail-1384", "sub")}
                                data-native-key="leads-retail-1384"
                              >
                                {ui.text("leads-retail-1385", "₹145/hr · 6.9%")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-retail-1386", "r num")}
                              data-native-key="leads-retail-1386"
                            >
                              <b data-native-key="leads-retail-1387">{ui.text("leads-retail-1388", "74")}</b>
                              <span
                                className={ui.className("leads-retail-1389", "scorebar")}
                                data-native-key="leads-retail-1389"
                              >
                                <i style={{ width: "74%" }} data-native-key="leads-retail-1390"></i>
                              </span>
                              <br data-native-key="leads-retail-1391" />
                              <span
                                className={ui.className("leads-retail-1392", "pill hot")}
                                data-native-key="leads-retail-1392"
                              >
                                {ui.text("leads-retail-1393", "High")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-retail-1394", "nowrap")}
                              data-native-key="leads-retail-1394"
                            >
                              <span
                                className={ui.className("leads-retail-1395", "pill stage")}
                                data-native-key="leads-retail-1395"
                              >
                                {ui.text("leads-retail-1396", "Negotiation")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-retail-1397", "nowrap ")}
                              data-native-key="leads-retail-1397"
                            >
                              {ui.text("leads-retail-1398", "05-Dec-2026")}
                            </td>
                            <td data-native-key="leads-retail-1399">
                              {ui.text("leads-retail-1400", "Sneha Verma")}
                              <span
                                className={ui.className("leads-retail-1401", "sub")}
                                data-native-key="leads-retail-1401"
                              >
                                {ui.text("leads-retail-1402", "Telangana")}
                              </span>
                            </td>
                            <td data-native-key="leads-retail-1403">
                              <div
                                className={ui.className("leads-retail-1404", "menu")}
                                data-native-key="leads-retail-1404"
                              >
                                <span
                                  className={ui.className("leads-retail-1405", "ico v4menu-b")}
                                  role={"button"}
                                  tabIndex={"0"}
                                  aria-haspopup={"menu"}
                                  title={"More actions"}
                                  data-native-key="leads-retail-1405"
                                  onClick={(event) => ui.activate("leads-retail-1405", event)}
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
                                    data-native-key="leads-retail-1406"
                                  >
                                    <circle
                                      cx={"5"}
                                      cy={"12"}
                                      r={"1.6"}
                                      fill={"currentColor"}
                                      data-native-key="leads-retail-1407"
                                    ></circle>
                                    <circle
                                      cx={"12"}
                                      cy={"12"}
                                      r={"1.6"}
                                      fill={"currentColor"}
                                      data-native-key="leads-retail-1408"
                                    ></circle>
                                    <circle
                                      cx={"19"}
                                      cy={"12"}
                                      r={"1.6"}
                                      fill={"currentColor"}
                                      data-native-key="leads-retail-1409"
                                    ></circle>
                                  </svg>
                                </span>
                                <div
                                  className={ui.className("leads-retail-1410", "dropdown")}
                                  hidden={true}
                                  data-native-key="leads-retail-1410"
                                >
                                  <div data-native-key="leads-retail-1411">
                                    <svg
                                      width={"16"}
                                      height={"16"}
                                      viewBox={"0 0 24 24"}
                                      fill={"none"}
                                      stroke={"currentColor"}
                                      strokeWidth={"1.8"}
                                      strokeLinecap={"round"}
                                      strokeLinejoin={"round"}
                                      data-native-key="leads-retail-1412"
                                    >
                                      <path
                                        d={"M4 20h4l10-10-4-4L4 16z"}
                                        data-native-key="leads-retail-1413"
                                      ></path>
                                    </svg>
                                    {ui.text("leads-retail-1414", " Edit lead")}
                                  </div>
                                  <div data-native-key="leads-retail-1415">
                                    <svg
                                      width={"16"}
                                      height={"16"}
                                      viewBox={"0 0 24 24"}
                                      fill={"none"}
                                      stroke={"currentColor"}
                                      strokeWidth={"1.8"}
                                      strokeLinecap={"round"}
                                      strokeLinejoin={"round"}
                                      data-native-key="leads-retail-1416"
                                    >
                                      <rect
                                        x={"3"}
                                        y={"3"}
                                        width={"18"}
                                        height={"18"}
                                        rx={"2"}
                                        data-native-key="leads-retail-1417"
                                      ></rect>
                                      <path d={"M9 11l2 2 4-4"} data-native-key="leads-retail-1418"></path>
                                    </svg>
                                    {ui.text("leads-retail-1419", " Create follow-up task")}
                                  </div>
                                  <div
                                    className={ui.className("leads-retail-1420", "pb-gen")}
                                    data-native-key="leads-retail-1420"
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
                                      data-native-key="leads-retail-1421"
                                    >
                                      <path d={"M6 2h8l6 6v14H6z"} data-native-key="leads-retail-1422"></path>
                                      <path
                                        d={"M14 2v6h6M9 13h6M9 17h6"}
                                        data-native-key="leads-retail-1423"
                                      ></path>
                                    </svg>
                                    {ui.text("leads-retail-1424", " Generate proposal")}
                                  </div>
                                  <div data-native-key="leads-retail-1425">
                                    <svg
                                      width={"16"}
                                      height={"16"}
                                      viewBox={"0 0 24 24"}
                                      fill={"none"}
                                      stroke={"currentColor"}
                                      strokeWidth={"1.8"}
                                      strokeLinecap={"round"}
                                      strokeLinejoin={"round"}
                                      data-native-key="leads-retail-1426"
                                    >
                                      <path
                                        d={"M12 3v12M6 11l6 6 6-6M4 21h16"}
                                        data-native-key="leads-retail-1427"
                                      ></path>
                                    </svg>
                                    {ui.text("leads-retail-1428", " Download estimate")}
                                  </div>
                                  <hr data-native-key="leads-retail-1429" />
                                  <div
                                    className={ui.className("leads-retail-1430", "danger")}
                                    data-native-key="leads-retail-1430"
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
                                      data-native-key="leads-retail-1431"
                                    >
                                      <path
                                        d={"M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14"}
                                        data-native-key="leads-retail-1432"
                                      ></path>
                                    </svg>
                                    {ui.text("leads-retail-1433", " Move to trash")}
                                  </div>
                                </div>
                                <span
                                  className={ui.className("leads-retail-1434", "mk")}
                                  data-native-key="leads-retail-1434"
                                >
                                  {ui.text("leads-retail-1435", "10")}
                                </span>
                              </div>
                            </td>
                          </tr>
                        )}
                        {ui.visible("leads-retail-1436") && (
                          <tr
                            className={ui.className("leads-retail-1436", " ")}
                            data-lid={"L-0207"}
                            data-state={"Telangana"}
                            data-owner={"Akshay"}
                            data-stage={"Site Survey"}
                            data-fuel={"Light diesel oil (LDO)"}
                            data-plant={"Plastics & PVC"}
                            data-prio={"High"}
                            data-open={"1"}
                            data-due={"0"}
                            data-over={"0"}
                            data-today={"0"}
                            data-kg={"7480"}
                            data-sav={"327197"}
                            data-won={"0"}
                            data-text={
                              "venus polymers cherlapally telangana imran 98xxx xxxxx energy audit data collected 30-nov. l-0207 akshay plastics & pvc"
                            }
                            data-lead-id={"L-0207"}
                            data-native-key="leads-retail-1436"
                            onClick={(event) => ui.activate("leads-retail-1436", event)}
                          >
                            <td
                              className={ui.className("leads-retail-1437", "sno")}
                              aria-label={"S.No"}
                              data-native-key="leads-retail-1437"
                            ></td>
                            <td data-native-key="leads-retail-1438">
                              <span
                                className={ui.className("leads-retail-1439", "co v4lk")}
                                role={"link"}
                                tabIndex={"0"}
                                title={"Open the lead page"}
                                data-native-key="leads-retail-1439"
                                onClick={(event) => ui.activate("leads-retail-1439", event)}
                              >
                                {ui.text("leads-retail-1440", "Venus Polymers")}
                              </span>
                              <span
                                className={ui.className("leads-retail-1441", "sub")}
                                data-native-key="leads-retail-1441"
                              >
                                {ui.text("leads-retail-1442", "Thermic fluid heater · ")}
                                <span
                                  className={ui.className("leads-retail-1443", "mono")}
                                  data-native-key="leads-retail-1443"
                                >
                                  {ui.text("leads-retail-1444", "L-0207")}
                                </span>
                              </span>
                            </td>
                            <td data-native-key="leads-retail-1445">
                              {ui.text("leads-retail-1446", "Cherlapally")}
                              <span
                                className={ui.className("leads-retail-1447", "sub")}
                                data-native-key="leads-retail-1447"
                              >
                                {ui.text("leads-retail-1448", "Telangana")}
                              </span>
                            </td>
                            <td data-native-key="leads-retail-1449">
                              {ui.text("leads-retail-1450", "Plastics & PVC")}
                            </td>
                            <td data-native-key="leads-retail-1451">
                              {ui.text("leads-retail-1452", "Imran")}
                              <span
                                className={ui.className("leads-retail-1453", "sub")}
                                data-native-key="leads-retail-1453"
                              >
                                {ui.text("leads-retail-1454", "Plant Manager")}
                              </span>
                              <div style={{ marginTop: "4px" }} data-native-key="leads-retail-1455">
                                <a
                                  className={ui.className("leads-retail-1456", "ico")}
                                  href={"tel:+919000020207"}
                                  title={"Call +91 90000 20207"}
                                  data-native-key="leads-retail-1456"
                                  onClick={(event) => ui.activate("leads-retail-1456", event)}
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
                                    data-native-key="leads-retail-1457"
                                  >
                                    <path
                                      d={
                                        "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.6a2 2 0 0 1-.5 2.1L8 9.7a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.8.3 1.7.5 2.6.7a2 2 0 0 1 1.7 2z"
                                      }
                                      data-native-key="leads-retail-1458"
                                    ></path>
                                  </svg>
                                </a>
                                <a
                                  className={ui.className("leads-retail-1459", "ico wa")}
                                  href={
                                    "https://wa.me/919000020207?text=Hello%20Imran%2C%20this%20is%20Sneha%20Verma%20from%20Clear%20Energy%20about%20LPG%20for%20Venus%20Polymers."
                                  }
                                  title={"WhatsApp +91 90000 20207"}
                                  target={"_blank"}
                                  rel={"noopener"}
                                  data-native-key="leads-retail-1459"
                                  onClick={(event) => ui.activate("leads-retail-1459", event)}
                                >
                                  <svg
                                    width={"13"}
                                    height={"13"}
                                    viewBox={"0 0 24 24"}
                                    fill={"currentColor"}
                                    data-native-key="leads-retail-1460"
                                  >
                                    <path
                                      d={
                                        "M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1l-.9 1.1c-.2.2-.3.2-.6.1-1.6-.8-2.9-2-3.9-3.7-.1-.3 0-.4.1-.6l.6-.8c.1-.2.1-.4 0-.6l-.9-2.1c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.1 1.1-1.1 2.7s1.2 3.2 1.3 3.4c.2.2 2.3 3.6 5.7 5 .8.3 1.4.5 1.9.7.8.2 1.5.2 2.1.1.6-.1 1.8-.8 2.1-1.5.3-.7.3-1.3.2-1.5-.1-.1-.3-.2-.7-.3zM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z"
                                      }
                                      data-native-key="leads-retail-1461"
                                    ></path>
                                  </svg>
                                </a>
                              </div>
                            </td>
                            <td
                              className={ui.className("leads-retail-1462", "nowrap")}
                              data-native-key="leads-retail-1462"
                            >
                              {ui.text("leads-retail-1463", "Light diesel oil (LDO)")}
                            </td>
                            <td
                              className={ui.className("leads-retail-1464", "r num")}
                              data-native-key="leads-retail-1464"
                            >
                              {ui.text("leads-retail-1465", "11,000")}
                              <span
                                className={ui.className("leads-retail-1466", "sub")}
                                data-native-key="leads-retail-1466"
                              >
                                {ui.text("leads-retail-1467", "18 L/hr")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-retail-1468", "r num")}
                              data-native-key="leads-retail-1468"
                            >
                              {ui.text("leads-retail-1469", "20")}
                            </td>
                            <td
                              className={ui.className("leads-retail-1470", "r num")}
                              data-native-key="leads-retail-1470"
                            >
                              {ui.text("leads-retail-1471", "7,480")}
                              <span
                                className={ui.className("leads-retail-1472", "sub")}
                                data-native-key="leads-retail-1472"
                              >
                                {ui.text("leads-retail-1473", "12 kg/hr")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-retail-1474", "r num")}
                              data-native-key="leads-retail-1474"
                            >
                              {ui.text("leads-retail-1475", "₹3,27,197")}
                              <span
                                className={ui.className("leads-retail-1476", "sub")}
                                data-native-key="leads-retail-1476"
                              >
                                {ui.text("leads-retail-1477", "₹545/hr · 26.5%")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-retail-1478", "r num")}
                              data-native-key="leads-retail-1478"
                            >
                              <b data-native-key="leads-retail-1479">{ui.text("leads-retail-1480", "73")}</b>
                              <span
                                className={ui.className("leads-retail-1481", "scorebar")}
                                data-native-key="leads-retail-1481"
                              >
                                <i style={{ width: "73%" }} data-native-key="leads-retail-1482"></i>
                              </span>
                              <br data-native-key="leads-retail-1483" />
                              <span
                                className={ui.className("leads-retail-1484", "pill hot")}
                                data-native-key="leads-retail-1484"
                              >
                                {ui.text("leads-retail-1485", "High")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-retail-1486", "nowrap")}
                              data-native-key="leads-retail-1486"
                            >
                              <span
                                className={ui.className("leads-retail-1487", "pill stage")}
                                data-native-key="leads-retail-1487"
                              >
                                {ui.text("leads-retail-1488", "Site Survey")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-retail-1489", "nowrap ")}
                              data-native-key="leads-retail-1489"
                            >
                              {ui.text("leads-retail-1490", "08-Dec-2026")}
                            </td>
                            <td data-native-key="leads-retail-1491">
                              {ui.text("leads-retail-1492", "Akshay")}
                              <span
                                className={ui.className("leads-retail-1493", "sub")}
                                data-native-key="leads-retail-1493"
                              >
                                {ui.text("leads-retail-1494", "Telangana")}
                              </span>
                            </td>
                            <td data-native-key="leads-retail-1495">
                              <div
                                className={ui.className("leads-retail-1496", "menu")}
                                data-native-key="leads-retail-1496"
                              >
                                <span
                                  className={ui.className("leads-retail-1497", "ico v4menu-b")}
                                  role={"button"}
                                  tabIndex={"0"}
                                  aria-haspopup={"menu"}
                                  title={"More actions"}
                                  data-native-key="leads-retail-1497"
                                  onClick={(event) => ui.activate("leads-retail-1497", event)}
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
                                    data-native-key="leads-retail-1498"
                                  >
                                    <circle
                                      cx={"5"}
                                      cy={"12"}
                                      r={"1.6"}
                                      fill={"currentColor"}
                                      data-native-key="leads-retail-1499"
                                    ></circle>
                                    <circle
                                      cx={"12"}
                                      cy={"12"}
                                      r={"1.6"}
                                      fill={"currentColor"}
                                      data-native-key="leads-retail-1500"
                                    ></circle>
                                    <circle
                                      cx={"19"}
                                      cy={"12"}
                                      r={"1.6"}
                                      fill={"currentColor"}
                                      data-native-key="leads-retail-1501"
                                    ></circle>
                                  </svg>
                                </span>
                                <div
                                  className={ui.className("leads-retail-1502", "dropdown")}
                                  hidden={true}
                                  data-native-key="leads-retail-1502"
                                >
                                  <div data-native-key="leads-retail-1503">
                                    <svg
                                      width={"16"}
                                      height={"16"}
                                      viewBox={"0 0 24 24"}
                                      fill={"none"}
                                      stroke={"currentColor"}
                                      strokeWidth={"1.8"}
                                      strokeLinecap={"round"}
                                      strokeLinejoin={"round"}
                                      data-native-key="leads-retail-1504"
                                    >
                                      <path
                                        d={"M4 20h4l10-10-4-4L4 16z"}
                                        data-native-key="leads-retail-1505"
                                      ></path>
                                    </svg>
                                    {ui.text("leads-retail-1506", " Edit lead")}
                                  </div>
                                  <div data-native-key="leads-retail-1507">
                                    <svg
                                      width={"16"}
                                      height={"16"}
                                      viewBox={"0 0 24 24"}
                                      fill={"none"}
                                      stroke={"currentColor"}
                                      strokeWidth={"1.8"}
                                      strokeLinecap={"round"}
                                      strokeLinejoin={"round"}
                                      data-native-key="leads-retail-1508"
                                    >
                                      <rect
                                        x={"3"}
                                        y={"3"}
                                        width={"18"}
                                        height={"18"}
                                        rx={"2"}
                                        data-native-key="leads-retail-1509"
                                      ></rect>
                                      <path d={"M9 11l2 2 4-4"} data-native-key="leads-retail-1510"></path>
                                    </svg>
                                    {ui.text("leads-retail-1511", " Create follow-up task")}
                                  </div>
                                  <div
                                    className={ui.className("leads-retail-1512", "pb-gen")}
                                    data-native-key="leads-retail-1512"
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
                                      data-native-key="leads-retail-1513"
                                    >
                                      <path d={"M6 2h8l6 6v14H6z"} data-native-key="leads-retail-1514"></path>
                                      <path
                                        d={"M14 2v6h6M9 13h6M9 17h6"}
                                        data-native-key="leads-retail-1515"
                                      ></path>
                                    </svg>
                                    {ui.text("leads-retail-1516", " Generate proposal")}
                                  </div>
                                  <div data-native-key="leads-retail-1517">
                                    <svg
                                      width={"16"}
                                      height={"16"}
                                      viewBox={"0 0 24 24"}
                                      fill={"none"}
                                      stroke={"currentColor"}
                                      strokeWidth={"1.8"}
                                      strokeLinecap={"round"}
                                      strokeLinejoin={"round"}
                                      data-native-key="leads-retail-1518"
                                    >
                                      <path
                                        d={"M12 3v12M6 11l6 6 6-6M4 21h16"}
                                        data-native-key="leads-retail-1519"
                                      ></path>
                                    </svg>
                                    {ui.text("leads-retail-1520", " Download estimate")}
                                  </div>
                                  <hr data-native-key="leads-retail-1521" />
                                  <div
                                    className={ui.className("leads-retail-1522", "danger")}
                                    data-native-key="leads-retail-1522"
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
                                      data-native-key="leads-retail-1523"
                                    >
                                      <path
                                        d={"M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14"}
                                        data-native-key="leads-retail-1524"
                                      ></path>
                                    </svg>
                                    {ui.text("leads-retail-1525", " Move to trash")}
                                  </div>
                                </div>
                                <span
                                  className={ui.className("leads-retail-1526", "mk")}
                                  data-native-key="leads-retail-1526"
                                >
                                  {ui.text("leads-retail-1527", "10")}
                                </span>
                              </div>
                            </td>
                          </tr>
                        )}
                        {ui.visible("leads-retail-1528") && (
                          <tr
                            className={ui.className("leads-retail-1528", " ")}
                            data-lid={"L-0198"}
                            data-state={"Telangana"}
                            data-owner={"Ravi Kumar"}
                            data-stage={"Proposal Sent"}
                            data-fuel={"HSD / diesel"}
                            data-plant={"Food processing"}
                            data-prio={"High"}
                            data-open={"1"}
                            data-due={"1"}
                            data-over={"0"}
                            data-today={"1"}
                            data-kg={"5850"}
                            data-sav={"179375"}
                            data-won={"0"}
                            data-text={
                              "kakatiya foods nacharam telangana suresh 98xxx xxxxx quote sent; gst certificate needed before the supply agreement. l-0198 ravi kumar food processing"
                            }
                            data-lead-id={"L-0198"}
                            data-native-key="leads-retail-1528"
                            onClick={(event) => ui.activate("leads-retail-1528", event)}
                          >
                            <td
                              className={ui.className("leads-retail-1529", "sno")}
                              aria-label={"S.No"}
                              data-native-key="leads-retail-1529"
                            ></td>
                            <td data-native-key="leads-retail-1530">
                              <span
                                className={ui.className("leads-retail-1531", "co v4lk")}
                                role={"link"}
                                tabIndex={"0"}
                                title={"Open the lead page"}
                                data-native-key="leads-retail-1531"
                                onClick={(event) => ui.activate("leads-retail-1531", event)}
                              >
                                {ui.text("leads-retail-1532", "Kakatiya Foods")}
                              </span>
                              <span
                                className={ui.className("leads-retail-1533", "sub")}
                                data-native-key="leads-retail-1533"
                              >
                                {ui.text("leads-retail-1534", "Fryer · steam boiler · ")}
                                <span
                                  className={ui.className("leads-retail-1535", "mono")}
                                  data-native-key="leads-retail-1535"
                                >
                                  {ui.text("leads-retail-1536", "L-0198")}
                                </span>
                              </span>
                            </td>
                            <td data-native-key="leads-retail-1537">
                              {ui.text("leads-retail-1538", "Nacharam")}
                              <span
                                className={ui.className("leads-retail-1539", "sub")}
                                data-native-key="leads-retail-1539"
                              >
                                {ui.text("leads-retail-1540", "Telangana")}
                              </span>
                            </td>
                            <td data-native-key="leads-retail-1541">
                              {ui.text("leads-retail-1542", "Food processing")}
                            </td>
                            <td data-native-key="leads-retail-1543">
                              {ui.text("leads-retail-1544", "Suresh")}
                              <span
                                className={ui.className("leads-retail-1545", "sub")}
                                data-native-key="leads-retail-1545"
                              >
                                {ui.text("leads-retail-1546", "Owner")}
                              </span>
                              <div style={{ marginTop: "4px" }} data-native-key="leads-retail-1547">
                                <a
                                  className={ui.className("leads-retail-1548", "ico")}
                                  href={"tel:+919000020198"}
                                  title={"Call +91 90000 20198"}
                                  data-native-key="leads-retail-1548"
                                  onClick={(event) => ui.activate("leads-retail-1548", event)}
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
                                    data-native-key="leads-retail-1549"
                                  >
                                    <path
                                      d={
                                        "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.6a2 2 0 0 1-.5 2.1L8 9.7a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.8.3 1.7.5 2.6.7a2 2 0 0 1 1.7 2z"
                                      }
                                      data-native-key="leads-retail-1550"
                                    ></path>
                                  </svg>
                                </a>
                                <a
                                  className={ui.className("leads-retail-1551", "ico wa")}
                                  href={
                                    "https://wa.me/919000020198?text=Hello%20Suresh%2C%20this%20is%20Sneha%20Verma%20from%20Clear%20Energy%20about%20LPG%20for%20Kakatiya%20Foods."
                                  }
                                  title={"WhatsApp +91 90000 20198"}
                                  target={"_blank"}
                                  rel={"noopener"}
                                  data-native-key="leads-retail-1551"
                                  onClick={(event) => ui.activate("leads-retail-1551", event)}
                                >
                                  <svg
                                    width={"13"}
                                    height={"13"}
                                    viewBox={"0 0 24 24"}
                                    fill={"currentColor"}
                                    data-native-key="leads-retail-1552"
                                  >
                                    <path
                                      d={
                                        "M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1l-.9 1.1c-.2.2-.3.2-.6.1-1.6-.8-2.9-2-3.9-3.7-.1-.3 0-.4.1-.6l.6-.8c.1-.2.1-.4 0-.6l-.9-2.1c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.1 1.1-1.1 2.7s1.2 3.2 1.3 3.4c.2.2 2.3 3.6 5.7 5 .8.3 1.4.5 1.9.7.8.2 1.5.2 2.1.1.6-.1 1.8-.8 2.1-1.5.3-.7.3-1.3.2-1.5-.1-.1-.3-.2-.7-.3zM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z"
                                      }
                                      data-native-key="leads-retail-1553"
                                    ></path>
                                  </svg>
                                </a>
                              </div>
                            </td>
                            <td
                              className={ui.className("leads-retail-1554", "nowrap")}
                              data-native-key="leads-retail-1554"
                            >
                              {ui.text("leads-retail-1555", "HSD / diesel")}
                            </td>
                            <td
                              className={ui.className("leads-retail-1556", "r num")}
                              data-native-key="leads-retail-1556"
                            >
                              {ui.text("leads-retail-1557", "9,000")}
                              <span
                                className={ui.className("leads-retail-1558", "sub")}
                                data-native-key="leads-retail-1558"
                              >
                                {ui.text("leads-retail-1559", "25 L/hr")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-retail-1560", "r num")}
                              data-native-key="leads-retail-1560"
                            >
                              {ui.text("leads-retail-1561", "12")}
                            </td>
                            <td
                              className={ui.className("leads-retail-1562", "r num")}
                              data-native-key="leads-retail-1562"
                            >
                              {ui.text("leads-retail-1563", "5,850")}
                              <span
                                className={ui.className("leads-retail-1564", "sub")}
                                data-native-key="leads-retail-1564"
                              >
                                {ui.text("leads-retail-1565", "16 kg/hr")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-retail-1566", "r num")}
                              data-native-key="leads-retail-1566"
                            >
                              {ui.text("leads-retail-1567", "₹1,79,375")}
                              <span
                                className={ui.className("leads-retail-1568", "sub")}
                                data-native-key="leads-retail-1568"
                              >
                                {ui.text("leads-retail-1569", "₹498/hr · 20.1%")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-retail-1570", "r num")}
                              data-native-key="leads-retail-1570"
                            >
                              <b data-native-key="leads-retail-1571">{ui.text("leads-retail-1572", "71")}</b>
                              <span
                                className={ui.className("leads-retail-1573", "scorebar")}
                                data-native-key="leads-retail-1573"
                              >
                                <i style={{ width: "71%" }} data-native-key="leads-retail-1574"></i>
                              </span>
                              <br data-native-key="leads-retail-1575" />
                              <span
                                className={ui.className("leads-retail-1576", "pill hot")}
                                data-native-key="leads-retail-1576"
                              >
                                {ui.text("leads-retail-1577", "High")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-retail-1578", "nowrap")}
                              data-native-key="leads-retail-1578"
                            >
                              <span
                                className={ui.className("leads-retail-1579", "pill stage")}
                                data-native-key="leads-retail-1579"
                              >
                                {ui.text("leads-retail-1580", "Proposal Sent")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-retail-1581", "nowrap due-today")}
                              data-native-key="leads-retail-1581"
                            >
                              {ui.text("leads-retail-1582", "03-Dec-2026")}
                              <span
                                className={ui.className("leads-retail-1583", "sub")}
                                data-native-key="leads-retail-1583"
                              >
                                {ui.text("leads-retail-1584", "today")}
                              </span>
                            </td>
                            <td data-native-key="leads-retail-1585">
                              {ui.text("leads-retail-1586", "Ravi Kumar")}
                              <span
                                className={ui.className("leads-retail-1587", "sub")}
                                data-native-key="leads-retail-1587"
                              >
                                {ui.text("leads-retail-1588", "Telangana")}
                              </span>
                            </td>
                            <td data-native-key="leads-retail-1589">
                              <div
                                className={ui.className("leads-retail-1590", "menu")}
                                data-native-key="leads-retail-1590"
                              >
                                <span
                                  className={ui.className("leads-retail-1591", "ico v4menu-b")}
                                  role={"button"}
                                  tabIndex={"0"}
                                  aria-haspopup={"menu"}
                                  title={"More actions"}
                                  data-native-key="leads-retail-1591"
                                  onClick={(event) => ui.activate("leads-retail-1591", event)}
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
                                    data-native-key="leads-retail-1592"
                                  >
                                    <circle
                                      cx={"5"}
                                      cy={"12"}
                                      r={"1.6"}
                                      fill={"currentColor"}
                                      data-native-key="leads-retail-1593"
                                    ></circle>
                                    <circle
                                      cx={"12"}
                                      cy={"12"}
                                      r={"1.6"}
                                      fill={"currentColor"}
                                      data-native-key="leads-retail-1594"
                                    ></circle>
                                    <circle
                                      cx={"19"}
                                      cy={"12"}
                                      r={"1.6"}
                                      fill={"currentColor"}
                                      data-native-key="leads-retail-1595"
                                    ></circle>
                                  </svg>
                                </span>
                                <div
                                  className={ui.className("leads-retail-1596", "dropdown")}
                                  hidden={true}
                                  data-native-key="leads-retail-1596"
                                >
                                  <div data-native-key="leads-retail-1597">
                                    <svg
                                      width={"16"}
                                      height={"16"}
                                      viewBox={"0 0 24 24"}
                                      fill={"none"}
                                      stroke={"currentColor"}
                                      strokeWidth={"1.8"}
                                      strokeLinecap={"round"}
                                      strokeLinejoin={"round"}
                                      data-native-key="leads-retail-1598"
                                    >
                                      <path
                                        d={"M4 20h4l10-10-4-4L4 16z"}
                                        data-native-key="leads-retail-1599"
                                      ></path>
                                    </svg>
                                    {ui.text("leads-retail-1600", " Edit lead")}
                                  </div>
                                  <div data-native-key="leads-retail-1601">
                                    <svg
                                      width={"16"}
                                      height={"16"}
                                      viewBox={"0 0 24 24"}
                                      fill={"none"}
                                      stroke={"currentColor"}
                                      strokeWidth={"1.8"}
                                      strokeLinecap={"round"}
                                      strokeLinejoin={"round"}
                                      data-native-key="leads-retail-1602"
                                    >
                                      <rect
                                        x={"3"}
                                        y={"3"}
                                        width={"18"}
                                        height={"18"}
                                        rx={"2"}
                                        data-native-key="leads-retail-1603"
                                      ></rect>
                                      <path d={"M9 11l2 2 4-4"} data-native-key="leads-retail-1604"></path>
                                    </svg>
                                    {ui.text("leads-retail-1605", " Create follow-up task")}
                                  </div>
                                  <div
                                    className={ui.className("leads-retail-1606", "pb-gen")}
                                    data-native-key="leads-retail-1606"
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
                                      data-native-key="leads-retail-1607"
                                    >
                                      <path d={"M6 2h8l6 6v14H6z"} data-native-key="leads-retail-1608"></path>
                                      <path
                                        d={"M14 2v6h6M9 13h6M9 17h6"}
                                        data-native-key="leads-retail-1609"
                                      ></path>
                                    </svg>
                                    {ui.text("leads-retail-1610", " Generate proposal")}
                                  </div>
                                  <div data-native-key="leads-retail-1611">
                                    <svg
                                      width={"16"}
                                      height={"16"}
                                      viewBox={"0 0 24 24"}
                                      fill={"none"}
                                      stroke={"currentColor"}
                                      strokeWidth={"1.8"}
                                      strokeLinecap={"round"}
                                      strokeLinejoin={"round"}
                                      data-native-key="leads-retail-1612"
                                    >
                                      <path
                                        d={"M12 3v12M6 11l6 6 6-6M4 21h16"}
                                        data-native-key="leads-retail-1613"
                                      ></path>
                                    </svg>
                                    {ui.text("leads-retail-1614", " Download estimate")}
                                  </div>
                                  <hr data-native-key="leads-retail-1615" />
                                  <div
                                    className={ui.className("leads-retail-1616", "danger")}
                                    data-native-key="leads-retail-1616"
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
                                      data-native-key="leads-retail-1617"
                                    >
                                      <path
                                        d={"M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14"}
                                        data-native-key="leads-retail-1618"
                                      ></path>
                                    </svg>
                                    {ui.text("leads-retail-1619", " Move to trash")}
                                  </div>
                                </div>
                                <span
                                  className={ui.className("leads-retail-1620", "mk")}
                                  data-native-key="leads-retail-1620"
                                >
                                  {ui.text("leads-retail-1621", "10")}
                                </span>
                              </div>
                            </td>
                          </tr>
                        )}
                        {ui.visible("leads-retail-1622") && (
                          <tr
                            className={ui.className("leads-retail-1622", " ")}
                            data-lid={"L-0214"}
                            data-state={"Telangana"}
                            data-owner={"Anil"}
                            data-stage={"Site Survey"}
                            data-fuel={"Furnace oil (FO)"}
                            data-plant={"Chemicals, dyes & paints"}
                            data-prio={"Medium"}
                            data-open={"1"}
                            data-due={"0"}
                            data-over={"0"}
                            data-today={"0"}
                            data-kg={"13200"}
                            data-sav={"119649"}
                            data-won={"0"}
                            data-text={
                              "sri venkateswara industries pashamylaram telangana venkat 98xxx xxxxx site photos shared with design; heater room needs a second exit. l-0214 anil chemicals, dyes & paints"
                            }
                            data-lead-id={"L-0214"}
                            data-native-key="leads-retail-1622"
                            onClick={(event) => ui.activate("leads-retail-1622", event)}
                          >
                            <td
                              className={ui.className("leads-retail-1623", "sno")}
                              aria-label={"S.No"}
                              data-native-key="leads-retail-1623"
                            ></td>
                            <td data-native-key="leads-retail-1624">
                              <span
                                className={ui.className("leads-retail-1625", "co v4lk")}
                                role={"link"}
                                tabIndex={"0"}
                                title={"Open the lead page"}
                                data-native-key="leads-retail-1625"
                                onClick={(event) => ui.activate("leads-retail-1625", event)}
                              >
                                {ui.text("leads-retail-1626", "Sri Venkateswara Industries")}
                              </span>
                              <span
                                className={ui.className("leads-retail-1627", "sub")}
                                data-native-key="leads-retail-1627"
                              >
                                {ui.text("leads-retail-1628", "Thermic fluid heater · 8 lakh kcal/hr · ")}
                                <span
                                  className={ui.className("leads-retail-1629", "mono")}
                                  data-native-key="leads-retail-1629"
                                >
                                  {ui.text("leads-retail-1630", "L-0214")}
                                </span>
                              </span>
                            </td>
                            <td data-native-key="leads-retail-1631">
                              {ui.text("leads-retail-1632", "Pashamylaram")}
                              <span
                                className={ui.className("leads-retail-1633", "sub")}
                                data-native-key="leads-retail-1633"
                              >
                                {ui.text("leads-retail-1634", "Telangana")}
                              </span>
                            </td>
                            <td data-native-key="leads-retail-1635">
                              {ui.text("leads-retail-1636", "Chemicals, dyes & paints")}
                            </td>
                            <td data-native-key="leads-retail-1637">
                              {ui.text("leads-retail-1638", "Venkat")}
                              <span
                                className={ui.className("leads-retail-1639", "sub")}
                                data-native-key="leads-retail-1639"
                              >
                                {ui.text("leads-retail-1640", "Director")}
                              </span>
                              <div style={{ marginTop: "4px" }} data-native-key="leads-retail-1641">
                                <a
                                  className={ui.className("leads-retail-1642", "ico")}
                                  href={"tel:+919000020214"}
                                  title={"Call +91 90000 20214"}
                                  data-native-key="leads-retail-1642"
                                  onClick={(event) => ui.activate("leads-retail-1642", event)}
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
                                    data-native-key="leads-retail-1643"
                                  >
                                    <path
                                      d={
                                        "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.6a2 2 0 0 1-.5 2.1L8 9.7a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.8.3 1.7.5 2.6.7a2 2 0 0 1 1.7 2z"
                                      }
                                      data-native-key="leads-retail-1644"
                                    ></path>
                                  </svg>
                                </a>
                                <a
                                  className={ui.className("leads-retail-1645", "ico wa")}
                                  href={
                                    "https://wa.me/919000020214?text=Hello%20Venkat%2C%20this%20is%20Sneha%20Verma%20from%20Clear%20Energy%20about%20LPG%20for%20Sri%20Venkateswara%20Industries."
                                  }
                                  title={"WhatsApp +91 90000 20214"}
                                  target={"_blank"}
                                  rel={"noopener"}
                                  data-native-key="leads-retail-1645"
                                  onClick={(event) => ui.activate("leads-retail-1645", event)}
                                >
                                  <svg
                                    width={"13"}
                                    height={"13"}
                                    viewBox={"0 0 24 24"}
                                    fill={"currentColor"}
                                    data-native-key="leads-retail-1646"
                                  >
                                    <path
                                      d={
                                        "M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1l-.9 1.1c-.2.2-.3.2-.6.1-1.6-.8-2.9-2-3.9-3.7-.1-.3 0-.4.1-.6l.6-.8c.1-.2.1-.4 0-.6l-.9-2.1c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.1 1.1-1.1 2.7s1.2 3.2 1.3 3.4c.2.2 2.3 3.6 5.7 5 .8.3 1.4.5 1.9.7.8.2 1.5.2 2.1.1.6-.1 1.8-.8 2.1-1.5.3-.7.3-1.3.2-1.5-.1-.1-.3-.2-.7-.3zM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z"
                                      }
                                      data-native-key="leads-retail-1647"
                                    ></path>
                                  </svg>
                                </a>
                              </div>
                            </td>
                            <td
                              className={ui.className("leads-retail-1648", "nowrap")}
                              data-native-key="leads-retail-1648"
                            >
                              {ui.text("leads-retail-1649", "Furnace oil (FO)")}
                            </td>
                            <td
                              className={ui.className("leads-retail-1650", "r num")}
                              data-native-key="leads-retail-1650"
                            >
                              {ui.text("leads-retail-1651", "22,000")}
                              <span
                                className={ui.className("leads-retail-1652", "sub")}
                                data-native-key="leads-retail-1652"
                              >
                                {ui.text("leads-retail-1653", "31 L/hr")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-retail-1654", "r num")}
                              data-native-key="leads-retail-1654"
                            >
                              {ui.text("leads-retail-1655", "24")}
                            </td>
                            <td
                              className={ui.className("leads-retail-1656", "r num")}
                              data-native-key="leads-retail-1656"
                            >
                              {ui.text("leads-retail-1657", "13,200")}
                              <span
                                className={ui.className("leads-retail-1658", "sub")}
                                data-native-key="leads-retail-1658"
                              >
                                {ui.text("leads-retail-1659", "18 kg/hr")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-retail-1660", "r num")}
                              data-native-key="leads-retail-1660"
                            >
                              {ui.text("leads-retail-1661", "₹1,19,649")}
                              <span
                                className={ui.className("leads-retail-1662", "sub")}
                                data-native-key="leads-retail-1662"
                              >
                                {ui.text("leads-retail-1663", "₹166/hr · 6.9%")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-retail-1664", "r num")}
                              data-native-key="leads-retail-1664"
                            >
                              <b data-native-key="leads-retail-1665">{ui.text("leads-retail-1666", "68")}</b>
                              <span
                                className={ui.className("leads-retail-1667", "scorebar")}
                                data-native-key="leads-retail-1667"
                              >
                                <i style={{ width: "68%" }} data-native-key="leads-retail-1668"></i>
                              </span>
                              <br data-native-key="leads-retail-1669" />
                              <span
                                className={ui.className("leads-retail-1670", "pill warm")}
                                data-native-key="leads-retail-1670"
                              >
                                {ui.text("leads-retail-1671", "Medium")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-retail-1672", "nowrap")}
                              data-native-key="leads-retail-1672"
                            >
                              <span
                                className={ui.className("leads-retail-1673", "pill stage")}
                                data-native-key="leads-retail-1673"
                              >
                                {ui.text("leads-retail-1674", "Site Survey")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-retail-1675", "nowrap ")}
                              data-native-key="leads-retail-1675"
                            >
                              {ui.text("leads-retail-1676", "06-Dec-2026")}
                            </td>
                            <td data-native-key="leads-retail-1677">
                              {ui.text("leads-retail-1678", "Anil")}
                              <span
                                className={ui.className("leads-retail-1679", "sub")}
                                data-native-key="leads-retail-1679"
                              >
                                {ui.text("leads-retail-1680", "Telangana")}
                              </span>
                            </td>
                            <td data-native-key="leads-retail-1681">
                              <div
                                className={ui.className("leads-retail-1682", "menu")}
                                data-native-key="leads-retail-1682"
                              >
                                <span
                                  className={ui.className("leads-retail-1683", "ico v4menu-b")}
                                  role={"button"}
                                  tabIndex={"0"}
                                  aria-haspopup={"menu"}
                                  title={"More actions"}
                                  data-native-key="leads-retail-1683"
                                  onClick={(event) => ui.activate("leads-retail-1683", event)}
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
                                    data-native-key="leads-retail-1684"
                                  >
                                    <circle
                                      cx={"5"}
                                      cy={"12"}
                                      r={"1.6"}
                                      fill={"currentColor"}
                                      data-native-key="leads-retail-1685"
                                    ></circle>
                                    <circle
                                      cx={"12"}
                                      cy={"12"}
                                      r={"1.6"}
                                      fill={"currentColor"}
                                      data-native-key="leads-retail-1686"
                                    ></circle>
                                    <circle
                                      cx={"19"}
                                      cy={"12"}
                                      r={"1.6"}
                                      fill={"currentColor"}
                                      data-native-key="leads-retail-1687"
                                    ></circle>
                                  </svg>
                                </span>
                                <div
                                  className={ui.className("leads-retail-1688", "dropdown")}
                                  hidden={true}
                                  data-native-key="leads-retail-1688"
                                >
                                  <div data-native-key="leads-retail-1689">
                                    <svg
                                      width={"16"}
                                      height={"16"}
                                      viewBox={"0 0 24 24"}
                                      fill={"none"}
                                      stroke={"currentColor"}
                                      strokeWidth={"1.8"}
                                      strokeLinecap={"round"}
                                      strokeLinejoin={"round"}
                                      data-native-key="leads-retail-1690"
                                    >
                                      <path
                                        d={"M4 20h4l10-10-4-4L4 16z"}
                                        data-native-key="leads-retail-1691"
                                      ></path>
                                    </svg>
                                    {ui.text("leads-retail-1692", " Edit lead")}
                                  </div>
                                  <div data-native-key="leads-retail-1693">
                                    <svg
                                      width={"16"}
                                      height={"16"}
                                      viewBox={"0 0 24 24"}
                                      fill={"none"}
                                      stroke={"currentColor"}
                                      strokeWidth={"1.8"}
                                      strokeLinecap={"round"}
                                      strokeLinejoin={"round"}
                                      data-native-key="leads-retail-1694"
                                    >
                                      <rect
                                        x={"3"}
                                        y={"3"}
                                        width={"18"}
                                        height={"18"}
                                        rx={"2"}
                                        data-native-key="leads-retail-1695"
                                      ></rect>
                                      <path d={"M9 11l2 2 4-4"} data-native-key="leads-retail-1696"></path>
                                    </svg>
                                    {ui.text("leads-retail-1697", " Create follow-up task")}
                                  </div>
                                  <div
                                    className={ui.className("leads-retail-1698", "pb-gen")}
                                    data-native-key="leads-retail-1698"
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
                                      data-native-key="leads-retail-1699"
                                    >
                                      <path d={"M6 2h8l6 6v14H6z"} data-native-key="leads-retail-1700"></path>
                                      <path
                                        d={"M14 2v6h6M9 13h6M9 17h6"}
                                        data-native-key="leads-retail-1701"
                                      ></path>
                                    </svg>
                                    {ui.text("leads-retail-1702", " Generate proposal")}
                                  </div>
                                  <div data-native-key="leads-retail-1703">
                                    <svg
                                      width={"16"}
                                      height={"16"}
                                      viewBox={"0 0 24 24"}
                                      fill={"none"}
                                      stroke={"currentColor"}
                                      strokeWidth={"1.8"}
                                      strokeLinecap={"round"}
                                      strokeLinejoin={"round"}
                                      data-native-key="leads-retail-1704"
                                    >
                                      <path
                                        d={"M12 3v12M6 11l6 6 6-6M4 21h16"}
                                        data-native-key="leads-retail-1705"
                                      ></path>
                                    </svg>
                                    {ui.text("leads-retail-1706", " Download estimate")}
                                  </div>
                                  <hr data-native-key="leads-retail-1707" />
                                  <div
                                    className={ui.className("leads-retail-1708", "danger")}
                                    data-native-key="leads-retail-1708"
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
                                      data-native-key="leads-retail-1709"
                                    >
                                      <path
                                        d={"M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14"}
                                        data-native-key="leads-retail-1710"
                                      ></path>
                                    </svg>
                                    {ui.text("leads-retail-1711", " Move to trash")}
                                  </div>
                                </div>
                                <span
                                  className={ui.className("leads-retail-1712", "mk")}
                                  data-native-key="leads-retail-1712"
                                >
                                  {ui.text("leads-retail-1713", "10")}
                                </span>
                              </div>
                            </td>
                          </tr>
                        )}
                        {ui.visible("leads-retail-1714") && (
                          <tr
                            className={ui.className("leads-retail-1714", " ")}
                            data-lid={"L-0519"}
                            data-state={"Odisha"}
                            data-owner={"Bijay Nayak"}
                            data-stage={"Contacted"}
                            data-fuel={"Light diesel oil (LDO)"}
                            data-plant={"Chemicals, dyes & paints"}
                            data-prio={"Medium"}
                            data-open={"1"}
                            data-due={"1"}
                            data-over={"0"}
                            data-today={"1"}
                            data-kg={"41888"}
                            data-sav={"1832304"}
                            data-won={"0"}
                            data-text={
                              "paradip agro chemicals pvt ltd paradip odisha a. behera 98xxx xxxxx call done; wants a written comparison against ldo before a visit. l-0519 bijay nayak chemicals, dyes & paints"
                            }
                            data-lead-id={"L-0519"}
                            data-native-key="leads-retail-1714"
                            onClick={(event) => ui.activate("leads-retail-1714", event)}
                          >
                            <td
                              className={ui.className("leads-retail-1715", "sno")}
                              aria-label={"S.No"}
                              data-native-key="leads-retail-1715"
                            ></td>
                            <td data-native-key="leads-retail-1716">
                              <span
                                className={ui.className("leads-retail-1717", "co v4lk")}
                                role={"link"}
                                tabIndex={"0"}
                                title={"Open the lead page"}
                                data-native-key="leads-retail-1717"
                                onClick={(event) => ui.activate("leads-retail-1717", event)}
                              >
                                {ui.text("leads-retail-1718", "Paradip Agro Chemicals Pvt Ltd")}
                              </span>
                              <span
                                className={ui.className("leads-retail-1719", "sub")}
                                data-native-key="leads-retail-1719"
                              >
                                {ui.text("leads-retail-1720", "Thermic fluid heater · 8 lakh kcal/hr · ")}
                                <span
                                  className={ui.className("leads-retail-1721", "mono")}
                                  data-native-key="leads-retail-1721"
                                >
                                  {ui.text("leads-retail-1722", "L-0519")}
                                </span>
                              </span>
                            </td>
                            <td data-native-key="leads-retail-1723">
                              {ui.text("leads-retail-1724", "Paradip")}
                              <span
                                className={ui.className("leads-retail-1725", "sub")}
                                data-native-key="leads-retail-1725"
                              >
                                {ui.text("leads-retail-1726", "Odisha")}
                              </span>
                            </td>
                            <td data-native-key="leads-retail-1727">
                              {ui.text("leads-retail-1728", "Chemicals, dyes & paints")}
                            </td>
                            <td data-native-key="leads-retail-1729">
                              {ui.text("leads-retail-1730", "A. Behera")}
                              <span
                                className={ui.className("leads-retail-1731", "sub")}
                                data-native-key="leads-retail-1731"
                              >
                                {ui.text("leads-retail-1732", "Director")}
                              </span>
                              <div style={{ marginTop: "4px" }} data-native-key="leads-retail-1733">
                                <a
                                  className={ui.className("leads-retail-1734", "ico")}
                                  href={"tel:+919000020519"}
                                  title={"Call +91 90000 20519"}
                                  data-native-key="leads-retail-1734"
                                  onClick={(event) => ui.activate("leads-retail-1734", event)}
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
                                    data-native-key="leads-retail-1735"
                                  >
                                    <path
                                      d={
                                        "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.6a2 2 0 0 1-.5 2.1L8 9.7a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.8.3 1.7.5 2.6.7a2 2 0 0 1 1.7 2z"
                                      }
                                      data-native-key="leads-retail-1736"
                                    ></path>
                                  </svg>
                                </a>
                                <a
                                  className={ui.className("leads-retail-1737", "ico wa")}
                                  href={
                                    "https://wa.me/919000020519?text=Hello%20A.%2C%20this%20is%20Sneha%20Verma%20from%20Clear%20Energy%20about%20LPG%20for%20Paradip%20Agro%20Chemicals%20Pvt%20Ltd."
                                  }
                                  title={"WhatsApp +91 90000 20519"}
                                  target={"_blank"}
                                  rel={"noopener"}
                                  data-native-key="leads-retail-1737"
                                  onClick={(event) => ui.activate("leads-retail-1737", event)}
                                >
                                  <svg
                                    width={"13"}
                                    height={"13"}
                                    viewBox={"0 0 24 24"}
                                    fill={"currentColor"}
                                    data-native-key="leads-retail-1738"
                                  >
                                    <path
                                      d={
                                        "M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1l-.9 1.1c-.2.2-.3.2-.6.1-1.6-.8-2.9-2-3.9-3.7-.1-.3 0-.4.1-.6l.6-.8c.1-.2.1-.4 0-.6l-.9-2.1c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.1 1.1-1.1 2.7s1.2 3.2 1.3 3.4c.2.2 2.3 3.6 5.7 5 .8.3 1.4.5 1.9.7.8.2 1.5.2 2.1.1.6-.1 1.8-.8 2.1-1.5.3-.7.3-1.3.2-1.5-.1-.1-.3-.2-.7-.3zM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z"
                                      }
                                      data-native-key="leads-retail-1739"
                                    ></path>
                                  </svg>
                                </a>
                              </div>
                            </td>
                            <td
                              className={ui.className("leads-retail-1740", "nowrap")}
                              data-native-key="leads-retail-1740"
                            >
                              {ui.text("leads-retail-1741", "Light diesel oil (LDO)")}
                            </td>
                            <td
                              className={ui.className("leads-retail-1742", "r num")}
                              data-native-key="leads-retail-1742"
                            >
                              {ui.text("leads-retail-1743", "61,600")}
                              <span
                                className={ui.className("leads-retail-1744", "sub")}
                                data-native-key="leads-retail-1744"
                              >
                                {ui.text("leads-retail-1745", "110 L/hr")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-retail-1746", "r num")}
                              data-native-key="leads-retail-1746"
                            >
                              {ui.text("leads-retail-1747", "20")}
                            </td>
                            <td
                              className={ui.className("leads-retail-1748", "r num")}
                              data-native-key="leads-retail-1748"
                            >
                              {ui.text("leads-retail-1749", "41,888")}
                              <span
                                className={ui.className("leads-retail-1750", "sub")}
                                data-native-key="leads-retail-1750"
                              >
                                {ui.text("leads-retail-1751", "75 kg/hr")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-retail-1752", "r num")}
                              data-native-key="leads-retail-1752"
                            >
                              {ui.text("leads-retail-1753", "₹18,32,304")}
                              <span
                                className={ui.className("leads-retail-1754", "sub")}
                                data-native-key="leads-retail-1754"
                              >
                                {ui.text("leads-retail-1755", "₹3,272/hr · 26.5%")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-retail-1756", "r num")}
                              data-native-key="leads-retail-1756"
                            >
                              <b data-native-key="leads-retail-1757">{ui.text("leads-retail-1758", "67")}</b>
                              <span
                                className={ui.className("leads-retail-1759", "scorebar")}
                                data-native-key="leads-retail-1759"
                              >
                                <i style={{ width: "67%" }} data-native-key="leads-retail-1760"></i>
                              </span>
                              <br data-native-key="leads-retail-1761" />
                              <span
                                className={ui.className("leads-retail-1762", "pill warm")}
                                data-native-key="leads-retail-1762"
                              >
                                {ui.text("leads-retail-1763", "Medium")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-retail-1764", "nowrap")}
                              data-native-key="leads-retail-1764"
                            >
                              <span
                                className={ui.className("leads-retail-1765", "pill stage")}
                                data-native-key="leads-retail-1765"
                              >
                                {ui.text("leads-retail-1766", "Contacted")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-retail-1767", "nowrap due-today")}
                              data-native-key="leads-retail-1767"
                            >
                              {ui.text("leads-retail-1768", "03-Dec-2026")}
                              <span
                                className={ui.className("leads-retail-1769", "sub")}
                                data-native-key="leads-retail-1769"
                              >
                                {ui.text("leads-retail-1770", "today")}
                              </span>
                            </td>
                            <td data-native-key="leads-retail-1771">
                              {ui.text("leads-retail-1772", "Bijay Nayak")}
                              <span
                                className={ui.className("leads-retail-1773", "sub")}
                                data-native-key="leads-retail-1773"
                              >
                                {ui.text("leads-retail-1774", "Odisha")}
                              </span>
                            </td>
                            <td data-native-key="leads-retail-1775">
                              <div
                                className={ui.className("leads-retail-1776", "menu")}
                                data-native-key="leads-retail-1776"
                              >
                                <span
                                  className={ui.className("leads-retail-1777", "ico v4menu-b")}
                                  role={"button"}
                                  tabIndex={"0"}
                                  aria-haspopup={"menu"}
                                  title={"More actions"}
                                  data-native-key="leads-retail-1777"
                                  onClick={(event) => ui.activate("leads-retail-1777", event)}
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
                                    data-native-key="leads-retail-1778"
                                  >
                                    <circle
                                      cx={"5"}
                                      cy={"12"}
                                      r={"1.6"}
                                      fill={"currentColor"}
                                      data-native-key="leads-retail-1779"
                                    ></circle>
                                    <circle
                                      cx={"12"}
                                      cy={"12"}
                                      r={"1.6"}
                                      fill={"currentColor"}
                                      data-native-key="leads-retail-1780"
                                    ></circle>
                                    <circle
                                      cx={"19"}
                                      cy={"12"}
                                      r={"1.6"}
                                      fill={"currentColor"}
                                      data-native-key="leads-retail-1781"
                                    ></circle>
                                  </svg>
                                </span>
                              </div>
                            </td>
                          </tr>
                        )}
                        {ui.visible("leads-retail-1782") && (
                          <tr
                            className={ui.className("leads-retail-1782", " ")}
                            data-lid={"L-0203"}
                            data-state={"Telangana"}
                            data-owner={"Akshay"}
                            data-stage={"Contacted"}
                            data-fuel={"Furnace oil (FO)"}
                            data-plant={"Forging & heat treatment"}
                            data-prio={"Medium"}
                            data-open={"1"}
                            data-due={"1"}
                            data-over={"1"}
                            data-today={"0"}
                            data-kg={"18000"}
                            data-sav={"163158"}
                            data-won={"0"}
                            data-text={
                              "hyderabad forgings balanagar telangana rakesh 98xxx xxxxx maintenance head interested; plant head not yet met. l-0203 akshay forging & heat treatment"
                            }
                            data-lead-id={"L-0203"}
                            data-native-key="leads-retail-1782"
                            onClick={(event) => ui.activate("leads-retail-1782", event)}
                          >
                            <td
                              className={ui.className("leads-retail-1783", "sno")}
                              aria-label={"S.No"}
                              data-native-key="leads-retail-1783"
                            ></td>
                            <td data-native-key="leads-retail-1784">
                              <span
                                className={ui.className("leads-retail-1785", "co v4lk")}
                                role={"link"}
                                tabIndex={"0"}
                                title={"Open the lead page"}
                                data-native-key="leads-retail-1785"
                                onClick={(event) => ui.activate("leads-retail-1785", event)}
                              >
                                {ui.text("leads-retail-1786", "Hyderabad Forgings")}
                              </span>
                              <span
                                className={ui.className("leads-retail-1787", "sub")}
                                data-native-key="leads-retail-1787"
                              >
                                {ui.text("leads-retail-1788", "Forging furnace · 2 hammers · ")}
                                <span
                                  className={ui.className("leads-retail-1789", "mono")}
                                  data-native-key="leads-retail-1789"
                                >
                                  {ui.text("leads-retail-1790", "L-0203")}
                                </span>
                              </span>
                            </td>
                            <td data-native-key="leads-retail-1791">
                              {ui.text("leads-retail-1792", "Balanagar")}
                              <span
                                className={ui.className("leads-retail-1793", "sub")}
                                data-native-key="leads-retail-1793"
                              >
                                {ui.text("leads-retail-1794", "Telangana")}
                              </span>
                            </td>
                            <td data-native-key="leads-retail-1795">
                              {ui.text("leads-retail-1796", "Forging & heat treatment")}
                            </td>
                            <td data-native-key="leads-retail-1797">
                              {ui.text("leads-retail-1798", "Rakesh")}
                              <span
                                className={ui.className("leads-retail-1799", "sub")}
                                data-native-key="leads-retail-1799"
                              >
                                {ui.text("leads-retail-1800", "Maintenance Head")}
                              </span>
                              <div style={{ marginTop: "4px" }} data-native-key="leads-retail-1801">
                                <a
                                  className={ui.className("leads-retail-1802", "ico")}
                                  href={"tel:+919000020203"}
                                  title={"Call +91 90000 20203"}
                                  data-native-key="leads-retail-1802"
                                  onClick={(event) => ui.activate("leads-retail-1802", event)}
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
                                    data-native-key="leads-retail-1803"
                                  >
                                    <path
                                      d={
                                        "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.6a2 2 0 0 1-.5 2.1L8 9.7a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.8.3 1.7.5 2.6.7a2 2 0 0 1 1.7 2z"
                                      }
                                      data-native-key="leads-retail-1804"
                                    ></path>
                                  </svg>
                                </a>
                                <a
                                  className={ui.className("leads-retail-1805", "ico wa")}
                                  href={
                                    "https://wa.me/919000020203?text=Hello%20Rakesh%2C%20this%20is%20Sneha%20Verma%20from%20Clear%20Energy%20about%20LPG%20for%20Hyderabad%20Forgings."
                                  }
                                  title={"WhatsApp +91 90000 20203"}
                                  target={"_blank"}
                                  rel={"noopener"}
                                  data-native-key="leads-retail-1805"
                                  onClick={(event) => ui.activate("leads-retail-1805", event)}
                                >
                                  <svg
                                    width={"13"}
                                    height={"13"}
                                    viewBox={"0 0 24 24"}
                                    fill={"currentColor"}
                                    data-native-key="leads-retail-1806"
                                  >
                                    <path
                                      d={
                                        "M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1l-.9 1.1c-.2.2-.3.2-.6.1-1.6-.8-2.9-2-3.9-3.7-.1-.3 0-.4.1-.6l.6-.8c.1-.2.1-.4 0-.6l-.9-2.1c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.1 1.1-1.1 2.7s1.2 3.2 1.3 3.4c.2.2 2.3 3.6 5.7 5 .8.3 1.4.5 1.9.7.8.2 1.5.2 2.1.1.6-.1 1.8-.8 2.1-1.5.3-.7.3-1.3.2-1.5-.1-.1-.3-.2-.7-.3zM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z"
                                      }
                                      data-native-key="leads-retail-1807"
                                    ></path>
                                  </svg>
                                </a>
                              </div>
                            </td>
                            <td
                              className={ui.className("leads-retail-1808", "nowrap")}
                              data-native-key="leads-retail-1808"
                            >
                              {ui.text("leads-retail-1809", "Furnace oil (FO)")}
                            </td>
                            <td
                              className={ui.className("leads-retail-1810", "r num")}
                              data-native-key="leads-retail-1810"
                            >
                              {ui.text("leads-retail-1811", "30,000")}
                              <span
                                className={ui.className("leads-retail-1812", "sub")}
                                data-native-key="leads-retail-1812"
                              >
                                {ui.text("leads-retail-1813", "50 L/hr")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-retail-1814", "r num")}
                              data-native-key="leads-retail-1814"
                            >
                              {ui.text("leads-retail-1815", "20")}
                            </td>
                            <td
                              className={ui.className("leads-retail-1816", "r num")}
                              data-native-key="leads-retail-1816"
                            >
                              {ui.text("leads-retail-1817", "18,000")}
                              <span
                                className={ui.className("leads-retail-1818", "sub")}
                                data-native-key="leads-retail-1818"
                              >
                                {ui.text("leads-retail-1819", "30 kg/hr")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-retail-1820", "r num")}
                              data-native-key="leads-retail-1820"
                            >
                              {ui.text("leads-retail-1821", "₹1,63,158")}
                              <span
                                className={ui.className("leads-retail-1822", "sub")}
                                data-native-key="leads-retail-1822"
                              >
                                {ui.text("leads-retail-1823", "₹272/hr · 6.9%")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-retail-1824", "r num")}
                              data-native-key="leads-retail-1824"
                            >
                              <b data-native-key="leads-retail-1825">{ui.text("leads-retail-1826", "66")}</b>
                              <span
                                className={ui.className("leads-retail-1827", "scorebar")}
                                data-native-key="leads-retail-1827"
                              >
                                <i style={{ width: "66%" }} data-native-key="leads-retail-1828"></i>
                              </span>
                              <br data-native-key="leads-retail-1829" />
                              <span
                                className={ui.className("leads-retail-1830", "pill warm")}
                                data-native-key="leads-retail-1830"
                              >
                                {ui.text("leads-retail-1831", "Medium")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-retail-1832", "nowrap")}
                              data-native-key="leads-retail-1832"
                            >
                              <span
                                className={ui.className("leads-retail-1833", "pill stage")}
                                data-native-key="leads-retail-1833"
                              >
                                {ui.text("leads-retail-1834", "Contacted")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-retail-1835", "nowrap due-over")}
                              data-native-key="leads-retail-1835"
                            >
                              {ui.text("leads-retail-1836", "29-Nov-2026")}
                              <span
                                className={ui.className("leads-retail-1837", "sub")}
                                data-native-key="leads-retail-1837"
                              >
                                {ui.text("leads-retail-1838", "overdue · task open")}
                              </span>
                            </td>
                            <td data-native-key="leads-retail-1839">
                              {ui.text("leads-retail-1840", "Akshay")}
                              <span
                                className={ui.className("leads-retail-1841", "sub")}
                                data-native-key="leads-retail-1841"
                              >
                                {ui.text("leads-retail-1842", "Telangana")}
                              </span>
                            </td>
                            <td data-native-key="leads-retail-1843">
                              <div
                                className={ui.className("leads-retail-1844", "menu")}
                                data-native-key="leads-retail-1844"
                              >
                                <span
                                  className={ui.className("leads-retail-1845", "ico v4menu-b")}
                                  role={"button"}
                                  tabIndex={"0"}
                                  aria-haspopup={"menu"}
                                  title={"More actions"}
                                  data-native-key="leads-retail-1845"
                                  onClick={(event) => ui.activate("leads-retail-1845", event)}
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
                                    data-native-key="leads-retail-1846"
                                  >
                                    <circle
                                      cx={"5"}
                                      cy={"12"}
                                      r={"1.6"}
                                      fill={"currentColor"}
                                      data-native-key="leads-retail-1847"
                                    ></circle>
                                    <circle
                                      cx={"12"}
                                      cy={"12"}
                                      r={"1.6"}
                                      fill={"currentColor"}
                                      data-native-key="leads-retail-1848"
                                    ></circle>
                                    <circle
                                      cx={"19"}
                                      cy={"12"}
                                      r={"1.6"}
                                      fill={"currentColor"}
                                      data-native-key="leads-retail-1849"
                                    ></circle>
                                  </svg>
                                </span>
                                <div
                                  className={ui.className("leads-retail-1850", "dropdown")}
                                  hidden={true}
                                  data-native-key="leads-retail-1850"
                                >
                                  <div data-native-key="leads-retail-1851">
                                    <svg
                                      width={"16"}
                                      height={"16"}
                                      viewBox={"0 0 24 24"}
                                      fill={"none"}
                                      stroke={"currentColor"}
                                      strokeWidth={"1.8"}
                                      strokeLinecap={"round"}
                                      strokeLinejoin={"round"}
                                      data-native-key="leads-retail-1852"
                                    >
                                      <path
                                        d={"M4 20h4l10-10-4-4L4 16z"}
                                        data-native-key="leads-retail-1853"
                                      ></path>
                                    </svg>
                                    {ui.text("leads-retail-1854", " Edit lead")}
                                  </div>
                                  <div data-native-key="leads-retail-1855">
                                    <svg
                                      width={"16"}
                                      height={"16"}
                                      viewBox={"0 0 24 24"}
                                      fill={"none"}
                                      stroke={"currentColor"}
                                      strokeWidth={"1.8"}
                                      strokeLinecap={"round"}
                                      strokeLinejoin={"round"}
                                      data-native-key="leads-retail-1856"
                                    >
                                      <rect
                                        x={"3"}
                                        y={"3"}
                                        width={"18"}
                                        height={"18"}
                                        rx={"2"}
                                        data-native-key="leads-retail-1857"
                                      ></rect>
                                      <path d={"M9 11l2 2 4-4"} data-native-key="leads-retail-1858"></path>
                                    </svg>
                                    {ui.text("leads-retail-1859", " Create follow-up task")}
                                  </div>
                                  <div
                                    className={ui.className("leads-retail-1860", "pb-gen")}
                                    data-native-key="leads-retail-1860"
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
                                      data-native-key="leads-retail-1861"
                                    >
                                      <path d={"M6 2h8l6 6v14H6z"} data-native-key="leads-retail-1862"></path>
                                      <path
                                        d={"M14 2v6h6M9 13h6M9 17h6"}
                                        data-native-key="leads-retail-1863"
                                      ></path>
                                    </svg>
                                    {ui.text("leads-retail-1864", " Generate proposal")}
                                  </div>
                                  <div data-native-key="leads-retail-1865">
                                    <svg
                                      width={"16"}
                                      height={"16"}
                                      viewBox={"0 0 24 24"}
                                      fill={"none"}
                                      stroke={"currentColor"}
                                      strokeWidth={"1.8"}
                                      strokeLinecap={"round"}
                                      strokeLinejoin={"round"}
                                      data-native-key="leads-retail-1866"
                                    >
                                      <path
                                        d={"M12 3v12M6 11l6 6 6-6M4 21h16"}
                                        data-native-key="leads-retail-1867"
                                      ></path>
                                    </svg>
                                    {ui.text("leads-retail-1868", " Download estimate")}
                                  </div>
                                  <hr data-native-key="leads-retail-1869" />
                                  <div
                                    className={ui.className("leads-retail-1870", "danger")}
                                    data-native-key="leads-retail-1870"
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
                                      data-native-key="leads-retail-1871"
                                    >
                                      <path
                                        d={"M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14"}
                                        data-native-key="leads-retail-1872"
                                      ></path>
                                    </svg>
                                    {ui.text("leads-retail-1873", " Move to trash")}
                                  </div>
                                </div>
                                <span
                                  className={ui.className("leads-retail-1874", "mk")}
                                  data-native-key="leads-retail-1874"
                                >
                                  {ui.text("leads-retail-1875", "10")}
                                </span>
                              </div>
                            </td>
                          </tr>
                        )}
                        {ui.visible("leads-retail-1876") && (
                          <tr
                            className={ui.className("leads-retail-1876", " ")}
                            data-lid={"L-0540"}
                            data-state={"Maharashtra"}
                            data-owner={"Amit Patil"}
                            data-stage={"Contacted"}
                            data-fuel={"HSD / diesel"}
                            data-plant={"Pharma & bulk drugs"}
                            data-prio={"Medium"}
                            data-open={"1"}
                            data-due={"0"}
                            data-over={"0"}
                            data-today={"0"}
                            data-kg={"39000"}
                            data-sav={"1195836"}
                            data-won={"0"}
                            data-text={
                              "nashik bio pharma ltd nashik maharashtra n. deshmukh 98xxx xxxxx two boilers on hsd; environment head is the decision-maker. l-0540 amit patil pharma & bulk drugs"
                            }
                            data-lead-id={"L-0540"}
                            data-native-key="leads-retail-1876"
                            onClick={(event) => ui.activate("leads-retail-1876", event)}
                          >
                            <td
                              className={ui.className("leads-retail-1877", "sno")}
                              aria-label={"S.No"}
                              data-native-key="leads-retail-1877"
                            ></td>
                            <td data-native-key="leads-retail-1878">
                              <span
                                className={ui.className("leads-retail-1879", "co v4lk")}
                                role={"link"}
                                tabIndex={"0"}
                                title={"Open the lead page"}
                                data-native-key="leads-retail-1879"
                                onClick={(event) => ui.activate("leads-retail-1879", event)}
                              >
                                {ui.text("leads-retail-1880", "Nashik Bio Pharma Ltd")}
                              </span>
                              <span
                                className={ui.className("leads-retail-1881", "sub")}
                                data-native-key="leads-retail-1881"
                              >
                                {ui.text("leads-retail-1882", "Steam boiler · 6 TPH · ")}
                                <span
                                  className={ui.className("leads-retail-1883", "mono")}
                                  data-native-key="leads-retail-1883"
                                >
                                  {ui.text("leads-retail-1884", "L-0540")}
                                </span>
                              </span>
                            </td>
                            <td data-native-key="leads-retail-1885">
                              {ui.text("leads-retail-1886", "Nashik")}
                              <span
                                className={ui.className("leads-retail-1887", "sub")}
                                data-native-key="leads-retail-1887"
                              >
                                {ui.text("leads-retail-1888", "Maharashtra")}
                              </span>
                            </td>
                            <td data-native-key="leads-retail-1889">
                              {ui.text("leads-retail-1890", "Pharma & bulk drugs")}
                            </td>
                            <td data-native-key="leads-retail-1891">
                              {ui.text("leads-retail-1892", "N. Deshmukh")}
                              <span
                                className={ui.className("leads-retail-1893", "sub")}
                                data-native-key="leads-retail-1893"
                              >
                                {ui.text("leads-retail-1894", "Plant Head")}
                              </span>
                              <div style={{ marginTop: "4px" }} data-native-key="leads-retail-1895">
                                <a
                                  className={ui.className("leads-retail-1896", "ico")}
                                  href={"tel:+919000020540"}
                                  title={"Call +91 90000 20540"}
                                  data-native-key="leads-retail-1896"
                                  onClick={(event) => ui.activate("leads-retail-1896", event)}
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
                                    data-native-key="leads-retail-1897"
                                  >
                                    <path
                                      d={
                                        "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.6a2 2 0 0 1-.5 2.1L8 9.7a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.8.3 1.7.5 2.6.7a2 2 0 0 1 1.7 2z"
                                      }
                                      data-native-key="leads-retail-1898"
                                    ></path>
                                  </svg>
                                </a>
                                <a
                                  className={ui.className("leads-retail-1899", "ico wa")}
                                  href={
                                    "https://wa.me/919000020540?text=Hello%20N.%2C%20this%20is%20Sneha%20Verma%20from%20Clear%20Energy%20about%20LPG%20for%20Nashik%20Bio%20Pharma%20Ltd."
                                  }
                                  title={"WhatsApp +91 90000 20540"}
                                  target={"_blank"}
                                  rel={"noopener"}
                                  data-native-key="leads-retail-1899"
                                  onClick={(event) => ui.activate("leads-retail-1899", event)}
                                >
                                  <svg
                                    width={"13"}
                                    height={"13"}
                                    viewBox={"0 0 24 24"}
                                    fill={"currentColor"}
                                    data-native-key="leads-retail-1900"
                                  >
                                    <path
                                      d={
                                        "M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1l-.9 1.1c-.2.2-.3.2-.6.1-1.6-.8-2.9-2-3.9-3.7-.1-.3 0-.4.1-.6l.6-.8c.1-.2.1-.4 0-.6l-.9-2.1c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.1 1.1-1.1 2.7s1.2 3.2 1.3 3.4c.2.2 2.3 3.6 5.7 5 .8.3 1.4.5 1.9.7.8.2 1.5.2 2.1.1.6-.1 1.8-.8 2.1-1.5.3-.7.3-1.3.2-1.5-.1-.1-.3-.2-.7-.3zM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z"
                                      }
                                      data-native-key="leads-retail-1901"
                                    ></path>
                                  </svg>
                                </a>
                              </div>
                            </td>
                            <td
                              className={ui.className("leads-retail-1902", "nowrap")}
                              data-native-key="leads-retail-1902"
                            >
                              {ui.text("leads-retail-1903", "HSD / diesel")}
                            </td>
                            <td
                              className={ui.className("leads-retail-1904", "r num")}
                              data-native-key="leads-retail-1904"
                            >
                              {ui.text("leads-retail-1905", "60,000")}
                              <span
                                className={ui.className("leads-retail-1906", "sub")}
                                data-native-key="leads-retail-1906"
                              >
                                {ui.text("leads-retail-1907", "83 L/hr")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-retail-1908", "r num")}
                              data-native-key="leads-retail-1908"
                            >
                              {ui.text("leads-retail-1909", "24")}
                            </td>
                            <td
                              className={ui.className("leads-retail-1910", "r num")}
                              data-native-key="leads-retail-1910"
                            >
                              {ui.text("leads-retail-1911", "39,000")}
                              <span
                                className={ui.className("leads-retail-1912", "sub")}
                                data-native-key="leads-retail-1912"
                              >
                                {ui.text("leads-retail-1913", "54 kg/hr")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-retail-1914", "r num")}
                              data-native-key="leads-retail-1914"
                            >
                              {ui.text("leads-retail-1915", "₹11,95,836")}
                              <span
                                className={ui.className("leads-retail-1916", "sub")}
                                data-native-key="leads-retail-1916"
                              >
                                {ui.text("leads-retail-1917", "₹1,661/hr · 20.1%")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-retail-1918", "r num")}
                              data-native-key="leads-retail-1918"
                            >
                              <b data-native-key="leads-retail-1919">{ui.text("leads-retail-1920", "65")}</b>
                              <span
                                className={ui.className("leads-retail-1921", "scorebar")}
                                data-native-key="leads-retail-1921"
                              >
                                <i style={{ width: "65%" }} data-native-key="leads-retail-1922"></i>
                              </span>
                              <br data-native-key="leads-retail-1923" />
                              <span
                                className={ui.className("leads-retail-1924", "pill warm")}
                                data-native-key="leads-retail-1924"
                              >
                                {ui.text("leads-retail-1925", "Medium")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-retail-1926", "nowrap")}
                              data-native-key="leads-retail-1926"
                            >
                              <span
                                className={ui.className("leads-retail-1927", "pill stage")}
                                data-native-key="leads-retail-1927"
                              >
                                {ui.text("leads-retail-1928", "Contacted")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-retail-1929", "nowrap ")}
                              data-native-key="leads-retail-1929"
                            >
                              {ui.text("leads-retail-1930", "07-Dec-2026")}
                            </td>
                            <td data-native-key="leads-retail-1931">
                              {ui.text("leads-retail-1932", "Amit Patil")}
                              <span
                                className={ui.className("leads-retail-1933", "sub")}
                                data-native-key="leads-retail-1933"
                              >
                                {ui.text("leads-retail-1934", "Maharashtra")}
                              </span>
                            </td>
                            <td data-native-key="leads-retail-1935">
                              <div
                                className={ui.className("leads-retail-1936", "menu")}
                                data-native-key="leads-retail-1936"
                              >
                                <span
                                  className={ui.className("leads-retail-1937", "ico v4menu-b")}
                                  role={"button"}
                                  tabIndex={"0"}
                                  aria-haspopup={"menu"}
                                  title={"More actions"}
                                  data-native-key="leads-retail-1937"
                                  onClick={(event) => ui.activate("leads-retail-1937", event)}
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
                                    data-native-key="leads-retail-1938"
                                  >
                                    <circle
                                      cx={"5"}
                                      cy={"12"}
                                      r={"1.6"}
                                      fill={"currentColor"}
                                      data-native-key="leads-retail-1939"
                                    ></circle>
                                    <circle
                                      cx={"12"}
                                      cy={"12"}
                                      r={"1.6"}
                                      fill={"currentColor"}
                                      data-native-key="leads-retail-1940"
                                    ></circle>
                                    <circle
                                      cx={"19"}
                                      cy={"12"}
                                      r={"1.6"}
                                      fill={"currentColor"}
                                      data-native-key="leads-retail-1941"
                                    ></circle>
                                  </svg>
                                </span>
                              </div>
                            </td>
                          </tr>
                        )}
                        {ui.visible("leads-retail-1942") && (
                          <tr
                            className={ui.className("leads-retail-1942", " ")}
                            data-lid={"L-0190"}
                            data-state={"Telangana"}
                            data-owner={"Anil"}
                            data-stage={"Proposal Sent"}
                            data-fuel={"Indian coal (G-grade)"}
                            data-plant={"Agro processing (rice, spices, tea, seeds)"}
                            data-prio={"Medium"}
                            data-open={"1"}
                            data-due={"1"}
                            data-over={"1"}
                            data-today={"0"}
                            data-kg={"0"}
                            data-sav={"0"}
                            data-won={"0"}
                            data-text={
                              "annapurna rice mills medchal telangana gopal 98xxx xxxxx burner trial on dryer 2 done; very price-sensitive owner. l-0190 anil agro processing (rice, spices, tea, seeds)"
                            }
                            data-lead-id={"L-0190"}
                            data-native-key="leads-retail-1942"
                            onClick={(event) => ui.activate("leads-retail-1942", event)}
                          >
                            <td
                              className={ui.className("leads-retail-1943", "sno")}
                              aria-label={"S.No"}
                              data-native-key="leads-retail-1943"
                            ></td>
                            <td data-native-key="leads-retail-1944">
                              <span
                                className={ui.className("leads-retail-1945", "co v4lk")}
                                role={"link"}
                                tabIndex={"0"}
                                title={"Open the lead page"}
                                data-native-key="leads-retail-1945"
                                onClick={(event) => ui.activate("leads-retail-1945", event)}
                              >
                                {ui.text("leads-retail-1946", "Annapurna Rice Mills")}
                              </span>
                              <span
                                className={ui.className("leads-retail-1947", "sub")}
                                data-native-key="leads-retail-1947"
                              >
                                {ui.text("leads-retail-1948", "Paddy dryer · parboiling boiler · ")}
                                <span
                                  className={ui.className("leads-retail-1949", "mono")}
                                  data-native-key="leads-retail-1949"
                                >
                                  {ui.text("leads-retail-1950", "L-0190")}
                                </span>
                              </span>
                            </td>
                            <td data-native-key="leads-retail-1951">
                              {ui.text("leads-retail-1952", "Medchal")}
                              <span
                                className={ui.className("leads-retail-1953", "sub")}
                                data-native-key="leads-retail-1953"
                              >
                                {ui.text("leads-retail-1954", "Telangana")}
                              </span>
                            </td>
                            <td data-native-key="leads-retail-1955">
                              {ui.text("leads-retail-1956", "Agro processing (rice, spices, tea, seeds)")}
                            </td>
                            <td data-native-key="leads-retail-1957">
                              {ui.text("leads-retail-1958", "Gopal")}
                              <span
                                className={ui.className("leads-retail-1959", "sub")}
                                data-native-key="leads-retail-1959"
                              >
                                {ui.text("leads-retail-1960", "Owner")}
                              </span>
                              <div style={{ marginTop: "4px" }} data-native-key="leads-retail-1961">
                                <a
                                  className={ui.className("leads-retail-1962", "ico")}
                                  href={"tel:+919000020190"}
                                  title={"Call +91 90000 20190"}
                                  data-native-key="leads-retail-1962"
                                  onClick={(event) => ui.activate("leads-retail-1962", event)}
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
                                    data-native-key="leads-retail-1963"
                                  >
                                    <path
                                      d={
                                        "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.6a2 2 0 0 1-.5 2.1L8 9.7a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.8.3 1.7.5 2.6.7a2 2 0 0 1 1.7 2z"
                                      }
                                      data-native-key="leads-retail-1964"
                                    ></path>
                                  </svg>
                                </a>
                                <a
                                  className={ui.className("leads-retail-1965", "ico wa")}
                                  href={
                                    "https://wa.me/919000020190?text=Hello%20Gopal%2C%20this%20is%20Sneha%20Verma%20from%20Clear%20Energy%20about%20LPG%20for%20Annapurna%20Rice%20Mills."
                                  }
                                  title={"WhatsApp +91 90000 20190"}
                                  target={"_blank"}
                                  rel={"noopener"}
                                  data-native-key="leads-retail-1965"
                                  onClick={(event) => ui.activate("leads-retail-1965", event)}
                                >
                                  <svg
                                    width={"13"}
                                    height={"13"}
                                    viewBox={"0 0 24 24"}
                                    fill={"currentColor"}
                                    data-native-key="leads-retail-1966"
                                  >
                                    <path
                                      d={
                                        "M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1l-.9 1.1c-.2.2-.3.2-.6.1-1.6-.8-2.9-2-3.9-3.7-.1-.3 0-.4.1-.6l.6-.8c.1-.2.1-.4 0-.6l-.9-2.1c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.1 1.1-1.1 2.7s1.2 3.2 1.3 3.4c.2.2 2.3 3.6 5.7 5 .8.3 1.4.5 1.9.7.8.2 1.5.2 2.1.1.6-.1 1.8-.8 2.1-1.5.3-.7.3-1.3.2-1.5-.1-.1-.3-.2-.7-.3zM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z"
                                      }
                                      data-native-key="leads-retail-1967"
                                    ></path>
                                  </svg>
                                </a>
                              </div>
                            </td>
                            <td
                              className={ui.className("leads-retail-1968", "nowrap")}
                              data-native-key="leads-retail-1968"
                            >
                              {ui.text("leads-retail-1969", "Indian coal (G-grade)")}
                            </td>
                            <td
                              className={ui.className("leads-retail-1970", "r num")}
                              data-native-key="leads-retail-1970"
                            >
                              {ui.text("leads-retail-1971", "40 t")}
                              <span
                                className={ui.className("leads-retail-1972", "sub")}
                                data-native-key="leads-retail-1972"
                              >
                                {ui.text("leads-retail-1973", "coal / month")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-retail-1974", "r num")}
                              data-native-key="leads-retail-1974"
                            >
                              {ui.text("leads-retail-1975", "16")}
                            </td>
                            <td
                              className={ui.className("leads-retail-1976", "r num")}
                              data-native-key="leads-retail-1976"
                            >
                              {ui.text("leads-retail-1977", "—")}
                            </td>
                            <td
                              className={ui.className("leads-retail-1978", "r num")}
                              data-native-key="leads-retail-1978"
                            >
                              {ui.text("leads-retail-1979", "—")}
                            </td>
                            <td
                              className={ui.className("leads-retail-1980", "r num")}
                              data-native-key="leads-retail-1980"
                            >
                              <b data-native-key="leads-retail-1981">{ui.text("leads-retail-1982", "58")}</b>
                              <span
                                className={ui.className("leads-retail-1983", "scorebar")}
                                data-native-key="leads-retail-1983"
                              >
                                <i style={{ width: "58%" }} data-native-key="leads-retail-1984"></i>
                              </span>
                              <br data-native-key="leads-retail-1985" />
                              <span
                                className={ui.className("leads-retail-1986", "pill warm")}
                                data-native-key="leads-retail-1986"
                              >
                                {ui.text("leads-retail-1987", "Medium")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-retail-1988", "nowrap")}
                              data-native-key="leads-retail-1988"
                            >
                              <span
                                className={ui.className("leads-retail-1989", "pill stage")}
                                data-native-key="leads-retail-1989"
                              >
                                {ui.text("leads-retail-1990", "Proposal Sent")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-retail-1991", "nowrap due-over")}
                              data-native-key="leads-retail-1991"
                            >
                              {ui.text("leads-retail-1992", "02-Dec-2026")}
                              <span
                                className={ui.className("leads-retail-1993", "sub")}
                                data-native-key="leads-retail-1993"
                              >
                                {ui.text("leads-retail-1994", "overdue · task open")}
                              </span>
                            </td>
                            <td data-native-key="leads-retail-1995">
                              {ui.text("leads-retail-1996", "Anil")}
                              <span
                                className={ui.className("leads-retail-1997", "sub")}
                                data-native-key="leads-retail-1997"
                              >
                                {ui.text("leads-retail-1998", "Telangana")}
                              </span>
                            </td>
                            <td data-native-key="leads-retail-1999">
                              <div
                                className={ui.className("leads-retail-2000", "menu")}
                                data-native-key="leads-retail-2000"
                              >
                                <span
                                  className={ui.className("leads-retail-2001", "ico v4menu-b")}
                                  role={"button"}
                                  tabIndex={"0"}
                                  aria-haspopup={"menu"}
                                  title={"More actions"}
                                  data-native-key="leads-retail-2001"
                                  onClick={(event) => ui.activate("leads-retail-2001", event)}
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
                                    data-native-key="leads-retail-2002"
                                  >
                                    <circle
                                      cx={"5"}
                                      cy={"12"}
                                      r={"1.6"}
                                      fill={"currentColor"}
                                      data-native-key="leads-retail-2003"
                                    ></circle>
                                    <circle
                                      cx={"12"}
                                      cy={"12"}
                                      r={"1.6"}
                                      fill={"currentColor"}
                                      data-native-key="leads-retail-2004"
                                    ></circle>
                                    <circle
                                      cx={"19"}
                                      cy={"12"}
                                      r={"1.6"}
                                      fill={"currentColor"}
                                      data-native-key="leads-retail-2005"
                                    ></circle>
                                  </svg>
                                </span>
                                <div
                                  className={ui.className("leads-retail-2006", "dropdown")}
                                  hidden={true}
                                  data-native-key="leads-retail-2006"
                                >
                                  <div data-native-key="leads-retail-2007">
                                    <svg
                                      width={"16"}
                                      height={"16"}
                                      viewBox={"0 0 24 24"}
                                      fill={"none"}
                                      stroke={"currentColor"}
                                      strokeWidth={"1.8"}
                                      strokeLinecap={"round"}
                                      strokeLinejoin={"round"}
                                      data-native-key="leads-retail-2008"
                                    >
                                      <path
                                        d={"M4 20h4l10-10-4-4L4 16z"}
                                        data-native-key="leads-retail-2009"
                                      ></path>
                                    </svg>
                                    {ui.text("leads-retail-2010", " Edit lead")}
                                  </div>
                                  <div data-native-key="leads-retail-2011">
                                    <svg
                                      width={"16"}
                                      height={"16"}
                                      viewBox={"0 0 24 24"}
                                      fill={"none"}
                                      stroke={"currentColor"}
                                      strokeWidth={"1.8"}
                                      strokeLinecap={"round"}
                                      strokeLinejoin={"round"}
                                      data-native-key="leads-retail-2012"
                                    >
                                      <rect
                                        x={"3"}
                                        y={"3"}
                                        width={"18"}
                                        height={"18"}
                                        rx={"2"}
                                        data-native-key="leads-retail-2013"
                                      ></rect>
                                      <path d={"M9 11l2 2 4-4"} data-native-key="leads-retail-2014"></path>
                                    </svg>
                                    {ui.text("leads-retail-2015", " Create follow-up task")}
                                  </div>
                                  <div
                                    className={ui.className("leads-retail-2016", "pb-gen")}
                                    data-native-key="leads-retail-2016"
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
                                      data-native-key="leads-retail-2017"
                                    >
                                      <path d={"M6 2h8l6 6v14H6z"} data-native-key="leads-retail-2018"></path>
                                      <path
                                        d={"M14 2v6h6M9 13h6M9 17h6"}
                                        data-native-key="leads-retail-2019"
                                      ></path>
                                    </svg>
                                    {ui.text("leads-retail-2020", " Generate proposal")}
                                  </div>
                                  <div data-native-key="leads-retail-2021">
                                    <svg
                                      width={"16"}
                                      height={"16"}
                                      viewBox={"0 0 24 24"}
                                      fill={"none"}
                                      stroke={"currentColor"}
                                      strokeWidth={"1.8"}
                                      strokeLinecap={"round"}
                                      strokeLinejoin={"round"}
                                      data-native-key="leads-retail-2022"
                                    >
                                      <path
                                        d={"M12 3v12M6 11l6 6 6-6M4 21h16"}
                                        data-native-key="leads-retail-2023"
                                      ></path>
                                    </svg>
                                    {ui.text("leads-retail-2024", " Download estimate")}
                                  </div>
                                  <hr data-native-key="leads-retail-2025" />
                                  <div
                                    className={ui.className("leads-retail-2026", "danger")}
                                    data-native-key="leads-retail-2026"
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
                                      data-native-key="leads-retail-2027"
                                    >
                                      <path
                                        d={"M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14"}
                                        data-native-key="leads-retail-2028"
                                      ></path>
                                    </svg>
                                    {ui.text("leads-retail-2029", " Move to trash")}
                                  </div>
                                </div>
                                <span
                                  className={ui.className("leads-retail-2030", "mk")}
                                  data-native-key="leads-retail-2030"
                                >
                                  {ui.text("leads-retail-2031", "10")}
                                </span>
                              </div>
                            </td>
                          </tr>
                        )}
                        {ui.visible("leads-retail-2032") && (
                          <tr
                            className={ui.className("leads-retail-2032", " ")}
                            data-lid={"L-0526"}
                            data-state={"Andhra Pradesh"}
                            data-owner={"Naveen Kumar S"}
                            data-stage={"Qualified"}
                            data-fuel={"Furnace oil (FO)"}
                            data-plant={"Agro processing (rice, spices, tea, seeds)"}
                            data-prio={"Medium"}
                            data-open={"1"}
                            data-due={"0"}
                            data-over={"0"}
                            data-today={"0"}
                            data-kg={"23400"}
                            data-sav={"212105"}
                            data-won={"0"}
                            data-text={
                              "guntur spices & foods guntur andhra pradesh m. srinivas 98xxx xxxxx chilli dryer season runs november to march. l-0526 naveen kumar s agro processing (rice, spices, tea, seeds)"
                            }
                            data-lead-id={"L-0526"}
                            data-native-key="leads-retail-2032"
                            onClick={(event) => ui.activate("leads-retail-2032", event)}
                          >
                            <td
                              className={ui.className("leads-retail-2033", "sno")}
                              aria-label={"S.No"}
                              data-native-key="leads-retail-2033"
                            ></td>
                            <td data-native-key="leads-retail-2034">
                              <span
                                className={ui.className("leads-retail-2035", "co v4lk")}
                                role={"link"}
                                tabIndex={"0"}
                                title={"Open the lead page"}
                                data-native-key="leads-retail-2035"
                                onClick={(event) => ui.activate("leads-retail-2035", event)}
                              >
                                {ui.text("leads-retail-2036", "Guntur Spices & Foods")}
                              </span>
                              <span
                                className={ui.className("leads-retail-2037", "sub")}
                                data-native-key="leads-retail-2037"
                              >
                                {ui.text("leads-retail-2038", "Dryer · 3 t/hr · ")}
                                <span
                                  className={ui.className("leads-retail-2039", "mono")}
                                  data-native-key="leads-retail-2039"
                                >
                                  {ui.text("leads-retail-2040", "L-0526")}
                                </span>
                              </span>
                            </td>
                            <td data-native-key="leads-retail-2041">
                              {ui.text("leads-retail-2042", "Guntur")}
                              <span
                                className={ui.className("leads-retail-2043", "sub")}
                                data-native-key="leads-retail-2043"
                              >
                                {ui.text("leads-retail-2044", "Andhra Pradesh")}
                              </span>
                            </td>
                            <td data-native-key="leads-retail-2045">
                              {ui.text("leads-retail-2046", "Agro processing (rice, spices, tea, seeds)")}
                            </td>
                            <td data-native-key="leads-retail-2047">
                              {ui.text("leads-retail-2048", "M. Srinivas")}
                              <span
                                className={ui.className("leads-retail-2049", "sub")}
                                data-native-key="leads-retail-2049"
                              >
                                {ui.text("leads-retail-2050", "Owner")}
                              </span>
                              <div style={{ marginTop: "4px" }} data-native-key="leads-retail-2051">
                                <a
                                  className={ui.className("leads-retail-2052", "ico")}
                                  href={"tel:+919000020526"}
                                  title={"Call +91 90000 20526"}
                                  data-native-key="leads-retail-2052"
                                  onClick={(event) => ui.activate("leads-retail-2052", event)}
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
                                    data-native-key="leads-retail-2053"
                                  >
                                    <path
                                      d={
                                        "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.6a2 2 0 0 1-.5 2.1L8 9.7a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.8.3 1.7.5 2.6.7a2 2 0 0 1 1.7 2z"
                                      }
                                      data-native-key="leads-retail-2054"
                                    ></path>
                                  </svg>
                                </a>
                                <a
                                  className={ui.className("leads-retail-2055", "ico wa")}
                                  href={
                                    "https://wa.me/919000020526?text=Hello%20M.%2C%20this%20is%20Sneha%20Verma%20from%20Clear%20Energy%20about%20LPG%20for%20Guntur%20Spices%20%26%20Foods."
                                  }
                                  title={"WhatsApp +91 90000 20526"}
                                  target={"_blank"}
                                  rel={"noopener"}
                                  data-native-key="leads-retail-2055"
                                  onClick={(event) => ui.activate("leads-retail-2055", event)}
                                >
                                  <svg
                                    width={"13"}
                                    height={"13"}
                                    viewBox={"0 0 24 24"}
                                    fill={"currentColor"}
                                    data-native-key="leads-retail-2056"
                                  >
                                    <path
                                      d={
                                        "M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1l-.9 1.1c-.2.2-.3.2-.6.1-1.6-.8-2.9-2-3.9-3.7-.1-.3 0-.4.1-.6l.6-.8c.1-.2.1-.4 0-.6l-.9-2.1c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.1 1.1-1.1 2.7s1.2 3.2 1.3 3.4c.2.2 2.3 3.6 5.7 5 .8.3 1.4.5 1.9.7.8.2 1.5.2 2.1.1.6-.1 1.8-.8 2.1-1.5.3-.7.3-1.3.2-1.5-.1-.1-.3-.2-.7-.3zM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z"
                                      }
                                      data-native-key="leads-retail-2057"
                                    ></path>
                                  </svg>
                                </a>
                              </div>
                            </td>
                            <td
                              className={ui.className("leads-retail-2058", "nowrap")}
                              data-native-key="leads-retail-2058"
                            >
                              {ui.text("leads-retail-2059", "Furnace oil (FO)")}
                            </td>
                            <td
                              className={ui.className("leads-retail-2060", "r num")}
                              data-native-key="leads-retail-2060"
                            >
                              {ui.text("leads-retail-2061", "39,000")}
                              <span
                                className={ui.className("leads-retail-2062", "sub")}
                                data-native-key="leads-retail-2062"
                              >
                                {ui.text("leads-retail-2063", "125 L/hr")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-retail-2064", "r num")}
                              data-native-key="leads-retail-2064"
                            >
                              {ui.text("leads-retail-2065", "12")}
                            </td>
                            <td
                              className={ui.className("leads-retail-2066", "r num")}
                              data-native-key="leads-retail-2066"
                            >
                              {ui.text("leads-retail-2067", "23,400")}
                              <span
                                className={ui.className("leads-retail-2068", "sub")}
                                data-native-key="leads-retail-2068"
                              >
                                {ui.text("leads-retail-2069", "75 kg/hr")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-retail-2070", "r num")}
                              data-native-key="leads-retail-2070"
                            >
                              {ui.text("leads-retail-2071", "₹2,12,105")}
                              <span
                                className={ui.className("leads-retail-2072", "sub")}
                                data-native-key="leads-retail-2072"
                              >
                                {ui.text("leads-retail-2073", "₹680/hr · 6.9%")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-retail-2074", "r num")}
                              data-native-key="leads-retail-2074"
                            >
                              <b data-native-key="leads-retail-2075">{ui.text("leads-retail-2076", "55")}</b>
                              <span
                                className={ui.className("leads-retail-2077", "scorebar")}
                                data-native-key="leads-retail-2077"
                              >
                                <i style={{ width: "55%" }} data-native-key="leads-retail-2078"></i>
                              </span>
                              <br data-native-key="leads-retail-2079" />
                              <span
                                className={ui.className("leads-retail-2080", "pill warm")}
                                data-native-key="leads-retail-2080"
                              >
                                {ui.text("leads-retail-2081", "Medium")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-retail-2082", "nowrap")}
                              data-native-key="leads-retail-2082"
                            >
                              <span
                                className={ui.className("leads-retail-2083", "pill stage")}
                                data-native-key="leads-retail-2083"
                              >
                                {ui.text("leads-retail-2084", "Qualified")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-retail-2085", "nowrap ")}
                              data-native-key="leads-retail-2085"
                            >
                              {ui.text("leads-retail-2086", "08-Dec-2026")}
                            </td>
                            <td data-native-key="leads-retail-2087">
                              {ui.text("leads-retail-2088", "Naveen Kumar S")}
                              <span
                                className={ui.className("leads-retail-2089", "sub")}
                                data-native-key="leads-retail-2089"
                              >
                                {ui.text("leads-retail-2090", "Andhra Pradesh")}
                              </span>
                            </td>
                            <td data-native-key="leads-retail-2091">
                              <div
                                className={ui.className("leads-retail-2092", "menu")}
                                data-native-key="leads-retail-2092"
                              >
                                <span
                                  className={ui.className("leads-retail-2093", "ico v4menu-b")}
                                  role={"button"}
                                  tabIndex={"0"}
                                  aria-haspopup={"menu"}
                                  title={"More actions"}
                                  data-native-key="leads-retail-2093"
                                  onClick={(event) => ui.activate("leads-retail-2093", event)}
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
                                    data-native-key="leads-retail-2094"
                                  >
                                    <circle
                                      cx={"5"}
                                      cy={"12"}
                                      r={"1.6"}
                                      fill={"currentColor"}
                                      data-native-key="leads-retail-2095"
                                    ></circle>
                                    <circle
                                      cx={"12"}
                                      cy={"12"}
                                      r={"1.6"}
                                      fill={"currentColor"}
                                      data-native-key="leads-retail-2096"
                                    ></circle>
                                    <circle
                                      cx={"19"}
                                      cy={"12"}
                                      r={"1.6"}
                                      fill={"currentColor"}
                                      data-native-key="leads-retail-2097"
                                    ></circle>
                                  </svg>
                                </span>
                              </div>
                            </td>
                          </tr>
                        )}
                        {ui.visible("leads-retail-2098") && (
                          <tr
                            className={ui.className("leads-retail-2098", " ")}
                            data-lid={"L-0176"}
                            data-state={"Telangana"}
                            data-owner={"Ravi Kumar"}
                            data-stage={"Contacted"}
                            data-fuel={"HSD / diesel"}
                            data-plant={"Plastics & PVC"}
                            data-prio={"Medium"}
                            data-open={"1"}
                            data-due={"1"}
                            data-over={"1"}
                            data-today={"0"}
                            data-kg={"3900"}
                            data-sav={"119584"}
                            data-won={"0"}
                            data-text={
                              "bharat polymers jeedimetla telangana lakshmi 98xxx xxxxx diesel boiler; confirm monthly use before the quote. l-0176 ravi kumar plastics & pvc"
                            }
                            data-lead-id={"L-0176"}
                            data-native-key="leads-retail-2098"
                            onClick={(event) => ui.activate("leads-retail-2098", event)}
                          >
                            <td
                              className={ui.className("leads-retail-2099", "sno")}
                              aria-label={"S.No"}
                              data-native-key="leads-retail-2099"
                            ></td>
                            <td data-native-key="leads-retail-2100">
                              <span
                                className={ui.className("leads-retail-2101", "co v4lk")}
                                role={"link"}
                                tabIndex={"0"}
                                title={"Open the lead page"}
                                data-native-key="leads-retail-2101"
                                onClick={(event) => ui.activate("leads-retail-2101", event)}
                              >
                                {ui.text("leads-retail-2102", "Bharat Polymers")}
                              </span>
                              <span
                                className={ui.className("leads-retail-2103", "sub")}
                                data-native-key="leads-retail-2103"
                              >
                                {ui.text("leads-retail-2104", "Steam boiler · 2 TPH · ")}
                                <span
                                  className={ui.className("leads-retail-2105", "mono")}
                                  data-native-key="leads-retail-2105"
                                >
                                  {ui.text("leads-retail-2106", "L-0176")}
                                </span>
                              </span>
                            </td>
                            <td data-native-key="leads-retail-2107">
                              {ui.text("leads-retail-2108", "Jeedimetla")}
                              <span
                                className={ui.className("leads-retail-2109", "sub")}
                                data-native-key="leads-retail-2109"
                              >
                                {ui.text("leads-retail-2110", "Telangana")}
                              </span>
                            </td>
                            <td data-native-key="leads-retail-2111">
                              {ui.text("leads-retail-2112", "Plastics & PVC")}
                            </td>
                            <td data-native-key="leads-retail-2113">
                              {ui.text("leads-retail-2114", "Lakshmi")}
                              <span
                                className={ui.className("leads-retail-2115", "sub")}
                                data-native-key="leads-retail-2115"
                              >
                                {ui.text("leads-retail-2116", "Admin Head")}
                              </span>
                              <div style={{ marginTop: "4px" }} data-native-key="leads-retail-2117">
                                <a
                                  className={ui.className("leads-retail-2118", "ico")}
                                  href={"tel:+919000020176"}
                                  title={"Call +91 90000 20176"}
                                  data-native-key="leads-retail-2118"
                                  onClick={(event) => ui.activate("leads-retail-2118", event)}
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
                                    data-native-key="leads-retail-2119"
                                  >
                                    <path
                                      d={
                                        "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.6a2 2 0 0 1-.5 2.1L8 9.7a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.8.3 1.7.5 2.6.7a2 2 0 0 1 1.7 2z"
                                      }
                                      data-native-key="leads-retail-2120"
                                    ></path>
                                  </svg>
                                </a>
                                <a
                                  className={ui.className("leads-retail-2121", "ico wa")}
                                  href={
                                    "https://wa.me/919000020176?text=Hello%20Lakshmi%2C%20this%20is%20Sneha%20Verma%20from%20Clear%20Energy%20about%20LPG%20for%20Bharat%20Polymers."
                                  }
                                  title={"WhatsApp +91 90000 20176"}
                                  target={"_blank"}
                                  rel={"noopener"}
                                  data-native-key="leads-retail-2121"
                                  onClick={(event) => ui.activate("leads-retail-2121", event)}
                                >
                                  <svg
                                    width={"13"}
                                    height={"13"}
                                    viewBox={"0 0 24 24"}
                                    fill={"currentColor"}
                                    data-native-key="leads-retail-2122"
                                  >
                                    <path
                                      d={
                                        "M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1l-.9 1.1c-.2.2-.3.2-.6.1-1.6-.8-2.9-2-3.9-3.7-.1-.3 0-.4.1-.6l.6-.8c.1-.2.1-.4 0-.6l-.9-2.1c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.1 1.1-1.1 2.7s1.2 3.2 1.3 3.4c.2.2 2.3 3.6 5.7 5 .8.3 1.4.5 1.9.7.8.2 1.5.2 2.1.1.6-.1 1.8-.8 2.1-1.5.3-.7.3-1.3.2-1.5-.1-.1-.3-.2-.7-.3zM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z"
                                      }
                                      data-native-key="leads-retail-2123"
                                    ></path>
                                  </svg>
                                </a>
                              </div>
                            </td>
                            <td
                              className={ui.className("leads-retail-2124", "nowrap")}
                              data-native-key="leads-retail-2124"
                            >
                              {ui.text("leads-retail-2125", "HSD / diesel")}
                            </td>
                            <td
                              className={ui.className("leads-retail-2126", "r num")}
                              data-native-key="leads-retail-2126"
                            >
                              {ui.text("leads-retail-2127", "6,000")}
                              <span
                                className={ui.className("leads-retail-2128", "sub")}
                                data-native-key="leads-retail-2128"
                              >
                                {ui.text("leads-retail-2129", "12 L/hr")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-retail-2130", "r num")}
                              data-native-key="leads-retail-2130"
                            >
                              {ui.text("leads-retail-2131", "16")}
                            </td>
                            <td
                              className={ui.className("leads-retail-2132", "r num")}
                              data-native-key="leads-retail-2132"
                            >
                              {ui.text("leads-retail-2133", "3,900")}
                              <span
                                className={ui.className("leads-retail-2134", "sub")}
                                data-native-key="leads-retail-2134"
                              >
                                {ui.text("leads-retail-2135", "8 kg/hr")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-retail-2136", "r num")}
                              data-native-key="leads-retail-2136"
                            >
                              {ui.text("leads-retail-2137", "₹1,19,584")}
                              <span
                                className={ui.className("leads-retail-2138", "sub")}
                                data-native-key="leads-retail-2138"
                              >
                                {ui.text("leads-retail-2139", "₹249/hr · 20.1%")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-retail-2140", "r num")}
                              data-native-key="leads-retail-2140"
                            >
                              <b data-native-key="leads-retail-2141">{ui.text("leads-retail-2142", "52")}</b>
                              <span
                                className={ui.className("leads-retail-2143", "scorebar")}
                                data-native-key="leads-retail-2143"
                              >
                                <i style={{ width: "52%" }} data-native-key="leads-retail-2144"></i>
                              </span>
                              <br data-native-key="leads-retail-2145" />
                              <span
                                className={ui.className("leads-retail-2146", "pill warm")}
                                data-native-key="leads-retail-2146"
                              >
                                {ui.text("leads-retail-2147", "Medium")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-retail-2148", "nowrap")}
                              data-native-key="leads-retail-2148"
                            >
                              <span
                                className={ui.className("leads-retail-2149", "pill stage")}
                                data-native-key="leads-retail-2149"
                              >
                                {ui.text("leads-retail-2150", "Contacted")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-retail-2151", "nowrap due-over")}
                              data-native-key="leads-retail-2151"
                            >
                              {ui.text("leads-retail-2152", "01-Dec-2026")}
                              <span
                                className={ui.className("leads-retail-2153", "sub")}
                                data-native-key="leads-retail-2153"
                              >
                                {ui.text("leads-retail-2154", "overdue · task open")}
                              </span>
                            </td>
                            <td data-native-key="leads-retail-2155">
                              {ui.text("leads-retail-2156", "Ravi Kumar")}
                              <span
                                className={ui.className("leads-retail-2157", "sub")}
                                data-native-key="leads-retail-2157"
                              >
                                {ui.text("leads-retail-2158", "Telangana")}
                              </span>
                            </td>
                            <td data-native-key="leads-retail-2159">
                              <div
                                className={ui.className("leads-retail-2160", "menu")}
                                data-native-key="leads-retail-2160"
                              >
                                <span
                                  className={ui.className("leads-retail-2161", "ico v4menu-b")}
                                  role={"button"}
                                  tabIndex={"0"}
                                  aria-haspopup={"menu"}
                                  title={"More actions"}
                                  data-native-key="leads-retail-2161"
                                  onClick={(event) => ui.activate("leads-retail-2161", event)}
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
                                    data-native-key="leads-retail-2162"
                                  >
                                    <circle
                                      cx={"5"}
                                      cy={"12"}
                                      r={"1.6"}
                                      fill={"currentColor"}
                                      data-native-key="leads-retail-2163"
                                    ></circle>
                                    <circle
                                      cx={"12"}
                                      cy={"12"}
                                      r={"1.6"}
                                      fill={"currentColor"}
                                      data-native-key="leads-retail-2164"
                                    ></circle>
                                    <circle
                                      cx={"19"}
                                      cy={"12"}
                                      r={"1.6"}
                                      fill={"currentColor"}
                                      data-native-key="leads-retail-2165"
                                    ></circle>
                                  </svg>
                                </span>
                                <div
                                  className={ui.className("leads-retail-2166", "dropdown")}
                                  hidden={true}
                                  data-native-key="leads-retail-2166"
                                >
                                  <div data-native-key="leads-retail-2167">
                                    <svg
                                      width={"16"}
                                      height={"16"}
                                      viewBox={"0 0 24 24"}
                                      fill={"none"}
                                      stroke={"currentColor"}
                                      strokeWidth={"1.8"}
                                      strokeLinecap={"round"}
                                      strokeLinejoin={"round"}
                                      data-native-key="leads-retail-2168"
                                    >
                                      <path
                                        d={"M4 20h4l10-10-4-4L4 16z"}
                                        data-native-key="leads-retail-2169"
                                      ></path>
                                    </svg>
                                    {ui.text("leads-retail-2170", " Edit lead")}
                                  </div>
                                  <div data-native-key="leads-retail-2171">
                                    <svg
                                      width={"16"}
                                      height={"16"}
                                      viewBox={"0 0 24 24"}
                                      fill={"none"}
                                      stroke={"currentColor"}
                                      strokeWidth={"1.8"}
                                      strokeLinecap={"round"}
                                      strokeLinejoin={"round"}
                                      data-native-key="leads-retail-2172"
                                    >
                                      <rect
                                        x={"3"}
                                        y={"3"}
                                        width={"18"}
                                        height={"18"}
                                        rx={"2"}
                                        data-native-key="leads-retail-2173"
                                      ></rect>
                                      <path d={"M9 11l2 2 4-4"} data-native-key="leads-retail-2174"></path>
                                    </svg>
                                    {ui.text("leads-retail-2175", " Create follow-up task")}
                                  </div>
                                  <div
                                    className={ui.className("leads-retail-2176", "pb-gen")}
                                    data-native-key="leads-retail-2176"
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
                                      data-native-key="leads-retail-2177"
                                    >
                                      <path d={"M6 2h8l6 6v14H6z"} data-native-key="leads-retail-2178"></path>
                                      <path
                                        d={"M14 2v6h6M9 13h6M9 17h6"}
                                        data-native-key="leads-retail-2179"
                                      ></path>
                                    </svg>
                                    {ui.text("leads-retail-2180", " Generate proposal")}
                                  </div>
                                  <div data-native-key="leads-retail-2181">
                                    <svg
                                      width={"16"}
                                      height={"16"}
                                      viewBox={"0 0 24 24"}
                                      fill={"none"}
                                      stroke={"currentColor"}
                                      strokeWidth={"1.8"}
                                      strokeLinecap={"round"}
                                      strokeLinejoin={"round"}
                                      data-native-key="leads-retail-2182"
                                    >
                                      <path
                                        d={"M12 3v12M6 11l6 6 6-6M4 21h16"}
                                        data-native-key="leads-retail-2183"
                                      ></path>
                                    </svg>
                                    {ui.text("leads-retail-2184", " Download estimate")}
                                  </div>
                                  <hr data-native-key="leads-retail-2185" />
                                  <div
                                    className={ui.className("leads-retail-2186", "danger")}
                                    data-native-key="leads-retail-2186"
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
                                      data-native-key="leads-retail-2187"
                                    >
                                      <path
                                        d={"M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14"}
                                        data-native-key="leads-retail-2188"
                                      ></path>
                                    </svg>
                                    {ui.text("leads-retail-2189", " Move to trash")}
                                  </div>
                                </div>
                                <span
                                  className={ui.className("leads-retail-2190", "mk")}
                                  data-native-key="leads-retail-2190"
                                >
                                  {ui.text("leads-retail-2191", "10")}
                                </span>
                              </div>
                            </td>
                          </tr>
                        )}
                        {ui.visible("leads-retail-2192") && (
                          <tr
                            className={ui.className("leads-retail-2192", " ")}
                            data-lid={"L-0372"}
                            data-state={"Telangana"}
                            data-owner={"Dhiraj"}
                            data-stage={"On Hold"}
                            data-fuel={"HSD / diesel"}
                            data-plant={"Chemicals, dyes & paints"}
                            data-prio={"Medium"}
                            data-open={"1"}
                            data-due={"0"}
                            data-over={"0"}
                            data-today={"0"}
                            data-kg={"7800"}
                            data-sav={"239167"}
                            data-won={"0"}
                            data-text={
                              "sapl industries patancheru telangana s. agarwal 98xxx xxxxx on hold until their new boiler house is approved; call back mid-december. l-0372 dhiraj chemicals, dyes & paints"
                            }
                            data-lead-id={"L-0372"}
                            data-native-key="leads-retail-2192"
                            onClick={(event) => ui.activate("leads-retail-2192", event)}
                          >
                            <td
                              className={ui.className("leads-retail-2193", "sno")}
                              aria-label={"S.No"}
                              data-native-key="leads-retail-2193"
                            ></td>
                            <td data-native-key="leads-retail-2194">
                              <span
                                className={ui.className("leads-retail-2195", "co v4lk")}
                                role={"link"}
                                tabIndex={"0"}
                                title={"Open the lead page"}
                                data-native-key="leads-retail-2195"
                                onClick={(event) => ui.activate("leads-retail-2195", event)}
                              >
                                {ui.text("leads-retail-2196", "SAPL Industries")}
                              </span>
                              <span
                                className={ui.className("leads-retail-2197", "sub")}
                                data-native-key="leads-retail-2197"
                              >
                                {ui.text("leads-retail-2198", "Steam boiler · 3 TPH · ")}
                                <span
                                  className={ui.className("leads-retail-2199", "mono")}
                                  data-native-key="leads-retail-2199"
                                >
                                  {ui.text("leads-retail-2200", "L-0372")}
                                </span>
                              </span>
                            </td>
                            <td data-native-key="leads-retail-2201">
                              {ui.text("leads-retail-2202", "Patancheru")}
                              <span
                                className={ui.className("leads-retail-2203", "sub")}
                                data-native-key="leads-retail-2203"
                              >
                                {ui.text("leads-retail-2204", "Telangana")}
                              </span>
                            </td>
                            <td data-native-key="leads-retail-2205">
                              {ui.text("leads-retail-2206", "Chemicals, dyes & paints")}
                            </td>
                            <td data-native-key="leads-retail-2207">
                              {ui.text("leads-retail-2208", "S. Agarwal")}
                              <span
                                className={ui.className("leads-retail-2209", "sub")}
                                data-native-key="leads-retail-2209"
                              >
                                {ui.text("leads-retail-2210", "Director")}
                              </span>
                              <div style={{ marginTop: "4px" }} data-native-key="leads-retail-2211">
                                <a
                                  className={ui.className("leads-retail-2212", "ico")}
                                  href={"tel:+919000020372"}
                                  title={"Call +91 90000 20372"}
                                  data-native-key="leads-retail-2212"
                                  onClick={(event) => ui.activate("leads-retail-2212", event)}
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
                                    data-native-key="leads-retail-2213"
                                  >
                                    <path
                                      d={
                                        "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.6a2 2 0 0 1-.5 2.1L8 9.7a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.8.3 1.7.5 2.6.7a2 2 0 0 1 1.7 2z"
                                      }
                                      data-native-key="leads-retail-2214"
                                    ></path>
                                  </svg>
                                </a>
                                <a
                                  className={ui.className("leads-retail-2215", "ico wa")}
                                  href={
                                    "https://wa.me/919000020372?text=Hello%20S.%2C%20this%20is%20Sneha%20Verma%20from%20Clear%20Energy%20about%20LPG%20for%20SAPL%20Industries."
                                  }
                                  title={"WhatsApp +91 90000 20372"}
                                  target={"_blank"}
                                  rel={"noopener"}
                                  data-native-key="leads-retail-2215"
                                  onClick={(event) => ui.activate("leads-retail-2215", event)}
                                >
                                  <svg
                                    width={"13"}
                                    height={"13"}
                                    viewBox={"0 0 24 24"}
                                    fill={"currentColor"}
                                    data-native-key="leads-retail-2216"
                                  >
                                    <path
                                      d={
                                        "M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1l-.9 1.1c-.2.2-.3.2-.6.1-1.6-.8-2.9-2-3.9-3.7-.1-.3 0-.4.1-.6l.6-.8c.1-.2.1-.4 0-.6l-.9-2.1c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.1 1.1-1.1 2.7s1.2 3.2 1.3 3.4c.2.2 2.3 3.6 5.7 5 .8.3 1.4.5 1.9.7.8.2 1.5.2 2.1.1.6-.1 1.8-.8 2.1-1.5.3-.7.3-1.3.2-1.5-.1-.1-.3-.2-.7-.3zM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z"
                                      }
                                      data-native-key="leads-retail-2217"
                                    ></path>
                                  </svg>
                                </a>
                              </div>
                            </td>
                            <td
                              className={ui.className("leads-retail-2218", "nowrap")}
                              data-native-key="leads-retail-2218"
                            >
                              {ui.text("leads-retail-2219", "HSD / diesel")}
                            </td>
                            <td
                              className={ui.className("leads-retail-2220", "r num")}
                              data-native-key="leads-retail-2220"
                            >
                              {ui.text("leads-retail-2221", "12,000")}
                              <span
                                className={ui.className("leads-retail-2222", "sub")}
                                data-native-key="leads-retail-2222"
                              >
                                {ui.text("leads-retail-2223", "25 L/hr")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-retail-2224", "r num")}
                              data-native-key="leads-retail-2224"
                            >
                              {ui.text("leads-retail-2225", "16")}
                            </td>
                            <td
                              className={ui.className("leads-retail-2226", "r num")}
                              data-native-key="leads-retail-2226"
                            >
                              {ui.text("leads-retail-2227", "7,800")}
                              <span
                                className={ui.className("leads-retail-2228", "sub")}
                                data-native-key="leads-retail-2228"
                              >
                                {ui.text("leads-retail-2229", "16 kg/hr")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-retail-2230", "r num")}
                              data-native-key="leads-retail-2230"
                            >
                              {ui.text("leads-retail-2231", "₹2,39,167")}
                              <span
                                className={ui.className("leads-retail-2232", "sub")}
                                data-native-key="leads-retail-2232"
                              >
                                {ui.text("leads-retail-2233", "₹498/hr · 20.1%")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-retail-2234", "r num")}
                              data-native-key="leads-retail-2234"
                            >
                              <b data-native-key="leads-retail-2235">{ui.text("leads-retail-2236", "48")}</b>
                              <span
                                className={ui.className("leads-retail-2237", "scorebar")}
                                data-native-key="leads-retail-2237"
                              >
                                <i style={{ width: "48%" }} data-native-key="leads-retail-2238"></i>
                              </span>
                              <br data-native-key="leads-retail-2239" />
                              <span
                                className={ui.className("leads-retail-2240", "pill warm")}
                                data-native-key="leads-retail-2240"
                              >
                                {ui.text("leads-retail-2241", "Medium")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-retail-2242", "nowrap")}
                              data-native-key="leads-retail-2242"
                            >
                              <span
                                className={ui.className("leads-retail-2243", "pill stage")}
                                data-native-key="leads-retail-2243"
                              >
                                {ui.text("leads-retail-2244", "On Hold")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-retail-2245", "nowrap ")}
                              data-native-key="leads-retail-2245"
                            >
                              {ui.text("leads-retail-2246", "15-Dec-2026")}
                            </td>
                            <td data-native-key="leads-retail-2247">
                              {ui.text("leads-retail-2248", "Dhiraj")}
                              <span
                                className={ui.className("leads-retail-2249", "sub")}
                                data-native-key="leads-retail-2249"
                              >
                                {ui.text("leads-retail-2250", "Telangana")}
                              </span>
                            </td>
                            <td data-native-key="leads-retail-2251">
                              <div
                                className={ui.className("leads-retail-2252", "menu")}
                                data-native-key="leads-retail-2252"
                              >
                                <span
                                  className={ui.className("leads-retail-2253", "ico v4menu-b")}
                                  role={"button"}
                                  tabIndex={"0"}
                                  aria-haspopup={"menu"}
                                  title={"More actions"}
                                  data-native-key="leads-retail-2253"
                                  onClick={(event) => ui.activate("leads-retail-2253", event)}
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
                                    data-native-key="leads-retail-2254"
                                  >
                                    <circle
                                      cx={"5"}
                                      cy={"12"}
                                      r={"1.6"}
                                      fill={"currentColor"}
                                      data-native-key="leads-retail-2255"
                                    ></circle>
                                    <circle
                                      cx={"12"}
                                      cy={"12"}
                                      r={"1.6"}
                                      fill={"currentColor"}
                                      data-native-key="leads-retail-2256"
                                    ></circle>
                                    <circle
                                      cx={"19"}
                                      cy={"12"}
                                      r={"1.6"}
                                      fill={"currentColor"}
                                      data-native-key="leads-retail-2257"
                                    ></circle>
                                  </svg>
                                </span>
                                <div
                                  className={ui.className("leads-retail-2258", "dropdown")}
                                  hidden={true}
                                  data-native-key="leads-retail-2258"
                                >
                                  <div data-native-key="leads-retail-2259">
                                    <svg
                                      width={"16"}
                                      height={"16"}
                                      viewBox={"0 0 24 24"}
                                      fill={"none"}
                                      stroke={"currentColor"}
                                      strokeWidth={"1.8"}
                                      strokeLinecap={"round"}
                                      strokeLinejoin={"round"}
                                      data-native-key="leads-retail-2260"
                                    >
                                      <path
                                        d={"M4 20h4l10-10-4-4L4 16z"}
                                        data-native-key="leads-retail-2261"
                                      ></path>
                                    </svg>
                                    {ui.text("leads-retail-2262", " Edit lead")}
                                  </div>
                                  <div data-native-key="leads-retail-2263">
                                    <svg
                                      width={"16"}
                                      height={"16"}
                                      viewBox={"0 0 24 24"}
                                      fill={"none"}
                                      stroke={"currentColor"}
                                      strokeWidth={"1.8"}
                                      strokeLinecap={"round"}
                                      strokeLinejoin={"round"}
                                      data-native-key="leads-retail-2264"
                                    >
                                      <rect
                                        x={"3"}
                                        y={"3"}
                                        width={"18"}
                                        height={"18"}
                                        rx={"2"}
                                        data-native-key="leads-retail-2265"
                                      ></rect>
                                      <path d={"M9 11l2 2 4-4"} data-native-key="leads-retail-2266"></path>
                                    </svg>
                                    {ui.text("leads-retail-2267", " Create follow-up task")}
                                  </div>
                                  <div
                                    className={ui.className("leads-retail-2268", "pb-gen")}
                                    data-native-key="leads-retail-2268"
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
                                      data-native-key="leads-retail-2269"
                                    >
                                      <path d={"M6 2h8l6 6v14H6z"} data-native-key="leads-retail-2270"></path>
                                      <path
                                        d={"M14 2v6h6M9 13h6M9 17h6"}
                                        data-native-key="leads-retail-2271"
                                      ></path>
                                    </svg>
                                    {ui.text("leads-retail-2272", " Generate proposal")}
                                  </div>
                                  <div data-native-key="leads-retail-2273">
                                    <svg
                                      width={"16"}
                                      height={"16"}
                                      viewBox={"0 0 24 24"}
                                      fill={"none"}
                                      stroke={"currentColor"}
                                      strokeWidth={"1.8"}
                                      strokeLinecap={"round"}
                                      strokeLinejoin={"round"}
                                      data-native-key="leads-retail-2274"
                                    >
                                      <path
                                        d={"M12 3v12M6 11l6 6 6-6M4 21h16"}
                                        data-native-key="leads-retail-2275"
                                      ></path>
                                    </svg>
                                    {ui.text("leads-retail-2276", " Download estimate")}
                                  </div>
                                  <hr data-native-key="leads-retail-2277" />
                                  <div
                                    className={ui.className("leads-retail-2278", "danger")}
                                    data-native-key="leads-retail-2278"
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
                                      data-native-key="leads-retail-2279"
                                    >
                                      <path
                                        d={"M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14"}
                                        data-native-key="leads-retail-2280"
                                      ></path>
                                    </svg>
                                    {ui.text("leads-retail-2281", " Move to trash")}
                                  </div>
                                </div>
                                <span
                                  className={ui.className("leads-retail-2282", "mk")}
                                  data-native-key="leads-retail-2282"
                                >
                                  {ui.text("leads-retail-2283", "10")}
                                </span>
                              </div>
                            </td>
                          </tr>
                        )}
                        {ui.visible("leads-retail-2284") && (
                          <tr
                            className={ui.className("leads-retail-2284", " ")}
                            data-lid={"L-0530"}
                            data-state={"Andhra Pradesh"}
                            data-owner={"Naveen Kumar S"}
                            data-stage={"New"}
                            data-fuel={"HSD / diesel"}
                            data-plant={"Food processing"}
                            data-prio={"Low"}
                            data-open={"1"}
                            data-due={"1"}
                            data-over={"1"}
                            data-today={"0"}
                            data-kg={"20280"}
                            data-sav={"621835"}
                            data-won={"0"}
                            data-text={
                              "nellore aqua feeds ltd nellore andhra pradesh  98xxx xxxxx steam boiler on hsd; contact not yet reached. l-0530 naveen kumar s food processing"
                            }
                            data-lead-id={"L-0530"}
                            data-native-key="leads-retail-2284"
                            onClick={(event) => ui.activate("leads-retail-2284", event)}
                          >
                            <td
                              className={ui.className("leads-retail-2285", "sno")}
                              aria-label={"S.No"}
                              data-native-key="leads-retail-2285"
                            ></td>
                            <td data-native-key="leads-retail-2286">
                              <span
                                className={ui.className("leads-retail-2287", "co v4lk")}
                                role={"link"}
                                tabIndex={"0"}
                                title={"Open the lead page"}
                                data-native-key="leads-retail-2287"
                                onClick={(event) => ui.activate("leads-retail-2287", event)}
                              >
                                {ui.text("leads-retail-2288", "Nellore Aqua Feeds Ltd")}
                              </span>
                              <span
                                className={ui.className("leads-retail-2289", "sub")}
                                data-native-key="leads-retail-2289"
                              >
                                {ui.text("leads-retail-2290", "Boiler · ")}
                                <span
                                  className={ui.className("leads-retail-2291", "mono")}
                                  data-native-key="leads-retail-2291"
                                >
                                  {ui.text("leads-retail-2292", "L-0530")}
                                </span>
                              </span>
                            </td>
                            <td data-native-key="leads-retail-2293">
                              {ui.text("leads-retail-2294", "Nellore")}
                              <span
                                className={ui.className("leads-retail-2295", "sub")}
                                data-native-key="leads-retail-2295"
                              >
                                {ui.text("leads-retail-2296", "Andhra Pradesh")}
                              </span>
                            </td>
                            <td data-native-key="leads-retail-2297">
                              {ui.text("leads-retail-2298", "Food processing")}
                            </td>
                            <td data-native-key="leads-retail-2299">
                              <span
                                className={ui.className("leads-retail-2300", "muted")}
                                data-native-key="leads-retail-2300"
                              >
                                {ui.text("leads-retail-2301", "—")}
                              </span>
                              <span
                                className={ui.className("leads-retail-2302", "sub")}
                                data-native-key="leads-retail-2302"
                              ></span>
                            </td>
                            <td
                              className={ui.className("leads-retail-2303", "nowrap")}
                              data-native-key="leads-retail-2303"
                            >
                              {ui.text("leads-retail-2304", "HSD / diesel")}
                            </td>
                            <td
                              className={ui.className("leads-retail-2305", "r num")}
                              data-native-key="leads-retail-2305"
                            >
                              {ui.text("leads-retail-2306", "31,200")}
                              <span
                                className={ui.className("leads-retail-2307", "sub")}
                                data-native-key="leads-retail-2307"
                              >
                                {ui.text("leads-retail-2308", "100 L/hr")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-retail-2309", "r num")}
                              data-native-key="leads-retail-2309"
                            >
                              {ui.text("leads-retail-2310", "12")}
                            </td>
                            <td
                              className={ui.className("leads-retail-2311", "r num")}
                              data-native-key="leads-retail-2311"
                            >
                              {ui.text("leads-retail-2312", "20,280")}
                              <span
                                className={ui.className("leads-retail-2313", "sub")}
                                data-native-key="leads-retail-2313"
                              >
                                {ui.text("leads-retail-2314", "65 kg/hr")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-retail-2315", "r num")}
                              data-native-key="leads-retail-2315"
                            >
                              {ui.text("leads-retail-2316", "₹6,21,835")}
                              <span
                                className={ui.className("leads-retail-2317", "sub")}
                                data-native-key="leads-retail-2317"
                              >
                                {ui.text("leads-retail-2318", "₹1,993/hr · 20.1%")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-retail-2319", "r num")}
                              data-native-key="leads-retail-2319"
                            >
                              <b data-native-key="leads-retail-2320">{ui.text("leads-retail-2321", "44")}</b>
                              <span
                                className={ui.className("leads-retail-2322", "scorebar")}
                                data-native-key="leads-retail-2322"
                              >
                                <i style={{ width: "44%" }} data-native-key="leads-retail-2323"></i>
                              </span>
                              <br data-native-key="leads-retail-2324" />
                              <span
                                className={ui.className("leads-retail-2325", "pill cold")}
                                data-native-key="leads-retail-2325"
                              >
                                {ui.text("leads-retail-2326", "Low")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-retail-2327", "nowrap")}
                              data-native-key="leads-retail-2327"
                            >
                              <span
                                className={ui.className("leads-retail-2328", "pill stage")}
                                data-native-key="leads-retail-2328"
                              >
                                {ui.text("leads-retail-2329", "New")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-retail-2330", "nowrap due-over")}
                              data-native-key="leads-retail-2330"
                            >
                              {ui.text("leads-retail-2331", "02-Dec-2026")}
                              <span
                                className={ui.className("leads-retail-2332", "sub")}
                                data-native-key="leads-retail-2332"
                              >
                                {ui.text("leads-retail-2333", "overdue · task open")}
                              </span>
                            </td>
                            <td data-native-key="leads-retail-2334">
                              {ui.text("leads-retail-2335", "Naveen Kumar S")}
                              <span
                                className={ui.className("leads-retail-2336", "sub")}
                                data-native-key="leads-retail-2336"
                              >
                                {ui.text("leads-retail-2337", "Andhra Pradesh")}
                              </span>
                            </td>
                            <td data-native-key="leads-retail-2338">
                              <div
                                className={ui.className("leads-retail-2339", "menu")}
                                data-native-key="leads-retail-2339"
                              >
                                <span
                                  className={ui.className("leads-retail-2340", "ico v4menu-b")}
                                  role={"button"}
                                  tabIndex={"0"}
                                  aria-haspopup={"menu"}
                                  title={"More actions"}
                                  data-native-key="leads-retail-2340"
                                  onClick={(event) => ui.activate("leads-retail-2340", event)}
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
                                    data-native-key="leads-retail-2341"
                                  >
                                    <circle
                                      cx={"5"}
                                      cy={"12"}
                                      r={"1.6"}
                                      fill={"currentColor"}
                                      data-native-key="leads-retail-2342"
                                    ></circle>
                                    <circle
                                      cx={"12"}
                                      cy={"12"}
                                      r={"1.6"}
                                      fill={"currentColor"}
                                      data-native-key="leads-retail-2343"
                                    ></circle>
                                    <circle
                                      cx={"19"}
                                      cy={"12"}
                                      r={"1.6"}
                                      fill={"currentColor"}
                                      data-native-key="leads-retail-2344"
                                    ></circle>
                                  </svg>
                                </span>
                              </div>
                            </td>
                          </tr>
                        )}
                        {ui.visible("leads-retail-2345") && (
                          <tr
                            className={ui.className("leads-retail-2345", " ")}
                            data-lid={"L-0434"}
                            data-state={"Telangana"}
                            data-owner={""}
                            data-stage={"Contacted"}
                            data-fuel={"Furnace oil (FO)"}
                            data-plant={"Agro processing (rice, spices, tea, seeds)"}
                            data-prio={"Low"}
                            data-open={"1"}
                            data-due={"0"}
                            data-over={"0"}
                            data-today={"0"}
                            data-kg={"0"}
                            data-sav={"0"}
                            data-won={"0"}
                            data-text={
                              "vintage coffee and beverages ltd mahabubnagar telangana plant head (name to confirm) 98xxx xxxxx coffee drying; new freeze-dried unit under mou. fuel unconfirmed — consumption to be collected on visit. l-0434  agro processing (rice, spices, tea, seeds)"
                            }
                            data-lead-id={"L-0434"}
                            data-native-key="leads-retail-2345"
                            onClick={(event) => ui.activate("leads-retail-2345", event)}
                          >
                            <td
                              className={ui.className("leads-retail-2346", "sno")}
                              aria-label={"S.No"}
                              data-native-key="leads-retail-2346"
                            ></td>
                            <td data-native-key="leads-retail-2347">
                              <span
                                className={ui.className("leads-retail-2348", "co v4lk")}
                                role={"link"}
                                tabIndex={"0"}
                                title={"Open the lead page"}
                                data-native-key="leads-retail-2348"
                                onClick={(event) => ui.activate("leads-retail-2348", event)}
                              >
                                {ui.text("leads-retail-2349", "Vintage Coffee and Beverages Ltd")}
                              </span>
                              <span
                                className={ui.className("leads-retail-2350", "sub")}
                                data-native-key="leads-retail-2350"
                              >
                                {ui.text("leads-retail-2351", "Dryer · ")}
                                <span
                                  className={ui.className("leads-retail-2352", "mono")}
                                  data-native-key="leads-retail-2352"
                                >
                                  {ui.text("leads-retail-2353", "L-0434")}
                                </span>
                              </span>
                            </td>
                            <td data-native-key="leads-retail-2354">
                              {ui.text("leads-retail-2355", "Mahabubnagar")}
                              <span
                                className={ui.className("leads-retail-2356", "sub")}
                                data-native-key="leads-retail-2356"
                              >
                                {ui.text("leads-retail-2357", "Telangana")}
                              </span>
                            </td>
                            <td data-native-key="leads-retail-2358">
                              {ui.text("leads-retail-2359", "Agro processing (rice, spices, tea, seeds)")}
                            </td>
                            <td data-native-key="leads-retail-2360">
                              {ui.text("leads-retail-2361", "Plant head (name to confirm)")}
                              <span
                                className={ui.className("leads-retail-2362", "sub")}
                                data-native-key="leads-retail-2362"
                              >
                                {ui.text("leads-retail-2363", "Plant Head")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-retail-2364", "nowrap")}
                              data-native-key="leads-retail-2364"
                            >
                              {ui.text("leads-retail-2365", "Furnace oil (FO)")}
                            </td>
                            <td
                              className={ui.className("leads-retail-2366", "r num")}
                              data-native-key="leads-retail-2366"
                            >
                              {ui.text("leads-retail-2367", "—")}
                            </td>
                            <td
                              className={ui.className("leads-retail-2368", "r num")}
                              data-native-key="leads-retail-2368"
                            >
                              {ui.text("leads-retail-2369", "—")}
                            </td>
                            <td
                              className={ui.className("leads-retail-2370", "r num")}
                              data-native-key="leads-retail-2370"
                            >
                              {ui.text("leads-retail-2371", "—")}
                            </td>
                            <td
                              className={ui.className("leads-retail-2372", "r num")}
                              data-native-key="leads-retail-2372"
                            >
                              {ui.text("leads-retail-2373", "—")}
                            </td>
                            <td
                              className={ui.className("leads-retail-2374", "r num")}
                              data-native-key="leads-retail-2374"
                            >
                              <b data-native-key="leads-retail-2375">{ui.text("leads-retail-2376", "26")}</b>
                              <span
                                className={ui.className("leads-retail-2377", "scorebar")}
                                data-native-key="leads-retail-2377"
                              >
                                <i style={{ width: "26%" }} data-native-key="leads-retail-2378"></i>
                              </span>
                              <br data-native-key="leads-retail-2379" />
                              <span
                                className={ui.className("leads-retail-2380", "pill cold")}
                                data-native-key="leads-retail-2380"
                              >
                                {ui.text("leads-retail-2381", "Low")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-retail-2382", "nowrap")}
                              data-native-key="leads-retail-2382"
                            >
                              <span
                                className={ui.className("leads-retail-2383", "pill stage")}
                                data-native-key="leads-retail-2383"
                              >
                                {ui.text("leads-retail-2384", "Contacted")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-retail-2385", "nowrap ")}
                              data-native-key="leads-retail-2385"
                            >
                              {ui.text("leads-retail-2386", "06-Dec-2026")}
                            </td>
                            <td data-native-key="leads-retail-2387">
                              <span
                                className={ui.className("leads-retail-2388", "pill cold")}
                                data-native-key="leads-retail-2388"
                              >
                                {ui.text("leads-retail-2389", "Unassigned")}
                              </span>
                              <span
                                className={ui.className("leads-retail-2390", "sub")}
                                data-native-key="leads-retail-2390"
                              ></span>
                            </td>
                            <td data-native-key="leads-retail-2391">
                              <div
                                className={ui.className("leads-retail-2392", "menu")}
                                data-native-key="leads-retail-2392"
                              >
                                <span
                                  className={ui.className("leads-retail-2393", "ico v4menu-b")}
                                  role={"button"}
                                  tabIndex={"0"}
                                  aria-haspopup={"menu"}
                                  title={"More actions"}
                                  data-native-key="leads-retail-2393"
                                  onClick={(event) => ui.activate("leads-retail-2393", event)}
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
                                    data-native-key="leads-retail-2394"
                                  >
                                    <circle
                                      cx={"5"}
                                      cy={"12"}
                                      r={"1.6"}
                                      fill={"currentColor"}
                                      data-native-key="leads-retail-2395"
                                    ></circle>
                                    <circle
                                      cx={"12"}
                                      cy={"12"}
                                      r={"1.6"}
                                      fill={"currentColor"}
                                      data-native-key="leads-retail-2396"
                                    ></circle>
                                    <circle
                                      cx={"19"}
                                      cy={"12"}
                                      r={"1.6"}
                                      fill={"currentColor"}
                                      data-native-key="leads-retail-2397"
                                    ></circle>
                                  </svg>
                                </span>
                              </div>
                            </td>
                          </tr>
                        )}
                        {ui.visible("leads-retail-2398") && (
                          <tr
                            className={ui.className("leads-retail-2398", " ")}
                            data-lid={"L-0296"}
                            data-state={"Telangana"}
                            data-owner={"Dhiraj"}
                            data-stage={"Won"}
                            data-fuel={"LPG (converted)"}
                            data-plant={"Foam, mattress & coir"}
                            data-prio={"Won"}
                            data-open={"0"}
                            data-due={"0"}
                            data-over={"0"}
                            data-today={"0"}
                            data-kg={"0"}
                            data-sav={"0"}
                            data-won={"60"}
                            data-text={
                              "sheela foam limited medchal telangana r. sharma 98xxx xxxxx supplying since may-2026; lpg 60 mt/month. l-0296 dhiraj foam, mattress & coir"
                            }
                            data-lead-id={"L-0296"}
                            data-native-key="leads-retail-2398"
                            onClick={(event) => ui.activate("leads-retail-2398", event)}
                          >
                            <td
                              className={ui.className("leads-retail-2399", "sno")}
                              aria-label={"S.No"}
                              data-native-key="leads-retail-2399"
                            ></td>
                            <td data-native-key="leads-retail-2400">
                              <span
                                className={ui.className("leads-retail-2401", "co v4lk")}
                                role={"link"}
                                tabIndex={"0"}
                                title={"Open the lead page"}
                                data-native-key="leads-retail-2401"
                                onClick={(event) => ui.activate("leads-retail-2401", event)}
                              >
                                {ui.text("leads-retail-2402", "Sheela Foam Limited")}
                              </span>
                              <span
                                className={ui.className("leads-retail-2403", "sub")}
                                data-native-key="leads-retail-2403"
                              >
                                {ui.text("leads-retail-2404", "Foam curing ovens · ")}
                                <span
                                  className={ui.className("leads-retail-2405", "mono")}
                                  data-native-key="leads-retail-2405"
                                >
                                  {ui.text("leads-retail-2406", "L-0296")}
                                </span>
                              </span>
                            </td>
                            <td data-native-key="leads-retail-2407">
                              {ui.text("leads-retail-2408", "Medchal")}
                              <span
                                className={ui.className("leads-retail-2409", "sub")}
                                data-native-key="leads-retail-2409"
                              >
                                {ui.text("leads-retail-2410", "Telangana")}
                              </span>
                            </td>
                            <td data-native-key="leads-retail-2411">
                              {ui.text("leads-retail-2412", "Foam, mattress & coir")}
                            </td>
                            <td data-native-key="leads-retail-2413">
                              {ui.text("leads-retail-2414", "R. Sharma")}
                              <span
                                className={ui.className("leads-retail-2415", "sub")}
                                data-native-key="leads-retail-2415"
                              >
                                {ui.text("leads-retail-2416", "Plant Head")}
                              </span>
                              <div style={{ marginTop: "4px" }} data-native-key="leads-retail-2417">
                                <a
                                  className={ui.className("leads-retail-2418", "ico")}
                                  href={"tel:+919000020296"}
                                  title={"Call +91 90000 20296"}
                                  data-native-key="leads-retail-2418"
                                  onClick={(event) => ui.activate("leads-retail-2418", event)}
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
                                    data-native-key="leads-retail-2419"
                                  >
                                    <path
                                      d={
                                        "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.6a2 2 0 0 1-.5 2.1L8 9.7a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.8.3 1.7.5 2.6.7a2 2 0 0 1 1.7 2z"
                                      }
                                      data-native-key="leads-retail-2420"
                                    ></path>
                                  </svg>
                                </a>
                                <a
                                  className={ui.className("leads-retail-2421", "ico wa")}
                                  href={
                                    "https://wa.me/919000020296?text=Hello%20R.%2C%20this%20is%20Sneha%20Verma%20from%20Clear%20Energy%20about%20LPG%20for%20Sheela%20Foam%20Limited."
                                  }
                                  title={"WhatsApp +91 90000 20296"}
                                  target={"_blank"}
                                  rel={"noopener"}
                                  data-native-key="leads-retail-2421"
                                  onClick={(event) => ui.activate("leads-retail-2421", event)}
                                >
                                  <svg
                                    width={"13"}
                                    height={"13"}
                                    viewBox={"0 0 24 24"}
                                    fill={"currentColor"}
                                    data-native-key="leads-retail-2422"
                                  >
                                    <path
                                      d={
                                        "M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1l-.9 1.1c-.2.2-.3.2-.6.1-1.6-.8-2.9-2-3.9-3.7-.1-.3 0-.4.1-.6l.6-.8c.1-.2.1-.4 0-.6l-.9-2.1c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.1 1.1-1.1 2.7s1.2 3.2 1.3 3.4c.2.2 2.3 3.6 5.7 5 .8.3 1.4.5 1.9.7.8.2 1.5.2 2.1.1.6-.1 1.8-.8 2.1-1.5.3-.7.3-1.3.2-1.5-.1-.1-.3-.2-.7-.3zM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z"
                                      }
                                      data-native-key="leads-retail-2423"
                                    ></path>
                                  </svg>
                                </a>
                              </div>
                            </td>
                            <td
                              className={ui.className("leads-retail-2424", "nowrap")}
                              data-native-key="leads-retail-2424"
                            >
                              {ui.text("leads-retail-2425", "LPG (converted)")}
                            </td>
                            <td
                              className={ui.className("leads-retail-2426", "r num")}
                              data-native-key="leads-retail-2426"
                            >
                              {ui.text("leads-retail-2427", "—")}
                            </td>
                            <td
                              className={ui.className("leads-retail-2428", "r num")}
                              data-native-key="leads-retail-2428"
                            >
                              {ui.text("leads-retail-2429", "—")}
                            </td>
                            <td
                              className={ui.className("leads-retail-2430", "r num")}
                              data-native-key="leads-retail-2430"
                            >
                              {ui.text("leads-retail-2431", "60,000")}
                              <span
                                className={ui.className("leads-retail-2432", "sub")}
                                data-native-key="leads-retail-2432"
                              >
                                {ui.text("leads-retail-2433", "actual offtake")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-retail-2434", "r num")}
                              data-native-key="leads-retail-2434"
                            >
                              <span
                                className={ui.className("leads-retail-2435", "muted")}
                                data-native-key="leads-retail-2435"
                              >
                                {ui.text("leads-retail-2436", "converted")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-retail-2437", "r num")}
                              data-native-key="leads-retail-2437"
                            >
                              <b data-native-key="leads-retail-2438">{ui.text("leads-retail-2439", "22")}</b>
                              <span
                                className={ui.className("leads-retail-2440", "scorebar")}
                                data-native-key="leads-retail-2440"
                              >
                                <i style={{ width: "22%" }} data-native-key="leads-retail-2441"></i>
                              </span>
                              <br data-native-key="leads-retail-2442" />
                              <span
                                className={ui.className("leads-retail-2443", "pill won")}
                                data-native-key="leads-retail-2443"
                              >
                                {ui.text("leads-retail-2444", "Won")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-retail-2445", "nowrap")}
                              data-native-key="leads-retail-2445"
                            >
                              <span
                                className={ui.className("leads-retail-2446", "pill stage")}
                                data-native-key="leads-retail-2446"
                              >
                                {ui.text("leads-retail-2447", "Won")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-retail-2448", "nowrap ")}
                              data-native-key="leads-retail-2448"
                            >
                              {ui.text("leads-retail-2449", "—")}
                            </td>
                            <td data-native-key="leads-retail-2450">
                              {ui.text("leads-retail-2451", "Dhiraj")}
                              <span
                                className={ui.className("leads-retail-2452", "sub")}
                                data-native-key="leads-retail-2452"
                              >
                                {ui.text("leads-retail-2453", "Telangana")}
                              </span>
                            </td>
                            <td data-native-key="leads-retail-2454">
                              <div
                                className={ui.className("leads-retail-2455", "menu")}
                                data-native-key="leads-retail-2455"
                              >
                                <span
                                  className={ui.className("leads-retail-2456", "ico v4menu-b")}
                                  role={"button"}
                                  tabIndex={"0"}
                                  aria-haspopup={"menu"}
                                  title={"More actions"}
                                  data-native-key="leads-retail-2456"
                                  onClick={(event) => ui.activate("leads-retail-2456", event)}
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
                                    data-native-key="leads-retail-2457"
                                  >
                                    <circle
                                      cx={"5"}
                                      cy={"12"}
                                      r={"1.6"}
                                      fill={"currentColor"}
                                      data-native-key="leads-retail-2458"
                                    ></circle>
                                    <circle
                                      cx={"12"}
                                      cy={"12"}
                                      r={"1.6"}
                                      fill={"currentColor"}
                                      data-native-key="leads-retail-2459"
                                    ></circle>
                                    <circle
                                      cx={"19"}
                                      cy={"12"}
                                      r={"1.6"}
                                      fill={"currentColor"}
                                      data-native-key="leads-retail-2460"
                                    ></circle>
                                  </svg>
                                </span>
                                <div
                                  className={ui.className("leads-retail-2461", "dropdown")}
                                  hidden={true}
                                  data-native-key="leads-retail-2461"
                                >
                                  <div data-native-key="leads-retail-2462">
                                    <svg
                                      width={"16"}
                                      height={"16"}
                                      viewBox={"0 0 24 24"}
                                      fill={"none"}
                                      stroke={"currentColor"}
                                      strokeWidth={"1.8"}
                                      strokeLinecap={"round"}
                                      strokeLinejoin={"round"}
                                      data-native-key="leads-retail-2463"
                                    >
                                      <path
                                        d={"M4 20h4l10-10-4-4L4 16z"}
                                        data-native-key="leads-retail-2464"
                                      ></path>
                                    </svg>
                                    {ui.text("leads-retail-2465", " Edit lead")}
                                  </div>
                                  <div data-native-key="leads-retail-2466">
                                    <svg
                                      width={"16"}
                                      height={"16"}
                                      viewBox={"0 0 24 24"}
                                      fill={"none"}
                                      stroke={"currentColor"}
                                      strokeWidth={"1.8"}
                                      strokeLinecap={"round"}
                                      strokeLinejoin={"round"}
                                      data-native-key="leads-retail-2467"
                                    >
                                      <rect
                                        x={"3"}
                                        y={"3"}
                                        width={"18"}
                                        height={"18"}
                                        rx={"2"}
                                        data-native-key="leads-retail-2468"
                                      ></rect>
                                      <path d={"M9 11l2 2 4-4"} data-native-key="leads-retail-2469"></path>
                                    </svg>
                                    {ui.text("leads-retail-2470", " Create follow-up task")}
                                  </div>
                                  <div
                                    className={ui.className("leads-retail-2471", "pb-gen")}
                                    data-native-key="leads-retail-2471"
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
                                      data-native-key="leads-retail-2472"
                                    >
                                      <path d={"M6 2h8l6 6v14H6z"} data-native-key="leads-retail-2473"></path>
                                      <path
                                        d={"M14 2v6h6M9 13h6M9 17h6"}
                                        data-native-key="leads-retail-2474"
                                      ></path>
                                    </svg>
                                    {ui.text("leads-retail-2475", " Generate proposal")}
                                  </div>
                                  <div data-native-key="leads-retail-2476">
                                    <svg
                                      width={"16"}
                                      height={"16"}
                                      viewBox={"0 0 24 24"}
                                      fill={"none"}
                                      stroke={"currentColor"}
                                      strokeWidth={"1.8"}
                                      strokeLinecap={"round"}
                                      strokeLinejoin={"round"}
                                      data-native-key="leads-retail-2477"
                                    >
                                      <path
                                        d={"M12 3v12M6 11l6 6 6-6M4 21h16"}
                                        data-native-key="leads-retail-2478"
                                      ></path>
                                    </svg>
                                    {ui.text("leads-retail-2479", " Download estimate")}
                                  </div>
                                  <hr data-native-key="leads-retail-2480" />
                                  <div
                                    className={ui.className("leads-retail-2481", "danger")}
                                    data-native-key="leads-retail-2481"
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
                                      data-native-key="leads-retail-2482"
                                    >
                                      <path
                                        d={"M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14"}
                                        data-native-key="leads-retail-2483"
                                      ></path>
                                    </svg>
                                    {ui.text("leads-retail-2484", " Move to trash")}
                                  </div>
                                </div>
                                <span
                                  className={ui.className("leads-retail-2485", "mk")}
                                  data-native-key="leads-retail-2485"
                                >
                                  {ui.text("leads-retail-2486", "10")}
                                </span>
                              </div>
                            </td>
                          </tr>
                        )}
                        {ui.visible("leads-retail-2487") && (
                          <tr
                            className={ui.className("leads-retail-2487", " ")}
                            data-lid={"L-0301"}
                            data-state={"Telangana"}
                            data-owner={"Sneha Verma"}
                            data-stage={"Won"}
                            data-fuel={"LPG (converted)"}
                            data-plant={"Food processing"}
                            data-prio={"Won"}
                            data-open={"0"}
                            data-due={"0"}
                            data-over={"0"}
                            data-today={"0"}
                            data-kg={"0"}
                            data-sav={"0"}
                            data-won={"150"}
                            data-text={
                              "telangana foods hyderabad telangana — 98xxx xxxxx lpg 150 mt/month. installed and maintained by clear energy. l-0301 sneha verma food processing"
                            }
                            data-lead-id={"L-0301"}
                            data-native-key="leads-retail-2487"
                            onClick={(event) => ui.activate("leads-retail-2487", event)}
                          >
                            <td
                              className={ui.className("leads-retail-2488", "sno")}
                              aria-label={"S.No"}
                              data-native-key="leads-retail-2488"
                            ></td>
                            <td data-native-key="leads-retail-2489">
                              <span
                                className={ui.className("leads-retail-2490", "co v4lk")}
                                role={"link"}
                                tabIndex={"0"}
                                title={"Open the lead page"}
                                data-native-key="leads-retail-2490"
                                onClick={(event) => ui.activate("leads-retail-2490", event)}
                              >
                                {ui.text("leads-retail-2491", "Telangana Foods")}
                              </span>
                              <span
                                className={ui.className("leads-retail-2492", "sub")}
                                data-native-key="leads-retail-2492"
                              >
                                {ui.text("leads-retail-2493", "Boiler · Fryer · Oven · ")}
                                <span
                                  className={ui.className("leads-retail-2494", "mono")}
                                  data-native-key="leads-retail-2494"
                                >
                                  {ui.text("leads-retail-2495", "L-0301")}
                                </span>
                              </span>
                            </td>
                            <td data-native-key="leads-retail-2496">
                              {ui.text("leads-retail-2497", "Hyderabad")}
                              <span
                                className={ui.className("leads-retail-2498", "sub")}
                                data-native-key="leads-retail-2498"
                              >
                                {ui.text("leads-retail-2499", "Telangana")}
                              </span>
                            </td>
                            <td data-native-key="leads-retail-2500">
                              {ui.text("leads-retail-2501", "Food processing")}
                            </td>
                            <td data-native-key="leads-retail-2502">
                              {ui.text("leads-retail-2503", "—")}
                              <span
                                className={ui.className("leads-retail-2504", "sub")}
                                data-native-key="leads-retail-2504"
                              ></span>
                            </td>
                            <td
                              className={ui.className("leads-retail-2505", "nowrap")}
                              data-native-key="leads-retail-2505"
                            >
                              {ui.text("leads-retail-2506", "LPG (converted)")}
                            </td>
                            <td
                              className={ui.className("leads-retail-2507", "r num")}
                              data-native-key="leads-retail-2507"
                            >
                              {ui.text("leads-retail-2508", "—")}
                            </td>
                            <td
                              className={ui.className("leads-retail-2509", "r num")}
                              data-native-key="leads-retail-2509"
                            >
                              {ui.text("leads-retail-2510", "—")}
                            </td>
                            <td
                              className={ui.className("leads-retail-2511", "r num")}
                              data-native-key="leads-retail-2511"
                            >
                              {ui.text("leads-retail-2512", "1,50,000")}
                              <span
                                className={ui.className("leads-retail-2513", "sub")}
                                data-native-key="leads-retail-2513"
                              >
                                {ui.text("leads-retail-2514", "actual offtake")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-retail-2515", "r num")}
                              data-native-key="leads-retail-2515"
                            >
                              <span
                                className={ui.className("leads-retail-2516", "muted")}
                                data-native-key="leads-retail-2516"
                              >
                                {ui.text("leads-retail-2517", "converted")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-retail-2518", "r num")}
                              data-native-key="leads-retail-2518"
                            >
                              <b data-native-key="leads-retail-2519">{ui.text("leads-retail-2520", "22")}</b>
                              <span
                                className={ui.className("leads-retail-2521", "scorebar")}
                                data-native-key="leads-retail-2521"
                              >
                                <i style={{ width: "22%" }} data-native-key="leads-retail-2522"></i>
                              </span>
                              <br data-native-key="leads-retail-2523" />
                              <span
                                className={ui.className("leads-retail-2524", "pill won")}
                                data-native-key="leads-retail-2524"
                              >
                                {ui.text("leads-retail-2525", "Won")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-retail-2526", "nowrap")}
                              data-native-key="leads-retail-2526"
                            >
                              <span
                                className={ui.className("leads-retail-2527", "pill stage")}
                                data-native-key="leads-retail-2527"
                              >
                                {ui.text("leads-retail-2528", "Won")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-retail-2529", "nowrap ")}
                              data-native-key="leads-retail-2529"
                            >
                              {ui.text("leads-retail-2530", "—")}
                            </td>
                            <td data-native-key="leads-retail-2531">
                              {ui.text("leads-retail-2532", "Sneha Verma")}
                              <span
                                className={ui.className("leads-retail-2533", "sub")}
                                data-native-key="leads-retail-2533"
                              >
                                {ui.text("leads-retail-2534", "Telangana")}
                              </span>
                            </td>
                            <td data-native-key="leads-retail-2535">
                              <div
                                className={ui.className("leads-retail-2536", "menu")}
                                data-native-key="leads-retail-2536"
                              >
                                <span
                                  className={ui.className("leads-retail-2537", "ico v4menu-b")}
                                  role={"button"}
                                  tabIndex={"0"}
                                  aria-haspopup={"menu"}
                                  title={"More actions"}
                                  data-native-key="leads-retail-2537"
                                  onClick={(event) => ui.activate("leads-retail-2537", event)}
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
                                    data-native-key="leads-retail-2538"
                                  >
                                    <circle
                                      cx={"5"}
                                      cy={"12"}
                                      r={"1.6"}
                                      fill={"currentColor"}
                                      data-native-key="leads-retail-2539"
                                    ></circle>
                                    <circle
                                      cx={"12"}
                                      cy={"12"}
                                      r={"1.6"}
                                      fill={"currentColor"}
                                      data-native-key="leads-retail-2540"
                                    ></circle>
                                    <circle
                                      cx={"19"}
                                      cy={"12"}
                                      r={"1.6"}
                                      fill={"currentColor"}
                                      data-native-key="leads-retail-2541"
                                    ></circle>
                                  </svg>
                                </span>
                              </div>
                            </td>
                          </tr>
                        )}
                        {ui.visible("leads-retail-2542") && (
                          <tr
                            className={ui.className("leads-retail-2542", " ")}
                            data-lid={"L-0288"}
                            data-state={"Telangana"}
                            data-owner={"Sneha Verma"}
                            data-stage={"Won"}
                            data-fuel={"LPG (converted)"}
                            data-plant={"Bakery & biscuits"}
                            data-prio={"Won"}
                            data-open={"0"}
                            data-due={"0"}
                            data-over={"0"}
                            data-today={"0"}
                            data-kg={"0"}
                            data-sav={"0"}
                            data-won={"80"}
                            data-text={
                              "unibic biscuits hyderabad telangana — 98xxx xxxxx lpg 80 mt/month. l-0288 sneha verma bakery & biscuits"
                            }
                            data-lead-id={"L-0288"}
                            data-native-key="leads-retail-2542"
                            onClick={(event) => ui.activate("leads-retail-2542", event)}
                          >
                            <td
                              className={ui.className("leads-retail-2543", "sno")}
                              aria-label={"S.No"}
                              data-native-key="leads-retail-2543"
                            ></td>
                            <td data-native-key="leads-retail-2544">
                              <span
                                className={ui.className("leads-retail-2545", "co v4lk")}
                                role={"link"}
                                tabIndex={"0"}
                                title={"Open the lead page"}
                                data-native-key="leads-retail-2545"
                                onClick={(event) => ui.activate("leads-retail-2545", event)}
                              >
                                {ui.text("leads-retail-2546", "Unibic Biscuits")}
                              </span>
                              <span
                                className={ui.className("leads-retail-2547", "sub")}
                                data-native-key="leads-retail-2547"
                              >
                                {ui.text("leads-retail-2548", "Tunnel oven · ")}
                                <span
                                  className={ui.className("leads-retail-2549", "mono")}
                                  data-native-key="leads-retail-2549"
                                >
                                  {ui.text("leads-retail-2550", "L-0288")}
                                </span>
                              </span>
                            </td>
                            <td data-native-key="leads-retail-2551">
                              {ui.text("leads-retail-2552", "Hyderabad")}
                              <span
                                className={ui.className("leads-retail-2553", "sub")}
                                data-native-key="leads-retail-2553"
                              >
                                {ui.text("leads-retail-2554", "Telangana")}
                              </span>
                            </td>
                            <td data-native-key="leads-retail-2555">
                              {ui.text("leads-retail-2556", "Bakery & biscuits")}
                            </td>
                            <td data-native-key="leads-retail-2557">
                              {ui.text("leads-retail-2558", "—")}
                              <span
                                className={ui.className("leads-retail-2559", "sub")}
                                data-native-key="leads-retail-2559"
                              ></span>
                            </td>
                            <td
                              className={ui.className("leads-retail-2560", "nowrap")}
                              data-native-key="leads-retail-2560"
                            >
                              {ui.text("leads-retail-2561", "LPG (converted)")}
                            </td>
                            <td
                              className={ui.className("leads-retail-2562", "r num")}
                              data-native-key="leads-retail-2562"
                            >
                              {ui.text("leads-retail-2563", "—")}
                            </td>
                            <td
                              className={ui.className("leads-retail-2564", "r num")}
                              data-native-key="leads-retail-2564"
                            >
                              {ui.text("leads-retail-2565", "—")}
                            </td>
                            <td
                              className={ui.className("leads-retail-2566", "r num")}
                              data-native-key="leads-retail-2566"
                            >
                              {ui.text("leads-retail-2567", "80,000")}
                              <span
                                className={ui.className("leads-retail-2568", "sub")}
                                data-native-key="leads-retail-2568"
                              >
                                {ui.text("leads-retail-2569", "actual offtake")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-retail-2570", "r num")}
                              data-native-key="leads-retail-2570"
                            >
                              <span
                                className={ui.className("leads-retail-2571", "muted")}
                                data-native-key="leads-retail-2571"
                              >
                                {ui.text("leads-retail-2572", "converted")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-retail-2573", "r num")}
                              data-native-key="leads-retail-2573"
                            >
                              <b data-native-key="leads-retail-2574">{ui.text("leads-retail-2575", "22")}</b>
                              <span
                                className={ui.className("leads-retail-2576", "scorebar")}
                                data-native-key="leads-retail-2576"
                              >
                                <i style={{ width: "22%" }} data-native-key="leads-retail-2577"></i>
                              </span>
                              <br data-native-key="leads-retail-2578" />
                              <span
                                className={ui.className("leads-retail-2579", "pill won")}
                                data-native-key="leads-retail-2579"
                              >
                                {ui.text("leads-retail-2580", "Won")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-retail-2581", "nowrap")}
                              data-native-key="leads-retail-2581"
                            >
                              <span
                                className={ui.className("leads-retail-2582", "pill stage")}
                                data-native-key="leads-retail-2582"
                              >
                                {ui.text("leads-retail-2583", "Won")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-retail-2584", "nowrap ")}
                              data-native-key="leads-retail-2584"
                            >
                              {ui.text("leads-retail-2585", "—")}
                            </td>
                            <td data-native-key="leads-retail-2586">
                              {ui.text("leads-retail-2587", "Sneha Verma")}
                              <span
                                className={ui.className("leads-retail-2588", "sub")}
                                data-native-key="leads-retail-2588"
                              >
                                {ui.text("leads-retail-2589", "Telangana")}
                              </span>
                            </td>
                            <td data-native-key="leads-retail-2590">
                              <div
                                className={ui.className("leads-retail-2591", "menu")}
                                data-native-key="leads-retail-2591"
                              >
                                <span
                                  className={ui.className("leads-retail-2592", "ico v4menu-b")}
                                  role={"button"}
                                  tabIndex={"0"}
                                  aria-haspopup={"menu"}
                                  title={"More actions"}
                                  data-native-key="leads-retail-2592"
                                  onClick={(event) => ui.activate("leads-retail-2592", event)}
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
                                    data-native-key="leads-retail-2593"
                                  >
                                    <circle
                                      cx={"5"}
                                      cy={"12"}
                                      r={"1.6"}
                                      fill={"currentColor"}
                                      data-native-key="leads-retail-2594"
                                    ></circle>
                                    <circle
                                      cx={"12"}
                                      cy={"12"}
                                      r={"1.6"}
                                      fill={"currentColor"}
                                      data-native-key="leads-retail-2595"
                                    ></circle>
                                    <circle
                                      cx={"19"}
                                      cy={"12"}
                                      r={"1.6"}
                                      fill={"currentColor"}
                                      data-native-key="leads-retail-2596"
                                    ></circle>
                                  </svg>
                                </span>
                              </div>
                            </td>
                          </tr>
                        )}
                        {ui.visible("leads-retail-2597") && (
                          <tr
                            className={ui.className("leads-retail-2597", " ")}
                            data-lid={"L-0516"}
                            data-state={"Odisha"}
                            data-owner={"Bijay Nayak"}
                            data-stage={"New"}
                            data-fuel={"Indian coal (G-grade)"}
                            data-plant={"Dairy"}
                            data-prio={"Low"}
                            data-open={"1"}
                            data-due={"0"}
                            data-over={"0"}
                            data-today={"0"}
                            data-kg={"0"}
                            data-sav={"0"}
                            data-won={"0"}
                            data-text={
                              "utkal dairy cooperative bhubaneswar odisha  98xxx xxxxx coal-fired boiler; consumption to be collected on the first visit. l-0516 bijay nayak dairy"
                            }
                            data-lead-id={"L-0516"}
                            data-native-key="leads-retail-2597"
                            onClick={(event) => ui.activate("leads-retail-2597", event)}
                          >
                            <td
                              className={ui.className("leads-retail-2598", "sno")}
                              aria-label={"S.No"}
                              data-native-key="leads-retail-2598"
                            ></td>
                            <td data-native-key="leads-retail-2599">
                              <span
                                className={ui.className("leads-retail-2600", "co v4lk")}
                                role={"link"}
                                tabIndex={"0"}
                                title={"Open the lead page"}
                                data-native-key="leads-retail-2600"
                                onClick={(event) => ui.activate("leads-retail-2600", event)}
                              >
                                {ui.text("leads-retail-2601", "Utkal Dairy Cooperative")}
                              </span>
                              <span
                                className={ui.className("leads-retail-2602", "sub")}
                                data-native-key="leads-retail-2602"
                              >
                                {ui.text("leads-retail-2603", "Boiler · ")}
                                <span
                                  className={ui.className("leads-retail-2604", "mono")}
                                  data-native-key="leads-retail-2604"
                                >
                                  {ui.text("leads-retail-2605", "L-0516")}
                                </span>
                              </span>
                            </td>
                            <td data-native-key="leads-retail-2606">
                              {ui.text("leads-retail-2607", "Bhubaneswar")}
                              <span
                                className={ui.className("leads-retail-2608", "sub")}
                                data-native-key="leads-retail-2608"
                              >
                                {ui.text("leads-retail-2609", "Odisha")}
                              </span>
                            </td>
                            <td data-native-key="leads-retail-2610">
                              {ui.text("leads-retail-2611", "Dairy")}
                            </td>
                            <td data-native-key="leads-retail-2612">
                              <span
                                className={ui.className("leads-retail-2613", "muted")}
                                data-native-key="leads-retail-2613"
                              >
                                {ui.text("leads-retail-2614", "—")}
                              </span>
                              <span
                                className={ui.className("leads-retail-2615", "sub")}
                                data-native-key="leads-retail-2615"
                              ></span>
                            </td>
                            <td
                              className={ui.className("leads-retail-2616", "nowrap")}
                              data-native-key="leads-retail-2616"
                            >
                              {ui.text("leads-retail-2617", "Indian coal (G-grade)")}
                            </td>
                            <td
                              className={ui.className("leads-retail-2618", "r num")}
                              data-native-key="leads-retail-2618"
                            >
                              {ui.text("leads-retail-2619", "—")}
                            </td>
                            <td
                              className={ui.className("leads-retail-2620", "r num")}
                              data-native-key="leads-retail-2620"
                            >
                              {ui.text("leads-retail-2621", "—")}
                            </td>
                            <td
                              className={ui.className("leads-retail-2622", "r num")}
                              data-native-key="leads-retail-2622"
                            >
                              {ui.text("leads-retail-2623", "—")}
                            </td>
                            <td
                              className={ui.className("leads-retail-2624", "r num")}
                              data-native-key="leads-retail-2624"
                            >
                              {ui.text("leads-retail-2625", "—")}
                            </td>
                            <td
                              className={ui.className("leads-retail-2626", "r num")}
                              data-native-key="leads-retail-2626"
                            >
                              <b data-native-key="leads-retail-2627">{ui.text("leads-retail-2628", "9")}</b>
                              <span
                                className={ui.className("leads-retail-2629", "scorebar")}
                                data-native-key="leads-retail-2629"
                              >
                                <i style={{ width: "9%" }} data-native-key="leads-retail-2630"></i>
                              </span>
                              <br data-native-key="leads-retail-2631" />
                              <span
                                className={ui.className("leads-retail-2632", "pill cold")}
                                data-native-key="leads-retail-2632"
                              >
                                {ui.text("leads-retail-2633", "Low")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-retail-2634", "nowrap")}
                              data-native-key="leads-retail-2634"
                            >
                              <span
                                className={ui.className("leads-retail-2635", "pill stage")}
                                data-native-key="leads-retail-2635"
                              >
                                {ui.text("leads-retail-2636", "New")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-retail-2637", "nowrap ")}
                              data-native-key="leads-retail-2637"
                            >
                              {ui.text("leads-retail-2638", "10-Dec-2026")}
                            </td>
                            <td data-native-key="leads-retail-2639">
                              {ui.text("leads-retail-2640", "Bijay Nayak")}
                              <span
                                className={ui.className("leads-retail-2641", "sub")}
                                data-native-key="leads-retail-2641"
                              >
                                {ui.text("leads-retail-2642", "Odisha")}
                              </span>
                            </td>
                            <td data-native-key="leads-retail-2643">
                              <div
                                className={ui.className("leads-retail-2644", "menu")}
                                data-native-key="leads-retail-2644"
                              >
                                <span
                                  className={ui.className("leads-retail-2645", "ico v4menu-b")}
                                  role={"button"}
                                  tabIndex={"0"}
                                  aria-haspopup={"menu"}
                                  title={"More actions"}
                                  data-native-key="leads-retail-2645"
                                  onClick={(event) => ui.activate("leads-retail-2645", event)}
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
                                    data-native-key="leads-retail-2646"
                                  >
                                    <circle
                                      cx={"5"}
                                      cy={"12"}
                                      r={"1.6"}
                                      fill={"currentColor"}
                                      data-native-key="leads-retail-2647"
                                    ></circle>
                                    <circle
                                      cx={"12"}
                                      cy={"12"}
                                      r={"1.6"}
                                      fill={"currentColor"}
                                      data-native-key="leads-retail-2648"
                                    ></circle>
                                    <circle
                                      cx={"19"}
                                      cy={"12"}
                                      r={"1.6"}
                                      fill={"currentColor"}
                                      data-native-key="leads-retail-2649"
                                    ></circle>
                                  </svg>
                                </span>
                              </div>
                            </td>
                          </tr>
                        )}
                        {ui.visible("leads-retail-2650") && (
                          <tr
                            className={ui.className("leads-retail-2650", " ")}
                            data-lid={"L-0435"}
                            data-state={"Telangana"}
                            data-owner={""}
                            data-stage={"New"}
                            data-fuel={"Other / to confirm ask on first call"}
                            data-plant={"Pharma & bulk drugs"}
                            data-prio={"Low"}
                            data-open={"1"}
                            data-due={"0"}
                            data-over={"0"}
                            data-today={"0"}
                            data-kg={"0"}
                            data-sav={"0"}
                            data-won={"0"}
                            data-text={
                              "ciro pharma pvt ltd siddipet telangana  98xxx xxxxx oncology api plant inaugurated jul-2026. l-0435  pharma & bulk drugs"
                            }
                            data-lead-id={"L-0435"}
                            data-native-key="leads-retail-2650"
                            onClick={(event) => ui.activate("leads-retail-2650", event)}
                          >
                            <td
                              className={ui.className("leads-retail-2651", "sno")}
                              aria-label={"S.No"}
                              data-native-key="leads-retail-2651"
                            ></td>
                            <td data-native-key="leads-retail-2652">
                              <span
                                className={ui.className("leads-retail-2653", "co v4lk")}
                                role={"link"}
                                tabIndex={"0"}
                                title={"Open the lead page"}
                                data-native-key="leads-retail-2653"
                                onClick={(event) => ui.activate("leads-retail-2653", event)}
                              >
                                {ui.text("leads-retail-2654", "Ciro Pharma Pvt Ltd")}
                              </span>
                              <span
                                className={ui.className("leads-retail-2655", "sub")}
                                data-native-key="leads-retail-2655"
                              >
                                {ui.text("leads-retail-2656", "Steam boiler · TFH · ")}
                                <span
                                  className={ui.className("leads-retail-2657", "mono")}
                                  data-native-key="leads-retail-2657"
                                >
                                  {ui.text("leads-retail-2658", "L-0435")}
                                </span>
                              </span>
                            </td>
                            <td data-native-key="leads-retail-2659">
                              {ui.text("leads-retail-2660", "Siddipet")}
                              <span
                                className={ui.className("leads-retail-2661", "sub")}
                                data-native-key="leads-retail-2661"
                              >
                                {ui.text("leads-retail-2662", "Telangana")}
                              </span>
                            </td>
                            <td data-native-key="leads-retail-2663">
                              {ui.text("leads-retail-2664", "Pharma & bulk drugs")}
                            </td>
                            <td data-native-key="leads-retail-2665">
                              <span
                                className={ui.className("leads-retail-2666", "muted")}
                                data-native-key="leads-retail-2666"
                              >
                                {ui.text("leads-retail-2667", "—")}
                              </span>
                              <span
                                className={ui.className("leads-retail-2668", "sub")}
                                data-native-key="leads-retail-2668"
                              ></span>
                            </td>
                            <td
                              className={ui.className("leads-retail-2669", "nowrap")}
                              data-native-key="leads-retail-2669"
                            >
                              {ui.text("leads-retail-2670", "Other / to confirm")}
                              <span
                                className={ui.className("leads-retail-2671", "sub muted")}
                                data-native-key="leads-retail-2671"
                              >
                                {ui.text("leads-retail-2672", "ask on first call")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-retail-2673", "r num")}
                              data-native-key="leads-retail-2673"
                            >
                              {ui.text("leads-retail-2674", "—")}
                            </td>
                            <td
                              className={ui.className("leads-retail-2675", "r num")}
                              data-native-key="leads-retail-2675"
                            >
                              {ui.text("leads-retail-2676", "—")}
                            </td>
                            <td
                              className={ui.className("leads-retail-2677", "r num")}
                              data-native-key="leads-retail-2677"
                            >
                              {ui.text("leads-retail-2678", "—")}
                            </td>
                            <td
                              className={ui.className("leads-retail-2679", "r num")}
                              data-native-key="leads-retail-2679"
                            >
                              {ui.text("leads-retail-2680", "—")}
                            </td>
                            <td
                              className={ui.className("leads-retail-2681", "r num")}
                              data-native-key="leads-retail-2681"
                            >
                              <b data-native-key="leads-retail-2682">{ui.text("leads-retail-2683", "7")}</b>
                              <span
                                className={ui.className("leads-retail-2684", "scorebar")}
                                data-native-key="leads-retail-2684"
                              >
                                <i style={{ width: "7%" }} data-native-key="leads-retail-2685"></i>
                              </span>
                              <br data-native-key="leads-retail-2686" />
                              <span
                                className={ui.className("leads-retail-2687", "pill cold")}
                                data-native-key="leads-retail-2687"
                              >
                                {ui.text("leads-retail-2688", "Low")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-retail-2689", "nowrap")}
                              data-native-key="leads-retail-2689"
                            >
                              <span
                                className={ui.className("leads-retail-2690", "pill stage")}
                                data-native-key="leads-retail-2690"
                              >
                                {ui.text("leads-retail-2691", "New")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-retail-2692", "nowrap ")}
                              data-native-key="leads-retail-2692"
                            >
                              {ui.text("leads-retail-2693", "08-Dec-2026")}
                            </td>
                            <td data-native-key="leads-retail-2694">
                              <span
                                className={ui.className("leads-retail-2695", "pill cold")}
                                data-native-key="leads-retail-2695"
                              >
                                {ui.text("leads-retail-2696", "Unassigned")}
                              </span>
                              <span
                                className={ui.className("leads-retail-2697", "sub")}
                                data-native-key="leads-retail-2697"
                              ></span>
                            </td>
                            <td data-native-key="leads-retail-2698">
                              <div
                                className={ui.className("leads-retail-2699", "menu")}
                                data-native-key="leads-retail-2699"
                              >
                                <span
                                  className={ui.className("leads-retail-2700", "ico v4menu-b")}
                                  role={"button"}
                                  tabIndex={"0"}
                                  aria-haspopup={"menu"}
                                  title={"More actions"}
                                  data-native-key="leads-retail-2700"
                                  onClick={(event) => ui.activate("leads-retail-2700", event)}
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
                                    data-native-key="leads-retail-2701"
                                  >
                                    <circle
                                      cx={"5"}
                                      cy={"12"}
                                      r={"1.6"}
                                      fill={"currentColor"}
                                      data-native-key="leads-retail-2702"
                                    ></circle>
                                    <circle
                                      cx={"12"}
                                      cy={"12"}
                                      r={"1.6"}
                                      fill={"currentColor"}
                                      data-native-key="leads-retail-2703"
                                    ></circle>
                                    <circle
                                      cx={"19"}
                                      cy={"12"}
                                      r={"1.6"}
                                      fill={"currentColor"}
                                      data-native-key="leads-retail-2704"
                                    ></circle>
                                  </svg>
                                </span>
                              </div>
                            </td>
                          </tr>
                        )}
                        {ui.visible("leads-retail-2705") && (
                          <tr
                            className={ui.className("leads-retail-2705", " ")}
                            data-lid={"L-0433"}
                            data-state={"Telangana"}
                            data-owner={""}
                            data-stage={"New"}
                            data-fuel={"Other / to confirm ask on first call"}
                            data-plant={"Asphalt / hot mix plants"}
                            data-prio={"Low"}
                            data-open={"1"}
                            data-due={"0"}
                            data-over={"0"}
                            data-today={"0"}
                            data-kg={"0"}
                            data-sav={"0"}
                            data-won={"0"}
                            data-text={
                              "raghava constructions (india) pvt ltd valigonda (nh-930p) telangana  98xxx xxxxx nh-930p gowrelly–valigonda, ₹278.92 cr morth epc. fuel and plant to confirm. l-0433  asphalt / hot mix plants"
                            }
                            data-lead-id={"L-0433"}
                            data-native-key="leads-retail-2705"
                            onClick={(event) => ui.activate("leads-retail-2705", event)}
                          >
                            <td
                              className={ui.className("leads-retail-2706", "sno")}
                              aria-label={"S.No"}
                              data-native-key="leads-retail-2706"
                            ></td>
                            <td data-native-key="leads-retail-2707">
                              <span
                                className={ui.className("leads-retail-2708", "co v4lk")}
                                role={"link"}
                                tabIndex={"0"}
                                title={"Open the lead page"}
                                data-native-key="leads-retail-2708"
                                onClick={(event) => ui.activate("leads-retail-2708", event)}
                              >
                                {ui.text("leads-retail-2709", "Raghava Constructions (India) Pvt Ltd")}
                              </span>
                              <span
                                className={ui.className("leads-retail-2710", "sub")}
                                data-native-key="leads-retail-2710"
                              >
                                {ui.text("leads-retail-2711", "Dryer drum burner · ")}
                                <span
                                  className={ui.className("leads-retail-2712", "mono")}
                                  data-native-key="leads-retail-2712"
                                >
                                  {ui.text("leads-retail-2713", "L-0433")}
                                </span>
                              </span>
                            </td>
                            <td data-native-key="leads-retail-2714">
                              {ui.text("leads-retail-2715", "Valigonda (NH-930P)")}
                              <span
                                className={ui.className("leads-retail-2716", "sub")}
                                data-native-key="leads-retail-2716"
                              >
                                {ui.text("leads-retail-2717", "Telangana")}
                              </span>
                            </td>
                            <td data-native-key="leads-retail-2718">
                              {ui.text("leads-retail-2719", "Asphalt / hot mix plants")}
                            </td>
                            <td data-native-key="leads-retail-2720">
                              <span
                                className={ui.className("leads-retail-2721", "muted")}
                                data-native-key="leads-retail-2721"
                              >
                                {ui.text("leads-retail-2722", "—")}
                              </span>
                              <span
                                className={ui.className("leads-retail-2723", "sub")}
                                data-native-key="leads-retail-2723"
                              ></span>
                            </td>
                            <td
                              className={ui.className("leads-retail-2724", "nowrap")}
                              data-native-key="leads-retail-2724"
                            >
                              {ui.text("leads-retail-2725", "Other / to confirm")}
                              <span
                                className={ui.className("leads-retail-2726", "sub muted")}
                                data-native-key="leads-retail-2726"
                              >
                                {ui.text("leads-retail-2727", "ask on first call")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-retail-2728", "r num")}
                              data-native-key="leads-retail-2728"
                            >
                              {ui.text("leads-retail-2729", "—")}
                            </td>
                            <td
                              className={ui.className("leads-retail-2730", "r num")}
                              data-native-key="leads-retail-2730"
                            >
                              {ui.text("leads-retail-2731", "—")}
                            </td>
                            <td
                              className={ui.className("leads-retail-2732", "r num")}
                              data-native-key="leads-retail-2732"
                            >
                              {ui.text("leads-retail-2733", "—")}
                            </td>
                            <td
                              className={ui.className("leads-retail-2734", "r num")}
                              data-native-key="leads-retail-2734"
                            >
                              {ui.text("leads-retail-2735", "—")}
                            </td>
                            <td
                              className={ui.className("leads-retail-2736", "r num")}
                              data-native-key="leads-retail-2736"
                            >
                              <b data-native-key="leads-retail-2737">{ui.text("leads-retail-2738", "7")}</b>
                              <span
                                className={ui.className("leads-retail-2739", "scorebar")}
                                data-native-key="leads-retail-2739"
                              >
                                <i style={{ width: "7%" }} data-native-key="leads-retail-2740"></i>
                              </span>
                              <br data-native-key="leads-retail-2741" />
                              <span
                                className={ui.className("leads-retail-2742", "pill cold")}
                                data-native-key="leads-retail-2742"
                              >
                                {ui.text("leads-retail-2743", "Low")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-retail-2744", "nowrap")}
                              data-native-key="leads-retail-2744"
                            >
                              <span
                                className={ui.className("leads-retail-2745", "pill stage")}
                                data-native-key="leads-retail-2745"
                              >
                                {ui.text("leads-retail-2746", "New")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-retail-2747", "nowrap ")}
                              data-native-key="leads-retail-2747"
                            >
                              {ui.text("leads-retail-2748", "05-Dec-2026")}
                            </td>
                            <td data-native-key="leads-retail-2749">
                              <span
                                className={ui.className("leads-retail-2750", "pill cold")}
                                data-native-key="leads-retail-2750"
                              >
                                {ui.text("leads-retail-2751", "Unassigned")}
                              </span>
                              <span
                                className={ui.className("leads-retail-2752", "sub")}
                                data-native-key="leads-retail-2752"
                              ></span>
                            </td>
                            <td data-native-key="leads-retail-2753">
                              <div
                                className={ui.className("leads-retail-2754", "menu")}
                                data-native-key="leads-retail-2754"
                              >
                                <span
                                  className={ui.className("leads-retail-2755", "ico v4menu-b")}
                                  role={"button"}
                                  tabIndex={"0"}
                                  aria-haspopup={"menu"}
                                  title={"More actions"}
                                  data-native-key="leads-retail-2755"
                                  onClick={(event) => ui.activate("leads-retail-2755", event)}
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
                                    data-native-key="leads-retail-2756"
                                  >
                                    <circle
                                      cx={"5"}
                                      cy={"12"}
                                      r={"1.6"}
                                      fill={"currentColor"}
                                      data-native-key="leads-retail-2757"
                                    ></circle>
                                    <circle
                                      cx={"12"}
                                      cy={"12"}
                                      r={"1.6"}
                                      fill={"currentColor"}
                                      data-native-key="leads-retail-2758"
                                    ></circle>
                                    <circle
                                      cx={"19"}
                                      cy={"12"}
                                      r={"1.6"}
                                      fill={"currentColor"}
                                      data-native-key="leads-retail-2759"
                                    ></circle>
                                  </svg>
                                </span>
                              </div>
                            </td>
                          </tr>
                        )}
                      </>,
                    )}
                  </tbody>
                  {ui.text("leads-retail-2760", "\n  ")}
                </table>
                <div
                  id={"ldEmpty"}
                  hidden={true}
                  style={{ padding: "28px", textAlign: "center", color: "var(--muted)" }}
                  data-native-key="leads-retail-2761"
                >
                  {ui.text("leads-retail-2762", "No leads match these filters. ")}
                  <b data-native-key="leads-retail-2763">{ui.text("leads-retail-2764", "Clear filters")}</b>
                  {ui.text("leads-retail-2765", " to see everything.")}
                </div>
              </div>
              {ui.text("leads-retail-2766", "\n  ")}
              <div
                className={ui.className("leads-retail-2767", "note")}
                style={{ display: "none" }}
                data-native-key="leads-retail-2767"
              >
                {ui.text("leads-retail-2768", "Estimates use the prices in ")}
                <b data-native-key="leads-retail-2769">
                  {ui.text("leads-retail-2770", "Priority parameters")}
                </b>
                {ui.text(
                  "leads-retail-2771",
                  " (HPCL LPG price for the month, transport ₹/L, 1 % maintenance, pre-heating). Savings are per litre of liquid fuel displaced at the plant's own conversion factor. Red edge = follow-up overdue, gold = due today. Trash keeps deleted leads for 30 days.",
                )}
              </div>
              {ui.text("leads-retail-2772", "\n")}
              <div
                className={ui.className("leads-retail-2773", "v12pane")}
                data-seg={"retail"}
                style={{}}
                data-native-key="leads-retail-2773"
                onClick={(event) => ui.activate("leads-retail-2773", event)}
              >
                <div
                  className={ui.className("leads-retail-2774", "kpis")}
                  data-native-key="leads-retail-2774"
                >
                  <div
                    className={ui.className("leads-retail-2775", "kpi")}
                    data-native-key="leads-retail-2775"
                  >
                    <div
                      className={ui.className("leads-retail-2776", "v")}
                      data-native-key="leads-retail-2776"
                    >
                      {ui.text("leads-retail-2777", "10")}
                    </div>
                    <div
                      className={ui.className("leads-retail-2778", "l")}
                      data-native-key="leads-retail-2778"
                    >
                      {ui.text("leads-retail-2779", "Open retail leads")}
                    </div>
                    <div
                      className={ui.className("leads-retail-2780", "s")}
                      data-native-key="leads-retail-2780"
                    >
                      {ui.text("leads-retail-2781", "18 total · 8 supplying")}
                    </div>
                  </div>
                  <div
                    className={ui.className("leads-retail-2782", "kpi good")}
                    data-native-key="leads-retail-2782"
                  >
                    <div
                      className={ui.className("leads-retail-2783", "v")}
                      data-native-key="leads-retail-2783"
                    >
                      {ui.text("leads-retail-2784", "1")}
                    </div>
                    <div
                      className={ui.className("leads-retail-2785", "l")}
                      data-native-key="leads-retail-2785"
                    >
                      {ui.text("leads-retail-2786", "High priority")}
                    </div>
                    <div
                      className={ui.className("leads-retail-2787", "s")}
                      data-native-key="leads-retail-2787"
                    >
                      {ui.text("leads-retail-2788", "score ≥ 70 · 1 medium · 8 low")}
                    </div>
                  </div>
                  <div
                    className={ui.className("leads-retail-2789", "kpi alert")}
                    data-native-key="leads-retail-2789"
                  >
                    <div
                      className={ui.className("leads-retail-2790", "v")}
                      data-native-key="leads-retail-2790"
                    >
                      {ui.text("leads-retail-2791", "1")}
                    </div>
                    <div
                      className={ui.className("leads-retail-2792", "l")}
                      data-native-key="leads-retail-2792"
                    >
                      {ui.text("leads-retail-2793", "Follow-ups due")}
                    </div>
                    <div
                      className={ui.className("leads-retail-2794", "s")}
                      data-native-key="leads-retail-2794"
                    >
                      {ui.text("leads-retail-2795", "1 overdue · 0 today")}
                    </div>
                  </div>
                  <div
                    className={ui.className("leads-retail-2796", "kpi")}
                    data-native-key="leads-retail-2796"
                  >
                    <div
                      className={ui.className("leads-retail-2797", "v")}
                      data-native-key="leads-retail-2797"
                    >
                      {ui.text("leads-retail-2798", "3,642")}
                    </div>
                    <div
                      className={ui.className("leads-retail-2799", "l")}
                      data-native-key="leads-retail-2799"
                    >
                      {ui.text("leads-retail-2800", "Pipeline · cylinders / month")}
                    </div>
                    <div
                      className={ui.className("leads-retail-2801", "s")}
                      data-native-key="leads-retail-2801"
                    >
                      {ui.text("leads-retail-2802", "deal value ₹13.91 Cr / year")}
                    </div>
                  </div>
                  <div
                    className={ui.className("leads-retail-2803", "kpi good")}
                    data-native-key="leads-retail-2803"
                  >
                    <div
                      className={ui.className("leads-retail-2804", "v")}
                      data-native-key="leads-retail-2804"
                    >
                      {ui.text("leads-retail-2805", "₹1.16 Cr")}
                    </div>
                    <div
                      className={ui.className("leads-retail-2806", "l")}
                      data-native-key="leads-retail-2806"
                    >
                      {ui.text("leads-retail-2807", "Pipeline · deal value / month")}
                    </div>
                    <div
                      className={ui.className("leads-retail-2808", "s")}
                      data-native-key="leads-retail-2808"
                    >
                      {ui.text("leads-retail-2809", "at our price list")}
                    </div>
                  </div>
                  <div
                    className={ui.className("leads-retail-2810", "kpi")}
                    data-native-key="leads-retail-2810"
                  >
                    <div
                      className={ui.className("leads-retail-2811", "v")}
                      data-native-key="leads-retail-2811"
                    >
                      {ui.text("leads-retail-2812", "238")}
                    </div>
                    <div
                      className={ui.className("leads-retail-2813", "l")}
                      data-native-key="leads-retail-2813"
                    >
                      {ui.text("leads-retail-2814", "Supplying · cylinders / month")}
                    </div>
                    <div
                      className={ui.className("leads-retail-2815", "s")}
                      data-native-key="leads-retail-2815"
                    >
                      {ui.text("leads-retail-2816", "deal value ₹5.32 L / month")}
                    </div>
                  </div>
                </div>
                <div
                  className={ui.className("leads-retail-2817", "toolbar")}
                  data-native-key="leads-retail-2817"
                >
                  <div
                    className={ui.className("leads-retail-2818", "grow")}
                    data-native-key="leads-retail-2818"
                  >
                    <input
                      className={ui.className("leads-retail-2819", "input")}
                      data-f={"q"}
                      placeholder={"Search customer, area, brand, vendor, contact…"}
                      data-native-key="leads-retail-2819"
                      value={ui.value("leads-retail-2819", "")}
                      onChange={(event) => ui.change("leads-retail-2819", event.target.value, event)}
                    />
                  </div>
                  <select
                    className={ui.className("leads-retail-2820", "select")}
                    data-f={"stage"}
                    style={{ width: "150px" }}
                    data-native-key="leads-retail-2820"
                    value={ui.value("leads-retail-2820", "")}
                    onChange={(event) => ui.change("leads-retail-2820", event.target.value, event)}
                  >
                    <option data-native-key="leads-retail-2821">
                      {ui.text("leads-retail-2822", "All stages")}
                    </option>
                    <option data-native-key="leads-retail-2823">{ui.text("leads-retail-2824", "New")}</option>
                    <option data-native-key="leads-retail-2825">
                      {ui.text("leads-retail-2826", "Contacted")}
                    </option>
                    <option data-native-key="leads-retail-2827">
                      {ui.text("leads-retail-2828", "Qualified")}
                    </option>
                    <option data-native-key="leads-retail-2829">
                      {ui.text("leads-retail-2830", "Site Survey")}
                    </option>
                    <option data-native-key="leads-retail-2831">
                      {ui.text("leads-retail-2832", "Proposal Sent")}
                    </option>
                    <option data-native-key="leads-retail-2833">
                      {ui.text("leads-retail-2834", "Negotiation")}
                    </option>
                    <option data-native-key="leads-retail-2835">
                      {ui.text("leads-retail-2836", "On Hold")}
                    </option>
                    <option data-native-key="leads-retail-2837">{ui.text("leads-retail-2838", "Won")}</option>
                    <option data-native-key="leads-retail-2839">
                      {ui.text("leads-retail-2840", "Lost")}
                    </option>
                  </select>
                  <select
                    className={ui.className("leads-retail-2841", "select")}
                    data-f={"prio"}
                    style={{ width: "140px" }}
                    data-native-key="leads-retail-2841"
                    value={ui.value("leads-retail-2841", "")}
                    onChange={(event) => ui.change("leads-retail-2841", event.target.value, event)}
                  >
                    <option data-native-key="leads-retail-2842">
                      {ui.text("leads-retail-2843", "All priorities")}
                    </option>
                    <option data-native-key="leads-retail-2844">
                      {ui.text("leads-retail-2845", "High")}
                    </option>
                    <option data-native-key="leads-retail-2846">
                      {ui.text("leads-retail-2847", "Medium")}
                    </option>
                    <option data-native-key="leads-retail-2848">{ui.text("leads-retail-2849", "Low")}</option>
                  </select>
                  <select
                    className={ui.className("leads-retail-2850", "select")}
                    data-f={"owner"}
                    style={{ width: "190px" }}
                    data-native-key="leads-retail-2850"
                    value={ui.value("leads-retail-2850", "")}
                    onChange={(event) => ui.change("leads-retail-2850", event.target.value, event)}
                  >
                    <option data-native-key="leads-retail-2851">
                      {ui.text("leads-retail-2852", "All sales engineers")}
                    </option>
                    <option data-native-key="leads-retail-2853">
                      {ui.text("leads-retail-2854", "Akshay")}
                    </option>
                    <option data-native-key="leads-retail-2855">
                      {ui.text("leads-retail-2856", "Amit Patil")}
                    </option>
                    <option data-native-key="leads-retail-2857">
                      {ui.text("leads-retail-2858", "Anil")}
                    </option>
                    <option data-native-key="leads-retail-2859">
                      {ui.text("leads-retail-2860", "Bijay Nayak")}
                    </option>
                    <option data-native-key="leads-retail-2861">
                      {ui.text("leads-retail-2862", "Dhiraj")}
                    </option>
                    <option data-native-key="leads-retail-2863">
                      {ui.text("leads-retail-2864", "Naveen Kumar S")}
                    </option>
                    <option data-native-key="leads-retail-2865">
                      {ui.text("leads-retail-2866", "Ravi Kumar")}
                    </option>
                    <option data-native-key="leads-retail-2867">
                      {ui.text("leads-retail-2868", "Ravi Teja")}
                    </option>
                    <option data-native-key="leads-retail-2869">
                      {ui.text("leads-retail-2870", "Sneha Verma")}
                    </option>
                  </select>
                  <select
                    className={ui.className("leads-retail-2871", "select v12role")}
                    style={{ width: "200px" }}
                    title={"Demo only — margin figures are shown to Admin only"}
                    data-native-key="leads-retail-2871"
                    value={ui.value("leads-retail-2871", "se")}
                    onChange={(event) => ui.change("leads-retail-2871", event.target.value, event)}
                  >
                    <option data-native-key="leads-retail-2872">
                      {ui.text("leads-retail-2873", "Viewing as Sales engineer")}
                    </option>
                    <option data-native-key="leads-retail-2874">
                      {ui.text("leads-retail-2875", "Viewing as Admin")}
                    </option>
                  </select>
                  <span
                    className={ui.className("leads-retail-2876", "muted v12cnt")}
                    style={{ marginLeft: "auto" }}
                    data-native-key="leads-retail-2876"
                  >
                    {ui.text("leads-retail-2877", "18 of 18")}
                  </span>
                  <button
                    className={ui.className("leads-retail-2878", "btn primary")}
                    data-a={"new"}
                    type={"button"}
                    data-native-key="leads-retail-2878"
                    onClick={(event) => ui.activate("leads-retail-2878", event)}
                  >
                    {ui.text("leads-retail-2879", "+ New retail lead")}
                  </button>
                </div>
                <div
                  className={ui.className("leads-retail-2880", "v12note note")}
                  style={{ margin: "0 0 8px" }}
                  data-native-key="leads-retail-2880"
                >
                  {ui.text("leads-retail-2881", "Sorted by ")}
                  <b data-native-key="leads-retail-2882">{ui.text("leads-retail-2883", "Score")}</b>
                  {ui.text(
                    "leads-retail-2884",
                    ", high to low / Z to A. Click any column heading to sort; click again to reverse.",
                  )}
                </div>
                <div
                  className={ui.className("leads-retail-2885", "tablewrap")}
                  data-native-key="leads-retail-2885"
                >
                  <table style={{ minWidth: "1180px" }} data-native-key="leads-retail-2886">
                    <thead data-native-key="leads-retail-2887">
                      <tr
                        data-native-key="leads-retail-2888"
                        onClick={(event) => ui.activate("leads-retail-2888", event)}
                      >
                        <th
                          className={ui.className("leads-retail-2889", "sno")}
                          data-native-key="leads-retail-2889"
                          onClick={(event) => ui.activate("leads-retail-2889", event)}
                        >
                          {ui.text("leads-retail-2890", "S.No")}
                        </th>
                        <th
                          className={ui.className("leads-retail-2891", "v12s")}
                          tabIndex={"0"}
                          data-c={"0"}
                          title={"Sort by Customer"}
                          aria-sort={"none"}
                          data-native-key="leads-retail-2891"
                          onClick={(event) => ui.activate("leads-retail-2891", event)}
                        >
                          {ui.text("leads-retail-2892", "Customer")}
                          <span
                            className={ui.className("leads-retail-2893", "v12a")}
                            aria-hidden={"true"}
                            data-native-key="leads-retail-2893"
                          >
                            {ui.text("leads-retail-2894", "▾")}
                          </span>
                        </th>
                        <th
                          className={ui.className("leads-retail-2895", "v12s")}
                          tabIndex={"0"}
                          data-c={"1"}
                          title={"Sort by Area"}
                          aria-sort={"none"}
                          data-native-key="leads-retail-2895"
                          onClick={(event) => ui.activate("leads-retail-2895", event)}
                        >
                          {ui.text("leads-retail-2896", "Area")}
                          <span
                            className={ui.className("leads-retail-2897", "v12a")}
                            aria-hidden={"true"}
                            data-native-key="leads-retail-2897"
                          >
                            {ui.text("leads-retail-2898", "▾")}
                          </span>
                        </th>
                        <th
                          className={ui.className("leads-retail-2899", "v12s")}
                          tabIndex={"0"}
                          data-c={"2"}
                          title={"Sort by Business"}
                          aria-sort={"none"}
                          data-native-key="leads-retail-2899"
                          onClick={(event) => ui.activate("leads-retail-2899", event)}
                        >
                          {ui.text("leads-retail-2900", "Business")}
                          <span
                            className={ui.className("leads-retail-2901", "v12a")}
                            aria-hidden={"true"}
                            data-native-key="leads-retail-2901"
                          >
                            {ui.text("leads-retail-2902", "▾")}
                          </span>
                        </th>
                        <th
                          className={ui.className("leads-retail-2903", "v12s r")}
                          tabIndex={"0"}
                          data-c={"3"}
                          title={"Sort by Cylinders / month"}
                          aria-sort={"none"}
                          data-native-key="leads-retail-2903"
                          onClick={(event) => ui.activate("leads-retail-2903", event)}
                        >
                          {ui.text("leads-retail-2904", "Cylinders / month")}
                          <span
                            className={ui.className("leads-retail-2905", "v12a")}
                            aria-hidden={"true"}
                            data-native-key="leads-retail-2905"
                          >
                            {ui.text("leads-retail-2906", "▾")}
                          </span>
                        </th>
                        <th
                          className={ui.className("leads-retail-2907", "v12s")}
                          tabIndex={"0"}
                          data-c={"4"}
                          title={"Sort by Existing brand · vendor"}
                          aria-sort={"none"}
                          data-native-key="leads-retail-2907"
                          onClick={(event) => ui.activate("leads-retail-2907", event)}
                        >
                          {ui.text("leads-retail-2908", "Existing brand · vendor")}
                          <span
                            className={ui.className("leads-retail-2909", "v12a")}
                            aria-hidden={"true"}
                            data-native-key="leads-retail-2909"
                          >
                            {ui.text("leads-retail-2910", "▾")}
                          </span>
                        </th>
                        <th
                          className={ui.className("leads-retail-2911", "v12s r")}
                          tabIndex={"0"}
                          data-c={"5"}
                          title={"Sort by Deal value ₹/yr"}
                          aria-sort={"none"}
                          data-native-key="leads-retail-2911"
                          onClick={(event) => ui.activate("leads-retail-2911", event)}
                        >
                          {ui.text("leads-retail-2912", "Deal value ₹/yr")}
                          <span
                            className={ui.className("leads-retail-2913", "v12a")}
                            aria-hidden={"true"}
                            data-native-key="leads-retail-2913"
                          >
                            {ui.text("leads-retail-2914", "▾")}
                          </span>
                        </th>
                        <th
                          className={ui.className("leads-retail-2915", "v12s r sorted")}
                          tabIndex={"0"}
                          data-c={"6"}
                          title={"Sort by Score"}
                          aria-sort={"descending"}
                          data-native-key="leads-retail-2915"
                          onClick={(event) => ui.activate("leads-retail-2915", event)}
                        >
                          {ui.text("leads-retail-2916", "Score")}
                          <span
                            className={ui.className("leads-retail-2917", "v12a")}
                            aria-hidden={"true"}
                            data-native-key="leads-retail-2917"
                          >
                            {ui.text("leads-retail-2918", "▾")}
                          </span>
                        </th>
                        <th
                          className={ui.className("leads-retail-2919", "v12s")}
                          tabIndex={"0"}
                          data-c={"7"}
                          title={"Sort by Stage"}
                          aria-sort={"none"}
                          data-native-key="leads-retail-2919"
                          onClick={(event) => ui.activate("leads-retail-2919", event)}
                        >
                          {ui.text("leads-retail-2920", "Stage")}
                          <span
                            className={ui.className("leads-retail-2921", "v12a")}
                            aria-hidden={"true"}
                            data-native-key="leads-retail-2921"
                          >
                            {ui.text("leads-retail-2922", "▾")}
                          </span>
                        </th>
                        <th
                          className={ui.className("leads-retail-2923", "v12s")}
                          tabIndex={"0"}
                          data-c={"8"}
                          title={"Sort by Follow-up"}
                          aria-sort={"none"}
                          data-native-key="leads-retail-2923"
                          onClick={(event) => ui.activate("leads-retail-2923", event)}
                        >
                          {ui.text("leads-retail-2924", "Follow-up")}
                          <span
                            className={ui.className("leads-retail-2925", "v12a")}
                            aria-hidden={"true"}
                            data-native-key="leads-retail-2925"
                          >
                            {ui.text("leads-retail-2926", "▾")}
                          </span>
                        </th>
                        <th
                          className={ui.className("leads-retail-2927", "v12s")}
                          tabIndex={"0"}
                          data-c={"9"}
                          title={"Sort by Owner"}
                          aria-sort={"none"}
                          data-native-key="leads-retail-2927"
                          onClick={(event) => ui.activate("leads-retail-2927", event)}
                        >
                          {ui.text("leads-retail-2928", "Owner")}
                          <span
                            className={ui.className("leads-retail-2929", "v12a")}
                            aria-hidden={"true"}
                            data-native-key="leads-retail-2929"
                          >
                            {ui.text("leads-retail-2930", "▾")}
                          </span>
                        </th>
                      </tr>
                    </thead>
                    <tbody data-native-key="leads-retail-2931">
                      {ui.rows(
                        "leads-retail-2931",
                        <>
                          {ui.visible("leads-retail-2932") && (
                            <tr
                              data-lid={"L-0543"}
                              data-native-key="leads-retail-2932"
                              onClick={(event) => ui.activate("leads-retail-2932", event)}
                            >
                              <td
                                className={ui.className("leads-retail-2933", "sno")}
                                data-native-key="leads-retail-2933"
                              ></td>
                              <td data-native-key="leads-retail-2934">
                                <span
                                  className={ui.className("leads-retail-2935", "co")}
                                  data-id={"L-0543"}
                                  role={"link"}
                                  tabIndex={"0"}
                                  data-native-key="leads-retail-2935"
                                  onClick={(event) => ui.activate("leads-retail-2935", event)}
                                >
                                  {ui.text("leads-retail-2936", "Sunrise Hospitals – central kitchen")}
                                </span>
                                <span
                                  className={ui.className("leads-retail-2937", "sub mono")}
                                  data-native-key="leads-retail-2937"
                                >
                                  {ui.text("leads-retail-2938", "L-0543")}
                                </span>
                              </td>
                              <td data-native-key="leads-retail-2939">
                                {ui.text("leads-retail-2940", "Gachibowli")}
                                <span
                                  className={ui.className("leads-retail-2941", "sub")}
                                  data-native-key="leads-retail-2941"
                                >
                                  {ui.text("leads-retail-2942", "Telangana")}
                                </span>
                              </td>
                              <td data-native-key="leads-retail-2943">
                                {ui.text("leads-retail-2944", "Hospital")}
                              </td>
                              <td
                                className={ui.className("leads-retail-2945", "r")}
                                data-native-key="leads-retail-2945"
                              >
                                <b
                                  className={ui.className("leads-retail-2946", "num")}
                                  data-native-key="leads-retail-2946"
                                >
                                  {ui.text("leads-retail-2947", "1,700")}
                                </b>
                                <span
                                  className={ui.className("leads-retail-2948", "lines sub")}
                                  data-native-key="leads-retail-2948"
                                >
                                  {ui.text("leads-retail-2949", "47.5 kg × 1,200")}
                                  <br data-native-key="leads-retail-2950" />
                                  {ui.text("leads-retail-2951", "19 kg × 500")}
                                </span>
                              </td>
                              <td data-native-key="leads-retail-2952">
                                {ui.text("leads-retail-2953", "Bharat · HP")}
                                <span
                                  className={ui.className("leads-retail-2954", "sub")}
                                  data-native-key="leads-retail-2954"
                                >
                                  {ui.text("leads-retail-2955", "Vijaya Bharat Gas")}
                                </span>
                              </td>
                              <td
                                className={ui.className("leads-retail-2956", "r num")}
                                data-native-key="leads-retail-2956"
                              >
                                {ui.text("leads-retail-2957", "₹7.05 Cr")}
                                <span
                                  className={ui.className("leads-retail-2958", "sub")}
                                  data-native-key="leads-retail-2958"
                                >
                                  {ui.text("leads-retail-2959", "₹58.73 L / month")}
                                </span>
                              </td>
                              <td
                                className={ui.className("leads-retail-2960", "r num")}
                                data-native-key="leads-retail-2960"
                              >
                                <b data-native-key="leads-retail-2961">
                                  {ui.text("leads-retail-2962", "91")}
                                </b>
                                <span
                                  className={ui.className("leads-retail-2963", "scoreb")}
                                  data-native-key="leads-retail-2963"
                                >
                                  <i style={{ width: "91%" }} data-native-key="leads-retail-2964"></i>
                                </span>
                                <br data-native-key="leads-retail-2965" />
                                <span
                                  className={ui.className("leads-retail-2966", "pill hot")}
                                  data-native-key="leads-retail-2966"
                                >
                                  {ui.text("leads-retail-2967", "High")}
                                </span>
                              </td>
                              <td
                                className={ui.className("leads-retail-2968", "nowrap")}
                                data-native-key="leads-retail-2968"
                              >
                                <span
                                  className={ui.className("leads-retail-2969", "pill stage")}
                                  data-native-key="leads-retail-2969"
                                >
                                  {ui.text("leads-retail-2970", "Negotiation")}
                                </span>
                              </td>
                              <td
                                className={ui.className("leads-retail-2971", "nowrap")}
                                data-native-key="leads-retail-2971"
                              >
                                {ui.text("leads-retail-2972", "04-Dec-2026")}
                              </td>
                              <td data-native-key="leads-retail-2973">
                                {ui.text("leads-retail-2974", "Akshay")}
                              </td>
                            </tr>
                          )}
                          {ui.visible("leads-retail-2975") && (
                            <tr
                              data-lid={"L-0542"}
                              data-native-key="leads-retail-2975"
                              onClick={(event) => ui.activate("leads-retail-2975", event)}
                            >
                              <td
                                className={ui.className("leads-retail-2976", "sno")}
                                data-native-key="leads-retail-2976"
                              ></td>
                              <td data-native-key="leads-retail-2977">
                                <span
                                  className={ui.className("leads-retail-2978", "co")}
                                  data-id={"L-0542"}
                                  role={"link"}
                                  tabIndex={"0"}
                                  data-native-key="leads-retail-2978"
                                  onClick={(event) => ui.activate("leads-retail-2978", event)}
                                >
                                  {ui.text("leads-retail-2979", "Annapurna Caterers")}
                                </span>
                                <span
                                  className={ui.className("leads-retail-2980", "sub mono")}
                                  data-native-key="leads-retail-2980"
                                >
                                  {ui.text("leads-retail-2981", "L-0542")}
                                </span>
                              </td>
                              <td data-native-key="leads-retail-2982">
                                {ui.text("leads-retail-2983", "Begumpet")}
                                <span
                                  className={ui.className("leads-retail-2984", "sub")}
                                  data-native-key="leads-retail-2984"
                                >
                                  {ui.text("leads-retail-2985", "Telangana")}
                                </span>
                              </td>
                              <td data-native-key="leads-retail-2986">
                                {ui.text("leads-retail-2987", "Caterer")}
                              </td>
                              <td
                                className={ui.className("leads-retail-2988", "r")}
                                data-native-key="leads-retail-2988"
                              >
                                <b
                                  className={ui.className("leads-retail-2989", "num")}
                                  data-native-key="leads-retail-2989"
                                >
                                  {ui.text("leads-retail-2990", "800")}
                                </b>
                                <span
                                  className={ui.className("leads-retail-2991", "lines sub")}
                                  data-native-key="leads-retail-2991"
                                >
                                  {ui.text("leads-retail-2992", "47.5 kg × 800")}
                                </span>
                              </td>
                              <td data-native-key="leads-retail-2993">
                                {ui.text("leads-retail-2994", "Indane")}
                                <span
                                  className={ui.className("leads-retail-2995", "sub")}
                                  data-native-key="leads-retail-2995"
                                >
                                  {ui.text("leads-retail-2996", "Lakshmi Indane Services")}
                                </span>
                              </td>
                              <td
                                className={ui.className("leads-retail-2997", "r num")}
                                data-native-key="leads-retail-2997"
                              >
                                {ui.text("leads-retail-2998", "₹4.02 Cr")}
                                <span
                                  className={ui.className("leads-retail-2999", "sub")}
                                  data-native-key="leads-retail-2999"
                                >
                                  {ui.text("leads-retail-3000", "₹33.52 L / month")}
                                </span>
                              </td>
                              <td
                                className={ui.className("leads-retail-3001", "r num")}
                                data-native-key="leads-retail-3001"
                              >
                                <b data-native-key="leads-retail-3002">
                                  {ui.text("leads-retail-3003", "50")}
                                </b>
                                <span
                                  className={ui.className("leads-retail-3004", "scoreb")}
                                  data-native-key="leads-retail-3004"
                                >
                                  <i style={{ width: "50%" }} data-native-key="leads-retail-3005"></i>
                                </span>
                                <br data-native-key="leads-retail-3006" />
                                <span
                                  className={ui.className("leads-retail-3007", "pill warm")}
                                  data-native-key="leads-retail-3007"
                                >
                                  {ui.text("leads-retail-3008", "Medium")}
                                </span>
                              </td>
                              <td
                                className={ui.className("leads-retail-3009", "nowrap")}
                                data-native-key="leads-retail-3009"
                              >
                                <span
                                  className={ui.className("leads-retail-3010", "pill stage")}
                                  data-native-key="leads-retail-3010"
                                >
                                  {ui.text("leads-retail-3011", "Proposal Sent")}
                                </span>
                              </td>
                              <td
                                className={ui.className("leads-retail-3012", "nowrap")}
                                data-native-key="leads-retail-3012"
                              >
                                {ui.text("leads-retail-3013", "05-Dec-2026")}
                              </td>
                              <td data-native-key="leads-retail-3014">
                                {ui.text("leads-retail-3015", "Sneha Verma")}
                              </td>
                            </tr>
                          )}
                          {ui.visible("leads-retail-3016") && (
                            <tr
                              data-lid={"L-0544"}
                              data-native-key="leads-retail-3016"
                              onClick={(event) => ui.activate("leads-retail-3016", event)}
                            >
                              <td
                                className={ui.className("leads-retail-3017", "sno")}
                                data-native-key="leads-retail-3017"
                              ></td>
                              <td data-native-key="leads-retail-3018">
                                <span
                                  className={ui.className("leads-retail-3019", "co")}
                                  data-id={"L-0544"}
                                  role={"link"}
                                  tabIndex={"0"}
                                  data-native-key="leads-retail-3019"
                                  onClick={(event) => ui.activate("leads-retail-3019", event)}
                                >
                                  {ui.text("leads-retail-3020", "Hyderabad Food Court Co.")}
                                </span>
                                <span
                                  className={ui.className("leads-retail-3021", "sub mono")}
                                  data-native-key="leads-retail-3021"
                                >
                                  {ui.text("leads-retail-3022", "L-0544")}
                                </span>
                              </td>
                              <td data-native-key="leads-retail-3023">
                                {ui.text("leads-retail-3024", "Hitec City")}
                                <span
                                  className={ui.className("leads-retail-3025", "sub")}
                                  data-native-key="leads-retail-3025"
                                >
                                  {ui.text("leads-retail-3026", "Telangana")}
                                </span>
                              </td>
                              <td data-native-key="leads-retail-3027">
                                {ui.text("leads-retail-3028", "Restaurant")}
                              </td>
                              <td
                                className={ui.className("leads-retail-3029", "r")}
                                data-native-key="leads-retail-3029"
                              >
                                <b
                                  className={ui.className("leads-retail-3030", "num")}
                                  data-native-key="leads-retail-3030"
                                >
                                  {ui.text("leads-retail-3031", "1,020")}
                                </b>
                                <span
                                  className={ui.className("leads-retail-3032", "lines sub")}
                                  data-native-key="leads-retail-3032"
                                >
                                  {ui.text("leads-retail-3033", "19 kg × 900")}
                                  <br data-native-key="leads-retail-3034" />
                                  {ui.text("leads-retail-3035", "47.5 kg × 120")}
                                </span>
                              </td>
                              <td data-native-key="leads-retail-3036">
                                {ui.text("leads-retail-3037", "Go Gas · Local refiller")}
                                <span
                                  className={ui.className("leads-retail-3038", "sub")}
                                  data-native-key="leads-retail-3038"
                                >
                                  {ui.text("leads-retail-3039", "Go Gas point, LB Nagar")}
                                </span>
                              </td>
                              <td
                                className={ui.className("leads-retail-3040", "r num")}
                                data-native-key="leads-retail-3040"
                              >
                                {ui.text("leads-retail-3041", "₹2.43 Cr")}
                                <span
                                  className={ui.className("leads-retail-3042", "sub")}
                                  data-native-key="leads-retail-3042"
                                >
                                  {ui.text("leads-retail-3043", "₹20.24 L / month")}
                                </span>
                              </td>
                              <td
                                className={ui.className("leads-retail-3044", "r num")}
                                data-native-key="leads-retail-3044"
                              >
                                <b data-native-key="leads-retail-3045">
                                  {ui.text("leads-retail-3046", "30")}
                                </b>
                                <span
                                  className={ui.className("leads-retail-3047", "scoreb")}
                                  data-native-key="leads-retail-3047"
                                >
                                  <i style={{ width: "30%" }} data-native-key="leads-retail-3048"></i>
                                </span>
                                <br data-native-key="leads-retail-3049" />
                                <span
                                  className={ui.className("leads-retail-3050", "pill cold")}
                                  data-native-key="leads-retail-3050"
                                >
                                  {ui.text("leads-retail-3051", "Low")}
                                </span>
                              </td>
                              <td
                                className={ui.className("leads-retail-3052", "nowrap")}
                                data-native-key="leads-retail-3052"
                              >
                                <span
                                  className={ui.className("leads-retail-3053", "pill stage")}
                                  data-native-key="leads-retail-3053"
                                >
                                  {ui.text("leads-retail-3054", "Qualified")}
                                </span>
                              </td>
                              <td
                                className={ui.className("leads-retail-3055", "nowrap")}
                                data-native-key="leads-retail-3055"
                              >
                                {ui.text("leads-retail-3056", "09-Dec-2026")}
                              </td>
                              <td data-native-key="leads-retail-3057">
                                {ui.text("leads-retail-3058", "Naveen Kumar S")}
                              </td>
                            </tr>
                          )}
                          {ui.visible("leads-retail-3059") && (
                            <tr
                              data-lid={"L-0452"}
                              data-native-key="leads-retail-3059"
                              onClick={(event) => ui.activate("leads-retail-3059", event)}
                            >
                              <td
                                className={ui.className("leads-retail-3060", "sno")}
                                data-native-key="leads-retail-3060"
                              ></td>
                              <td data-native-key="leads-retail-3061">
                                <span
                                  className={ui.className("leads-retail-3062", "co")}
                                  data-id={"L-0452"}
                                  role={"link"}
                                  tabIndex={"0"}
                                  data-native-key="leads-retail-3062"
                                  onClick={(event) => ui.activate("leads-retail-3062", event)}
                                >
                                  {ui.text("leads-retail-3063", "Hotel Minerva Grand")}
                                </span>
                                <span
                                  className={ui.className("leads-retail-3064", "sub mono")}
                                  data-native-key="leads-retail-3064"
                                >
                                  {ui.text("leads-retail-3065", "L-0452")}
                                </span>
                              </td>
                              <td data-native-key="leads-retail-3066">
                                {ui.text("leads-retail-3067", "Secunderabad")}
                                <span
                                  className={ui.className("leads-retail-3068", "sub")}
                                  data-native-key="leads-retail-3068"
                                >
                                  {ui.text("leads-retail-3069", "Telangana")}
                                </span>
                              </td>
                              <td data-native-key="leads-retail-3070">
                                {ui.text("leads-retail-3071", "Hotel")}
                              </td>
                              <td
                                className={ui.className("leads-retail-3072", "r")}
                                data-native-key="leads-retail-3072"
                              >
                                <b
                                  className={ui.className("leads-retail-3073", "num")}
                                  data-native-key="leads-retail-3073"
                                >
                                  {ui.text("leads-retail-3074", "46")}
                                </b>
                                <span
                                  className={ui.className("leads-retail-3075", "lines sub")}
                                  data-native-key="leads-retail-3075"
                                >
                                  {ui.text("leads-retail-3076", "19 kg × 40")}
                                  <br data-native-key="leads-retail-3077" />
                                  {ui.text("leads-retail-3078", "47.5 kg × 6")}
                                </span>
                              </td>
                              <td data-native-key="leads-retail-3079">
                                {ui.text("leads-retail-3080", "Indane · HP")}
                                <span
                                  className={ui.className("leads-retail-3081", "sub")}
                                  data-native-key="leads-retail-3081"
                                >
                                  {ui.text("leads-retail-3082", "Sri Sai Gas Agency")}
                                </span>
                              </td>
                              <td
                                className={ui.className("leads-retail-3083", "r num")}
                                data-native-key="leads-retail-3083"
                              >
                                {ui.text("leads-retail-3084", "₹11.13 L")}
                                <span
                                  className={ui.className("leads-retail-3085", "sub")}
                                  data-native-key="leads-retail-3085"
                                >
                                  {ui.text("leads-retail-3086", "₹92,740 / month")}
                                </span>
                              </td>
                              <td
                                className={ui.className("leads-retail-3087", "r num")}
                                data-native-key="leads-retail-3087"
                              >
                                <b data-native-key="leads-retail-3088">{ui.text("leads-retail-3089", "0")}</b>
                                <span
                                  className={ui.className("leads-retail-3090", "scoreb")}
                                  data-native-key="leads-retail-3090"
                                >
                                  <i style={{ width: "0%" }} data-native-key="leads-retail-3091"></i>
                                </span>
                                <br data-native-key="leads-retail-3092" />
                                <span
                                  className={ui.className("leads-retail-3093", "pill cold")}
                                  data-native-key="leads-retail-3093"
                                >
                                  {ui.text("leads-retail-3094", "Low")}
                                </span>
                              </td>
                              <td
                                className={ui.className("leads-retail-3095", "nowrap")}
                                data-native-key="leads-retail-3095"
                              >
                                <span
                                  className={ui.className("leads-retail-3096", "pill stage")}
                                  data-native-key="leads-retail-3096"
                                >
                                  {ui.text("leads-retail-3097", "Negotiation")}
                                </span>
                              </td>
                              <td
                                className={ui.className("leads-retail-3098", "nowrap")}
                                data-native-key="leads-retail-3098"
                              >
                                {ui.text("leads-retail-3099", "05-Dec-2026")}
                              </td>
                              <td data-native-key="leads-retail-3100">
                                {ui.text("leads-retail-3101", "Akshay")}
                              </td>
                            </tr>
                          )}
                          {ui.visible("leads-retail-3102") && (
                            <tr
                              data-lid={"L-0458"}
                              data-native-key="leads-retail-3102"
                              onClick={(event) => ui.activate("leads-retail-3102", event)}
                            >
                              <td
                                className={ui.className("leads-retail-3103", "sno")}
                                data-native-key="leads-retail-3103"
                              ></td>
                              <td data-native-key="leads-retail-3104">
                                <span
                                  className={ui.className("leads-retail-3105", "co")}
                                  data-id={"L-0458"}
                                  role={"link"}
                                  tabIndex={"0"}
                                  data-native-key="leads-retail-3105"
                                  onClick={(event) => ui.activate("leads-retail-3105", event)}
                                >
                                  {ui.text("leads-retail-3106", "Dwarka Tiffins")}
                                </span>
                                <span
                                  className={ui.className("leads-retail-3107", "sub mono")}
                                  data-native-key="leads-retail-3107"
                                >
                                  {ui.text("leads-retail-3108", "L-0458")}
                                </span>
                              </td>
                              <td data-native-key="leads-retail-3109">
                                {ui.text("leads-retail-3110", "Lakdi-ka-pul")}
                                <span
                                  className={ui.className("leads-retail-3111", "sub")}
                                  data-native-key="leads-retail-3111"
                                >
                                  {ui.text("leads-retail-3112", "Telangana")}
                                </span>
                              </td>
                              <td data-native-key="leads-retail-3113">
                                {ui.text("leads-retail-3114", "Tiffin centre")}
                              </td>
                              <td
                                className={ui.className("leads-retail-3115", "r")}
                                data-native-key="leads-retail-3115"
                              >
                                <b
                                  className={ui.className("leads-retail-3116", "num")}
                                  data-native-key="leads-retail-3116"
                                >
                                  {ui.text("leads-retail-3117", "12")}
                                </b>
                                <span
                                  className={ui.className("leads-retail-3118", "lines sub")}
                                  data-native-key="leads-retail-3118"
                                >
                                  {ui.text("leads-retail-3119", "19 kg × 12")}
                                </span>
                              </td>
                              <td data-native-key="leads-retail-3120">
                                {ui.text("leads-retail-3121", "HP")}
                                <span
                                  className={ui.className("leads-retail-3122", "sub")}
                                  data-native-key="leads-retail-3122"
                                >
                                  {ui.text("leads-retail-3123", "Lakshmi Indane Services")}
                                </span>
                              </td>
                              <td
                                className={ui.className("leads-retail-3124", "r num")}
                                data-native-key="leads-retail-3124"
                              >
                                {ui.text("leads-retail-3125", "₹2.43 L")}
                                <span
                                  className={ui.className("leads-retail-3126", "sub")}
                                  data-native-key="leads-retail-3126"
                                >
                                  {ui.text("leads-retail-3127", "₹20,280 / month")}
                                </span>
                              </td>
                              <td
                                className={ui.className("leads-retail-3128", "r num")}
                                data-native-key="leads-retail-3128"
                              >
                                <b data-native-key="leads-retail-3129">{ui.text("leads-retail-3130", "0")}</b>
                                <span
                                  className={ui.className("leads-retail-3131", "scoreb")}
                                  data-native-key="leads-retail-3131"
                                >
                                  <i style={{ width: "0%" }} data-native-key="leads-retail-3132"></i>
                                </span>
                                <br data-native-key="leads-retail-3133" />
                                <span
                                  className={ui.className("leads-retail-3134", "pill cold")}
                                  data-native-key="leads-retail-3134"
                                >
                                  {ui.text("leads-retail-3135", "Low")}
                                </span>
                              </td>
                              <td
                                className={ui.className("leads-retail-3136", "nowrap")}
                                data-native-key="leads-retail-3136"
                              >
                                <span
                                  className={ui.className("leads-retail-3137", "pill stage")}
                                  data-native-key="leads-retail-3137"
                                >
                                  {ui.text("leads-retail-3138", "Negotiation")}
                                </span>
                              </td>
                              <td
                                className={ui.className("leads-retail-3139", "nowrap due-over")}
                                data-native-key="leads-retail-3139"
                              >
                                {ui.text("leads-retail-3140", "28-Nov-2026")}
                                <span
                                  className={ui.className("leads-retail-3141", "sub")}
                                  data-native-key="leads-retail-3141"
                                >
                                  {ui.text("leads-retail-3142", "overdue")}
                                </span>
                              </td>
                              <td data-native-key="leads-retail-3143">
                                {ui.text("leads-retail-3144", "Sneha Verma")}
                              </td>
                            </tr>
                          )}
                          {ui.visible("leads-retail-3145") && (
                            <tr
                              data-lid={"L-0461"}
                              data-native-key="leads-retail-3145"
                              onClick={(event) => ui.activate("leads-retail-3145", event)}
                            >
                              <td
                                className={ui.className("leads-retail-3146", "sno")}
                                data-native-key="leads-retail-3146"
                              ></td>
                              <td data-native-key="leads-retail-3147">
                                <span
                                  className={ui.className("leads-retail-3148", "co")}
                                  data-id={"L-0461"}
                                  role={"link"}
                                  tabIndex={"0"}
                                  data-native-key="leads-retail-3148"
                                  onClick={(event) => ui.activate("leads-retail-3148", event)}
                                >
                                  {ui.text("leads-retail-3149", "Sangam Dhaba")}
                                </span>
                                <span
                                  className={ui.className("leads-retail-3150", "sub mono")}
                                  data-native-key="leads-retail-3150"
                                >
                                  {ui.text("leads-retail-3151", "L-0461")}
                                </span>
                              </td>
                              <td data-native-key="leads-retail-3152">
                                {ui.text("leads-retail-3153", "Nagole")}
                                <span
                                  className={ui.className("leads-retail-3154", "sub")}
                                  data-native-key="leads-retail-3154"
                                >
                                  {ui.text("leads-retail-3155", "Telangana")}
                                </span>
                              </td>
                              <td data-native-key="leads-retail-3156">
                                {ui.text("leads-retail-3157", "Dhaba")}
                              </td>
                              <td
                                className={ui.className("leads-retail-3158", "r")}
                                data-native-key="leads-retail-3158"
                              >
                                <b
                                  className={ui.className("leads-retail-3159", "num")}
                                  data-native-key="leads-retail-3159"
                                >
                                  {ui.text("leads-retail-3160", "10")}
                                </b>
                                <span
                                  className={ui.className("leads-retail-3161", "lines sub")}
                                  data-native-key="leads-retail-3161"
                                >
                                  {ui.text("leads-retail-3162", "47.5 kg × 10")}
                                </span>
                              </td>
                              <td data-native-key="leads-retail-3163">
                                {ui.text("leads-retail-3164", "Bharat")}
                                <span
                                  className={ui.className("leads-retail-3165", "sub")}
                                  data-native-key="leads-retail-3165"
                                >
                                  {ui.text("leads-retail-3166", "Vijaya Bharat Gas")}
                                </span>
                              </td>
                              <td
                                className={ui.className("leads-retail-3167", "r num")}
                                data-native-key="leads-retail-3167"
                              >
                                {ui.text("leads-retail-3168", "₹5.03 L")}
                                <span
                                  className={ui.className("leads-retail-3169", "sub")}
                                  data-native-key="leads-retail-3169"
                                >
                                  {ui.text("leads-retail-3170", "₹41,900 / month")}
                                </span>
                              </td>
                              <td
                                className={ui.className("leads-retail-3171", "r num")}
                                data-native-key="leads-retail-3171"
                              >
                                <b data-native-key="leads-retail-3172">{ui.text("leads-retail-3173", "0")}</b>
                                <span
                                  className={ui.className("leads-retail-3174", "scoreb")}
                                  data-native-key="leads-retail-3174"
                                >
                                  <i style={{ width: "0%" }} data-native-key="leads-retail-3175"></i>
                                </span>
                                <br data-native-key="leads-retail-3176" />
                                <span
                                  className={ui.className("leads-retail-3177", "pill cold")}
                                  data-native-key="leads-retail-3177"
                                >
                                  {ui.text("leads-retail-3178", "Low")}
                                </span>
                              </td>
                              <td
                                className={ui.className("leads-retail-3179", "nowrap")}
                                data-native-key="leads-retail-3179"
                              >
                                <span
                                  className={ui.className("leads-retail-3180", "pill stage")}
                                  data-native-key="leads-retail-3180"
                                >
                                  {ui.text("leads-retail-3181", "Contacted")}
                                </span>
                              </td>
                              <td
                                className={ui.className("leads-retail-3182", "nowrap")}
                                data-native-key="leads-retail-3182"
                              >
                                {ui.text("leads-retail-3183", "05-Dec-2026")}
                              </td>
                              <td data-native-key="leads-retail-3184">
                                {ui.text("leads-retail-3185", "Sneha Verma")}
                              </td>
                            </tr>
                          )}
                          {ui.visible("leads-retail-3186") && (
                            <tr
                              data-lid={"L-0463"}
                              data-native-key="leads-retail-3186"
                              onClick={(event) => ui.activate("leads-retail-3186", event)}
                            >
                              <td
                                className={ui.className("leads-retail-3187", "sno")}
                                data-native-key="leads-retail-3187"
                              ></td>
                              <td data-native-key="leads-retail-3188">
                                <span
                                  className={ui.className("leads-retail-3189", "co")}
                                  data-id={"L-0463"}
                                  role={"link"}
                                  tabIndex={"0"}
                                  data-native-key="leads-retail-3189"
                                  onClick={(event) => ui.activate("leads-retail-3189", event)}
                                >
                                  {ui.text("leads-retail-3190", "Khadyam Tiffins")}
                                </span>
                                <span
                                  className={ui.className("leads-retail-3191", "sub mono")}
                                  data-native-key="leads-retail-3191"
                                >
                                  {ui.text("leads-retail-3192", "L-0463")}
                                </span>
                              </td>
                              <td data-native-key="leads-retail-3193">
                                {ui.text("leads-retail-3194", "Uppal")}
                                <span
                                  className={ui.className("leads-retail-3195", "sub")}
                                  data-native-key="leads-retail-3195"
                                >
                                  {ui.text("leads-retail-3196", "Telangana")}
                                </span>
                              </td>
                              <td data-native-key="leads-retail-3197">
                                {ui.text("leads-retail-3198", "Tiffin centre")}
                              </td>
                              <td
                                className={ui.className("leads-retail-3199", "r")}
                                data-native-key="leads-retail-3199"
                              >
                                <b
                                  className={ui.className("leads-retail-3200", "num")}
                                  data-native-key="leads-retail-3200"
                                >
                                  {ui.text("leads-retail-3201", "8")}
                                </b>
                                <span
                                  className={ui.className("leads-retail-3202", "lines sub")}
                                  data-native-key="leads-retail-3202"
                                >
                                  {ui.text("leads-retail-3203", "19 kg × 8")}
                                </span>
                              </td>
                              <td data-native-key="leads-retail-3204">
                                {ui.text("leads-retail-3205", "Super Gas")}
                                <span
                                  className={ui.className("leads-retail-3206", "sub")}
                                  data-native-key="leads-retail-3206"
                                >
                                  {ui.text("leads-retail-3207", "Super Gas depot, Uppal")}
                                </span>
                              </td>
                              <td
                                className={ui.className("leads-retail-3208", "r num")}
                                data-native-key="leads-retail-3208"
                              >
                                {ui.text("leads-retail-3209", "₹1.62 L")}
                                <span
                                  className={ui.className("leads-retail-3210", "sub")}
                                  data-native-key="leads-retail-3210"
                                >
                                  {ui.text("leads-retail-3211", "₹13,520 / month")}
                                </span>
                              </td>
                              <td
                                className={ui.className("leads-retail-3212", "r num")}
                                data-native-key="leads-retail-3212"
                              >
                                <b data-native-key="leads-retail-3213">{ui.text("leads-retail-3214", "0")}</b>
                                <span
                                  className={ui.className("leads-retail-3215", "scoreb")}
                                  data-native-key="leads-retail-3215"
                                >
                                  <i style={{ width: "0%" }} data-native-key="leads-retail-3216"></i>
                                </span>
                                <br data-native-key="leads-retail-3217" />
                                <span
                                  className={ui.className("leads-retail-3218", "pill cold")}
                                  data-native-key="leads-retail-3218"
                                >
                                  {ui.text("leads-retail-3219", "Low")}
                                </span>
                              </td>
                              <td
                                className={ui.className("leads-retail-3220", "nowrap")}
                                data-native-key="leads-retail-3220"
                              >
                                <span
                                  className={ui.className("leads-retail-3221", "pill stage")}
                                  data-native-key="leads-retail-3221"
                                >
                                  {ui.text("leads-retail-3222", "Qualified")}
                                </span>
                              </td>
                              <td
                                className={ui.className("leads-retail-3223", "nowrap")}
                                data-native-key="leads-retail-3223"
                              >
                                {ui.text("leads-retail-3224", "10-Dec-2026")}
                              </td>
                              <td data-native-key="leads-retail-3225">
                                {ui.text("leads-retail-3226", "Sneha Verma")}
                              </td>
                            </tr>
                          )}
                          {ui.visible("leads-retail-3227") && (
                            <tr
                              data-lid={"L-0449"}
                              data-native-key="leads-retail-3227"
                              onClick={(event) => ui.activate("leads-retail-3227", event)}
                            >
                              <td
                                className={ui.className("leads-retail-3228", "sno")}
                                data-native-key="leads-retail-3228"
                              ></td>
                              <td data-native-key="leads-retail-3229">
                                <span
                                  className={ui.className("leads-retail-3230", "co")}
                                  data-id={"L-0449"}
                                  role={"link"}
                                  tabIndex={"0"}
                                  data-native-key="leads-retail-3230"
                                  onClick={(event) => ui.activate("leads-retail-3230", event)}
                                >
                                  {ui.text("leads-retail-3231", "Maryadha Ramana")}
                                </span>
                                <span
                                  className={ui.className("leads-retail-3232", "sub mono")}
                                  data-native-key="leads-retail-3232"
                                >
                                  {ui.text("leads-retail-3233", "L-0449")}
                                </span>
                              </td>
                              <td data-native-key="leads-retail-3234">
                                {ui.text("leads-retail-3235", "Dilsukhnagar")}
                                <span
                                  className={ui.className("leads-retail-3236", "sub")}
                                  data-native-key="leads-retail-3236"
                                >
                                  {ui.text("leads-retail-3237", "Telangana")}
                                </span>
                              </td>
                              <td data-native-key="leads-retail-3238">
                                {ui.text("leads-retail-3239", "Restaurant")}
                              </td>
                              <td
                                className={ui.className("leads-retail-3240", "r")}
                                data-native-key="leads-retail-3240"
                              >
                                <b
                                  className={ui.className("leads-retail-3241", "num")}
                                  data-native-key="leads-retail-3241"
                                >
                                  {ui.text("leads-retail-3242", "26")}
                                </b>
                                <span
                                  className={ui.className("leads-retail-3243", "lines sub")}
                                  data-native-key="leads-retail-3243"
                                >
                                  {ui.text("leads-retail-3244", "47.5 kg × 26")}
                                </span>
                              </td>
                              <td data-native-key="leads-retail-3245">
                                {ui.text("leads-retail-3246", "Go Gas")}
                                <span
                                  className={ui.className("leads-retail-3247", "sub")}
                                  data-native-key="leads-retail-3247"
                                >
                                  {ui.text("leads-retail-3248", "Go Gas point, LB Nagar")}
                                </span>
                              </td>
                              <td
                                className={ui.className("leads-retail-3249", "r num")}
                                data-native-key="leads-retail-3249"
                              >
                                {ui.text("leads-retail-3250", "₹13.07 L")}
                                <span
                                  className={ui.className("leads-retail-3251", "sub")}
                                  data-native-key="leads-retail-3251"
                                >
                                  {ui.text("leads-retail-3252", "₹1.09 L / month")}
                                </span>
                              </td>
                              <td
                                className={ui.className("leads-retail-3253", "r num")}
                                data-native-key="leads-retail-3253"
                              >
                                <b data-native-key="leads-retail-3254">{ui.text("leads-retail-3255", "0")}</b>
                                <span
                                  className={ui.className("leads-retail-3256", "scoreb")}
                                  data-native-key="leads-retail-3256"
                                >
                                  <i style={{ width: "0%" }} data-native-key="leads-retail-3257"></i>
                                </span>
                                <br data-native-key="leads-retail-3258" />
                                <span
                                  className={ui.className("leads-retail-3259", "pill cold")}
                                  data-native-key="leads-retail-3259"
                                >
                                  {ui.text("leads-retail-3260", "Low")}
                                </span>
                              </td>
                              <td
                                className={ui.className("leads-retail-3261", "nowrap")}
                                data-native-key="leads-retail-3261"
                              >
                                <span
                                  className={ui.className("leads-retail-3262", "pill stage")}
                                  data-native-key="leads-retail-3262"
                                >
                                  {ui.text("leads-retail-3263", "Site Survey")}
                                </span>
                              </td>
                              <td
                                className={ui.className("leads-retail-3264", "nowrap")}
                                data-native-key="leads-retail-3264"
                              >
                                {ui.text("leads-retail-3265", "04-Dec-2026")}
                              </td>
                              <td data-native-key="leads-retail-3266">
                                {ui.text("leads-retail-3267", "Naveen Kumar S")}
                              </td>
                            </tr>
                          )}
                          {ui.visible("leads-retail-3268") && (
                            <tr
                              data-lid={"L-0466"}
                              data-native-key="leads-retail-3268"
                              onClick={(event) => ui.activate("leads-retail-3268", event)}
                            >
                              <td
                                className={ui.className("leads-retail-3269", "sno")}
                                data-native-key="leads-retail-3269"
                              ></td>
                              <td data-native-key="leads-retail-3270">
                                <span
                                  className={ui.className("leads-retail-3271", "co")}
                                  data-id={"L-0466"}
                                  role={"link"}
                                  tabIndex={"0"}
                                  data-native-key="leads-retail-3271"
                                  onClick={(event) => ui.activate("leads-retail-3271", event)}
                                >
                                  {ui.text("leads-retail-3272", "City Care Clinic")}
                                </span>
                                <span
                                  className={ui.className("leads-retail-3273", "sub mono")}
                                  data-native-key="leads-retail-3273"
                                >
                                  {ui.text("leads-retail-3274", "L-0466")}
                                </span>
                              </td>
                              <td data-native-key="leads-retail-3275">
                                {ui.text("leads-retail-3276", "Nagole")}
                                <span
                                  className={ui.className("leads-retail-3277", "sub")}
                                  data-native-key="leads-retail-3277"
                                >
                                  {ui.text("leads-retail-3278", "Telangana")}
                                </span>
                              </td>
                              <td data-native-key="leads-retail-3279">
                                {ui.text("leads-retail-3280", "Hospital")}
                              </td>
                              <td
                                className={ui.className("leads-retail-3281", "r")}
                                data-native-key="leads-retail-3281"
                              >
                                <b
                                  className={ui.className("leads-retail-3282", "num")}
                                  data-native-key="leads-retail-3282"
                                >
                                  {ui.text("leads-retail-3283", "8")}
                                </b>
                                <span
                                  className={ui.className("leads-retail-3284", "lines sub")}
                                  data-native-key="leads-retail-3284"
                                >
                                  {ui.text("leads-retail-3285", "19 kg × 8")}
                                </span>
                              </td>
                              <td data-native-key="leads-retail-3286">
                                {ui.text("leads-retail-3287", "Pure")}
                                <span
                                  className={ui.className("leads-retail-3288", "sub")}
                                  data-native-key="leads-retail-3288"
                                >
                                  {ui.text("leads-retail-3289", "Pure Gas dealer, Kukatpally")}
                                </span>
                              </td>
                              <td
                                className={ui.className("leads-retail-3290", "r num")}
                                data-native-key="leads-retail-3290"
                              >
                                {ui.text("leads-retail-3291", "₹1.62 L")}
                                <span
                                  className={ui.className("leads-retail-3292", "sub")}
                                  data-native-key="leads-retail-3292"
                                >
                                  {ui.text("leads-retail-3293", "₹13,520 / month")}
                                </span>
                              </td>
                              <td
                                className={ui.className("leads-retail-3294", "r num")}
                                data-native-key="leads-retail-3294"
                              >
                                <b data-native-key="leads-retail-3295">{ui.text("leads-retail-3296", "0")}</b>
                                <span
                                  className={ui.className("leads-retail-3297", "scoreb")}
                                  data-native-key="leads-retail-3297"
                                >
                                  <i style={{ width: "0%" }} data-native-key="leads-retail-3298"></i>
                                </span>
                                <br data-native-key="leads-retail-3299" />
                                <span
                                  className={ui.className("leads-retail-3300", "pill cold")}
                                  data-native-key="leads-retail-3300"
                                >
                                  {ui.text("leads-retail-3301", "Low")}
                                </span>
                              </td>
                              <td
                                className={ui.className("leads-retail-3302", "nowrap")}
                                data-native-key="leads-retail-3302"
                              >
                                <span
                                  className={ui.className("leads-retail-3303", "pill stage")}
                                  data-native-key="leads-retail-3303"
                                >
                                  {ui.text("leads-retail-3304", "New")}
                                </span>
                              </td>
                              <td
                                className={ui.className("leads-retail-3305", "nowrap")}
                                data-native-key="leads-retail-3305"
                              >
                                {ui.text("leads-retail-3306", "05-Dec-2026")}
                              </td>
                              <td data-native-key="leads-retail-3307">
                                {ui.text("leads-retail-3308", "Ravi Kumar")}
                              </td>
                            </tr>
                          )}
                          {ui.visible("leads-retail-3309") && (
                            <tr
                              data-lid={"L-0459"}
                              data-native-key="leads-retail-3309"
                              onClick={(event) => ui.activate("leads-retail-3309", event)}
                            >
                              <td
                                className={ui.className("leads-retail-3310", "sno")}
                                data-native-key="leads-retail-3310"
                              ></td>
                              <td data-native-key="leads-retail-3311">
                                <span
                                  className={ui.className("leads-retail-3312", "co")}
                                  data-id={"L-0459"}
                                  role={"link"}
                                  tabIndex={"0"}
                                  data-native-key="leads-retail-3312"
                                  onClick={(event) => ui.activate("leads-retail-3312", event)}
                                >
                                  {ui.text("leads-retail-3313", "Deccan Pharma canteen")}
                                </span>
                                <span
                                  className={ui.className("leads-retail-3314", "sub mono")}
                                  data-native-key="leads-retail-3314"
                                >
                                  {ui.text("leads-retail-3315", "L-0459")}
                                </span>
                              </td>
                              <td data-native-key="leads-retail-3316">
                                {ui.text("leads-retail-3317", "Dundigal")}
                                <span
                                  className={ui.className("leads-retail-3318", "sub")}
                                  data-native-key="leads-retail-3318"
                                >
                                  {ui.text("leads-retail-3319", "Telangana")}
                                </span>
                              </td>
                              <td data-native-key="leads-retail-3320">
                                {ui.text("leads-retail-3321", "Industrial canteen")}
                              </td>
                              <td
                                className={ui.className("leads-retail-3322", "r")}
                                data-native-key="leads-retail-3322"
                              >
                                <b
                                  className={ui.className("leads-retail-3323", "num")}
                                  data-native-key="leads-retail-3323"
                                >
                                  {ui.text("leads-retail-3324", "12")}
                                </b>
                                <span
                                  className={ui.className("leads-retail-3325", "lines sub")}
                                  data-native-key="leads-retail-3325"
                                >
                                  {ui.text("leads-retail-3326", "47.5 kg × 12")}
                                </span>
                              </td>
                              <td data-native-key="leads-retail-3327">
                                {ui.text("leads-retail-3328", "Total")}
                                <span
                                  className={ui.className("leads-retail-3329", "sub")}
                                  data-native-key="leads-retail-3329"
                                >
                                  {ui.text("leads-retail-3330", "Total Gas, Balanagar")}
                                </span>
                              </td>
                              <td
                                className={ui.className("leads-retail-3331", "r num")}
                                data-native-key="leads-retail-3331"
                              >
                                {ui.text("leads-retail-3332", "₹6.03 L")}
                                <span
                                  className={ui.className("leads-retail-3333", "sub")}
                                  data-native-key="leads-retail-3333"
                                >
                                  {ui.text("leads-retail-3334", "₹50,280 / month")}
                                </span>
                              </td>
                              <td
                                className={ui.className("leads-retail-3335", "r num")}
                                data-native-key="leads-retail-3335"
                              >
                                <b data-native-key="leads-retail-3336">{ui.text("leads-retail-3337", "0")}</b>
                                <span
                                  className={ui.className("leads-retail-3338", "scoreb")}
                                  data-native-key="leads-retail-3338"
                                >
                                  <i style={{ width: "0%" }} data-native-key="leads-retail-3339"></i>
                                </span>
                                <br data-native-key="leads-retail-3340" />
                                <span
                                  className={ui.className("leads-retail-3341", "pill cold")}
                                  data-native-key="leads-retail-3341"
                                >
                                  {ui.text("leads-retail-3342", "Low")}
                                </span>
                              </td>
                              <td
                                className={ui.className("leads-retail-3343", "nowrap")}
                                data-native-key="leads-retail-3343"
                              >
                                <span
                                  className={ui.className("leads-retail-3344", "pill stage")}
                                  data-native-key="leads-retail-3344"
                                >
                                  {ui.text("leads-retail-3345", "Proposal Sent")}
                                </span>
                              </td>
                              <td
                                className={ui.className("leads-retail-3346", "nowrap")}
                                data-native-key="leads-retail-3346"
                              >
                                {ui.text("leads-retail-3347", "04-Dec-2026")}
                              </td>
                              <td data-native-key="leads-retail-3348">
                                {ui.text("leads-retail-3349", "Ravi Kumar")}
                              </td>
                            </tr>
                          )}
                          {ui.visible("leads-retail-3350") && (
                            <tr
                              data-lid={"L-0444"}
                              data-native-key="leads-retail-3350"
                              onClick={(event) => ui.activate("leads-retail-3350", event)}
                            >
                              <td
                                className={ui.className("leads-retail-3351", "sno")}
                                data-native-key="leads-retail-3351"
                              ></td>
                              <td data-native-key="leads-retail-3352">
                                <span
                                  className={ui.className("leads-retail-3353", "co")}
                                  data-id={"L-0444"}
                                  role={"link"}
                                  tabIndex={"0"}
                                  data-native-key="leads-retail-3353"
                                  onClick={(event) => ui.activate("leads-retail-3353", event)}
                                >
                                  {ui.text("leads-retail-3354", "Sri Balaji Family Dhaba")}
                                </span>
                                <span
                                  className={ui.className("leads-retail-3355", "sub mono")}
                                  data-native-key="leads-retail-3355"
                                >
                                  {ui.text("leads-retail-3356", "L-0444")}
                                </span>
                              </td>
                              <td data-native-key="leads-retail-3357">
                                {ui.text("leads-retail-3358", "Hayathnagar")}
                                <span
                                  className={ui.className("leads-retail-3359", "sub")}
                                  data-native-key="leads-retail-3359"
                                >
                                  {ui.text("leads-retail-3360", "Telangana")}
                                </span>
                              </td>
                              <td data-native-key="leads-retail-3361">
                                {ui.text("leads-retail-3362", "Dhaba")}
                              </td>
                              <td
                                className={ui.className("leads-retail-3363", "r")}
                                data-native-key="leads-retail-3363"
                              >
                                <b
                                  className={ui.className("leads-retail-3364", "num")}
                                  data-native-key="leads-retail-3364"
                                >
                                  {ui.text("leads-retail-3365", "24")}
                                </b>
                                <span
                                  className={ui.className("leads-retail-3366", "lines sub")}
                                  data-native-key="leads-retail-3366"
                                >
                                  {ui.text("leads-retail-3367", "19 kg × 24")}
                                </span>
                              </td>
                              <td data-native-key="leads-retail-3368">
                                {ui.text("leads-retail-3369", "Indane")}
                                <span
                                  className={ui.className("leads-retail-3370", "sub")}
                                  data-native-key="leads-retail-3370"
                                >
                                  {ui.text("leads-retail-3371", "Sri Sai Gas Agency")}
                                </span>
                              </td>
                              <td
                                className={ui.className("leads-retail-3372", "r num")}
                                data-native-key="leads-retail-3372"
                              >
                                {ui.text("leads-retail-3373", "₹4.87 L")}
                                <span
                                  className={ui.className("leads-retail-3374", "sub")}
                                  data-native-key="leads-retail-3374"
                                >
                                  {ui.text("leads-retail-3375", "₹40,560 / month")}
                                </span>
                              </td>
                              <td
                                className={ui.className("leads-retail-3376", "r num")}
                                data-native-key="leads-retail-3376"
                              >
                                <b data-native-key="leads-retail-3377">{ui.text("leads-retail-3378", "0")}</b>
                                <span
                                  className={ui.className("leads-retail-3379", "scoreb")}
                                  data-native-key="leads-retail-3379"
                                >
                                  <i style={{ width: "0%" }} data-native-key="leads-retail-3380"></i>
                                </span>
                                <br data-native-key="leads-retail-3381" />
                                <span
                                  className={ui.className("leads-retail-3382", "pill won")}
                                  data-native-key="leads-retail-3382"
                                >
                                  {ui.text("leads-retail-3383", "Won")}
                                </span>
                              </td>
                              <td
                                className={ui.className("leads-retail-3384", "nowrap")}
                                data-native-key="leads-retail-3384"
                              >
                                <span
                                  className={ui.className("leads-retail-3385", "pill stage")}
                                  data-native-key="leads-retail-3385"
                                >
                                  {ui.text("leads-retail-3386", "Supplying")}
                                </span>
                              </td>
                              <td
                                className={ui.className("leads-retail-3387", "nowrap")}
                                data-native-key="leads-retail-3387"
                              >
                                {ui.text("leads-retail-3388", "—")}
                                <span
                                  className={ui.className("leads-retail-3389", "sub")}
                                  data-native-key="leads-retail-3389"
                                >
                                  {ui.text("leads-retail-3390", "refill due 04-Dec-2026")}
                                </span>
                              </td>
                              <td data-native-key="leads-retail-3391">
                                {ui.text("leads-retail-3392", "Akshay")}
                              </td>
                            </tr>
                          )}
                          {ui.visible("leads-retail-3393") && (
                            <tr
                              data-lid={"L-0431"}
                              data-native-key="leads-retail-3393"
                              onClick={(event) => ui.activate("leads-retail-3393", event)}
                            >
                              <td
                                className={ui.className("leads-retail-3394", "sno")}
                                data-native-key="leads-retail-3394"
                              ></td>
                              <td data-native-key="leads-retail-3395">
                                <span
                                  className={ui.className("leads-retail-3396", "co")}
                                  data-id={"L-0431"}
                                  role={"link"}
                                  tabIndex={"0"}
                                  data-native-key="leads-retail-3396"
                                  onClick={(event) => ui.activate("leads-retail-3396", event)}
                                >
                                  {ui.text("leads-retail-3397", "Krupa Tiffin Centre")}
                                </span>
                                <span
                                  className={ui.className("leads-retail-3398", "sub mono")}
                                  data-native-key="leads-retail-3398"
                                >
                                  {ui.text("leads-retail-3399", "L-0431")}
                                </span>
                              </td>
                              <td data-native-key="leads-retail-3400">
                                {ui.text("leads-retail-3401", "Hayathnagar")}
                                <span
                                  className={ui.className("leads-retail-3402", "sub")}
                                  data-native-key="leads-retail-3402"
                                >
                                  {ui.text("leads-retail-3403", "Telangana")}
                                </span>
                              </td>
                              <td data-native-key="leads-retail-3404">
                                {ui.text("leads-retail-3405", "Tiffin centre")}
                              </td>
                              <td
                                className={ui.className("leads-retail-3406", "r")}
                                data-native-key="leads-retail-3406"
                              >
                                <b
                                  className={ui.className("leads-retail-3407", "num")}
                                  data-native-key="leads-retail-3407"
                                >
                                  {ui.text("leads-retail-3408", "16")}
                                </b>
                                <span
                                  className={ui.className("leads-retail-3409", "lines sub")}
                                  data-native-key="leads-retail-3409"
                                >
                                  {ui.text("leads-retail-3410", "19 kg × 16")}
                                </span>
                              </td>
                              <td data-native-key="leads-retail-3411">
                                {ui.text("leads-retail-3412", "HP")}
                                <span
                                  className={ui.className("leads-retail-3413", "sub")}
                                  data-native-key="leads-retail-3413"
                                >
                                  {ui.text("leads-retail-3414", "Lakshmi Indane Services")}
                                </span>
                              </td>
                              <td
                                className={ui.className("leads-retail-3415", "r num")}
                                data-native-key="leads-retail-3415"
                              >
                                {ui.text("leads-retail-3416", "₹3.24 L")}
                                <span
                                  className={ui.className("leads-retail-3417", "sub")}
                                  data-native-key="leads-retail-3417"
                                >
                                  {ui.text("leads-retail-3418", "₹27,040 / month")}
                                </span>
                              </td>
                              <td
                                className={ui.className("leads-retail-3419", "r num")}
                                data-native-key="leads-retail-3419"
                              >
                                <b data-native-key="leads-retail-3420">{ui.text("leads-retail-3421", "0")}</b>
                                <span
                                  className={ui.className("leads-retail-3422", "scoreb")}
                                  data-native-key="leads-retail-3422"
                                >
                                  <i style={{ width: "0%" }} data-native-key="leads-retail-3423"></i>
                                </span>
                                <br data-native-key="leads-retail-3424" />
                                <span
                                  className={ui.className("leads-retail-3425", "pill won")}
                                  data-native-key="leads-retail-3425"
                                >
                                  {ui.text("leads-retail-3426", "Won")}
                                </span>
                              </td>
                              <td
                                className={ui.className("leads-retail-3427", "nowrap")}
                                data-native-key="leads-retail-3427"
                              >
                                <span
                                  className={ui.className("leads-retail-3428", "pill stage")}
                                  data-native-key="leads-retail-3428"
                                >
                                  {ui.text("leads-retail-3429", "Supplying")}
                                </span>
                              </td>
                              <td
                                className={ui.className("leads-retail-3430", "nowrap")}
                                data-native-key="leads-retail-3430"
                              >
                                {ui.text("leads-retail-3431", "—")}
                                <span
                                  className={ui.className("leads-retail-3432", "sub")}
                                  data-native-key="leads-retail-3432"
                                >
                                  {ui.text("leads-retail-3433", "refill due 08-Dec-2026")}
                                </span>
                              </td>
                              <td data-native-key="leads-retail-3434">
                                {ui.text("leads-retail-3435", "Naveen Kumar S")}
                              </td>
                            </tr>
                          )}
                          {ui.visible("leads-retail-3436") && (
                            <tr
                              data-lid={"L-0402"}
                              data-native-key="leads-retail-3436"
                              onClick={(event) => ui.activate("leads-retail-3436", event)}
                            >
                              <td
                                className={ui.className("leads-retail-3437", "sno")}
                                data-native-key="leads-retail-3437"
                              ></td>
                              <td data-native-key="leads-retail-3438">
                                <span
                                  className={ui.className("leads-retail-3439", "co")}
                                  data-id={"L-0402"}
                                  role={"link"}
                                  tabIndex={"0"}
                                  data-native-key="leads-retail-3439"
                                  onClick={(event) => ui.activate("leads-retail-3439", event)}
                                >
                                  {ui.text("leads-retail-3440", "Karachi Bakery")}
                                </span>
                                <span
                                  className={ui.className("leads-retail-3441", "sub mono")}
                                  data-native-key="leads-retail-3441"
                                >
                                  {ui.text("leads-retail-3442", "L-0402")}
                                </span>
                              </td>
                              <td data-native-key="leads-retail-3443">
                                {ui.text("leads-retail-3444", "Saroornagar")}
                                <span
                                  className={ui.className("leads-retail-3445", "sub")}
                                  data-native-key="leads-retail-3445"
                                >
                                  {ui.text("leads-retail-3446", "Telangana")}
                                </span>
                              </td>
                              <td data-native-key="leads-retail-3447">
                                {ui.text("leads-retail-3448", "Bakery")}
                              </td>
                              <td
                                className={ui.className("leads-retail-3449", "r")}
                                data-native-key="leads-retail-3449"
                              >
                                <b
                                  className={ui.className("leads-retail-3450", "num")}
                                  data-native-key="leads-retail-3450"
                                >
                                  {ui.text("leads-retail-3451", "44")}
                                </b>
                                <span
                                  className={ui.className("leads-retail-3452", "lines sub")}
                                  data-native-key="leads-retail-3452"
                                >
                                  {ui.text("leads-retail-3453", "47.5 kg × 30")}
                                  <br data-native-key="leads-retail-3454" />
                                  {ui.text("leads-retail-3455", "19 kg × 14")}
                                </span>
                              </td>
                              <td data-native-key="leads-retail-3456">
                                {ui.text("leads-retail-3457", "Bharat · Local refiller")}
                                <span
                                  className={ui.className("leads-retail-3458", "sub")}
                                  data-native-key="leads-retail-3458"
                                >
                                  {ui.text("leads-retail-3459", "Vijaya Bharat Gas")}
                                </span>
                              </td>
                              <td
                                className={ui.className("leads-retail-3460", "r num")}
                                data-native-key="leads-retail-3460"
                              >
                                {ui.text("leads-retail-3461", "₹17.92 L")}
                                <span
                                  className={ui.className("leads-retail-3462", "sub")}
                                  data-native-key="leads-retail-3462"
                                >
                                  {ui.text("leads-retail-3463", "₹1.49 L / month")}
                                </span>
                              </td>
                              <td
                                className={ui.className("leads-retail-3464", "r num")}
                                data-native-key="leads-retail-3464"
                              >
                                <b data-native-key="leads-retail-3465">{ui.text("leads-retail-3466", "0")}</b>
                                <span
                                  className={ui.className("leads-retail-3467", "scoreb")}
                                  data-native-key="leads-retail-3467"
                                >
                                  <i style={{ width: "0%" }} data-native-key="leads-retail-3468"></i>
                                </span>
                                <br data-native-key="leads-retail-3469" />
                                <span
                                  className={ui.className("leads-retail-3470", "pill won")}
                                  data-native-key="leads-retail-3470"
                                >
                                  {ui.text("leads-retail-3471", "Won")}
                                </span>
                              </td>
                              <td
                                className={ui.className("leads-retail-3472", "nowrap")}
                                data-native-key="leads-retail-3472"
                              >
                                <span
                                  className={ui.className("leads-retail-3473", "pill stage")}
                                  data-native-key="leads-retail-3473"
                                >
                                  {ui.text("leads-retail-3474", "Supplying")}
                                </span>
                              </td>
                              <td
                                className={ui.className("leads-retail-3475", "nowrap")}
                                data-native-key="leads-retail-3475"
                              >
                                {ui.text("leads-retail-3476", "—")}
                                <span
                                  className={ui.className("leads-retail-3477", "sub")}
                                  data-native-key="leads-retail-3477"
                                >
                                  {ui.text("leads-retail-3478", "refill due 07-Dec-2026")}
                                </span>
                              </td>
                              <td data-native-key="leads-retail-3479">
                                {ui.text("leads-retail-3480", "Sneha Verma")}
                              </td>
                            </tr>
                          )}
                          {ui.visible("leads-retail-3481") && (
                            <tr
                              data-lid={"L-0388"}
                              data-native-key="leads-retail-3481"
                              onClick={(event) => ui.activate("leads-retail-3481", event)}
                            >
                              <td
                                className={ui.className("leads-retail-3482", "sno")}
                                data-native-key="leads-retail-3482"
                              ></td>
                              <td data-native-key="leads-retail-3483">
                                <span
                                  className={ui.className("leads-retail-3484", "co")}
                                  data-id={"L-0388"}
                                  role={"link"}
                                  tabIndex={"0"}
                                  data-native-key="leads-retail-3484"
                                  onClick={(event) => ui.activate("leads-retail-3484", event)}
                                >
                                  {ui.text("leads-retail-3485", "Nilachal Bakery")}
                                </span>
                                <span
                                  className={ui.className("leads-retail-3486", "sub mono")}
                                  data-native-key="leads-retail-3486"
                                >
                                  {ui.text("leads-retail-3487", "L-0388")}
                                </span>
                              </td>
                              <td data-native-key="leads-retail-3488">
                                {ui.text("leads-retail-3489", "Vanasthalipuram")}
                                <span
                                  className={ui.className("leads-retail-3490", "sub")}
                                  data-native-key="leads-retail-3490"
                                >
                                  {ui.text("leads-retail-3491", "Telangana")}
                                </span>
                              </td>
                              <td data-native-key="leads-retail-3492">
                                {ui.text("leads-retail-3493", "Bakery")}
                              </td>
                              <td
                                className={ui.className("leads-retail-3494", "r")}
                                data-native-key="leads-retail-3494"
                              >
                                <b
                                  className={ui.className("leads-retail-3495", "num")}
                                  data-native-key="leads-retail-3495"
                                >
                                  {ui.text("leads-retail-3496", "20")}
                                </b>
                                <span
                                  className={ui.className("leads-retail-3497", "lines sub")}
                                  data-native-key="leads-retail-3497"
                                >
                                  {ui.text("leads-retail-3498", "19 kg × 20")}
                                </span>
                              </td>
                              <td data-native-key="leads-retail-3499">
                                {ui.text("leads-retail-3500", "Super Gas")}
                                <span
                                  className={ui.className("leads-retail-3501", "sub")}
                                  data-native-key="leads-retail-3501"
                                >
                                  {ui.text("leads-retail-3502", "Super Gas depot, Uppal")}
                                </span>
                              </td>
                              <td
                                className={ui.className("leads-retail-3503", "r num")}
                                data-native-key="leads-retail-3503"
                              >
                                {ui.text("leads-retail-3504", "₹4.06 L")}
                                <span
                                  className={ui.className("leads-retail-3505", "sub")}
                                  data-native-key="leads-retail-3505"
                                >
                                  {ui.text("leads-retail-3506", "₹33,800 / month")}
                                </span>
                              </td>
                              <td
                                className={ui.className("leads-retail-3507", "r num")}
                                data-native-key="leads-retail-3507"
                              >
                                <b data-native-key="leads-retail-3508">{ui.text("leads-retail-3509", "0")}</b>
                                <span
                                  className={ui.className("leads-retail-3510", "scoreb")}
                                  data-native-key="leads-retail-3510"
                                >
                                  <i style={{ width: "0%" }} data-native-key="leads-retail-3511"></i>
                                </span>
                                <br data-native-key="leads-retail-3512" />
                                <span
                                  className={ui.className("leads-retail-3513", "pill won")}
                                  data-native-key="leads-retail-3513"
                                >
                                  {ui.text("leads-retail-3514", "Won")}
                                </span>
                              </td>
                              <td
                                className={ui.className("leads-retail-3515", "nowrap")}
                                data-native-key="leads-retail-3515"
                              >
                                <span
                                  className={ui.className("leads-retail-3516", "pill stage")}
                                  data-native-key="leads-retail-3516"
                                >
                                  {ui.text("leads-retail-3517", "Supplying")}
                                </span>
                              </td>
                              <td
                                className={ui.className("leads-retail-3518", "nowrap")}
                                data-native-key="leads-retail-3518"
                              >
                                {ui.text("leads-retail-3519", "—")}
                                <span
                                  className={ui.className("leads-retail-3520", "sub")}
                                  data-native-key="leads-retail-3520"
                                >
                                  {ui.text("leads-retail-3521", "refill due 03-Dec-2026")}
                                </span>
                              </td>
                              <td data-native-key="leads-retail-3522">
                                {ui.text("leads-retail-3523", "Dhiraj")}
                              </td>
                            </tr>
                          )}
                          {ui.visible("leads-retail-3524") && (
                            <tr
                              data-lid={"L-0395"}
                              data-native-key="leads-retail-3524"
                              onClick={(event) => ui.activate("leads-retail-3524", event)}
                            >
                              <td
                                className={ui.className("leads-retail-3525", "sno")}
                                data-native-key="leads-retail-3525"
                              ></td>
                              <td data-native-key="leads-retail-3526">
                                <span
                                  className={ui.className("leads-retail-3527", "co")}
                                  data-id={"L-0395"}
                                  role={"link"}
                                  tabIndex={"0"}
                                  data-native-key="leads-retail-3527"
                                  onClick={(event) => ui.activate("leads-retail-3527", event)}
                                >
                                  {ui.text("leads-retail-3528", "Sagar Biryani House")}
                                </span>
                                <span
                                  className={ui.className("leads-retail-3529", "sub mono")}
                                  data-native-key="leads-retail-3529"
                                >
                                  {ui.text("leads-retail-3530", "L-0395")}
                                </span>
                              </td>
                              <td data-native-key="leads-retail-3531">
                                {ui.text("leads-retail-3532", "Dilsukhnagar")}
                                <span
                                  className={ui.className("leads-retail-3533", "sub")}
                                  data-native-key="leads-retail-3533"
                                >
                                  {ui.text("leads-retail-3534", "Telangana")}
                                </span>
                              </td>
                              <td data-native-key="leads-retail-3535">
                                {ui.text("leads-retail-3536", "Restaurant")}
                              </td>
                              <td
                                className={ui.className("leads-retail-3537", "r")}
                                data-native-key="leads-retail-3537"
                              >
                                <b
                                  className={ui.className("leads-retail-3538", "num")}
                                  data-native-key="leads-retail-3538"
                                >
                                  {ui.text("leads-retail-3539", "64")}
                                </b>
                                <span
                                  className={ui.className("leads-retail-3540", "lines sub")}
                                  data-native-key="leads-retail-3540"
                                >
                                  {ui.text("leads-retail-3541", "19 kg × 64")}
                                </span>
                              </td>
                              <td data-native-key="leads-retail-3542">
                                {ui.text("leads-retail-3543", "Go Gas")}
                                <span
                                  className={ui.className("leads-retail-3544", "sub")}
                                  data-native-key="leads-retail-3544"
                                >
                                  {ui.text("leads-retail-3545", "Go Gas point, LB Nagar")}
                                </span>
                              </td>
                              <td
                                className={ui.className("leads-retail-3546", "r num")}
                                data-native-key="leads-retail-3546"
                              >
                                {ui.text("leads-retail-3547", "₹12.98 L")}
                                <span
                                  className={ui.className("leads-retail-3548", "sub")}
                                  data-native-key="leads-retail-3548"
                                >
                                  {ui.text("leads-retail-3549", "₹1.08 L / month")}
                                </span>
                              </td>
                              <td
                                className={ui.className("leads-retail-3550", "r num")}
                                data-native-key="leads-retail-3550"
                              >
                                <b data-native-key="leads-retail-3551">{ui.text("leads-retail-3552", "0")}</b>
                                <span
                                  className={ui.className("leads-retail-3553", "scoreb")}
                                  data-native-key="leads-retail-3553"
                                >
                                  <i style={{ width: "0%" }} data-native-key="leads-retail-3554"></i>
                                </span>
                                <br data-native-key="leads-retail-3555" />
                                <span
                                  className={ui.className("leads-retail-3556", "pill won")}
                                  data-native-key="leads-retail-3556"
                                >
                                  {ui.text("leads-retail-3557", "Won")}
                                </span>
                              </td>
                              <td
                                className={ui.className("leads-retail-3558", "nowrap")}
                                data-native-key="leads-retail-3558"
                              >
                                <span
                                  className={ui.className("leads-retail-3559", "pill stage")}
                                  data-native-key="leads-retail-3559"
                                >
                                  {ui.text("leads-retail-3560", "Supplying")}
                                </span>
                              </td>
                              <td
                                className={ui.className("leads-retail-3561", "nowrap")}
                                data-native-key="leads-retail-3561"
                              >
                                {ui.text("leads-retail-3562", "—")}
                                <span
                                  className={ui.className("leads-retail-3563", "sub")}
                                  data-native-key="leads-retail-3563"
                                >
                                  {ui.text("leads-retail-3564", "refill due 05-Dec-2026")}
                                </span>
                              </td>
                              <td data-native-key="leads-retail-3565">
                                {ui.text("leads-retail-3566", "Akshay")}
                              </td>
                            </tr>
                          )}
                          {ui.visible("leads-retail-3567") && (
                            <tr
                              data-lid={"L-0397"}
                              data-native-key="leads-retail-3567"
                              onClick={(event) => ui.activate("leads-retail-3567", event)}
                            >
                              <td
                                className={ui.className("leads-retail-3568", "sno")}
                                data-native-key="leads-retail-3568"
                              ></td>
                              <td data-native-key="leads-retail-3569">
                                <span
                                  className={ui.className("leads-retail-3570", "co")}
                                  data-id={"L-0397"}
                                  role={"link"}
                                  tabIndex={"0"}
                                  data-native-key="leads-retail-3570"
                                  onClick={(event) => ui.activate("leads-retail-3570", event)}
                                >
                                  {ui.text("leads-retail-3571", "Hotel Krishna Residency")}
                                </span>
                                <span
                                  className={ui.className("leads-retail-3572", "sub mono")}
                                  data-native-key="leads-retail-3572"
                                >
                                  {ui.text("leads-retail-3573", "L-0397")}
                                </span>
                              </td>
                              <td data-native-key="leads-retail-3574">
                                {ui.text("leads-retail-3575", "Saroornagar")}
                                <span
                                  className={ui.className("leads-retail-3576", "sub")}
                                  data-native-key="leads-retail-3576"
                                >
                                  {ui.text("leads-retail-3577", "Telangana")}
                                </span>
                              </td>
                              <td data-native-key="leads-retail-3578">
                                {ui.text("leads-retail-3579", "Hotel")}
                              </td>
                              <td
                                className={ui.className("leads-retail-3580", "r")}
                                data-native-key="leads-retail-3580"
                              >
                                <b
                                  className={ui.className("leads-retail-3581", "num")}
                                  data-native-key="leads-retail-3581"
                                >
                                  {ui.text("leads-retail-3582", "22")}
                                </b>
                                <span
                                  className={ui.className("leads-retail-3583", "lines sub")}
                                  data-native-key="leads-retail-3583"
                                >
                                  {ui.text("leads-retail-3584", "47.5 kg × 22")}
                                </span>
                              </td>
                              <td data-native-key="leads-retail-3585">
                                {ui.text("leads-retail-3586", "Pure")}
                                <span
                                  className={ui.className("leads-retail-3587", "sub")}
                                  data-native-key="leads-retail-3587"
                                >
                                  {ui.text("leads-retail-3588", "Pure Gas dealer, Kukatpally")}
                                </span>
                              </td>
                              <td
                                className={ui.className("leads-retail-3589", "r num")}
                                data-native-key="leads-retail-3589"
                              >
                                {ui.text("leads-retail-3590", "₹11.06 L")}
                                <span
                                  className={ui.className("leads-retail-3591", "sub")}
                                  data-native-key="leads-retail-3591"
                                >
                                  {ui.text("leads-retail-3592", "₹92,180 / month")}
                                </span>
                              </td>
                              <td
                                className={ui.className("leads-retail-3593", "r num")}
                                data-native-key="leads-retail-3593"
                              >
                                <b data-native-key="leads-retail-3594">{ui.text("leads-retail-3595", "0")}</b>
                                <span
                                  className={ui.className("leads-retail-3596", "scoreb")}
                                  data-native-key="leads-retail-3596"
                                >
                                  <i style={{ width: "0%" }} data-native-key="leads-retail-3597"></i>
                                </span>
                                <br data-native-key="leads-retail-3598" />
                                <span
                                  className={ui.className("leads-retail-3599", "pill won")}
                                  data-native-key="leads-retail-3599"
                                >
                                  {ui.text("leads-retail-3600", "Won")}
                                </span>
                              </td>
                              <td
                                className={ui.className("leads-retail-3601", "nowrap")}
                                data-native-key="leads-retail-3601"
                              >
                                <span
                                  className={ui.className("leads-retail-3602", "pill stage")}
                                  data-native-key="leads-retail-3602"
                                >
                                  {ui.text("leads-retail-3603", "Supplying")}
                                </span>
                              </td>
                              <td
                                className={ui.className("leads-retail-3604", "nowrap")}
                                data-native-key="leads-retail-3604"
                              >
                                {ui.text("leads-retail-3605", "—")}
                                <span
                                  className={ui.className("leads-retail-3606", "sub")}
                                  data-native-key="leads-retail-3606"
                                >
                                  {ui.text("leads-retail-3607", "refill due 08-Dec-2026")}
                                </span>
                              </td>
                              <td data-native-key="leads-retail-3608">
                                {ui.text("leads-retail-3609", "Akshay")}
                              </td>
                            </tr>
                          )}
                          {ui.visible("leads-retail-3610") && (
                            <tr
                              data-lid={"L-0405"}
                              data-native-key="leads-retail-3610"
                              onClick={(event) => ui.activate("leads-retail-3610", event)}
                            >
                              <td
                                className={ui.className("leads-retail-3611", "sno")}
                                data-native-key="leads-retail-3611"
                              ></td>
                              <td data-native-key="leads-retail-3612">
                                <span
                                  className={ui.className("leads-retail-3613", "co")}
                                  data-id={"L-0405"}
                                  role={"link"}
                                  tabIndex={"0"}
                                  data-native-key="leads-retail-3613"
                                  onClick={(event) => ui.activate("leads-retail-3613", event)}
                                >
                                  {ui.text("leads-retail-3614", "Vasavi Ladies Hostel")}
                                </span>
                                <span
                                  className={ui.className("leads-retail-3615", "sub mono")}
                                  data-native-key="leads-retail-3615"
                                >
                                  {ui.text("leads-retail-3616", "L-0405")}
                                </span>
                              </td>
                              <td data-native-key="leads-retail-3617">
                                {ui.text("leads-retail-3618", "Kothapet")}
                                <span
                                  className={ui.className("leads-retail-3619", "sub")}
                                  data-native-key="leads-retail-3619"
                                >
                                  {ui.text("leads-retail-3620", "Telangana")}
                                </span>
                              </td>
                              <td data-native-key="leads-retail-3621">
                                {ui.text("leads-retail-3622", "Hostel")}
                              </td>
                              <td
                                className={ui.className("leads-retail-3623", "r")}
                                data-native-key="leads-retail-3623"
                              >
                                <b
                                  className={ui.className("leads-retail-3624", "num")}
                                  data-native-key="leads-retail-3624"
                                >
                                  {ui.text("leads-retail-3625", "18")}
                                </b>
                                <span
                                  className={ui.className("leads-retail-3626", "lines sub")}
                                  data-native-key="leads-retail-3626"
                                >
                                  {ui.text("leads-retail-3627", "19 kg × 18")}
                                </span>
                              </td>
                              <td data-native-key="leads-retail-3628">
                                {ui.text("leads-retail-3629", "Total")}
                                <span
                                  className={ui.className("leads-retail-3630", "sub")}
                                  data-native-key="leads-retail-3630"
                                >
                                  {ui.text("leads-retail-3631", "Total Gas, Balanagar")}
                                </span>
                              </td>
                              <td
                                className={ui.className("leads-retail-3632", "r num")}
                                data-native-key="leads-retail-3632"
                              >
                                {ui.text("leads-retail-3633", "₹3.65 L")}
                                <span
                                  className={ui.className("leads-retail-3634", "sub")}
                                  data-native-key="leads-retail-3634"
                                >
                                  {ui.text("leads-retail-3635", "₹30,420 / month")}
                                </span>
                              </td>
                              <td
                                className={ui.className("leads-retail-3636", "r num")}
                                data-native-key="leads-retail-3636"
                              >
                                <b data-native-key="leads-retail-3637">{ui.text("leads-retail-3638", "0")}</b>
                                <span
                                  className={ui.className("leads-retail-3639", "scoreb")}
                                  data-native-key="leads-retail-3639"
                                >
                                  <i style={{ width: "0%" }} data-native-key="leads-retail-3640"></i>
                                </span>
                                <br data-native-key="leads-retail-3641" />
                                <span
                                  className={ui.className("leads-retail-3642", "pill won")}
                                  data-native-key="leads-retail-3642"
                                >
                                  {ui.text("leads-retail-3643", "Won")}
                                </span>
                              </td>
                              <td
                                className={ui.className("leads-retail-3644", "nowrap")}
                                data-native-key="leads-retail-3644"
                              >
                                <span
                                  className={ui.className("leads-retail-3645", "pill stage")}
                                  data-native-key="leads-retail-3645"
                                >
                                  {ui.text("leads-retail-3646", "Supplying")}
                                </span>
                              </td>
                              <td
                                className={ui.className("leads-retail-3647", "nowrap")}
                                data-native-key="leads-retail-3647"
                              >
                                {ui.text("leads-retail-3648", "—")}
                                <span
                                  className={ui.className("leads-retail-3649", "sub")}
                                  data-native-key="leads-retail-3649"
                                >
                                  {ui.text("leads-retail-3650", "refill due 03-Dec-2026")}
                                </span>
                              </td>
                              <td data-native-key="leads-retail-3651">
                                {ui.text("leads-retail-3652", "Ravi Kumar")}
                              </td>
                            </tr>
                          )}
                          {ui.visible("leads-retail-3653") && (
                            <tr
                              data-lid={"L-0411"}
                              data-native-key="leads-retail-3653"
                              onClick={(event) => ui.activate("leads-retail-3653", event)}
                            >
                              <td
                                className={ui.className("leads-retail-3654", "sno")}
                                data-native-key="leads-retail-3654"
                              ></td>
                              <td data-native-key="leads-retail-3655">
                                <span
                                  className={ui.className("leads-retail-3656", "co")}
                                  data-id={"L-0411"}
                                  role={"link"}
                                  tabIndex={"0"}
                                  data-native-key="leads-retail-3656"
                                  onClick={(event) => ui.activate("leads-retail-3656", event)}
                                >
                                  {ui.text("leads-retail-3657", "Sri Sai Sweets & Bakery")}
                                </span>
                                <span
                                  className={ui.className("leads-retail-3658", "sub mono")}
                                  data-native-key="leads-retail-3658"
                                >
                                  {ui.text("leads-retail-3659", "L-0411")}
                                </span>
                              </td>
                              <td data-native-key="leads-retail-3660">
                                {ui.text("leads-retail-3661", "B.N. Reddy Nagar")}
                                <span
                                  className={ui.className("leads-retail-3662", "sub")}
                                  data-native-key="leads-retail-3662"
                                >
                                  {ui.text("leads-retail-3663", "Telangana")}
                                </span>
                              </td>
                              <td data-native-key="leads-retail-3664">
                                {ui.text("leads-retail-3665", "Bakery")}
                              </td>
                              <td
                                className={ui.className("leads-retail-3666", "r")}
                                data-native-key="leads-retail-3666"
                              >
                                <b
                                  className={ui.className("leads-retail-3667", "num")}
                                  data-native-key="leads-retail-3667"
                                >
                                  {ui.text("leads-retail-3668", "30")}
                                </b>
                                <span
                                  className={ui.className("leads-retail-3669", "lines sub")}
                                  data-native-key="leads-retail-3669"
                                >
                                  {ui.text("leads-retail-3670", "19 kg × 30")}
                                </span>
                              </td>
                              <td data-native-key="leads-retail-3671">
                                {ui.text("leads-retail-3672", "Indane")}
                                <span
                                  className={ui.className("leads-retail-3673", "sub")}
                                  data-native-key="leads-retail-3673"
                                >
                                  {ui.text("leads-retail-3674", "Sri Sai Gas Agency")}
                                </span>
                              </td>
                              <td
                                className={ui.className("leads-retail-3675", "r num")}
                                data-native-key="leads-retail-3675"
                              >
                                {ui.text("leads-retail-3676", "₹6.08 L")}
                                <span
                                  className={ui.className("leads-retail-3677", "sub")}
                                  data-native-key="leads-retail-3677"
                                >
                                  {ui.text("leads-retail-3678", "₹50,700 / month")}
                                </span>
                              </td>
                              <td
                                className={ui.className("leads-retail-3679", "r num")}
                                data-native-key="leads-retail-3679"
                              >
                                <b data-native-key="leads-retail-3680">{ui.text("leads-retail-3681", "0")}</b>
                                <span
                                  className={ui.className("leads-retail-3682", "scoreb")}
                                  data-native-key="leads-retail-3682"
                                >
                                  <i style={{ width: "0%" }} data-native-key="leads-retail-3683"></i>
                                </span>
                                <br data-native-key="leads-retail-3684" />
                                <span
                                  className={ui.className("leads-retail-3685", "pill won")}
                                  data-native-key="leads-retail-3685"
                                >
                                  {ui.text("leads-retail-3686", "Won")}
                                </span>
                              </td>
                              <td
                                className={ui.className("leads-retail-3687", "nowrap")}
                                data-native-key="leads-retail-3687"
                              >
                                <span
                                  className={ui.className("leads-retail-3688", "pill stage")}
                                  data-native-key="leads-retail-3688"
                                >
                                  {ui.text("leads-retail-3689", "Supplying")}
                                </span>
                              </td>
                              <td
                                className={ui.className("leads-retail-3690", "nowrap")}
                                data-native-key="leads-retail-3690"
                              >
                                {ui.text("leads-retail-3691", "—")}
                                <span
                                  className={ui.className("leads-retail-3692", "sub")}
                                  data-native-key="leads-retail-3692"
                                >
                                  {ui.text("leads-retail-3693", "refill due 07-Dec-2026")}
                                </span>
                              </td>
                              <td data-native-key="leads-retail-3694">
                                {ui.text("leads-retail-3695", "Akshay")}
                              </td>
                            </tr>
                          )}
                        </>,
                      )}
                    </tbody>
                  </table>
                  <div
                    className={ui.className("leads-retail-3696", "v12empty muted")}
                    hidden={true}
                    style={{ padding: "24px", textAlign: "center" }}
                    data-native-key="leads-retail-3696"
                  >
                    {ui.text("leads-retail-3697", "No leads match these filters.")}
                  </div>
                </div>
                <div
                  className={ui.className("leads-retail-3698", "note v12foot")}
                  style={{ marginTop: "10px" }}
                  data-native-key="leads-retail-3698"
                >
                  {ui.text(
                    "leads-retail-3699",
                    "Score and priority come from the Admin’s retail rubric. Deal value = cylinders/month × our price × 12, with our price from the Admin price list.",
                  )}
                </div>
              </div>
              <div
                className={ui.className("leads-retail-3700", "v12pane")}
                data-seg={"teaas"}
                style={{ display: "none" }}
                data-native-key="leads-retail-3700"
                onClick={(event) => ui.activate("leads-retail-3700", event)}
              >
                <div
                  className={ui.className("leads-retail-3701", "kpis")}
                  data-native-key="leads-retail-3701"
                ></div>
                <div
                  className={ui.className("leads-retail-3702", "toolbar")}
                  data-native-key="leads-retail-3702"
                >
                  <div
                    className={ui.className("leads-retail-3703", "grow")}
                    data-native-key="leads-retail-3703"
                  >
                    <input
                      className={ui.className("leads-retail-3704", "input")}
                      data-f={"q"}
                      placeholder={"Search company, city, industry, equipment, fuel…"}
                      data-native-key="leads-retail-3704"
                      value={ui.value("leads-retail-3704", "")}
                      onChange={(event) => ui.change("leads-retail-3704", event.target.value, event)}
                    />
                  </div>
                  <select
                    className={ui.className("leads-retail-3705", "select")}
                    data-f={"stage"}
                    style={{ width: "150px" }}
                    data-native-key="leads-retail-3705"
                    value={ui.value("leads-retail-3705", "")}
                    onChange={(event) => ui.change("leads-retail-3705", event.target.value, event)}
                  >
                    <option data-native-key="leads-retail-3706">
                      {ui.text("leads-retail-3707", "All stages")}
                    </option>
                    <option data-native-key="leads-retail-3708">{ui.text("leads-retail-3709", "New")}</option>
                    <option data-native-key="leads-retail-3710">
                      {ui.text("leads-retail-3711", "Contacted")}
                    </option>
                    <option data-native-key="leads-retail-3712">
                      {ui.text("leads-retail-3713", "Qualified")}
                    </option>
                    <option data-native-key="leads-retail-3714">
                      {ui.text("leads-retail-3715", "Site Survey")}
                    </option>
                    <option data-native-key="leads-retail-3716">
                      {ui.text("leads-retail-3717", "Proposal Sent")}
                    </option>
                    <option data-native-key="leads-retail-3718">
                      {ui.text("leads-retail-3719", "Negotiation")}
                    </option>
                    <option data-native-key="leads-retail-3720">
                      {ui.text("leads-retail-3721", "On Hold")}
                    </option>
                    <option data-native-key="leads-retail-3722">{ui.text("leads-retail-3723", "Won")}</option>
                    <option data-native-key="leads-retail-3724">
                      {ui.text("leads-retail-3725", "Lost")}
                    </option>
                  </select>
                  <select
                    className={ui.className("leads-retail-3726", "select")}
                    data-f={"prio"}
                    style={{ width: "140px" }}
                    data-native-key="leads-retail-3726"
                    value={ui.value("leads-retail-3726", "")}
                    onChange={(event) => ui.change("leads-retail-3726", event.target.value, event)}
                  >
                    <option data-native-key="leads-retail-3727">
                      {ui.text("leads-retail-3728", "All priorities")}
                    </option>
                    <option data-native-key="leads-retail-3729">
                      {ui.text("leads-retail-3730", "High")}
                    </option>
                    <option data-native-key="leads-retail-3731">
                      {ui.text("leads-retail-3732", "Medium")}
                    </option>
                    <option data-native-key="leads-retail-3733">{ui.text("leads-retail-3734", "Low")}</option>
                  </select>
                  <select
                    className={ui.className("leads-retail-3735", "select")}
                    data-f={"owner"}
                    style={{ width: "190px" }}
                    data-native-key="leads-retail-3735"
                    value={ui.value("leads-retail-3735", "")}
                    onChange={(event) => ui.change("leads-retail-3735", event.target.value, event)}
                  >
                    <option data-native-key="leads-retail-3736">
                      {ui.text("leads-retail-3737", "All sales engineers")}
                    </option>
                    <option data-native-key="leads-retail-3738">
                      {ui.text("leads-retail-3739", "Akshay")}
                    </option>
                    <option data-native-key="leads-retail-3740">
                      {ui.text("leads-retail-3741", "Amit Patil")}
                    </option>
                    <option data-native-key="leads-retail-3742">
                      {ui.text("leads-retail-3743", "Anil")}
                    </option>
                    <option data-native-key="leads-retail-3744">
                      {ui.text("leads-retail-3745", "Bijay Nayak")}
                    </option>
                    <option data-native-key="leads-retail-3746">
                      {ui.text("leads-retail-3747", "Dhiraj")}
                    </option>
                    <option data-native-key="leads-retail-3748">
                      {ui.text("leads-retail-3749", "Naveen Kumar S")}
                    </option>
                    <option data-native-key="leads-retail-3750">
                      {ui.text("leads-retail-3751", "Ravi Kumar")}
                    </option>
                    <option data-native-key="leads-retail-3752">
                      {ui.text("leads-retail-3753", "Ravi Teja")}
                    </option>
                    <option data-native-key="leads-retail-3754">
                      {ui.text("leads-retail-3755", "Sneha Verma")}
                    </option>
                  </select>
                  <span
                    className={ui.className("leads-retail-3756", "muted v12cnt")}
                    style={{ marginLeft: "auto" }}
                    data-native-key="leads-retail-3756"
                  ></span>
                  <button
                    className={ui.className("leads-retail-3757", "btn primary")}
                    data-a={"new"}
                    type={"button"}
                    data-native-key="leads-retail-3757"
                    onClick={(event) => ui.activate("leads-retail-3757", event)}
                  >
                    {ui.text("leads-retail-3758", "+ New TEaaS lead")}
                  </button>
                </div>
                <div
                  className={ui.className("leads-retail-3759", "v12note note")}
                  style={{ margin: "0 0 8px" }}
                  data-native-key="leads-retail-3759"
                ></div>
                <div
                  className={ui.className("leads-retail-3760", "tablewrap")}
                  data-native-key="leads-retail-3760"
                >
                  <table style={{ minWidth: "1300px" }} data-native-key="leads-retail-3761">
                    <thead data-native-key="leads-retail-3762"></thead>
                    <tbody data-native-key="leads-retail-3763">{ui.rows("leads-retail-3763", <></>)}</tbody>
                  </table>
                  <div
                    className={ui.className("leads-retail-3764", "v12empty muted")}
                    hidden={true}
                    style={{ padding: "24px", textAlign: "center" }}
                    data-native-key="leads-retail-3764"
                  >
                    {ui.text("leads-retail-3765", "No leads match these filters.")}
                  </div>
                </div>
                <div
                  className={ui.className("leads-retail-3766", "note v12foot")}
                  style={{ marginTop: "10px" }}
                  data-native-key="leads-retail-3766"
                ></div>
              </div>
            </div>
          </div>
        </div>
        {ui.text("leads-retail-3767", "\n  \n\n")}
        {ui.text("leads-retail-3769", "\n\n  \n")}
      </section>
    </div>
  );
}
