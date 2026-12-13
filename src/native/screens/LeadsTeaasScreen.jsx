// Native JSX migrated from the supplied Grid design. No HTML parser or runtime scripts.
export default function LeadsTeaasScreen({ ui }) {
  return (
    <div className="native-document native-outer" data-native-screen="leads-teaas">
      <section
        className={ui.className("leads-teaas-1", "mockup-section active")}
        id={"leads"}
        data-native-key="leads-teaas-1"
      >
        {ui.text("leads-teaas-2", "\n  \n  ")}
        <div className={ui.className("leads-teaas-3", "app-shell")} data-native-key="leads-teaas-3">
          <aside className={ui.className("leads-teaas-4", "app-side")} data-native-key="leads-teaas-4">
            {ui.text("leads-teaas-5", "\n  ")}
            <a
              className={ui.className("leads-teaas-6", "brand")}
              href={"#overview"}
              title={"Back to the overview"}
              data-native-key="leads-teaas-6"
              onClick={(event) => ui.activate("leads-teaas-6", event)}
            >
              <span
                className={ui.className("leads-teaas-7", "brand-logo")}
                role={"img"}
                aria-label={"Clear Energy"}
                data-native-key="leads-teaas-7"
                onClick={(event) => ui.activate("leads-teaas-7", event)}
              ></span>
            </a>
            {ui.text("leads-teaas-8", "\n  ")}
            <nav className={ui.className("leads-teaas-9", "app-nav")} data-native-key="leads-teaas-9">
              {ui.text("leads-teaas-10", "\n    ")}
              <div className={ui.className("leads-teaas-11", "nav-group")} data-native-key="leads-teaas-11">
                <a
                  className={ui.className("leads-teaas-12", "nav-item")}
                  href={"#today"}
                  data-v4tab={"today"}
                  title={"Opens web tab 21 · Today"}
                  data-native-key="leads-teaas-12"
                  onClick={(event) => ui.activate("leads-teaas-12", event)}
                >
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
                    data-native-key="leads-teaas-13"
                  >
                    <circle cx={"12"} cy={"12"} r={"10"} data-native-key="leads-teaas-14"></circle>
                    <path d={"M12 6v6l4 2"} data-native-key="leads-teaas-15"></path>
                  </svg>
                  {ui.text("leads-teaas-16", "Today ")}
                  <span
                    className={ui.className("leads-teaas-17", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="leads-teaas-17"
                  >
                    {ui.text("leads-teaas-18", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("leads-teaas-19", "nav-item")}
                  href={"#dashboard"}
                  data-v4tab={"dashboard"}
                  title={"Opens web tab 22 · Dashboard"}
                  data-native-key="leads-teaas-19"
                  onClick={(event) => ui.activate("leads-teaas-19", event)}
                >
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
                    data-native-key="leads-teaas-20"
                  >
                    <rect x={"3"} y={"3"} width={"7"} height={"7"} data-native-key="leads-teaas-21"></rect>
                    <rect x={"14"} y={"3"} width={"7"} height={"7"} data-native-key="leads-teaas-22"></rect>
                    <rect x={"3"} y={"14"} width={"7"} height={"7"} data-native-key="leads-teaas-23"></rect>
                    <rect x={"14"} y={"14"} width={"7"} height={"7"} data-native-key="leads-teaas-24"></rect>
                  </svg>
                  {ui.text("leads-teaas-25", "Dashboard ")}
                  <span
                    className={ui.className("leads-teaas-26", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="leads-teaas-26"
                  >
                    {ui.text("leads-teaas-27", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("leads-teaas-28", "nav-item")}
                  href={"#task-filters"}
                  data-v4tab={"task-filters"}
                  title={"Opens web tab 15 · Task filters"}
                  data-native-key="leads-teaas-28"
                  onClick={(event) => ui.activate("leads-teaas-28", event)}
                >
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
                    data-native-key="leads-teaas-29"
                  >
                    <rect
                      x={"3"}
                      y={"3"}
                      width={"18"}
                      height={"18"}
                      rx={"2"}
                      data-native-key="leads-teaas-30"
                    ></rect>
                    <path d={"M9 11l2 2 4-4"} data-native-key="leads-teaas-31"></path>
                  </svg>
                  {ui.text("leads-teaas-32", "Tasks")}
                  <span
                    className={ui.className("leads-teaas-33", "cnt")}
                    data-v6cnt={"task-filters"}
                    data-native-key="leads-teaas-33"
                    onClick={(event) => ui.activate("leads-teaas-33", event)}
                  >
                    {ui.text("leads-teaas-34", "11")}
                  </span>
                </a>
                <a
                  className={ui.className("leads-teaas-35", "nav-item active")}
                  href={"#leads"}
                  data-v4tab={"leads"}
                  title={"Opens web tab 1 · Leads grid"}
                  data-native-key="leads-teaas-35"
                  onClick={(event) => ui.activate("leads-teaas-35", event)}
                >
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
                    data-native-key="leads-teaas-36"
                  >
                    <path d={"M3 3v18h18M7 14l4-4 4 4 5-5"} data-native-key="leads-teaas-37"></path>
                  </svg>
                  {ui.text("leads-teaas-38", "Leads")}
                  <span
                    className={ui.className("leads-teaas-39", "cnt")}
                    data-v6cnt={"leads"}
                    data-native-key="leads-teaas-39"
                    onClick={(event) => ui.activate("leads-teaas-39", event)}
                  >
                    {ui.text("leads-teaas-40", "26")}
                  </span>
                </a>
                <a
                  className={ui.className("leads-teaas-41", "nav-item")}
                  href={"#vendors"}
                  data-v4tab={"vendors"}
                  title={"Opens web tab 4 · Vendors"}
                  data-native-key="leads-teaas-41"
                  onClick={(event) => ui.activate("leads-teaas-41", event)}
                >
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
                    data-native-key="leads-teaas-42"
                  >
                    <path d={"M3 7h11v8H3zM14 10h4l3 3v2h-7z"} data-native-key="leads-teaas-43"></path>
                    <circle cx={"7"} cy={"17"} r={"2"} data-native-key="leads-teaas-44"></circle>
                    <circle cx={"17"} cy={"17"} r={"2"} data-native-key="leads-teaas-45"></circle>
                  </svg>
                  {ui.text("leads-teaas-46", "Vendors")}
                  <span
                    className={ui.className("leads-teaas-47", "cnt")}
                    data-v6cnt={"vendors"}
                    data-native-key="leads-teaas-47"
                    onClick={(event) => ui.activate("leads-teaas-47", event)}
                  >
                    {ui.text("leads-teaas-48", "11")}
                  </span>
                </a>
                <a
                  className={ui.className("leads-teaas-49", "nav-item")}
                  href={"#inventory"}
                  data-v4tab={"inventory"}
                  title={"Opens web tab 24 · Inventory"}
                  data-native-key="leads-teaas-49"
                  onClick={(event) => ui.activate("leads-teaas-49", event)}
                >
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
                    data-native-key="leads-teaas-50"
                  >
                    <path d={"M21 8l-9-5-9 5v8l9 5 9-5z"} data-native-key="leads-teaas-51"></path>
                    <path d={"M3 8l9 5 9-5M12 13v8"} data-native-key="leads-teaas-52"></path>
                  </svg>
                  {ui.text("leads-teaas-53", "Inventory ")}
                  <span
                    className={ui.className("leads-teaas-54", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="leads-teaas-54"
                  >
                    {ui.text("leads-teaas-55", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("leads-teaas-56", "nav-item")}
                  href={"#people"}
                  data-v4tab={"people"}
                  title={"Opens web tab 23 · People"}
                  data-native-key="leads-teaas-56"
                  onClick={(event) => ui.activate("leads-teaas-56", event)}
                >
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
                    data-native-key="leads-teaas-57"
                  >
                    <circle cx={"9"} cy={"7"} r={"4"} data-native-key="leads-teaas-58"></circle>
                    <path
                      d={"M2 21v-2a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v2"}
                      data-native-key="leads-teaas-59"
                    ></path>
                  </svg>
                  {ui.text("leads-teaas-60", "People ")}
                  <span
                    className={ui.className("leads-teaas-61", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="leads-teaas-61"
                  >
                    {ui.text("leads-teaas-62", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("leads-teaas-63", "nav-item")}
                  href={"#leave-appeals"}
                  data-v4tab={"leave-appeals"}
                  title={"Opens web tab 18 · Leave appeals"}
                  data-native-key="leads-teaas-63"
                  onClick={(event) => ui.activate("leads-teaas-63", event)}
                >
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
                    data-native-key="leads-teaas-64"
                  >
                    <rect
                      x={"3"}
                      y={"5"}
                      width={"18"}
                      height={"16"}
                      rx={"2"}
                      data-native-key="leads-teaas-65"
                    ></rect>
                    <path d={"M3 10h18M8 3v4M16 3v4M9 15l2 2 4-4"} data-native-key="leads-teaas-66"></path>
                  </svg>
                  {ui.text("leads-teaas-67", "Leave ")}
                  <span
                    className={ui.className("leads-teaas-68", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="leads-teaas-68"
                  >
                    {ui.text("leads-teaas-69", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("leads-teaas-70", "nav-item")}
                  href={"#field-activity"}
                  data-v4tab={"field-activity"}
                  title={"Opens tab 13 · Field Activity"}
                  data-native-key="leads-teaas-70"
                  onClick={(event) => ui.activate("leads-teaas-70", event)}
                >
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
                    data-native-key="leads-teaas-71"
                  >
                    <circle cx={"12"} cy={"10"} r={"3"} data-native-key="leads-teaas-72"></circle>
                    <path
                      d={"M12 2a8 8 0 0 0-8 8c0 6 8 12 8 12s8-6 8-12a8 8 0 0 0-8-8z"}
                      data-native-key="leads-teaas-73"
                    ></path>
                  </svg>
                  {ui.text("leads-teaas-74", "Field Activity")}
                </a>
                <a
                  className={ui.className("leads-teaas-75", "nav-item")}
                  href={"#announcements"}
                  data-v4tab={"announcements"}
                  title={"Opens web tab 19 · Announcements"}
                  data-native-key="leads-teaas-75"
                  onClick={(event) => ui.activate("leads-teaas-75", event)}
                >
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
                    data-native-key="leads-teaas-76"
                  >
                    <path
                      d={
                        "M3 11v2a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1zM15 8.5a5 5 0 0 1 0 7M18 6a8.5 8.5 0 0 1 0 12"
                      }
                      data-native-key="leads-teaas-77"
                    ></path>
                  </svg>
                  {ui.text("leads-teaas-78", "Announcements ")}
                  <span
                    className={ui.className("leads-teaas-79", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="leads-teaas-79"
                  >
                    {ui.text("leads-teaas-80", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("leads-teaas-81", "nav-item")}
                  href={"#reports"}
                  data-v4tab={"reports"}
                  title={"Opens web tab 10 · Reports & analytics"}
                  data-native-key="leads-teaas-81"
                  onClick={(event) => ui.activate("leads-teaas-81", event)}
                >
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
                    data-native-key="leads-teaas-82"
                  >
                    <path d={"M3 3v18h18"} data-native-key="leads-teaas-83"></path>
                    <rect x={"7"} y={"13"} width={"3"} height={"5"} data-native-key="leads-teaas-84"></rect>
                    <rect x={"12"} y={"9"} width={"3"} height={"9"} data-native-key="leads-teaas-85"></rect>
                    <rect x={"17"} y={"6"} width={"3"} height={"12"} data-native-key="leads-teaas-86"></rect>
                  </svg>
                  {ui.text("leads-teaas-87", "Reports")}
                </a>
              </div>
              {ui.text("leads-teaas-88", "\n    ")}
              <div className={ui.className("leads-teaas-89", "nav-group")} data-native-key="leads-teaas-89">
                <h6 data-native-key="leads-teaas-90">{ui.text("leads-teaas-91", "Admin")}</h6>
                <a
                  className={ui.className("leads-teaas-92", "nav-item")}
                  href={"#priority"}
                  data-v4tab={"priority"}
                  title={"Opens web tab 9 · Priority parameters"}
                  data-native-key="leads-teaas-92"
                  onClick={(event) => ui.activate("leads-teaas-92", event)}
                >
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
                    data-native-key="leads-teaas-93"
                  >
                    <path
                      d={"M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"}
                      data-native-key="leads-teaas-94"
                    ></path>
                  </svg>
                  {ui.text("leads-teaas-95", "Priority parameters")}
                </a>
                <a
                  className={ui.className("leads-teaas-96", "nav-item")}
                  href={"#masters"}
                  data-v4tab={"masters"}
                  title={"Opens web tab 11 · Masters"}
                  data-native-key="leads-teaas-96"
                  onClick={(event) => ui.activate("leads-teaas-96", event)}
                >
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
                    data-native-key="leads-teaas-97"
                  >
                    <ellipse cx={"12"} cy={"5"} rx={"8"} ry={"3"} data-native-key="leads-teaas-98"></ellipse>
                    <path
                      d={"M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"}
                      data-native-key="leads-teaas-99"
                    ></path>
                  </svg>
                  {ui.text("leads-teaas-100", "Masters")}
                  <span
                    className={ui.className("leads-teaas-101", "cnt v10cnt")}
                    title={"2 new items waiting for approval"}
                    data-native-key="leads-teaas-101"
                  >
                    {ui.text("leads-teaas-102", "2")}
                  </span>
                </a>
                <a
                  className={ui.className("leads-teaas-103", "nav-item")}
                  href={"#reporting-timings"}
                  data-v4tab={"reporting-timings:roles"}
                  title={"Opens web tab 20 · Settings › Roles & permissions"}
                  data-native-key="leads-teaas-103"
                  onClick={(event) => ui.activate("leads-teaas-103", event)}
                >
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
                    data-native-key="leads-teaas-104"
                  >
                    <path
                      d={"M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"}
                      data-native-key="leads-teaas-105"
                    ></path>
                    <path d={"M9 12l2 2 4-4"} data-native-key="leads-teaas-106"></path>
                  </svg>
                  {ui.text("leads-teaas-107", "Users & permissions")}
                </a>
                <a
                  className={ui.className("leads-teaas-108", "nav-item")}
                  href={"#reporting-timings"}
                  data-v4tab={"reporting-timings:offices"}
                  title={"Opens web tab 20 · Settings › Offices"}
                  data-native-key="leads-teaas-108"
                  onClick={(event) => ui.activate("leads-teaas-108", event)}
                >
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
                    data-native-key="leads-teaas-109"
                  >
                    <path
                      d={"M4 21V5l8-3v19M12 8h8v13M2 21h20M8 9h.01M8 13h.01M8 17h.01M16 12h.01M16 16h.01"}
                      data-native-key="leads-teaas-110"
                    ></path>
                  </svg>
                  {ui.text("leads-teaas-111", "Offices")}
                </a>
                <a
                  className={ui.className("leads-teaas-112", "nav-item")}
                  href={"#system-activity"}
                  data-v4tab={"system-activity"}
                  title={"Opens web tab 14 · System Activity"}
                  data-native-key="leads-teaas-112"
                  onClick={(event) => ui.activate("leads-teaas-112", event)}
                >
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
                    data-native-key="leads-teaas-113"
                  >
                    <path d={"M3 12h4l3-8 4 16 3-8h4"} data-native-key="leads-teaas-114"></path>
                  </svg>
                  {ui.text("leads-teaas-115", "System activity ")}
                  <span
                    className={ui.className("leads-teaas-116", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="leads-teaas-116"
                  >
                    {ui.text("leads-teaas-117", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("leads-teaas-118", "nav-item")}
                  href={"#reporting-timings"}
                  data-v4tab={"reporting-timings:timings"}
                  title={"Opens web tab 20 · Settings › Reporting timings"}
                  data-native-key="leads-teaas-118"
                  onClick={(event) => ui.activate("leads-teaas-118", event)}
                >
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
                    data-native-key="leads-teaas-119"
                  >
                    <circle cx={"12"} cy={"13"} r={"8"} data-native-key="leads-teaas-120"></circle>
                    <path d={"M12 9v4l2 2M10 2h4"} data-native-key="leads-teaas-121"></path>
                  </svg>
                  {ui.text("leads-teaas-122", "Reporting timings ")}
                  <span
                    className={ui.className("leads-teaas-123", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="leads-teaas-123"
                  >
                    {ui.text("leads-teaas-124", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("leads-teaas-125", "nav-item")}
                  href={"#reporting-timings"}
                  data-v4tab={"reporting-timings:general"}
                  title={"Opens web tab 20 · Settings › General"}
                  data-native-key="leads-teaas-125"
                  onClick={(event) => ui.activate("leads-teaas-125", event)}
                >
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
                    data-native-key="leads-teaas-126"
                  >
                    <circle cx={"12"} cy={"12"} r={"3"} data-native-key="leads-teaas-127"></circle>
                    <path
                      d={
                        "M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1 7 17M17 7l2.1-2.1"
                      }
                      data-native-key="leads-teaas-128"
                    ></path>
                  </svg>
                  {ui.text("leads-teaas-129", "Settings")}
                </a>
                <a
                  className={ui.className("leads-teaas-130", "nav-item")}
                  href={"#task-filters"}
                  data-v4tab={"task-filters:trash"}
                  title={"Opens web tab 15 · Admin › Trash"}
                  data-native-key="leads-teaas-130"
                  onClick={(event) => ui.activate("leads-teaas-130", event)}
                >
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
                    data-native-key="leads-teaas-131"
                  >
                    <path
                      d={"M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14M10 11v6M14 11v6"}
                      data-native-key="leads-teaas-132"
                    ></path>
                  </svg>
                  {ui.text("leads-teaas-133", "Trash ")}
                  <span
                    className={ui.className("leads-teaas-134", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="leads-teaas-134"
                  >
                    {ui.text("leads-teaas-135", "new")}
                  </span>
                </a>
              </div>
              {ui.text("leads-teaas-136", "\n  ")}
            </nav>
            {ui.text("leads-teaas-137", "\n  ")}
            <div
              className={ui.className("leads-teaas-138", "side-foot v5me")}
              role={"button"}
              tabIndex={"0"}
              aria-haspopup={"menu"}
              title={"Account · profile, help, sign out"}
              data-native-key="leads-teaas-138"
              onClick={(event) => ui.account(event)}
            >
              <div className={ui.className("leads-teaas-139", "avatar")} data-native-key="leads-teaas-139">
                {ui.identity("initials")}
              </div>
              <div data-native-key="leads-teaas-141">
                <div className={ui.className("leads-teaas-142", "ws-name")} data-native-key="leads-teaas-142">
                  {ui.identity("name")}
                </div>
                <div className={ui.className("leads-teaas-144", "ws-meta")} data-native-key="leads-teaas-144">
                  {ui.identity("meta")}
                </div>
              </div>
            </div>
            {ui.text("leads-teaas-146", "\n")}
          </aside>
          <div className={ui.className("leads-teaas-147", "app-main")} data-native-key="leads-teaas-147">
            <div className={ui.className("leads-teaas-148", "topbar")} data-native-key="leads-teaas-148">
              <div data-native-key="leads-teaas-149">
                <div className={ui.className("leads-teaas-150", "crumb")} data-native-key="leads-teaas-150">
                  <a
                    href={"#today"}
                    className={ui.className("leads-teaas-151", "v7cl")}
                    data-native-key="leads-teaas-151"
                    onClick={(event) => ui.activate("leads-teaas-151", event)}
                  >
                    {ui.text("leads-teaas-152", "Workspace")}
                  </a>
                  {ui.text("leads-teaas-153", " ")}
                  <i className={ui.className("leads-teaas-154", "v7cs")} data-native-key="leads-teaas-154">
                    {ui.text("leads-teaas-155", "›")}
                  </i>
                  {ui.text("leads-teaas-156", " ")}
                  <a
                    href={"#leads"}
                    className={ui.className("leads-teaas-157", "v7cl")}
                    data-native-key="leads-teaas-157"
                    onClick={(event) => ui.activate("leads-teaas-157", event)}
                  >
                    {ui.text("leads-teaas-158", "Leads")}
                  </a>
                  {ui.text("leads-teaas-159", " ")}
                  <i className={ui.className("leads-teaas-160", "v7cs")} data-native-key="leads-teaas-160">
                    {ui.text("leads-teaas-161", "›")}
                  </i>
                  {ui.text("leads-teaas-162", " ")}
                  <b data-native-key="leads-teaas-163">{ui.text("leads-teaas-164", "SAAS / TEaaS")}</b>
                </div>
                <h1 data-native-key="leads-teaas-165">{ui.heading("leads-teaas-166", "Leads")}</h1>
              </div>
              <div
                className={ui.className("leads-teaas-167", "seg v12tabs")}
                style={{ marginLeft: "14px" }}
                data-native-key="leads-teaas-167"
              >
                <button
                  type={"button"}
                  data-seg={"ind"}
                  className={ui.className("leads-teaas-168", "")}
                  aria-pressed={"false"}
                  data-native-key="leads-teaas-168"
                  onClick={(event) => ui.activate("leads-teaas-168", event)}
                >
                  {ui.text("leads-teaas-169", "Industrial")}
                </button>
                <button
                  type={"button"}
                  data-seg={"retail"}
                  className={ui.className("leads-teaas-170", "")}
                  aria-pressed={"false"}
                  data-native-key="leads-teaas-170"
                  onClick={(event) => ui.activate("leads-teaas-170", event)}
                >
                  {ui.text("leads-teaas-171", "Retail Business")}
                </button>
                <button
                  type={"button"}
                  data-seg={"teaas"}
                  aria-pressed={"true"}
                  className={ui.className("leads-teaas-172", "on")}
                  data-native-key="leads-teaas-172"
                  onClick={(event) => ui.activate("leads-teaas-172", event)}
                >
                  {ui.text("leads-teaas-173", "SAAS / TEaaS")}
                </button>
              </div>
              <span className={ui.className("leads-teaas-174", "mk")} data-native-key="leads-teaas-174">
                {ui.text("leads-teaas-175", "1")}
              </span>
              <div
                className={ui.className("leads-teaas-176", "cmdk")}
                role={"button"}
                tabIndex={"0"}
                title={"Search · ⌘K"}
                data-native-key="leads-teaas-176"
                onClick={(event) => ui.activate("leads-teaas-176", event)}
              >
                <svg
                  width={"16"}
                  height={"16"}
                  viewBox={"0 0 24 24"}
                  fill={"none"}
                  stroke={"currentColor"}
                  strokeWidth={"1.8"}
                  strokeLinecap={"round"}
                  strokeLinejoin={"round"}
                  data-native-key="leads-teaas-177"
                >
                  <circle cx={"11"} cy={"11"} r={"7"} data-native-key="leads-teaas-178"></circle>
                  <path d={"M20 20l-3.5-3.5"} data-native-key="leads-teaas-179"></path>
                </svg>
                {ui.text("leads-teaas-180", " Search leads, tasks, vendors… ")}
                <kbd data-native-key="leads-teaas-181">{ui.text("leads-teaas-182", "⌘K")}</kbd>
              </div>
            </div>
            {ui.text("leads-teaas-183", "\n")}
            <div className={ui.className("leads-teaas-184", "content")} data-native-key="leads-teaas-184">
              {ui.text("leads-teaas-185", "\n  ")}
              <div
                className={ui.className("leads-teaas-186", "kpis")}
                style={{ display: "none" }}
                data-native-key="leads-teaas-186"
              >
                {ui.text("leads-teaas-187", "\n    ")}
                <div className={ui.className("leads-teaas-188", "kpi")} data-native-key="leads-teaas-188">
                  <div
                    className={ui.className("leads-teaas-189", "v")}
                    id={"kOpen"}
                    data-native-key="leads-teaas-189"
                  >
                    {ui.text("leads-teaas-190", "26")}
                  </div>
                  <div className={ui.className("leads-teaas-191", "l")} data-native-key="leads-teaas-191">
                    {ui.text("leads-teaas-192", "Open leads")}
                  </div>
                  <div className={ui.className("leads-teaas-193", "s")} data-native-key="leads-teaas-193">
                    <span id={"kOpenS"} data-native-key="leads-teaas-194">
                      {ui.text("leads-teaas-195", "29 total · 3 won")}
                    </span>
                    <span className={ui.className("leads-teaas-196", "mk")} data-native-key="leads-teaas-196">
                      {ui.text("leads-teaas-197", "2")}
                    </span>
                  </div>
                </div>
                {ui.text("leads-teaas-198", "\n    ")}
                <div
                  className={ui.className("leads-teaas-199", "kpi good")}
                  data-native-key="leads-teaas-199"
                >
                  <div
                    className={ui.className("leads-teaas-200", "v")}
                    id={"kHigh"}
                    data-native-key="leads-teaas-200"
                  >
                    {ui.text("leads-teaas-201", "13")}
                  </div>
                  <div className={ui.className("leads-teaas-202", "l")} data-native-key="leads-teaas-202">
                    {ui.text("leads-teaas-203", "High priority")}
                  </div>
                  <div
                    className={ui.className("leads-teaas-204", "s")}
                    id={"kHighS"}
                    data-native-key="leads-teaas-204"
                  >
                    {ui.text("leads-teaas-205", "score ≥ 70 · 8 medium · 5 low")}
                  </div>
                </div>
                {ui.text("leads-teaas-206", "\n    ")}
                <div
                  className={ui.className("leads-teaas-207", "kpi alert v4-card")}
                  data-v4tab={"lead-followups"}
                  title={"Opens web tab 17 · Lead follow-ups"}
                  data-native-key="leads-teaas-207"
                  onClick={(event) => ui.activate("leads-teaas-207", event)}
                >
                  <div
                    className={ui.className("leads-teaas-208", "v")}
                    id={"kDue"}
                    data-native-key="leads-teaas-208"
                  >
                    {ui.text("leads-teaas-209", "9")}
                  </div>
                  <div className={ui.className("leads-teaas-210", "l")} data-native-key="leads-teaas-210">
                    {ui.text("leads-teaas-211", "Follow-ups due")}
                  </div>
                  <div
                    className={ui.className("leads-teaas-212", "s")}
                    id={"kDueS"}
                    data-native-key="leads-teaas-212"
                  >
                    {ui.text("leads-teaas-213", "6 overdue · 3 today")}
                  </div>
                  <span
                    className={ui.className("leads-teaas-214", "v4-kl")}
                    data-native-key="leads-teaas-214"
                  >
                    {ui.text("leads-teaas-215", "Follow-up reminders →")}
                  </span>
                </div>
                {ui.text("leads-teaas-216", "\n    ")}
                <div className={ui.className("leads-teaas-217", "kpi")} data-native-key="leads-teaas-217">
                  <div
                    className={ui.className("leads-teaas-218", "v")}
                    id={"kKg"}
                    data-native-key="leads-teaas-218"
                  >
                    {ui.text("leads-teaas-219", "1,013 t")}
                  </div>
                  <div className={ui.className("leads-teaas-220", "l")} data-native-key="leads-teaas-220">
                    {ui.text("leads-teaas-221", "Pipeline · LPG / month")}
                  </div>
                  <div
                    className={ui.className("leads-teaas-222", "s")}
                    id={"kKgS"}
                    data-native-key="leads-teaas-222"
                  >
                    {ui.text("leads-teaas-223", "≈ 79 × 425 kg cylinders a day")}
                  </div>
                </div>
                {ui.text("leads-teaas-224", "\n    ")}
                <div
                  className={ui.className("leads-teaas-225", "kpi good")}
                  data-native-key="leads-teaas-225"
                >
                  <div
                    className={ui.className("leads-teaas-226", "v")}
                    id={"kSav"}
                    data-native-key="leads-teaas-226"
                  >
                    {ui.text("leads-teaas-227", "₹3.14 Cr")}
                  </div>
                  <div className={ui.className("leads-teaas-228", "l")} data-native-key="leads-teaas-228">
                    {ui.text("leads-teaas-229", "Customer savings / month")}
                  </div>
                  <div className={ui.className("leads-teaas-230", "s")} data-native-key="leads-teaas-230">
                    {ui.text("leads-teaas-231", "open leads at Dec-2026 prices")}
                  </div>
                </div>
                {ui.text("leads-teaas-232", "\n    ")}
                <div className={ui.className("leads-teaas-233", "kpi")} data-native-key="leads-teaas-233">
                  <div
                    className={ui.className("leads-teaas-234", "v")}
                    id={"kWon"}
                    data-native-key="leads-teaas-234"
                  >
                    {ui.text("leads-teaas-235", "290 t")}
                  </div>
                  <div className={ui.className("leads-teaas-236", "l")} data-native-key="leads-teaas-236">
                    {ui.text("leads-teaas-237", "Won · LPG / month")}
                  </div>
                  <div
                    className={ui.className("leads-teaas-238", "s")}
                    id={"kWonS"}
                    data-native-key="leads-teaas-238"
                  >
                    {ui.text("leads-teaas-239", "3 plants supplied")}
                  </div>
                </div>
                {ui.text("leads-teaas-240", "\n  ")}
              </div>
              {ui.text("leads-teaas-241", "\n  ")}
              <div
                className={ui.className("leads-teaas-242", "toolbar")}
                style={{ flexWrap: "wrap", rowGap: "8px", display: "none" }}
                data-native-key="leads-teaas-242"
              >
                {ui.text("leads-teaas-243", "\n    ")}
                <div className={ui.className("leads-teaas-244", "grow")} data-native-key="leads-teaas-244">
                  <input
                    className={ui.className("leads-teaas-245", "input")}
                    id={"ldQ"}
                    placeholder={"Search company, city, state, contact, phone, notes…"}
                    data-native-key="leads-teaas-245"
                    value={ui.value("leads-teaas-245", "")}
                    onChange={(event) => ui.change("leads-teaas-245", event.target.value, event)}
                  />
                </div>
                {ui.text("leads-teaas-246", "\n    ")}
                <select
                  className={ui.className("leads-teaas-247", "select")}
                  id={"ldState"}
                  style={{ width: "150px" }}
                  data-native-key="leads-teaas-247"
                  value={ui.value("leads-teaas-247", "")}
                  onChange={(event) => ui.change("leads-teaas-247", event.target.value, event)}
                >
                  <option data-native-key="leads-teaas-248">
                    {ui.text("leads-teaas-249", "All states")}
                  </option>
                  <option data-native-key="leads-teaas-250">{ui.text("leads-teaas-251", "Telangana")}</option>
                  <option data-native-key="leads-teaas-252">
                    {ui.text("leads-teaas-253", "Andhra Pradesh")}
                  </option>
                  <option data-native-key="leads-teaas-254">{ui.text("leads-teaas-255", "Karnataka")}</option>
                  <option data-native-key="leads-teaas-256">{ui.text("leads-teaas-257", "Odisha")}</option>
                  <option data-native-key="leads-teaas-258">
                    {ui.text("leads-teaas-259", "Maharashtra")}
                  </option>
                </select>
                {ui.text("leads-teaas-260", "\n    ")}
                <select
                  className={ui.className("leads-teaas-261", "select")}
                  id={"ldOwner"}
                  style={{ width: "210px" }}
                  data-native-key="leads-teaas-261"
                  value={ui.value("leads-teaas-261", "")}
                  onChange={(event) => ui.change("leads-teaas-261", event.target.value, event)}
                >
                  <option data-native-key="leads-teaas-262">
                    {ui.text("leads-teaas-263", "All sales engineers")}
                  </option>
                  <option data-native-key="leads-teaas-264">
                    {ui.text("leads-teaas-265", "Sneha Verma · Telangana")}
                  </option>
                  <option data-native-key="leads-teaas-266">
                    {ui.text("leads-teaas-267", "Akshay · Telangana")}
                  </option>
                  <option data-native-key="leads-teaas-268">
                    {ui.text("leads-teaas-269", "Ravi Kumar · Telangana")}
                  </option>
                  <option data-native-key="leads-teaas-270">
                    {ui.text("leads-teaas-271", "Anil · Telangana")}
                  </option>
                  <option data-native-key="leads-teaas-272">
                    {ui.text("leads-teaas-273", "Dhiraj · Telangana")}
                  </option>
                  <option data-native-key="leads-teaas-274">
                    {ui.text("leads-teaas-275", "Naveen Kumar S · Andhra Pradesh")}
                  </option>
                  <option data-native-key="leads-teaas-276">
                    {ui.text("leads-teaas-277", "Ravi Teja · Karnataka")}
                  </option>
                  <option data-native-key="leads-teaas-278">
                    {ui.text("leads-teaas-279", "Bijay Nayak · Odisha")}
                  </option>
                  <option data-native-key="leads-teaas-280">
                    {ui.text("leads-teaas-281", "Amit Patil · Maharashtra")}
                  </option>
                  <option data-native-key="leads-teaas-282">
                    {ui.text("leads-teaas-283", "Unassigned")}
                  </option>
                </select>
                <span className={ui.className("leads-teaas-284", "mk")} data-native-key="leads-teaas-284">
                  {ui.text("leads-teaas-285", "3")}
                </span>
                {ui.text("leads-teaas-286", "\n    ")}
                <select
                  className={ui.className("leads-teaas-287", "select")}
                  id={"ldStage"}
                  style={{ width: "140px" }}
                  data-native-key="leads-teaas-287"
                  value={ui.value("leads-teaas-287", "")}
                  onChange={(event) => ui.change("leads-teaas-287", event.target.value, event)}
                >
                  <option data-native-key="leads-teaas-288">
                    {ui.text("leads-teaas-289", "All stages")}
                  </option>
                  <option data-native-key="leads-teaas-290">{ui.text("leads-teaas-291", "New")}</option>
                  <option data-native-key="leads-teaas-292">{ui.text("leads-teaas-293", "Contacted")}</option>
                  <option data-native-key="leads-teaas-294">{ui.text("leads-teaas-295", "Qualified")}</option>
                  <option data-native-key="leads-teaas-296">
                    {ui.text("leads-teaas-297", "Site Survey")}
                  </option>
                  <option data-native-key="leads-teaas-298">
                    {ui.text("leads-teaas-299", "Proposal Sent")}
                  </option>
                  <option data-native-key="leads-teaas-300">
                    {ui.text("leads-teaas-301", "Negotiation")}
                  </option>
                  <option data-native-key="leads-teaas-302">{ui.text("leads-teaas-303", "On Hold")}</option>
                  <option data-native-key="leads-teaas-304">{ui.text("leads-teaas-305", "Won")}</option>
                  <option data-native-key="leads-teaas-306">{ui.text("leads-teaas-307", "Lost")}</option>
                </select>
                {ui.text("leads-teaas-308", "\n    ")}
                <select
                  className={ui.className("leads-teaas-309", "select")}
                  id={"ldFuel"}
                  style={{ width: "130px" }}
                  data-native-key="leads-teaas-309"
                  value={ui.value("leads-teaas-309", "")}
                  onChange={(event) => ui.change("leads-teaas-309", event.target.value, event)}
                >
                  <option data-native-key="leads-teaas-310">{ui.text("leads-teaas-311", "All fuels")}</option>
                  <optgroup label={"Liquid fuels"} data-native-key="leads-teaas-312">
                    <option data-native-key="leads-teaas-313">
                      {ui.text("leads-teaas-314", "Furnace oil (FO)")}
                    </option>
                    <option data-native-key="leads-teaas-315">
                      {ui.text("leads-teaas-316", "LSHS (low-sulphur heavy stock)")}
                    </option>
                    <option data-native-key="leads-teaas-317">
                      {ui.text("leads-teaas-318", "Light diesel oil (LDO)")}
                    </option>
                    <option data-native-key="leads-teaas-319">
                      {ui.text("leads-teaas-320", "HSD / diesel")}
                    </option>
                    <option data-native-key="leads-teaas-321">
                      {ui.text("leads-teaas-322", "SKO / kerosene")}
                    </option>
                    <option data-native-key="leads-teaas-323">
                      {ui.text("leads-teaas-324", "Tyre pyrolysis oil (sold as LDO)")}
                    </option>
                    <option data-native-key="leads-teaas-325">
                      {ui.text("leads-teaas-326", "Plastic pyrolysis oil")}
                    </option>
                    <option data-native-key="leads-teaas-327">
                      {ui.text("leads-teaas-328", "Used / waste lube oil")}
                    </option>
                    <option data-native-key="leads-teaas-329">
                      {ui.text("leads-teaas-330", "Biodiesel (B100)")}
                    </option>
                    <option data-native-key="leads-teaas-331">{ui.text("leads-teaas-332", "Naphtha")}</option>
                    <option data-native-key="leads-teaas-333">
                      {ui.text("leads-teaas-334", "Spent solvent (co-fired)")}
                    </option>
                  </optgroup>
                  <optgroup label={"Solid fuels"} data-native-key="leads-teaas-335">
                    <option data-native-key="leads-teaas-336">
                      {ui.text("leads-teaas-337", "Indian coal (G-grade)")}
                    </option>
                    <option data-native-key="leads-teaas-338">
                      {ui.text("leads-teaas-339", "Imported coal")}
                    </option>
                    <option data-native-key="leads-teaas-340">{ui.text("leads-teaas-341", "Lignite")}</option>
                    <option data-native-key="leads-teaas-342">
                      {ui.text("leads-teaas-343", "Pet coke")}
                    </option>
                    <option data-native-key="leads-teaas-344">
                      {ui.text("leads-teaas-345", "Met / foundry coke")}
                    </option>
                    <option data-native-key="leads-teaas-346">
                      {ui.text("leads-teaas-347", "Firewood")}
                    </option>
                    <option data-native-key="leads-teaas-348">
                      {ui.text("leads-teaas-349", "Biomass briquettes / pellets")}
                    </option>
                    <option data-native-key="leads-teaas-350">
                      {ui.text("leads-teaas-351", "Rice husk")}
                    </option>
                    <option data-native-key="leads-teaas-352">{ui.text("leads-teaas-353", "Bagasse")}</option>
                    <option data-native-key="leads-teaas-354">
                      {ui.text("leads-teaas-355", "Saw dust / wood chips")}
                    </option>
                    <option data-native-key="leads-teaas-356">
                      {ui.text("leads-teaas-357", "Groundnut / coconut shell")}
                    </option>
                    <option data-native-key="leads-teaas-358">
                      {ui.text("leads-teaas-359", "Agro-waste (mustard husk, cotton stalk)")}
                    </option>
                    <option data-native-key="leads-teaas-360">
                      {ui.text("leads-teaas-361", "Charcoal")}
                    </option>
                    <option data-native-key="leads-teaas-362">
                      {ui.text("leads-teaas-363", "Cow-dung cake")}
                    </option>
                    <option data-native-key="leads-teaas-364">
                      {ui.text("leads-teaas-365", "RDF / MSW pellets")}
                    </option>
                  </optgroup>
                </select>
                {ui.text("leads-teaas-366", "\n    ")}
                <select
                  className={ui.className("leads-teaas-367", "select")}
                  id={"ldPlant"}
                  style={{ width: "150px" }}
                  data-native-key="leads-teaas-367"
                  value={ui.value("leads-teaas-367", "")}
                  onChange={(event) => ui.change("leads-teaas-367", event.target.value, event)}
                >
                  <option data-native-key="leads-teaas-368">
                    {ui.text("leads-teaas-369", "All plant types")}
                  </option>
                  <option data-native-key="leads-teaas-370">
                    {ui.text("leads-teaas-371", "Asphalt / hot mix plants")}
                  </option>
                  <option data-native-key="leads-teaas-372">
                    {ui.text("leads-teaas-373", "Hot-dip galvanizing")}
                  </option>
                  <option data-native-key="leads-teaas-374">
                    {ui.text("leads-teaas-375", "Pharma & bulk drugs")}
                  </option>
                  <option data-native-key="leads-teaas-376">
                    {ui.text("leads-teaas-377", "Food processing")}
                  </option>
                  <option data-native-key="leads-teaas-378">
                    {ui.text("leads-teaas-379", "Bakery & biscuits")}
                  </option>
                  <option data-native-key="leads-teaas-380">{ui.text("leads-teaas-381", "Dairy")}</option>
                  <option data-native-key="leads-teaas-382">
                    {ui.text("leads-teaas-383", "Edible oil refinery / solvent extraction")}
                  </option>
                  <option data-native-key="leads-teaas-384">
                    {ui.text("leads-teaas-385", "Textiles, dyeing & processing")}
                  </option>
                  <option data-native-key="leads-teaas-386">
                    {ui.text("leads-teaas-387", "Chemicals, dyes & paints")}
                  </option>
                  <option data-native-key="leads-teaas-388">
                    {ui.text("leads-teaas-389", "Powder coating & paint shops")}
                  </option>
                  <option data-native-key="leads-teaas-390">
                    {ui.text("leads-teaas-391", "Forging & heat treatment")}
                  </option>
                  <option data-native-key="leads-teaas-392">{ui.text("leads-teaas-393", "Foundry")}</option>
                  <option data-native-key="leads-teaas-394">
                    {ui.text("leads-teaas-395", "Steel re-rolling mills")}
                  </option>
                  <option data-native-key="leads-teaas-396">
                    {ui.text("leads-teaas-397", "Aluminium & non-ferrous")}
                  </option>
                  <option data-native-key="leads-teaas-398">
                    {ui.text("leads-teaas-399", "Ceramics, tiles & sanitaryware")}
                  </option>
                  <option data-native-key="leads-teaas-400">{ui.text("leads-teaas-401", "Glass")}</option>
                  <option data-native-key="leads-teaas-402">
                    {ui.text("leads-teaas-403", "Rubber & tyre")}
                  </option>
                  <option data-native-key="leads-teaas-404">
                    {ui.text("leads-teaas-405", "Paper & corrugated packaging")}
                  </option>
                  <option data-native-key="leads-teaas-406">
                    {ui.text("leads-teaas-407", "Distillery & brewery")}
                  </option>
                  <option data-native-key="leads-teaas-408">
                    {ui.text("leads-teaas-409", "Hotels, hospitals & laundries")}
                  </option>
                  <option data-native-key="leads-teaas-410">
                    {ui.text("leads-teaas-411", "Agro processing (rice, spices, tea, seeds)")}
                  </option>
                  <option data-native-key="leads-teaas-412">
                    {ui.text("leads-teaas-413", "Plastics & PVC")}
                  </option>
                  <option data-native-key="leads-teaas-414">{ui.text("leads-teaas-415", "Other")}</option>
                  <option data-native-key="leads-teaas-416">
                    {ui.text("leads-teaas-417", "Bitumen emulsion / modified bitumen")}
                  </option>
                  <option data-native-key="leads-teaas-418">
                    {ui.text("leads-teaas-419", "Ready-mix concrete / aggregate & sand drying")}
                  </option>
                  <option data-native-key="leads-teaas-420">
                    {ui.text("leads-teaas-421", "Precast concrete / AAC blocks")}
                  </option>
                  <option data-native-key="leads-teaas-422">
                    {ui.text("leads-teaas-423", "Cement & lime (mini kilns)")}
                  </option>
                  <option data-native-key="leads-teaas-424">
                    {ui.text("leads-teaas-425", "Wire drawing & annealing")}
                  </option>
                  <option data-native-key="leads-teaas-426">
                    {ui.text("leads-teaas-427", "Steel pipe & tube")}
                  </option>
                  <option data-native-key="leads-teaas-428">
                    {ui.text("leads-teaas-429", "Lead / zinc / battery recycling")}
                  </option>
                  <option data-native-key="leads-teaas-430">
                    {ui.text("leads-teaas-431", "Auto components")}
                  </option>
                  <option data-native-key="leads-teaas-432">
                    {ui.text("leads-teaas-433", "Electroplating / anodising")}
                  </option>
                  <option data-native-key="leads-teaas-434">
                    {ui.text("leads-teaas-435", "Agrochemicals & fertilisers")}
                  </option>
                  <option data-native-key="leads-teaas-436">
                    {ui.text("leads-teaas-437", "Resins, adhesives & polymers")}
                  </option>
                  <option data-native-key="leads-teaas-438">
                    {ui.text("leads-teaas-439", "Soap, detergent & cosmetics")}
                  </option>
                  <option data-native-key="leads-teaas-440">
                    {ui.text("leads-teaas-441", "Lubricants & grease blending")}
                  </option>
                  <option data-native-key="leads-teaas-442">
                    {ui.text("leads-teaas-443", "Solvent recovery / incineration")}
                  </option>
                  <option data-native-key="leads-teaas-444">
                    {ui.text("leads-teaas-445", "Snacks, namkeen & noodles")}
                  </option>
                  <option data-native-key="leads-teaas-446">
                    {ui.text("leads-teaas-447", "Beverages & bottling")}
                  </option>
                  <option data-native-key="leads-teaas-448">
                    {ui.text("leads-teaas-449", "Sugar & jaggery")}
                  </option>
                  <option data-native-key="leads-teaas-450">
                    {ui.text("leads-teaas-451", "Cashew & nut processing")}
                  </option>
                  <option data-native-key="leads-teaas-452">
                    {ui.text("leads-teaas-453", "Feed mills (cattle / poultry / aqua)")}
                  </option>
                  <option data-native-key="leads-teaas-454">
                    {ui.text("leads-teaas-455", "Seafood, meat & poultry processing")}
                  </option>
                  <option data-native-key="leads-teaas-456">
                    {ui.text("leads-teaas-457", "Tobacco curing")}
                  </option>
                  <option data-native-key="leads-teaas-458">
                    {ui.text("leads-teaas-459", "Cold storage / ice plants (absorption)")}
                  </option>
                  <option data-native-key="leads-teaas-460">
                    {ui.text("leads-teaas-461", "Spinning & weaving (sizing)")}
                  </option>
                  <option data-native-key="leads-teaas-462">
                    {ui.text("leads-teaas-463", "Garment laundry & finishing")}
                  </option>
                  <option data-native-key="leads-teaas-464">
                    {ui.text("leads-teaas-465", "Leather tanning & finishing")}
                  </option>
                  <option data-native-key="leads-teaas-466">
                    {ui.text("leads-teaas-467", "Printing & lamination")}
                  </option>
                  <option data-native-key="leads-teaas-468">
                    {ui.text("leads-teaas-469", "Refractory & insulation")}
                  </option>
                  <option data-native-key="leads-teaas-470">
                    {ui.text("leads-teaas-471", "Enamel, frit & glaze")}
                  </option>
                  <option data-native-key="leads-teaas-472">
                    {ui.text("leads-teaas-473", "FRP & composites")}
                  </option>
                  <option data-native-key="leads-teaas-474">
                    {ui.text("leads-teaas-475", "Foam, mattress & coir")}
                  </option>
                  <option data-native-key="leads-teaas-476">
                    {ui.text("leads-teaas-477", "Plywood, timber & MDF")}
                  </option>
                  <option data-native-key="leads-teaas-478">
                    {ui.text("leads-teaas-479", "Match, agarbatti & candles")}
                  </option>
                  <option data-native-key="leads-teaas-480">
                    {ui.text("leads-teaas-481", "Crematoria")}
                  </option>
                  <option data-native-key="leads-teaas-482">
                    {ui.text("leads-teaas-483", "Laboratories & R&D")}
                  </option>
                  <option data-native-key="leads-teaas-484">
                    {ui.text("leads-teaas-485", "DG-set / captive power")}
                  </option>
                  <option data-native-key="leads-teaas-486">
                    {ui.text("leads-teaas-487", "Captive steam / hot-water utility")}
                  </option>
                  <option data-native-key="leads-teaas-488">
                    {ui.text("leads-teaas-489", "Cooling via absorption chiller")}
                  </option>
                </select>
                {ui.text("leads-teaas-490", "\n    ")}
                <select
                  className={ui.className("leads-teaas-491", "select")}
                  id={"ldPrio"}
                  style={{ width: "130px" }}
                  data-native-key="leads-teaas-491"
                  value={ui.value("leads-teaas-491", "")}
                  onChange={(event) => ui.change("leads-teaas-491", event.target.value, event)}
                >
                  <option data-native-key="leads-teaas-492">
                    {ui.text("leads-teaas-493", "All priorities")}
                  </option>
                  <option data-native-key="leads-teaas-494">{ui.text("leads-teaas-495", "High")}</option>
                  <option data-native-key="leads-teaas-496">{ui.text("leads-teaas-497", "Medium")}</option>
                  <option data-native-key="leads-teaas-498">{ui.text("leads-teaas-499", "Low")}</option>
                  <option data-native-key="leads-teaas-500">{ui.text("leads-teaas-501", "Won")}</option>
                </select>
                {ui.text("leads-teaas-502", "\n  ")}
              </div>
              {ui.text("leads-teaas-503", "\n  ")}
              <div
                className={ui.className("leads-teaas-504", "toolbar")}
                style={{ marginTop: "-4px", display: "none" }}
                data-native-key="leads-teaas-504"
              >
                {ui.text("leads-teaas-505", "\n    ")}
                <span
                  className={ui.className("leads-teaas-506", "chip")}
                  id={"ldMineChip"}
                  style={{ cursor: "pointer" }}
                  data-native-key="leads-teaas-506"
                >
                  {ui.text("leads-teaas-507", "My leads")}
                </span>
                {ui.text("leads-teaas-508", "\n    ")}
                <span
                  className={ui.className("leads-teaas-509", "chip")}
                  id={"ldDueChip"}
                  style={{ cursor: "pointer" }}
                  data-native-key="leads-teaas-509"
                >
                  {ui.text("leads-teaas-510", "Follow-ups due ")}
                  <span className={ui.className("leads-teaas-511", "cnt")} data-native-key="leads-teaas-511">
                    {ui.text("leads-teaas-512", "9")}
                  </span>
                </span>
                {ui.text("leads-teaas-513", "\n    ")}
                <span
                  className={ui.className("leads-teaas-514", "chip")}
                  id={"ldOpenChip"}
                  style={{ cursor: "pointer" }}
                  data-native-key="leads-teaas-514"
                >
                  {ui.text("leads-teaas-515", "Open only")}
                </span>
                {ui.text("leads-teaas-516", "\n    ")}
                <a
                  href={"#"}
                  id={"ldClear"}
                  hidden={true}
                  style={{ fontSize: "12px", fontWeight: "600", color: "var(--primary)" }}
                  data-native-key="leads-teaas-517"
                  onClick={(event) => ui.activate("leads-teaas-517", event)}
                >
                  {ui.text("leads-teaas-518", "Clear filters")}
                </a>
                {ui.text("leads-teaas-519", "\n    ")}
                <span
                  id={"ldScope"}
                  style={{ fontSize: "12px", color: "var(--muted)" }}
                  data-native-key="leads-teaas-520"
                ></span>
                {ui.text("leads-teaas-521", "\n    ")}
                <span style={{ flex: "1" }} data-native-key="leads-teaas-522"></span>
                {ui.text("leads-teaas-523", "\n    ")}
                <span
                  className={ui.className("leads-teaas-524", "count")}
                  id={"ldCount"}
                  data-native-key="leads-teaas-524"
                >
                  {ui.text("leads-teaas-525", "29 of 29")}
                </span>
                {ui.text("leads-teaas-526", "\n    ")}
                <button
                  className={ui.className("leads-teaas-527", "btn")}
                  type={"button"}
                  data-native-key="leads-teaas-527"
                  onClick={(event) => ui.activate("leads-teaas-527", event)}
                >
                  <svg
                    width={"16"}
                    height={"16"}
                    viewBox={"0 0 24 24"}
                    fill={"none"}
                    stroke={"currentColor"}
                    strokeWidth={"1.8"}
                    strokeLinecap={"round"}
                    strokeLinejoin={"round"}
                    data-native-key="leads-teaas-528"
                  >
                    <path d={"M12 21V9M6 13l6-6 6 6M4 3h16"} data-native-key="leads-teaas-529"></path>
                  </svg>
                  {ui.text("leads-teaas-530", " Import")}
                </button>
                {ui.text("leads-teaas-531", "\n    ")}
                <button
                  className={ui.className("leads-teaas-532", "btn")}
                  type={"button"}
                  data-native-key="leads-teaas-532"
                  onClick={(event) => ui.activate("leads-teaas-532", event)}
                >
                  <svg
                    width={"16"}
                    height={"16"}
                    viewBox={"0 0 24 24"}
                    fill={"none"}
                    stroke={"currentColor"}
                    strokeWidth={"1.8"}
                    strokeLinecap={"round"}
                    strokeLinejoin={"round"}
                    data-native-key="leads-teaas-533"
                  >
                    <path d={"M12 3v12M6 11l6 6 6-6M4 21h16"} data-native-key="leads-teaas-534"></path>
                  </svg>
                  {ui.text("leads-teaas-535", " Download ")}
                  <span
                    className={ui.className("leads-teaas-536", "muted")}
                    data-native-key="leads-teaas-536"
                  >
                    {ui.text("leads-teaas-537", "CSV · Excel")}
                  </span>
                </button>
                <span className={ui.className("leads-teaas-538", "mk")} data-native-key="leads-teaas-538">
                  {ui.text("leads-teaas-539", "9")}
                </span>
                {ui.text("leads-teaas-540", "\n    ")}
                <button
                  className={ui.className("leads-teaas-541", "btn primary")}
                  type={"button"}
                  data-native-key="leads-teaas-541"
                  onClick={(event) => ui.activate("leads-teaas-541", event)}
                >
                  <svg
                    width={"16"}
                    height={"16"}
                    viewBox={"0 0 24 24"}
                    fill={"none"}
                    stroke={"currentColor"}
                    strokeWidth={"1.8"}
                    strokeLinecap={"round"}
                    strokeLinejoin={"round"}
                    data-native-key="leads-teaas-542"
                  >
                    <path d={"M12 5v14M5 12h14"} data-native-key="leads-teaas-543"></path>
                  </svg>
                  {ui.text("leads-teaas-544", " New lead")}
                </button>
                {ui.text("leads-teaas-545", "\n  ")}
              </div>
              {ui.text("leads-teaas-546", "\n  ")}
              <div
                className={ui.className("leads-teaas-547", "v12note")}
                style={{ display: "none" }}
                data-native-key="leads-teaas-547"
              >
                {ui.text("leads-teaas-548", "Sorted by ")}
                <b data-native-key="leads-teaas-549">{ui.text("leads-teaas-550", "Score")}</b>
                {ui.text(
                  "leads-teaas-551",
                  ", high to low. Click any column heading to sort; click again to reverse.",
                )}
              </div>
              <div
                className={ui.className("leads-teaas-552", "tablewrap")}
                style={{ display: "none" }}
                data-native-key="leads-teaas-552"
              >
                <table data-native-key="leads-teaas-553">
                  {ui.text("leads-teaas-554", "\n    ")}
                  <thead data-native-key="leads-teaas-555">
                    <tr
                      data-native-key="leads-teaas-556"
                      onClick={(event) => ui.activate("leads-teaas-556", event)}
                    >
                      <th
                        className={ui.className("leads-teaas-557", "sno")}
                        data-native-key="leads-teaas-557"
                        onClick={(event) => ui.activate("leads-teaas-557", event)}
                      >
                        {ui.text("leads-teaas-558", "S.No")}
                      </th>
                      <th
                        className={ui.className("leads-teaas-559", "v12s")}
                        tabIndex={"0"}
                        title={"Sort by Company"}
                        aria-sort={"none"}
                        data-native-key="leads-teaas-559"
                        onClick={(event) => ui.activate("leads-teaas-559", event)}
                      >
                        {ui.text("leads-teaas-560", "Company")}
                        <span
                          className={ui.className("leads-teaas-561", "v12a")}
                          aria-hidden={"true"}
                          data-native-key="leads-teaas-561"
                        >
                          {ui.text("leads-teaas-562", "▾")}
                        </span>
                      </th>
                      <th
                        className={ui.className("leads-teaas-563", "v12s")}
                        tabIndex={"0"}
                        title={"Sort by City"}
                        aria-sort={"none"}
                        data-native-key="leads-teaas-563"
                        onClick={(event) => ui.activate("leads-teaas-563", event)}
                      >
                        {ui.text("leads-teaas-564", "City")}
                        <span
                          className={ui.className("leads-teaas-565", "v12a")}
                          aria-hidden={"true"}
                          data-native-key="leads-teaas-565"
                        >
                          {ui.text("leads-teaas-566", "▾")}
                        </span>
                      </th>
                      <th
                        className={ui.className("leads-teaas-567", "v12s")}
                        tabIndex={"0"}
                        title={"Sort by Plant type"}
                        aria-sort={"none"}
                        data-native-key="leads-teaas-567"
                        onClick={(event) => ui.activate("leads-teaas-567", event)}
                      >
                        {ui.text("leads-teaas-568", "Plant type")}
                        <span
                          className={ui.className("leads-teaas-569", "v12a")}
                          aria-hidden={"true"}
                          data-native-key="leads-teaas-569"
                        >
                          {ui.text("leads-teaas-570", "▾")}
                        </span>
                      </th>
                      <th
                        className={ui.className("leads-teaas-571", "v12s")}
                        tabIndex={"0"}
                        title={"Sort by Contact"}
                        aria-sort={"none"}
                        data-native-key="leads-teaas-571"
                        onClick={(event) => ui.activate("leads-teaas-571", event)}
                      >
                        {ui.text("leads-teaas-572", "Contact")}
                        <span
                          className={ui.className("leads-teaas-573", "v12a")}
                          aria-hidden={"true"}
                          data-native-key="leads-teaas-573"
                        >
                          {ui.text("leads-teaas-574", "▾")}
                        </span>
                      </th>
                      <th
                        className={ui.className("leads-teaas-575", "v12s")}
                        tabIndex={"0"}
                        title={"Sort by Fuel"}
                        aria-sort={"none"}
                        data-native-key="leads-teaas-575"
                        onClick={(event) => ui.activate("leads-teaas-575", event)}
                      >
                        {ui.text("leads-teaas-576", "Fuel")}
                        <span
                          className={ui.className("leads-teaas-577", "v12a")}
                          aria-hidden={"true"}
                          data-native-key="leads-teaas-577"
                        >
                          {ui.text("leads-teaas-578", "▾")}
                        </span>
                      </th>
                      <th
                        className={ui.className("leads-teaas-579", "r v12s")}
                        tabIndex={"0"}
                        title={"Sort by Monthly L"}
                        aria-sort={"none"}
                        data-native-key="leads-teaas-579"
                        onClick={(event) => ui.activate("leads-teaas-579", event)}
                      >
                        {ui.text("leads-teaas-580", "Monthly L")}
                        <span
                          className={ui.className("leads-teaas-581", "v12a")}
                          aria-hidden={"true"}
                          data-native-key="leads-teaas-581"
                        >
                          {ui.text("leads-teaas-582", "▾")}
                        </span>
                        <span
                          className={ui.className("leads-teaas-583", "mk")}
                          data-native-key="leads-teaas-583"
                        >
                          {ui.text("leads-teaas-584", "4")}
                        </span>
                      </th>
                      <th
                        className={ui.className("leads-teaas-585", "r v12s")}
                        tabIndex={"0"}
                        title={"Sort by Hrs/day"}
                        aria-sort={"none"}
                        data-native-key="leads-teaas-585"
                        onClick={(event) => ui.activate("leads-teaas-585", event)}
                      >
                        {ui.text("leads-teaas-586", "Hrs/day")}
                        <span
                          className={ui.className("leads-teaas-587", "v12a")}
                          aria-hidden={"true"}
                          data-native-key="leads-teaas-587"
                        >
                          {ui.text("leads-teaas-588", "▾")}
                        </span>
                      </th>
                      <th
                        className={ui.className("leads-teaas-589", "r v12s")}
                        tabIndex={"0"}
                        title={"Sort by LPG kg/mo"}
                        aria-sort={"none"}
                        data-native-key="leads-teaas-589"
                        onClick={(event) => ui.activate("leads-teaas-589", event)}
                      >
                        {ui.text("leads-teaas-590", "LPG kg/mo")}
                        <span
                          className={ui.className("leads-teaas-591", "v12a")}
                          aria-hidden={"true"}
                          data-native-key="leads-teaas-591"
                        >
                          {ui.text("leads-teaas-592", "▾")}
                        </span>
                        <span
                          className={ui.className("leads-teaas-593", "mk")}
                          data-native-key="leads-teaas-593"
                        >
                          {ui.text("leads-teaas-594", "5")}
                        </span>
                      </th>
                      <th
                        className={ui.className("leads-teaas-595", "r v12s")}
                        tabIndex={"0"}
                        title={"Sort by Saving ₹/mo"}
                        aria-sort={"none"}
                        data-native-key="leads-teaas-595"
                        onClick={(event) => ui.activate("leads-teaas-595", event)}
                      >
                        {ui.text("leads-teaas-596", "Saving ₹/mo")}
                        <span
                          className={ui.className("leads-teaas-597", "v12a")}
                          aria-hidden={"true"}
                          data-native-key="leads-teaas-597"
                        >
                          {ui.text("leads-teaas-598", "▾")}
                        </span>
                      </th>
                      <th
                        className={ui.className("leads-teaas-599", "r sorted v12s")}
                        tabIndex={"0"}
                        title={"Sort by Score"}
                        aria-sort={"descending"}
                        data-native-key="leads-teaas-599"
                        onClick={(event) => ui.activate("leads-teaas-599", event)}
                      >
                        {ui.text("leads-teaas-600", "Score")}
                        <span
                          className={ui.className("leads-teaas-601", "v12a")}
                          aria-hidden={"true"}
                          data-native-key="leads-teaas-601"
                        >
                          {ui.text("leads-teaas-602", "▾")}
                        </span>
                        <span
                          className={ui.className("leads-teaas-603", "mk")}
                          data-native-key="leads-teaas-603"
                        >
                          {ui.text("leads-teaas-604", "6")}
                        </span>
                      </th>
                      <th
                        className={ui.className("leads-teaas-605", "v12s")}
                        tabIndex={"0"}
                        title={"Sort by Stage"}
                        aria-sort={"none"}
                        data-native-key="leads-teaas-605"
                        onClick={(event) => ui.activate("leads-teaas-605", event)}
                      >
                        {ui.text("leads-teaas-606", "Stage")}
                        <span
                          className={ui.className("leads-teaas-607", "v12a")}
                          aria-hidden={"true"}
                          data-native-key="leads-teaas-607"
                        >
                          {ui.text("leads-teaas-608", "▾")}
                        </span>
                      </th>
                      <th
                        className={ui.className("leads-teaas-609", "v12s")}
                        tabIndex={"0"}
                        title={"Sort by Follow-up"}
                        aria-sort={"none"}
                        data-native-key="leads-teaas-609"
                        onClick={(event) => ui.activate("leads-teaas-609", event)}
                      >
                        {ui.text("leads-teaas-610", "Follow-up")}
                        <span
                          className={ui.className("leads-teaas-611", "v12a")}
                          aria-hidden={"true"}
                          data-native-key="leads-teaas-611"
                        >
                          {ui.text("leads-teaas-612", "▾")}
                        </span>
                        <span
                          className={ui.className("leads-teaas-613", "mk")}
                          data-native-key="leads-teaas-613"
                        >
                          {ui.text("leads-teaas-614", "8")}
                        </span>
                      </th>
                      <th
                        className={ui.className("leads-teaas-615", "v12s")}
                        tabIndex={"0"}
                        title={"Sort by Owner"}
                        aria-sort={"none"}
                        data-native-key="leads-teaas-615"
                        onClick={(event) => ui.activate("leads-teaas-615", event)}
                      >
                        {ui.text("leads-teaas-616", "Owner")}
                        <span
                          className={ui.className("leads-teaas-617", "v12a")}
                          aria-hidden={"true"}
                          data-native-key="leads-teaas-617"
                        >
                          {ui.text("leads-teaas-618", "▾")}
                        </span>
                      </th>
                      <th
                        aria-sort={"none"}
                        data-native-key="leads-teaas-619"
                        onClick={(event) => ui.activate("leads-teaas-619", event)}
                      ></th>
                    </tr>
                  </thead>
                  {ui.text("leads-teaas-620", "\n    ")}
                  <tbody id={"ldBody"} data-native-key="leads-teaas-621">
                    {ui.rows(
                      "leads-teaas-621",
                      <>
                        {ui.visible("leads-teaas-622") && (
                          <tr
                            className={ui.className("leads-teaas-622", " ")}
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
                            data-native-key="leads-teaas-622"
                            onClick={(event) => ui.activate("leads-teaas-622", event)}
                          >
                            <td
                              className={ui.className("leads-teaas-623", "sno")}
                              aria-label={"S.No"}
                              data-native-key="leads-teaas-623"
                            ></td>
                            <td data-native-key="leads-teaas-624">
                              <span
                                className={ui.className("leads-teaas-625", "co v4lk")}
                                role={"link"}
                                tabIndex={"0"}
                                title={"Open the lead page"}
                                data-native-key="leads-teaas-625"
                                onClick={(event) => ui.activate("leads-teaas-625", event)}
                              >
                                {ui.text("leads-teaas-626", "K2 Infragen Ltd")}
                              </span>
                              <span
                                className={ui.className("leads-teaas-627", "sub")}
                                data-native-key="leads-teaas-627"
                              >
                                {ui.text(
                                  "leads-teaas-628",
                                  "Dryer drum burner · 160 TPH batch mix (Ammann) · ",
                                )}
                                <span
                                  className={ui.className("leads-teaas-629", "mono")}
                                  data-native-key="leads-teaas-629"
                                >
                                  {ui.text("leads-teaas-630", "L-0412")}
                                </span>
                              </span>
                            </td>
                            <td data-native-key="leads-teaas-631">
                              {ui.text("leads-teaas-632", "Bhongir")}
                              <span
                                className={ui.className("leads-teaas-633", "sub")}
                                data-native-key="leads-teaas-633"
                              >
                                {ui.text("leads-teaas-634", "Telangana")}
                              </span>
                            </td>
                            <td data-native-key="leads-teaas-635">
                              {ui.text("leads-teaas-636", "Asphalt / hot mix plants")}
                            </td>
                            <td data-native-key="leads-teaas-637">
                              {ui.text("leads-teaas-638", "D K Raju")}
                              <span
                                className={ui.className("leads-teaas-639", "sub")}
                                data-native-key="leads-teaas-639"
                              >
                                {ui.text("leads-teaas-640", "Senior Vice President")}
                              </span>
                              <div style={{ marginTop: "4px" }} data-native-key="leads-teaas-641">
                                <a
                                  className={ui.className("leads-teaas-642", "ico")}
                                  href={"tel:+919000020412"}
                                  title={"Call +91 90000 20412"}
                                  data-native-key="leads-teaas-642"
                                  onClick={(event) => ui.activate("leads-teaas-642", event)}
                                >
                                  <svg
                                    width={"16"}
                                    height={"16"}
                                    viewBox={"0 0 24 24"}
                                    fill={"none"}
                                    stroke={"currentColor"}
                                    strokeWidth={"1.8"}
                                    strokeLinecap={"round"}
                                    strokeLinejoin={"round"}
                                    data-native-key="leads-teaas-643"
                                  >
                                    <path
                                      d={
                                        "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.6a2 2 0 0 1-.5 2.1L8 9.7a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.8.3 1.7.5 2.6.7a2 2 0 0 1 1.7 2z"
                                      }
                                      data-native-key="leads-teaas-644"
                                    ></path>
                                  </svg>
                                </a>
                                <a
                                  className={ui.className("leads-teaas-645", "ico wa")}
                                  href={
                                    "https://wa.me/919000020412?text=Hello%20D%2C%20this%20is%20Sneha%20Verma%20from%20Clear%20Energy%20about%20LPG%20for%20K2%20Infragen%20Ltd."
                                  }
                                  title={"WhatsApp +91 90000 20412"}
                                  target={"_blank"}
                                  rel={"noopener"}
                                  data-native-key="leads-teaas-645"
                                  onClick={(event) => ui.activate("leads-teaas-645", event)}
                                >
                                  <svg
                                    width={"13"}
                                    height={"13"}
                                    viewBox={"0 0 24 24"}
                                    fill={"currentColor"}
                                    data-native-key="leads-teaas-646"
                                  >
                                    <path
                                      d={
                                        "M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1l-.9 1.1c-.2.2-.3.2-.6.1-1.6-.8-2.9-2-3.9-3.7-.1-.3 0-.4.1-.6l.6-.8c.1-.2.1-.4 0-.6l-.9-2.1c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.1 1.1-1.1 2.7s1.2 3.2 1.3 3.4c.2.2 2.3 3.6 5.7 5 .8.3 1.4.5 1.9.7.8.2 1.5.2 2.1.1.6-.1 1.8-.8 2.1-1.5.3-.7.3-1.3.2-1.5-.1-.1-.3-.2-.7-.3zM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z"
                                      }
                                      data-native-key="leads-teaas-647"
                                    ></path>
                                  </svg>
                                </a>
                                <span
                                  className={ui.className("leads-teaas-648", "mk")}
                                  data-native-key="leads-teaas-648"
                                >
                                  {ui.text("leads-teaas-649", "7")}
                                </span>
                              </div>
                            </td>
                            <td
                              className={ui.className("leads-teaas-650", "nowrap")}
                              data-native-key="leads-teaas-650"
                            >
                              {ui.text("leads-teaas-651", "Light diesel oil (LDO)")}
                            </td>
                            <td
                              className={ui.className("leads-teaas-652", "r num")}
                              data-native-key="leads-teaas-652"
                            >
                              {ui.text("leads-teaas-653", "2,70,000")}
                              <span
                                className={ui.className("leads-teaas-654", "sub")}
                                data-native-key="leads-teaas-654"
                              >
                                {ui.text("leads-teaas-655", "900 L/hr")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-teaas-656", "r num")}
                              data-native-key="leads-teaas-656"
                            >
                              {ui.text("leads-teaas-657", "10")}
                            </td>
                            <td
                              className={ui.className("leads-teaas-658", "r num")}
                              data-native-key="leads-teaas-658"
                            >
                              {ui.text("leads-teaas-659", "1,83,600")}
                              <span
                                className={ui.className("leads-teaas-660", "sub")}
                                data-native-key="leads-teaas-660"
                              >
                                {ui.text("leads-teaas-661", "612 kg/hr")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-teaas-662", "r num")}
                              data-native-key="leads-teaas-662"
                            >
                              {ui.text("leads-teaas-663", "₹80,31,204")}
                              <span
                                className={ui.className("leads-teaas-664", "sub")}
                                data-native-key="leads-teaas-664"
                              >
                                {ui.text("leads-teaas-665", "₹26,771/hr · 26.5%")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-teaas-666", "r num")}
                              data-native-key="leads-teaas-666"
                            >
                              <b data-native-key="leads-teaas-667">{ui.text("leads-teaas-668", "95")}</b>
                              <span
                                className={ui.className("leads-teaas-669", "scorebar")}
                                data-native-key="leads-teaas-669"
                              >
                                <i style={{ width: "95%" }} data-native-key="leads-teaas-670"></i>
                              </span>
                              <br data-native-key="leads-teaas-671" />
                              <span
                                className={ui.className("leads-teaas-672", "pill hot")}
                                data-native-key="leads-teaas-672"
                              >
                                {ui.text("leads-teaas-673", "High")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-teaas-674", "nowrap")}
                              data-native-key="leads-teaas-674"
                            >
                              <span
                                className={ui.className("leads-teaas-675", "pill stage")}
                                data-native-key="leads-teaas-675"
                              >
                                {ui.text("leads-teaas-676", "Negotiation")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-teaas-677", "nowrap ")}
                              data-native-key="leads-teaas-677"
                            >
                              {ui.text("leads-teaas-678", "04-Dec-2026")}
                            </td>
                            <td data-native-key="leads-teaas-679">
                              {ui.text("leads-teaas-680", "Sneha Verma")}
                              <span
                                className={ui.className("leads-teaas-681", "sub")}
                                data-native-key="leads-teaas-681"
                              >
                                {ui.text("leads-teaas-682", "Telangana")}
                              </span>
                            </td>
                            <td data-native-key="leads-teaas-683">
                              <div
                                className={ui.className("leads-teaas-684", "menu")}
                                data-native-key="leads-teaas-684"
                              >
                                <span
                                  className={ui.className("leads-teaas-685", "ico v4menu-b")}
                                  role={"button"}
                                  tabIndex={"0"}
                                  aria-haspopup={"menu"}
                                  title={"More actions"}
                                  data-native-key="leads-teaas-685"
                                  onClick={(event) => ui.activate("leads-teaas-685", event)}
                                >
                                  <svg
                                    width={"16"}
                                    height={"16"}
                                    viewBox={"0 0 24 24"}
                                    fill={"none"}
                                    stroke={"currentColor"}
                                    strokeWidth={"1.8"}
                                    strokeLinecap={"round"}
                                    strokeLinejoin={"round"}
                                    data-native-key="leads-teaas-686"
                                  >
                                    <circle
                                      cx={"5"}
                                      cy={"12"}
                                      r={"1.6"}
                                      fill={"currentColor"}
                                      data-native-key="leads-teaas-687"
                                    ></circle>
                                    <circle
                                      cx={"12"}
                                      cy={"12"}
                                      r={"1.6"}
                                      fill={"currentColor"}
                                      data-native-key="leads-teaas-688"
                                    ></circle>
                                    <circle
                                      cx={"19"}
                                      cy={"12"}
                                      r={"1.6"}
                                      fill={"currentColor"}
                                      data-native-key="leads-teaas-689"
                                    ></circle>
                                  </svg>
                                </span>
                              </div>
                            </td>
                          </tr>
                        )}
                        {ui.visible("leads-teaas-690") && (
                          <tr
                            className={ui.className("leads-teaas-690", " ")}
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
                            data-native-key="leads-teaas-690"
                            onClick={(event) => ui.activate("leads-teaas-690", event)}
                          >
                            <td
                              className={ui.className("leads-teaas-691", "sno")}
                              aria-label={"S.No"}
                              data-native-key="leads-teaas-691"
                            ></td>
                            <td data-native-key="leads-teaas-692">
                              <span
                                className={ui.className("leads-teaas-693", "co v4lk")}
                                role={"link"}
                                tabIndex={"0"}
                                title={"Open the lead page"}
                                data-native-key="leads-teaas-693"
                                onClick={(event) => ui.activate("leads-teaas-693", event)}
                              >
                                {ui.text("leads-teaas-694", "KNR Constructions Ltd")}
                              </span>
                              <span
                                className={ui.className("leads-teaas-695", "sub")}
                                data-native-key="leads-teaas-695"
                              >
                                {ui.text(
                                  "leads-teaas-696",
                                  "Dryer drum burner · 160 TPH batch mix (Ammann) · ",
                                )}
                                <span
                                  className={ui.className("leads-teaas-697", "mono")}
                                  data-native-key="leads-teaas-697"
                                >
                                  {ui.text("leads-teaas-698", "L-0398")}
                                </span>
                              </span>
                            </td>
                            <td data-native-key="leads-teaas-699">
                              {ui.text("leads-teaas-700", "Hyderabad")}
                              <span
                                className={ui.className("leads-teaas-701", "sub")}
                                data-native-key="leads-teaas-701"
                              >
                                {ui.text("leads-teaas-702", "Telangana")}
                              </span>
                            </td>
                            <td data-native-key="leads-teaas-703">
                              {ui.text("leads-teaas-704", "Asphalt / hot mix plants")}
                            </td>
                            <td data-native-key="leads-teaas-705">
                              {ui.text("leads-teaas-706", "A. Sridhar Reddy")}
                              <span
                                className={ui.className("leads-teaas-707", "sub")}
                                data-native-key="leads-teaas-707"
                              >
                                {ui.text("leads-teaas-708", "DGM – Mechanical")}
                              </span>
                              <div style={{ marginTop: "4px" }} data-native-key="leads-teaas-709">
                                <a
                                  className={ui.className("leads-teaas-710", "ico")}
                                  href={"tel:+919000020398"}
                                  title={"Call +91 90000 20398"}
                                  data-native-key="leads-teaas-710"
                                  onClick={(event) => ui.activate("leads-teaas-710", event)}
                                >
                                  <svg
                                    width={"16"}
                                    height={"16"}
                                    viewBox={"0 0 24 24"}
                                    fill={"none"}
                                    stroke={"currentColor"}
                                    strokeWidth={"1.8"}
                                    strokeLinecap={"round"}
                                    strokeLinejoin={"round"}
                                    data-native-key="leads-teaas-711"
                                  >
                                    <path
                                      d={
                                        "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.6a2 2 0 0 1-.5 2.1L8 9.7a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.8.3 1.7.5 2.6.7a2 2 0 0 1 1.7 2z"
                                      }
                                      data-native-key="leads-teaas-712"
                                    ></path>
                                  </svg>
                                </a>
                                <a
                                  className={ui.className("leads-teaas-713", "ico wa")}
                                  href={
                                    "https://wa.me/919000020398?text=Hello%20A.%2C%20this%20is%20Sneha%20Verma%20from%20Clear%20Energy%20about%20LPG%20for%20KNR%20Constructions%20Ltd."
                                  }
                                  title={"WhatsApp +91 90000 20398"}
                                  target={"_blank"}
                                  rel={"noopener"}
                                  data-native-key="leads-teaas-713"
                                  onClick={(event) => ui.activate("leads-teaas-713", event)}
                                >
                                  <svg
                                    width={"13"}
                                    height={"13"}
                                    viewBox={"0 0 24 24"}
                                    fill={"currentColor"}
                                    data-native-key="leads-teaas-714"
                                  >
                                    <path
                                      d={
                                        "M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1l-.9 1.1c-.2.2-.3.2-.6.1-1.6-.8-2.9-2-3.9-3.7-.1-.3 0-.4.1-.6l.6-.8c.1-.2.1-.4 0-.6l-.9-2.1c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.1 1.1-1.1 2.7s1.2 3.2 1.3 3.4c.2.2 2.3 3.6 5.7 5 .8.3 1.4.5 1.9.7.8.2 1.5.2 2.1.1.6-.1 1.8-.8 2.1-1.5.3-.7.3-1.3.2-1.5-.1-.1-.3-.2-.7-.3zM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z"
                                      }
                                      data-native-key="leads-teaas-715"
                                    ></path>
                                  </svg>
                                </a>
                              </div>
                            </td>
                            <td
                              className={ui.className("leads-teaas-716", "nowrap")}
                              data-native-key="leads-teaas-716"
                            >
                              {ui.text("leads-teaas-717", "Light diesel oil (LDO)")}
                            </td>
                            <td
                              className={ui.className("leads-teaas-718", "r num")}
                              data-native-key="leads-teaas-718"
                            >
                              {ui.text("leads-teaas-719", "2,10,000")}
                              <span
                                className={ui.className("leads-teaas-720", "sub")}
                                data-native-key="leads-teaas-720"
                              >
                                {ui.text("leads-teaas-721", "700 L/hr")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-teaas-722", "r num")}
                              data-native-key="leads-teaas-722"
                            >
                              {ui.text("leads-teaas-723", "10")}
                            </td>
                            <td
                              className={ui.className("leads-teaas-724", "r num")}
                              data-native-key="leads-teaas-724"
                            >
                              {ui.text("leads-teaas-725", "1,42,800")}
                              <span
                                className={ui.className("leads-teaas-726", "sub")}
                                data-native-key="leads-teaas-726"
                              >
                                {ui.text("leads-teaas-727", "476 kg/hr")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-teaas-728", "r num")}
                              data-native-key="leads-teaas-728"
                            >
                              {ui.text("leads-teaas-729", "₹62,46,492")}
                              <span
                                className={ui.className("leads-teaas-730", "sub")}
                                data-native-key="leads-teaas-730"
                              >
                                {ui.text("leads-teaas-731", "₹20,822/hr · 26.5%")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-teaas-732", "r num")}
                              data-native-key="leads-teaas-732"
                            >
                              <b data-native-key="leads-teaas-733">{ui.text("leads-teaas-734", "86")}</b>
                              <span
                                className={ui.className("leads-teaas-735", "scorebar")}
                                data-native-key="leads-teaas-735"
                              >
                                <i style={{ width: "86%" }} data-native-key="leads-teaas-736"></i>
                              </span>
                              <br data-native-key="leads-teaas-737" />
                              <span
                                className={ui.className("leads-teaas-738", "pill hot")}
                                data-native-key="leads-teaas-738"
                              >
                                {ui.text("leads-teaas-739", "High")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-teaas-740", "nowrap")}
                              data-native-key="leads-teaas-740"
                            >
                              <span
                                className={ui.className("leads-teaas-741", "pill stage")}
                                data-native-key="leads-teaas-741"
                              >
                                {ui.text("leads-teaas-742", "Proposal Sent")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-teaas-743", "nowrap due-over")}
                              data-native-key="leads-teaas-743"
                            >
                              {ui.text("leads-teaas-744", "02-Dec-2026")}
                              <span
                                className={ui.className("leads-teaas-745", "sub")}
                                data-native-key="leads-teaas-745"
                              >
                                {ui.text("leads-teaas-746", "overdue · task open")}
                              </span>
                            </td>
                            <td data-native-key="leads-teaas-747">
                              {ui.text("leads-teaas-748", "Sneha Verma")}
                              <span
                                className={ui.className("leads-teaas-749", "sub")}
                                data-native-key="leads-teaas-749"
                              >
                                {ui.text("leads-teaas-750", "Telangana")}
                              </span>
                            </td>
                            <td data-native-key="leads-teaas-751">
                              <div
                                className={ui.className("leads-teaas-752", "menu")}
                                data-native-key="leads-teaas-752"
                              >
                                <span
                                  className={ui.className("leads-teaas-753", "ico v4menu-b")}
                                  role={"button"}
                                  tabIndex={"0"}
                                  aria-haspopup={"menu"}
                                  title={"More actions"}
                                  data-native-key="leads-teaas-753"
                                  onClick={(event) => ui.activate("leads-teaas-753", event)}
                                >
                                  <svg
                                    width={"16"}
                                    height={"16"}
                                    viewBox={"0 0 24 24"}
                                    fill={"none"}
                                    stroke={"currentColor"}
                                    strokeWidth={"1.8"}
                                    strokeLinecap={"round"}
                                    strokeLinejoin={"round"}
                                    data-native-key="leads-teaas-754"
                                  >
                                    <circle
                                      cx={"5"}
                                      cy={"12"}
                                      r={"1.6"}
                                      fill={"currentColor"}
                                      data-native-key="leads-teaas-755"
                                    ></circle>
                                    <circle
                                      cx={"12"}
                                      cy={"12"}
                                      r={"1.6"}
                                      fill={"currentColor"}
                                      data-native-key="leads-teaas-756"
                                    ></circle>
                                    <circle
                                      cx={"19"}
                                      cy={"12"}
                                      r={"1.6"}
                                      fill={"currentColor"}
                                      data-native-key="leads-teaas-757"
                                    ></circle>
                                  </svg>
                                </span>
                                <div
                                  className={ui.className("leads-teaas-758", "dropdown")}
                                  hidden={true}
                                  data-native-key="leads-teaas-758"
                                >
                                  <div data-native-key="leads-teaas-759">
                                    <svg
                                      width={"16"}
                                      height={"16"}
                                      viewBox={"0 0 24 24"}
                                      fill={"none"}
                                      stroke={"currentColor"}
                                      strokeWidth={"1.8"}
                                      strokeLinecap={"round"}
                                      strokeLinejoin={"round"}
                                      data-native-key="leads-teaas-760"
                                    >
                                      <path
                                        d={"M4 20h4l10-10-4-4L4 16z"}
                                        data-native-key="leads-teaas-761"
                                      ></path>
                                    </svg>
                                    {ui.text("leads-teaas-762", " Edit lead")}
                                  </div>
                                  <div data-native-key="leads-teaas-763">
                                    <svg
                                      width={"16"}
                                      height={"16"}
                                      viewBox={"0 0 24 24"}
                                      fill={"none"}
                                      stroke={"currentColor"}
                                      strokeWidth={"1.8"}
                                      strokeLinecap={"round"}
                                      strokeLinejoin={"round"}
                                      data-native-key="leads-teaas-764"
                                    >
                                      <rect
                                        x={"3"}
                                        y={"3"}
                                        width={"18"}
                                        height={"18"}
                                        rx={"2"}
                                        data-native-key="leads-teaas-765"
                                      ></rect>
                                      <path d={"M9 11l2 2 4-4"} data-native-key="leads-teaas-766"></path>
                                    </svg>
                                    {ui.text("leads-teaas-767", " Create follow-up task")}
                                  </div>
                                  <div
                                    className={ui.className("leads-teaas-768", "pb-gen")}
                                    data-native-key="leads-teaas-768"
                                  >
                                    <svg
                                      width={"16"}
                                      height={"16"}
                                      viewBox={"0 0 24 24"}
                                      fill={"none"}
                                      stroke={"currentColor"}
                                      strokeWidth={"1.8"}
                                      strokeLinecap={"round"}
                                      strokeLinejoin={"round"}
                                      data-native-key="leads-teaas-769"
                                    >
                                      <path d={"M6 2h8l6 6v14H6z"} data-native-key="leads-teaas-770"></path>
                                      <path
                                        d={"M14 2v6h6M9 13h6M9 17h6"}
                                        data-native-key="leads-teaas-771"
                                      ></path>
                                    </svg>
                                    {ui.text("leads-teaas-772", " Generate proposal")}
                                  </div>
                                  <div data-native-key="leads-teaas-773">
                                    <svg
                                      width={"16"}
                                      height={"16"}
                                      viewBox={"0 0 24 24"}
                                      fill={"none"}
                                      stroke={"currentColor"}
                                      strokeWidth={"1.8"}
                                      strokeLinecap={"round"}
                                      strokeLinejoin={"round"}
                                      data-native-key="leads-teaas-774"
                                    >
                                      <path
                                        d={"M12 3v12M6 11l6 6 6-6M4 21h16"}
                                        data-native-key="leads-teaas-775"
                                      ></path>
                                    </svg>
                                    {ui.text("leads-teaas-776", " Download estimate")}
                                  </div>
                                  <hr data-native-key="leads-teaas-777" />
                                  <div
                                    className={ui.className("leads-teaas-778", "danger")}
                                    data-native-key="leads-teaas-778"
                                  >
                                    <svg
                                      width={"16"}
                                      height={"16"}
                                      viewBox={"0 0 24 24"}
                                      fill={"none"}
                                      stroke={"currentColor"}
                                      strokeWidth={"1.8"}
                                      strokeLinecap={"round"}
                                      strokeLinejoin={"round"}
                                      data-native-key="leads-teaas-779"
                                    >
                                      <path
                                        d={"M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14"}
                                        data-native-key="leads-teaas-780"
                                      ></path>
                                    </svg>
                                    {ui.text("leads-teaas-781", " Move to trash")}
                                  </div>
                                </div>
                                <span
                                  className={ui.className("leads-teaas-782", "mk")}
                                  data-native-key="leads-teaas-782"
                                >
                                  {ui.text("leads-teaas-783", "10")}
                                </span>
                              </div>
                            </td>
                          </tr>
                        )}
                        {ui.visible("leads-teaas-784") && (
                          <tr
                            className={ui.className("leads-teaas-784", " ")}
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
                            data-native-key="leads-teaas-784"
                            onClick={(event) => ui.activate("leads-teaas-784", event)}
                          >
                            <td
                              className={ui.className("leads-teaas-785", "sno")}
                              aria-label={"S.No"}
                              data-native-key="leads-teaas-785"
                            ></td>
                            <td data-native-key="leads-teaas-786">
                              <span
                                className={ui.className("leads-teaas-787", "co v4lk")}
                                role={"link"}
                                tabIndex={"0"}
                                title={"Open the lead page"}
                                data-native-key="leads-teaas-787"
                                onClick={(event) => ui.activate("leads-teaas-787", event)}
                              >
                                {ui.text("leads-teaas-788", "Vizag Hot Mix Infra Pvt Ltd")}
                              </span>
                              <span
                                className={ui.className("leads-teaas-789", "sub")}
                                data-native-key="leads-teaas-789"
                              >
                                {ui.text("leads-teaas-790", "Dryer drum burner · 120 TPH drum mix · ")}
                                <span
                                  className={ui.className("leads-teaas-791", "mono")}
                                  data-native-key="leads-teaas-791"
                                >
                                  {ui.text("leads-teaas-792", "L-0522")}
                                </span>
                              </span>
                            </td>
                            <td data-native-key="leads-teaas-793">
                              {ui.text("leads-teaas-794", "Visakhapatnam")}
                              <span
                                className={ui.className("leads-teaas-795", "sub")}
                                data-native-key="leads-teaas-795"
                              >
                                {ui.text("leads-teaas-796", "Andhra Pradesh")}
                              </span>
                            </td>
                            <td data-native-key="leads-teaas-797">
                              {ui.text("leads-teaas-798", "Asphalt / hot mix plants")}
                            </td>
                            <td data-native-key="leads-teaas-799">
                              {ui.text("leads-teaas-800", "K. Ramana")}
                              <span
                                className={ui.className("leads-teaas-801", "sub")}
                                data-native-key="leads-teaas-801"
                              >
                                {ui.text("leads-teaas-802", "Plant Manager")}
                              </span>
                              <div style={{ marginTop: "4px" }} data-native-key="leads-teaas-803">
                                <a
                                  className={ui.className("leads-teaas-804", "ico")}
                                  href={"tel:+919000020522"}
                                  title={"Call +91 90000 20522"}
                                  data-native-key="leads-teaas-804"
                                  onClick={(event) => ui.activate("leads-teaas-804", event)}
                                >
                                  <svg
                                    width={"16"}
                                    height={"16"}
                                    viewBox={"0 0 24 24"}
                                    fill={"none"}
                                    stroke={"currentColor"}
                                    strokeWidth={"1.8"}
                                    strokeLinecap={"round"}
                                    strokeLinejoin={"round"}
                                    data-native-key="leads-teaas-805"
                                  >
                                    <path
                                      d={
                                        "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.6a2 2 0 0 1-.5 2.1L8 9.7a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.8.3 1.7.5 2.6.7a2 2 0 0 1 1.7 2z"
                                      }
                                      data-native-key="leads-teaas-806"
                                    ></path>
                                  </svg>
                                </a>
                                <a
                                  className={ui.className("leads-teaas-807", "ico wa")}
                                  href={
                                    "https://wa.me/919000020522?text=Hello%20K.%2C%20this%20is%20Sneha%20Verma%20from%20Clear%20Energy%20about%20LPG%20for%20Vizag%20Hot%20Mix%20Infra%20Pvt%20Ltd."
                                  }
                                  title={"WhatsApp +91 90000 20522"}
                                  target={"_blank"}
                                  rel={"noopener"}
                                  data-native-key="leads-teaas-807"
                                  onClick={(event) => ui.activate("leads-teaas-807", event)}
                                >
                                  <svg
                                    width={"13"}
                                    height={"13"}
                                    viewBox={"0 0 24 24"}
                                    fill={"currentColor"}
                                    data-native-key="leads-teaas-808"
                                  >
                                    <path
                                      d={
                                        "M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1l-.9 1.1c-.2.2-.3.2-.6.1-1.6-.8-2.9-2-3.9-3.7-.1-.3 0-.4.1-.6l.6-.8c.1-.2.1-.4 0-.6l-.9-2.1c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.1 1.1-1.1 2.7s1.2 3.2 1.3 3.4c.2.2 2.3 3.6 5.7 5 .8.3 1.4.5 1.9.7.8.2 1.5.2 2.1.1.6-.1 1.8-.8 2.1-1.5.3-.7.3-1.3.2-1.5-.1-.1-.3-.2-.7-.3zM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z"
                                      }
                                      data-native-key="leads-teaas-809"
                                    ></path>
                                  </svg>
                                </a>
                              </div>
                            </td>
                            <td
                              className={ui.className("leads-teaas-810", "nowrap")}
                              data-native-key="leads-teaas-810"
                            >
                              {ui.text("leads-teaas-811", "Light diesel oil (LDO)")}
                            </td>
                            <td
                              className={ui.className("leads-teaas-812", "r num")}
                              data-native-key="leads-teaas-812"
                            >
                              {ui.text("leads-teaas-813", "1,80,000")}
                              <span
                                className={ui.className("leads-teaas-814", "sub")}
                                data-native-key="leads-teaas-814"
                              >
                                {ui.text("leads-teaas-815", "600 L/hr")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-teaas-816", "r num")}
                              data-native-key="leads-teaas-816"
                            >
                              {ui.text("leads-teaas-817", "10")}
                            </td>
                            <td
                              className={ui.className("leads-teaas-818", "r num")}
                              data-native-key="leads-teaas-818"
                            >
                              {ui.text("leads-teaas-819", "1,22,400")}
                              <span
                                className={ui.className("leads-teaas-820", "sub")}
                                data-native-key="leads-teaas-820"
                              >
                                {ui.text("leads-teaas-821", "408 kg/hr")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-teaas-822", "r num")}
                              data-native-key="leads-teaas-822"
                            >
                              {ui.text("leads-teaas-823", "₹53,54,136")}
                              <span
                                className={ui.className("leads-teaas-824", "sub")}
                                data-native-key="leads-teaas-824"
                              >
                                {ui.text("leads-teaas-825", "₹17,847/hr · 26.5%")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-teaas-826", "r num")}
                              data-native-key="leads-teaas-826"
                            >
                              <b data-native-key="leads-teaas-827">{ui.text("leads-teaas-828", "86")}</b>
                              <span
                                className={ui.className("leads-teaas-829", "scorebar")}
                                data-native-key="leads-teaas-829"
                              >
                                <i style={{ width: "86%" }} data-native-key="leads-teaas-830"></i>
                              </span>
                              <br data-native-key="leads-teaas-831" />
                              <span
                                className={ui.className("leads-teaas-832", "pill hot")}
                                data-native-key="leads-teaas-832"
                              >
                                {ui.text("leads-teaas-833", "High")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-teaas-834", "nowrap")}
                              data-native-key="leads-teaas-834"
                            >
                              <span
                                className={ui.className("leads-teaas-835", "pill stage")}
                                data-native-key="leads-teaas-835"
                              >
                                {ui.text("leads-teaas-836", "Proposal Sent")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-teaas-837", "nowrap ")}
                              data-native-key="leads-teaas-837"
                            >
                              {ui.text("leads-teaas-838", "06-Dec-2026")}
                            </td>
                            <td data-native-key="leads-teaas-839">
                              {ui.text("leads-teaas-840", "Naveen Kumar S")}
                              <span
                                className={ui.className("leads-teaas-841", "sub")}
                                data-native-key="leads-teaas-841"
                              >
                                {ui.text("leads-teaas-842", "Andhra Pradesh")}
                              </span>
                            </td>
                            <td data-native-key="leads-teaas-843">
                              <div
                                className={ui.className("leads-teaas-844", "menu")}
                                data-native-key="leads-teaas-844"
                              >
                                <span
                                  className={ui.className("leads-teaas-845", "ico v4menu-b")}
                                  role={"button"}
                                  tabIndex={"0"}
                                  aria-haspopup={"menu"}
                                  title={"More actions"}
                                  data-native-key="leads-teaas-845"
                                  onClick={(event) => ui.activate("leads-teaas-845", event)}
                                >
                                  <svg
                                    width={"16"}
                                    height={"16"}
                                    viewBox={"0 0 24 24"}
                                    fill={"none"}
                                    stroke={"currentColor"}
                                    strokeWidth={"1.8"}
                                    strokeLinecap={"round"}
                                    strokeLinejoin={"round"}
                                    data-native-key="leads-teaas-846"
                                  >
                                    <circle
                                      cx={"5"}
                                      cy={"12"}
                                      r={"1.6"}
                                      fill={"currentColor"}
                                      data-native-key="leads-teaas-847"
                                    ></circle>
                                    <circle
                                      cx={"12"}
                                      cy={"12"}
                                      r={"1.6"}
                                      fill={"currentColor"}
                                      data-native-key="leads-teaas-848"
                                    ></circle>
                                    <circle
                                      cx={"19"}
                                      cy={"12"}
                                      r={"1.6"}
                                      fill={"currentColor"}
                                      data-native-key="leads-teaas-849"
                                    ></circle>
                                  </svg>
                                </span>
                              </div>
                            </td>
                          </tr>
                        )}
                        {ui.visible("leads-teaas-850") && (
                          <tr
                            className={ui.className("leads-teaas-850", " ")}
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
                            data-native-key="leads-teaas-850"
                            onClick={(event) => ui.activate("leads-teaas-850", event)}
                          >
                            <td
                              className={ui.className("leads-teaas-851", "sno")}
                              aria-label={"S.No"}
                              data-native-key="leads-teaas-851"
                            ></td>
                            <td data-native-key="leads-teaas-852">
                              <span
                                className={ui.className("leads-teaas-853", "co v4lk")}
                                role={"link"}
                                tabIndex={"0"}
                                title={"Open the lead page"}
                                data-native-key="leads-teaas-853"
                                onClick={(event) => ui.activate("leads-teaas-853", event)}
                              >
                                {ui.text("leads-teaas-854", "SLMI Infra Projects Pvt Ltd")}
                              </span>
                              <span
                                className={ui.className("leads-teaas-855", "sub")}
                                data-native-key="leads-teaas-855"
                              >
                                {ui.text("leads-teaas-856", "Dryer drum burner · 160 TPH batch mix · ")}
                                <span
                                  className={ui.className("leads-teaas-857", "mono")}
                                  data-native-key="leads-teaas-857"
                                >
                                  {ui.text("leads-teaas-858", "L-0421")}
                                </span>
                              </span>
                            </td>
                            <td data-native-key="leads-teaas-859">
                              {ui.text("leads-teaas-860", "Nalgonda")}
                              <span
                                className={ui.className("leads-teaas-861", "sub")}
                                data-native-key="leads-teaas-861"
                              >
                                {ui.text("leads-teaas-862", "Telangana")}
                              </span>
                            </td>
                            <td data-native-key="leads-teaas-863">
                              {ui.text("leads-teaas-864", "Asphalt / hot mix plants")}
                            </td>
                            <td data-native-key="leads-teaas-865">
                              {ui.text("leads-teaas-866", "Venu Komuravelli")}
                              <span
                                className={ui.className("leads-teaas-867", "sub")}
                                data-native-key="leads-teaas-867"
                              >
                                {ui.text("leads-teaas-868", "Project Coordinator")}
                              </span>
                              <div style={{ marginTop: "4px" }} data-native-key="leads-teaas-869">
                                <a
                                  className={ui.className("leads-teaas-870", "ico")}
                                  href={"tel:+919000020421"}
                                  title={"Call +91 90000 20421"}
                                  data-native-key="leads-teaas-870"
                                  onClick={(event) => ui.activate("leads-teaas-870", event)}
                                >
                                  <svg
                                    width={"16"}
                                    height={"16"}
                                    viewBox={"0 0 24 24"}
                                    fill={"none"}
                                    stroke={"currentColor"}
                                    strokeWidth={"1.8"}
                                    strokeLinecap={"round"}
                                    strokeLinejoin={"round"}
                                    data-native-key="leads-teaas-871"
                                  >
                                    <path
                                      d={
                                        "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.6a2 2 0 0 1-.5 2.1L8 9.7a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.8.3 1.7.5 2.6.7a2 2 0 0 1 1.7 2z"
                                      }
                                      data-native-key="leads-teaas-872"
                                    ></path>
                                  </svg>
                                </a>
                                <a
                                  className={ui.className("leads-teaas-873", "ico wa")}
                                  href={
                                    "https://wa.me/919000020421?text=Hello%20Venu%2C%20this%20is%20Sneha%20Verma%20from%20Clear%20Energy%20about%20LPG%20for%20SLMI%20Infra%20Projects%20Pvt%20Ltd."
                                  }
                                  title={"WhatsApp +91 90000 20421"}
                                  target={"_blank"}
                                  rel={"noopener"}
                                  data-native-key="leads-teaas-873"
                                  onClick={(event) => ui.activate("leads-teaas-873", event)}
                                >
                                  <svg
                                    width={"13"}
                                    height={"13"}
                                    viewBox={"0 0 24 24"}
                                    fill={"currentColor"}
                                    data-native-key="leads-teaas-874"
                                  >
                                    <path
                                      d={
                                        "M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1l-.9 1.1c-.2.2-.3.2-.6.1-1.6-.8-2.9-2-3.9-3.7-.1-.3 0-.4.1-.6l.6-.8c.1-.2.1-.4 0-.6l-.9-2.1c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.1 1.1-1.1 2.7s1.2 3.2 1.3 3.4c.2.2 2.3 3.6 5.7 5 .8.3 1.4.5 1.9.7.8.2 1.5.2 2.1.1.6-.1 1.8-.8 2.1-1.5.3-.7.3-1.3.2-1.5-.1-.1-.3-.2-.7-.3zM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z"
                                      }
                                      data-native-key="leads-teaas-875"
                                    ></path>
                                  </svg>
                                </a>
                              </div>
                            </td>
                            <td
                              className={ui.className("leads-teaas-876", "nowrap")}
                              data-native-key="leads-teaas-876"
                            >
                              {ui.text("leads-teaas-877", "Tyre pyrolysis oil (sold as LDO)")}
                              <span
                                className={ui.className("leads-teaas-878", "sub")}
                                data-native-key="leads-teaas-878"
                              >
                                {ui.text("leads-teaas-879", "₹58/L own price")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-teaas-880", "r num")}
                              data-native-key="leads-teaas-880"
                            >
                              {ui.text("leads-teaas-881", "1,50,000")}
                              <span
                                className={ui.className("leads-teaas-882", "sub")}
                                data-native-key="leads-teaas-882"
                              >
                                {ui.text("leads-teaas-883", "625 L/hr")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-teaas-884", "r num")}
                              data-native-key="leads-teaas-884"
                            >
                              {ui.text("leads-teaas-885", "8")}
                            </td>
                            <td
                              className={ui.className("leads-teaas-886", "r num")}
                              data-native-key="leads-teaas-886"
                            >
                              {ui.text("leads-teaas-887", "75,000")}
                              <span
                                className={ui.className("leads-teaas-888", "sub")}
                                data-native-key="leads-teaas-888"
                              >
                                {ui.text("leads-teaas-889", "313 kg/hr")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-teaas-890", "r num")}
                              data-native-key="leads-teaas-890"
                            >
                              {ui.text("leads-teaas-891", "₹3,22,290")}
                              <span
                                className={ui.className("leads-teaas-892", "sub")}
                                data-native-key="leads-teaas-892"
                              >
                                {ui.text("leads-teaas-893", "₹1,343/hr · 3.4%")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-teaas-894", "r num")}
                              data-native-key="leads-teaas-894"
                            >
                              <b data-native-key="leads-teaas-895">{ui.text("leads-teaas-896", "85")}</b>
                              <span
                                className={ui.className("leads-teaas-897", "scorebar")}
                                data-native-key="leads-teaas-897"
                              >
                                <i style={{ width: "85%" }} data-native-key="leads-teaas-898"></i>
                              </span>
                              <br data-native-key="leads-teaas-899" />
                              <span
                                className={ui.className("leads-teaas-900", "pill hot")}
                                data-native-key="leads-teaas-900"
                              >
                                {ui.text("leads-teaas-901", "High")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-teaas-902", "nowrap")}
                              data-native-key="leads-teaas-902"
                            >
                              <span
                                className={ui.className("leads-teaas-903", "pill stage")}
                                data-native-key="leads-teaas-903"
                              >
                                {ui.text("leads-teaas-904", "Proposal Sent")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-teaas-905", "nowrap due-today")}
                              data-native-key="leads-teaas-905"
                            >
                              {ui.text("leads-teaas-906", "03-Dec-2026")}
                              <span
                                className={ui.className("leads-teaas-907", "sub")}
                                data-native-key="leads-teaas-907"
                              >
                                {ui.text("leads-teaas-908", "today")}
                              </span>
                            </td>
                            <td data-native-key="leads-teaas-909">
                              {ui.text("leads-teaas-910", "Sneha Verma")}
                              <span
                                className={ui.className("leads-teaas-911", "sub")}
                                data-native-key="leads-teaas-911"
                              >
                                {ui.text("leads-teaas-912", "Telangana")}
                              </span>
                            </td>
                            <td data-native-key="leads-teaas-913">
                              <div
                                className={ui.className("leads-teaas-914", "menu")}
                                data-native-key="leads-teaas-914"
                              >
                                <span
                                  className={ui.className("leads-teaas-915", "ico v4menu-b")}
                                  role={"button"}
                                  tabIndex={"0"}
                                  aria-haspopup={"menu"}
                                  title={"More actions"}
                                  data-native-key="leads-teaas-915"
                                  onClick={(event) => ui.activate("leads-teaas-915", event)}
                                >
                                  <svg
                                    width={"16"}
                                    height={"16"}
                                    viewBox={"0 0 24 24"}
                                    fill={"none"}
                                    stroke={"currentColor"}
                                    strokeWidth={"1.8"}
                                    strokeLinecap={"round"}
                                    strokeLinejoin={"round"}
                                    data-native-key="leads-teaas-916"
                                  >
                                    <circle
                                      cx={"5"}
                                      cy={"12"}
                                      r={"1.6"}
                                      fill={"currentColor"}
                                      data-native-key="leads-teaas-917"
                                    ></circle>
                                    <circle
                                      cx={"12"}
                                      cy={"12"}
                                      r={"1.6"}
                                      fill={"currentColor"}
                                      data-native-key="leads-teaas-918"
                                    ></circle>
                                    <circle
                                      cx={"19"}
                                      cy={"12"}
                                      r={"1.6"}
                                      fill={"currentColor"}
                                      data-native-key="leads-teaas-919"
                                    ></circle>
                                  </svg>
                                </span>
                              </div>
                            </td>
                          </tr>
                        )}
                        {ui.visible("leads-teaas-920") && (
                          <tr
                            className={ui.className("leads-teaas-920", " ")}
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
                            data-native-key="leads-teaas-920"
                            onClick={(event) => ui.activate("leads-teaas-920", event)}
                          >
                            <td
                              className={ui.className("leads-teaas-921", "sno")}
                              aria-label={"S.No"}
                              data-native-key="leads-teaas-921"
                            ></td>
                            <td data-native-key="leads-teaas-922">
                              <span
                                className={ui.className("leads-teaas-923", "co v4lk")}
                                role={"link"}
                                tabIndex={"0"}
                                title={"Open the lead page"}
                                data-native-key="leads-teaas-923"
                                onClick={(event) => ui.activate("leads-teaas-923", event)}
                              >
                                {ui.text("leads-teaas-924", "Cuttack Agro Oils Ltd")}
                              </span>
                              <span
                                className={ui.className("leads-teaas-925", "sub")}
                                data-native-key="leads-teaas-925"
                              >
                                {ui.text("leads-teaas-926", "Thermic fluid heater · 6 lakh kcal/hr · ")}
                                <span
                                  className={ui.className("leads-teaas-927", "mono")}
                                  data-native-key="leads-teaas-927"
                                >
                                  {ui.text("leads-teaas-928", "L-0512")}
                                </span>
                              </span>
                            </td>
                            <td data-native-key="leads-teaas-929">
                              {ui.text("leads-teaas-930", "Cuttack")}
                              <span
                                className={ui.className("leads-teaas-931", "sub")}
                                data-native-key="leads-teaas-931"
                              >
                                {ui.text("leads-teaas-932", "Odisha")}
                              </span>
                            </td>
                            <td data-native-key="leads-teaas-933">
                              {ui.text("leads-teaas-934", "Edible oil refinery / solvent extraction")}
                            </td>
                            <td data-native-key="leads-teaas-935">
                              {ui.text("leads-teaas-936", "P. Das")}
                              <span
                                className={ui.className("leads-teaas-937", "sub")}
                                data-native-key="leads-teaas-937"
                              >
                                {ui.text("leads-teaas-938", "Plant Head")}
                              </span>
                              <div style={{ marginTop: "4px" }} data-native-key="leads-teaas-939">
                                <a
                                  className={ui.className("leads-teaas-940", "ico")}
                                  href={"tel:+919000020512"}
                                  title={"Call +91 90000 20512"}
                                  data-native-key="leads-teaas-940"
                                  onClick={(event) => ui.activate("leads-teaas-940", event)}
                                >
                                  <svg
                                    width={"16"}
                                    height={"16"}
                                    viewBox={"0 0 24 24"}
                                    fill={"none"}
                                    stroke={"currentColor"}
                                    strokeWidth={"1.8"}
                                    strokeLinecap={"round"}
                                    strokeLinejoin={"round"}
                                    data-native-key="leads-teaas-941"
                                  >
                                    <path
                                      d={
                                        "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.6a2 2 0 0 1-.5 2.1L8 9.7a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.8.3 1.7.5 2.6.7a2 2 0 0 1 1.7 2z"
                                      }
                                      data-native-key="leads-teaas-942"
                                    ></path>
                                  </svg>
                                </a>
                                <a
                                  className={ui.className("leads-teaas-943", "ico wa")}
                                  href={
                                    "https://wa.me/919000020512?text=Hello%20P.%2C%20this%20is%20Sneha%20Verma%20from%20Clear%20Energy%20about%20LPG%20for%20Cuttack%20Agro%20Oils%20Ltd."
                                  }
                                  title={"WhatsApp +91 90000 20512"}
                                  target={"_blank"}
                                  rel={"noopener"}
                                  data-native-key="leads-teaas-943"
                                  onClick={(event) => ui.activate("leads-teaas-943", event)}
                                >
                                  <svg
                                    width={"13"}
                                    height={"13"}
                                    viewBox={"0 0 24 24"}
                                    fill={"currentColor"}
                                    data-native-key="leads-teaas-944"
                                  >
                                    <path
                                      d={
                                        "M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1l-.9 1.1c-.2.2-.3.2-.6.1-1.6-.8-2.9-2-3.9-3.7-.1-.3 0-.4.1-.6l.6-.8c.1-.2.1-.4 0-.6l-.9-2.1c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.1 1.1-1.1 2.7s1.2 3.2 1.3 3.4c.2.2 2.3 3.6 5.7 5 .8.3 1.4.5 1.9.7.8.2 1.5.2 2.1.1.6-.1 1.8-.8 2.1-1.5.3-.7.3-1.3.2-1.5-.1-.1-.3-.2-.7-.3zM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z"
                                      }
                                      data-native-key="leads-teaas-945"
                                    ></path>
                                  </svg>
                                </a>
                              </div>
                            </td>
                            <td
                              className={ui.className("leads-teaas-946", "nowrap")}
                              data-native-key="leads-teaas-946"
                            >
                              {ui.text("leads-teaas-947", "Furnace oil (FO)")}
                            </td>
                            <td
                              className={ui.className("leads-teaas-948", "r num")}
                              data-native-key="leads-teaas-948"
                            >
                              {ui.text("leads-teaas-949", "84,000")}
                              <span
                                className={ui.className("leads-teaas-950", "sub")}
                                data-native-key="leads-teaas-950"
                              >
                                {ui.text("leads-teaas-951", "117 L/hr")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-teaas-952", "r num")}
                              data-native-key="leads-teaas-952"
                            >
                              {ui.text("leads-teaas-953", "24")}
                            </td>
                            <td
                              className={ui.className("leads-teaas-954", "r num")}
                              data-native-key="leads-teaas-954"
                            >
                              {ui.text("leads-teaas-955", "50,400")}
                              <span
                                className={ui.className("leads-teaas-956", "sub")}
                                data-native-key="leads-teaas-956"
                              >
                                {ui.text("leads-teaas-957", "70 kg/hr")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-teaas-958", "r num")}
                              data-native-key="leads-teaas-958"
                            >
                              {ui.text("leads-teaas-959", "₹4,56,842")}
                              <span
                                className={ui.className("leads-teaas-960", "sub")}
                                data-native-key="leads-teaas-960"
                              >
                                {ui.text("leads-teaas-961", "₹635/hr · 6.9%")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-teaas-962", "r num")}
                              data-native-key="leads-teaas-962"
                            >
                              <b data-native-key="leads-teaas-963">{ui.text("leads-teaas-964", "81")}</b>
                              <span
                                className={ui.className("leads-teaas-965", "scorebar")}
                                data-native-key="leads-teaas-965"
                              >
                                <i style={{ width: "81%" }} data-native-key="leads-teaas-966"></i>
                              </span>
                              <br data-native-key="leads-teaas-967" />
                              <span
                                className={ui.className("leads-teaas-968", "pill hot")}
                                data-native-key="leads-teaas-968"
                              >
                                {ui.text("leads-teaas-969", "High")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-teaas-970", "nowrap")}
                              data-native-key="leads-teaas-970"
                            >
                              <span
                                className={ui.className("leads-teaas-971", "pill stage")}
                                data-native-key="leads-teaas-971"
                              >
                                {ui.text("leads-teaas-972", "Proposal Sent")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-teaas-973", "nowrap due-over")}
                              data-native-key="leads-teaas-973"
                            >
                              {ui.text("leads-teaas-974", "01-Dec-2026")}
                              <span
                                className={ui.className("leads-teaas-975", "sub")}
                                data-native-key="leads-teaas-975"
                              >
                                {ui.text("leads-teaas-976", "overdue · task open")}
                              </span>
                            </td>
                            <td data-native-key="leads-teaas-977">
                              {ui.text("leads-teaas-978", "Bijay Nayak")}
                              <span
                                className={ui.className("leads-teaas-979", "sub")}
                                data-native-key="leads-teaas-979"
                              >
                                {ui.text("leads-teaas-980", "Odisha")}
                              </span>
                            </td>
                            <td data-native-key="leads-teaas-981">
                              <div
                                className={ui.className("leads-teaas-982", "menu")}
                                data-native-key="leads-teaas-982"
                              >
                                <span
                                  className={ui.className("leads-teaas-983", "ico v4menu-b")}
                                  role={"button"}
                                  tabIndex={"0"}
                                  aria-haspopup={"menu"}
                                  title={"More actions"}
                                  data-native-key="leads-teaas-983"
                                  onClick={(event) => ui.activate("leads-teaas-983", event)}
                                >
                                  <svg
                                    width={"16"}
                                    height={"16"}
                                    viewBox={"0 0 24 24"}
                                    fill={"none"}
                                    stroke={"currentColor"}
                                    strokeWidth={"1.8"}
                                    strokeLinecap={"round"}
                                    strokeLinejoin={"round"}
                                    data-native-key="leads-teaas-984"
                                  >
                                    <circle
                                      cx={"5"}
                                      cy={"12"}
                                      r={"1.6"}
                                      fill={"currentColor"}
                                      data-native-key="leads-teaas-985"
                                    ></circle>
                                    <circle
                                      cx={"12"}
                                      cy={"12"}
                                      r={"1.6"}
                                      fill={"currentColor"}
                                      data-native-key="leads-teaas-986"
                                    ></circle>
                                    <circle
                                      cx={"19"}
                                      cy={"12"}
                                      r={"1.6"}
                                      fill={"currentColor"}
                                      data-native-key="leads-teaas-987"
                                    ></circle>
                                  </svg>
                                </span>
                              </div>
                            </td>
                          </tr>
                        )}
                        {ui.visible("leads-teaas-988") && (
                          <tr
                            className={ui.className("leads-teaas-988", " ")}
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
                            data-native-key="leads-teaas-988"
                            onClick={(event) => ui.activate("leads-teaas-988", event)}
                          >
                            <td
                              className={ui.className("leads-teaas-989", "sno")}
                              aria-label={"S.No"}
                              data-native-key="leads-teaas-989"
                            ></td>
                            <td data-native-key="leads-teaas-990">
                              <span
                                className={ui.className("leads-teaas-991", "co v4lk")}
                                role={"link"}
                                tabIndex={"0"}
                                title={"Open the lead page"}
                                data-native-key="leads-teaas-991"
                                onClick={(event) => ui.activate("leads-teaas-991", event)}
                              >
                                {ui.text("leads-teaas-992", "Jharsuguda Alu Products Pvt Ltd")}
                              </span>
                              <span
                                className={ui.className("leads-teaas-993", "sub")}
                                data-native-key="leads-teaas-993"
                              >
                                {ui.text("leads-teaas-994", "Melting / holding furnace · 12 t melting · ")}
                                <span
                                  className={ui.className("leads-teaas-995", "mono")}
                                  data-native-key="leads-teaas-995"
                                >
                                  {ui.text("leads-teaas-996", "L-0507")}
                                </span>
                              </span>
                            </td>
                            <td data-native-key="leads-teaas-997">
                              {ui.text("leads-teaas-998", "Jharsuguda")}
                              <span
                                className={ui.className("leads-teaas-999", "sub")}
                                data-native-key="leads-teaas-999"
                              >
                                {ui.text("leads-teaas-1000", "Odisha")}
                              </span>
                            </td>
                            <td data-native-key="leads-teaas-1001">
                              {ui.text("leads-teaas-1002", "Aluminium & non-ferrous")}
                            </td>
                            <td data-native-key="leads-teaas-1003">
                              {ui.text("leads-teaas-1004", "R. Panda")}
                              <span
                                className={ui.className("leads-teaas-1005", "sub")}
                                data-native-key="leads-teaas-1005"
                              >
                                {ui.text("leads-teaas-1006", "GM Operations")}
                              </span>
                              <div style={{ marginTop: "4px" }} data-native-key="leads-teaas-1007">
                                <a
                                  className={ui.className("leads-teaas-1008", "ico")}
                                  href={"tel:+919000020507"}
                                  title={"Call +91 90000 20507"}
                                  data-native-key="leads-teaas-1008"
                                  onClick={(event) => ui.activate("leads-teaas-1008", event)}
                                >
                                  <svg
                                    width={"16"}
                                    height={"16"}
                                    viewBox={"0 0 24 24"}
                                    fill={"none"}
                                    stroke={"currentColor"}
                                    strokeWidth={"1.8"}
                                    strokeLinecap={"round"}
                                    strokeLinejoin={"round"}
                                    data-native-key="leads-teaas-1009"
                                  >
                                    <path
                                      d={
                                        "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.6a2 2 0 0 1-.5 2.1L8 9.7a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.8.3 1.7.5 2.6.7a2 2 0 0 1 1.7 2z"
                                      }
                                      data-native-key="leads-teaas-1010"
                                    ></path>
                                  </svg>
                                </a>
                                <a
                                  className={ui.className("leads-teaas-1011", "ico wa")}
                                  href={
                                    "https://wa.me/919000020507?text=Hello%20R.%2C%20this%20is%20Sneha%20Verma%20from%20Clear%20Energy%20about%20LPG%20for%20Jharsuguda%20Alu%20Products%20Pvt%20Ltd."
                                  }
                                  title={"WhatsApp +91 90000 20507"}
                                  target={"_blank"}
                                  rel={"noopener"}
                                  data-native-key="leads-teaas-1011"
                                  onClick={(event) => ui.activate("leads-teaas-1011", event)}
                                >
                                  <svg
                                    width={"13"}
                                    height={"13"}
                                    viewBox={"0 0 24 24"}
                                    fill={"currentColor"}
                                    data-native-key="leads-teaas-1012"
                                  >
                                    <path
                                      d={
                                        "M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1l-.9 1.1c-.2.2-.3.2-.6.1-1.6-.8-2.9-2-3.9-3.7-.1-.3 0-.4.1-.6l.6-.8c.1-.2.1-.4 0-.6l-.9-2.1c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.1 1.1-1.1 2.7s1.2 3.2 1.3 3.4c.2.2 2.3 3.6 5.7 5 .8.3 1.4.5 1.9.7.8.2 1.5.2 2.1.1.6-.1 1.8-.8 2.1-1.5.3-.7.3-1.3.2-1.5-.1-.1-.3-.2-.7-.3zM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z"
                                      }
                                      data-native-key="leads-teaas-1013"
                                    ></path>
                                  </svg>
                                </a>
                              </div>
                            </td>
                            <td
                              className={ui.className("leads-teaas-1014", "nowrap")}
                              data-native-key="leads-teaas-1014"
                            >
                              {ui.text("leads-teaas-1015", "Light diesel oil (LDO)")}
                            </td>
                            <td
                              className={ui.className("leads-teaas-1016", "r num")}
                              data-native-key="leads-teaas-1016"
                            >
                              {ui.text("leads-teaas-1017", "98,000")}
                              <span
                                className={ui.className("leads-teaas-1018", "sub")}
                                data-native-key="leads-teaas-1018"
                              >
                                {ui.text("leads-teaas-1019", "194 L/hr")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-teaas-1020", "r num")}
                              data-native-key="leads-teaas-1020"
                            >
                              {ui.text("leads-teaas-1021", "18")}
                            </td>
                            <td
                              className={ui.className("leads-teaas-1022", "r num")}
                              data-native-key="leads-teaas-1022"
                            >
                              {ui.text("leads-teaas-1023", "66,640")}
                              <span
                                className={ui.className("leads-teaas-1024", "sub")}
                                data-native-key="leads-teaas-1024"
                              >
                                {ui.text("leads-teaas-1025", "132 kg/hr")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-teaas-1026", "r num")}
                              data-native-key="leads-teaas-1026"
                            >
                              {ui.text("leads-teaas-1027", "₹29,15,030")}
                              <span
                                className={ui.className("leads-teaas-1028", "sub")}
                                data-native-key="leads-teaas-1028"
                              >
                                {ui.text("leads-teaas-1029", "₹5,784/hr · 26.5%")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-teaas-1030", "r num")}
                              data-native-key="leads-teaas-1030"
                            >
                              <b data-native-key="leads-teaas-1031">{ui.text("leads-teaas-1032", "81")}</b>
                              <span
                                className={ui.className("leads-teaas-1033", "scorebar")}
                                data-native-key="leads-teaas-1033"
                              >
                                <i style={{ width: "81%" }} data-native-key="leads-teaas-1034"></i>
                              </span>
                              <br data-native-key="leads-teaas-1035" />
                              <span
                                className={ui.className("leads-teaas-1036", "pill hot")}
                                data-native-key="leads-teaas-1036"
                              >
                                {ui.text("leads-teaas-1037", "High")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-teaas-1038", "nowrap")}
                              data-native-key="leads-teaas-1038"
                            >
                              <span
                                className={ui.className("leads-teaas-1039", "pill stage")}
                                data-native-key="leads-teaas-1039"
                              >
                                {ui.text("leads-teaas-1040", "Site Survey")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-teaas-1041", "nowrap ")}
                              data-native-key="leads-teaas-1041"
                            >
                              {ui.text("leads-teaas-1042", "05-Dec-2026")}
                            </td>
                            <td data-native-key="leads-teaas-1043">
                              {ui.text("leads-teaas-1044", "Bijay Nayak")}
                              <span
                                className={ui.className("leads-teaas-1045", "sub")}
                                data-native-key="leads-teaas-1045"
                              >
                                {ui.text("leads-teaas-1046", "Odisha")}
                              </span>
                            </td>
                            <td data-native-key="leads-teaas-1047">
                              <div
                                className={ui.className("leads-teaas-1048", "menu")}
                                data-native-key="leads-teaas-1048"
                              >
                                <span
                                  className={ui.className("leads-teaas-1049", "ico v4menu-b")}
                                  role={"button"}
                                  tabIndex={"0"}
                                  aria-haspopup={"menu"}
                                  title={"More actions"}
                                  data-native-key="leads-teaas-1049"
                                  onClick={(event) => ui.activate("leads-teaas-1049", event)}
                                >
                                  <svg
                                    width={"16"}
                                    height={"16"}
                                    viewBox={"0 0 24 24"}
                                    fill={"none"}
                                    stroke={"currentColor"}
                                    strokeWidth={"1.8"}
                                    strokeLinecap={"round"}
                                    strokeLinejoin={"round"}
                                    data-native-key="leads-teaas-1050"
                                  >
                                    <circle
                                      cx={"5"}
                                      cy={"12"}
                                      r={"1.6"}
                                      fill={"currentColor"}
                                      data-native-key="leads-teaas-1051"
                                    ></circle>
                                    <circle
                                      cx={"12"}
                                      cy={"12"}
                                      r={"1.6"}
                                      fill={"currentColor"}
                                      data-native-key="leads-teaas-1052"
                                    ></circle>
                                    <circle
                                      cx={"19"}
                                      cy={"12"}
                                      r={"1.6"}
                                      fill={"currentColor"}
                                      data-native-key="leads-teaas-1053"
                                    ></circle>
                                  </svg>
                                </span>
                              </div>
                            </td>
                          </tr>
                        )}
                        {ui.visible("leads-teaas-1054") && (
                          <tr
                            className={ui.className("leads-teaas-1054", " ")}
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
                            data-native-key="leads-teaas-1054"
                            onClick={(event) => ui.activate("leads-teaas-1054", event)}
                          >
                            <td
                              className={ui.className("leads-teaas-1055", "sno")}
                              aria-label={"S.No"}
                              data-native-key="leads-teaas-1055"
                            ></td>
                            <td data-native-key="leads-teaas-1056">
                              <span
                                className={ui.className("leads-teaas-1057", "co v4lk")}
                                role={"link"}
                                tabIndex={"0"}
                                title={"Open the lead page"}
                                data-native-key="leads-teaas-1057"
                                onClick={(event) => ui.activate("leads-teaas-1057", event)}
                              >
                                {ui.text("leads-teaas-1058", "Peenya Forge Works")}
                              </span>
                              <span
                                className={ui.className("leads-teaas-1059", "sub")}
                                data-native-key="leads-teaas-1059"
                              >
                                {ui.text("leads-teaas-1060", "Forging furnace · 1 t/hr billets · ")}
                                <span
                                  className={ui.className("leads-teaas-1061", "mono")}
                                  data-native-key="leads-teaas-1061"
                                >
                                  {ui.text("leads-teaas-1062", "L-0533")}
                                </span>
                              </span>
                            </td>
                            <td data-native-key="leads-teaas-1063">
                              {ui.text("leads-teaas-1064", "Bengaluru")}
                              <span
                                className={ui.className("leads-teaas-1065", "sub")}
                                data-native-key="leads-teaas-1065"
                              >
                                {ui.text("leads-teaas-1066", "Karnataka")}
                              </span>
                            </td>
                            <td data-native-key="leads-teaas-1067">
                              {ui.text("leads-teaas-1068", "Forging & heat treatment")}
                            </td>
                            <td data-native-key="leads-teaas-1069">
                              {ui.text("leads-teaas-1070", "T. Gowda")}
                              <span
                                className={ui.className("leads-teaas-1071", "sub")}
                                data-native-key="leads-teaas-1071"
                              >
                                {ui.text("leads-teaas-1072", "Managing Director")}
                              </span>
                              <div style={{ marginTop: "4px" }} data-native-key="leads-teaas-1073">
                                <a
                                  className={ui.className("leads-teaas-1074", "ico")}
                                  href={"tel:+919000020533"}
                                  title={"Call +91 90000 20533"}
                                  data-native-key="leads-teaas-1074"
                                  onClick={(event) => ui.activate("leads-teaas-1074", event)}
                                >
                                  <svg
                                    width={"16"}
                                    height={"16"}
                                    viewBox={"0 0 24 24"}
                                    fill={"none"}
                                    stroke={"currentColor"}
                                    strokeWidth={"1.8"}
                                    strokeLinecap={"round"}
                                    strokeLinejoin={"round"}
                                    data-native-key="leads-teaas-1075"
                                  >
                                    <path
                                      d={
                                        "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.6a2 2 0 0 1-.5 2.1L8 9.7a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.8.3 1.7.5 2.6.7a2 2 0 0 1 1.7 2z"
                                      }
                                      data-native-key="leads-teaas-1076"
                                    ></path>
                                  </svg>
                                </a>
                                <a
                                  className={ui.className("leads-teaas-1077", "ico wa")}
                                  href={
                                    "https://wa.me/919000020533?text=Hello%20T.%2C%20this%20is%20Sneha%20Verma%20from%20Clear%20Energy%20about%20LPG%20for%20Peenya%20Forge%20Works."
                                  }
                                  title={"WhatsApp +91 90000 20533"}
                                  target={"_blank"}
                                  rel={"noopener"}
                                  data-native-key="leads-teaas-1077"
                                  onClick={(event) => ui.activate("leads-teaas-1077", event)}
                                >
                                  <svg
                                    width={"13"}
                                    height={"13"}
                                    viewBox={"0 0 24 24"}
                                    fill={"currentColor"}
                                    data-native-key="leads-teaas-1078"
                                  >
                                    <path
                                      d={
                                        "M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1l-.9 1.1c-.2.2-.3.2-.6.1-1.6-.8-2.9-2-3.9-3.7-.1-.3 0-.4.1-.6l.6-.8c.1-.2.1-.4 0-.6l-.9-2.1c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.1 1.1-1.1 2.7s1.2 3.2 1.3 3.4c.2.2 2.3 3.6 5.7 5 .8.3 1.4.5 1.9.7.8.2 1.5.2 2.1.1.6-.1 1.8-.8 2.1-1.5.3-.7.3-1.3.2-1.5-.1-.1-.3-.2-.7-.3zM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z"
                                      }
                                      data-native-key="leads-teaas-1079"
                                    ></path>
                                  </svg>
                                </a>
                              </div>
                            </td>
                            <td
                              className={ui.className("leads-teaas-1080", "nowrap")}
                              data-native-key="leads-teaas-1080"
                            >
                              {ui.text("leads-teaas-1081", "Light diesel oil (LDO)")}
                            </td>
                            <td
                              className={ui.className("leads-teaas-1082", "r num")}
                              data-native-key="leads-teaas-1082"
                            >
                              {ui.text("leads-teaas-1083", "46,800")}
                              <span
                                className={ui.className("leads-teaas-1084", "sub")}
                                data-native-key="leads-teaas-1084"
                              >
                                {ui.text("leads-teaas-1085", "113 L/hr")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-teaas-1086", "r num")}
                              data-native-key="leads-teaas-1086"
                            >
                              {ui.text("leads-teaas-1087", "16")}
                            </td>
                            <td
                              className={ui.className("leads-teaas-1088", "r num")}
                              data-native-key="leads-teaas-1088"
                            >
                              {ui.text("leads-teaas-1089", "31,824")}
                              <span
                                className={ui.className("leads-teaas-1090", "sub")}
                                data-native-key="leads-teaas-1090"
                              >
                                {ui.text("leads-teaas-1091", "77 kg/hr")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-teaas-1092", "r num")}
                              data-native-key="leads-teaas-1092"
                            >
                              {ui.text("leads-teaas-1093", "₹13,92,075")}
                              <span
                                className={ui.className("leads-teaas-1094", "sub")}
                                data-native-key="leads-teaas-1094"
                              >
                                {ui.text("leads-teaas-1095", "₹3,346/hr · 26.5%")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-teaas-1096", "r num")}
                              data-native-key="leads-teaas-1096"
                            >
                              <b data-native-key="leads-teaas-1097">{ui.text("leads-teaas-1098", "80")}</b>
                              <span
                                className={ui.className("leads-teaas-1099", "scorebar")}
                                data-native-key="leads-teaas-1099"
                              >
                                <i style={{ width: "80%" }} data-native-key="leads-teaas-1100"></i>
                              </span>
                              <br data-native-key="leads-teaas-1101" />
                              <span
                                className={ui.className("leads-teaas-1102", "pill hot")}
                                data-native-key="leads-teaas-1102"
                              >
                                {ui.text("leads-teaas-1103", "High")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-teaas-1104", "nowrap")}
                              data-native-key="leads-teaas-1104"
                            >
                              <span
                                className={ui.className("leads-teaas-1105", "pill stage")}
                                data-native-key="leads-teaas-1105"
                              >
                                {ui.text("leads-teaas-1106", "Negotiation")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-teaas-1107", "nowrap ")}
                              data-native-key="leads-teaas-1107"
                            >
                              {ui.text("leads-teaas-1108", "05-Dec-2026")}
                            </td>
                            <td data-native-key="leads-teaas-1109">
                              {ui.text("leads-teaas-1110", "Ravi Teja")}
                              <span
                                className={ui.className("leads-teaas-1111", "sub")}
                                data-native-key="leads-teaas-1111"
                              >
                                {ui.text("leads-teaas-1112", "Karnataka")}
                              </span>
                            </td>
                            <td data-native-key="leads-teaas-1113">
                              <div
                                className={ui.className("leads-teaas-1114", "menu")}
                                data-native-key="leads-teaas-1114"
                              >
                                <span
                                  className={ui.className("leads-teaas-1115", "ico v4menu-b")}
                                  role={"button"}
                                  tabIndex={"0"}
                                  aria-haspopup={"menu"}
                                  title={"More actions"}
                                  data-native-key="leads-teaas-1115"
                                  onClick={(event) => ui.activate("leads-teaas-1115", event)}
                                >
                                  <svg
                                    width={"16"}
                                    height={"16"}
                                    viewBox={"0 0 24 24"}
                                    fill={"none"}
                                    stroke={"currentColor"}
                                    strokeWidth={"1.8"}
                                    strokeLinecap={"round"}
                                    strokeLinejoin={"round"}
                                    data-native-key="leads-teaas-1116"
                                  >
                                    <circle
                                      cx={"5"}
                                      cy={"12"}
                                      r={"1.6"}
                                      fill={"currentColor"}
                                      data-native-key="leads-teaas-1117"
                                    ></circle>
                                    <circle
                                      cx={"12"}
                                      cy={"12"}
                                      r={"1.6"}
                                      fill={"currentColor"}
                                      data-native-key="leads-teaas-1118"
                                    ></circle>
                                    <circle
                                      cx={"19"}
                                      cy={"12"}
                                      r={"1.6"}
                                      fill={"currentColor"}
                                      data-native-key="leads-teaas-1119"
                                    ></circle>
                                  </svg>
                                </span>
                              </div>
                            </td>
                          </tr>
                        )}
                        {ui.visible("leads-teaas-1120") && (
                          <tr
                            className={ui.className("leads-teaas-1120", " ")}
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
                            data-native-key="leads-teaas-1120"
                            onClick={(event) => ui.activate("leads-teaas-1120", event)}
                          >
                            <td
                              className={ui.className("leads-teaas-1121", "sno")}
                              aria-label={"S.No"}
                              data-native-key="leads-teaas-1121"
                            ></td>
                            <td data-native-key="leads-teaas-1122">
                              <span
                                className={ui.className("leads-teaas-1123", "co v4lk")}
                                role={"link"}
                                tabIndex={"0"}
                                title={"Open the lead page"}
                                data-native-key="leads-teaas-1123"
                                onClick={(event) => ui.activate("leads-teaas-1123", event)}
                              >
                                {ui.text("leads-teaas-1124", "Rourkela Steel Re-Rolling Mills Ltd")}
                              </span>
                              <span
                                className={ui.className("leads-teaas-1125", "sub")}
                                data-native-key="leads-teaas-1125"
                              >
                                {ui.text("leads-teaas-1126", "Reheating furnace · 40 TPH · ")}
                                <span
                                  className={ui.className("leads-teaas-1127", "mono")}
                                  data-native-key="leads-teaas-1127"
                                >
                                  {ui.text("leads-teaas-1128", "L-0501")}
                                </span>
                              </span>
                            </td>
                            <td data-native-key="leads-teaas-1129">
                              {ui.text("leads-teaas-1130", "Rourkela")}
                              <span
                                className={ui.className("leads-teaas-1131", "sub")}
                                data-native-key="leads-teaas-1131"
                              >
                                {ui.text("leads-teaas-1132", "Odisha")}
                              </span>
                            </td>
                            <td data-native-key="leads-teaas-1133">
                              {ui.text("leads-teaas-1134", "Steel re-rolling mills")}
                            </td>
                            <td data-native-key="leads-teaas-1135">
                              {ui.text("leads-teaas-1136", "S. K. Mohanty")}
                              <span
                                className={ui.className("leads-teaas-1137", "sub")}
                                data-native-key="leads-teaas-1137"
                              >
                                {ui.text("leads-teaas-1138", "Works Manager")}
                              </span>
                              <div style={{ marginTop: "4px" }} data-native-key="leads-teaas-1139">
                                <a
                                  className={ui.className("leads-teaas-1140", "ico")}
                                  href={"tel:+919000020501"}
                                  title={"Call +91 90000 20501"}
                                  data-native-key="leads-teaas-1140"
                                  onClick={(event) => ui.activate("leads-teaas-1140", event)}
                                >
                                  <svg
                                    width={"16"}
                                    height={"16"}
                                    viewBox={"0 0 24 24"}
                                    fill={"none"}
                                    stroke={"currentColor"}
                                    strokeWidth={"1.8"}
                                    strokeLinecap={"round"}
                                    strokeLinejoin={"round"}
                                    data-native-key="leads-teaas-1141"
                                  >
                                    <path
                                      d={
                                        "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.6a2 2 0 0 1-.5 2.1L8 9.7a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.8.3 1.7.5 2.6.7a2 2 0 0 1 1.7 2z"
                                      }
                                      data-native-key="leads-teaas-1142"
                                    ></path>
                                  </svg>
                                </a>
                                <a
                                  className={ui.className("leads-teaas-1143", "ico wa")}
                                  href={
                                    "https://wa.me/919000020501?text=Hello%20S.%2C%20this%20is%20Sneha%20Verma%20from%20Clear%20Energy%20about%20LPG%20for%20Rourkela%20Steel%20Re-Rolling%20Mills%20Ltd."
                                  }
                                  title={"WhatsApp +91 90000 20501"}
                                  target={"_blank"}
                                  rel={"noopener"}
                                  data-native-key="leads-teaas-1143"
                                  onClick={(event) => ui.activate("leads-teaas-1143", event)}
                                >
                                  <svg
                                    width={"13"}
                                    height={"13"}
                                    viewBox={"0 0 24 24"}
                                    fill={"currentColor"}
                                    data-native-key="leads-teaas-1144"
                                  >
                                    <path
                                      d={
                                        "M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1l-.9 1.1c-.2.2-.3.2-.6.1-1.6-.8-2.9-2-3.9-3.7-.1-.3 0-.4.1-.6l.6-.8c.1-.2.1-.4 0-.6l-.9-2.1c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.1 1.1-1.1 2.7s1.2 3.2 1.3 3.4c.2.2 2.3 3.6 5.7 5 .8.3 1.4.5 1.9.7.8.2 1.5.2 2.1.1.6-.1 1.8-.8 2.1-1.5.3-.7.3-1.3.2-1.5-.1-.1-.3-.2-.7-.3zM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z"
                                      }
                                      data-native-key="leads-teaas-1145"
                                    ></path>
                                  </svg>
                                </a>
                              </div>
                            </td>
                            <td
                              className={ui.className("leads-teaas-1146", "nowrap")}
                              data-native-key="leads-teaas-1146"
                            >
                              {ui.text("leads-teaas-1147", "Furnace oil (FO)")}
                            </td>
                            <td
                              className={ui.className("leads-teaas-1148", "r num")}
                              data-native-key="leads-teaas-1148"
                            >
                              {ui.text("leads-teaas-1149", "1,56,000")}
                              <span
                                className={ui.className("leads-teaas-1150", "sub")}
                                data-native-key="leads-teaas-1150"
                              >
                                {ui.text("leads-teaas-1151", "300 L/hr")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-teaas-1152", "r num")}
                              data-native-key="leads-teaas-1152"
                            >
                              {ui.text("leads-teaas-1153", "20")}
                            </td>
                            <td
                              className={ui.className("leads-teaas-1154", "r num")}
                              data-native-key="leads-teaas-1154"
                            >
                              {ui.text("leads-teaas-1155", "93,600")}
                              <span
                                className={ui.className("leads-teaas-1156", "sub")}
                                data-native-key="leads-teaas-1156"
                              >
                                {ui.text("leads-teaas-1157", "180 kg/hr")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-teaas-1158", "r num")}
                              data-native-key="leads-teaas-1158"
                            >
                              {ui.text("leads-teaas-1159", "₹8,48,422")}
                              <span
                                className={ui.className("leads-teaas-1160", "sub")}
                                data-native-key="leads-teaas-1160"
                              >
                                {ui.text("leads-teaas-1161", "₹1,632/hr · 6.9%")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-teaas-1162", "r num")}
                              data-native-key="leads-teaas-1162"
                            >
                              <b data-native-key="leads-teaas-1163">{ui.text("leads-teaas-1164", "80")}</b>
                              <span
                                className={ui.className("leads-teaas-1165", "scorebar")}
                                data-native-key="leads-teaas-1165"
                              >
                                <i style={{ width: "80%" }} data-native-key="leads-teaas-1166"></i>
                              </span>
                              <br data-native-key="leads-teaas-1167" />
                              <span
                                className={ui.className("leads-teaas-1168", "pill hot")}
                                data-native-key="leads-teaas-1168"
                              >
                                {ui.text("leads-teaas-1169", "High")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-teaas-1170", "nowrap")}
                              data-native-key="leads-teaas-1170"
                            >
                              <span
                                className={ui.className("leads-teaas-1171", "pill stage")}
                                data-native-key="leads-teaas-1171"
                              >
                                {ui.text("leads-teaas-1172", "Qualified")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-teaas-1173", "nowrap ")}
                              data-native-key="leads-teaas-1173"
                            >
                              {ui.text("leads-teaas-1174", "07-Dec-2026")}
                            </td>
                            <td data-native-key="leads-teaas-1175">
                              {ui.text("leads-teaas-1176", "Bijay Nayak")}
                              <span
                                className={ui.className("leads-teaas-1177", "sub")}
                                data-native-key="leads-teaas-1177"
                              >
                                {ui.text("leads-teaas-1178", "Odisha")}
                              </span>
                            </td>
                            <td data-native-key="leads-teaas-1179">
                              <div
                                className={ui.className("leads-teaas-1180", "menu")}
                                data-native-key="leads-teaas-1180"
                              >
                                <span
                                  className={ui.className("leads-teaas-1181", "ico v4menu-b")}
                                  role={"button"}
                                  tabIndex={"0"}
                                  aria-haspopup={"menu"}
                                  title={"More actions"}
                                  data-native-key="leads-teaas-1181"
                                  onClick={(event) => ui.activate("leads-teaas-1181", event)}
                                >
                                  <svg
                                    width={"16"}
                                    height={"16"}
                                    viewBox={"0 0 24 24"}
                                    fill={"none"}
                                    stroke={"currentColor"}
                                    strokeWidth={"1.8"}
                                    strokeLinecap={"round"}
                                    strokeLinejoin={"round"}
                                    data-native-key="leads-teaas-1182"
                                  >
                                    <circle
                                      cx={"5"}
                                      cy={"12"}
                                      r={"1.6"}
                                      fill={"currentColor"}
                                      data-native-key="leads-teaas-1183"
                                    ></circle>
                                    <circle
                                      cx={"12"}
                                      cy={"12"}
                                      r={"1.6"}
                                      fill={"currentColor"}
                                      data-native-key="leads-teaas-1184"
                                    ></circle>
                                    <circle
                                      cx={"19"}
                                      cy={"12"}
                                      r={"1.6"}
                                      fill={"currentColor"}
                                      data-native-key="leads-teaas-1185"
                                    ></circle>
                                  </svg>
                                </span>
                              </div>
                            </td>
                          </tr>
                        )}
                        {ui.visible("leads-teaas-1186") && (
                          <tr
                            className={ui.className("leads-teaas-1186", " ")}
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
                            data-native-key="leads-teaas-1186"
                            onClick={(event) => ui.activate("leads-teaas-1186", event)}
                          >
                            <td
                              className={ui.className("leads-teaas-1187", "sno")}
                              aria-label={"S.No"}
                              data-native-key="leads-teaas-1187"
                            ></td>
                            <td data-native-key="leads-teaas-1188">
                              <span
                                className={ui.className("leads-teaas-1189", "co v4lk")}
                                role={"link"}
                                tabIndex={"0"}
                                title={"Open the lead page"}
                                data-native-key="leads-teaas-1189"
                                onClick={(event) => ui.activate("leads-teaas-1189", event)}
                              >
                                {ui.text("leads-teaas-1190", "Hubli Textile Processors")}
                              </span>
                              <span
                                className={ui.className("leads-teaas-1191", "sub")}
                                data-native-key="leads-teaas-1191"
                              >
                                {ui.text("leads-teaas-1192", "Thermic fluid heater · 10 lakh kcal/hr · ")}
                                <span
                                  className={ui.className("leads-teaas-1193", "mono")}
                                  data-native-key="leads-teaas-1193"
                                >
                                  {ui.text("leads-teaas-1194", "L-0536")}
                                </span>
                              </span>
                            </td>
                            <td data-native-key="leads-teaas-1195">
                              {ui.text("leads-teaas-1196", "Hubballi")}
                              <span
                                className={ui.className("leads-teaas-1197", "sub")}
                                data-native-key="leads-teaas-1197"
                              >
                                {ui.text("leads-teaas-1198", "Karnataka")}
                              </span>
                            </td>
                            <td data-native-key="leads-teaas-1199">
                              {ui.text("leads-teaas-1200", "Textiles, dyeing & processing")}
                            </td>
                            <td data-native-key="leads-teaas-1201">
                              {ui.text("leads-teaas-1202", "V. Kulkarni")}
                              <span
                                className={ui.className("leads-teaas-1203", "sub")}
                                data-native-key="leads-teaas-1203"
                              >
                                {ui.text("leads-teaas-1204", "GM")}
                              </span>
                              <div style={{ marginTop: "4px" }} data-native-key="leads-teaas-1205">
                                <a
                                  className={ui.className("leads-teaas-1206", "ico")}
                                  href={"tel:+919000020536"}
                                  title={"Call +91 90000 20536"}
                                  data-native-key="leads-teaas-1206"
                                  onClick={(event) => ui.activate("leads-teaas-1206", event)}
                                >
                                  <svg
                                    width={"16"}
                                    height={"16"}
                                    viewBox={"0 0 24 24"}
                                    fill={"none"}
                                    stroke={"currentColor"}
                                    strokeWidth={"1.8"}
                                    strokeLinecap={"round"}
                                    strokeLinejoin={"round"}
                                    data-native-key="leads-teaas-1207"
                                  >
                                    <path
                                      d={
                                        "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.6a2 2 0 0 1-.5 2.1L8 9.7a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.8.3 1.7.5 2.6.7a2 2 0 0 1 1.7 2z"
                                      }
                                      data-native-key="leads-teaas-1208"
                                    ></path>
                                  </svg>
                                </a>
                                <a
                                  className={ui.className("leads-teaas-1209", "ico wa")}
                                  href={
                                    "https://wa.me/919000020536?text=Hello%20V.%2C%20this%20is%20Sneha%20Verma%20from%20Clear%20Energy%20about%20LPG%20for%20Hubli%20Textile%20Processors."
                                  }
                                  title={"WhatsApp +91 90000 20536"}
                                  target={"_blank"}
                                  rel={"noopener"}
                                  data-native-key="leads-teaas-1209"
                                  onClick={(event) => ui.activate("leads-teaas-1209", event)}
                                >
                                  <svg
                                    width={"13"}
                                    height={"13"}
                                    viewBox={"0 0 24 24"}
                                    fill={"currentColor"}
                                    data-native-key="leads-teaas-1210"
                                  >
                                    <path
                                      d={
                                        "M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1l-.9 1.1c-.2.2-.3.2-.6.1-1.6-.8-2.9-2-3.9-3.7-.1-.3 0-.4.1-.6l.6-.8c.1-.2.1-.4 0-.6l-.9-2.1c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.1 1.1-1.1 2.7s1.2 3.2 1.3 3.4c.2.2 2.3 3.6 5.7 5 .8.3 1.4.5 1.9.7.8.2 1.5.2 2.1.1.6-.1 1.8-.8 2.1-1.5.3-.7.3-1.3.2-1.5-.1-.1-.3-.2-.7-.3zM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z"
                                      }
                                      data-native-key="leads-teaas-1211"
                                    ></path>
                                  </svg>
                                </a>
                              </div>
                            </td>
                            <td
                              className={ui.className("leads-teaas-1212", "nowrap")}
                              data-native-key="leads-teaas-1212"
                            >
                              {ui.text("leads-teaas-1213", "Furnace oil (FO)")}
                            </td>
                            <td
                              className={ui.className("leads-teaas-1214", "r num")}
                              data-native-key="leads-teaas-1214"
                            >
                              {ui.text("leads-teaas-1215", "84,000")}
                              <span
                                className={ui.className("leads-teaas-1216", "sub")}
                                data-native-key="leads-teaas-1216"
                              >
                                {ui.text("leads-teaas-1217", "150 L/hr")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-teaas-1218", "r num")}
                              data-native-key="leads-teaas-1218"
                            >
                              {ui.text("leads-teaas-1219", "20")}
                            </td>
                            <td
                              className={ui.className("leads-teaas-1220", "r num")}
                              data-native-key="leads-teaas-1220"
                            >
                              {ui.text("leads-teaas-1221", "50,400")}
                              <span
                                className={ui.className("leads-teaas-1222", "sub")}
                                data-native-key="leads-teaas-1222"
                              >
                                {ui.text("leads-teaas-1223", "90 kg/hr")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-teaas-1224", "r num")}
                              data-native-key="leads-teaas-1224"
                            >
                              {ui.text("leads-teaas-1225", "₹4,56,842")}
                              <span
                                className={ui.className("leads-teaas-1226", "sub")}
                                data-native-key="leads-teaas-1226"
                              >
                                {ui.text("leads-teaas-1227", "₹816/hr · 6.9%")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-teaas-1228", "r num")}
                              data-native-key="leads-teaas-1228"
                            >
                              <b data-native-key="leads-teaas-1229">{ui.text("leads-teaas-1230", "78")}</b>
                              <span
                                className={ui.className("leads-teaas-1231", "scorebar")}
                                data-native-key="leads-teaas-1231"
                              >
                                <i style={{ width: "78%" }} data-native-key="leads-teaas-1232"></i>
                              </span>
                              <br data-native-key="leads-teaas-1233" />
                              <span
                                className={ui.className("leads-teaas-1234", "pill hot")}
                                data-native-key="leads-teaas-1234"
                              >
                                {ui.text("leads-teaas-1235", "High")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-teaas-1236", "nowrap")}
                              data-native-key="leads-teaas-1236"
                            >
                              <span
                                className={ui.className("leads-teaas-1237", "pill stage")}
                                data-native-key="leads-teaas-1237"
                              >
                                {ui.text("leads-teaas-1238", "Site Survey")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-teaas-1239", "nowrap ")}
                              data-native-key="leads-teaas-1239"
                            >
                              {ui.text("leads-teaas-1240", "09-Dec-2026")}
                            </td>
                            <td data-native-key="leads-teaas-1241">
                              {ui.text("leads-teaas-1242", "Ravi Teja")}
                              <span
                                className={ui.className("leads-teaas-1243", "sub")}
                                data-native-key="leads-teaas-1243"
                              >
                                {ui.text("leads-teaas-1244", "Karnataka")}
                              </span>
                            </td>
                            <td data-native-key="leads-teaas-1245">
                              <div
                                className={ui.className("leads-teaas-1246", "menu")}
                                data-native-key="leads-teaas-1246"
                              >
                                <span
                                  className={ui.className("leads-teaas-1247", "ico v4menu-b")}
                                  role={"button"}
                                  tabIndex={"0"}
                                  aria-haspopup={"menu"}
                                  title={"More actions"}
                                  data-native-key="leads-teaas-1247"
                                  onClick={(event) => ui.activate("leads-teaas-1247", event)}
                                >
                                  <svg
                                    width={"16"}
                                    height={"16"}
                                    viewBox={"0 0 24 24"}
                                    fill={"none"}
                                    stroke={"currentColor"}
                                    strokeWidth={"1.8"}
                                    strokeLinecap={"round"}
                                    strokeLinejoin={"round"}
                                    data-native-key="leads-teaas-1248"
                                  >
                                    <circle
                                      cx={"5"}
                                      cy={"12"}
                                      r={"1.6"}
                                      fill={"currentColor"}
                                      data-native-key="leads-teaas-1249"
                                    ></circle>
                                    <circle
                                      cx={"12"}
                                      cy={"12"}
                                      r={"1.6"}
                                      fill={"currentColor"}
                                      data-native-key="leads-teaas-1250"
                                    ></circle>
                                    <circle
                                      cx={"19"}
                                      cy={"12"}
                                      r={"1.6"}
                                      fill={"currentColor"}
                                      data-native-key="leads-teaas-1251"
                                    ></circle>
                                  </svg>
                                </span>
                              </div>
                            </td>
                          </tr>
                        )}
                        {ui.visible("leads-teaas-1252") && (
                          <tr
                            className={ui.className("leads-teaas-1252", " ")}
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
                            data-native-key="leads-teaas-1252"
                            onClick={(event) => ui.activate("leads-teaas-1252", event)}
                          >
                            <td
                              className={ui.className("leads-teaas-1253", "sno")}
                              aria-label={"S.No"}
                              data-native-key="leads-teaas-1253"
                            ></td>
                            <td data-native-key="leads-teaas-1254">
                              <span
                                className={ui.className("leads-teaas-1255", "co v4lk")}
                                role={"link"}
                                tabIndex={"0"}
                                title={"Open the lead page"}
                                data-native-key="leads-teaas-1255"
                                onClick={(event) => ui.activate("leads-teaas-1255", event)}
                              >
                                {ui.text("leads-teaas-1256", "MRK Castings")}
                              </span>
                              <span
                                className={ui.className("leads-teaas-1257", "sub")}
                                data-native-key="leads-teaas-1257"
                              >
                                {ui.text("leads-teaas-1258", "Ladle pre-heater · core oven · ")}
                                <span
                                  className={ui.className("leads-teaas-1259", "mono")}
                                  data-native-key="leads-teaas-1259"
                                >
                                  {ui.text("leads-teaas-1260", "L-0161")}
                                </span>
                              </span>
                            </td>
                            <td data-native-key="leads-teaas-1261">
                              {ui.text("leads-teaas-1262", "Balanagar")}
                              <span
                                className={ui.className("leads-teaas-1263", "sub")}
                                data-native-key="leads-teaas-1263"
                              >
                                {ui.text("leads-teaas-1264", "Telangana")}
                              </span>
                            </td>
                            <td data-native-key="leads-teaas-1265">
                              {ui.text("leads-teaas-1266", "Foundry")}
                            </td>
                            <td data-native-key="leads-teaas-1267">
                              {ui.text("leads-teaas-1268", "Mahesh")}
                              <span
                                className={ui.className("leads-teaas-1269", "sub")}
                                data-native-key="leads-teaas-1269"
                              >
                                {ui.text("leads-teaas-1270", "Purchase Manager")}
                              </span>
                              <div style={{ marginTop: "4px" }} data-native-key="leads-teaas-1271">
                                <a
                                  className={ui.className("leads-teaas-1272", "ico")}
                                  href={"tel:+919000020161"}
                                  title={"Call +91 90000 20161"}
                                  data-native-key="leads-teaas-1272"
                                  onClick={(event) => ui.activate("leads-teaas-1272", event)}
                                >
                                  <svg
                                    width={"16"}
                                    height={"16"}
                                    viewBox={"0 0 24 24"}
                                    fill={"none"}
                                    stroke={"currentColor"}
                                    strokeWidth={"1.8"}
                                    strokeLinecap={"round"}
                                    strokeLinejoin={"round"}
                                    data-native-key="leads-teaas-1273"
                                  >
                                    <path
                                      d={
                                        "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.6a2 2 0 0 1-.5 2.1L8 9.7a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.8.3 1.7.5 2.6.7a2 2 0 0 1 1.7 2z"
                                      }
                                      data-native-key="leads-teaas-1274"
                                    ></path>
                                  </svg>
                                </a>
                                <a
                                  className={ui.className("leads-teaas-1275", "ico wa")}
                                  href={
                                    "https://wa.me/919000020161?text=Hello%20Mahesh%2C%20this%20is%20Sneha%20Verma%20from%20Clear%20Energy%20about%20LPG%20for%20MRK%20Castings."
                                  }
                                  title={"WhatsApp +91 90000 20161"}
                                  target={"_blank"}
                                  rel={"noopener"}
                                  data-native-key="leads-teaas-1275"
                                  onClick={(event) => ui.activate("leads-teaas-1275", event)}
                                >
                                  <svg
                                    width={"13"}
                                    height={"13"}
                                    viewBox={"0 0 24 24"}
                                    fill={"currentColor"}
                                    data-native-key="leads-teaas-1276"
                                  >
                                    <path
                                      d={
                                        "M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1l-.9 1.1c-.2.2-.3.2-.6.1-1.6-.8-2.9-2-3.9-3.7-.1-.3 0-.4.1-.6l.6-.8c.1-.2.1-.4 0-.6l-.9-2.1c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.1 1.1-1.1 2.7s1.2 3.2 1.3 3.4c.2.2 2.3 3.6 5.7 5 .8.3 1.4.5 1.9.7.8.2 1.5.2 2.1.1.6-.1 1.8-.8 2.1-1.5.3-.7.3-1.3.2-1.5-.1-.1-.3-.2-.7-.3zM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z"
                                      }
                                      data-native-key="leads-teaas-1277"
                                    ></path>
                                  </svg>
                                </a>
                              </div>
                            </td>
                            <td
                              className={ui.className("leads-teaas-1278", "nowrap")}
                              data-native-key="leads-teaas-1278"
                            >
                              {ui.text("leads-teaas-1279", "Light diesel oil (LDO)")}
                            </td>
                            <td
                              className={ui.className("leads-teaas-1280", "r num")}
                              data-native-key="leads-teaas-1280"
                            >
                              {ui.text("leads-teaas-1281", "9,000")}
                              <span
                                className={ui.className("leads-teaas-1282", "sub")}
                                data-native-key="leads-teaas-1282"
                              >
                                {ui.text("leads-teaas-1283", "19 L/hr")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-teaas-1284", "r num")}
                              data-native-key="leads-teaas-1284"
                            >
                              {ui.text("leads-teaas-1285", "16")}
                            </td>
                            <td
                              className={ui.className("leads-teaas-1286", "r num")}
                              data-native-key="leads-teaas-1286"
                            >
                              {ui.text("leads-teaas-1287", "6,120")}
                              <span
                                className={ui.className("leads-teaas-1288", "sub")}
                                data-native-key="leads-teaas-1288"
                              >
                                {ui.text("leads-teaas-1289", "13 kg/hr")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-teaas-1290", "r num")}
                              data-native-key="leads-teaas-1290"
                            >
                              {ui.text("leads-teaas-1291", "₹2,67,707")}
                              <span
                                className={ui.className("leads-teaas-1292", "sub")}
                                data-native-key="leads-teaas-1292"
                              >
                                {ui.text("leads-teaas-1293", "₹558/hr · 26.5%")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-teaas-1294", "r num")}
                              data-native-key="leads-teaas-1294"
                            >
                              <b data-native-key="leads-teaas-1295">{ui.text("leads-teaas-1296", "78")}</b>
                              <span
                                className={ui.className("leads-teaas-1297", "scorebar")}
                                data-native-key="leads-teaas-1297"
                              >
                                <i style={{ width: "78%" }} data-native-key="leads-teaas-1298"></i>
                              </span>
                              <br data-native-key="leads-teaas-1299" />
                              <span
                                className={ui.className("leads-teaas-1300", "pill hot")}
                                data-native-key="leads-teaas-1300"
                              >
                                {ui.text("leads-teaas-1301", "High")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-teaas-1302", "nowrap")}
                              data-native-key="leads-teaas-1302"
                            >
                              <span
                                className={ui.className("leads-teaas-1303", "pill stage")}
                                data-native-key="leads-teaas-1303"
                              >
                                {ui.text("leads-teaas-1304", "Negotiation")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-teaas-1305", "nowrap ")}
                              data-native-key="leads-teaas-1305"
                            >
                              {ui.text("leads-teaas-1306", "04-Dec-2026")}
                            </td>
                            <td data-native-key="leads-teaas-1307">
                              {ui.text("leads-teaas-1308", "Sneha Verma")}
                              <span
                                className={ui.className("leads-teaas-1309", "sub")}
                                data-native-key="leads-teaas-1309"
                              >
                                {ui.text("leads-teaas-1310", "Telangana")}
                              </span>
                            </td>
                            <td data-native-key="leads-teaas-1311">
                              <div
                                className={ui.className("leads-teaas-1312", "menu")}
                                data-native-key="leads-teaas-1312"
                              >
                                <span
                                  className={ui.className("leads-teaas-1313", "ico v4menu-b")}
                                  role={"button"}
                                  tabIndex={"0"}
                                  aria-haspopup={"menu"}
                                  title={"More actions"}
                                  data-native-key="leads-teaas-1313"
                                  onClick={(event) => ui.activate("leads-teaas-1313", event)}
                                >
                                  <svg
                                    width={"16"}
                                    height={"16"}
                                    viewBox={"0 0 24 24"}
                                    fill={"none"}
                                    stroke={"currentColor"}
                                    strokeWidth={"1.8"}
                                    strokeLinecap={"round"}
                                    strokeLinejoin={"round"}
                                    data-native-key="leads-teaas-1314"
                                  >
                                    <circle
                                      cx={"5"}
                                      cy={"12"}
                                      r={"1.6"}
                                      fill={"currentColor"}
                                      data-native-key="leads-teaas-1315"
                                    ></circle>
                                    <circle
                                      cx={"12"}
                                      cy={"12"}
                                      r={"1.6"}
                                      fill={"currentColor"}
                                      data-native-key="leads-teaas-1316"
                                    ></circle>
                                    <circle
                                      cx={"19"}
                                      cy={"12"}
                                      r={"1.6"}
                                      fill={"currentColor"}
                                      data-native-key="leads-teaas-1317"
                                    ></circle>
                                  </svg>
                                </span>
                                <div
                                  className={ui.className("leads-teaas-1318", "dropdown")}
                                  hidden={true}
                                  data-native-key="leads-teaas-1318"
                                >
                                  <div data-native-key="leads-teaas-1319">
                                    <svg
                                      width={"16"}
                                      height={"16"}
                                      viewBox={"0 0 24 24"}
                                      fill={"none"}
                                      stroke={"currentColor"}
                                      strokeWidth={"1.8"}
                                      strokeLinecap={"round"}
                                      strokeLinejoin={"round"}
                                      data-native-key="leads-teaas-1320"
                                    >
                                      <path
                                        d={"M4 20h4l10-10-4-4L4 16z"}
                                        data-native-key="leads-teaas-1321"
                                      ></path>
                                    </svg>
                                    {ui.text("leads-teaas-1322", " Edit lead")}
                                  </div>
                                  <div data-native-key="leads-teaas-1323">
                                    <svg
                                      width={"16"}
                                      height={"16"}
                                      viewBox={"0 0 24 24"}
                                      fill={"none"}
                                      stroke={"currentColor"}
                                      strokeWidth={"1.8"}
                                      strokeLinecap={"round"}
                                      strokeLinejoin={"round"}
                                      data-native-key="leads-teaas-1324"
                                    >
                                      <rect
                                        x={"3"}
                                        y={"3"}
                                        width={"18"}
                                        height={"18"}
                                        rx={"2"}
                                        data-native-key="leads-teaas-1325"
                                      ></rect>
                                      <path d={"M9 11l2 2 4-4"} data-native-key="leads-teaas-1326"></path>
                                    </svg>
                                    {ui.text("leads-teaas-1327", " Create follow-up task")}
                                  </div>
                                  <div
                                    className={ui.className("leads-teaas-1328", "pb-gen")}
                                    data-native-key="leads-teaas-1328"
                                  >
                                    <svg
                                      width={"16"}
                                      height={"16"}
                                      viewBox={"0 0 24 24"}
                                      fill={"none"}
                                      stroke={"currentColor"}
                                      strokeWidth={"1.8"}
                                      strokeLinecap={"round"}
                                      strokeLinejoin={"round"}
                                      data-native-key="leads-teaas-1329"
                                    >
                                      <path d={"M6 2h8l6 6v14H6z"} data-native-key="leads-teaas-1330"></path>
                                      <path
                                        d={"M14 2v6h6M9 13h6M9 17h6"}
                                        data-native-key="leads-teaas-1331"
                                      ></path>
                                    </svg>
                                    {ui.text("leads-teaas-1332", " Generate proposal")}
                                  </div>
                                  <div data-native-key="leads-teaas-1333">
                                    <svg
                                      width={"16"}
                                      height={"16"}
                                      viewBox={"0 0 24 24"}
                                      fill={"none"}
                                      stroke={"currentColor"}
                                      strokeWidth={"1.8"}
                                      strokeLinecap={"round"}
                                      strokeLinejoin={"round"}
                                      data-native-key="leads-teaas-1334"
                                    >
                                      <path
                                        d={"M12 3v12M6 11l6 6 6-6M4 21h16"}
                                        data-native-key="leads-teaas-1335"
                                      ></path>
                                    </svg>
                                    {ui.text("leads-teaas-1336", " Download estimate")}
                                  </div>
                                  <hr data-native-key="leads-teaas-1337" />
                                  <div
                                    className={ui.className("leads-teaas-1338", "danger")}
                                    data-native-key="leads-teaas-1338"
                                  >
                                    <svg
                                      width={"16"}
                                      height={"16"}
                                      viewBox={"0 0 24 24"}
                                      fill={"none"}
                                      stroke={"currentColor"}
                                      strokeWidth={"1.8"}
                                      strokeLinecap={"round"}
                                      strokeLinejoin={"round"}
                                      data-native-key="leads-teaas-1339"
                                    >
                                      <path
                                        d={"M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14"}
                                        data-native-key="leads-teaas-1340"
                                      ></path>
                                    </svg>
                                    {ui.text("leads-teaas-1341", " Move to trash")}
                                  </div>
                                </div>
                                <span
                                  className={ui.className("leads-teaas-1342", "mk")}
                                  data-native-key="leads-teaas-1342"
                                >
                                  {ui.text("leads-teaas-1343", "10")}
                                </span>
                              </div>
                            </td>
                          </tr>
                        )}
                        {ui.visible("leads-teaas-1344") && (
                          <tr
                            className={ui.className("leads-teaas-1344", " ")}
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
                            data-native-key="leads-teaas-1344"
                            onClick={(event) => ui.activate("leads-teaas-1344", event)}
                          >
                            <td
                              className={ui.className("leads-teaas-1345", "sno")}
                              aria-label={"S.No"}
                              data-native-key="leads-teaas-1345"
                            ></td>
                            <td data-native-key="leads-teaas-1346">
                              <span
                                className={ui.className("leads-teaas-1347", "co v4lk")}
                                role={"link"}
                                tabIndex={"0"}
                                title={"Open the lead page"}
                                data-native-key="leads-teaas-1347"
                                onClick={(event) => ui.activate("leads-teaas-1347", event)}
                              >
                                {ui.text("leads-teaas-1348", "Deccan Alloys Pvt Ltd")}
                              </span>
                              <span
                                className={ui.className("leads-teaas-1349", "sub")}
                                data-native-key="leads-teaas-1349"
                              >
                                {ui.text("leads-teaas-1350", "Melting furnace × 2 · 4 t/hr · ")}
                                <span
                                  className={ui.className("leads-teaas-1351", "mono")}
                                  data-native-key="leads-teaas-1351"
                                >
                                  {ui.text("leads-teaas-1352", "L-0447")}
                                </span>
                              </span>
                            </td>
                            <td data-native-key="leads-teaas-1353">
                              {ui.text("leads-teaas-1354", "Cherlapally")}
                              <span
                                className={ui.className("leads-teaas-1355", "sub")}
                                data-native-key="leads-teaas-1355"
                              >
                                {ui.text("leads-teaas-1356", "Telangana")}
                              </span>
                            </td>
                            <td data-native-key="leads-teaas-1357">
                              {ui.text("leads-teaas-1358", "Aluminium & non-ferrous")}
                            </td>
                            <td data-native-key="leads-teaas-1359">
                              {ui.text("leads-teaas-1360", "K. Srinivas Rao")}
                              <span
                                className={ui.className("leads-teaas-1361", "sub")}
                                data-native-key="leads-teaas-1361"
                              >
                                {ui.text("leads-teaas-1362", "Plant Head")}
                              </span>
                              <div style={{ marginTop: "4px" }} data-native-key="leads-teaas-1363">
                                <a
                                  className={ui.className("leads-teaas-1364", "ico")}
                                  href={"tel:+919000020447"}
                                  title={"Call +91 90000 20447"}
                                  data-native-key="leads-teaas-1364"
                                  onClick={(event) => ui.activate("leads-teaas-1364", event)}
                                >
                                  <svg
                                    width={"16"}
                                    height={"16"}
                                    viewBox={"0 0 24 24"}
                                    fill={"none"}
                                    stroke={"currentColor"}
                                    strokeWidth={"1.8"}
                                    strokeLinecap={"round"}
                                    strokeLinejoin={"round"}
                                    data-native-key="leads-teaas-1365"
                                  >
                                    <path
                                      d={
                                        "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.6a2 2 0 0 1-.5 2.1L8 9.7a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.8.3 1.7.5 2.6.7a2 2 0 0 1 1.7 2z"
                                      }
                                      data-native-key="leads-teaas-1366"
                                    ></path>
                                  </svg>
                                </a>
                                <a
                                  className={ui.className("leads-teaas-1367", "ico wa")}
                                  href={
                                    "https://wa.me/919000020447?text=Hello%20K.%2C%20this%20is%20Sneha%20Verma%20from%20Clear%20Energy%20about%20LPG%20for%20Deccan%20Alloys%20Pvt%20Ltd."
                                  }
                                  title={"WhatsApp +91 90000 20447"}
                                  target={"_blank"}
                                  rel={"noopener"}
                                  data-native-key="leads-teaas-1367"
                                  onClick={(event) => ui.activate("leads-teaas-1367", event)}
                                >
                                  <svg
                                    width={"13"}
                                    height={"13"}
                                    viewBox={"0 0 24 24"}
                                    fill={"currentColor"}
                                    data-native-key="leads-teaas-1368"
                                  >
                                    <path
                                      d={
                                        "M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1l-.9 1.1c-.2.2-.3.2-.6.1-1.6-.8-2.9-2-3.9-3.7-.1-.3 0-.4.1-.6l.6-.8c.1-.2.1-.4 0-.6l-.9-2.1c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.1 1.1-1.1 2.7s1.2 3.2 1.3 3.4c.2.2 2.3 3.6 5.7 5 .8.3 1.4.5 1.9.7.8.2 1.5.2 2.1.1.6-.1 1.8-.8 2.1-1.5.3-.7.3-1.3.2-1.5-.1-.1-.3-.2-.7-.3zM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z"
                                      }
                                      data-native-key="leads-teaas-1369"
                                    ></path>
                                  </svg>
                                </a>
                              </div>
                            </td>
                            <td
                              className={ui.className("leads-teaas-1370", "nowrap")}
                              data-native-key="leads-teaas-1370"
                            >
                              {ui.text("leads-teaas-1371", "Furnace oil (FO)")}
                            </td>
                            <td
                              className={ui.className("leads-teaas-1372", "r num")}
                              data-native-key="leads-teaas-1372"
                            >
                              {ui.text("leads-teaas-1373", "16,000")}
                              <span
                                className={ui.className("leads-teaas-1374", "sub")}
                                data-native-key="leads-teaas-1374"
                              >
                                {ui.text("leads-teaas-1375", "27 L/hr")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-teaas-1376", "r num")}
                              data-native-key="leads-teaas-1376"
                            >
                              {ui.text("leads-teaas-1377", "20")}
                            </td>
                            <td
                              className={ui.className("leads-teaas-1378", "r num")}
                              data-native-key="leads-teaas-1378"
                            >
                              {ui.text("leads-teaas-1379", "9,600")}
                              <span
                                className={ui.className("leads-teaas-1380", "sub")}
                                data-native-key="leads-teaas-1380"
                              >
                                {ui.text("leads-teaas-1381", "16 kg/hr")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-teaas-1382", "r num")}
                              data-native-key="leads-teaas-1382"
                            >
                              {ui.text("leads-teaas-1383", "₹87,018")}
                              <span
                                className={ui.className("leads-teaas-1384", "sub")}
                                data-native-key="leads-teaas-1384"
                              >
                                {ui.text("leads-teaas-1385", "₹145/hr · 6.9%")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-teaas-1386", "r num")}
                              data-native-key="leads-teaas-1386"
                            >
                              <b data-native-key="leads-teaas-1387">{ui.text("leads-teaas-1388", "74")}</b>
                              <span
                                className={ui.className("leads-teaas-1389", "scorebar")}
                                data-native-key="leads-teaas-1389"
                              >
                                <i style={{ width: "74%" }} data-native-key="leads-teaas-1390"></i>
                              </span>
                              <br data-native-key="leads-teaas-1391" />
                              <span
                                className={ui.className("leads-teaas-1392", "pill hot")}
                                data-native-key="leads-teaas-1392"
                              >
                                {ui.text("leads-teaas-1393", "High")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-teaas-1394", "nowrap")}
                              data-native-key="leads-teaas-1394"
                            >
                              <span
                                className={ui.className("leads-teaas-1395", "pill stage")}
                                data-native-key="leads-teaas-1395"
                              >
                                {ui.text("leads-teaas-1396", "Negotiation")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-teaas-1397", "nowrap ")}
                              data-native-key="leads-teaas-1397"
                            >
                              {ui.text("leads-teaas-1398", "05-Dec-2026")}
                            </td>
                            <td data-native-key="leads-teaas-1399">
                              {ui.text("leads-teaas-1400", "Sneha Verma")}
                              <span
                                className={ui.className("leads-teaas-1401", "sub")}
                                data-native-key="leads-teaas-1401"
                              >
                                {ui.text("leads-teaas-1402", "Telangana")}
                              </span>
                            </td>
                            <td data-native-key="leads-teaas-1403">
                              <div
                                className={ui.className("leads-teaas-1404", "menu")}
                                data-native-key="leads-teaas-1404"
                              >
                                <span
                                  className={ui.className("leads-teaas-1405", "ico v4menu-b")}
                                  role={"button"}
                                  tabIndex={"0"}
                                  aria-haspopup={"menu"}
                                  title={"More actions"}
                                  data-native-key="leads-teaas-1405"
                                  onClick={(event) => ui.activate("leads-teaas-1405", event)}
                                >
                                  <svg
                                    width={"16"}
                                    height={"16"}
                                    viewBox={"0 0 24 24"}
                                    fill={"none"}
                                    stroke={"currentColor"}
                                    strokeWidth={"1.8"}
                                    strokeLinecap={"round"}
                                    strokeLinejoin={"round"}
                                    data-native-key="leads-teaas-1406"
                                  >
                                    <circle
                                      cx={"5"}
                                      cy={"12"}
                                      r={"1.6"}
                                      fill={"currentColor"}
                                      data-native-key="leads-teaas-1407"
                                    ></circle>
                                    <circle
                                      cx={"12"}
                                      cy={"12"}
                                      r={"1.6"}
                                      fill={"currentColor"}
                                      data-native-key="leads-teaas-1408"
                                    ></circle>
                                    <circle
                                      cx={"19"}
                                      cy={"12"}
                                      r={"1.6"}
                                      fill={"currentColor"}
                                      data-native-key="leads-teaas-1409"
                                    ></circle>
                                  </svg>
                                </span>
                                <div
                                  className={ui.className("leads-teaas-1410", "dropdown")}
                                  hidden={true}
                                  data-native-key="leads-teaas-1410"
                                >
                                  <div data-native-key="leads-teaas-1411">
                                    <svg
                                      width={"16"}
                                      height={"16"}
                                      viewBox={"0 0 24 24"}
                                      fill={"none"}
                                      stroke={"currentColor"}
                                      strokeWidth={"1.8"}
                                      strokeLinecap={"round"}
                                      strokeLinejoin={"round"}
                                      data-native-key="leads-teaas-1412"
                                    >
                                      <path
                                        d={"M4 20h4l10-10-4-4L4 16z"}
                                        data-native-key="leads-teaas-1413"
                                      ></path>
                                    </svg>
                                    {ui.text("leads-teaas-1414", " Edit lead")}
                                  </div>
                                  <div data-native-key="leads-teaas-1415">
                                    <svg
                                      width={"16"}
                                      height={"16"}
                                      viewBox={"0 0 24 24"}
                                      fill={"none"}
                                      stroke={"currentColor"}
                                      strokeWidth={"1.8"}
                                      strokeLinecap={"round"}
                                      strokeLinejoin={"round"}
                                      data-native-key="leads-teaas-1416"
                                    >
                                      <rect
                                        x={"3"}
                                        y={"3"}
                                        width={"18"}
                                        height={"18"}
                                        rx={"2"}
                                        data-native-key="leads-teaas-1417"
                                      ></rect>
                                      <path d={"M9 11l2 2 4-4"} data-native-key="leads-teaas-1418"></path>
                                    </svg>
                                    {ui.text("leads-teaas-1419", " Create follow-up task")}
                                  </div>
                                  <div
                                    className={ui.className("leads-teaas-1420", "pb-gen")}
                                    data-native-key="leads-teaas-1420"
                                  >
                                    <svg
                                      width={"16"}
                                      height={"16"}
                                      viewBox={"0 0 24 24"}
                                      fill={"none"}
                                      stroke={"currentColor"}
                                      strokeWidth={"1.8"}
                                      strokeLinecap={"round"}
                                      strokeLinejoin={"round"}
                                      data-native-key="leads-teaas-1421"
                                    >
                                      <path d={"M6 2h8l6 6v14H6z"} data-native-key="leads-teaas-1422"></path>
                                      <path
                                        d={"M14 2v6h6M9 13h6M9 17h6"}
                                        data-native-key="leads-teaas-1423"
                                      ></path>
                                    </svg>
                                    {ui.text("leads-teaas-1424", " Generate proposal")}
                                  </div>
                                  <div data-native-key="leads-teaas-1425">
                                    <svg
                                      width={"16"}
                                      height={"16"}
                                      viewBox={"0 0 24 24"}
                                      fill={"none"}
                                      stroke={"currentColor"}
                                      strokeWidth={"1.8"}
                                      strokeLinecap={"round"}
                                      strokeLinejoin={"round"}
                                      data-native-key="leads-teaas-1426"
                                    >
                                      <path
                                        d={"M12 3v12M6 11l6 6 6-6M4 21h16"}
                                        data-native-key="leads-teaas-1427"
                                      ></path>
                                    </svg>
                                    {ui.text("leads-teaas-1428", " Download estimate")}
                                  </div>
                                  <hr data-native-key="leads-teaas-1429" />
                                  <div
                                    className={ui.className("leads-teaas-1430", "danger")}
                                    data-native-key="leads-teaas-1430"
                                  >
                                    <svg
                                      width={"16"}
                                      height={"16"}
                                      viewBox={"0 0 24 24"}
                                      fill={"none"}
                                      stroke={"currentColor"}
                                      strokeWidth={"1.8"}
                                      strokeLinecap={"round"}
                                      strokeLinejoin={"round"}
                                      data-native-key="leads-teaas-1431"
                                    >
                                      <path
                                        d={"M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14"}
                                        data-native-key="leads-teaas-1432"
                                      ></path>
                                    </svg>
                                    {ui.text("leads-teaas-1433", " Move to trash")}
                                  </div>
                                </div>
                                <span
                                  className={ui.className("leads-teaas-1434", "mk")}
                                  data-native-key="leads-teaas-1434"
                                >
                                  {ui.text("leads-teaas-1435", "10")}
                                </span>
                              </div>
                            </td>
                          </tr>
                        )}
                        {ui.visible("leads-teaas-1436") && (
                          <tr
                            className={ui.className("leads-teaas-1436", " ")}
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
                            data-native-key="leads-teaas-1436"
                            onClick={(event) => ui.activate("leads-teaas-1436", event)}
                          >
                            <td
                              className={ui.className("leads-teaas-1437", "sno")}
                              aria-label={"S.No"}
                              data-native-key="leads-teaas-1437"
                            ></td>
                            <td data-native-key="leads-teaas-1438">
                              <span
                                className={ui.className("leads-teaas-1439", "co v4lk")}
                                role={"link"}
                                tabIndex={"0"}
                                title={"Open the lead page"}
                                data-native-key="leads-teaas-1439"
                                onClick={(event) => ui.activate("leads-teaas-1439", event)}
                              >
                                {ui.text("leads-teaas-1440", "Venus Polymers")}
                              </span>
                              <span
                                className={ui.className("leads-teaas-1441", "sub")}
                                data-native-key="leads-teaas-1441"
                              >
                                {ui.text("leads-teaas-1442", "Thermic fluid heater · ")}
                                <span
                                  className={ui.className("leads-teaas-1443", "mono")}
                                  data-native-key="leads-teaas-1443"
                                >
                                  {ui.text("leads-teaas-1444", "L-0207")}
                                </span>
                              </span>
                            </td>
                            <td data-native-key="leads-teaas-1445">
                              {ui.text("leads-teaas-1446", "Cherlapally")}
                              <span
                                className={ui.className("leads-teaas-1447", "sub")}
                                data-native-key="leads-teaas-1447"
                              >
                                {ui.text("leads-teaas-1448", "Telangana")}
                              </span>
                            </td>
                            <td data-native-key="leads-teaas-1449">
                              {ui.text("leads-teaas-1450", "Plastics & PVC")}
                            </td>
                            <td data-native-key="leads-teaas-1451">
                              {ui.text("leads-teaas-1452", "Imran")}
                              <span
                                className={ui.className("leads-teaas-1453", "sub")}
                                data-native-key="leads-teaas-1453"
                              >
                                {ui.text("leads-teaas-1454", "Plant Manager")}
                              </span>
                              <div style={{ marginTop: "4px" }} data-native-key="leads-teaas-1455">
                                <a
                                  className={ui.className("leads-teaas-1456", "ico")}
                                  href={"tel:+919000020207"}
                                  title={"Call +91 90000 20207"}
                                  data-native-key="leads-teaas-1456"
                                  onClick={(event) => ui.activate("leads-teaas-1456", event)}
                                >
                                  <svg
                                    width={"16"}
                                    height={"16"}
                                    viewBox={"0 0 24 24"}
                                    fill={"none"}
                                    stroke={"currentColor"}
                                    strokeWidth={"1.8"}
                                    strokeLinecap={"round"}
                                    strokeLinejoin={"round"}
                                    data-native-key="leads-teaas-1457"
                                  >
                                    <path
                                      d={
                                        "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.6a2 2 0 0 1-.5 2.1L8 9.7a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.8.3 1.7.5 2.6.7a2 2 0 0 1 1.7 2z"
                                      }
                                      data-native-key="leads-teaas-1458"
                                    ></path>
                                  </svg>
                                </a>
                                <a
                                  className={ui.className("leads-teaas-1459", "ico wa")}
                                  href={
                                    "https://wa.me/919000020207?text=Hello%20Imran%2C%20this%20is%20Sneha%20Verma%20from%20Clear%20Energy%20about%20LPG%20for%20Venus%20Polymers."
                                  }
                                  title={"WhatsApp +91 90000 20207"}
                                  target={"_blank"}
                                  rel={"noopener"}
                                  data-native-key="leads-teaas-1459"
                                  onClick={(event) => ui.activate("leads-teaas-1459", event)}
                                >
                                  <svg
                                    width={"13"}
                                    height={"13"}
                                    viewBox={"0 0 24 24"}
                                    fill={"currentColor"}
                                    data-native-key="leads-teaas-1460"
                                  >
                                    <path
                                      d={
                                        "M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1l-.9 1.1c-.2.2-.3.2-.6.1-1.6-.8-2.9-2-3.9-3.7-.1-.3 0-.4.1-.6l.6-.8c.1-.2.1-.4 0-.6l-.9-2.1c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.1 1.1-1.1 2.7s1.2 3.2 1.3 3.4c.2.2 2.3 3.6 5.7 5 .8.3 1.4.5 1.9.7.8.2 1.5.2 2.1.1.6-.1 1.8-.8 2.1-1.5.3-.7.3-1.3.2-1.5-.1-.1-.3-.2-.7-.3zM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z"
                                      }
                                      data-native-key="leads-teaas-1461"
                                    ></path>
                                  </svg>
                                </a>
                              </div>
                            </td>
                            <td
                              className={ui.className("leads-teaas-1462", "nowrap")}
                              data-native-key="leads-teaas-1462"
                            >
                              {ui.text("leads-teaas-1463", "Light diesel oil (LDO)")}
                            </td>
                            <td
                              className={ui.className("leads-teaas-1464", "r num")}
                              data-native-key="leads-teaas-1464"
                            >
                              {ui.text("leads-teaas-1465", "11,000")}
                              <span
                                className={ui.className("leads-teaas-1466", "sub")}
                                data-native-key="leads-teaas-1466"
                              >
                                {ui.text("leads-teaas-1467", "18 L/hr")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-teaas-1468", "r num")}
                              data-native-key="leads-teaas-1468"
                            >
                              {ui.text("leads-teaas-1469", "20")}
                            </td>
                            <td
                              className={ui.className("leads-teaas-1470", "r num")}
                              data-native-key="leads-teaas-1470"
                            >
                              {ui.text("leads-teaas-1471", "7,480")}
                              <span
                                className={ui.className("leads-teaas-1472", "sub")}
                                data-native-key="leads-teaas-1472"
                              >
                                {ui.text("leads-teaas-1473", "12 kg/hr")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-teaas-1474", "r num")}
                              data-native-key="leads-teaas-1474"
                            >
                              {ui.text("leads-teaas-1475", "₹3,27,197")}
                              <span
                                className={ui.className("leads-teaas-1476", "sub")}
                                data-native-key="leads-teaas-1476"
                              >
                                {ui.text("leads-teaas-1477", "₹545/hr · 26.5%")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-teaas-1478", "r num")}
                              data-native-key="leads-teaas-1478"
                            >
                              <b data-native-key="leads-teaas-1479">{ui.text("leads-teaas-1480", "73")}</b>
                              <span
                                className={ui.className("leads-teaas-1481", "scorebar")}
                                data-native-key="leads-teaas-1481"
                              >
                                <i style={{ width: "73%" }} data-native-key="leads-teaas-1482"></i>
                              </span>
                              <br data-native-key="leads-teaas-1483" />
                              <span
                                className={ui.className("leads-teaas-1484", "pill hot")}
                                data-native-key="leads-teaas-1484"
                              >
                                {ui.text("leads-teaas-1485", "High")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-teaas-1486", "nowrap")}
                              data-native-key="leads-teaas-1486"
                            >
                              <span
                                className={ui.className("leads-teaas-1487", "pill stage")}
                                data-native-key="leads-teaas-1487"
                              >
                                {ui.text("leads-teaas-1488", "Site Survey")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-teaas-1489", "nowrap ")}
                              data-native-key="leads-teaas-1489"
                            >
                              {ui.text("leads-teaas-1490", "08-Dec-2026")}
                            </td>
                            <td data-native-key="leads-teaas-1491">
                              {ui.text("leads-teaas-1492", "Akshay")}
                              <span
                                className={ui.className("leads-teaas-1493", "sub")}
                                data-native-key="leads-teaas-1493"
                              >
                                {ui.text("leads-teaas-1494", "Telangana")}
                              </span>
                            </td>
                            <td data-native-key="leads-teaas-1495">
                              <div
                                className={ui.className("leads-teaas-1496", "menu")}
                                data-native-key="leads-teaas-1496"
                              >
                                <span
                                  className={ui.className("leads-teaas-1497", "ico v4menu-b")}
                                  role={"button"}
                                  tabIndex={"0"}
                                  aria-haspopup={"menu"}
                                  title={"More actions"}
                                  data-native-key="leads-teaas-1497"
                                  onClick={(event) => ui.activate("leads-teaas-1497", event)}
                                >
                                  <svg
                                    width={"16"}
                                    height={"16"}
                                    viewBox={"0 0 24 24"}
                                    fill={"none"}
                                    stroke={"currentColor"}
                                    strokeWidth={"1.8"}
                                    strokeLinecap={"round"}
                                    strokeLinejoin={"round"}
                                    data-native-key="leads-teaas-1498"
                                  >
                                    <circle
                                      cx={"5"}
                                      cy={"12"}
                                      r={"1.6"}
                                      fill={"currentColor"}
                                      data-native-key="leads-teaas-1499"
                                    ></circle>
                                    <circle
                                      cx={"12"}
                                      cy={"12"}
                                      r={"1.6"}
                                      fill={"currentColor"}
                                      data-native-key="leads-teaas-1500"
                                    ></circle>
                                    <circle
                                      cx={"19"}
                                      cy={"12"}
                                      r={"1.6"}
                                      fill={"currentColor"}
                                      data-native-key="leads-teaas-1501"
                                    ></circle>
                                  </svg>
                                </span>
                                <div
                                  className={ui.className("leads-teaas-1502", "dropdown")}
                                  hidden={true}
                                  data-native-key="leads-teaas-1502"
                                >
                                  <div data-native-key="leads-teaas-1503">
                                    <svg
                                      width={"16"}
                                      height={"16"}
                                      viewBox={"0 0 24 24"}
                                      fill={"none"}
                                      stroke={"currentColor"}
                                      strokeWidth={"1.8"}
                                      strokeLinecap={"round"}
                                      strokeLinejoin={"round"}
                                      data-native-key="leads-teaas-1504"
                                    >
                                      <path
                                        d={"M4 20h4l10-10-4-4L4 16z"}
                                        data-native-key="leads-teaas-1505"
                                      ></path>
                                    </svg>
                                    {ui.text("leads-teaas-1506", " Edit lead")}
                                  </div>
                                  <div data-native-key="leads-teaas-1507">
                                    <svg
                                      width={"16"}
                                      height={"16"}
                                      viewBox={"0 0 24 24"}
                                      fill={"none"}
                                      stroke={"currentColor"}
                                      strokeWidth={"1.8"}
                                      strokeLinecap={"round"}
                                      strokeLinejoin={"round"}
                                      data-native-key="leads-teaas-1508"
                                    >
                                      <rect
                                        x={"3"}
                                        y={"3"}
                                        width={"18"}
                                        height={"18"}
                                        rx={"2"}
                                        data-native-key="leads-teaas-1509"
                                      ></rect>
                                      <path d={"M9 11l2 2 4-4"} data-native-key="leads-teaas-1510"></path>
                                    </svg>
                                    {ui.text("leads-teaas-1511", " Create follow-up task")}
                                  </div>
                                  <div
                                    className={ui.className("leads-teaas-1512", "pb-gen")}
                                    data-native-key="leads-teaas-1512"
                                  >
                                    <svg
                                      width={"16"}
                                      height={"16"}
                                      viewBox={"0 0 24 24"}
                                      fill={"none"}
                                      stroke={"currentColor"}
                                      strokeWidth={"1.8"}
                                      strokeLinecap={"round"}
                                      strokeLinejoin={"round"}
                                      data-native-key="leads-teaas-1513"
                                    >
                                      <path d={"M6 2h8l6 6v14H6z"} data-native-key="leads-teaas-1514"></path>
                                      <path
                                        d={"M14 2v6h6M9 13h6M9 17h6"}
                                        data-native-key="leads-teaas-1515"
                                      ></path>
                                    </svg>
                                    {ui.text("leads-teaas-1516", " Generate proposal")}
                                  </div>
                                  <div data-native-key="leads-teaas-1517">
                                    <svg
                                      width={"16"}
                                      height={"16"}
                                      viewBox={"0 0 24 24"}
                                      fill={"none"}
                                      stroke={"currentColor"}
                                      strokeWidth={"1.8"}
                                      strokeLinecap={"round"}
                                      strokeLinejoin={"round"}
                                      data-native-key="leads-teaas-1518"
                                    >
                                      <path
                                        d={"M12 3v12M6 11l6 6 6-6M4 21h16"}
                                        data-native-key="leads-teaas-1519"
                                      ></path>
                                    </svg>
                                    {ui.text("leads-teaas-1520", " Download estimate")}
                                  </div>
                                  <hr data-native-key="leads-teaas-1521" />
                                  <div
                                    className={ui.className("leads-teaas-1522", "danger")}
                                    data-native-key="leads-teaas-1522"
                                  >
                                    <svg
                                      width={"16"}
                                      height={"16"}
                                      viewBox={"0 0 24 24"}
                                      fill={"none"}
                                      stroke={"currentColor"}
                                      strokeWidth={"1.8"}
                                      strokeLinecap={"round"}
                                      strokeLinejoin={"round"}
                                      data-native-key="leads-teaas-1523"
                                    >
                                      <path
                                        d={"M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14"}
                                        data-native-key="leads-teaas-1524"
                                      ></path>
                                    </svg>
                                    {ui.text("leads-teaas-1525", " Move to trash")}
                                  </div>
                                </div>
                                <span
                                  className={ui.className("leads-teaas-1526", "mk")}
                                  data-native-key="leads-teaas-1526"
                                >
                                  {ui.text("leads-teaas-1527", "10")}
                                </span>
                              </div>
                            </td>
                          </tr>
                        )}
                        {ui.visible("leads-teaas-1528") && (
                          <tr
                            className={ui.className("leads-teaas-1528", " ")}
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
                            data-native-key="leads-teaas-1528"
                            onClick={(event) => ui.activate("leads-teaas-1528", event)}
                          >
                            <td
                              className={ui.className("leads-teaas-1529", "sno")}
                              aria-label={"S.No"}
                              data-native-key="leads-teaas-1529"
                            ></td>
                            <td data-native-key="leads-teaas-1530">
                              <span
                                className={ui.className("leads-teaas-1531", "co v4lk")}
                                role={"link"}
                                tabIndex={"0"}
                                title={"Open the lead page"}
                                data-native-key="leads-teaas-1531"
                                onClick={(event) => ui.activate("leads-teaas-1531", event)}
                              >
                                {ui.text("leads-teaas-1532", "Kakatiya Foods")}
                              </span>
                              <span
                                className={ui.className("leads-teaas-1533", "sub")}
                                data-native-key="leads-teaas-1533"
                              >
                                {ui.text("leads-teaas-1534", "Fryer · steam boiler · ")}
                                <span
                                  className={ui.className("leads-teaas-1535", "mono")}
                                  data-native-key="leads-teaas-1535"
                                >
                                  {ui.text("leads-teaas-1536", "L-0198")}
                                </span>
                              </span>
                            </td>
                            <td data-native-key="leads-teaas-1537">
                              {ui.text("leads-teaas-1538", "Nacharam")}
                              <span
                                className={ui.className("leads-teaas-1539", "sub")}
                                data-native-key="leads-teaas-1539"
                              >
                                {ui.text("leads-teaas-1540", "Telangana")}
                              </span>
                            </td>
                            <td data-native-key="leads-teaas-1541">
                              {ui.text("leads-teaas-1542", "Food processing")}
                            </td>
                            <td data-native-key="leads-teaas-1543">
                              {ui.text("leads-teaas-1544", "Suresh")}
                              <span
                                className={ui.className("leads-teaas-1545", "sub")}
                                data-native-key="leads-teaas-1545"
                              >
                                {ui.text("leads-teaas-1546", "Owner")}
                              </span>
                              <div style={{ marginTop: "4px" }} data-native-key="leads-teaas-1547">
                                <a
                                  className={ui.className("leads-teaas-1548", "ico")}
                                  href={"tel:+919000020198"}
                                  title={"Call +91 90000 20198"}
                                  data-native-key="leads-teaas-1548"
                                  onClick={(event) => ui.activate("leads-teaas-1548", event)}
                                >
                                  <svg
                                    width={"16"}
                                    height={"16"}
                                    viewBox={"0 0 24 24"}
                                    fill={"none"}
                                    stroke={"currentColor"}
                                    strokeWidth={"1.8"}
                                    strokeLinecap={"round"}
                                    strokeLinejoin={"round"}
                                    data-native-key="leads-teaas-1549"
                                  >
                                    <path
                                      d={
                                        "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.6a2 2 0 0 1-.5 2.1L8 9.7a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.8.3 1.7.5 2.6.7a2 2 0 0 1 1.7 2z"
                                      }
                                      data-native-key="leads-teaas-1550"
                                    ></path>
                                  </svg>
                                </a>
                                <a
                                  className={ui.className("leads-teaas-1551", "ico wa")}
                                  href={
                                    "https://wa.me/919000020198?text=Hello%20Suresh%2C%20this%20is%20Sneha%20Verma%20from%20Clear%20Energy%20about%20LPG%20for%20Kakatiya%20Foods."
                                  }
                                  title={"WhatsApp +91 90000 20198"}
                                  target={"_blank"}
                                  rel={"noopener"}
                                  data-native-key="leads-teaas-1551"
                                  onClick={(event) => ui.activate("leads-teaas-1551", event)}
                                >
                                  <svg
                                    width={"13"}
                                    height={"13"}
                                    viewBox={"0 0 24 24"}
                                    fill={"currentColor"}
                                    data-native-key="leads-teaas-1552"
                                  >
                                    <path
                                      d={
                                        "M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1l-.9 1.1c-.2.2-.3.2-.6.1-1.6-.8-2.9-2-3.9-3.7-.1-.3 0-.4.1-.6l.6-.8c.1-.2.1-.4 0-.6l-.9-2.1c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.1 1.1-1.1 2.7s1.2 3.2 1.3 3.4c.2.2 2.3 3.6 5.7 5 .8.3 1.4.5 1.9.7.8.2 1.5.2 2.1.1.6-.1 1.8-.8 2.1-1.5.3-.7.3-1.3.2-1.5-.1-.1-.3-.2-.7-.3zM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z"
                                      }
                                      data-native-key="leads-teaas-1553"
                                    ></path>
                                  </svg>
                                </a>
                              </div>
                            </td>
                            <td
                              className={ui.className("leads-teaas-1554", "nowrap")}
                              data-native-key="leads-teaas-1554"
                            >
                              {ui.text("leads-teaas-1555", "HSD / diesel")}
                            </td>
                            <td
                              className={ui.className("leads-teaas-1556", "r num")}
                              data-native-key="leads-teaas-1556"
                            >
                              {ui.text("leads-teaas-1557", "9,000")}
                              <span
                                className={ui.className("leads-teaas-1558", "sub")}
                                data-native-key="leads-teaas-1558"
                              >
                                {ui.text("leads-teaas-1559", "25 L/hr")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-teaas-1560", "r num")}
                              data-native-key="leads-teaas-1560"
                            >
                              {ui.text("leads-teaas-1561", "12")}
                            </td>
                            <td
                              className={ui.className("leads-teaas-1562", "r num")}
                              data-native-key="leads-teaas-1562"
                            >
                              {ui.text("leads-teaas-1563", "5,850")}
                              <span
                                className={ui.className("leads-teaas-1564", "sub")}
                                data-native-key="leads-teaas-1564"
                              >
                                {ui.text("leads-teaas-1565", "16 kg/hr")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-teaas-1566", "r num")}
                              data-native-key="leads-teaas-1566"
                            >
                              {ui.text("leads-teaas-1567", "₹1,79,375")}
                              <span
                                className={ui.className("leads-teaas-1568", "sub")}
                                data-native-key="leads-teaas-1568"
                              >
                                {ui.text("leads-teaas-1569", "₹498/hr · 20.1%")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-teaas-1570", "r num")}
                              data-native-key="leads-teaas-1570"
                            >
                              <b data-native-key="leads-teaas-1571">{ui.text("leads-teaas-1572", "71")}</b>
                              <span
                                className={ui.className("leads-teaas-1573", "scorebar")}
                                data-native-key="leads-teaas-1573"
                              >
                                <i style={{ width: "71%" }} data-native-key="leads-teaas-1574"></i>
                              </span>
                              <br data-native-key="leads-teaas-1575" />
                              <span
                                className={ui.className("leads-teaas-1576", "pill hot")}
                                data-native-key="leads-teaas-1576"
                              >
                                {ui.text("leads-teaas-1577", "High")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-teaas-1578", "nowrap")}
                              data-native-key="leads-teaas-1578"
                            >
                              <span
                                className={ui.className("leads-teaas-1579", "pill stage")}
                                data-native-key="leads-teaas-1579"
                              >
                                {ui.text("leads-teaas-1580", "Proposal Sent")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-teaas-1581", "nowrap due-today")}
                              data-native-key="leads-teaas-1581"
                            >
                              {ui.text("leads-teaas-1582", "03-Dec-2026")}
                              <span
                                className={ui.className("leads-teaas-1583", "sub")}
                                data-native-key="leads-teaas-1583"
                              >
                                {ui.text("leads-teaas-1584", "today")}
                              </span>
                            </td>
                            <td data-native-key="leads-teaas-1585">
                              {ui.text("leads-teaas-1586", "Ravi Kumar")}
                              <span
                                className={ui.className("leads-teaas-1587", "sub")}
                                data-native-key="leads-teaas-1587"
                              >
                                {ui.text("leads-teaas-1588", "Telangana")}
                              </span>
                            </td>
                            <td data-native-key="leads-teaas-1589">
                              <div
                                className={ui.className("leads-teaas-1590", "menu")}
                                data-native-key="leads-teaas-1590"
                              >
                                <span
                                  className={ui.className("leads-teaas-1591", "ico v4menu-b")}
                                  role={"button"}
                                  tabIndex={"0"}
                                  aria-haspopup={"menu"}
                                  title={"More actions"}
                                  data-native-key="leads-teaas-1591"
                                  onClick={(event) => ui.activate("leads-teaas-1591", event)}
                                >
                                  <svg
                                    width={"16"}
                                    height={"16"}
                                    viewBox={"0 0 24 24"}
                                    fill={"none"}
                                    stroke={"currentColor"}
                                    strokeWidth={"1.8"}
                                    strokeLinecap={"round"}
                                    strokeLinejoin={"round"}
                                    data-native-key="leads-teaas-1592"
                                  >
                                    <circle
                                      cx={"5"}
                                      cy={"12"}
                                      r={"1.6"}
                                      fill={"currentColor"}
                                      data-native-key="leads-teaas-1593"
                                    ></circle>
                                    <circle
                                      cx={"12"}
                                      cy={"12"}
                                      r={"1.6"}
                                      fill={"currentColor"}
                                      data-native-key="leads-teaas-1594"
                                    ></circle>
                                    <circle
                                      cx={"19"}
                                      cy={"12"}
                                      r={"1.6"}
                                      fill={"currentColor"}
                                      data-native-key="leads-teaas-1595"
                                    ></circle>
                                  </svg>
                                </span>
                                <div
                                  className={ui.className("leads-teaas-1596", "dropdown")}
                                  hidden={true}
                                  data-native-key="leads-teaas-1596"
                                >
                                  <div data-native-key="leads-teaas-1597">
                                    <svg
                                      width={"16"}
                                      height={"16"}
                                      viewBox={"0 0 24 24"}
                                      fill={"none"}
                                      stroke={"currentColor"}
                                      strokeWidth={"1.8"}
                                      strokeLinecap={"round"}
                                      strokeLinejoin={"round"}
                                      data-native-key="leads-teaas-1598"
                                    >
                                      <path
                                        d={"M4 20h4l10-10-4-4L4 16z"}
                                        data-native-key="leads-teaas-1599"
                                      ></path>
                                    </svg>
                                    {ui.text("leads-teaas-1600", " Edit lead")}
                                  </div>
                                  <div data-native-key="leads-teaas-1601">
                                    <svg
                                      width={"16"}
                                      height={"16"}
                                      viewBox={"0 0 24 24"}
                                      fill={"none"}
                                      stroke={"currentColor"}
                                      strokeWidth={"1.8"}
                                      strokeLinecap={"round"}
                                      strokeLinejoin={"round"}
                                      data-native-key="leads-teaas-1602"
                                    >
                                      <rect
                                        x={"3"}
                                        y={"3"}
                                        width={"18"}
                                        height={"18"}
                                        rx={"2"}
                                        data-native-key="leads-teaas-1603"
                                      ></rect>
                                      <path d={"M9 11l2 2 4-4"} data-native-key="leads-teaas-1604"></path>
                                    </svg>
                                    {ui.text("leads-teaas-1605", " Create follow-up task")}
                                  </div>
                                  <div
                                    className={ui.className("leads-teaas-1606", "pb-gen")}
                                    data-native-key="leads-teaas-1606"
                                  >
                                    <svg
                                      width={"16"}
                                      height={"16"}
                                      viewBox={"0 0 24 24"}
                                      fill={"none"}
                                      stroke={"currentColor"}
                                      strokeWidth={"1.8"}
                                      strokeLinecap={"round"}
                                      strokeLinejoin={"round"}
                                      data-native-key="leads-teaas-1607"
                                    >
                                      <path d={"M6 2h8l6 6v14H6z"} data-native-key="leads-teaas-1608"></path>
                                      <path
                                        d={"M14 2v6h6M9 13h6M9 17h6"}
                                        data-native-key="leads-teaas-1609"
                                      ></path>
                                    </svg>
                                    {ui.text("leads-teaas-1610", " Generate proposal")}
                                  </div>
                                  <div data-native-key="leads-teaas-1611">
                                    <svg
                                      width={"16"}
                                      height={"16"}
                                      viewBox={"0 0 24 24"}
                                      fill={"none"}
                                      stroke={"currentColor"}
                                      strokeWidth={"1.8"}
                                      strokeLinecap={"round"}
                                      strokeLinejoin={"round"}
                                      data-native-key="leads-teaas-1612"
                                    >
                                      <path
                                        d={"M12 3v12M6 11l6 6 6-6M4 21h16"}
                                        data-native-key="leads-teaas-1613"
                                      ></path>
                                    </svg>
                                    {ui.text("leads-teaas-1614", " Download estimate")}
                                  </div>
                                  <hr data-native-key="leads-teaas-1615" />
                                  <div
                                    className={ui.className("leads-teaas-1616", "danger")}
                                    data-native-key="leads-teaas-1616"
                                  >
                                    <svg
                                      width={"16"}
                                      height={"16"}
                                      viewBox={"0 0 24 24"}
                                      fill={"none"}
                                      stroke={"currentColor"}
                                      strokeWidth={"1.8"}
                                      strokeLinecap={"round"}
                                      strokeLinejoin={"round"}
                                      data-native-key="leads-teaas-1617"
                                    >
                                      <path
                                        d={"M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14"}
                                        data-native-key="leads-teaas-1618"
                                      ></path>
                                    </svg>
                                    {ui.text("leads-teaas-1619", " Move to trash")}
                                  </div>
                                </div>
                                <span
                                  className={ui.className("leads-teaas-1620", "mk")}
                                  data-native-key="leads-teaas-1620"
                                >
                                  {ui.text("leads-teaas-1621", "10")}
                                </span>
                              </div>
                            </td>
                          </tr>
                        )}
                        {ui.visible("leads-teaas-1622") && (
                          <tr
                            className={ui.className("leads-teaas-1622", " ")}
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
                            data-native-key="leads-teaas-1622"
                            onClick={(event) => ui.activate("leads-teaas-1622", event)}
                          >
                            <td
                              className={ui.className("leads-teaas-1623", "sno")}
                              aria-label={"S.No"}
                              data-native-key="leads-teaas-1623"
                            ></td>
                            <td data-native-key="leads-teaas-1624">
                              <span
                                className={ui.className("leads-teaas-1625", "co v4lk")}
                                role={"link"}
                                tabIndex={"0"}
                                title={"Open the lead page"}
                                data-native-key="leads-teaas-1625"
                                onClick={(event) => ui.activate("leads-teaas-1625", event)}
                              >
                                {ui.text("leads-teaas-1626", "Sri Venkateswara Industries")}
                              </span>
                              <span
                                className={ui.className("leads-teaas-1627", "sub")}
                                data-native-key="leads-teaas-1627"
                              >
                                {ui.text("leads-teaas-1628", "Thermic fluid heater · 8 lakh kcal/hr · ")}
                                <span
                                  className={ui.className("leads-teaas-1629", "mono")}
                                  data-native-key="leads-teaas-1629"
                                >
                                  {ui.text("leads-teaas-1630", "L-0214")}
                                </span>
                              </span>
                            </td>
                            <td data-native-key="leads-teaas-1631">
                              {ui.text("leads-teaas-1632", "Pashamylaram")}
                              <span
                                className={ui.className("leads-teaas-1633", "sub")}
                                data-native-key="leads-teaas-1633"
                              >
                                {ui.text("leads-teaas-1634", "Telangana")}
                              </span>
                            </td>
                            <td data-native-key="leads-teaas-1635">
                              {ui.text("leads-teaas-1636", "Chemicals, dyes & paints")}
                            </td>
                            <td data-native-key="leads-teaas-1637">
                              {ui.text("leads-teaas-1638", "Venkat")}
                              <span
                                className={ui.className("leads-teaas-1639", "sub")}
                                data-native-key="leads-teaas-1639"
                              >
                                {ui.text("leads-teaas-1640", "Director")}
                              </span>
                              <div style={{ marginTop: "4px" }} data-native-key="leads-teaas-1641">
                                <a
                                  className={ui.className("leads-teaas-1642", "ico")}
                                  href={"tel:+919000020214"}
                                  title={"Call +91 90000 20214"}
                                  data-native-key="leads-teaas-1642"
                                  onClick={(event) => ui.activate("leads-teaas-1642", event)}
                                >
                                  <svg
                                    width={"16"}
                                    height={"16"}
                                    viewBox={"0 0 24 24"}
                                    fill={"none"}
                                    stroke={"currentColor"}
                                    strokeWidth={"1.8"}
                                    strokeLinecap={"round"}
                                    strokeLinejoin={"round"}
                                    data-native-key="leads-teaas-1643"
                                  >
                                    <path
                                      d={
                                        "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.6a2 2 0 0 1-.5 2.1L8 9.7a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.8.3 1.7.5 2.6.7a2 2 0 0 1 1.7 2z"
                                      }
                                      data-native-key="leads-teaas-1644"
                                    ></path>
                                  </svg>
                                </a>
                                <a
                                  className={ui.className("leads-teaas-1645", "ico wa")}
                                  href={
                                    "https://wa.me/919000020214?text=Hello%20Venkat%2C%20this%20is%20Sneha%20Verma%20from%20Clear%20Energy%20about%20LPG%20for%20Sri%20Venkateswara%20Industries."
                                  }
                                  title={"WhatsApp +91 90000 20214"}
                                  target={"_blank"}
                                  rel={"noopener"}
                                  data-native-key="leads-teaas-1645"
                                  onClick={(event) => ui.activate("leads-teaas-1645", event)}
                                >
                                  <svg
                                    width={"13"}
                                    height={"13"}
                                    viewBox={"0 0 24 24"}
                                    fill={"currentColor"}
                                    data-native-key="leads-teaas-1646"
                                  >
                                    <path
                                      d={
                                        "M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1l-.9 1.1c-.2.2-.3.2-.6.1-1.6-.8-2.9-2-3.9-3.7-.1-.3 0-.4.1-.6l.6-.8c.1-.2.1-.4 0-.6l-.9-2.1c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.1 1.1-1.1 2.7s1.2 3.2 1.3 3.4c.2.2 2.3 3.6 5.7 5 .8.3 1.4.5 1.9.7.8.2 1.5.2 2.1.1.6-.1 1.8-.8 2.1-1.5.3-.7.3-1.3.2-1.5-.1-.1-.3-.2-.7-.3zM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z"
                                      }
                                      data-native-key="leads-teaas-1647"
                                    ></path>
                                  </svg>
                                </a>
                              </div>
                            </td>
                            <td
                              className={ui.className("leads-teaas-1648", "nowrap")}
                              data-native-key="leads-teaas-1648"
                            >
                              {ui.text("leads-teaas-1649", "Furnace oil (FO)")}
                            </td>
                            <td
                              className={ui.className("leads-teaas-1650", "r num")}
                              data-native-key="leads-teaas-1650"
                            >
                              {ui.text("leads-teaas-1651", "22,000")}
                              <span
                                className={ui.className("leads-teaas-1652", "sub")}
                                data-native-key="leads-teaas-1652"
                              >
                                {ui.text("leads-teaas-1653", "31 L/hr")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-teaas-1654", "r num")}
                              data-native-key="leads-teaas-1654"
                            >
                              {ui.text("leads-teaas-1655", "24")}
                            </td>
                            <td
                              className={ui.className("leads-teaas-1656", "r num")}
                              data-native-key="leads-teaas-1656"
                            >
                              {ui.text("leads-teaas-1657", "13,200")}
                              <span
                                className={ui.className("leads-teaas-1658", "sub")}
                                data-native-key="leads-teaas-1658"
                              >
                                {ui.text("leads-teaas-1659", "18 kg/hr")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-teaas-1660", "r num")}
                              data-native-key="leads-teaas-1660"
                            >
                              {ui.text("leads-teaas-1661", "₹1,19,649")}
                              <span
                                className={ui.className("leads-teaas-1662", "sub")}
                                data-native-key="leads-teaas-1662"
                              >
                                {ui.text("leads-teaas-1663", "₹166/hr · 6.9%")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-teaas-1664", "r num")}
                              data-native-key="leads-teaas-1664"
                            >
                              <b data-native-key="leads-teaas-1665">{ui.text("leads-teaas-1666", "68")}</b>
                              <span
                                className={ui.className("leads-teaas-1667", "scorebar")}
                                data-native-key="leads-teaas-1667"
                              >
                                <i style={{ width: "68%" }} data-native-key="leads-teaas-1668"></i>
                              </span>
                              <br data-native-key="leads-teaas-1669" />
                              <span
                                className={ui.className("leads-teaas-1670", "pill warm")}
                                data-native-key="leads-teaas-1670"
                              >
                                {ui.text("leads-teaas-1671", "Medium")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-teaas-1672", "nowrap")}
                              data-native-key="leads-teaas-1672"
                            >
                              <span
                                className={ui.className("leads-teaas-1673", "pill stage")}
                                data-native-key="leads-teaas-1673"
                              >
                                {ui.text("leads-teaas-1674", "Site Survey")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-teaas-1675", "nowrap ")}
                              data-native-key="leads-teaas-1675"
                            >
                              {ui.text("leads-teaas-1676", "06-Dec-2026")}
                            </td>
                            <td data-native-key="leads-teaas-1677">
                              {ui.text("leads-teaas-1678", "Anil")}
                              <span
                                className={ui.className("leads-teaas-1679", "sub")}
                                data-native-key="leads-teaas-1679"
                              >
                                {ui.text("leads-teaas-1680", "Telangana")}
                              </span>
                            </td>
                            <td data-native-key="leads-teaas-1681">
                              <div
                                className={ui.className("leads-teaas-1682", "menu")}
                                data-native-key="leads-teaas-1682"
                              >
                                <span
                                  className={ui.className("leads-teaas-1683", "ico v4menu-b")}
                                  role={"button"}
                                  tabIndex={"0"}
                                  aria-haspopup={"menu"}
                                  title={"More actions"}
                                  data-native-key="leads-teaas-1683"
                                  onClick={(event) => ui.activate("leads-teaas-1683", event)}
                                >
                                  <svg
                                    width={"16"}
                                    height={"16"}
                                    viewBox={"0 0 24 24"}
                                    fill={"none"}
                                    stroke={"currentColor"}
                                    strokeWidth={"1.8"}
                                    strokeLinecap={"round"}
                                    strokeLinejoin={"round"}
                                    data-native-key="leads-teaas-1684"
                                  >
                                    <circle
                                      cx={"5"}
                                      cy={"12"}
                                      r={"1.6"}
                                      fill={"currentColor"}
                                      data-native-key="leads-teaas-1685"
                                    ></circle>
                                    <circle
                                      cx={"12"}
                                      cy={"12"}
                                      r={"1.6"}
                                      fill={"currentColor"}
                                      data-native-key="leads-teaas-1686"
                                    ></circle>
                                    <circle
                                      cx={"19"}
                                      cy={"12"}
                                      r={"1.6"}
                                      fill={"currentColor"}
                                      data-native-key="leads-teaas-1687"
                                    ></circle>
                                  </svg>
                                </span>
                                <div
                                  className={ui.className("leads-teaas-1688", "dropdown")}
                                  hidden={true}
                                  data-native-key="leads-teaas-1688"
                                >
                                  <div data-native-key="leads-teaas-1689">
                                    <svg
                                      width={"16"}
                                      height={"16"}
                                      viewBox={"0 0 24 24"}
                                      fill={"none"}
                                      stroke={"currentColor"}
                                      strokeWidth={"1.8"}
                                      strokeLinecap={"round"}
                                      strokeLinejoin={"round"}
                                      data-native-key="leads-teaas-1690"
                                    >
                                      <path
                                        d={"M4 20h4l10-10-4-4L4 16z"}
                                        data-native-key="leads-teaas-1691"
                                      ></path>
                                    </svg>
                                    {ui.text("leads-teaas-1692", " Edit lead")}
                                  </div>
                                  <div data-native-key="leads-teaas-1693">
                                    <svg
                                      width={"16"}
                                      height={"16"}
                                      viewBox={"0 0 24 24"}
                                      fill={"none"}
                                      stroke={"currentColor"}
                                      strokeWidth={"1.8"}
                                      strokeLinecap={"round"}
                                      strokeLinejoin={"round"}
                                      data-native-key="leads-teaas-1694"
                                    >
                                      <rect
                                        x={"3"}
                                        y={"3"}
                                        width={"18"}
                                        height={"18"}
                                        rx={"2"}
                                        data-native-key="leads-teaas-1695"
                                      ></rect>
                                      <path d={"M9 11l2 2 4-4"} data-native-key="leads-teaas-1696"></path>
                                    </svg>
                                    {ui.text("leads-teaas-1697", " Create follow-up task")}
                                  </div>
                                  <div
                                    className={ui.className("leads-teaas-1698", "pb-gen")}
                                    data-native-key="leads-teaas-1698"
                                  >
                                    <svg
                                      width={"16"}
                                      height={"16"}
                                      viewBox={"0 0 24 24"}
                                      fill={"none"}
                                      stroke={"currentColor"}
                                      strokeWidth={"1.8"}
                                      strokeLinecap={"round"}
                                      strokeLinejoin={"round"}
                                      data-native-key="leads-teaas-1699"
                                    >
                                      <path d={"M6 2h8l6 6v14H6z"} data-native-key="leads-teaas-1700"></path>
                                      <path
                                        d={"M14 2v6h6M9 13h6M9 17h6"}
                                        data-native-key="leads-teaas-1701"
                                      ></path>
                                    </svg>
                                    {ui.text("leads-teaas-1702", " Generate proposal")}
                                  </div>
                                  <div data-native-key="leads-teaas-1703">
                                    <svg
                                      width={"16"}
                                      height={"16"}
                                      viewBox={"0 0 24 24"}
                                      fill={"none"}
                                      stroke={"currentColor"}
                                      strokeWidth={"1.8"}
                                      strokeLinecap={"round"}
                                      strokeLinejoin={"round"}
                                      data-native-key="leads-teaas-1704"
                                    >
                                      <path
                                        d={"M12 3v12M6 11l6 6 6-6M4 21h16"}
                                        data-native-key="leads-teaas-1705"
                                      ></path>
                                    </svg>
                                    {ui.text("leads-teaas-1706", " Download estimate")}
                                  </div>
                                  <hr data-native-key="leads-teaas-1707" />
                                  <div
                                    className={ui.className("leads-teaas-1708", "danger")}
                                    data-native-key="leads-teaas-1708"
                                  >
                                    <svg
                                      width={"16"}
                                      height={"16"}
                                      viewBox={"0 0 24 24"}
                                      fill={"none"}
                                      stroke={"currentColor"}
                                      strokeWidth={"1.8"}
                                      strokeLinecap={"round"}
                                      strokeLinejoin={"round"}
                                      data-native-key="leads-teaas-1709"
                                    >
                                      <path
                                        d={"M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14"}
                                        data-native-key="leads-teaas-1710"
                                      ></path>
                                    </svg>
                                    {ui.text("leads-teaas-1711", " Move to trash")}
                                  </div>
                                </div>
                                <span
                                  className={ui.className("leads-teaas-1712", "mk")}
                                  data-native-key="leads-teaas-1712"
                                >
                                  {ui.text("leads-teaas-1713", "10")}
                                </span>
                              </div>
                            </td>
                          </tr>
                        )}
                        {ui.visible("leads-teaas-1714") && (
                          <tr
                            className={ui.className("leads-teaas-1714", " ")}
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
                            data-native-key="leads-teaas-1714"
                            onClick={(event) => ui.activate("leads-teaas-1714", event)}
                          >
                            <td
                              className={ui.className("leads-teaas-1715", "sno")}
                              aria-label={"S.No"}
                              data-native-key="leads-teaas-1715"
                            ></td>
                            <td data-native-key="leads-teaas-1716">
                              <span
                                className={ui.className("leads-teaas-1717", "co v4lk")}
                                role={"link"}
                                tabIndex={"0"}
                                title={"Open the lead page"}
                                data-native-key="leads-teaas-1717"
                                onClick={(event) => ui.activate("leads-teaas-1717", event)}
                              >
                                {ui.text("leads-teaas-1718", "Paradip Agro Chemicals Pvt Ltd")}
                              </span>
                              <span
                                className={ui.className("leads-teaas-1719", "sub")}
                                data-native-key="leads-teaas-1719"
                              >
                                {ui.text("leads-teaas-1720", "Thermic fluid heater · 8 lakh kcal/hr · ")}
                                <span
                                  className={ui.className("leads-teaas-1721", "mono")}
                                  data-native-key="leads-teaas-1721"
                                >
                                  {ui.text("leads-teaas-1722", "L-0519")}
                                </span>
                              </span>
                            </td>
                            <td data-native-key="leads-teaas-1723">
                              {ui.text("leads-teaas-1724", "Paradip")}
                              <span
                                className={ui.className("leads-teaas-1725", "sub")}
                                data-native-key="leads-teaas-1725"
                              >
                                {ui.text("leads-teaas-1726", "Odisha")}
                              </span>
                            </td>
                            <td data-native-key="leads-teaas-1727">
                              {ui.text("leads-teaas-1728", "Chemicals, dyes & paints")}
                            </td>
                            <td data-native-key="leads-teaas-1729">
                              {ui.text("leads-teaas-1730", "A. Behera")}
                              <span
                                className={ui.className("leads-teaas-1731", "sub")}
                                data-native-key="leads-teaas-1731"
                              >
                                {ui.text("leads-teaas-1732", "Director")}
                              </span>
                              <div style={{ marginTop: "4px" }} data-native-key="leads-teaas-1733">
                                <a
                                  className={ui.className("leads-teaas-1734", "ico")}
                                  href={"tel:+919000020519"}
                                  title={"Call +91 90000 20519"}
                                  data-native-key="leads-teaas-1734"
                                  onClick={(event) => ui.activate("leads-teaas-1734", event)}
                                >
                                  <svg
                                    width={"16"}
                                    height={"16"}
                                    viewBox={"0 0 24 24"}
                                    fill={"none"}
                                    stroke={"currentColor"}
                                    strokeWidth={"1.8"}
                                    strokeLinecap={"round"}
                                    strokeLinejoin={"round"}
                                    data-native-key="leads-teaas-1735"
                                  >
                                    <path
                                      d={
                                        "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.6a2 2 0 0 1-.5 2.1L8 9.7a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.8.3 1.7.5 2.6.7a2 2 0 0 1 1.7 2z"
                                      }
                                      data-native-key="leads-teaas-1736"
                                    ></path>
                                  </svg>
                                </a>
                                <a
                                  className={ui.className("leads-teaas-1737", "ico wa")}
                                  href={
                                    "https://wa.me/919000020519?text=Hello%20A.%2C%20this%20is%20Sneha%20Verma%20from%20Clear%20Energy%20about%20LPG%20for%20Paradip%20Agro%20Chemicals%20Pvt%20Ltd."
                                  }
                                  title={"WhatsApp +91 90000 20519"}
                                  target={"_blank"}
                                  rel={"noopener"}
                                  data-native-key="leads-teaas-1737"
                                  onClick={(event) => ui.activate("leads-teaas-1737", event)}
                                >
                                  <svg
                                    width={"13"}
                                    height={"13"}
                                    viewBox={"0 0 24 24"}
                                    fill={"currentColor"}
                                    data-native-key="leads-teaas-1738"
                                  >
                                    <path
                                      d={
                                        "M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1l-.9 1.1c-.2.2-.3.2-.6.1-1.6-.8-2.9-2-3.9-3.7-.1-.3 0-.4.1-.6l.6-.8c.1-.2.1-.4 0-.6l-.9-2.1c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.1 1.1-1.1 2.7s1.2 3.2 1.3 3.4c.2.2 2.3 3.6 5.7 5 .8.3 1.4.5 1.9.7.8.2 1.5.2 2.1.1.6-.1 1.8-.8 2.1-1.5.3-.7.3-1.3.2-1.5-.1-.1-.3-.2-.7-.3zM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z"
                                      }
                                      data-native-key="leads-teaas-1739"
                                    ></path>
                                  </svg>
                                </a>
                              </div>
                            </td>
                            <td
                              className={ui.className("leads-teaas-1740", "nowrap")}
                              data-native-key="leads-teaas-1740"
                            >
                              {ui.text("leads-teaas-1741", "Light diesel oil (LDO)")}
                            </td>
                            <td
                              className={ui.className("leads-teaas-1742", "r num")}
                              data-native-key="leads-teaas-1742"
                            >
                              {ui.text("leads-teaas-1743", "61,600")}
                              <span
                                className={ui.className("leads-teaas-1744", "sub")}
                                data-native-key="leads-teaas-1744"
                              >
                                {ui.text("leads-teaas-1745", "110 L/hr")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-teaas-1746", "r num")}
                              data-native-key="leads-teaas-1746"
                            >
                              {ui.text("leads-teaas-1747", "20")}
                            </td>
                            <td
                              className={ui.className("leads-teaas-1748", "r num")}
                              data-native-key="leads-teaas-1748"
                            >
                              {ui.text("leads-teaas-1749", "41,888")}
                              <span
                                className={ui.className("leads-teaas-1750", "sub")}
                                data-native-key="leads-teaas-1750"
                              >
                                {ui.text("leads-teaas-1751", "75 kg/hr")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-teaas-1752", "r num")}
                              data-native-key="leads-teaas-1752"
                            >
                              {ui.text("leads-teaas-1753", "₹18,32,304")}
                              <span
                                className={ui.className("leads-teaas-1754", "sub")}
                                data-native-key="leads-teaas-1754"
                              >
                                {ui.text("leads-teaas-1755", "₹3,272/hr · 26.5%")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-teaas-1756", "r num")}
                              data-native-key="leads-teaas-1756"
                            >
                              <b data-native-key="leads-teaas-1757">{ui.text("leads-teaas-1758", "67")}</b>
                              <span
                                className={ui.className("leads-teaas-1759", "scorebar")}
                                data-native-key="leads-teaas-1759"
                              >
                                <i style={{ width: "67%" }} data-native-key="leads-teaas-1760"></i>
                              </span>
                              <br data-native-key="leads-teaas-1761" />
                              <span
                                className={ui.className("leads-teaas-1762", "pill warm")}
                                data-native-key="leads-teaas-1762"
                              >
                                {ui.text("leads-teaas-1763", "Medium")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-teaas-1764", "nowrap")}
                              data-native-key="leads-teaas-1764"
                            >
                              <span
                                className={ui.className("leads-teaas-1765", "pill stage")}
                                data-native-key="leads-teaas-1765"
                              >
                                {ui.text("leads-teaas-1766", "Contacted")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-teaas-1767", "nowrap due-today")}
                              data-native-key="leads-teaas-1767"
                            >
                              {ui.text("leads-teaas-1768", "03-Dec-2026")}
                              <span
                                className={ui.className("leads-teaas-1769", "sub")}
                                data-native-key="leads-teaas-1769"
                              >
                                {ui.text("leads-teaas-1770", "today")}
                              </span>
                            </td>
                            <td data-native-key="leads-teaas-1771">
                              {ui.text("leads-teaas-1772", "Bijay Nayak")}
                              <span
                                className={ui.className("leads-teaas-1773", "sub")}
                                data-native-key="leads-teaas-1773"
                              >
                                {ui.text("leads-teaas-1774", "Odisha")}
                              </span>
                            </td>
                            <td data-native-key="leads-teaas-1775">
                              <div
                                className={ui.className("leads-teaas-1776", "menu")}
                                data-native-key="leads-teaas-1776"
                              >
                                <span
                                  className={ui.className("leads-teaas-1777", "ico v4menu-b")}
                                  role={"button"}
                                  tabIndex={"0"}
                                  aria-haspopup={"menu"}
                                  title={"More actions"}
                                  data-native-key="leads-teaas-1777"
                                  onClick={(event) => ui.activate("leads-teaas-1777", event)}
                                >
                                  <svg
                                    width={"16"}
                                    height={"16"}
                                    viewBox={"0 0 24 24"}
                                    fill={"none"}
                                    stroke={"currentColor"}
                                    strokeWidth={"1.8"}
                                    strokeLinecap={"round"}
                                    strokeLinejoin={"round"}
                                    data-native-key="leads-teaas-1778"
                                  >
                                    <circle
                                      cx={"5"}
                                      cy={"12"}
                                      r={"1.6"}
                                      fill={"currentColor"}
                                      data-native-key="leads-teaas-1779"
                                    ></circle>
                                    <circle
                                      cx={"12"}
                                      cy={"12"}
                                      r={"1.6"}
                                      fill={"currentColor"}
                                      data-native-key="leads-teaas-1780"
                                    ></circle>
                                    <circle
                                      cx={"19"}
                                      cy={"12"}
                                      r={"1.6"}
                                      fill={"currentColor"}
                                      data-native-key="leads-teaas-1781"
                                    ></circle>
                                  </svg>
                                </span>
                              </div>
                            </td>
                          </tr>
                        )}
                        {ui.visible("leads-teaas-1782") && (
                          <tr
                            className={ui.className("leads-teaas-1782", " ")}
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
                            data-native-key="leads-teaas-1782"
                            onClick={(event) => ui.activate("leads-teaas-1782", event)}
                          >
                            <td
                              className={ui.className("leads-teaas-1783", "sno")}
                              aria-label={"S.No"}
                              data-native-key="leads-teaas-1783"
                            ></td>
                            <td data-native-key="leads-teaas-1784">
                              <span
                                className={ui.className("leads-teaas-1785", "co v4lk")}
                                role={"link"}
                                tabIndex={"0"}
                                title={"Open the lead page"}
                                data-native-key="leads-teaas-1785"
                                onClick={(event) => ui.activate("leads-teaas-1785", event)}
                              >
                                {ui.text("leads-teaas-1786", "Hyderabad Forgings")}
                              </span>
                              <span
                                className={ui.className("leads-teaas-1787", "sub")}
                                data-native-key="leads-teaas-1787"
                              >
                                {ui.text("leads-teaas-1788", "Forging furnace · 2 hammers · ")}
                                <span
                                  className={ui.className("leads-teaas-1789", "mono")}
                                  data-native-key="leads-teaas-1789"
                                >
                                  {ui.text("leads-teaas-1790", "L-0203")}
                                </span>
                              </span>
                            </td>
                            <td data-native-key="leads-teaas-1791">
                              {ui.text("leads-teaas-1792", "Balanagar")}
                              <span
                                className={ui.className("leads-teaas-1793", "sub")}
                                data-native-key="leads-teaas-1793"
                              >
                                {ui.text("leads-teaas-1794", "Telangana")}
                              </span>
                            </td>
                            <td data-native-key="leads-teaas-1795">
                              {ui.text("leads-teaas-1796", "Forging & heat treatment")}
                            </td>
                            <td data-native-key="leads-teaas-1797">
                              {ui.text("leads-teaas-1798", "Rakesh")}
                              <span
                                className={ui.className("leads-teaas-1799", "sub")}
                                data-native-key="leads-teaas-1799"
                              >
                                {ui.text("leads-teaas-1800", "Maintenance Head")}
                              </span>
                              <div style={{ marginTop: "4px" }} data-native-key="leads-teaas-1801">
                                <a
                                  className={ui.className("leads-teaas-1802", "ico")}
                                  href={"tel:+919000020203"}
                                  title={"Call +91 90000 20203"}
                                  data-native-key="leads-teaas-1802"
                                  onClick={(event) => ui.activate("leads-teaas-1802", event)}
                                >
                                  <svg
                                    width={"16"}
                                    height={"16"}
                                    viewBox={"0 0 24 24"}
                                    fill={"none"}
                                    stroke={"currentColor"}
                                    strokeWidth={"1.8"}
                                    strokeLinecap={"round"}
                                    strokeLinejoin={"round"}
                                    data-native-key="leads-teaas-1803"
                                  >
                                    <path
                                      d={
                                        "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.6a2 2 0 0 1-.5 2.1L8 9.7a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.8.3 1.7.5 2.6.7a2 2 0 0 1 1.7 2z"
                                      }
                                      data-native-key="leads-teaas-1804"
                                    ></path>
                                  </svg>
                                </a>
                                <a
                                  className={ui.className("leads-teaas-1805", "ico wa")}
                                  href={
                                    "https://wa.me/919000020203?text=Hello%20Rakesh%2C%20this%20is%20Sneha%20Verma%20from%20Clear%20Energy%20about%20LPG%20for%20Hyderabad%20Forgings."
                                  }
                                  title={"WhatsApp +91 90000 20203"}
                                  target={"_blank"}
                                  rel={"noopener"}
                                  data-native-key="leads-teaas-1805"
                                  onClick={(event) => ui.activate("leads-teaas-1805", event)}
                                >
                                  <svg
                                    width={"13"}
                                    height={"13"}
                                    viewBox={"0 0 24 24"}
                                    fill={"currentColor"}
                                    data-native-key="leads-teaas-1806"
                                  >
                                    <path
                                      d={
                                        "M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1l-.9 1.1c-.2.2-.3.2-.6.1-1.6-.8-2.9-2-3.9-3.7-.1-.3 0-.4.1-.6l.6-.8c.1-.2.1-.4 0-.6l-.9-2.1c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.1 1.1-1.1 2.7s1.2 3.2 1.3 3.4c.2.2 2.3 3.6 5.7 5 .8.3 1.4.5 1.9.7.8.2 1.5.2 2.1.1.6-.1 1.8-.8 2.1-1.5.3-.7.3-1.3.2-1.5-.1-.1-.3-.2-.7-.3zM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z"
                                      }
                                      data-native-key="leads-teaas-1807"
                                    ></path>
                                  </svg>
                                </a>
                              </div>
                            </td>
                            <td
                              className={ui.className("leads-teaas-1808", "nowrap")}
                              data-native-key="leads-teaas-1808"
                            >
                              {ui.text("leads-teaas-1809", "Furnace oil (FO)")}
                            </td>
                            <td
                              className={ui.className("leads-teaas-1810", "r num")}
                              data-native-key="leads-teaas-1810"
                            >
                              {ui.text("leads-teaas-1811", "30,000")}
                              <span
                                className={ui.className("leads-teaas-1812", "sub")}
                                data-native-key="leads-teaas-1812"
                              >
                                {ui.text("leads-teaas-1813", "50 L/hr")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-teaas-1814", "r num")}
                              data-native-key="leads-teaas-1814"
                            >
                              {ui.text("leads-teaas-1815", "20")}
                            </td>
                            <td
                              className={ui.className("leads-teaas-1816", "r num")}
                              data-native-key="leads-teaas-1816"
                            >
                              {ui.text("leads-teaas-1817", "18,000")}
                              <span
                                className={ui.className("leads-teaas-1818", "sub")}
                                data-native-key="leads-teaas-1818"
                              >
                                {ui.text("leads-teaas-1819", "30 kg/hr")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-teaas-1820", "r num")}
                              data-native-key="leads-teaas-1820"
                            >
                              {ui.text("leads-teaas-1821", "₹1,63,158")}
                              <span
                                className={ui.className("leads-teaas-1822", "sub")}
                                data-native-key="leads-teaas-1822"
                              >
                                {ui.text("leads-teaas-1823", "₹272/hr · 6.9%")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-teaas-1824", "r num")}
                              data-native-key="leads-teaas-1824"
                            >
                              <b data-native-key="leads-teaas-1825">{ui.text("leads-teaas-1826", "66")}</b>
                              <span
                                className={ui.className("leads-teaas-1827", "scorebar")}
                                data-native-key="leads-teaas-1827"
                              >
                                <i style={{ width: "66%" }} data-native-key="leads-teaas-1828"></i>
                              </span>
                              <br data-native-key="leads-teaas-1829" />
                              <span
                                className={ui.className("leads-teaas-1830", "pill warm")}
                                data-native-key="leads-teaas-1830"
                              >
                                {ui.text("leads-teaas-1831", "Medium")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-teaas-1832", "nowrap")}
                              data-native-key="leads-teaas-1832"
                            >
                              <span
                                className={ui.className("leads-teaas-1833", "pill stage")}
                                data-native-key="leads-teaas-1833"
                              >
                                {ui.text("leads-teaas-1834", "Contacted")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-teaas-1835", "nowrap due-over")}
                              data-native-key="leads-teaas-1835"
                            >
                              {ui.text("leads-teaas-1836", "29-Nov-2026")}
                              <span
                                className={ui.className("leads-teaas-1837", "sub")}
                                data-native-key="leads-teaas-1837"
                              >
                                {ui.text("leads-teaas-1838", "overdue · task open")}
                              </span>
                            </td>
                            <td data-native-key="leads-teaas-1839">
                              {ui.text("leads-teaas-1840", "Akshay")}
                              <span
                                className={ui.className("leads-teaas-1841", "sub")}
                                data-native-key="leads-teaas-1841"
                              >
                                {ui.text("leads-teaas-1842", "Telangana")}
                              </span>
                            </td>
                            <td data-native-key="leads-teaas-1843">
                              <div
                                className={ui.className("leads-teaas-1844", "menu")}
                                data-native-key="leads-teaas-1844"
                              >
                                <span
                                  className={ui.className("leads-teaas-1845", "ico v4menu-b")}
                                  role={"button"}
                                  tabIndex={"0"}
                                  aria-haspopup={"menu"}
                                  title={"More actions"}
                                  data-native-key="leads-teaas-1845"
                                  onClick={(event) => ui.activate("leads-teaas-1845", event)}
                                >
                                  <svg
                                    width={"16"}
                                    height={"16"}
                                    viewBox={"0 0 24 24"}
                                    fill={"none"}
                                    stroke={"currentColor"}
                                    strokeWidth={"1.8"}
                                    strokeLinecap={"round"}
                                    strokeLinejoin={"round"}
                                    data-native-key="leads-teaas-1846"
                                  >
                                    <circle
                                      cx={"5"}
                                      cy={"12"}
                                      r={"1.6"}
                                      fill={"currentColor"}
                                      data-native-key="leads-teaas-1847"
                                    ></circle>
                                    <circle
                                      cx={"12"}
                                      cy={"12"}
                                      r={"1.6"}
                                      fill={"currentColor"}
                                      data-native-key="leads-teaas-1848"
                                    ></circle>
                                    <circle
                                      cx={"19"}
                                      cy={"12"}
                                      r={"1.6"}
                                      fill={"currentColor"}
                                      data-native-key="leads-teaas-1849"
                                    ></circle>
                                  </svg>
                                </span>
                                <div
                                  className={ui.className("leads-teaas-1850", "dropdown")}
                                  hidden={true}
                                  data-native-key="leads-teaas-1850"
                                >
                                  <div data-native-key="leads-teaas-1851">
                                    <svg
                                      width={"16"}
                                      height={"16"}
                                      viewBox={"0 0 24 24"}
                                      fill={"none"}
                                      stroke={"currentColor"}
                                      strokeWidth={"1.8"}
                                      strokeLinecap={"round"}
                                      strokeLinejoin={"round"}
                                      data-native-key="leads-teaas-1852"
                                    >
                                      <path
                                        d={"M4 20h4l10-10-4-4L4 16z"}
                                        data-native-key="leads-teaas-1853"
                                      ></path>
                                    </svg>
                                    {ui.text("leads-teaas-1854", " Edit lead")}
                                  </div>
                                  <div data-native-key="leads-teaas-1855">
                                    <svg
                                      width={"16"}
                                      height={"16"}
                                      viewBox={"0 0 24 24"}
                                      fill={"none"}
                                      stroke={"currentColor"}
                                      strokeWidth={"1.8"}
                                      strokeLinecap={"round"}
                                      strokeLinejoin={"round"}
                                      data-native-key="leads-teaas-1856"
                                    >
                                      <rect
                                        x={"3"}
                                        y={"3"}
                                        width={"18"}
                                        height={"18"}
                                        rx={"2"}
                                        data-native-key="leads-teaas-1857"
                                      ></rect>
                                      <path d={"M9 11l2 2 4-4"} data-native-key="leads-teaas-1858"></path>
                                    </svg>
                                    {ui.text("leads-teaas-1859", " Create follow-up task")}
                                  </div>
                                  <div
                                    className={ui.className("leads-teaas-1860", "pb-gen")}
                                    data-native-key="leads-teaas-1860"
                                  >
                                    <svg
                                      width={"16"}
                                      height={"16"}
                                      viewBox={"0 0 24 24"}
                                      fill={"none"}
                                      stroke={"currentColor"}
                                      strokeWidth={"1.8"}
                                      strokeLinecap={"round"}
                                      strokeLinejoin={"round"}
                                      data-native-key="leads-teaas-1861"
                                    >
                                      <path d={"M6 2h8l6 6v14H6z"} data-native-key="leads-teaas-1862"></path>
                                      <path
                                        d={"M14 2v6h6M9 13h6M9 17h6"}
                                        data-native-key="leads-teaas-1863"
                                      ></path>
                                    </svg>
                                    {ui.text("leads-teaas-1864", " Generate proposal")}
                                  </div>
                                  <div data-native-key="leads-teaas-1865">
                                    <svg
                                      width={"16"}
                                      height={"16"}
                                      viewBox={"0 0 24 24"}
                                      fill={"none"}
                                      stroke={"currentColor"}
                                      strokeWidth={"1.8"}
                                      strokeLinecap={"round"}
                                      strokeLinejoin={"round"}
                                      data-native-key="leads-teaas-1866"
                                    >
                                      <path
                                        d={"M12 3v12M6 11l6 6 6-6M4 21h16"}
                                        data-native-key="leads-teaas-1867"
                                      ></path>
                                    </svg>
                                    {ui.text("leads-teaas-1868", " Download estimate")}
                                  </div>
                                  <hr data-native-key="leads-teaas-1869" />
                                  <div
                                    className={ui.className("leads-teaas-1870", "danger")}
                                    data-native-key="leads-teaas-1870"
                                  >
                                    <svg
                                      width={"16"}
                                      height={"16"}
                                      viewBox={"0 0 24 24"}
                                      fill={"none"}
                                      stroke={"currentColor"}
                                      strokeWidth={"1.8"}
                                      strokeLinecap={"round"}
                                      strokeLinejoin={"round"}
                                      data-native-key="leads-teaas-1871"
                                    >
                                      <path
                                        d={"M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14"}
                                        data-native-key="leads-teaas-1872"
                                      ></path>
                                    </svg>
                                    {ui.text("leads-teaas-1873", " Move to trash")}
                                  </div>
                                </div>
                                <span
                                  className={ui.className("leads-teaas-1874", "mk")}
                                  data-native-key="leads-teaas-1874"
                                >
                                  {ui.text("leads-teaas-1875", "10")}
                                </span>
                              </div>
                            </td>
                          </tr>
                        )}
                        {ui.visible("leads-teaas-1876") && (
                          <tr
                            className={ui.className("leads-teaas-1876", " ")}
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
                            data-native-key="leads-teaas-1876"
                            onClick={(event) => ui.activate("leads-teaas-1876", event)}
                          >
                            <td
                              className={ui.className("leads-teaas-1877", "sno")}
                              aria-label={"S.No"}
                              data-native-key="leads-teaas-1877"
                            ></td>
                            <td data-native-key="leads-teaas-1878">
                              <span
                                className={ui.className("leads-teaas-1879", "co v4lk")}
                                role={"link"}
                                tabIndex={"0"}
                                title={"Open the lead page"}
                                data-native-key="leads-teaas-1879"
                                onClick={(event) => ui.activate("leads-teaas-1879", event)}
                              >
                                {ui.text("leads-teaas-1880", "Nashik Bio Pharma Ltd")}
                              </span>
                              <span
                                className={ui.className("leads-teaas-1881", "sub")}
                                data-native-key="leads-teaas-1881"
                              >
                                {ui.text("leads-teaas-1882", "Steam boiler · 6 TPH · ")}
                                <span
                                  className={ui.className("leads-teaas-1883", "mono")}
                                  data-native-key="leads-teaas-1883"
                                >
                                  {ui.text("leads-teaas-1884", "L-0540")}
                                </span>
                              </span>
                            </td>
                            <td data-native-key="leads-teaas-1885">
                              {ui.text("leads-teaas-1886", "Nashik")}
                              <span
                                className={ui.className("leads-teaas-1887", "sub")}
                                data-native-key="leads-teaas-1887"
                              >
                                {ui.text("leads-teaas-1888", "Maharashtra")}
                              </span>
                            </td>
                            <td data-native-key="leads-teaas-1889">
                              {ui.text("leads-teaas-1890", "Pharma & bulk drugs")}
                            </td>
                            <td data-native-key="leads-teaas-1891">
                              {ui.text("leads-teaas-1892", "N. Deshmukh")}
                              <span
                                className={ui.className("leads-teaas-1893", "sub")}
                                data-native-key="leads-teaas-1893"
                              >
                                {ui.text("leads-teaas-1894", "Plant Head")}
                              </span>
                              <div style={{ marginTop: "4px" }} data-native-key="leads-teaas-1895">
                                <a
                                  className={ui.className("leads-teaas-1896", "ico")}
                                  href={"tel:+919000020540"}
                                  title={"Call +91 90000 20540"}
                                  data-native-key="leads-teaas-1896"
                                  onClick={(event) => ui.activate("leads-teaas-1896", event)}
                                >
                                  <svg
                                    width={"16"}
                                    height={"16"}
                                    viewBox={"0 0 24 24"}
                                    fill={"none"}
                                    stroke={"currentColor"}
                                    strokeWidth={"1.8"}
                                    strokeLinecap={"round"}
                                    strokeLinejoin={"round"}
                                    data-native-key="leads-teaas-1897"
                                  >
                                    <path
                                      d={
                                        "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.6a2 2 0 0 1-.5 2.1L8 9.7a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.8.3 1.7.5 2.6.7a2 2 0 0 1 1.7 2z"
                                      }
                                      data-native-key="leads-teaas-1898"
                                    ></path>
                                  </svg>
                                </a>
                                <a
                                  className={ui.className("leads-teaas-1899", "ico wa")}
                                  href={
                                    "https://wa.me/919000020540?text=Hello%20N.%2C%20this%20is%20Sneha%20Verma%20from%20Clear%20Energy%20about%20LPG%20for%20Nashik%20Bio%20Pharma%20Ltd."
                                  }
                                  title={"WhatsApp +91 90000 20540"}
                                  target={"_blank"}
                                  rel={"noopener"}
                                  data-native-key="leads-teaas-1899"
                                  onClick={(event) => ui.activate("leads-teaas-1899", event)}
                                >
                                  <svg
                                    width={"13"}
                                    height={"13"}
                                    viewBox={"0 0 24 24"}
                                    fill={"currentColor"}
                                    data-native-key="leads-teaas-1900"
                                  >
                                    <path
                                      d={
                                        "M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1l-.9 1.1c-.2.2-.3.2-.6.1-1.6-.8-2.9-2-3.9-3.7-.1-.3 0-.4.1-.6l.6-.8c.1-.2.1-.4 0-.6l-.9-2.1c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.1 1.1-1.1 2.7s1.2 3.2 1.3 3.4c.2.2 2.3 3.6 5.7 5 .8.3 1.4.5 1.9.7.8.2 1.5.2 2.1.1.6-.1 1.8-.8 2.1-1.5.3-.7.3-1.3.2-1.5-.1-.1-.3-.2-.7-.3zM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z"
                                      }
                                      data-native-key="leads-teaas-1901"
                                    ></path>
                                  </svg>
                                </a>
                              </div>
                            </td>
                            <td
                              className={ui.className("leads-teaas-1902", "nowrap")}
                              data-native-key="leads-teaas-1902"
                            >
                              {ui.text("leads-teaas-1903", "HSD / diesel")}
                            </td>
                            <td
                              className={ui.className("leads-teaas-1904", "r num")}
                              data-native-key="leads-teaas-1904"
                            >
                              {ui.text("leads-teaas-1905", "60,000")}
                              <span
                                className={ui.className("leads-teaas-1906", "sub")}
                                data-native-key="leads-teaas-1906"
                              >
                                {ui.text("leads-teaas-1907", "83 L/hr")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-teaas-1908", "r num")}
                              data-native-key="leads-teaas-1908"
                            >
                              {ui.text("leads-teaas-1909", "24")}
                            </td>
                            <td
                              className={ui.className("leads-teaas-1910", "r num")}
                              data-native-key="leads-teaas-1910"
                            >
                              {ui.text("leads-teaas-1911", "39,000")}
                              <span
                                className={ui.className("leads-teaas-1912", "sub")}
                                data-native-key="leads-teaas-1912"
                              >
                                {ui.text("leads-teaas-1913", "54 kg/hr")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-teaas-1914", "r num")}
                              data-native-key="leads-teaas-1914"
                            >
                              {ui.text("leads-teaas-1915", "₹11,95,836")}
                              <span
                                className={ui.className("leads-teaas-1916", "sub")}
                                data-native-key="leads-teaas-1916"
                              >
                                {ui.text("leads-teaas-1917", "₹1,661/hr · 20.1%")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-teaas-1918", "r num")}
                              data-native-key="leads-teaas-1918"
                            >
                              <b data-native-key="leads-teaas-1919">{ui.text("leads-teaas-1920", "65")}</b>
                              <span
                                className={ui.className("leads-teaas-1921", "scorebar")}
                                data-native-key="leads-teaas-1921"
                              >
                                <i style={{ width: "65%" }} data-native-key="leads-teaas-1922"></i>
                              </span>
                              <br data-native-key="leads-teaas-1923" />
                              <span
                                className={ui.className("leads-teaas-1924", "pill warm")}
                                data-native-key="leads-teaas-1924"
                              >
                                {ui.text("leads-teaas-1925", "Medium")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-teaas-1926", "nowrap")}
                              data-native-key="leads-teaas-1926"
                            >
                              <span
                                className={ui.className("leads-teaas-1927", "pill stage")}
                                data-native-key="leads-teaas-1927"
                              >
                                {ui.text("leads-teaas-1928", "Contacted")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-teaas-1929", "nowrap ")}
                              data-native-key="leads-teaas-1929"
                            >
                              {ui.text("leads-teaas-1930", "07-Dec-2026")}
                            </td>
                            <td data-native-key="leads-teaas-1931">
                              {ui.text("leads-teaas-1932", "Amit Patil")}
                              <span
                                className={ui.className("leads-teaas-1933", "sub")}
                                data-native-key="leads-teaas-1933"
                              >
                                {ui.text("leads-teaas-1934", "Maharashtra")}
                              </span>
                            </td>
                            <td data-native-key="leads-teaas-1935">
                              <div
                                className={ui.className("leads-teaas-1936", "menu")}
                                data-native-key="leads-teaas-1936"
                              >
                                <span
                                  className={ui.className("leads-teaas-1937", "ico v4menu-b")}
                                  role={"button"}
                                  tabIndex={"0"}
                                  aria-haspopup={"menu"}
                                  title={"More actions"}
                                  data-native-key="leads-teaas-1937"
                                  onClick={(event) => ui.activate("leads-teaas-1937", event)}
                                >
                                  <svg
                                    width={"16"}
                                    height={"16"}
                                    viewBox={"0 0 24 24"}
                                    fill={"none"}
                                    stroke={"currentColor"}
                                    strokeWidth={"1.8"}
                                    strokeLinecap={"round"}
                                    strokeLinejoin={"round"}
                                    data-native-key="leads-teaas-1938"
                                  >
                                    <circle
                                      cx={"5"}
                                      cy={"12"}
                                      r={"1.6"}
                                      fill={"currentColor"}
                                      data-native-key="leads-teaas-1939"
                                    ></circle>
                                    <circle
                                      cx={"12"}
                                      cy={"12"}
                                      r={"1.6"}
                                      fill={"currentColor"}
                                      data-native-key="leads-teaas-1940"
                                    ></circle>
                                    <circle
                                      cx={"19"}
                                      cy={"12"}
                                      r={"1.6"}
                                      fill={"currentColor"}
                                      data-native-key="leads-teaas-1941"
                                    ></circle>
                                  </svg>
                                </span>
                              </div>
                            </td>
                          </tr>
                        )}
                        {ui.visible("leads-teaas-1942") && (
                          <tr
                            className={ui.className("leads-teaas-1942", " ")}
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
                            data-native-key="leads-teaas-1942"
                            onClick={(event) => ui.activate("leads-teaas-1942", event)}
                          >
                            <td
                              className={ui.className("leads-teaas-1943", "sno")}
                              aria-label={"S.No"}
                              data-native-key="leads-teaas-1943"
                            ></td>
                            <td data-native-key="leads-teaas-1944">
                              <span
                                className={ui.className("leads-teaas-1945", "co v4lk")}
                                role={"link"}
                                tabIndex={"0"}
                                title={"Open the lead page"}
                                data-native-key="leads-teaas-1945"
                                onClick={(event) => ui.activate("leads-teaas-1945", event)}
                              >
                                {ui.text("leads-teaas-1946", "Annapurna Rice Mills")}
                              </span>
                              <span
                                className={ui.className("leads-teaas-1947", "sub")}
                                data-native-key="leads-teaas-1947"
                              >
                                {ui.text("leads-teaas-1948", "Paddy dryer · parboiling boiler · ")}
                                <span
                                  className={ui.className("leads-teaas-1949", "mono")}
                                  data-native-key="leads-teaas-1949"
                                >
                                  {ui.text("leads-teaas-1950", "L-0190")}
                                </span>
                              </span>
                            </td>
                            <td data-native-key="leads-teaas-1951">
                              {ui.text("leads-teaas-1952", "Medchal")}
                              <span
                                className={ui.className("leads-teaas-1953", "sub")}
                                data-native-key="leads-teaas-1953"
                              >
                                {ui.text("leads-teaas-1954", "Telangana")}
                              </span>
                            </td>
                            <td data-native-key="leads-teaas-1955">
                              {ui.text("leads-teaas-1956", "Agro processing (rice, spices, tea, seeds)")}
                            </td>
                            <td data-native-key="leads-teaas-1957">
                              {ui.text("leads-teaas-1958", "Gopal")}
                              <span
                                className={ui.className("leads-teaas-1959", "sub")}
                                data-native-key="leads-teaas-1959"
                              >
                                {ui.text("leads-teaas-1960", "Owner")}
                              </span>
                              <div style={{ marginTop: "4px" }} data-native-key="leads-teaas-1961">
                                <a
                                  className={ui.className("leads-teaas-1962", "ico")}
                                  href={"tel:+919000020190"}
                                  title={"Call +91 90000 20190"}
                                  data-native-key="leads-teaas-1962"
                                  onClick={(event) => ui.activate("leads-teaas-1962", event)}
                                >
                                  <svg
                                    width={"16"}
                                    height={"16"}
                                    viewBox={"0 0 24 24"}
                                    fill={"none"}
                                    stroke={"currentColor"}
                                    strokeWidth={"1.8"}
                                    strokeLinecap={"round"}
                                    strokeLinejoin={"round"}
                                    data-native-key="leads-teaas-1963"
                                  >
                                    <path
                                      d={
                                        "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.6a2 2 0 0 1-.5 2.1L8 9.7a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.8.3 1.7.5 2.6.7a2 2 0 0 1 1.7 2z"
                                      }
                                      data-native-key="leads-teaas-1964"
                                    ></path>
                                  </svg>
                                </a>
                                <a
                                  className={ui.className("leads-teaas-1965", "ico wa")}
                                  href={
                                    "https://wa.me/919000020190?text=Hello%20Gopal%2C%20this%20is%20Sneha%20Verma%20from%20Clear%20Energy%20about%20LPG%20for%20Annapurna%20Rice%20Mills."
                                  }
                                  title={"WhatsApp +91 90000 20190"}
                                  target={"_blank"}
                                  rel={"noopener"}
                                  data-native-key="leads-teaas-1965"
                                  onClick={(event) => ui.activate("leads-teaas-1965", event)}
                                >
                                  <svg
                                    width={"13"}
                                    height={"13"}
                                    viewBox={"0 0 24 24"}
                                    fill={"currentColor"}
                                    data-native-key="leads-teaas-1966"
                                  >
                                    <path
                                      d={
                                        "M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1l-.9 1.1c-.2.2-.3.2-.6.1-1.6-.8-2.9-2-3.9-3.7-.1-.3 0-.4.1-.6l.6-.8c.1-.2.1-.4 0-.6l-.9-2.1c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.1 1.1-1.1 2.7s1.2 3.2 1.3 3.4c.2.2 2.3 3.6 5.7 5 .8.3 1.4.5 1.9.7.8.2 1.5.2 2.1.1.6-.1 1.8-.8 2.1-1.5.3-.7.3-1.3.2-1.5-.1-.1-.3-.2-.7-.3zM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z"
                                      }
                                      data-native-key="leads-teaas-1967"
                                    ></path>
                                  </svg>
                                </a>
                              </div>
                            </td>
                            <td
                              className={ui.className("leads-teaas-1968", "nowrap")}
                              data-native-key="leads-teaas-1968"
                            >
                              {ui.text("leads-teaas-1969", "Indian coal (G-grade)")}
                            </td>
                            <td
                              className={ui.className("leads-teaas-1970", "r num")}
                              data-native-key="leads-teaas-1970"
                            >
                              {ui.text("leads-teaas-1971", "40 t")}
                              <span
                                className={ui.className("leads-teaas-1972", "sub")}
                                data-native-key="leads-teaas-1972"
                              >
                                {ui.text("leads-teaas-1973", "coal / month")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-teaas-1974", "r num")}
                              data-native-key="leads-teaas-1974"
                            >
                              {ui.text("leads-teaas-1975", "16")}
                            </td>
                            <td
                              className={ui.className("leads-teaas-1976", "r num")}
                              data-native-key="leads-teaas-1976"
                            >
                              {ui.text("leads-teaas-1977", "—")}
                            </td>
                            <td
                              className={ui.className("leads-teaas-1978", "r num")}
                              data-native-key="leads-teaas-1978"
                            >
                              {ui.text("leads-teaas-1979", "—")}
                            </td>
                            <td
                              className={ui.className("leads-teaas-1980", "r num")}
                              data-native-key="leads-teaas-1980"
                            >
                              <b data-native-key="leads-teaas-1981">{ui.text("leads-teaas-1982", "58")}</b>
                              <span
                                className={ui.className("leads-teaas-1983", "scorebar")}
                                data-native-key="leads-teaas-1983"
                              >
                                <i style={{ width: "58%" }} data-native-key="leads-teaas-1984"></i>
                              </span>
                              <br data-native-key="leads-teaas-1985" />
                              <span
                                className={ui.className("leads-teaas-1986", "pill warm")}
                                data-native-key="leads-teaas-1986"
                              >
                                {ui.text("leads-teaas-1987", "Medium")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-teaas-1988", "nowrap")}
                              data-native-key="leads-teaas-1988"
                            >
                              <span
                                className={ui.className("leads-teaas-1989", "pill stage")}
                                data-native-key="leads-teaas-1989"
                              >
                                {ui.text("leads-teaas-1990", "Proposal Sent")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-teaas-1991", "nowrap due-over")}
                              data-native-key="leads-teaas-1991"
                            >
                              {ui.text("leads-teaas-1992", "02-Dec-2026")}
                              <span
                                className={ui.className("leads-teaas-1993", "sub")}
                                data-native-key="leads-teaas-1993"
                              >
                                {ui.text("leads-teaas-1994", "overdue · task open")}
                              </span>
                            </td>
                            <td data-native-key="leads-teaas-1995">
                              {ui.text("leads-teaas-1996", "Anil")}
                              <span
                                className={ui.className("leads-teaas-1997", "sub")}
                                data-native-key="leads-teaas-1997"
                              >
                                {ui.text("leads-teaas-1998", "Telangana")}
                              </span>
                            </td>
                            <td data-native-key="leads-teaas-1999">
                              <div
                                className={ui.className("leads-teaas-2000", "menu")}
                                data-native-key="leads-teaas-2000"
                              >
                                <span
                                  className={ui.className("leads-teaas-2001", "ico v4menu-b")}
                                  role={"button"}
                                  tabIndex={"0"}
                                  aria-haspopup={"menu"}
                                  title={"More actions"}
                                  data-native-key="leads-teaas-2001"
                                  onClick={(event) => ui.activate("leads-teaas-2001", event)}
                                >
                                  <svg
                                    width={"16"}
                                    height={"16"}
                                    viewBox={"0 0 24 24"}
                                    fill={"none"}
                                    stroke={"currentColor"}
                                    strokeWidth={"1.8"}
                                    strokeLinecap={"round"}
                                    strokeLinejoin={"round"}
                                    data-native-key="leads-teaas-2002"
                                  >
                                    <circle
                                      cx={"5"}
                                      cy={"12"}
                                      r={"1.6"}
                                      fill={"currentColor"}
                                      data-native-key="leads-teaas-2003"
                                    ></circle>
                                    <circle
                                      cx={"12"}
                                      cy={"12"}
                                      r={"1.6"}
                                      fill={"currentColor"}
                                      data-native-key="leads-teaas-2004"
                                    ></circle>
                                    <circle
                                      cx={"19"}
                                      cy={"12"}
                                      r={"1.6"}
                                      fill={"currentColor"}
                                      data-native-key="leads-teaas-2005"
                                    ></circle>
                                  </svg>
                                </span>
                                <div
                                  className={ui.className("leads-teaas-2006", "dropdown")}
                                  hidden={true}
                                  data-native-key="leads-teaas-2006"
                                >
                                  <div data-native-key="leads-teaas-2007">
                                    <svg
                                      width={"16"}
                                      height={"16"}
                                      viewBox={"0 0 24 24"}
                                      fill={"none"}
                                      stroke={"currentColor"}
                                      strokeWidth={"1.8"}
                                      strokeLinecap={"round"}
                                      strokeLinejoin={"round"}
                                      data-native-key="leads-teaas-2008"
                                    >
                                      <path
                                        d={"M4 20h4l10-10-4-4L4 16z"}
                                        data-native-key="leads-teaas-2009"
                                      ></path>
                                    </svg>
                                    {ui.text("leads-teaas-2010", " Edit lead")}
                                  </div>
                                  <div data-native-key="leads-teaas-2011">
                                    <svg
                                      width={"16"}
                                      height={"16"}
                                      viewBox={"0 0 24 24"}
                                      fill={"none"}
                                      stroke={"currentColor"}
                                      strokeWidth={"1.8"}
                                      strokeLinecap={"round"}
                                      strokeLinejoin={"round"}
                                      data-native-key="leads-teaas-2012"
                                    >
                                      <rect
                                        x={"3"}
                                        y={"3"}
                                        width={"18"}
                                        height={"18"}
                                        rx={"2"}
                                        data-native-key="leads-teaas-2013"
                                      ></rect>
                                      <path d={"M9 11l2 2 4-4"} data-native-key="leads-teaas-2014"></path>
                                    </svg>
                                    {ui.text("leads-teaas-2015", " Create follow-up task")}
                                  </div>
                                  <div
                                    className={ui.className("leads-teaas-2016", "pb-gen")}
                                    data-native-key="leads-teaas-2016"
                                  >
                                    <svg
                                      width={"16"}
                                      height={"16"}
                                      viewBox={"0 0 24 24"}
                                      fill={"none"}
                                      stroke={"currentColor"}
                                      strokeWidth={"1.8"}
                                      strokeLinecap={"round"}
                                      strokeLinejoin={"round"}
                                      data-native-key="leads-teaas-2017"
                                    >
                                      <path d={"M6 2h8l6 6v14H6z"} data-native-key="leads-teaas-2018"></path>
                                      <path
                                        d={"M14 2v6h6M9 13h6M9 17h6"}
                                        data-native-key="leads-teaas-2019"
                                      ></path>
                                    </svg>
                                    {ui.text("leads-teaas-2020", " Generate proposal")}
                                  </div>
                                  <div data-native-key="leads-teaas-2021">
                                    <svg
                                      width={"16"}
                                      height={"16"}
                                      viewBox={"0 0 24 24"}
                                      fill={"none"}
                                      stroke={"currentColor"}
                                      strokeWidth={"1.8"}
                                      strokeLinecap={"round"}
                                      strokeLinejoin={"round"}
                                      data-native-key="leads-teaas-2022"
                                    >
                                      <path
                                        d={"M12 3v12M6 11l6 6 6-6M4 21h16"}
                                        data-native-key="leads-teaas-2023"
                                      ></path>
                                    </svg>
                                    {ui.text("leads-teaas-2024", " Download estimate")}
                                  </div>
                                  <hr data-native-key="leads-teaas-2025" />
                                  <div
                                    className={ui.className("leads-teaas-2026", "danger")}
                                    data-native-key="leads-teaas-2026"
                                  >
                                    <svg
                                      width={"16"}
                                      height={"16"}
                                      viewBox={"0 0 24 24"}
                                      fill={"none"}
                                      stroke={"currentColor"}
                                      strokeWidth={"1.8"}
                                      strokeLinecap={"round"}
                                      strokeLinejoin={"round"}
                                      data-native-key="leads-teaas-2027"
                                    >
                                      <path
                                        d={"M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14"}
                                        data-native-key="leads-teaas-2028"
                                      ></path>
                                    </svg>
                                    {ui.text("leads-teaas-2029", " Move to trash")}
                                  </div>
                                </div>
                                <span
                                  className={ui.className("leads-teaas-2030", "mk")}
                                  data-native-key="leads-teaas-2030"
                                >
                                  {ui.text("leads-teaas-2031", "10")}
                                </span>
                              </div>
                            </td>
                          </tr>
                        )}
                        {ui.visible("leads-teaas-2032") && (
                          <tr
                            className={ui.className("leads-teaas-2032", " ")}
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
                            data-native-key="leads-teaas-2032"
                            onClick={(event) => ui.activate("leads-teaas-2032", event)}
                          >
                            <td
                              className={ui.className("leads-teaas-2033", "sno")}
                              aria-label={"S.No"}
                              data-native-key="leads-teaas-2033"
                            ></td>
                            <td data-native-key="leads-teaas-2034">
                              <span
                                className={ui.className("leads-teaas-2035", "co v4lk")}
                                role={"link"}
                                tabIndex={"0"}
                                title={"Open the lead page"}
                                data-native-key="leads-teaas-2035"
                                onClick={(event) => ui.activate("leads-teaas-2035", event)}
                              >
                                {ui.text("leads-teaas-2036", "Guntur Spices & Foods")}
                              </span>
                              <span
                                className={ui.className("leads-teaas-2037", "sub")}
                                data-native-key="leads-teaas-2037"
                              >
                                {ui.text("leads-teaas-2038", "Dryer · 3 t/hr · ")}
                                <span
                                  className={ui.className("leads-teaas-2039", "mono")}
                                  data-native-key="leads-teaas-2039"
                                >
                                  {ui.text("leads-teaas-2040", "L-0526")}
                                </span>
                              </span>
                            </td>
                            <td data-native-key="leads-teaas-2041">
                              {ui.text("leads-teaas-2042", "Guntur")}
                              <span
                                className={ui.className("leads-teaas-2043", "sub")}
                                data-native-key="leads-teaas-2043"
                              >
                                {ui.text("leads-teaas-2044", "Andhra Pradesh")}
                              </span>
                            </td>
                            <td data-native-key="leads-teaas-2045">
                              {ui.text("leads-teaas-2046", "Agro processing (rice, spices, tea, seeds)")}
                            </td>
                            <td data-native-key="leads-teaas-2047">
                              {ui.text("leads-teaas-2048", "M. Srinivas")}
                              <span
                                className={ui.className("leads-teaas-2049", "sub")}
                                data-native-key="leads-teaas-2049"
                              >
                                {ui.text("leads-teaas-2050", "Owner")}
                              </span>
                              <div style={{ marginTop: "4px" }} data-native-key="leads-teaas-2051">
                                <a
                                  className={ui.className("leads-teaas-2052", "ico")}
                                  href={"tel:+919000020526"}
                                  title={"Call +91 90000 20526"}
                                  data-native-key="leads-teaas-2052"
                                  onClick={(event) => ui.activate("leads-teaas-2052", event)}
                                >
                                  <svg
                                    width={"16"}
                                    height={"16"}
                                    viewBox={"0 0 24 24"}
                                    fill={"none"}
                                    stroke={"currentColor"}
                                    strokeWidth={"1.8"}
                                    strokeLinecap={"round"}
                                    strokeLinejoin={"round"}
                                    data-native-key="leads-teaas-2053"
                                  >
                                    <path
                                      d={
                                        "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.6a2 2 0 0 1-.5 2.1L8 9.7a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.8.3 1.7.5 2.6.7a2 2 0 0 1 1.7 2z"
                                      }
                                      data-native-key="leads-teaas-2054"
                                    ></path>
                                  </svg>
                                </a>
                                <a
                                  className={ui.className("leads-teaas-2055", "ico wa")}
                                  href={
                                    "https://wa.me/919000020526?text=Hello%20M.%2C%20this%20is%20Sneha%20Verma%20from%20Clear%20Energy%20about%20LPG%20for%20Guntur%20Spices%20%26%20Foods."
                                  }
                                  title={"WhatsApp +91 90000 20526"}
                                  target={"_blank"}
                                  rel={"noopener"}
                                  data-native-key="leads-teaas-2055"
                                  onClick={(event) => ui.activate("leads-teaas-2055", event)}
                                >
                                  <svg
                                    width={"13"}
                                    height={"13"}
                                    viewBox={"0 0 24 24"}
                                    fill={"currentColor"}
                                    data-native-key="leads-teaas-2056"
                                  >
                                    <path
                                      d={
                                        "M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1l-.9 1.1c-.2.2-.3.2-.6.1-1.6-.8-2.9-2-3.9-3.7-.1-.3 0-.4.1-.6l.6-.8c.1-.2.1-.4 0-.6l-.9-2.1c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.1 1.1-1.1 2.7s1.2 3.2 1.3 3.4c.2.2 2.3 3.6 5.7 5 .8.3 1.4.5 1.9.7.8.2 1.5.2 2.1.1.6-.1 1.8-.8 2.1-1.5.3-.7.3-1.3.2-1.5-.1-.1-.3-.2-.7-.3zM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z"
                                      }
                                      data-native-key="leads-teaas-2057"
                                    ></path>
                                  </svg>
                                </a>
                              </div>
                            </td>
                            <td
                              className={ui.className("leads-teaas-2058", "nowrap")}
                              data-native-key="leads-teaas-2058"
                            >
                              {ui.text("leads-teaas-2059", "Furnace oil (FO)")}
                            </td>
                            <td
                              className={ui.className("leads-teaas-2060", "r num")}
                              data-native-key="leads-teaas-2060"
                            >
                              {ui.text("leads-teaas-2061", "39,000")}
                              <span
                                className={ui.className("leads-teaas-2062", "sub")}
                                data-native-key="leads-teaas-2062"
                              >
                                {ui.text("leads-teaas-2063", "125 L/hr")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-teaas-2064", "r num")}
                              data-native-key="leads-teaas-2064"
                            >
                              {ui.text("leads-teaas-2065", "12")}
                            </td>
                            <td
                              className={ui.className("leads-teaas-2066", "r num")}
                              data-native-key="leads-teaas-2066"
                            >
                              {ui.text("leads-teaas-2067", "23,400")}
                              <span
                                className={ui.className("leads-teaas-2068", "sub")}
                                data-native-key="leads-teaas-2068"
                              >
                                {ui.text("leads-teaas-2069", "75 kg/hr")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-teaas-2070", "r num")}
                              data-native-key="leads-teaas-2070"
                            >
                              {ui.text("leads-teaas-2071", "₹2,12,105")}
                              <span
                                className={ui.className("leads-teaas-2072", "sub")}
                                data-native-key="leads-teaas-2072"
                              >
                                {ui.text("leads-teaas-2073", "₹680/hr · 6.9%")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-teaas-2074", "r num")}
                              data-native-key="leads-teaas-2074"
                            >
                              <b data-native-key="leads-teaas-2075">{ui.text("leads-teaas-2076", "55")}</b>
                              <span
                                className={ui.className("leads-teaas-2077", "scorebar")}
                                data-native-key="leads-teaas-2077"
                              >
                                <i style={{ width: "55%" }} data-native-key="leads-teaas-2078"></i>
                              </span>
                              <br data-native-key="leads-teaas-2079" />
                              <span
                                className={ui.className("leads-teaas-2080", "pill warm")}
                                data-native-key="leads-teaas-2080"
                              >
                                {ui.text("leads-teaas-2081", "Medium")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-teaas-2082", "nowrap")}
                              data-native-key="leads-teaas-2082"
                            >
                              <span
                                className={ui.className("leads-teaas-2083", "pill stage")}
                                data-native-key="leads-teaas-2083"
                              >
                                {ui.text("leads-teaas-2084", "Qualified")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-teaas-2085", "nowrap ")}
                              data-native-key="leads-teaas-2085"
                            >
                              {ui.text("leads-teaas-2086", "08-Dec-2026")}
                            </td>
                            <td data-native-key="leads-teaas-2087">
                              {ui.text("leads-teaas-2088", "Naveen Kumar S")}
                              <span
                                className={ui.className("leads-teaas-2089", "sub")}
                                data-native-key="leads-teaas-2089"
                              >
                                {ui.text("leads-teaas-2090", "Andhra Pradesh")}
                              </span>
                            </td>
                            <td data-native-key="leads-teaas-2091">
                              <div
                                className={ui.className("leads-teaas-2092", "menu")}
                                data-native-key="leads-teaas-2092"
                              >
                                <span
                                  className={ui.className("leads-teaas-2093", "ico v4menu-b")}
                                  role={"button"}
                                  tabIndex={"0"}
                                  aria-haspopup={"menu"}
                                  title={"More actions"}
                                  data-native-key="leads-teaas-2093"
                                  onClick={(event) => ui.activate("leads-teaas-2093", event)}
                                >
                                  <svg
                                    width={"16"}
                                    height={"16"}
                                    viewBox={"0 0 24 24"}
                                    fill={"none"}
                                    stroke={"currentColor"}
                                    strokeWidth={"1.8"}
                                    strokeLinecap={"round"}
                                    strokeLinejoin={"round"}
                                    data-native-key="leads-teaas-2094"
                                  >
                                    <circle
                                      cx={"5"}
                                      cy={"12"}
                                      r={"1.6"}
                                      fill={"currentColor"}
                                      data-native-key="leads-teaas-2095"
                                    ></circle>
                                    <circle
                                      cx={"12"}
                                      cy={"12"}
                                      r={"1.6"}
                                      fill={"currentColor"}
                                      data-native-key="leads-teaas-2096"
                                    ></circle>
                                    <circle
                                      cx={"19"}
                                      cy={"12"}
                                      r={"1.6"}
                                      fill={"currentColor"}
                                      data-native-key="leads-teaas-2097"
                                    ></circle>
                                  </svg>
                                </span>
                              </div>
                            </td>
                          </tr>
                        )}
                        {ui.visible("leads-teaas-2098") && (
                          <tr
                            className={ui.className("leads-teaas-2098", " ")}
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
                            data-native-key="leads-teaas-2098"
                            onClick={(event) => ui.activate("leads-teaas-2098", event)}
                          >
                            <td
                              className={ui.className("leads-teaas-2099", "sno")}
                              aria-label={"S.No"}
                              data-native-key="leads-teaas-2099"
                            ></td>
                            <td data-native-key="leads-teaas-2100">
                              <span
                                className={ui.className("leads-teaas-2101", "co v4lk")}
                                role={"link"}
                                tabIndex={"0"}
                                title={"Open the lead page"}
                                data-native-key="leads-teaas-2101"
                                onClick={(event) => ui.activate("leads-teaas-2101", event)}
                              >
                                {ui.text("leads-teaas-2102", "Bharat Polymers")}
                              </span>
                              <span
                                className={ui.className("leads-teaas-2103", "sub")}
                                data-native-key="leads-teaas-2103"
                              >
                                {ui.text("leads-teaas-2104", "Steam boiler · 2 TPH · ")}
                                <span
                                  className={ui.className("leads-teaas-2105", "mono")}
                                  data-native-key="leads-teaas-2105"
                                >
                                  {ui.text("leads-teaas-2106", "L-0176")}
                                </span>
                              </span>
                            </td>
                            <td data-native-key="leads-teaas-2107">
                              {ui.text("leads-teaas-2108", "Jeedimetla")}
                              <span
                                className={ui.className("leads-teaas-2109", "sub")}
                                data-native-key="leads-teaas-2109"
                              >
                                {ui.text("leads-teaas-2110", "Telangana")}
                              </span>
                            </td>
                            <td data-native-key="leads-teaas-2111">
                              {ui.text("leads-teaas-2112", "Plastics & PVC")}
                            </td>
                            <td data-native-key="leads-teaas-2113">
                              {ui.text("leads-teaas-2114", "Lakshmi")}
                              <span
                                className={ui.className("leads-teaas-2115", "sub")}
                                data-native-key="leads-teaas-2115"
                              >
                                {ui.text("leads-teaas-2116", "Admin Head")}
                              </span>
                              <div style={{ marginTop: "4px" }} data-native-key="leads-teaas-2117">
                                <a
                                  className={ui.className("leads-teaas-2118", "ico")}
                                  href={"tel:+919000020176"}
                                  title={"Call +91 90000 20176"}
                                  data-native-key="leads-teaas-2118"
                                  onClick={(event) => ui.activate("leads-teaas-2118", event)}
                                >
                                  <svg
                                    width={"16"}
                                    height={"16"}
                                    viewBox={"0 0 24 24"}
                                    fill={"none"}
                                    stroke={"currentColor"}
                                    strokeWidth={"1.8"}
                                    strokeLinecap={"round"}
                                    strokeLinejoin={"round"}
                                    data-native-key="leads-teaas-2119"
                                  >
                                    <path
                                      d={
                                        "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.6a2 2 0 0 1-.5 2.1L8 9.7a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.8.3 1.7.5 2.6.7a2 2 0 0 1 1.7 2z"
                                      }
                                      data-native-key="leads-teaas-2120"
                                    ></path>
                                  </svg>
                                </a>
                                <a
                                  className={ui.className("leads-teaas-2121", "ico wa")}
                                  href={
                                    "https://wa.me/919000020176?text=Hello%20Lakshmi%2C%20this%20is%20Sneha%20Verma%20from%20Clear%20Energy%20about%20LPG%20for%20Bharat%20Polymers."
                                  }
                                  title={"WhatsApp +91 90000 20176"}
                                  target={"_blank"}
                                  rel={"noopener"}
                                  data-native-key="leads-teaas-2121"
                                  onClick={(event) => ui.activate("leads-teaas-2121", event)}
                                >
                                  <svg
                                    width={"13"}
                                    height={"13"}
                                    viewBox={"0 0 24 24"}
                                    fill={"currentColor"}
                                    data-native-key="leads-teaas-2122"
                                  >
                                    <path
                                      d={
                                        "M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1l-.9 1.1c-.2.2-.3.2-.6.1-1.6-.8-2.9-2-3.9-3.7-.1-.3 0-.4.1-.6l.6-.8c.1-.2.1-.4 0-.6l-.9-2.1c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.1 1.1-1.1 2.7s1.2 3.2 1.3 3.4c.2.2 2.3 3.6 5.7 5 .8.3 1.4.5 1.9.7.8.2 1.5.2 2.1.1.6-.1 1.8-.8 2.1-1.5.3-.7.3-1.3.2-1.5-.1-.1-.3-.2-.7-.3zM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z"
                                      }
                                      data-native-key="leads-teaas-2123"
                                    ></path>
                                  </svg>
                                </a>
                              </div>
                            </td>
                            <td
                              className={ui.className("leads-teaas-2124", "nowrap")}
                              data-native-key="leads-teaas-2124"
                            >
                              {ui.text("leads-teaas-2125", "HSD / diesel")}
                            </td>
                            <td
                              className={ui.className("leads-teaas-2126", "r num")}
                              data-native-key="leads-teaas-2126"
                            >
                              {ui.text("leads-teaas-2127", "6,000")}
                              <span
                                className={ui.className("leads-teaas-2128", "sub")}
                                data-native-key="leads-teaas-2128"
                              >
                                {ui.text("leads-teaas-2129", "12 L/hr")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-teaas-2130", "r num")}
                              data-native-key="leads-teaas-2130"
                            >
                              {ui.text("leads-teaas-2131", "16")}
                            </td>
                            <td
                              className={ui.className("leads-teaas-2132", "r num")}
                              data-native-key="leads-teaas-2132"
                            >
                              {ui.text("leads-teaas-2133", "3,900")}
                              <span
                                className={ui.className("leads-teaas-2134", "sub")}
                                data-native-key="leads-teaas-2134"
                              >
                                {ui.text("leads-teaas-2135", "8 kg/hr")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-teaas-2136", "r num")}
                              data-native-key="leads-teaas-2136"
                            >
                              {ui.text("leads-teaas-2137", "₹1,19,584")}
                              <span
                                className={ui.className("leads-teaas-2138", "sub")}
                                data-native-key="leads-teaas-2138"
                              >
                                {ui.text("leads-teaas-2139", "₹249/hr · 20.1%")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-teaas-2140", "r num")}
                              data-native-key="leads-teaas-2140"
                            >
                              <b data-native-key="leads-teaas-2141">{ui.text("leads-teaas-2142", "52")}</b>
                              <span
                                className={ui.className("leads-teaas-2143", "scorebar")}
                                data-native-key="leads-teaas-2143"
                              >
                                <i style={{ width: "52%" }} data-native-key="leads-teaas-2144"></i>
                              </span>
                              <br data-native-key="leads-teaas-2145" />
                              <span
                                className={ui.className("leads-teaas-2146", "pill warm")}
                                data-native-key="leads-teaas-2146"
                              >
                                {ui.text("leads-teaas-2147", "Medium")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-teaas-2148", "nowrap")}
                              data-native-key="leads-teaas-2148"
                            >
                              <span
                                className={ui.className("leads-teaas-2149", "pill stage")}
                                data-native-key="leads-teaas-2149"
                              >
                                {ui.text("leads-teaas-2150", "Contacted")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-teaas-2151", "nowrap due-over")}
                              data-native-key="leads-teaas-2151"
                            >
                              {ui.text("leads-teaas-2152", "01-Dec-2026")}
                              <span
                                className={ui.className("leads-teaas-2153", "sub")}
                                data-native-key="leads-teaas-2153"
                              >
                                {ui.text("leads-teaas-2154", "overdue · task open")}
                              </span>
                            </td>
                            <td data-native-key="leads-teaas-2155">
                              {ui.text("leads-teaas-2156", "Ravi Kumar")}
                              <span
                                className={ui.className("leads-teaas-2157", "sub")}
                                data-native-key="leads-teaas-2157"
                              >
                                {ui.text("leads-teaas-2158", "Telangana")}
                              </span>
                            </td>
                            <td data-native-key="leads-teaas-2159">
                              <div
                                className={ui.className("leads-teaas-2160", "menu")}
                                data-native-key="leads-teaas-2160"
                              >
                                <span
                                  className={ui.className("leads-teaas-2161", "ico v4menu-b")}
                                  role={"button"}
                                  tabIndex={"0"}
                                  aria-haspopup={"menu"}
                                  title={"More actions"}
                                  data-native-key="leads-teaas-2161"
                                  onClick={(event) => ui.activate("leads-teaas-2161", event)}
                                >
                                  <svg
                                    width={"16"}
                                    height={"16"}
                                    viewBox={"0 0 24 24"}
                                    fill={"none"}
                                    stroke={"currentColor"}
                                    strokeWidth={"1.8"}
                                    strokeLinecap={"round"}
                                    strokeLinejoin={"round"}
                                    data-native-key="leads-teaas-2162"
                                  >
                                    <circle
                                      cx={"5"}
                                      cy={"12"}
                                      r={"1.6"}
                                      fill={"currentColor"}
                                      data-native-key="leads-teaas-2163"
                                    ></circle>
                                    <circle
                                      cx={"12"}
                                      cy={"12"}
                                      r={"1.6"}
                                      fill={"currentColor"}
                                      data-native-key="leads-teaas-2164"
                                    ></circle>
                                    <circle
                                      cx={"19"}
                                      cy={"12"}
                                      r={"1.6"}
                                      fill={"currentColor"}
                                      data-native-key="leads-teaas-2165"
                                    ></circle>
                                  </svg>
                                </span>
                                <div
                                  className={ui.className("leads-teaas-2166", "dropdown")}
                                  hidden={true}
                                  data-native-key="leads-teaas-2166"
                                >
                                  <div data-native-key="leads-teaas-2167">
                                    <svg
                                      width={"16"}
                                      height={"16"}
                                      viewBox={"0 0 24 24"}
                                      fill={"none"}
                                      stroke={"currentColor"}
                                      strokeWidth={"1.8"}
                                      strokeLinecap={"round"}
                                      strokeLinejoin={"round"}
                                      data-native-key="leads-teaas-2168"
                                    >
                                      <path
                                        d={"M4 20h4l10-10-4-4L4 16z"}
                                        data-native-key="leads-teaas-2169"
                                      ></path>
                                    </svg>
                                    {ui.text("leads-teaas-2170", " Edit lead")}
                                  </div>
                                  <div data-native-key="leads-teaas-2171">
                                    <svg
                                      width={"16"}
                                      height={"16"}
                                      viewBox={"0 0 24 24"}
                                      fill={"none"}
                                      stroke={"currentColor"}
                                      strokeWidth={"1.8"}
                                      strokeLinecap={"round"}
                                      strokeLinejoin={"round"}
                                      data-native-key="leads-teaas-2172"
                                    >
                                      <rect
                                        x={"3"}
                                        y={"3"}
                                        width={"18"}
                                        height={"18"}
                                        rx={"2"}
                                        data-native-key="leads-teaas-2173"
                                      ></rect>
                                      <path d={"M9 11l2 2 4-4"} data-native-key="leads-teaas-2174"></path>
                                    </svg>
                                    {ui.text("leads-teaas-2175", " Create follow-up task")}
                                  </div>
                                  <div
                                    className={ui.className("leads-teaas-2176", "pb-gen")}
                                    data-native-key="leads-teaas-2176"
                                  >
                                    <svg
                                      width={"16"}
                                      height={"16"}
                                      viewBox={"0 0 24 24"}
                                      fill={"none"}
                                      stroke={"currentColor"}
                                      strokeWidth={"1.8"}
                                      strokeLinecap={"round"}
                                      strokeLinejoin={"round"}
                                      data-native-key="leads-teaas-2177"
                                    >
                                      <path d={"M6 2h8l6 6v14H6z"} data-native-key="leads-teaas-2178"></path>
                                      <path
                                        d={"M14 2v6h6M9 13h6M9 17h6"}
                                        data-native-key="leads-teaas-2179"
                                      ></path>
                                    </svg>
                                    {ui.text("leads-teaas-2180", " Generate proposal")}
                                  </div>
                                  <div data-native-key="leads-teaas-2181">
                                    <svg
                                      width={"16"}
                                      height={"16"}
                                      viewBox={"0 0 24 24"}
                                      fill={"none"}
                                      stroke={"currentColor"}
                                      strokeWidth={"1.8"}
                                      strokeLinecap={"round"}
                                      strokeLinejoin={"round"}
                                      data-native-key="leads-teaas-2182"
                                    >
                                      <path
                                        d={"M12 3v12M6 11l6 6 6-6M4 21h16"}
                                        data-native-key="leads-teaas-2183"
                                      ></path>
                                    </svg>
                                    {ui.text("leads-teaas-2184", " Download estimate")}
                                  </div>
                                  <hr data-native-key="leads-teaas-2185" />
                                  <div
                                    className={ui.className("leads-teaas-2186", "danger")}
                                    data-native-key="leads-teaas-2186"
                                  >
                                    <svg
                                      width={"16"}
                                      height={"16"}
                                      viewBox={"0 0 24 24"}
                                      fill={"none"}
                                      stroke={"currentColor"}
                                      strokeWidth={"1.8"}
                                      strokeLinecap={"round"}
                                      strokeLinejoin={"round"}
                                      data-native-key="leads-teaas-2187"
                                    >
                                      <path
                                        d={"M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14"}
                                        data-native-key="leads-teaas-2188"
                                      ></path>
                                    </svg>
                                    {ui.text("leads-teaas-2189", " Move to trash")}
                                  </div>
                                </div>
                                <span
                                  className={ui.className("leads-teaas-2190", "mk")}
                                  data-native-key="leads-teaas-2190"
                                >
                                  {ui.text("leads-teaas-2191", "10")}
                                </span>
                              </div>
                            </td>
                          </tr>
                        )}
                        {ui.visible("leads-teaas-2192") && (
                          <tr
                            className={ui.className("leads-teaas-2192", " ")}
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
                            data-native-key="leads-teaas-2192"
                            onClick={(event) => ui.activate("leads-teaas-2192", event)}
                          >
                            <td
                              className={ui.className("leads-teaas-2193", "sno")}
                              aria-label={"S.No"}
                              data-native-key="leads-teaas-2193"
                            ></td>
                            <td data-native-key="leads-teaas-2194">
                              <span
                                className={ui.className("leads-teaas-2195", "co v4lk")}
                                role={"link"}
                                tabIndex={"0"}
                                title={"Open the lead page"}
                                data-native-key="leads-teaas-2195"
                                onClick={(event) => ui.activate("leads-teaas-2195", event)}
                              >
                                {ui.text("leads-teaas-2196", "SAPL Industries")}
                              </span>
                              <span
                                className={ui.className("leads-teaas-2197", "sub")}
                                data-native-key="leads-teaas-2197"
                              >
                                {ui.text("leads-teaas-2198", "Steam boiler · 3 TPH · ")}
                                <span
                                  className={ui.className("leads-teaas-2199", "mono")}
                                  data-native-key="leads-teaas-2199"
                                >
                                  {ui.text("leads-teaas-2200", "L-0372")}
                                </span>
                              </span>
                            </td>
                            <td data-native-key="leads-teaas-2201">
                              {ui.text("leads-teaas-2202", "Patancheru")}
                              <span
                                className={ui.className("leads-teaas-2203", "sub")}
                                data-native-key="leads-teaas-2203"
                              >
                                {ui.text("leads-teaas-2204", "Telangana")}
                              </span>
                            </td>
                            <td data-native-key="leads-teaas-2205">
                              {ui.text("leads-teaas-2206", "Chemicals, dyes & paints")}
                            </td>
                            <td data-native-key="leads-teaas-2207">
                              {ui.text("leads-teaas-2208", "S. Agarwal")}
                              <span
                                className={ui.className("leads-teaas-2209", "sub")}
                                data-native-key="leads-teaas-2209"
                              >
                                {ui.text("leads-teaas-2210", "Director")}
                              </span>
                              <div style={{ marginTop: "4px" }} data-native-key="leads-teaas-2211">
                                <a
                                  className={ui.className("leads-teaas-2212", "ico")}
                                  href={"tel:+919000020372"}
                                  title={"Call +91 90000 20372"}
                                  data-native-key="leads-teaas-2212"
                                  onClick={(event) => ui.activate("leads-teaas-2212", event)}
                                >
                                  <svg
                                    width={"16"}
                                    height={"16"}
                                    viewBox={"0 0 24 24"}
                                    fill={"none"}
                                    stroke={"currentColor"}
                                    strokeWidth={"1.8"}
                                    strokeLinecap={"round"}
                                    strokeLinejoin={"round"}
                                    data-native-key="leads-teaas-2213"
                                  >
                                    <path
                                      d={
                                        "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.6a2 2 0 0 1-.5 2.1L8 9.7a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.8.3 1.7.5 2.6.7a2 2 0 0 1 1.7 2z"
                                      }
                                      data-native-key="leads-teaas-2214"
                                    ></path>
                                  </svg>
                                </a>
                                <a
                                  className={ui.className("leads-teaas-2215", "ico wa")}
                                  href={
                                    "https://wa.me/919000020372?text=Hello%20S.%2C%20this%20is%20Sneha%20Verma%20from%20Clear%20Energy%20about%20LPG%20for%20SAPL%20Industries."
                                  }
                                  title={"WhatsApp +91 90000 20372"}
                                  target={"_blank"}
                                  rel={"noopener"}
                                  data-native-key="leads-teaas-2215"
                                  onClick={(event) => ui.activate("leads-teaas-2215", event)}
                                >
                                  <svg
                                    width={"13"}
                                    height={"13"}
                                    viewBox={"0 0 24 24"}
                                    fill={"currentColor"}
                                    data-native-key="leads-teaas-2216"
                                  >
                                    <path
                                      d={
                                        "M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1l-.9 1.1c-.2.2-.3.2-.6.1-1.6-.8-2.9-2-3.9-3.7-.1-.3 0-.4.1-.6l.6-.8c.1-.2.1-.4 0-.6l-.9-2.1c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.1 1.1-1.1 2.7s1.2 3.2 1.3 3.4c.2.2 2.3 3.6 5.7 5 .8.3 1.4.5 1.9.7.8.2 1.5.2 2.1.1.6-.1 1.8-.8 2.1-1.5.3-.7.3-1.3.2-1.5-.1-.1-.3-.2-.7-.3zM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z"
                                      }
                                      data-native-key="leads-teaas-2217"
                                    ></path>
                                  </svg>
                                </a>
                              </div>
                            </td>
                            <td
                              className={ui.className("leads-teaas-2218", "nowrap")}
                              data-native-key="leads-teaas-2218"
                            >
                              {ui.text("leads-teaas-2219", "HSD / diesel")}
                            </td>
                            <td
                              className={ui.className("leads-teaas-2220", "r num")}
                              data-native-key="leads-teaas-2220"
                            >
                              {ui.text("leads-teaas-2221", "12,000")}
                              <span
                                className={ui.className("leads-teaas-2222", "sub")}
                                data-native-key="leads-teaas-2222"
                              >
                                {ui.text("leads-teaas-2223", "25 L/hr")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-teaas-2224", "r num")}
                              data-native-key="leads-teaas-2224"
                            >
                              {ui.text("leads-teaas-2225", "16")}
                            </td>
                            <td
                              className={ui.className("leads-teaas-2226", "r num")}
                              data-native-key="leads-teaas-2226"
                            >
                              {ui.text("leads-teaas-2227", "7,800")}
                              <span
                                className={ui.className("leads-teaas-2228", "sub")}
                                data-native-key="leads-teaas-2228"
                              >
                                {ui.text("leads-teaas-2229", "16 kg/hr")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-teaas-2230", "r num")}
                              data-native-key="leads-teaas-2230"
                            >
                              {ui.text("leads-teaas-2231", "₹2,39,167")}
                              <span
                                className={ui.className("leads-teaas-2232", "sub")}
                                data-native-key="leads-teaas-2232"
                              >
                                {ui.text("leads-teaas-2233", "₹498/hr · 20.1%")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-teaas-2234", "r num")}
                              data-native-key="leads-teaas-2234"
                            >
                              <b data-native-key="leads-teaas-2235">{ui.text("leads-teaas-2236", "48")}</b>
                              <span
                                className={ui.className("leads-teaas-2237", "scorebar")}
                                data-native-key="leads-teaas-2237"
                              >
                                <i style={{ width: "48%" }} data-native-key="leads-teaas-2238"></i>
                              </span>
                              <br data-native-key="leads-teaas-2239" />
                              <span
                                className={ui.className("leads-teaas-2240", "pill warm")}
                                data-native-key="leads-teaas-2240"
                              >
                                {ui.text("leads-teaas-2241", "Medium")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-teaas-2242", "nowrap")}
                              data-native-key="leads-teaas-2242"
                            >
                              <span
                                className={ui.className("leads-teaas-2243", "pill stage")}
                                data-native-key="leads-teaas-2243"
                              >
                                {ui.text("leads-teaas-2244", "On Hold")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-teaas-2245", "nowrap ")}
                              data-native-key="leads-teaas-2245"
                            >
                              {ui.text("leads-teaas-2246", "15-Dec-2026")}
                            </td>
                            <td data-native-key="leads-teaas-2247">
                              {ui.text("leads-teaas-2248", "Dhiraj")}
                              <span
                                className={ui.className("leads-teaas-2249", "sub")}
                                data-native-key="leads-teaas-2249"
                              >
                                {ui.text("leads-teaas-2250", "Telangana")}
                              </span>
                            </td>
                            <td data-native-key="leads-teaas-2251">
                              <div
                                className={ui.className("leads-teaas-2252", "menu")}
                                data-native-key="leads-teaas-2252"
                              >
                                <span
                                  className={ui.className("leads-teaas-2253", "ico v4menu-b")}
                                  role={"button"}
                                  tabIndex={"0"}
                                  aria-haspopup={"menu"}
                                  title={"More actions"}
                                  data-native-key="leads-teaas-2253"
                                  onClick={(event) => ui.activate("leads-teaas-2253", event)}
                                >
                                  <svg
                                    width={"16"}
                                    height={"16"}
                                    viewBox={"0 0 24 24"}
                                    fill={"none"}
                                    stroke={"currentColor"}
                                    strokeWidth={"1.8"}
                                    strokeLinecap={"round"}
                                    strokeLinejoin={"round"}
                                    data-native-key="leads-teaas-2254"
                                  >
                                    <circle
                                      cx={"5"}
                                      cy={"12"}
                                      r={"1.6"}
                                      fill={"currentColor"}
                                      data-native-key="leads-teaas-2255"
                                    ></circle>
                                    <circle
                                      cx={"12"}
                                      cy={"12"}
                                      r={"1.6"}
                                      fill={"currentColor"}
                                      data-native-key="leads-teaas-2256"
                                    ></circle>
                                    <circle
                                      cx={"19"}
                                      cy={"12"}
                                      r={"1.6"}
                                      fill={"currentColor"}
                                      data-native-key="leads-teaas-2257"
                                    ></circle>
                                  </svg>
                                </span>
                                <div
                                  className={ui.className("leads-teaas-2258", "dropdown")}
                                  hidden={true}
                                  data-native-key="leads-teaas-2258"
                                >
                                  <div data-native-key="leads-teaas-2259">
                                    <svg
                                      width={"16"}
                                      height={"16"}
                                      viewBox={"0 0 24 24"}
                                      fill={"none"}
                                      stroke={"currentColor"}
                                      strokeWidth={"1.8"}
                                      strokeLinecap={"round"}
                                      strokeLinejoin={"round"}
                                      data-native-key="leads-teaas-2260"
                                    >
                                      <path
                                        d={"M4 20h4l10-10-4-4L4 16z"}
                                        data-native-key="leads-teaas-2261"
                                      ></path>
                                    </svg>
                                    {ui.text("leads-teaas-2262", " Edit lead")}
                                  </div>
                                  <div data-native-key="leads-teaas-2263">
                                    <svg
                                      width={"16"}
                                      height={"16"}
                                      viewBox={"0 0 24 24"}
                                      fill={"none"}
                                      stroke={"currentColor"}
                                      strokeWidth={"1.8"}
                                      strokeLinecap={"round"}
                                      strokeLinejoin={"round"}
                                      data-native-key="leads-teaas-2264"
                                    >
                                      <rect
                                        x={"3"}
                                        y={"3"}
                                        width={"18"}
                                        height={"18"}
                                        rx={"2"}
                                        data-native-key="leads-teaas-2265"
                                      ></rect>
                                      <path d={"M9 11l2 2 4-4"} data-native-key="leads-teaas-2266"></path>
                                    </svg>
                                    {ui.text("leads-teaas-2267", " Create follow-up task")}
                                  </div>
                                  <div
                                    className={ui.className("leads-teaas-2268", "pb-gen")}
                                    data-native-key="leads-teaas-2268"
                                  >
                                    <svg
                                      width={"16"}
                                      height={"16"}
                                      viewBox={"0 0 24 24"}
                                      fill={"none"}
                                      stroke={"currentColor"}
                                      strokeWidth={"1.8"}
                                      strokeLinecap={"round"}
                                      strokeLinejoin={"round"}
                                      data-native-key="leads-teaas-2269"
                                    >
                                      <path d={"M6 2h8l6 6v14H6z"} data-native-key="leads-teaas-2270"></path>
                                      <path
                                        d={"M14 2v6h6M9 13h6M9 17h6"}
                                        data-native-key="leads-teaas-2271"
                                      ></path>
                                    </svg>
                                    {ui.text("leads-teaas-2272", " Generate proposal")}
                                  </div>
                                  <div data-native-key="leads-teaas-2273">
                                    <svg
                                      width={"16"}
                                      height={"16"}
                                      viewBox={"0 0 24 24"}
                                      fill={"none"}
                                      stroke={"currentColor"}
                                      strokeWidth={"1.8"}
                                      strokeLinecap={"round"}
                                      strokeLinejoin={"round"}
                                      data-native-key="leads-teaas-2274"
                                    >
                                      <path
                                        d={"M12 3v12M6 11l6 6 6-6M4 21h16"}
                                        data-native-key="leads-teaas-2275"
                                      ></path>
                                    </svg>
                                    {ui.text("leads-teaas-2276", " Download estimate")}
                                  </div>
                                  <hr data-native-key="leads-teaas-2277" />
                                  <div
                                    className={ui.className("leads-teaas-2278", "danger")}
                                    data-native-key="leads-teaas-2278"
                                  >
                                    <svg
                                      width={"16"}
                                      height={"16"}
                                      viewBox={"0 0 24 24"}
                                      fill={"none"}
                                      stroke={"currentColor"}
                                      strokeWidth={"1.8"}
                                      strokeLinecap={"round"}
                                      strokeLinejoin={"round"}
                                      data-native-key="leads-teaas-2279"
                                    >
                                      <path
                                        d={"M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14"}
                                        data-native-key="leads-teaas-2280"
                                      ></path>
                                    </svg>
                                    {ui.text("leads-teaas-2281", " Move to trash")}
                                  </div>
                                </div>
                                <span
                                  className={ui.className("leads-teaas-2282", "mk")}
                                  data-native-key="leads-teaas-2282"
                                >
                                  {ui.text("leads-teaas-2283", "10")}
                                </span>
                              </div>
                            </td>
                          </tr>
                        )}
                        {ui.visible("leads-teaas-2284") && (
                          <tr
                            className={ui.className("leads-teaas-2284", " ")}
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
                            data-native-key="leads-teaas-2284"
                            onClick={(event) => ui.activate("leads-teaas-2284", event)}
                          >
                            <td
                              className={ui.className("leads-teaas-2285", "sno")}
                              aria-label={"S.No"}
                              data-native-key="leads-teaas-2285"
                            ></td>
                            <td data-native-key="leads-teaas-2286">
                              <span
                                className={ui.className("leads-teaas-2287", "co v4lk")}
                                role={"link"}
                                tabIndex={"0"}
                                title={"Open the lead page"}
                                data-native-key="leads-teaas-2287"
                                onClick={(event) => ui.activate("leads-teaas-2287", event)}
                              >
                                {ui.text("leads-teaas-2288", "Nellore Aqua Feeds Ltd")}
                              </span>
                              <span
                                className={ui.className("leads-teaas-2289", "sub")}
                                data-native-key="leads-teaas-2289"
                              >
                                {ui.text("leads-teaas-2290", "Boiler · ")}
                                <span
                                  className={ui.className("leads-teaas-2291", "mono")}
                                  data-native-key="leads-teaas-2291"
                                >
                                  {ui.text("leads-teaas-2292", "L-0530")}
                                </span>
                              </span>
                            </td>
                            <td data-native-key="leads-teaas-2293">
                              {ui.text("leads-teaas-2294", "Nellore")}
                              <span
                                className={ui.className("leads-teaas-2295", "sub")}
                                data-native-key="leads-teaas-2295"
                              >
                                {ui.text("leads-teaas-2296", "Andhra Pradesh")}
                              </span>
                            </td>
                            <td data-native-key="leads-teaas-2297">
                              {ui.text("leads-teaas-2298", "Food processing")}
                            </td>
                            <td data-native-key="leads-teaas-2299">
                              <span
                                className={ui.className("leads-teaas-2300", "muted")}
                                data-native-key="leads-teaas-2300"
                              >
                                {ui.text("leads-teaas-2301", "—")}
                              </span>
                              <span
                                className={ui.className("leads-teaas-2302", "sub")}
                                data-native-key="leads-teaas-2302"
                              ></span>
                            </td>
                            <td
                              className={ui.className("leads-teaas-2303", "nowrap")}
                              data-native-key="leads-teaas-2303"
                            >
                              {ui.text("leads-teaas-2304", "HSD / diesel")}
                            </td>
                            <td
                              className={ui.className("leads-teaas-2305", "r num")}
                              data-native-key="leads-teaas-2305"
                            >
                              {ui.text("leads-teaas-2306", "31,200")}
                              <span
                                className={ui.className("leads-teaas-2307", "sub")}
                                data-native-key="leads-teaas-2307"
                              >
                                {ui.text("leads-teaas-2308", "100 L/hr")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-teaas-2309", "r num")}
                              data-native-key="leads-teaas-2309"
                            >
                              {ui.text("leads-teaas-2310", "12")}
                            </td>
                            <td
                              className={ui.className("leads-teaas-2311", "r num")}
                              data-native-key="leads-teaas-2311"
                            >
                              {ui.text("leads-teaas-2312", "20,280")}
                              <span
                                className={ui.className("leads-teaas-2313", "sub")}
                                data-native-key="leads-teaas-2313"
                              >
                                {ui.text("leads-teaas-2314", "65 kg/hr")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-teaas-2315", "r num")}
                              data-native-key="leads-teaas-2315"
                            >
                              {ui.text("leads-teaas-2316", "₹6,21,835")}
                              <span
                                className={ui.className("leads-teaas-2317", "sub")}
                                data-native-key="leads-teaas-2317"
                              >
                                {ui.text("leads-teaas-2318", "₹1,993/hr · 20.1%")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-teaas-2319", "r num")}
                              data-native-key="leads-teaas-2319"
                            >
                              <b data-native-key="leads-teaas-2320">{ui.text("leads-teaas-2321", "44")}</b>
                              <span
                                className={ui.className("leads-teaas-2322", "scorebar")}
                                data-native-key="leads-teaas-2322"
                              >
                                <i style={{ width: "44%" }} data-native-key="leads-teaas-2323"></i>
                              </span>
                              <br data-native-key="leads-teaas-2324" />
                              <span
                                className={ui.className("leads-teaas-2325", "pill cold")}
                                data-native-key="leads-teaas-2325"
                              >
                                {ui.text("leads-teaas-2326", "Low")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-teaas-2327", "nowrap")}
                              data-native-key="leads-teaas-2327"
                            >
                              <span
                                className={ui.className("leads-teaas-2328", "pill stage")}
                                data-native-key="leads-teaas-2328"
                              >
                                {ui.text("leads-teaas-2329", "New")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-teaas-2330", "nowrap due-over")}
                              data-native-key="leads-teaas-2330"
                            >
                              {ui.text("leads-teaas-2331", "02-Dec-2026")}
                              <span
                                className={ui.className("leads-teaas-2332", "sub")}
                                data-native-key="leads-teaas-2332"
                              >
                                {ui.text("leads-teaas-2333", "overdue · task open")}
                              </span>
                            </td>
                            <td data-native-key="leads-teaas-2334">
                              {ui.text("leads-teaas-2335", "Naveen Kumar S")}
                              <span
                                className={ui.className("leads-teaas-2336", "sub")}
                                data-native-key="leads-teaas-2336"
                              >
                                {ui.text("leads-teaas-2337", "Andhra Pradesh")}
                              </span>
                            </td>
                            <td data-native-key="leads-teaas-2338">
                              <div
                                className={ui.className("leads-teaas-2339", "menu")}
                                data-native-key="leads-teaas-2339"
                              >
                                <span
                                  className={ui.className("leads-teaas-2340", "ico v4menu-b")}
                                  role={"button"}
                                  tabIndex={"0"}
                                  aria-haspopup={"menu"}
                                  title={"More actions"}
                                  data-native-key="leads-teaas-2340"
                                  onClick={(event) => ui.activate("leads-teaas-2340", event)}
                                >
                                  <svg
                                    width={"16"}
                                    height={"16"}
                                    viewBox={"0 0 24 24"}
                                    fill={"none"}
                                    stroke={"currentColor"}
                                    strokeWidth={"1.8"}
                                    strokeLinecap={"round"}
                                    strokeLinejoin={"round"}
                                    data-native-key="leads-teaas-2341"
                                  >
                                    <circle
                                      cx={"5"}
                                      cy={"12"}
                                      r={"1.6"}
                                      fill={"currentColor"}
                                      data-native-key="leads-teaas-2342"
                                    ></circle>
                                    <circle
                                      cx={"12"}
                                      cy={"12"}
                                      r={"1.6"}
                                      fill={"currentColor"}
                                      data-native-key="leads-teaas-2343"
                                    ></circle>
                                    <circle
                                      cx={"19"}
                                      cy={"12"}
                                      r={"1.6"}
                                      fill={"currentColor"}
                                      data-native-key="leads-teaas-2344"
                                    ></circle>
                                  </svg>
                                </span>
                              </div>
                            </td>
                          </tr>
                        )}
                        {ui.visible("leads-teaas-2345") && (
                          <tr
                            className={ui.className("leads-teaas-2345", " ")}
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
                            data-native-key="leads-teaas-2345"
                            onClick={(event) => ui.activate("leads-teaas-2345", event)}
                          >
                            <td
                              className={ui.className("leads-teaas-2346", "sno")}
                              aria-label={"S.No"}
                              data-native-key="leads-teaas-2346"
                            ></td>
                            <td data-native-key="leads-teaas-2347">
                              <span
                                className={ui.className("leads-teaas-2348", "co v4lk")}
                                role={"link"}
                                tabIndex={"0"}
                                title={"Open the lead page"}
                                data-native-key="leads-teaas-2348"
                                onClick={(event) => ui.activate("leads-teaas-2348", event)}
                              >
                                {ui.text("leads-teaas-2349", "Vintage Coffee and Beverages Ltd")}
                              </span>
                              <span
                                className={ui.className("leads-teaas-2350", "sub")}
                                data-native-key="leads-teaas-2350"
                              >
                                {ui.text("leads-teaas-2351", "Dryer · ")}
                                <span
                                  className={ui.className("leads-teaas-2352", "mono")}
                                  data-native-key="leads-teaas-2352"
                                >
                                  {ui.text("leads-teaas-2353", "L-0434")}
                                </span>
                              </span>
                            </td>
                            <td data-native-key="leads-teaas-2354">
                              {ui.text("leads-teaas-2355", "Mahabubnagar")}
                              <span
                                className={ui.className("leads-teaas-2356", "sub")}
                                data-native-key="leads-teaas-2356"
                              >
                                {ui.text("leads-teaas-2357", "Telangana")}
                              </span>
                            </td>
                            <td data-native-key="leads-teaas-2358">
                              {ui.text("leads-teaas-2359", "Agro processing (rice, spices, tea, seeds)")}
                            </td>
                            <td data-native-key="leads-teaas-2360">
                              {ui.text("leads-teaas-2361", "Plant head (name to confirm)")}
                              <span
                                className={ui.className("leads-teaas-2362", "sub")}
                                data-native-key="leads-teaas-2362"
                              >
                                {ui.text("leads-teaas-2363", "Plant Head")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-teaas-2364", "nowrap")}
                              data-native-key="leads-teaas-2364"
                            >
                              {ui.text("leads-teaas-2365", "Furnace oil (FO)")}
                            </td>
                            <td
                              className={ui.className("leads-teaas-2366", "r num")}
                              data-native-key="leads-teaas-2366"
                            >
                              {ui.text("leads-teaas-2367", "—")}
                            </td>
                            <td
                              className={ui.className("leads-teaas-2368", "r num")}
                              data-native-key="leads-teaas-2368"
                            >
                              {ui.text("leads-teaas-2369", "—")}
                            </td>
                            <td
                              className={ui.className("leads-teaas-2370", "r num")}
                              data-native-key="leads-teaas-2370"
                            >
                              {ui.text("leads-teaas-2371", "—")}
                            </td>
                            <td
                              className={ui.className("leads-teaas-2372", "r num")}
                              data-native-key="leads-teaas-2372"
                            >
                              {ui.text("leads-teaas-2373", "—")}
                            </td>
                            <td
                              className={ui.className("leads-teaas-2374", "r num")}
                              data-native-key="leads-teaas-2374"
                            >
                              <b data-native-key="leads-teaas-2375">{ui.text("leads-teaas-2376", "26")}</b>
                              <span
                                className={ui.className("leads-teaas-2377", "scorebar")}
                                data-native-key="leads-teaas-2377"
                              >
                                <i style={{ width: "26%" }} data-native-key="leads-teaas-2378"></i>
                              </span>
                              <br data-native-key="leads-teaas-2379" />
                              <span
                                className={ui.className("leads-teaas-2380", "pill cold")}
                                data-native-key="leads-teaas-2380"
                              >
                                {ui.text("leads-teaas-2381", "Low")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-teaas-2382", "nowrap")}
                              data-native-key="leads-teaas-2382"
                            >
                              <span
                                className={ui.className("leads-teaas-2383", "pill stage")}
                                data-native-key="leads-teaas-2383"
                              >
                                {ui.text("leads-teaas-2384", "Contacted")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-teaas-2385", "nowrap ")}
                              data-native-key="leads-teaas-2385"
                            >
                              {ui.text("leads-teaas-2386", "06-Dec-2026")}
                            </td>
                            <td data-native-key="leads-teaas-2387">
                              <span
                                className={ui.className("leads-teaas-2388", "pill cold")}
                                data-native-key="leads-teaas-2388"
                              >
                                {ui.text("leads-teaas-2389", "Unassigned")}
                              </span>
                              <span
                                className={ui.className("leads-teaas-2390", "sub")}
                                data-native-key="leads-teaas-2390"
                              ></span>
                            </td>
                            <td data-native-key="leads-teaas-2391">
                              <div
                                className={ui.className("leads-teaas-2392", "menu")}
                                data-native-key="leads-teaas-2392"
                              >
                                <span
                                  className={ui.className("leads-teaas-2393", "ico v4menu-b")}
                                  role={"button"}
                                  tabIndex={"0"}
                                  aria-haspopup={"menu"}
                                  title={"More actions"}
                                  data-native-key="leads-teaas-2393"
                                  onClick={(event) => ui.activate("leads-teaas-2393", event)}
                                >
                                  <svg
                                    width={"16"}
                                    height={"16"}
                                    viewBox={"0 0 24 24"}
                                    fill={"none"}
                                    stroke={"currentColor"}
                                    strokeWidth={"1.8"}
                                    strokeLinecap={"round"}
                                    strokeLinejoin={"round"}
                                    data-native-key="leads-teaas-2394"
                                  >
                                    <circle
                                      cx={"5"}
                                      cy={"12"}
                                      r={"1.6"}
                                      fill={"currentColor"}
                                      data-native-key="leads-teaas-2395"
                                    ></circle>
                                    <circle
                                      cx={"12"}
                                      cy={"12"}
                                      r={"1.6"}
                                      fill={"currentColor"}
                                      data-native-key="leads-teaas-2396"
                                    ></circle>
                                    <circle
                                      cx={"19"}
                                      cy={"12"}
                                      r={"1.6"}
                                      fill={"currentColor"}
                                      data-native-key="leads-teaas-2397"
                                    ></circle>
                                  </svg>
                                </span>
                              </div>
                            </td>
                          </tr>
                        )}
                        {ui.visible("leads-teaas-2398") && (
                          <tr
                            className={ui.className("leads-teaas-2398", " ")}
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
                            data-native-key="leads-teaas-2398"
                            onClick={(event) => ui.activate("leads-teaas-2398", event)}
                          >
                            <td
                              className={ui.className("leads-teaas-2399", "sno")}
                              aria-label={"S.No"}
                              data-native-key="leads-teaas-2399"
                            ></td>
                            <td data-native-key="leads-teaas-2400">
                              <span
                                className={ui.className("leads-teaas-2401", "co v4lk")}
                                role={"link"}
                                tabIndex={"0"}
                                title={"Open the lead page"}
                                data-native-key="leads-teaas-2401"
                                onClick={(event) => ui.activate("leads-teaas-2401", event)}
                              >
                                {ui.text("leads-teaas-2402", "Sheela Foam Limited")}
                              </span>
                              <span
                                className={ui.className("leads-teaas-2403", "sub")}
                                data-native-key="leads-teaas-2403"
                              >
                                {ui.text("leads-teaas-2404", "Foam curing ovens · ")}
                                <span
                                  className={ui.className("leads-teaas-2405", "mono")}
                                  data-native-key="leads-teaas-2405"
                                >
                                  {ui.text("leads-teaas-2406", "L-0296")}
                                </span>
                              </span>
                            </td>
                            <td data-native-key="leads-teaas-2407">
                              {ui.text("leads-teaas-2408", "Medchal")}
                              <span
                                className={ui.className("leads-teaas-2409", "sub")}
                                data-native-key="leads-teaas-2409"
                              >
                                {ui.text("leads-teaas-2410", "Telangana")}
                              </span>
                            </td>
                            <td data-native-key="leads-teaas-2411">
                              {ui.text("leads-teaas-2412", "Foam, mattress & coir")}
                            </td>
                            <td data-native-key="leads-teaas-2413">
                              {ui.text("leads-teaas-2414", "R. Sharma")}
                              <span
                                className={ui.className("leads-teaas-2415", "sub")}
                                data-native-key="leads-teaas-2415"
                              >
                                {ui.text("leads-teaas-2416", "Plant Head")}
                              </span>
                              <div style={{ marginTop: "4px" }} data-native-key="leads-teaas-2417">
                                <a
                                  className={ui.className("leads-teaas-2418", "ico")}
                                  href={"tel:+919000020296"}
                                  title={"Call +91 90000 20296"}
                                  data-native-key="leads-teaas-2418"
                                  onClick={(event) => ui.activate("leads-teaas-2418", event)}
                                >
                                  <svg
                                    width={"16"}
                                    height={"16"}
                                    viewBox={"0 0 24 24"}
                                    fill={"none"}
                                    stroke={"currentColor"}
                                    strokeWidth={"1.8"}
                                    strokeLinecap={"round"}
                                    strokeLinejoin={"round"}
                                    data-native-key="leads-teaas-2419"
                                  >
                                    <path
                                      d={
                                        "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.6a2 2 0 0 1-.5 2.1L8 9.7a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.8.3 1.7.5 2.6.7a2 2 0 0 1 1.7 2z"
                                      }
                                      data-native-key="leads-teaas-2420"
                                    ></path>
                                  </svg>
                                </a>
                                <a
                                  className={ui.className("leads-teaas-2421", "ico wa")}
                                  href={
                                    "https://wa.me/919000020296?text=Hello%20R.%2C%20this%20is%20Sneha%20Verma%20from%20Clear%20Energy%20about%20LPG%20for%20Sheela%20Foam%20Limited."
                                  }
                                  title={"WhatsApp +91 90000 20296"}
                                  target={"_blank"}
                                  rel={"noopener"}
                                  data-native-key="leads-teaas-2421"
                                  onClick={(event) => ui.activate("leads-teaas-2421", event)}
                                >
                                  <svg
                                    width={"13"}
                                    height={"13"}
                                    viewBox={"0 0 24 24"}
                                    fill={"currentColor"}
                                    data-native-key="leads-teaas-2422"
                                  >
                                    <path
                                      d={
                                        "M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1l-.9 1.1c-.2.2-.3.2-.6.1-1.6-.8-2.9-2-3.9-3.7-.1-.3 0-.4.1-.6l.6-.8c.1-.2.1-.4 0-.6l-.9-2.1c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.1 1.1-1.1 2.7s1.2 3.2 1.3 3.4c.2.2 2.3 3.6 5.7 5 .8.3 1.4.5 1.9.7.8.2 1.5.2 2.1.1.6-.1 1.8-.8 2.1-1.5.3-.7.3-1.3.2-1.5-.1-.1-.3-.2-.7-.3zM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z"
                                      }
                                      data-native-key="leads-teaas-2423"
                                    ></path>
                                  </svg>
                                </a>
                              </div>
                            </td>
                            <td
                              className={ui.className("leads-teaas-2424", "nowrap")}
                              data-native-key="leads-teaas-2424"
                            >
                              {ui.text("leads-teaas-2425", "LPG (converted)")}
                            </td>
                            <td
                              className={ui.className("leads-teaas-2426", "r num")}
                              data-native-key="leads-teaas-2426"
                            >
                              {ui.text("leads-teaas-2427", "—")}
                            </td>
                            <td
                              className={ui.className("leads-teaas-2428", "r num")}
                              data-native-key="leads-teaas-2428"
                            >
                              {ui.text("leads-teaas-2429", "—")}
                            </td>
                            <td
                              className={ui.className("leads-teaas-2430", "r num")}
                              data-native-key="leads-teaas-2430"
                            >
                              {ui.text("leads-teaas-2431", "60,000")}
                              <span
                                className={ui.className("leads-teaas-2432", "sub")}
                                data-native-key="leads-teaas-2432"
                              >
                                {ui.text("leads-teaas-2433", "actual offtake")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-teaas-2434", "r num")}
                              data-native-key="leads-teaas-2434"
                            >
                              <span
                                className={ui.className("leads-teaas-2435", "muted")}
                                data-native-key="leads-teaas-2435"
                              >
                                {ui.text("leads-teaas-2436", "converted")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-teaas-2437", "r num")}
                              data-native-key="leads-teaas-2437"
                            >
                              <b data-native-key="leads-teaas-2438">{ui.text("leads-teaas-2439", "22")}</b>
                              <span
                                className={ui.className("leads-teaas-2440", "scorebar")}
                                data-native-key="leads-teaas-2440"
                              >
                                <i style={{ width: "22%" }} data-native-key="leads-teaas-2441"></i>
                              </span>
                              <br data-native-key="leads-teaas-2442" />
                              <span
                                className={ui.className("leads-teaas-2443", "pill won")}
                                data-native-key="leads-teaas-2443"
                              >
                                {ui.text("leads-teaas-2444", "Won")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-teaas-2445", "nowrap")}
                              data-native-key="leads-teaas-2445"
                            >
                              <span
                                className={ui.className("leads-teaas-2446", "pill stage")}
                                data-native-key="leads-teaas-2446"
                              >
                                {ui.text("leads-teaas-2447", "Won")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-teaas-2448", "nowrap ")}
                              data-native-key="leads-teaas-2448"
                            >
                              {ui.text("leads-teaas-2449", "—")}
                            </td>
                            <td data-native-key="leads-teaas-2450">
                              {ui.text("leads-teaas-2451", "Dhiraj")}
                              <span
                                className={ui.className("leads-teaas-2452", "sub")}
                                data-native-key="leads-teaas-2452"
                              >
                                {ui.text("leads-teaas-2453", "Telangana")}
                              </span>
                            </td>
                            <td data-native-key="leads-teaas-2454">
                              <div
                                className={ui.className("leads-teaas-2455", "menu")}
                                data-native-key="leads-teaas-2455"
                              >
                                <span
                                  className={ui.className("leads-teaas-2456", "ico v4menu-b")}
                                  role={"button"}
                                  tabIndex={"0"}
                                  aria-haspopup={"menu"}
                                  title={"More actions"}
                                  data-native-key="leads-teaas-2456"
                                  onClick={(event) => ui.activate("leads-teaas-2456", event)}
                                >
                                  <svg
                                    width={"16"}
                                    height={"16"}
                                    viewBox={"0 0 24 24"}
                                    fill={"none"}
                                    stroke={"currentColor"}
                                    strokeWidth={"1.8"}
                                    strokeLinecap={"round"}
                                    strokeLinejoin={"round"}
                                    data-native-key="leads-teaas-2457"
                                  >
                                    <circle
                                      cx={"5"}
                                      cy={"12"}
                                      r={"1.6"}
                                      fill={"currentColor"}
                                      data-native-key="leads-teaas-2458"
                                    ></circle>
                                    <circle
                                      cx={"12"}
                                      cy={"12"}
                                      r={"1.6"}
                                      fill={"currentColor"}
                                      data-native-key="leads-teaas-2459"
                                    ></circle>
                                    <circle
                                      cx={"19"}
                                      cy={"12"}
                                      r={"1.6"}
                                      fill={"currentColor"}
                                      data-native-key="leads-teaas-2460"
                                    ></circle>
                                  </svg>
                                </span>
                                <div
                                  className={ui.className("leads-teaas-2461", "dropdown")}
                                  hidden={true}
                                  data-native-key="leads-teaas-2461"
                                >
                                  <div data-native-key="leads-teaas-2462">
                                    <svg
                                      width={"16"}
                                      height={"16"}
                                      viewBox={"0 0 24 24"}
                                      fill={"none"}
                                      stroke={"currentColor"}
                                      strokeWidth={"1.8"}
                                      strokeLinecap={"round"}
                                      strokeLinejoin={"round"}
                                      data-native-key="leads-teaas-2463"
                                    >
                                      <path
                                        d={"M4 20h4l10-10-4-4L4 16z"}
                                        data-native-key="leads-teaas-2464"
                                      ></path>
                                    </svg>
                                    {ui.text("leads-teaas-2465", " Edit lead")}
                                  </div>
                                  <div data-native-key="leads-teaas-2466">
                                    <svg
                                      width={"16"}
                                      height={"16"}
                                      viewBox={"0 0 24 24"}
                                      fill={"none"}
                                      stroke={"currentColor"}
                                      strokeWidth={"1.8"}
                                      strokeLinecap={"round"}
                                      strokeLinejoin={"round"}
                                      data-native-key="leads-teaas-2467"
                                    >
                                      <rect
                                        x={"3"}
                                        y={"3"}
                                        width={"18"}
                                        height={"18"}
                                        rx={"2"}
                                        data-native-key="leads-teaas-2468"
                                      ></rect>
                                      <path d={"M9 11l2 2 4-4"} data-native-key="leads-teaas-2469"></path>
                                    </svg>
                                    {ui.text("leads-teaas-2470", " Create follow-up task")}
                                  </div>
                                  <div
                                    className={ui.className("leads-teaas-2471", "pb-gen")}
                                    data-native-key="leads-teaas-2471"
                                  >
                                    <svg
                                      width={"16"}
                                      height={"16"}
                                      viewBox={"0 0 24 24"}
                                      fill={"none"}
                                      stroke={"currentColor"}
                                      strokeWidth={"1.8"}
                                      strokeLinecap={"round"}
                                      strokeLinejoin={"round"}
                                      data-native-key="leads-teaas-2472"
                                    >
                                      <path d={"M6 2h8l6 6v14H6z"} data-native-key="leads-teaas-2473"></path>
                                      <path
                                        d={"M14 2v6h6M9 13h6M9 17h6"}
                                        data-native-key="leads-teaas-2474"
                                      ></path>
                                    </svg>
                                    {ui.text("leads-teaas-2475", " Generate proposal")}
                                  </div>
                                  <div data-native-key="leads-teaas-2476">
                                    <svg
                                      width={"16"}
                                      height={"16"}
                                      viewBox={"0 0 24 24"}
                                      fill={"none"}
                                      stroke={"currentColor"}
                                      strokeWidth={"1.8"}
                                      strokeLinecap={"round"}
                                      strokeLinejoin={"round"}
                                      data-native-key="leads-teaas-2477"
                                    >
                                      <path
                                        d={"M12 3v12M6 11l6 6 6-6M4 21h16"}
                                        data-native-key="leads-teaas-2478"
                                      ></path>
                                    </svg>
                                    {ui.text("leads-teaas-2479", " Download estimate")}
                                  </div>
                                  <hr data-native-key="leads-teaas-2480" />
                                  <div
                                    className={ui.className("leads-teaas-2481", "danger")}
                                    data-native-key="leads-teaas-2481"
                                  >
                                    <svg
                                      width={"16"}
                                      height={"16"}
                                      viewBox={"0 0 24 24"}
                                      fill={"none"}
                                      stroke={"currentColor"}
                                      strokeWidth={"1.8"}
                                      strokeLinecap={"round"}
                                      strokeLinejoin={"round"}
                                      data-native-key="leads-teaas-2482"
                                    >
                                      <path
                                        d={"M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14"}
                                        data-native-key="leads-teaas-2483"
                                      ></path>
                                    </svg>
                                    {ui.text("leads-teaas-2484", " Move to trash")}
                                  </div>
                                </div>
                                <span
                                  className={ui.className("leads-teaas-2485", "mk")}
                                  data-native-key="leads-teaas-2485"
                                >
                                  {ui.text("leads-teaas-2486", "10")}
                                </span>
                              </div>
                            </td>
                          </tr>
                        )}
                        {ui.visible("leads-teaas-2487") && (
                          <tr
                            className={ui.className("leads-teaas-2487", " ")}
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
                            data-native-key="leads-teaas-2487"
                            onClick={(event) => ui.activate("leads-teaas-2487", event)}
                          >
                            <td
                              className={ui.className("leads-teaas-2488", "sno")}
                              aria-label={"S.No"}
                              data-native-key="leads-teaas-2488"
                            ></td>
                            <td data-native-key="leads-teaas-2489">
                              <span
                                className={ui.className("leads-teaas-2490", "co v4lk")}
                                role={"link"}
                                tabIndex={"0"}
                                title={"Open the lead page"}
                                data-native-key="leads-teaas-2490"
                                onClick={(event) => ui.activate("leads-teaas-2490", event)}
                              >
                                {ui.text("leads-teaas-2491", "Telangana Foods")}
                              </span>
                              <span
                                className={ui.className("leads-teaas-2492", "sub")}
                                data-native-key="leads-teaas-2492"
                              >
                                {ui.text("leads-teaas-2493", "Boiler · Fryer · Oven · ")}
                                <span
                                  className={ui.className("leads-teaas-2494", "mono")}
                                  data-native-key="leads-teaas-2494"
                                >
                                  {ui.text("leads-teaas-2495", "L-0301")}
                                </span>
                              </span>
                            </td>
                            <td data-native-key="leads-teaas-2496">
                              {ui.text("leads-teaas-2497", "Hyderabad")}
                              <span
                                className={ui.className("leads-teaas-2498", "sub")}
                                data-native-key="leads-teaas-2498"
                              >
                                {ui.text("leads-teaas-2499", "Telangana")}
                              </span>
                            </td>
                            <td data-native-key="leads-teaas-2500">
                              {ui.text("leads-teaas-2501", "Food processing")}
                            </td>
                            <td data-native-key="leads-teaas-2502">
                              {ui.text("leads-teaas-2503", "—")}
                              <span
                                className={ui.className("leads-teaas-2504", "sub")}
                                data-native-key="leads-teaas-2504"
                              ></span>
                            </td>
                            <td
                              className={ui.className("leads-teaas-2505", "nowrap")}
                              data-native-key="leads-teaas-2505"
                            >
                              {ui.text("leads-teaas-2506", "LPG (converted)")}
                            </td>
                            <td
                              className={ui.className("leads-teaas-2507", "r num")}
                              data-native-key="leads-teaas-2507"
                            >
                              {ui.text("leads-teaas-2508", "—")}
                            </td>
                            <td
                              className={ui.className("leads-teaas-2509", "r num")}
                              data-native-key="leads-teaas-2509"
                            >
                              {ui.text("leads-teaas-2510", "—")}
                            </td>
                            <td
                              className={ui.className("leads-teaas-2511", "r num")}
                              data-native-key="leads-teaas-2511"
                            >
                              {ui.text("leads-teaas-2512", "1,50,000")}
                              <span
                                className={ui.className("leads-teaas-2513", "sub")}
                                data-native-key="leads-teaas-2513"
                              >
                                {ui.text("leads-teaas-2514", "actual offtake")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-teaas-2515", "r num")}
                              data-native-key="leads-teaas-2515"
                            >
                              <span
                                className={ui.className("leads-teaas-2516", "muted")}
                                data-native-key="leads-teaas-2516"
                              >
                                {ui.text("leads-teaas-2517", "converted")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-teaas-2518", "r num")}
                              data-native-key="leads-teaas-2518"
                            >
                              <b data-native-key="leads-teaas-2519">{ui.text("leads-teaas-2520", "22")}</b>
                              <span
                                className={ui.className("leads-teaas-2521", "scorebar")}
                                data-native-key="leads-teaas-2521"
                              >
                                <i style={{ width: "22%" }} data-native-key="leads-teaas-2522"></i>
                              </span>
                              <br data-native-key="leads-teaas-2523" />
                              <span
                                className={ui.className("leads-teaas-2524", "pill won")}
                                data-native-key="leads-teaas-2524"
                              >
                                {ui.text("leads-teaas-2525", "Won")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-teaas-2526", "nowrap")}
                              data-native-key="leads-teaas-2526"
                            >
                              <span
                                className={ui.className("leads-teaas-2527", "pill stage")}
                                data-native-key="leads-teaas-2527"
                              >
                                {ui.text("leads-teaas-2528", "Won")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-teaas-2529", "nowrap ")}
                              data-native-key="leads-teaas-2529"
                            >
                              {ui.text("leads-teaas-2530", "—")}
                            </td>
                            <td data-native-key="leads-teaas-2531">
                              {ui.text("leads-teaas-2532", "Sneha Verma")}
                              <span
                                className={ui.className("leads-teaas-2533", "sub")}
                                data-native-key="leads-teaas-2533"
                              >
                                {ui.text("leads-teaas-2534", "Telangana")}
                              </span>
                            </td>
                            <td data-native-key="leads-teaas-2535">
                              <div
                                className={ui.className("leads-teaas-2536", "menu")}
                                data-native-key="leads-teaas-2536"
                              >
                                <span
                                  className={ui.className("leads-teaas-2537", "ico v4menu-b")}
                                  role={"button"}
                                  tabIndex={"0"}
                                  aria-haspopup={"menu"}
                                  title={"More actions"}
                                  data-native-key="leads-teaas-2537"
                                  onClick={(event) => ui.activate("leads-teaas-2537", event)}
                                >
                                  <svg
                                    width={"16"}
                                    height={"16"}
                                    viewBox={"0 0 24 24"}
                                    fill={"none"}
                                    stroke={"currentColor"}
                                    strokeWidth={"1.8"}
                                    strokeLinecap={"round"}
                                    strokeLinejoin={"round"}
                                    data-native-key="leads-teaas-2538"
                                  >
                                    <circle
                                      cx={"5"}
                                      cy={"12"}
                                      r={"1.6"}
                                      fill={"currentColor"}
                                      data-native-key="leads-teaas-2539"
                                    ></circle>
                                    <circle
                                      cx={"12"}
                                      cy={"12"}
                                      r={"1.6"}
                                      fill={"currentColor"}
                                      data-native-key="leads-teaas-2540"
                                    ></circle>
                                    <circle
                                      cx={"19"}
                                      cy={"12"}
                                      r={"1.6"}
                                      fill={"currentColor"}
                                      data-native-key="leads-teaas-2541"
                                    ></circle>
                                  </svg>
                                </span>
                              </div>
                            </td>
                          </tr>
                        )}
                        {ui.visible("leads-teaas-2542") && (
                          <tr
                            className={ui.className("leads-teaas-2542", " ")}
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
                            data-native-key="leads-teaas-2542"
                            onClick={(event) => ui.activate("leads-teaas-2542", event)}
                          >
                            <td
                              className={ui.className("leads-teaas-2543", "sno")}
                              aria-label={"S.No"}
                              data-native-key="leads-teaas-2543"
                            ></td>
                            <td data-native-key="leads-teaas-2544">
                              <span
                                className={ui.className("leads-teaas-2545", "co v4lk")}
                                role={"link"}
                                tabIndex={"0"}
                                title={"Open the lead page"}
                                data-native-key="leads-teaas-2545"
                                onClick={(event) => ui.activate("leads-teaas-2545", event)}
                              >
                                {ui.text("leads-teaas-2546", "Unibic Biscuits")}
                              </span>
                              <span
                                className={ui.className("leads-teaas-2547", "sub")}
                                data-native-key="leads-teaas-2547"
                              >
                                {ui.text("leads-teaas-2548", "Tunnel oven · ")}
                                <span
                                  className={ui.className("leads-teaas-2549", "mono")}
                                  data-native-key="leads-teaas-2549"
                                >
                                  {ui.text("leads-teaas-2550", "L-0288")}
                                </span>
                              </span>
                            </td>
                            <td data-native-key="leads-teaas-2551">
                              {ui.text("leads-teaas-2552", "Hyderabad")}
                              <span
                                className={ui.className("leads-teaas-2553", "sub")}
                                data-native-key="leads-teaas-2553"
                              >
                                {ui.text("leads-teaas-2554", "Telangana")}
                              </span>
                            </td>
                            <td data-native-key="leads-teaas-2555">
                              {ui.text("leads-teaas-2556", "Bakery & biscuits")}
                            </td>
                            <td data-native-key="leads-teaas-2557">
                              {ui.text("leads-teaas-2558", "—")}
                              <span
                                className={ui.className("leads-teaas-2559", "sub")}
                                data-native-key="leads-teaas-2559"
                              ></span>
                            </td>
                            <td
                              className={ui.className("leads-teaas-2560", "nowrap")}
                              data-native-key="leads-teaas-2560"
                            >
                              {ui.text("leads-teaas-2561", "LPG (converted)")}
                            </td>
                            <td
                              className={ui.className("leads-teaas-2562", "r num")}
                              data-native-key="leads-teaas-2562"
                            >
                              {ui.text("leads-teaas-2563", "—")}
                            </td>
                            <td
                              className={ui.className("leads-teaas-2564", "r num")}
                              data-native-key="leads-teaas-2564"
                            >
                              {ui.text("leads-teaas-2565", "—")}
                            </td>
                            <td
                              className={ui.className("leads-teaas-2566", "r num")}
                              data-native-key="leads-teaas-2566"
                            >
                              {ui.text("leads-teaas-2567", "80,000")}
                              <span
                                className={ui.className("leads-teaas-2568", "sub")}
                                data-native-key="leads-teaas-2568"
                              >
                                {ui.text("leads-teaas-2569", "actual offtake")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-teaas-2570", "r num")}
                              data-native-key="leads-teaas-2570"
                            >
                              <span
                                className={ui.className("leads-teaas-2571", "muted")}
                                data-native-key="leads-teaas-2571"
                              >
                                {ui.text("leads-teaas-2572", "converted")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-teaas-2573", "r num")}
                              data-native-key="leads-teaas-2573"
                            >
                              <b data-native-key="leads-teaas-2574">{ui.text("leads-teaas-2575", "22")}</b>
                              <span
                                className={ui.className("leads-teaas-2576", "scorebar")}
                                data-native-key="leads-teaas-2576"
                              >
                                <i style={{ width: "22%" }} data-native-key="leads-teaas-2577"></i>
                              </span>
                              <br data-native-key="leads-teaas-2578" />
                              <span
                                className={ui.className("leads-teaas-2579", "pill won")}
                                data-native-key="leads-teaas-2579"
                              >
                                {ui.text("leads-teaas-2580", "Won")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-teaas-2581", "nowrap")}
                              data-native-key="leads-teaas-2581"
                            >
                              <span
                                className={ui.className("leads-teaas-2582", "pill stage")}
                                data-native-key="leads-teaas-2582"
                              >
                                {ui.text("leads-teaas-2583", "Won")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-teaas-2584", "nowrap ")}
                              data-native-key="leads-teaas-2584"
                            >
                              {ui.text("leads-teaas-2585", "—")}
                            </td>
                            <td data-native-key="leads-teaas-2586">
                              {ui.text("leads-teaas-2587", "Sneha Verma")}
                              <span
                                className={ui.className("leads-teaas-2588", "sub")}
                                data-native-key="leads-teaas-2588"
                              >
                                {ui.text("leads-teaas-2589", "Telangana")}
                              </span>
                            </td>
                            <td data-native-key="leads-teaas-2590">
                              <div
                                className={ui.className("leads-teaas-2591", "menu")}
                                data-native-key="leads-teaas-2591"
                              >
                                <span
                                  className={ui.className("leads-teaas-2592", "ico v4menu-b")}
                                  role={"button"}
                                  tabIndex={"0"}
                                  aria-haspopup={"menu"}
                                  title={"More actions"}
                                  data-native-key="leads-teaas-2592"
                                  onClick={(event) => ui.activate("leads-teaas-2592", event)}
                                >
                                  <svg
                                    width={"16"}
                                    height={"16"}
                                    viewBox={"0 0 24 24"}
                                    fill={"none"}
                                    stroke={"currentColor"}
                                    strokeWidth={"1.8"}
                                    strokeLinecap={"round"}
                                    strokeLinejoin={"round"}
                                    data-native-key="leads-teaas-2593"
                                  >
                                    <circle
                                      cx={"5"}
                                      cy={"12"}
                                      r={"1.6"}
                                      fill={"currentColor"}
                                      data-native-key="leads-teaas-2594"
                                    ></circle>
                                    <circle
                                      cx={"12"}
                                      cy={"12"}
                                      r={"1.6"}
                                      fill={"currentColor"}
                                      data-native-key="leads-teaas-2595"
                                    ></circle>
                                    <circle
                                      cx={"19"}
                                      cy={"12"}
                                      r={"1.6"}
                                      fill={"currentColor"}
                                      data-native-key="leads-teaas-2596"
                                    ></circle>
                                  </svg>
                                </span>
                              </div>
                            </td>
                          </tr>
                        )}
                        {ui.visible("leads-teaas-2597") && (
                          <tr
                            className={ui.className("leads-teaas-2597", " ")}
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
                            data-native-key="leads-teaas-2597"
                            onClick={(event) => ui.activate("leads-teaas-2597", event)}
                          >
                            <td
                              className={ui.className("leads-teaas-2598", "sno")}
                              aria-label={"S.No"}
                              data-native-key="leads-teaas-2598"
                            ></td>
                            <td data-native-key="leads-teaas-2599">
                              <span
                                className={ui.className("leads-teaas-2600", "co v4lk")}
                                role={"link"}
                                tabIndex={"0"}
                                title={"Open the lead page"}
                                data-native-key="leads-teaas-2600"
                                onClick={(event) => ui.activate("leads-teaas-2600", event)}
                              >
                                {ui.text("leads-teaas-2601", "Utkal Dairy Cooperative")}
                              </span>
                              <span
                                className={ui.className("leads-teaas-2602", "sub")}
                                data-native-key="leads-teaas-2602"
                              >
                                {ui.text("leads-teaas-2603", "Boiler · ")}
                                <span
                                  className={ui.className("leads-teaas-2604", "mono")}
                                  data-native-key="leads-teaas-2604"
                                >
                                  {ui.text("leads-teaas-2605", "L-0516")}
                                </span>
                              </span>
                            </td>
                            <td data-native-key="leads-teaas-2606">
                              {ui.text("leads-teaas-2607", "Bhubaneswar")}
                              <span
                                className={ui.className("leads-teaas-2608", "sub")}
                                data-native-key="leads-teaas-2608"
                              >
                                {ui.text("leads-teaas-2609", "Odisha")}
                              </span>
                            </td>
                            <td data-native-key="leads-teaas-2610">{ui.text("leads-teaas-2611", "Dairy")}</td>
                            <td data-native-key="leads-teaas-2612">
                              <span
                                className={ui.className("leads-teaas-2613", "muted")}
                                data-native-key="leads-teaas-2613"
                              >
                                {ui.text("leads-teaas-2614", "—")}
                              </span>
                              <span
                                className={ui.className("leads-teaas-2615", "sub")}
                                data-native-key="leads-teaas-2615"
                              ></span>
                            </td>
                            <td
                              className={ui.className("leads-teaas-2616", "nowrap")}
                              data-native-key="leads-teaas-2616"
                            >
                              {ui.text("leads-teaas-2617", "Indian coal (G-grade)")}
                            </td>
                            <td
                              className={ui.className("leads-teaas-2618", "r num")}
                              data-native-key="leads-teaas-2618"
                            >
                              {ui.text("leads-teaas-2619", "—")}
                            </td>
                            <td
                              className={ui.className("leads-teaas-2620", "r num")}
                              data-native-key="leads-teaas-2620"
                            >
                              {ui.text("leads-teaas-2621", "—")}
                            </td>
                            <td
                              className={ui.className("leads-teaas-2622", "r num")}
                              data-native-key="leads-teaas-2622"
                            >
                              {ui.text("leads-teaas-2623", "—")}
                            </td>
                            <td
                              className={ui.className("leads-teaas-2624", "r num")}
                              data-native-key="leads-teaas-2624"
                            >
                              {ui.text("leads-teaas-2625", "—")}
                            </td>
                            <td
                              className={ui.className("leads-teaas-2626", "r num")}
                              data-native-key="leads-teaas-2626"
                            >
                              <b data-native-key="leads-teaas-2627">{ui.text("leads-teaas-2628", "9")}</b>
                              <span
                                className={ui.className("leads-teaas-2629", "scorebar")}
                                data-native-key="leads-teaas-2629"
                              >
                                <i style={{ width: "9%" }} data-native-key="leads-teaas-2630"></i>
                              </span>
                              <br data-native-key="leads-teaas-2631" />
                              <span
                                className={ui.className("leads-teaas-2632", "pill cold")}
                                data-native-key="leads-teaas-2632"
                              >
                                {ui.text("leads-teaas-2633", "Low")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-teaas-2634", "nowrap")}
                              data-native-key="leads-teaas-2634"
                            >
                              <span
                                className={ui.className("leads-teaas-2635", "pill stage")}
                                data-native-key="leads-teaas-2635"
                              >
                                {ui.text("leads-teaas-2636", "New")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-teaas-2637", "nowrap ")}
                              data-native-key="leads-teaas-2637"
                            >
                              {ui.text("leads-teaas-2638", "10-Dec-2026")}
                            </td>
                            <td data-native-key="leads-teaas-2639">
                              {ui.text("leads-teaas-2640", "Bijay Nayak")}
                              <span
                                className={ui.className("leads-teaas-2641", "sub")}
                                data-native-key="leads-teaas-2641"
                              >
                                {ui.text("leads-teaas-2642", "Odisha")}
                              </span>
                            </td>
                            <td data-native-key="leads-teaas-2643">
                              <div
                                className={ui.className("leads-teaas-2644", "menu")}
                                data-native-key="leads-teaas-2644"
                              >
                                <span
                                  className={ui.className("leads-teaas-2645", "ico v4menu-b")}
                                  role={"button"}
                                  tabIndex={"0"}
                                  aria-haspopup={"menu"}
                                  title={"More actions"}
                                  data-native-key="leads-teaas-2645"
                                  onClick={(event) => ui.activate("leads-teaas-2645", event)}
                                >
                                  <svg
                                    width={"16"}
                                    height={"16"}
                                    viewBox={"0 0 24 24"}
                                    fill={"none"}
                                    stroke={"currentColor"}
                                    strokeWidth={"1.8"}
                                    strokeLinecap={"round"}
                                    strokeLinejoin={"round"}
                                    data-native-key="leads-teaas-2646"
                                  >
                                    <circle
                                      cx={"5"}
                                      cy={"12"}
                                      r={"1.6"}
                                      fill={"currentColor"}
                                      data-native-key="leads-teaas-2647"
                                    ></circle>
                                    <circle
                                      cx={"12"}
                                      cy={"12"}
                                      r={"1.6"}
                                      fill={"currentColor"}
                                      data-native-key="leads-teaas-2648"
                                    ></circle>
                                    <circle
                                      cx={"19"}
                                      cy={"12"}
                                      r={"1.6"}
                                      fill={"currentColor"}
                                      data-native-key="leads-teaas-2649"
                                    ></circle>
                                  </svg>
                                </span>
                              </div>
                            </td>
                          </tr>
                        )}
                        {ui.visible("leads-teaas-2650") && (
                          <tr
                            className={ui.className("leads-teaas-2650", " ")}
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
                            data-native-key="leads-teaas-2650"
                            onClick={(event) => ui.activate("leads-teaas-2650", event)}
                          >
                            <td
                              className={ui.className("leads-teaas-2651", "sno")}
                              aria-label={"S.No"}
                              data-native-key="leads-teaas-2651"
                            ></td>
                            <td data-native-key="leads-teaas-2652">
                              <span
                                className={ui.className("leads-teaas-2653", "co v4lk")}
                                role={"link"}
                                tabIndex={"0"}
                                title={"Open the lead page"}
                                data-native-key="leads-teaas-2653"
                                onClick={(event) => ui.activate("leads-teaas-2653", event)}
                              >
                                {ui.text("leads-teaas-2654", "Ciro Pharma Pvt Ltd")}
                              </span>
                              <span
                                className={ui.className("leads-teaas-2655", "sub")}
                                data-native-key="leads-teaas-2655"
                              >
                                {ui.text("leads-teaas-2656", "Steam boiler · TFH · ")}
                                <span
                                  className={ui.className("leads-teaas-2657", "mono")}
                                  data-native-key="leads-teaas-2657"
                                >
                                  {ui.text("leads-teaas-2658", "L-0435")}
                                </span>
                              </span>
                            </td>
                            <td data-native-key="leads-teaas-2659">
                              {ui.text("leads-teaas-2660", "Siddipet")}
                              <span
                                className={ui.className("leads-teaas-2661", "sub")}
                                data-native-key="leads-teaas-2661"
                              >
                                {ui.text("leads-teaas-2662", "Telangana")}
                              </span>
                            </td>
                            <td data-native-key="leads-teaas-2663">
                              {ui.text("leads-teaas-2664", "Pharma & bulk drugs")}
                            </td>
                            <td data-native-key="leads-teaas-2665">
                              <span
                                className={ui.className("leads-teaas-2666", "muted")}
                                data-native-key="leads-teaas-2666"
                              >
                                {ui.text("leads-teaas-2667", "—")}
                              </span>
                              <span
                                className={ui.className("leads-teaas-2668", "sub")}
                                data-native-key="leads-teaas-2668"
                              ></span>
                            </td>
                            <td
                              className={ui.className("leads-teaas-2669", "nowrap")}
                              data-native-key="leads-teaas-2669"
                            >
                              {ui.text("leads-teaas-2670", "Other / to confirm")}
                              <span
                                className={ui.className("leads-teaas-2671", "sub muted")}
                                data-native-key="leads-teaas-2671"
                              >
                                {ui.text("leads-teaas-2672", "ask on first call")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-teaas-2673", "r num")}
                              data-native-key="leads-teaas-2673"
                            >
                              {ui.text("leads-teaas-2674", "—")}
                            </td>
                            <td
                              className={ui.className("leads-teaas-2675", "r num")}
                              data-native-key="leads-teaas-2675"
                            >
                              {ui.text("leads-teaas-2676", "—")}
                            </td>
                            <td
                              className={ui.className("leads-teaas-2677", "r num")}
                              data-native-key="leads-teaas-2677"
                            >
                              {ui.text("leads-teaas-2678", "—")}
                            </td>
                            <td
                              className={ui.className("leads-teaas-2679", "r num")}
                              data-native-key="leads-teaas-2679"
                            >
                              {ui.text("leads-teaas-2680", "—")}
                            </td>
                            <td
                              className={ui.className("leads-teaas-2681", "r num")}
                              data-native-key="leads-teaas-2681"
                            >
                              <b data-native-key="leads-teaas-2682">{ui.text("leads-teaas-2683", "7")}</b>
                              <span
                                className={ui.className("leads-teaas-2684", "scorebar")}
                                data-native-key="leads-teaas-2684"
                              >
                                <i style={{ width: "7%" }} data-native-key="leads-teaas-2685"></i>
                              </span>
                              <br data-native-key="leads-teaas-2686" />
                              <span
                                className={ui.className("leads-teaas-2687", "pill cold")}
                                data-native-key="leads-teaas-2687"
                              >
                                {ui.text("leads-teaas-2688", "Low")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-teaas-2689", "nowrap")}
                              data-native-key="leads-teaas-2689"
                            >
                              <span
                                className={ui.className("leads-teaas-2690", "pill stage")}
                                data-native-key="leads-teaas-2690"
                              >
                                {ui.text("leads-teaas-2691", "New")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-teaas-2692", "nowrap ")}
                              data-native-key="leads-teaas-2692"
                            >
                              {ui.text("leads-teaas-2693", "08-Dec-2026")}
                            </td>
                            <td data-native-key="leads-teaas-2694">
                              <span
                                className={ui.className("leads-teaas-2695", "pill cold")}
                                data-native-key="leads-teaas-2695"
                              >
                                {ui.text("leads-teaas-2696", "Unassigned")}
                              </span>
                              <span
                                className={ui.className("leads-teaas-2697", "sub")}
                                data-native-key="leads-teaas-2697"
                              ></span>
                            </td>
                            <td data-native-key="leads-teaas-2698">
                              <div
                                className={ui.className("leads-teaas-2699", "menu")}
                                data-native-key="leads-teaas-2699"
                              >
                                <span
                                  className={ui.className("leads-teaas-2700", "ico v4menu-b")}
                                  role={"button"}
                                  tabIndex={"0"}
                                  aria-haspopup={"menu"}
                                  title={"More actions"}
                                  data-native-key="leads-teaas-2700"
                                  onClick={(event) => ui.activate("leads-teaas-2700", event)}
                                >
                                  <svg
                                    width={"16"}
                                    height={"16"}
                                    viewBox={"0 0 24 24"}
                                    fill={"none"}
                                    stroke={"currentColor"}
                                    strokeWidth={"1.8"}
                                    strokeLinecap={"round"}
                                    strokeLinejoin={"round"}
                                    data-native-key="leads-teaas-2701"
                                  >
                                    <circle
                                      cx={"5"}
                                      cy={"12"}
                                      r={"1.6"}
                                      fill={"currentColor"}
                                      data-native-key="leads-teaas-2702"
                                    ></circle>
                                    <circle
                                      cx={"12"}
                                      cy={"12"}
                                      r={"1.6"}
                                      fill={"currentColor"}
                                      data-native-key="leads-teaas-2703"
                                    ></circle>
                                    <circle
                                      cx={"19"}
                                      cy={"12"}
                                      r={"1.6"}
                                      fill={"currentColor"}
                                      data-native-key="leads-teaas-2704"
                                    ></circle>
                                  </svg>
                                </span>
                              </div>
                            </td>
                          </tr>
                        )}
                        {ui.visible("leads-teaas-2705") && (
                          <tr
                            className={ui.className("leads-teaas-2705", " ")}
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
                            data-native-key="leads-teaas-2705"
                            onClick={(event) => ui.activate("leads-teaas-2705", event)}
                          >
                            <td
                              className={ui.className("leads-teaas-2706", "sno")}
                              aria-label={"S.No"}
                              data-native-key="leads-teaas-2706"
                            ></td>
                            <td data-native-key="leads-teaas-2707">
                              <span
                                className={ui.className("leads-teaas-2708", "co v4lk")}
                                role={"link"}
                                tabIndex={"0"}
                                title={"Open the lead page"}
                                data-native-key="leads-teaas-2708"
                                onClick={(event) => ui.activate("leads-teaas-2708", event)}
                              >
                                {ui.text("leads-teaas-2709", "Raghava Constructions (India) Pvt Ltd")}
                              </span>
                              <span
                                className={ui.className("leads-teaas-2710", "sub")}
                                data-native-key="leads-teaas-2710"
                              >
                                {ui.text("leads-teaas-2711", "Dryer drum burner · ")}
                                <span
                                  className={ui.className("leads-teaas-2712", "mono")}
                                  data-native-key="leads-teaas-2712"
                                >
                                  {ui.text("leads-teaas-2713", "L-0433")}
                                </span>
                              </span>
                            </td>
                            <td data-native-key="leads-teaas-2714">
                              {ui.text("leads-teaas-2715", "Valigonda (NH-930P)")}
                              <span
                                className={ui.className("leads-teaas-2716", "sub")}
                                data-native-key="leads-teaas-2716"
                              >
                                {ui.text("leads-teaas-2717", "Telangana")}
                              </span>
                            </td>
                            <td data-native-key="leads-teaas-2718">
                              {ui.text("leads-teaas-2719", "Asphalt / hot mix plants")}
                            </td>
                            <td data-native-key="leads-teaas-2720">
                              <span
                                className={ui.className("leads-teaas-2721", "muted")}
                                data-native-key="leads-teaas-2721"
                              >
                                {ui.text("leads-teaas-2722", "—")}
                              </span>
                              <span
                                className={ui.className("leads-teaas-2723", "sub")}
                                data-native-key="leads-teaas-2723"
                              ></span>
                            </td>
                            <td
                              className={ui.className("leads-teaas-2724", "nowrap")}
                              data-native-key="leads-teaas-2724"
                            >
                              {ui.text("leads-teaas-2725", "Other / to confirm")}
                              <span
                                className={ui.className("leads-teaas-2726", "sub muted")}
                                data-native-key="leads-teaas-2726"
                              >
                                {ui.text("leads-teaas-2727", "ask on first call")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-teaas-2728", "r num")}
                              data-native-key="leads-teaas-2728"
                            >
                              {ui.text("leads-teaas-2729", "—")}
                            </td>
                            <td
                              className={ui.className("leads-teaas-2730", "r num")}
                              data-native-key="leads-teaas-2730"
                            >
                              {ui.text("leads-teaas-2731", "—")}
                            </td>
                            <td
                              className={ui.className("leads-teaas-2732", "r num")}
                              data-native-key="leads-teaas-2732"
                            >
                              {ui.text("leads-teaas-2733", "—")}
                            </td>
                            <td
                              className={ui.className("leads-teaas-2734", "r num")}
                              data-native-key="leads-teaas-2734"
                            >
                              {ui.text("leads-teaas-2735", "—")}
                            </td>
                            <td
                              className={ui.className("leads-teaas-2736", "r num")}
                              data-native-key="leads-teaas-2736"
                            >
                              <b data-native-key="leads-teaas-2737">{ui.text("leads-teaas-2738", "7")}</b>
                              <span
                                className={ui.className("leads-teaas-2739", "scorebar")}
                                data-native-key="leads-teaas-2739"
                              >
                                <i style={{ width: "7%" }} data-native-key="leads-teaas-2740"></i>
                              </span>
                              <br data-native-key="leads-teaas-2741" />
                              <span
                                className={ui.className("leads-teaas-2742", "pill cold")}
                                data-native-key="leads-teaas-2742"
                              >
                                {ui.text("leads-teaas-2743", "Low")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-teaas-2744", "nowrap")}
                              data-native-key="leads-teaas-2744"
                            >
                              <span
                                className={ui.className("leads-teaas-2745", "pill stage")}
                                data-native-key="leads-teaas-2745"
                              >
                                {ui.text("leads-teaas-2746", "New")}
                              </span>
                            </td>
                            <td
                              className={ui.className("leads-teaas-2747", "nowrap ")}
                              data-native-key="leads-teaas-2747"
                            >
                              {ui.text("leads-teaas-2748", "05-Dec-2026")}
                            </td>
                            <td data-native-key="leads-teaas-2749">
                              <span
                                className={ui.className("leads-teaas-2750", "pill cold")}
                                data-native-key="leads-teaas-2750"
                              >
                                {ui.text("leads-teaas-2751", "Unassigned")}
                              </span>
                              <span
                                className={ui.className("leads-teaas-2752", "sub")}
                                data-native-key="leads-teaas-2752"
                              ></span>
                            </td>
                            <td data-native-key="leads-teaas-2753">
                              <div
                                className={ui.className("leads-teaas-2754", "menu")}
                                data-native-key="leads-teaas-2754"
                              >
                                <span
                                  className={ui.className("leads-teaas-2755", "ico v4menu-b")}
                                  role={"button"}
                                  tabIndex={"0"}
                                  aria-haspopup={"menu"}
                                  title={"More actions"}
                                  data-native-key="leads-teaas-2755"
                                  onClick={(event) => ui.activate("leads-teaas-2755", event)}
                                >
                                  <svg
                                    width={"16"}
                                    height={"16"}
                                    viewBox={"0 0 24 24"}
                                    fill={"none"}
                                    stroke={"currentColor"}
                                    strokeWidth={"1.8"}
                                    strokeLinecap={"round"}
                                    strokeLinejoin={"round"}
                                    data-native-key="leads-teaas-2756"
                                  >
                                    <circle
                                      cx={"5"}
                                      cy={"12"}
                                      r={"1.6"}
                                      fill={"currentColor"}
                                      data-native-key="leads-teaas-2757"
                                    ></circle>
                                    <circle
                                      cx={"12"}
                                      cy={"12"}
                                      r={"1.6"}
                                      fill={"currentColor"}
                                      data-native-key="leads-teaas-2758"
                                    ></circle>
                                    <circle
                                      cx={"19"}
                                      cy={"12"}
                                      r={"1.6"}
                                      fill={"currentColor"}
                                      data-native-key="leads-teaas-2759"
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
                  {ui.text("leads-teaas-2760", "\n  ")}
                </table>
                <div
                  id={"ldEmpty"}
                  hidden={true}
                  style={{ padding: "28px", textAlign: "center", color: "var(--muted)" }}
                  data-native-key="leads-teaas-2761"
                >
                  {ui.text("leads-teaas-2762", "No leads match these filters. ")}
                  <b data-native-key="leads-teaas-2763">{ui.text("leads-teaas-2764", "Clear filters")}</b>
                  {ui.text("leads-teaas-2765", " to see everything.")}
                </div>
              </div>
              {ui.text("leads-teaas-2766", "\n  ")}
              <div
                className={ui.className("leads-teaas-2767", "note")}
                style={{ display: "none" }}
                data-native-key="leads-teaas-2767"
              >
                {ui.text("leads-teaas-2768", "Estimates use the prices in ")}
                <b data-native-key="leads-teaas-2769">{ui.text("leads-teaas-2770", "Priority parameters")}</b>
                {ui.text(
                  "leads-teaas-2771",
                  " (HPCL LPG price for the month, transport ₹/L, 1 % maintenance, pre-heating). Savings are per litre of liquid fuel displaced at the plant's own conversion factor. Red edge = follow-up overdue, gold = due today. Trash keeps deleted leads for 30 days.",
                )}
              </div>
              {ui.text("leads-teaas-2772", "\n")}
              <div
                className={ui.className("leads-teaas-2773", "v12pane")}
                data-seg={"retail"}
                style={{ display: "none" }}
                data-native-key="leads-teaas-2773"
                onClick={(event) => ui.activate("leads-teaas-2773", event)}
              >
                <div className={ui.className("leads-teaas-2774", "kpis")} data-native-key="leads-teaas-2774">
                  <div className={ui.className("leads-teaas-2775", "kpi")} data-native-key="leads-teaas-2775">
                    <div className={ui.className("leads-teaas-2776", "v")} data-native-key="leads-teaas-2776">
                      {ui.text("leads-teaas-2777", "10")}
                    </div>
                    <div className={ui.className("leads-teaas-2778", "l")} data-native-key="leads-teaas-2778">
                      {ui.text("leads-teaas-2779", "Open retail leads")}
                    </div>
                    <div className={ui.className("leads-teaas-2780", "s")} data-native-key="leads-teaas-2780">
                      {ui.text("leads-teaas-2781", "18 total · 8 supplying")}
                    </div>
                  </div>
                  <div
                    className={ui.className("leads-teaas-2782", "kpi good")}
                    data-native-key="leads-teaas-2782"
                  >
                    <div className={ui.className("leads-teaas-2783", "v")} data-native-key="leads-teaas-2783">
                      {ui.text("leads-teaas-2784", "1")}
                    </div>
                    <div className={ui.className("leads-teaas-2785", "l")} data-native-key="leads-teaas-2785">
                      {ui.text("leads-teaas-2786", "High priority")}
                    </div>
                    <div className={ui.className("leads-teaas-2787", "s")} data-native-key="leads-teaas-2787">
                      {ui.text("leads-teaas-2788", "score ≥ 70 · 1 medium · 8 low")}
                    </div>
                  </div>
                  <div
                    className={ui.className("leads-teaas-2789", "kpi alert")}
                    data-native-key="leads-teaas-2789"
                  >
                    <div className={ui.className("leads-teaas-2790", "v")} data-native-key="leads-teaas-2790">
                      {ui.text("leads-teaas-2791", "1")}
                    </div>
                    <div className={ui.className("leads-teaas-2792", "l")} data-native-key="leads-teaas-2792">
                      {ui.text("leads-teaas-2793", "Follow-ups due")}
                    </div>
                    <div className={ui.className("leads-teaas-2794", "s")} data-native-key="leads-teaas-2794">
                      {ui.text("leads-teaas-2795", "1 overdue · 0 today")}
                    </div>
                  </div>
                  <div className={ui.className("leads-teaas-2796", "kpi")} data-native-key="leads-teaas-2796">
                    <div className={ui.className("leads-teaas-2797", "v")} data-native-key="leads-teaas-2797">
                      {ui.text("leads-teaas-2798", "3,642")}
                    </div>
                    <div className={ui.className("leads-teaas-2799", "l")} data-native-key="leads-teaas-2799">
                      {ui.text("leads-teaas-2800", "Pipeline · cylinders / month")}
                    </div>
                    <div className={ui.className("leads-teaas-2801", "s")} data-native-key="leads-teaas-2801">
                      {ui.text("leads-teaas-2802", "deal value ₹13.91 Cr / year")}
                    </div>
                  </div>
                  <div
                    className={ui.className("leads-teaas-2803", "kpi good")}
                    data-native-key="leads-teaas-2803"
                  >
                    <div className={ui.className("leads-teaas-2804", "v")} data-native-key="leads-teaas-2804">
                      {ui.text("leads-teaas-2805", "₹1.16 Cr")}
                    </div>
                    <div className={ui.className("leads-teaas-2806", "l")} data-native-key="leads-teaas-2806">
                      {ui.text("leads-teaas-2807", "Pipeline · deal value / month")}
                    </div>
                    <div className={ui.className("leads-teaas-2808", "s")} data-native-key="leads-teaas-2808">
                      {ui.text("leads-teaas-2809", "at our price list")}
                    </div>
                  </div>
                  <div className={ui.className("leads-teaas-2810", "kpi")} data-native-key="leads-teaas-2810">
                    <div className={ui.className("leads-teaas-2811", "v")} data-native-key="leads-teaas-2811">
                      {ui.text("leads-teaas-2812", "238")}
                    </div>
                    <div className={ui.className("leads-teaas-2813", "l")} data-native-key="leads-teaas-2813">
                      {ui.text("leads-teaas-2814", "Supplying · cylinders / month")}
                    </div>
                    <div className={ui.className("leads-teaas-2815", "s")} data-native-key="leads-teaas-2815">
                      {ui.text("leads-teaas-2816", "deal value ₹5.32 L / month")}
                    </div>
                  </div>
                </div>
                <div
                  className={ui.className("leads-teaas-2817", "toolbar")}
                  data-native-key="leads-teaas-2817"
                >
                  <div
                    className={ui.className("leads-teaas-2818", "grow")}
                    data-native-key="leads-teaas-2818"
                  >
                    <input
                      className={ui.className("leads-teaas-2819", "input")}
                      data-f={"q"}
                      placeholder={"Search customer, area, brand, vendor, contact…"}
                      data-native-key="leads-teaas-2819"
                      value={ui.value("leads-teaas-2819", "")}
                      onChange={(event) => ui.change("leads-teaas-2819", event.target.value, event)}
                    />
                  </div>
                  <select
                    className={ui.className("leads-teaas-2820", "select")}
                    data-f={"stage"}
                    style={{ width: "150px" }}
                    data-native-key="leads-teaas-2820"
                    value={ui.value("leads-teaas-2820", "")}
                    onChange={(event) => ui.change("leads-teaas-2820", event.target.value, event)}
                  >
                    <option data-native-key="leads-teaas-2821">
                      {ui.text("leads-teaas-2822", "All stages")}
                    </option>
                    <option data-native-key="leads-teaas-2823">{ui.text("leads-teaas-2824", "New")}</option>
                    <option data-native-key="leads-teaas-2825">
                      {ui.text("leads-teaas-2826", "Contacted")}
                    </option>
                    <option data-native-key="leads-teaas-2827">
                      {ui.text("leads-teaas-2828", "Qualified")}
                    </option>
                    <option data-native-key="leads-teaas-2829">
                      {ui.text("leads-teaas-2830", "Site Survey")}
                    </option>
                    <option data-native-key="leads-teaas-2831">
                      {ui.text("leads-teaas-2832", "Proposal Sent")}
                    </option>
                    <option data-native-key="leads-teaas-2833">
                      {ui.text("leads-teaas-2834", "Negotiation")}
                    </option>
                    <option data-native-key="leads-teaas-2835">
                      {ui.text("leads-teaas-2836", "On Hold")}
                    </option>
                    <option data-native-key="leads-teaas-2837">{ui.text("leads-teaas-2838", "Won")}</option>
                    <option data-native-key="leads-teaas-2839">{ui.text("leads-teaas-2840", "Lost")}</option>
                  </select>
                  <select
                    className={ui.className("leads-teaas-2841", "select")}
                    data-f={"prio"}
                    style={{ width: "140px" }}
                    data-native-key="leads-teaas-2841"
                    value={ui.value("leads-teaas-2841", "")}
                    onChange={(event) => ui.change("leads-teaas-2841", event.target.value, event)}
                  >
                    <option data-native-key="leads-teaas-2842">
                      {ui.text("leads-teaas-2843", "All priorities")}
                    </option>
                    <option data-native-key="leads-teaas-2844">{ui.text("leads-teaas-2845", "High")}</option>
                    <option data-native-key="leads-teaas-2846">
                      {ui.text("leads-teaas-2847", "Medium")}
                    </option>
                    <option data-native-key="leads-teaas-2848">{ui.text("leads-teaas-2849", "Low")}</option>
                  </select>
                  <select
                    className={ui.className("leads-teaas-2850", "select")}
                    data-f={"owner"}
                    style={{ width: "190px" }}
                    data-native-key="leads-teaas-2850"
                    value={ui.value("leads-teaas-2850", "")}
                    onChange={(event) => ui.change("leads-teaas-2850", event.target.value, event)}
                  >
                    <option data-native-key="leads-teaas-2851">
                      {ui.text("leads-teaas-2852", "All sales engineers")}
                    </option>
                    <option data-native-key="leads-teaas-2853">
                      {ui.text("leads-teaas-2854", "Akshay")}
                    </option>
                    <option data-native-key="leads-teaas-2855">
                      {ui.text("leads-teaas-2856", "Amit Patil")}
                    </option>
                    <option data-native-key="leads-teaas-2857">{ui.text("leads-teaas-2858", "Anil")}</option>
                    <option data-native-key="leads-teaas-2859">
                      {ui.text("leads-teaas-2860", "Bijay Nayak")}
                    </option>
                    <option data-native-key="leads-teaas-2861">
                      {ui.text("leads-teaas-2862", "Dhiraj")}
                    </option>
                    <option data-native-key="leads-teaas-2863">
                      {ui.text("leads-teaas-2864", "Naveen Kumar S")}
                    </option>
                    <option data-native-key="leads-teaas-2865">
                      {ui.text("leads-teaas-2866", "Ravi Kumar")}
                    </option>
                    <option data-native-key="leads-teaas-2867">
                      {ui.text("leads-teaas-2868", "Ravi Teja")}
                    </option>
                    <option data-native-key="leads-teaas-2869">
                      {ui.text("leads-teaas-2870", "Sneha Verma")}
                    </option>
                  </select>
                  <select
                    className={ui.className("leads-teaas-2871", "select v12role")}
                    style={{ width: "200px" }}
                    title={"Demo only — margin figures are shown to Admin only"}
                    data-native-key="leads-teaas-2871"
                    value={ui.value("leads-teaas-2871", "se")}
                    onChange={(event) => ui.change("leads-teaas-2871", event.target.value, event)}
                  >
                    <option data-native-key="leads-teaas-2872">
                      {ui.text("leads-teaas-2873", "Viewing as Sales engineer")}
                    </option>
                    <option data-native-key="leads-teaas-2874">
                      {ui.text("leads-teaas-2875", "Viewing as Admin")}
                    </option>
                  </select>
                  <span
                    className={ui.className("leads-teaas-2876", "muted v12cnt")}
                    style={{ marginLeft: "auto" }}
                    data-native-key="leads-teaas-2876"
                  >
                    {ui.text("leads-teaas-2877", "18 of 18")}
                  </span>
                  <button
                    className={ui.className("leads-teaas-2878", "btn primary")}
                    data-a={"new"}
                    type={"button"}
                    data-native-key="leads-teaas-2878"
                    onClick={(event) => ui.activate("leads-teaas-2878", event)}
                  >
                    {ui.text("leads-teaas-2879", "+ New retail lead")}
                  </button>
                </div>
                <div
                  className={ui.className("leads-teaas-2880", "v12note note")}
                  style={{ margin: "0 0 8px" }}
                  data-native-key="leads-teaas-2880"
                >
                  {ui.text("leads-teaas-2881", "Sorted by ")}
                  <b data-native-key="leads-teaas-2882">{ui.text("leads-teaas-2883", "Score")}</b>
                  {ui.text(
                    "leads-teaas-2884",
                    ", high to low / Z to A. Click any column heading to sort; click again to reverse.",
                  )}
                </div>
                <div
                  className={ui.className("leads-teaas-2885", "tablewrap")}
                  data-native-key="leads-teaas-2885"
                >
                  <table style={{ minWidth: "1180px" }} data-native-key="leads-teaas-2886">
                    <thead data-native-key="leads-teaas-2887">
                      <tr
                        data-native-key="leads-teaas-2888"
                        onClick={(event) => ui.activate("leads-teaas-2888", event)}
                      >
                        <th
                          className={ui.className("leads-teaas-2889", "sno")}
                          data-native-key="leads-teaas-2889"
                          onClick={(event) => ui.activate("leads-teaas-2889", event)}
                        >
                          {ui.text("leads-teaas-2890", "S.No")}
                        </th>
                        <th
                          className={ui.className("leads-teaas-2891", "v12s")}
                          tabIndex={"0"}
                          data-c={"0"}
                          title={"Sort by Customer"}
                          aria-sort={"none"}
                          data-native-key="leads-teaas-2891"
                          onClick={(event) => ui.activate("leads-teaas-2891", event)}
                        >
                          {ui.text("leads-teaas-2892", "Customer")}
                          <span
                            className={ui.className("leads-teaas-2893", "v12a")}
                            aria-hidden={"true"}
                            data-native-key="leads-teaas-2893"
                          >
                            {ui.text("leads-teaas-2894", "▾")}
                          </span>
                        </th>
                        <th
                          className={ui.className("leads-teaas-2895", "v12s")}
                          tabIndex={"0"}
                          data-c={"1"}
                          title={"Sort by Area"}
                          aria-sort={"none"}
                          data-native-key="leads-teaas-2895"
                          onClick={(event) => ui.activate("leads-teaas-2895", event)}
                        >
                          {ui.text("leads-teaas-2896", "Area")}
                          <span
                            className={ui.className("leads-teaas-2897", "v12a")}
                            aria-hidden={"true"}
                            data-native-key="leads-teaas-2897"
                          >
                            {ui.text("leads-teaas-2898", "▾")}
                          </span>
                        </th>
                        <th
                          className={ui.className("leads-teaas-2899", "v12s")}
                          tabIndex={"0"}
                          data-c={"2"}
                          title={"Sort by Business"}
                          aria-sort={"none"}
                          data-native-key="leads-teaas-2899"
                          onClick={(event) => ui.activate("leads-teaas-2899", event)}
                        >
                          {ui.text("leads-teaas-2900", "Business")}
                          <span
                            className={ui.className("leads-teaas-2901", "v12a")}
                            aria-hidden={"true"}
                            data-native-key="leads-teaas-2901"
                          >
                            {ui.text("leads-teaas-2902", "▾")}
                          </span>
                        </th>
                        <th
                          className={ui.className("leads-teaas-2903", "v12s r")}
                          tabIndex={"0"}
                          data-c={"3"}
                          title={"Sort by Cylinders / month"}
                          aria-sort={"none"}
                          data-native-key="leads-teaas-2903"
                          onClick={(event) => ui.activate("leads-teaas-2903", event)}
                        >
                          {ui.text("leads-teaas-2904", "Cylinders / month")}
                          <span
                            className={ui.className("leads-teaas-2905", "v12a")}
                            aria-hidden={"true"}
                            data-native-key="leads-teaas-2905"
                          >
                            {ui.text("leads-teaas-2906", "▾")}
                          </span>
                        </th>
                        <th
                          className={ui.className("leads-teaas-2907", "v12s")}
                          tabIndex={"0"}
                          data-c={"4"}
                          title={"Sort by Existing brand · vendor"}
                          aria-sort={"none"}
                          data-native-key="leads-teaas-2907"
                          onClick={(event) => ui.activate("leads-teaas-2907", event)}
                        >
                          {ui.text("leads-teaas-2908", "Existing brand · vendor")}
                          <span
                            className={ui.className("leads-teaas-2909", "v12a")}
                            aria-hidden={"true"}
                            data-native-key="leads-teaas-2909"
                          >
                            {ui.text("leads-teaas-2910", "▾")}
                          </span>
                        </th>
                        <th
                          className={ui.className("leads-teaas-2911", "v12s r")}
                          tabIndex={"0"}
                          data-c={"5"}
                          title={"Sort by Deal value ₹/yr"}
                          aria-sort={"none"}
                          data-native-key="leads-teaas-2911"
                          onClick={(event) => ui.activate("leads-teaas-2911", event)}
                        >
                          {ui.text("leads-teaas-2912", "Deal value ₹/yr")}
                          <span
                            className={ui.className("leads-teaas-2913", "v12a")}
                            aria-hidden={"true"}
                            data-native-key="leads-teaas-2913"
                          >
                            {ui.text("leads-teaas-2914", "▾")}
                          </span>
                        </th>
                        <th
                          className={ui.className("leads-teaas-2915", "v12s r sorted")}
                          tabIndex={"0"}
                          data-c={"6"}
                          title={"Sort by Score"}
                          aria-sort={"descending"}
                          data-native-key="leads-teaas-2915"
                          onClick={(event) => ui.activate("leads-teaas-2915", event)}
                        >
                          {ui.text("leads-teaas-2916", "Score")}
                          <span
                            className={ui.className("leads-teaas-2917", "v12a")}
                            aria-hidden={"true"}
                            data-native-key="leads-teaas-2917"
                          >
                            {ui.text("leads-teaas-2918", "▾")}
                          </span>
                        </th>
                        <th
                          className={ui.className("leads-teaas-2919", "v12s")}
                          tabIndex={"0"}
                          data-c={"7"}
                          title={"Sort by Stage"}
                          aria-sort={"none"}
                          data-native-key="leads-teaas-2919"
                          onClick={(event) => ui.activate("leads-teaas-2919", event)}
                        >
                          {ui.text("leads-teaas-2920", "Stage")}
                          <span
                            className={ui.className("leads-teaas-2921", "v12a")}
                            aria-hidden={"true"}
                            data-native-key="leads-teaas-2921"
                          >
                            {ui.text("leads-teaas-2922", "▾")}
                          </span>
                        </th>
                        <th
                          className={ui.className("leads-teaas-2923", "v12s")}
                          tabIndex={"0"}
                          data-c={"8"}
                          title={"Sort by Follow-up"}
                          aria-sort={"none"}
                          data-native-key="leads-teaas-2923"
                          onClick={(event) => ui.activate("leads-teaas-2923", event)}
                        >
                          {ui.text("leads-teaas-2924", "Follow-up")}
                          <span
                            className={ui.className("leads-teaas-2925", "v12a")}
                            aria-hidden={"true"}
                            data-native-key="leads-teaas-2925"
                          >
                            {ui.text("leads-teaas-2926", "▾")}
                          </span>
                        </th>
                        <th
                          className={ui.className("leads-teaas-2927", "v12s")}
                          tabIndex={"0"}
                          data-c={"9"}
                          title={"Sort by Owner"}
                          aria-sort={"none"}
                          data-native-key="leads-teaas-2927"
                          onClick={(event) => ui.activate("leads-teaas-2927", event)}
                        >
                          {ui.text("leads-teaas-2928", "Owner")}
                          <span
                            className={ui.className("leads-teaas-2929", "v12a")}
                            aria-hidden={"true"}
                            data-native-key="leads-teaas-2929"
                          >
                            {ui.text("leads-teaas-2930", "▾")}
                          </span>
                        </th>
                      </tr>
                    </thead>
                    <tbody data-native-key="leads-teaas-2931">
                      {ui.rows(
                        "leads-teaas-2931",
                        <>
                          {ui.visible("leads-teaas-2932") && (
                            <tr
                              data-lid={"L-0543"}
                              data-native-key="leads-teaas-2932"
                              onClick={(event) => ui.activate("leads-teaas-2932", event)}
                            >
                              <td
                                className={ui.className("leads-teaas-2933", "sno")}
                                data-native-key="leads-teaas-2933"
                              ></td>
                              <td data-native-key="leads-teaas-2934">
                                <span
                                  className={ui.className("leads-teaas-2935", "co")}
                                  data-id={"L-0543"}
                                  role={"link"}
                                  tabIndex={"0"}
                                  data-native-key="leads-teaas-2935"
                                  onClick={(event) => ui.activate("leads-teaas-2935", event)}
                                >
                                  {ui.text("leads-teaas-2936", "Sunrise Hospitals – central kitchen")}
                                </span>
                                <span
                                  className={ui.className("leads-teaas-2937", "sub mono")}
                                  data-native-key="leads-teaas-2937"
                                >
                                  {ui.text("leads-teaas-2938", "L-0543")}
                                </span>
                              </td>
                              <td data-native-key="leads-teaas-2939">
                                {ui.text("leads-teaas-2940", "Gachibowli")}
                                <span
                                  className={ui.className("leads-teaas-2941", "sub")}
                                  data-native-key="leads-teaas-2941"
                                >
                                  {ui.text("leads-teaas-2942", "Telangana")}
                                </span>
                              </td>
                              <td data-native-key="leads-teaas-2943">
                                {ui.text("leads-teaas-2944", "Hospital")}
                              </td>
                              <td
                                className={ui.className("leads-teaas-2945", "r")}
                                data-native-key="leads-teaas-2945"
                              >
                                <b
                                  className={ui.className("leads-teaas-2946", "num")}
                                  data-native-key="leads-teaas-2946"
                                >
                                  {ui.text("leads-teaas-2947", "1,700")}
                                </b>
                                <span
                                  className={ui.className("leads-teaas-2948", "lines sub")}
                                  data-native-key="leads-teaas-2948"
                                >
                                  {ui.text("leads-teaas-2949", "47.5 kg × 1,200")}
                                  <br data-native-key="leads-teaas-2950" />
                                  {ui.text("leads-teaas-2951", "19 kg × 500")}
                                </span>
                              </td>
                              <td data-native-key="leads-teaas-2952">
                                {ui.text("leads-teaas-2953", "Bharat · HP")}
                                <span
                                  className={ui.className("leads-teaas-2954", "sub")}
                                  data-native-key="leads-teaas-2954"
                                >
                                  {ui.text("leads-teaas-2955", "Vijaya Bharat Gas")}
                                </span>
                              </td>
                              <td
                                className={ui.className("leads-teaas-2956", "r num")}
                                data-native-key="leads-teaas-2956"
                              >
                                {ui.text("leads-teaas-2957", "₹7.05 Cr")}
                                <span
                                  className={ui.className("leads-teaas-2958", "sub")}
                                  data-native-key="leads-teaas-2958"
                                >
                                  {ui.text("leads-teaas-2959", "₹58.73 L / month")}
                                </span>
                              </td>
                              <td
                                className={ui.className("leads-teaas-2960", "r num")}
                                data-native-key="leads-teaas-2960"
                              >
                                <b data-native-key="leads-teaas-2961">{ui.text("leads-teaas-2962", "91")}</b>
                                <span
                                  className={ui.className("leads-teaas-2963", "scoreb")}
                                  data-native-key="leads-teaas-2963"
                                >
                                  <i style={{ width: "91%" }} data-native-key="leads-teaas-2964"></i>
                                </span>
                                <br data-native-key="leads-teaas-2965" />
                                <span
                                  className={ui.className("leads-teaas-2966", "pill hot")}
                                  data-native-key="leads-teaas-2966"
                                >
                                  {ui.text("leads-teaas-2967", "High")}
                                </span>
                              </td>
                              <td
                                className={ui.className("leads-teaas-2968", "nowrap")}
                                data-native-key="leads-teaas-2968"
                              >
                                <span
                                  className={ui.className("leads-teaas-2969", "pill stage")}
                                  data-native-key="leads-teaas-2969"
                                >
                                  {ui.text("leads-teaas-2970", "Negotiation")}
                                </span>
                              </td>
                              <td
                                className={ui.className("leads-teaas-2971", "nowrap")}
                                data-native-key="leads-teaas-2971"
                              >
                                {ui.text("leads-teaas-2972", "04-Dec-2026")}
                              </td>
                              <td data-native-key="leads-teaas-2973">
                                {ui.text("leads-teaas-2974", "Akshay")}
                              </td>
                            </tr>
                          )}
                          {ui.visible("leads-teaas-2975") && (
                            <tr
                              data-lid={"L-0542"}
                              data-native-key="leads-teaas-2975"
                              onClick={(event) => ui.activate("leads-teaas-2975", event)}
                            >
                              <td
                                className={ui.className("leads-teaas-2976", "sno")}
                                data-native-key="leads-teaas-2976"
                              ></td>
                              <td data-native-key="leads-teaas-2977">
                                <span
                                  className={ui.className("leads-teaas-2978", "co")}
                                  data-id={"L-0542"}
                                  role={"link"}
                                  tabIndex={"0"}
                                  data-native-key="leads-teaas-2978"
                                  onClick={(event) => ui.activate("leads-teaas-2978", event)}
                                >
                                  {ui.text("leads-teaas-2979", "Annapurna Caterers")}
                                </span>
                                <span
                                  className={ui.className("leads-teaas-2980", "sub mono")}
                                  data-native-key="leads-teaas-2980"
                                >
                                  {ui.text("leads-teaas-2981", "L-0542")}
                                </span>
                              </td>
                              <td data-native-key="leads-teaas-2982">
                                {ui.text("leads-teaas-2983", "Begumpet")}
                                <span
                                  className={ui.className("leads-teaas-2984", "sub")}
                                  data-native-key="leads-teaas-2984"
                                >
                                  {ui.text("leads-teaas-2985", "Telangana")}
                                </span>
                              </td>
                              <td data-native-key="leads-teaas-2986">
                                {ui.text("leads-teaas-2987", "Caterer")}
                              </td>
                              <td
                                className={ui.className("leads-teaas-2988", "r")}
                                data-native-key="leads-teaas-2988"
                              >
                                <b
                                  className={ui.className("leads-teaas-2989", "num")}
                                  data-native-key="leads-teaas-2989"
                                >
                                  {ui.text("leads-teaas-2990", "800")}
                                </b>
                                <span
                                  className={ui.className("leads-teaas-2991", "lines sub")}
                                  data-native-key="leads-teaas-2991"
                                >
                                  {ui.text("leads-teaas-2992", "47.5 kg × 800")}
                                </span>
                              </td>
                              <td data-native-key="leads-teaas-2993">
                                {ui.text("leads-teaas-2994", "Indane")}
                                <span
                                  className={ui.className("leads-teaas-2995", "sub")}
                                  data-native-key="leads-teaas-2995"
                                >
                                  {ui.text("leads-teaas-2996", "Lakshmi Indane Services")}
                                </span>
                              </td>
                              <td
                                className={ui.className("leads-teaas-2997", "r num")}
                                data-native-key="leads-teaas-2997"
                              >
                                {ui.text("leads-teaas-2998", "₹4.02 Cr")}
                                <span
                                  className={ui.className("leads-teaas-2999", "sub")}
                                  data-native-key="leads-teaas-2999"
                                >
                                  {ui.text("leads-teaas-3000", "₹33.52 L / month")}
                                </span>
                              </td>
                              <td
                                className={ui.className("leads-teaas-3001", "r num")}
                                data-native-key="leads-teaas-3001"
                              >
                                <b data-native-key="leads-teaas-3002">{ui.text("leads-teaas-3003", "50")}</b>
                                <span
                                  className={ui.className("leads-teaas-3004", "scoreb")}
                                  data-native-key="leads-teaas-3004"
                                >
                                  <i style={{ width: "50%" }} data-native-key="leads-teaas-3005"></i>
                                </span>
                                <br data-native-key="leads-teaas-3006" />
                                <span
                                  className={ui.className("leads-teaas-3007", "pill warm")}
                                  data-native-key="leads-teaas-3007"
                                >
                                  {ui.text("leads-teaas-3008", "Medium")}
                                </span>
                              </td>
                              <td
                                className={ui.className("leads-teaas-3009", "nowrap")}
                                data-native-key="leads-teaas-3009"
                              >
                                <span
                                  className={ui.className("leads-teaas-3010", "pill stage")}
                                  data-native-key="leads-teaas-3010"
                                >
                                  {ui.text("leads-teaas-3011", "Proposal Sent")}
                                </span>
                              </td>
                              <td
                                className={ui.className("leads-teaas-3012", "nowrap")}
                                data-native-key="leads-teaas-3012"
                              >
                                {ui.text("leads-teaas-3013", "05-Dec-2026")}
                              </td>
                              <td data-native-key="leads-teaas-3014">
                                {ui.text("leads-teaas-3015", "Sneha Verma")}
                              </td>
                            </tr>
                          )}
                          {ui.visible("leads-teaas-3016") && (
                            <tr
                              data-lid={"L-0544"}
                              data-native-key="leads-teaas-3016"
                              onClick={(event) => ui.activate("leads-teaas-3016", event)}
                            >
                              <td
                                className={ui.className("leads-teaas-3017", "sno")}
                                data-native-key="leads-teaas-3017"
                              ></td>
                              <td data-native-key="leads-teaas-3018">
                                <span
                                  className={ui.className("leads-teaas-3019", "co")}
                                  data-id={"L-0544"}
                                  role={"link"}
                                  tabIndex={"0"}
                                  data-native-key="leads-teaas-3019"
                                  onClick={(event) => ui.activate("leads-teaas-3019", event)}
                                >
                                  {ui.text("leads-teaas-3020", "Hyderabad Food Court Co.")}
                                </span>
                                <span
                                  className={ui.className("leads-teaas-3021", "sub mono")}
                                  data-native-key="leads-teaas-3021"
                                >
                                  {ui.text("leads-teaas-3022", "L-0544")}
                                </span>
                              </td>
                              <td data-native-key="leads-teaas-3023">
                                {ui.text("leads-teaas-3024", "Hitec City")}
                                <span
                                  className={ui.className("leads-teaas-3025", "sub")}
                                  data-native-key="leads-teaas-3025"
                                >
                                  {ui.text("leads-teaas-3026", "Telangana")}
                                </span>
                              </td>
                              <td data-native-key="leads-teaas-3027">
                                {ui.text("leads-teaas-3028", "Restaurant")}
                              </td>
                              <td
                                className={ui.className("leads-teaas-3029", "r")}
                                data-native-key="leads-teaas-3029"
                              >
                                <b
                                  className={ui.className("leads-teaas-3030", "num")}
                                  data-native-key="leads-teaas-3030"
                                >
                                  {ui.text("leads-teaas-3031", "1,020")}
                                </b>
                                <span
                                  className={ui.className("leads-teaas-3032", "lines sub")}
                                  data-native-key="leads-teaas-3032"
                                >
                                  {ui.text("leads-teaas-3033", "19 kg × 900")}
                                  <br data-native-key="leads-teaas-3034" />
                                  {ui.text("leads-teaas-3035", "47.5 kg × 120")}
                                </span>
                              </td>
                              <td data-native-key="leads-teaas-3036">
                                {ui.text("leads-teaas-3037", "Go Gas · Local refiller")}
                                <span
                                  className={ui.className("leads-teaas-3038", "sub")}
                                  data-native-key="leads-teaas-3038"
                                >
                                  {ui.text("leads-teaas-3039", "Go Gas point, LB Nagar")}
                                </span>
                              </td>
                              <td
                                className={ui.className("leads-teaas-3040", "r num")}
                                data-native-key="leads-teaas-3040"
                              >
                                {ui.text("leads-teaas-3041", "₹2.43 Cr")}
                                <span
                                  className={ui.className("leads-teaas-3042", "sub")}
                                  data-native-key="leads-teaas-3042"
                                >
                                  {ui.text("leads-teaas-3043", "₹20.24 L / month")}
                                </span>
                              </td>
                              <td
                                className={ui.className("leads-teaas-3044", "r num")}
                                data-native-key="leads-teaas-3044"
                              >
                                <b data-native-key="leads-teaas-3045">{ui.text("leads-teaas-3046", "30")}</b>
                                <span
                                  className={ui.className("leads-teaas-3047", "scoreb")}
                                  data-native-key="leads-teaas-3047"
                                >
                                  <i style={{ width: "30%" }} data-native-key="leads-teaas-3048"></i>
                                </span>
                                <br data-native-key="leads-teaas-3049" />
                                <span
                                  className={ui.className("leads-teaas-3050", "pill cold")}
                                  data-native-key="leads-teaas-3050"
                                >
                                  {ui.text("leads-teaas-3051", "Low")}
                                </span>
                              </td>
                              <td
                                className={ui.className("leads-teaas-3052", "nowrap")}
                                data-native-key="leads-teaas-3052"
                              >
                                <span
                                  className={ui.className("leads-teaas-3053", "pill stage")}
                                  data-native-key="leads-teaas-3053"
                                >
                                  {ui.text("leads-teaas-3054", "Qualified")}
                                </span>
                              </td>
                              <td
                                className={ui.className("leads-teaas-3055", "nowrap")}
                                data-native-key="leads-teaas-3055"
                              >
                                {ui.text("leads-teaas-3056", "09-Dec-2026")}
                              </td>
                              <td data-native-key="leads-teaas-3057">
                                {ui.text("leads-teaas-3058", "Naveen Kumar S")}
                              </td>
                            </tr>
                          )}
                          {ui.visible("leads-teaas-3059") && (
                            <tr
                              data-lid={"L-0452"}
                              data-native-key="leads-teaas-3059"
                              onClick={(event) => ui.activate("leads-teaas-3059", event)}
                            >
                              <td
                                className={ui.className("leads-teaas-3060", "sno")}
                                data-native-key="leads-teaas-3060"
                              ></td>
                              <td data-native-key="leads-teaas-3061">
                                <span
                                  className={ui.className("leads-teaas-3062", "co")}
                                  data-id={"L-0452"}
                                  role={"link"}
                                  tabIndex={"0"}
                                  data-native-key="leads-teaas-3062"
                                  onClick={(event) => ui.activate("leads-teaas-3062", event)}
                                >
                                  {ui.text("leads-teaas-3063", "Hotel Minerva Grand")}
                                </span>
                                <span
                                  className={ui.className("leads-teaas-3064", "sub mono")}
                                  data-native-key="leads-teaas-3064"
                                >
                                  {ui.text("leads-teaas-3065", "L-0452")}
                                </span>
                              </td>
                              <td data-native-key="leads-teaas-3066">
                                {ui.text("leads-teaas-3067", "Secunderabad")}
                                <span
                                  className={ui.className("leads-teaas-3068", "sub")}
                                  data-native-key="leads-teaas-3068"
                                >
                                  {ui.text("leads-teaas-3069", "Telangana")}
                                </span>
                              </td>
                              <td data-native-key="leads-teaas-3070">
                                {ui.text("leads-teaas-3071", "Hotel")}
                              </td>
                              <td
                                className={ui.className("leads-teaas-3072", "r")}
                                data-native-key="leads-teaas-3072"
                              >
                                <b
                                  className={ui.className("leads-teaas-3073", "num")}
                                  data-native-key="leads-teaas-3073"
                                >
                                  {ui.text("leads-teaas-3074", "46")}
                                </b>
                                <span
                                  className={ui.className("leads-teaas-3075", "lines sub")}
                                  data-native-key="leads-teaas-3075"
                                >
                                  {ui.text("leads-teaas-3076", "19 kg × 40")}
                                  <br data-native-key="leads-teaas-3077" />
                                  {ui.text("leads-teaas-3078", "47.5 kg × 6")}
                                </span>
                              </td>
                              <td data-native-key="leads-teaas-3079">
                                {ui.text("leads-teaas-3080", "Indane · HP")}
                                <span
                                  className={ui.className("leads-teaas-3081", "sub")}
                                  data-native-key="leads-teaas-3081"
                                >
                                  {ui.text("leads-teaas-3082", "Sri Sai Gas Agency")}
                                </span>
                              </td>
                              <td
                                className={ui.className("leads-teaas-3083", "r num")}
                                data-native-key="leads-teaas-3083"
                              >
                                {ui.text("leads-teaas-3084", "₹11.13 L")}
                                <span
                                  className={ui.className("leads-teaas-3085", "sub")}
                                  data-native-key="leads-teaas-3085"
                                >
                                  {ui.text("leads-teaas-3086", "₹92,740 / month")}
                                </span>
                              </td>
                              <td
                                className={ui.className("leads-teaas-3087", "r num")}
                                data-native-key="leads-teaas-3087"
                              >
                                <b data-native-key="leads-teaas-3088">{ui.text("leads-teaas-3089", "0")}</b>
                                <span
                                  className={ui.className("leads-teaas-3090", "scoreb")}
                                  data-native-key="leads-teaas-3090"
                                >
                                  <i style={{ width: "0%" }} data-native-key="leads-teaas-3091"></i>
                                </span>
                                <br data-native-key="leads-teaas-3092" />
                                <span
                                  className={ui.className("leads-teaas-3093", "pill cold")}
                                  data-native-key="leads-teaas-3093"
                                >
                                  {ui.text("leads-teaas-3094", "Low")}
                                </span>
                              </td>
                              <td
                                className={ui.className("leads-teaas-3095", "nowrap")}
                                data-native-key="leads-teaas-3095"
                              >
                                <span
                                  className={ui.className("leads-teaas-3096", "pill stage")}
                                  data-native-key="leads-teaas-3096"
                                >
                                  {ui.text("leads-teaas-3097", "Negotiation")}
                                </span>
                              </td>
                              <td
                                className={ui.className("leads-teaas-3098", "nowrap")}
                                data-native-key="leads-teaas-3098"
                              >
                                {ui.text("leads-teaas-3099", "05-Dec-2026")}
                              </td>
                              <td data-native-key="leads-teaas-3100">
                                {ui.text("leads-teaas-3101", "Akshay")}
                              </td>
                            </tr>
                          )}
                          {ui.visible("leads-teaas-3102") && (
                            <tr
                              data-lid={"L-0458"}
                              data-native-key="leads-teaas-3102"
                              onClick={(event) => ui.activate("leads-teaas-3102", event)}
                            >
                              <td
                                className={ui.className("leads-teaas-3103", "sno")}
                                data-native-key="leads-teaas-3103"
                              ></td>
                              <td data-native-key="leads-teaas-3104">
                                <span
                                  className={ui.className("leads-teaas-3105", "co")}
                                  data-id={"L-0458"}
                                  role={"link"}
                                  tabIndex={"0"}
                                  data-native-key="leads-teaas-3105"
                                  onClick={(event) => ui.activate("leads-teaas-3105", event)}
                                >
                                  {ui.text("leads-teaas-3106", "Dwarka Tiffins")}
                                </span>
                                <span
                                  className={ui.className("leads-teaas-3107", "sub mono")}
                                  data-native-key="leads-teaas-3107"
                                >
                                  {ui.text("leads-teaas-3108", "L-0458")}
                                </span>
                              </td>
                              <td data-native-key="leads-teaas-3109">
                                {ui.text("leads-teaas-3110", "Lakdi-ka-pul")}
                                <span
                                  className={ui.className("leads-teaas-3111", "sub")}
                                  data-native-key="leads-teaas-3111"
                                >
                                  {ui.text("leads-teaas-3112", "Telangana")}
                                </span>
                              </td>
                              <td data-native-key="leads-teaas-3113">
                                {ui.text("leads-teaas-3114", "Tiffin centre")}
                              </td>
                              <td
                                className={ui.className("leads-teaas-3115", "r")}
                                data-native-key="leads-teaas-3115"
                              >
                                <b
                                  className={ui.className("leads-teaas-3116", "num")}
                                  data-native-key="leads-teaas-3116"
                                >
                                  {ui.text("leads-teaas-3117", "12")}
                                </b>
                                <span
                                  className={ui.className("leads-teaas-3118", "lines sub")}
                                  data-native-key="leads-teaas-3118"
                                >
                                  {ui.text("leads-teaas-3119", "19 kg × 12")}
                                </span>
                              </td>
                              <td data-native-key="leads-teaas-3120">
                                {ui.text("leads-teaas-3121", "HP")}
                                <span
                                  className={ui.className("leads-teaas-3122", "sub")}
                                  data-native-key="leads-teaas-3122"
                                >
                                  {ui.text("leads-teaas-3123", "Lakshmi Indane Services")}
                                </span>
                              </td>
                              <td
                                className={ui.className("leads-teaas-3124", "r num")}
                                data-native-key="leads-teaas-3124"
                              >
                                {ui.text("leads-teaas-3125", "₹2.43 L")}
                                <span
                                  className={ui.className("leads-teaas-3126", "sub")}
                                  data-native-key="leads-teaas-3126"
                                >
                                  {ui.text("leads-teaas-3127", "₹20,280 / month")}
                                </span>
                              </td>
                              <td
                                className={ui.className("leads-teaas-3128", "r num")}
                                data-native-key="leads-teaas-3128"
                              >
                                <b data-native-key="leads-teaas-3129">{ui.text("leads-teaas-3130", "0")}</b>
                                <span
                                  className={ui.className("leads-teaas-3131", "scoreb")}
                                  data-native-key="leads-teaas-3131"
                                >
                                  <i style={{ width: "0%" }} data-native-key="leads-teaas-3132"></i>
                                </span>
                                <br data-native-key="leads-teaas-3133" />
                                <span
                                  className={ui.className("leads-teaas-3134", "pill cold")}
                                  data-native-key="leads-teaas-3134"
                                >
                                  {ui.text("leads-teaas-3135", "Low")}
                                </span>
                              </td>
                              <td
                                className={ui.className("leads-teaas-3136", "nowrap")}
                                data-native-key="leads-teaas-3136"
                              >
                                <span
                                  className={ui.className("leads-teaas-3137", "pill stage")}
                                  data-native-key="leads-teaas-3137"
                                >
                                  {ui.text("leads-teaas-3138", "Negotiation")}
                                </span>
                              </td>
                              <td
                                className={ui.className("leads-teaas-3139", "nowrap due-over")}
                                data-native-key="leads-teaas-3139"
                              >
                                {ui.text("leads-teaas-3140", "28-Nov-2026")}
                                <span
                                  className={ui.className("leads-teaas-3141", "sub")}
                                  data-native-key="leads-teaas-3141"
                                >
                                  {ui.text("leads-teaas-3142", "overdue")}
                                </span>
                              </td>
                              <td data-native-key="leads-teaas-3143">
                                {ui.text("leads-teaas-3144", "Sneha Verma")}
                              </td>
                            </tr>
                          )}
                          {ui.visible("leads-teaas-3145") && (
                            <tr
                              data-lid={"L-0461"}
                              data-native-key="leads-teaas-3145"
                              onClick={(event) => ui.activate("leads-teaas-3145", event)}
                            >
                              <td
                                className={ui.className("leads-teaas-3146", "sno")}
                                data-native-key="leads-teaas-3146"
                              ></td>
                              <td data-native-key="leads-teaas-3147">
                                <span
                                  className={ui.className("leads-teaas-3148", "co")}
                                  data-id={"L-0461"}
                                  role={"link"}
                                  tabIndex={"0"}
                                  data-native-key="leads-teaas-3148"
                                  onClick={(event) => ui.activate("leads-teaas-3148", event)}
                                >
                                  {ui.text("leads-teaas-3149", "Sangam Dhaba")}
                                </span>
                                <span
                                  className={ui.className("leads-teaas-3150", "sub mono")}
                                  data-native-key="leads-teaas-3150"
                                >
                                  {ui.text("leads-teaas-3151", "L-0461")}
                                </span>
                              </td>
                              <td data-native-key="leads-teaas-3152">
                                {ui.text("leads-teaas-3153", "Nagole")}
                                <span
                                  className={ui.className("leads-teaas-3154", "sub")}
                                  data-native-key="leads-teaas-3154"
                                >
                                  {ui.text("leads-teaas-3155", "Telangana")}
                                </span>
                              </td>
                              <td data-native-key="leads-teaas-3156">
                                {ui.text("leads-teaas-3157", "Dhaba")}
                              </td>
                              <td
                                className={ui.className("leads-teaas-3158", "r")}
                                data-native-key="leads-teaas-3158"
                              >
                                <b
                                  className={ui.className("leads-teaas-3159", "num")}
                                  data-native-key="leads-teaas-3159"
                                >
                                  {ui.text("leads-teaas-3160", "10")}
                                </b>
                                <span
                                  className={ui.className("leads-teaas-3161", "lines sub")}
                                  data-native-key="leads-teaas-3161"
                                >
                                  {ui.text("leads-teaas-3162", "47.5 kg × 10")}
                                </span>
                              </td>
                              <td data-native-key="leads-teaas-3163">
                                {ui.text("leads-teaas-3164", "Bharat")}
                                <span
                                  className={ui.className("leads-teaas-3165", "sub")}
                                  data-native-key="leads-teaas-3165"
                                >
                                  {ui.text("leads-teaas-3166", "Vijaya Bharat Gas")}
                                </span>
                              </td>
                              <td
                                className={ui.className("leads-teaas-3167", "r num")}
                                data-native-key="leads-teaas-3167"
                              >
                                {ui.text("leads-teaas-3168", "₹5.03 L")}
                                <span
                                  className={ui.className("leads-teaas-3169", "sub")}
                                  data-native-key="leads-teaas-3169"
                                >
                                  {ui.text("leads-teaas-3170", "₹41,900 / month")}
                                </span>
                              </td>
                              <td
                                className={ui.className("leads-teaas-3171", "r num")}
                                data-native-key="leads-teaas-3171"
                              >
                                <b data-native-key="leads-teaas-3172">{ui.text("leads-teaas-3173", "0")}</b>
                                <span
                                  className={ui.className("leads-teaas-3174", "scoreb")}
                                  data-native-key="leads-teaas-3174"
                                >
                                  <i style={{ width: "0%" }} data-native-key="leads-teaas-3175"></i>
                                </span>
                                <br data-native-key="leads-teaas-3176" />
                                <span
                                  className={ui.className("leads-teaas-3177", "pill cold")}
                                  data-native-key="leads-teaas-3177"
                                >
                                  {ui.text("leads-teaas-3178", "Low")}
                                </span>
                              </td>
                              <td
                                className={ui.className("leads-teaas-3179", "nowrap")}
                                data-native-key="leads-teaas-3179"
                              >
                                <span
                                  className={ui.className("leads-teaas-3180", "pill stage")}
                                  data-native-key="leads-teaas-3180"
                                >
                                  {ui.text("leads-teaas-3181", "Contacted")}
                                </span>
                              </td>
                              <td
                                className={ui.className("leads-teaas-3182", "nowrap")}
                                data-native-key="leads-teaas-3182"
                              >
                                {ui.text("leads-teaas-3183", "05-Dec-2026")}
                              </td>
                              <td data-native-key="leads-teaas-3184">
                                {ui.text("leads-teaas-3185", "Sneha Verma")}
                              </td>
                            </tr>
                          )}
                          {ui.visible("leads-teaas-3186") && (
                            <tr
                              data-lid={"L-0463"}
                              data-native-key="leads-teaas-3186"
                              onClick={(event) => ui.activate("leads-teaas-3186", event)}
                            >
                              <td
                                className={ui.className("leads-teaas-3187", "sno")}
                                data-native-key="leads-teaas-3187"
                              ></td>
                              <td data-native-key="leads-teaas-3188">
                                <span
                                  className={ui.className("leads-teaas-3189", "co")}
                                  data-id={"L-0463"}
                                  role={"link"}
                                  tabIndex={"0"}
                                  data-native-key="leads-teaas-3189"
                                  onClick={(event) => ui.activate("leads-teaas-3189", event)}
                                >
                                  {ui.text("leads-teaas-3190", "Khadyam Tiffins")}
                                </span>
                                <span
                                  className={ui.className("leads-teaas-3191", "sub mono")}
                                  data-native-key="leads-teaas-3191"
                                >
                                  {ui.text("leads-teaas-3192", "L-0463")}
                                </span>
                              </td>
                              <td data-native-key="leads-teaas-3193">
                                {ui.text("leads-teaas-3194", "Uppal")}
                                <span
                                  className={ui.className("leads-teaas-3195", "sub")}
                                  data-native-key="leads-teaas-3195"
                                >
                                  {ui.text("leads-teaas-3196", "Telangana")}
                                </span>
                              </td>
                              <td data-native-key="leads-teaas-3197">
                                {ui.text("leads-teaas-3198", "Tiffin centre")}
                              </td>
                              <td
                                className={ui.className("leads-teaas-3199", "r")}
                                data-native-key="leads-teaas-3199"
                              >
                                <b
                                  className={ui.className("leads-teaas-3200", "num")}
                                  data-native-key="leads-teaas-3200"
                                >
                                  {ui.text("leads-teaas-3201", "8")}
                                </b>
                                <span
                                  className={ui.className("leads-teaas-3202", "lines sub")}
                                  data-native-key="leads-teaas-3202"
                                >
                                  {ui.text("leads-teaas-3203", "19 kg × 8")}
                                </span>
                              </td>
                              <td data-native-key="leads-teaas-3204">
                                {ui.text("leads-teaas-3205", "Super Gas")}
                                <span
                                  className={ui.className("leads-teaas-3206", "sub")}
                                  data-native-key="leads-teaas-3206"
                                >
                                  {ui.text("leads-teaas-3207", "Super Gas depot, Uppal")}
                                </span>
                              </td>
                              <td
                                className={ui.className("leads-teaas-3208", "r num")}
                                data-native-key="leads-teaas-3208"
                              >
                                {ui.text("leads-teaas-3209", "₹1.62 L")}
                                <span
                                  className={ui.className("leads-teaas-3210", "sub")}
                                  data-native-key="leads-teaas-3210"
                                >
                                  {ui.text("leads-teaas-3211", "₹13,520 / month")}
                                </span>
                              </td>
                              <td
                                className={ui.className("leads-teaas-3212", "r num")}
                                data-native-key="leads-teaas-3212"
                              >
                                <b data-native-key="leads-teaas-3213">{ui.text("leads-teaas-3214", "0")}</b>
                                <span
                                  className={ui.className("leads-teaas-3215", "scoreb")}
                                  data-native-key="leads-teaas-3215"
                                >
                                  <i style={{ width: "0%" }} data-native-key="leads-teaas-3216"></i>
                                </span>
                                <br data-native-key="leads-teaas-3217" />
                                <span
                                  className={ui.className("leads-teaas-3218", "pill cold")}
                                  data-native-key="leads-teaas-3218"
                                >
                                  {ui.text("leads-teaas-3219", "Low")}
                                </span>
                              </td>
                              <td
                                className={ui.className("leads-teaas-3220", "nowrap")}
                                data-native-key="leads-teaas-3220"
                              >
                                <span
                                  className={ui.className("leads-teaas-3221", "pill stage")}
                                  data-native-key="leads-teaas-3221"
                                >
                                  {ui.text("leads-teaas-3222", "Qualified")}
                                </span>
                              </td>
                              <td
                                className={ui.className("leads-teaas-3223", "nowrap")}
                                data-native-key="leads-teaas-3223"
                              >
                                {ui.text("leads-teaas-3224", "10-Dec-2026")}
                              </td>
                              <td data-native-key="leads-teaas-3225">
                                {ui.text("leads-teaas-3226", "Sneha Verma")}
                              </td>
                            </tr>
                          )}
                          {ui.visible("leads-teaas-3227") && (
                            <tr
                              data-lid={"L-0449"}
                              data-native-key="leads-teaas-3227"
                              onClick={(event) => ui.activate("leads-teaas-3227", event)}
                            >
                              <td
                                className={ui.className("leads-teaas-3228", "sno")}
                                data-native-key="leads-teaas-3228"
                              ></td>
                              <td data-native-key="leads-teaas-3229">
                                <span
                                  className={ui.className("leads-teaas-3230", "co")}
                                  data-id={"L-0449"}
                                  role={"link"}
                                  tabIndex={"0"}
                                  data-native-key="leads-teaas-3230"
                                  onClick={(event) => ui.activate("leads-teaas-3230", event)}
                                >
                                  {ui.text("leads-teaas-3231", "Maryadha Ramana")}
                                </span>
                                <span
                                  className={ui.className("leads-teaas-3232", "sub mono")}
                                  data-native-key="leads-teaas-3232"
                                >
                                  {ui.text("leads-teaas-3233", "L-0449")}
                                </span>
                              </td>
                              <td data-native-key="leads-teaas-3234">
                                {ui.text("leads-teaas-3235", "Dilsukhnagar")}
                                <span
                                  className={ui.className("leads-teaas-3236", "sub")}
                                  data-native-key="leads-teaas-3236"
                                >
                                  {ui.text("leads-teaas-3237", "Telangana")}
                                </span>
                              </td>
                              <td data-native-key="leads-teaas-3238">
                                {ui.text("leads-teaas-3239", "Restaurant")}
                              </td>
                              <td
                                className={ui.className("leads-teaas-3240", "r")}
                                data-native-key="leads-teaas-3240"
                              >
                                <b
                                  className={ui.className("leads-teaas-3241", "num")}
                                  data-native-key="leads-teaas-3241"
                                >
                                  {ui.text("leads-teaas-3242", "26")}
                                </b>
                                <span
                                  className={ui.className("leads-teaas-3243", "lines sub")}
                                  data-native-key="leads-teaas-3243"
                                >
                                  {ui.text("leads-teaas-3244", "47.5 kg × 26")}
                                </span>
                              </td>
                              <td data-native-key="leads-teaas-3245">
                                {ui.text("leads-teaas-3246", "Go Gas")}
                                <span
                                  className={ui.className("leads-teaas-3247", "sub")}
                                  data-native-key="leads-teaas-3247"
                                >
                                  {ui.text("leads-teaas-3248", "Go Gas point, LB Nagar")}
                                </span>
                              </td>
                              <td
                                className={ui.className("leads-teaas-3249", "r num")}
                                data-native-key="leads-teaas-3249"
                              >
                                {ui.text("leads-teaas-3250", "₹13.07 L")}
                                <span
                                  className={ui.className("leads-teaas-3251", "sub")}
                                  data-native-key="leads-teaas-3251"
                                >
                                  {ui.text("leads-teaas-3252", "₹1.09 L / month")}
                                </span>
                              </td>
                              <td
                                className={ui.className("leads-teaas-3253", "r num")}
                                data-native-key="leads-teaas-3253"
                              >
                                <b data-native-key="leads-teaas-3254">{ui.text("leads-teaas-3255", "0")}</b>
                                <span
                                  className={ui.className("leads-teaas-3256", "scoreb")}
                                  data-native-key="leads-teaas-3256"
                                >
                                  <i style={{ width: "0%" }} data-native-key="leads-teaas-3257"></i>
                                </span>
                                <br data-native-key="leads-teaas-3258" />
                                <span
                                  className={ui.className("leads-teaas-3259", "pill cold")}
                                  data-native-key="leads-teaas-3259"
                                >
                                  {ui.text("leads-teaas-3260", "Low")}
                                </span>
                              </td>
                              <td
                                className={ui.className("leads-teaas-3261", "nowrap")}
                                data-native-key="leads-teaas-3261"
                              >
                                <span
                                  className={ui.className("leads-teaas-3262", "pill stage")}
                                  data-native-key="leads-teaas-3262"
                                >
                                  {ui.text("leads-teaas-3263", "Site Survey")}
                                </span>
                              </td>
                              <td
                                className={ui.className("leads-teaas-3264", "nowrap")}
                                data-native-key="leads-teaas-3264"
                              >
                                {ui.text("leads-teaas-3265", "04-Dec-2026")}
                              </td>
                              <td data-native-key="leads-teaas-3266">
                                {ui.text("leads-teaas-3267", "Naveen Kumar S")}
                              </td>
                            </tr>
                          )}
                          {ui.visible("leads-teaas-3268") && (
                            <tr
                              data-lid={"L-0466"}
                              data-native-key="leads-teaas-3268"
                              onClick={(event) => ui.activate("leads-teaas-3268", event)}
                            >
                              <td
                                className={ui.className("leads-teaas-3269", "sno")}
                                data-native-key="leads-teaas-3269"
                              ></td>
                              <td data-native-key="leads-teaas-3270">
                                <span
                                  className={ui.className("leads-teaas-3271", "co")}
                                  data-id={"L-0466"}
                                  role={"link"}
                                  tabIndex={"0"}
                                  data-native-key="leads-teaas-3271"
                                  onClick={(event) => ui.activate("leads-teaas-3271", event)}
                                >
                                  {ui.text("leads-teaas-3272", "City Care Clinic")}
                                </span>
                                <span
                                  className={ui.className("leads-teaas-3273", "sub mono")}
                                  data-native-key="leads-teaas-3273"
                                >
                                  {ui.text("leads-teaas-3274", "L-0466")}
                                </span>
                              </td>
                              <td data-native-key="leads-teaas-3275">
                                {ui.text("leads-teaas-3276", "Nagole")}
                                <span
                                  className={ui.className("leads-teaas-3277", "sub")}
                                  data-native-key="leads-teaas-3277"
                                >
                                  {ui.text("leads-teaas-3278", "Telangana")}
                                </span>
                              </td>
                              <td data-native-key="leads-teaas-3279">
                                {ui.text("leads-teaas-3280", "Hospital")}
                              </td>
                              <td
                                className={ui.className("leads-teaas-3281", "r")}
                                data-native-key="leads-teaas-3281"
                              >
                                <b
                                  className={ui.className("leads-teaas-3282", "num")}
                                  data-native-key="leads-teaas-3282"
                                >
                                  {ui.text("leads-teaas-3283", "8")}
                                </b>
                                <span
                                  className={ui.className("leads-teaas-3284", "lines sub")}
                                  data-native-key="leads-teaas-3284"
                                >
                                  {ui.text("leads-teaas-3285", "19 kg × 8")}
                                </span>
                              </td>
                              <td data-native-key="leads-teaas-3286">
                                {ui.text("leads-teaas-3287", "Pure")}
                                <span
                                  className={ui.className("leads-teaas-3288", "sub")}
                                  data-native-key="leads-teaas-3288"
                                >
                                  {ui.text("leads-teaas-3289", "Pure Gas dealer, Kukatpally")}
                                </span>
                              </td>
                              <td
                                className={ui.className("leads-teaas-3290", "r num")}
                                data-native-key="leads-teaas-3290"
                              >
                                {ui.text("leads-teaas-3291", "₹1.62 L")}
                                <span
                                  className={ui.className("leads-teaas-3292", "sub")}
                                  data-native-key="leads-teaas-3292"
                                >
                                  {ui.text("leads-teaas-3293", "₹13,520 / month")}
                                </span>
                              </td>
                              <td
                                className={ui.className("leads-teaas-3294", "r num")}
                                data-native-key="leads-teaas-3294"
                              >
                                <b data-native-key="leads-teaas-3295">{ui.text("leads-teaas-3296", "0")}</b>
                                <span
                                  className={ui.className("leads-teaas-3297", "scoreb")}
                                  data-native-key="leads-teaas-3297"
                                >
                                  <i style={{ width: "0%" }} data-native-key="leads-teaas-3298"></i>
                                </span>
                                <br data-native-key="leads-teaas-3299" />
                                <span
                                  className={ui.className("leads-teaas-3300", "pill cold")}
                                  data-native-key="leads-teaas-3300"
                                >
                                  {ui.text("leads-teaas-3301", "Low")}
                                </span>
                              </td>
                              <td
                                className={ui.className("leads-teaas-3302", "nowrap")}
                                data-native-key="leads-teaas-3302"
                              >
                                <span
                                  className={ui.className("leads-teaas-3303", "pill stage")}
                                  data-native-key="leads-teaas-3303"
                                >
                                  {ui.text("leads-teaas-3304", "New")}
                                </span>
                              </td>
                              <td
                                className={ui.className("leads-teaas-3305", "nowrap")}
                                data-native-key="leads-teaas-3305"
                              >
                                {ui.text("leads-teaas-3306", "05-Dec-2026")}
                              </td>
                              <td data-native-key="leads-teaas-3307">
                                {ui.text("leads-teaas-3308", "Ravi Kumar")}
                              </td>
                            </tr>
                          )}
                          {ui.visible("leads-teaas-3309") && (
                            <tr
                              data-lid={"L-0459"}
                              data-native-key="leads-teaas-3309"
                              onClick={(event) => ui.activate("leads-teaas-3309", event)}
                            >
                              <td
                                className={ui.className("leads-teaas-3310", "sno")}
                                data-native-key="leads-teaas-3310"
                              ></td>
                              <td data-native-key="leads-teaas-3311">
                                <span
                                  className={ui.className("leads-teaas-3312", "co")}
                                  data-id={"L-0459"}
                                  role={"link"}
                                  tabIndex={"0"}
                                  data-native-key="leads-teaas-3312"
                                  onClick={(event) => ui.activate("leads-teaas-3312", event)}
                                >
                                  {ui.text("leads-teaas-3313", "Deccan Pharma canteen")}
                                </span>
                                <span
                                  className={ui.className("leads-teaas-3314", "sub mono")}
                                  data-native-key="leads-teaas-3314"
                                >
                                  {ui.text("leads-teaas-3315", "L-0459")}
                                </span>
                              </td>
                              <td data-native-key="leads-teaas-3316">
                                {ui.text("leads-teaas-3317", "Dundigal")}
                                <span
                                  className={ui.className("leads-teaas-3318", "sub")}
                                  data-native-key="leads-teaas-3318"
                                >
                                  {ui.text("leads-teaas-3319", "Telangana")}
                                </span>
                              </td>
                              <td data-native-key="leads-teaas-3320">
                                {ui.text("leads-teaas-3321", "Industrial canteen")}
                              </td>
                              <td
                                className={ui.className("leads-teaas-3322", "r")}
                                data-native-key="leads-teaas-3322"
                              >
                                <b
                                  className={ui.className("leads-teaas-3323", "num")}
                                  data-native-key="leads-teaas-3323"
                                >
                                  {ui.text("leads-teaas-3324", "12")}
                                </b>
                                <span
                                  className={ui.className("leads-teaas-3325", "lines sub")}
                                  data-native-key="leads-teaas-3325"
                                >
                                  {ui.text("leads-teaas-3326", "47.5 kg × 12")}
                                </span>
                              </td>
                              <td data-native-key="leads-teaas-3327">
                                {ui.text("leads-teaas-3328", "Total")}
                                <span
                                  className={ui.className("leads-teaas-3329", "sub")}
                                  data-native-key="leads-teaas-3329"
                                >
                                  {ui.text("leads-teaas-3330", "Total Gas, Balanagar")}
                                </span>
                              </td>
                              <td
                                className={ui.className("leads-teaas-3331", "r num")}
                                data-native-key="leads-teaas-3331"
                              >
                                {ui.text("leads-teaas-3332", "₹6.03 L")}
                                <span
                                  className={ui.className("leads-teaas-3333", "sub")}
                                  data-native-key="leads-teaas-3333"
                                >
                                  {ui.text("leads-teaas-3334", "₹50,280 / month")}
                                </span>
                              </td>
                              <td
                                className={ui.className("leads-teaas-3335", "r num")}
                                data-native-key="leads-teaas-3335"
                              >
                                <b data-native-key="leads-teaas-3336">{ui.text("leads-teaas-3337", "0")}</b>
                                <span
                                  className={ui.className("leads-teaas-3338", "scoreb")}
                                  data-native-key="leads-teaas-3338"
                                >
                                  <i style={{ width: "0%" }} data-native-key="leads-teaas-3339"></i>
                                </span>
                                <br data-native-key="leads-teaas-3340" />
                                <span
                                  className={ui.className("leads-teaas-3341", "pill cold")}
                                  data-native-key="leads-teaas-3341"
                                >
                                  {ui.text("leads-teaas-3342", "Low")}
                                </span>
                              </td>
                              <td
                                className={ui.className("leads-teaas-3343", "nowrap")}
                                data-native-key="leads-teaas-3343"
                              >
                                <span
                                  className={ui.className("leads-teaas-3344", "pill stage")}
                                  data-native-key="leads-teaas-3344"
                                >
                                  {ui.text("leads-teaas-3345", "Proposal Sent")}
                                </span>
                              </td>
                              <td
                                className={ui.className("leads-teaas-3346", "nowrap")}
                                data-native-key="leads-teaas-3346"
                              >
                                {ui.text("leads-teaas-3347", "04-Dec-2026")}
                              </td>
                              <td data-native-key="leads-teaas-3348">
                                {ui.text("leads-teaas-3349", "Ravi Kumar")}
                              </td>
                            </tr>
                          )}
                          {ui.visible("leads-teaas-3350") && (
                            <tr
                              data-lid={"L-0444"}
                              data-native-key="leads-teaas-3350"
                              onClick={(event) => ui.activate("leads-teaas-3350", event)}
                            >
                              <td
                                className={ui.className("leads-teaas-3351", "sno")}
                                data-native-key="leads-teaas-3351"
                              ></td>
                              <td data-native-key="leads-teaas-3352">
                                <span
                                  className={ui.className("leads-teaas-3353", "co")}
                                  data-id={"L-0444"}
                                  role={"link"}
                                  tabIndex={"0"}
                                  data-native-key="leads-teaas-3353"
                                  onClick={(event) => ui.activate("leads-teaas-3353", event)}
                                >
                                  {ui.text("leads-teaas-3354", "Sri Balaji Family Dhaba")}
                                </span>
                                <span
                                  className={ui.className("leads-teaas-3355", "sub mono")}
                                  data-native-key="leads-teaas-3355"
                                >
                                  {ui.text("leads-teaas-3356", "L-0444")}
                                </span>
                              </td>
                              <td data-native-key="leads-teaas-3357">
                                {ui.text("leads-teaas-3358", "Hayathnagar")}
                                <span
                                  className={ui.className("leads-teaas-3359", "sub")}
                                  data-native-key="leads-teaas-3359"
                                >
                                  {ui.text("leads-teaas-3360", "Telangana")}
                                </span>
                              </td>
                              <td data-native-key="leads-teaas-3361">
                                {ui.text("leads-teaas-3362", "Dhaba")}
                              </td>
                              <td
                                className={ui.className("leads-teaas-3363", "r")}
                                data-native-key="leads-teaas-3363"
                              >
                                <b
                                  className={ui.className("leads-teaas-3364", "num")}
                                  data-native-key="leads-teaas-3364"
                                >
                                  {ui.text("leads-teaas-3365", "24")}
                                </b>
                                <span
                                  className={ui.className("leads-teaas-3366", "lines sub")}
                                  data-native-key="leads-teaas-3366"
                                >
                                  {ui.text("leads-teaas-3367", "19 kg × 24")}
                                </span>
                              </td>
                              <td data-native-key="leads-teaas-3368">
                                {ui.text("leads-teaas-3369", "Indane")}
                                <span
                                  className={ui.className("leads-teaas-3370", "sub")}
                                  data-native-key="leads-teaas-3370"
                                >
                                  {ui.text("leads-teaas-3371", "Sri Sai Gas Agency")}
                                </span>
                              </td>
                              <td
                                className={ui.className("leads-teaas-3372", "r num")}
                                data-native-key="leads-teaas-3372"
                              >
                                {ui.text("leads-teaas-3373", "₹4.87 L")}
                                <span
                                  className={ui.className("leads-teaas-3374", "sub")}
                                  data-native-key="leads-teaas-3374"
                                >
                                  {ui.text("leads-teaas-3375", "₹40,560 / month")}
                                </span>
                              </td>
                              <td
                                className={ui.className("leads-teaas-3376", "r num")}
                                data-native-key="leads-teaas-3376"
                              >
                                <b data-native-key="leads-teaas-3377">{ui.text("leads-teaas-3378", "0")}</b>
                                <span
                                  className={ui.className("leads-teaas-3379", "scoreb")}
                                  data-native-key="leads-teaas-3379"
                                >
                                  <i style={{ width: "0%" }} data-native-key="leads-teaas-3380"></i>
                                </span>
                                <br data-native-key="leads-teaas-3381" />
                                <span
                                  className={ui.className("leads-teaas-3382", "pill won")}
                                  data-native-key="leads-teaas-3382"
                                >
                                  {ui.text("leads-teaas-3383", "Won")}
                                </span>
                              </td>
                              <td
                                className={ui.className("leads-teaas-3384", "nowrap")}
                                data-native-key="leads-teaas-3384"
                              >
                                <span
                                  className={ui.className("leads-teaas-3385", "pill stage")}
                                  data-native-key="leads-teaas-3385"
                                >
                                  {ui.text("leads-teaas-3386", "Supplying")}
                                </span>
                              </td>
                              <td
                                className={ui.className("leads-teaas-3387", "nowrap")}
                                data-native-key="leads-teaas-3387"
                              >
                                {ui.text("leads-teaas-3388", "—")}
                                <span
                                  className={ui.className("leads-teaas-3389", "sub")}
                                  data-native-key="leads-teaas-3389"
                                >
                                  {ui.text("leads-teaas-3390", "refill due 04-Dec-2026")}
                                </span>
                              </td>
                              <td data-native-key="leads-teaas-3391">
                                {ui.text("leads-teaas-3392", "Akshay")}
                              </td>
                            </tr>
                          )}
                          {ui.visible("leads-teaas-3393") && (
                            <tr
                              data-lid={"L-0431"}
                              data-native-key="leads-teaas-3393"
                              onClick={(event) => ui.activate("leads-teaas-3393", event)}
                            >
                              <td
                                className={ui.className("leads-teaas-3394", "sno")}
                                data-native-key="leads-teaas-3394"
                              ></td>
                              <td data-native-key="leads-teaas-3395">
                                <span
                                  className={ui.className("leads-teaas-3396", "co")}
                                  data-id={"L-0431"}
                                  role={"link"}
                                  tabIndex={"0"}
                                  data-native-key="leads-teaas-3396"
                                  onClick={(event) => ui.activate("leads-teaas-3396", event)}
                                >
                                  {ui.text("leads-teaas-3397", "Krupa Tiffin Centre")}
                                </span>
                                <span
                                  className={ui.className("leads-teaas-3398", "sub mono")}
                                  data-native-key="leads-teaas-3398"
                                >
                                  {ui.text("leads-teaas-3399", "L-0431")}
                                </span>
                              </td>
                              <td data-native-key="leads-teaas-3400">
                                {ui.text("leads-teaas-3401", "Hayathnagar")}
                                <span
                                  className={ui.className("leads-teaas-3402", "sub")}
                                  data-native-key="leads-teaas-3402"
                                >
                                  {ui.text("leads-teaas-3403", "Telangana")}
                                </span>
                              </td>
                              <td data-native-key="leads-teaas-3404">
                                {ui.text("leads-teaas-3405", "Tiffin centre")}
                              </td>
                              <td
                                className={ui.className("leads-teaas-3406", "r")}
                                data-native-key="leads-teaas-3406"
                              >
                                <b
                                  className={ui.className("leads-teaas-3407", "num")}
                                  data-native-key="leads-teaas-3407"
                                >
                                  {ui.text("leads-teaas-3408", "16")}
                                </b>
                                <span
                                  className={ui.className("leads-teaas-3409", "lines sub")}
                                  data-native-key="leads-teaas-3409"
                                >
                                  {ui.text("leads-teaas-3410", "19 kg × 16")}
                                </span>
                              </td>
                              <td data-native-key="leads-teaas-3411">
                                {ui.text("leads-teaas-3412", "HP")}
                                <span
                                  className={ui.className("leads-teaas-3413", "sub")}
                                  data-native-key="leads-teaas-3413"
                                >
                                  {ui.text("leads-teaas-3414", "Lakshmi Indane Services")}
                                </span>
                              </td>
                              <td
                                className={ui.className("leads-teaas-3415", "r num")}
                                data-native-key="leads-teaas-3415"
                              >
                                {ui.text("leads-teaas-3416", "₹3.24 L")}
                                <span
                                  className={ui.className("leads-teaas-3417", "sub")}
                                  data-native-key="leads-teaas-3417"
                                >
                                  {ui.text("leads-teaas-3418", "₹27,040 / month")}
                                </span>
                              </td>
                              <td
                                className={ui.className("leads-teaas-3419", "r num")}
                                data-native-key="leads-teaas-3419"
                              >
                                <b data-native-key="leads-teaas-3420">{ui.text("leads-teaas-3421", "0")}</b>
                                <span
                                  className={ui.className("leads-teaas-3422", "scoreb")}
                                  data-native-key="leads-teaas-3422"
                                >
                                  <i style={{ width: "0%" }} data-native-key="leads-teaas-3423"></i>
                                </span>
                                <br data-native-key="leads-teaas-3424" />
                                <span
                                  className={ui.className("leads-teaas-3425", "pill won")}
                                  data-native-key="leads-teaas-3425"
                                >
                                  {ui.text("leads-teaas-3426", "Won")}
                                </span>
                              </td>
                              <td
                                className={ui.className("leads-teaas-3427", "nowrap")}
                                data-native-key="leads-teaas-3427"
                              >
                                <span
                                  className={ui.className("leads-teaas-3428", "pill stage")}
                                  data-native-key="leads-teaas-3428"
                                >
                                  {ui.text("leads-teaas-3429", "Supplying")}
                                </span>
                              </td>
                              <td
                                className={ui.className("leads-teaas-3430", "nowrap")}
                                data-native-key="leads-teaas-3430"
                              >
                                {ui.text("leads-teaas-3431", "—")}
                                <span
                                  className={ui.className("leads-teaas-3432", "sub")}
                                  data-native-key="leads-teaas-3432"
                                >
                                  {ui.text("leads-teaas-3433", "refill due 08-Dec-2026")}
                                </span>
                              </td>
                              <td data-native-key="leads-teaas-3434">
                                {ui.text("leads-teaas-3435", "Naveen Kumar S")}
                              </td>
                            </tr>
                          )}
                          {ui.visible("leads-teaas-3436") && (
                            <tr
                              data-lid={"L-0402"}
                              data-native-key="leads-teaas-3436"
                              onClick={(event) => ui.activate("leads-teaas-3436", event)}
                            >
                              <td
                                className={ui.className("leads-teaas-3437", "sno")}
                                data-native-key="leads-teaas-3437"
                              ></td>
                              <td data-native-key="leads-teaas-3438">
                                <span
                                  className={ui.className("leads-teaas-3439", "co")}
                                  data-id={"L-0402"}
                                  role={"link"}
                                  tabIndex={"0"}
                                  data-native-key="leads-teaas-3439"
                                  onClick={(event) => ui.activate("leads-teaas-3439", event)}
                                >
                                  {ui.text("leads-teaas-3440", "Karachi Bakery")}
                                </span>
                                <span
                                  className={ui.className("leads-teaas-3441", "sub mono")}
                                  data-native-key="leads-teaas-3441"
                                >
                                  {ui.text("leads-teaas-3442", "L-0402")}
                                </span>
                              </td>
                              <td data-native-key="leads-teaas-3443">
                                {ui.text("leads-teaas-3444", "Saroornagar")}
                                <span
                                  className={ui.className("leads-teaas-3445", "sub")}
                                  data-native-key="leads-teaas-3445"
                                >
                                  {ui.text("leads-teaas-3446", "Telangana")}
                                </span>
                              </td>
                              <td data-native-key="leads-teaas-3447">
                                {ui.text("leads-teaas-3448", "Bakery")}
                              </td>
                              <td
                                className={ui.className("leads-teaas-3449", "r")}
                                data-native-key="leads-teaas-3449"
                              >
                                <b
                                  className={ui.className("leads-teaas-3450", "num")}
                                  data-native-key="leads-teaas-3450"
                                >
                                  {ui.text("leads-teaas-3451", "44")}
                                </b>
                                <span
                                  className={ui.className("leads-teaas-3452", "lines sub")}
                                  data-native-key="leads-teaas-3452"
                                >
                                  {ui.text("leads-teaas-3453", "47.5 kg × 30")}
                                  <br data-native-key="leads-teaas-3454" />
                                  {ui.text("leads-teaas-3455", "19 kg × 14")}
                                </span>
                              </td>
                              <td data-native-key="leads-teaas-3456">
                                {ui.text("leads-teaas-3457", "Bharat · Local refiller")}
                                <span
                                  className={ui.className("leads-teaas-3458", "sub")}
                                  data-native-key="leads-teaas-3458"
                                >
                                  {ui.text("leads-teaas-3459", "Vijaya Bharat Gas")}
                                </span>
                              </td>
                              <td
                                className={ui.className("leads-teaas-3460", "r num")}
                                data-native-key="leads-teaas-3460"
                              >
                                {ui.text("leads-teaas-3461", "₹17.92 L")}
                                <span
                                  className={ui.className("leads-teaas-3462", "sub")}
                                  data-native-key="leads-teaas-3462"
                                >
                                  {ui.text("leads-teaas-3463", "₹1.49 L / month")}
                                </span>
                              </td>
                              <td
                                className={ui.className("leads-teaas-3464", "r num")}
                                data-native-key="leads-teaas-3464"
                              >
                                <b data-native-key="leads-teaas-3465">{ui.text("leads-teaas-3466", "0")}</b>
                                <span
                                  className={ui.className("leads-teaas-3467", "scoreb")}
                                  data-native-key="leads-teaas-3467"
                                >
                                  <i style={{ width: "0%" }} data-native-key="leads-teaas-3468"></i>
                                </span>
                                <br data-native-key="leads-teaas-3469" />
                                <span
                                  className={ui.className("leads-teaas-3470", "pill won")}
                                  data-native-key="leads-teaas-3470"
                                >
                                  {ui.text("leads-teaas-3471", "Won")}
                                </span>
                              </td>
                              <td
                                className={ui.className("leads-teaas-3472", "nowrap")}
                                data-native-key="leads-teaas-3472"
                              >
                                <span
                                  className={ui.className("leads-teaas-3473", "pill stage")}
                                  data-native-key="leads-teaas-3473"
                                >
                                  {ui.text("leads-teaas-3474", "Supplying")}
                                </span>
                              </td>
                              <td
                                className={ui.className("leads-teaas-3475", "nowrap")}
                                data-native-key="leads-teaas-3475"
                              >
                                {ui.text("leads-teaas-3476", "—")}
                                <span
                                  className={ui.className("leads-teaas-3477", "sub")}
                                  data-native-key="leads-teaas-3477"
                                >
                                  {ui.text("leads-teaas-3478", "refill due 07-Dec-2026")}
                                </span>
                              </td>
                              <td data-native-key="leads-teaas-3479">
                                {ui.text("leads-teaas-3480", "Sneha Verma")}
                              </td>
                            </tr>
                          )}
                          {ui.visible("leads-teaas-3481") && (
                            <tr
                              data-lid={"L-0388"}
                              data-native-key="leads-teaas-3481"
                              onClick={(event) => ui.activate("leads-teaas-3481", event)}
                            >
                              <td
                                className={ui.className("leads-teaas-3482", "sno")}
                                data-native-key="leads-teaas-3482"
                              ></td>
                              <td data-native-key="leads-teaas-3483">
                                <span
                                  className={ui.className("leads-teaas-3484", "co")}
                                  data-id={"L-0388"}
                                  role={"link"}
                                  tabIndex={"0"}
                                  data-native-key="leads-teaas-3484"
                                  onClick={(event) => ui.activate("leads-teaas-3484", event)}
                                >
                                  {ui.text("leads-teaas-3485", "Nilachal Bakery")}
                                </span>
                                <span
                                  className={ui.className("leads-teaas-3486", "sub mono")}
                                  data-native-key="leads-teaas-3486"
                                >
                                  {ui.text("leads-teaas-3487", "L-0388")}
                                </span>
                              </td>
                              <td data-native-key="leads-teaas-3488">
                                {ui.text("leads-teaas-3489", "Vanasthalipuram")}
                                <span
                                  className={ui.className("leads-teaas-3490", "sub")}
                                  data-native-key="leads-teaas-3490"
                                >
                                  {ui.text("leads-teaas-3491", "Telangana")}
                                </span>
                              </td>
                              <td data-native-key="leads-teaas-3492">
                                {ui.text("leads-teaas-3493", "Bakery")}
                              </td>
                              <td
                                className={ui.className("leads-teaas-3494", "r")}
                                data-native-key="leads-teaas-3494"
                              >
                                <b
                                  className={ui.className("leads-teaas-3495", "num")}
                                  data-native-key="leads-teaas-3495"
                                >
                                  {ui.text("leads-teaas-3496", "20")}
                                </b>
                                <span
                                  className={ui.className("leads-teaas-3497", "lines sub")}
                                  data-native-key="leads-teaas-3497"
                                >
                                  {ui.text("leads-teaas-3498", "19 kg × 20")}
                                </span>
                              </td>
                              <td data-native-key="leads-teaas-3499">
                                {ui.text("leads-teaas-3500", "Super Gas")}
                                <span
                                  className={ui.className("leads-teaas-3501", "sub")}
                                  data-native-key="leads-teaas-3501"
                                >
                                  {ui.text("leads-teaas-3502", "Super Gas depot, Uppal")}
                                </span>
                              </td>
                              <td
                                className={ui.className("leads-teaas-3503", "r num")}
                                data-native-key="leads-teaas-3503"
                              >
                                {ui.text("leads-teaas-3504", "₹4.06 L")}
                                <span
                                  className={ui.className("leads-teaas-3505", "sub")}
                                  data-native-key="leads-teaas-3505"
                                >
                                  {ui.text("leads-teaas-3506", "₹33,800 / month")}
                                </span>
                              </td>
                              <td
                                className={ui.className("leads-teaas-3507", "r num")}
                                data-native-key="leads-teaas-3507"
                              >
                                <b data-native-key="leads-teaas-3508">{ui.text("leads-teaas-3509", "0")}</b>
                                <span
                                  className={ui.className("leads-teaas-3510", "scoreb")}
                                  data-native-key="leads-teaas-3510"
                                >
                                  <i style={{ width: "0%" }} data-native-key="leads-teaas-3511"></i>
                                </span>
                                <br data-native-key="leads-teaas-3512" />
                                <span
                                  className={ui.className("leads-teaas-3513", "pill won")}
                                  data-native-key="leads-teaas-3513"
                                >
                                  {ui.text("leads-teaas-3514", "Won")}
                                </span>
                              </td>
                              <td
                                className={ui.className("leads-teaas-3515", "nowrap")}
                                data-native-key="leads-teaas-3515"
                              >
                                <span
                                  className={ui.className("leads-teaas-3516", "pill stage")}
                                  data-native-key="leads-teaas-3516"
                                >
                                  {ui.text("leads-teaas-3517", "Supplying")}
                                </span>
                              </td>
                              <td
                                className={ui.className("leads-teaas-3518", "nowrap")}
                                data-native-key="leads-teaas-3518"
                              >
                                {ui.text("leads-teaas-3519", "—")}
                                <span
                                  className={ui.className("leads-teaas-3520", "sub")}
                                  data-native-key="leads-teaas-3520"
                                >
                                  {ui.text("leads-teaas-3521", "refill due 03-Dec-2026")}
                                </span>
                              </td>
                              <td data-native-key="leads-teaas-3522">
                                {ui.text("leads-teaas-3523", "Dhiraj")}
                              </td>
                            </tr>
                          )}
                          {ui.visible("leads-teaas-3524") && (
                            <tr
                              data-lid={"L-0395"}
                              data-native-key="leads-teaas-3524"
                              onClick={(event) => ui.activate("leads-teaas-3524", event)}
                            >
                              <td
                                className={ui.className("leads-teaas-3525", "sno")}
                                data-native-key="leads-teaas-3525"
                              ></td>
                              <td data-native-key="leads-teaas-3526">
                                <span
                                  className={ui.className("leads-teaas-3527", "co")}
                                  data-id={"L-0395"}
                                  role={"link"}
                                  tabIndex={"0"}
                                  data-native-key="leads-teaas-3527"
                                  onClick={(event) => ui.activate("leads-teaas-3527", event)}
                                >
                                  {ui.text("leads-teaas-3528", "Sagar Biryani House")}
                                </span>
                                <span
                                  className={ui.className("leads-teaas-3529", "sub mono")}
                                  data-native-key="leads-teaas-3529"
                                >
                                  {ui.text("leads-teaas-3530", "L-0395")}
                                </span>
                              </td>
                              <td data-native-key="leads-teaas-3531">
                                {ui.text("leads-teaas-3532", "Dilsukhnagar")}
                                <span
                                  className={ui.className("leads-teaas-3533", "sub")}
                                  data-native-key="leads-teaas-3533"
                                >
                                  {ui.text("leads-teaas-3534", "Telangana")}
                                </span>
                              </td>
                              <td data-native-key="leads-teaas-3535">
                                {ui.text("leads-teaas-3536", "Restaurant")}
                              </td>
                              <td
                                className={ui.className("leads-teaas-3537", "r")}
                                data-native-key="leads-teaas-3537"
                              >
                                <b
                                  className={ui.className("leads-teaas-3538", "num")}
                                  data-native-key="leads-teaas-3538"
                                >
                                  {ui.text("leads-teaas-3539", "64")}
                                </b>
                                <span
                                  className={ui.className("leads-teaas-3540", "lines sub")}
                                  data-native-key="leads-teaas-3540"
                                >
                                  {ui.text("leads-teaas-3541", "19 kg × 64")}
                                </span>
                              </td>
                              <td data-native-key="leads-teaas-3542">
                                {ui.text("leads-teaas-3543", "Go Gas")}
                                <span
                                  className={ui.className("leads-teaas-3544", "sub")}
                                  data-native-key="leads-teaas-3544"
                                >
                                  {ui.text("leads-teaas-3545", "Go Gas point, LB Nagar")}
                                </span>
                              </td>
                              <td
                                className={ui.className("leads-teaas-3546", "r num")}
                                data-native-key="leads-teaas-3546"
                              >
                                {ui.text("leads-teaas-3547", "₹12.98 L")}
                                <span
                                  className={ui.className("leads-teaas-3548", "sub")}
                                  data-native-key="leads-teaas-3548"
                                >
                                  {ui.text("leads-teaas-3549", "₹1.08 L / month")}
                                </span>
                              </td>
                              <td
                                className={ui.className("leads-teaas-3550", "r num")}
                                data-native-key="leads-teaas-3550"
                              >
                                <b data-native-key="leads-teaas-3551">{ui.text("leads-teaas-3552", "0")}</b>
                                <span
                                  className={ui.className("leads-teaas-3553", "scoreb")}
                                  data-native-key="leads-teaas-3553"
                                >
                                  <i style={{ width: "0%" }} data-native-key="leads-teaas-3554"></i>
                                </span>
                                <br data-native-key="leads-teaas-3555" />
                                <span
                                  className={ui.className("leads-teaas-3556", "pill won")}
                                  data-native-key="leads-teaas-3556"
                                >
                                  {ui.text("leads-teaas-3557", "Won")}
                                </span>
                              </td>
                              <td
                                className={ui.className("leads-teaas-3558", "nowrap")}
                                data-native-key="leads-teaas-3558"
                              >
                                <span
                                  className={ui.className("leads-teaas-3559", "pill stage")}
                                  data-native-key="leads-teaas-3559"
                                >
                                  {ui.text("leads-teaas-3560", "Supplying")}
                                </span>
                              </td>
                              <td
                                className={ui.className("leads-teaas-3561", "nowrap")}
                                data-native-key="leads-teaas-3561"
                              >
                                {ui.text("leads-teaas-3562", "—")}
                                <span
                                  className={ui.className("leads-teaas-3563", "sub")}
                                  data-native-key="leads-teaas-3563"
                                >
                                  {ui.text("leads-teaas-3564", "refill due 05-Dec-2026")}
                                </span>
                              </td>
                              <td data-native-key="leads-teaas-3565">
                                {ui.text("leads-teaas-3566", "Akshay")}
                              </td>
                            </tr>
                          )}
                          {ui.visible("leads-teaas-3567") && (
                            <tr
                              data-lid={"L-0397"}
                              data-native-key="leads-teaas-3567"
                              onClick={(event) => ui.activate("leads-teaas-3567", event)}
                            >
                              <td
                                className={ui.className("leads-teaas-3568", "sno")}
                                data-native-key="leads-teaas-3568"
                              ></td>
                              <td data-native-key="leads-teaas-3569">
                                <span
                                  className={ui.className("leads-teaas-3570", "co")}
                                  data-id={"L-0397"}
                                  role={"link"}
                                  tabIndex={"0"}
                                  data-native-key="leads-teaas-3570"
                                  onClick={(event) => ui.activate("leads-teaas-3570", event)}
                                >
                                  {ui.text("leads-teaas-3571", "Hotel Krishna Residency")}
                                </span>
                                <span
                                  className={ui.className("leads-teaas-3572", "sub mono")}
                                  data-native-key="leads-teaas-3572"
                                >
                                  {ui.text("leads-teaas-3573", "L-0397")}
                                </span>
                              </td>
                              <td data-native-key="leads-teaas-3574">
                                {ui.text("leads-teaas-3575", "Saroornagar")}
                                <span
                                  className={ui.className("leads-teaas-3576", "sub")}
                                  data-native-key="leads-teaas-3576"
                                >
                                  {ui.text("leads-teaas-3577", "Telangana")}
                                </span>
                              </td>
                              <td data-native-key="leads-teaas-3578">
                                {ui.text("leads-teaas-3579", "Hotel")}
                              </td>
                              <td
                                className={ui.className("leads-teaas-3580", "r")}
                                data-native-key="leads-teaas-3580"
                              >
                                <b
                                  className={ui.className("leads-teaas-3581", "num")}
                                  data-native-key="leads-teaas-3581"
                                >
                                  {ui.text("leads-teaas-3582", "22")}
                                </b>
                                <span
                                  className={ui.className("leads-teaas-3583", "lines sub")}
                                  data-native-key="leads-teaas-3583"
                                >
                                  {ui.text("leads-teaas-3584", "47.5 kg × 22")}
                                </span>
                              </td>
                              <td data-native-key="leads-teaas-3585">
                                {ui.text("leads-teaas-3586", "Pure")}
                                <span
                                  className={ui.className("leads-teaas-3587", "sub")}
                                  data-native-key="leads-teaas-3587"
                                >
                                  {ui.text("leads-teaas-3588", "Pure Gas dealer, Kukatpally")}
                                </span>
                              </td>
                              <td
                                className={ui.className("leads-teaas-3589", "r num")}
                                data-native-key="leads-teaas-3589"
                              >
                                {ui.text("leads-teaas-3590", "₹11.06 L")}
                                <span
                                  className={ui.className("leads-teaas-3591", "sub")}
                                  data-native-key="leads-teaas-3591"
                                >
                                  {ui.text("leads-teaas-3592", "₹92,180 / month")}
                                </span>
                              </td>
                              <td
                                className={ui.className("leads-teaas-3593", "r num")}
                                data-native-key="leads-teaas-3593"
                              >
                                <b data-native-key="leads-teaas-3594">{ui.text("leads-teaas-3595", "0")}</b>
                                <span
                                  className={ui.className("leads-teaas-3596", "scoreb")}
                                  data-native-key="leads-teaas-3596"
                                >
                                  <i style={{ width: "0%" }} data-native-key="leads-teaas-3597"></i>
                                </span>
                                <br data-native-key="leads-teaas-3598" />
                                <span
                                  className={ui.className("leads-teaas-3599", "pill won")}
                                  data-native-key="leads-teaas-3599"
                                >
                                  {ui.text("leads-teaas-3600", "Won")}
                                </span>
                              </td>
                              <td
                                className={ui.className("leads-teaas-3601", "nowrap")}
                                data-native-key="leads-teaas-3601"
                              >
                                <span
                                  className={ui.className("leads-teaas-3602", "pill stage")}
                                  data-native-key="leads-teaas-3602"
                                >
                                  {ui.text("leads-teaas-3603", "Supplying")}
                                </span>
                              </td>
                              <td
                                className={ui.className("leads-teaas-3604", "nowrap")}
                                data-native-key="leads-teaas-3604"
                              >
                                {ui.text("leads-teaas-3605", "—")}
                                <span
                                  className={ui.className("leads-teaas-3606", "sub")}
                                  data-native-key="leads-teaas-3606"
                                >
                                  {ui.text("leads-teaas-3607", "refill due 08-Dec-2026")}
                                </span>
                              </td>
                              <td data-native-key="leads-teaas-3608">
                                {ui.text("leads-teaas-3609", "Akshay")}
                              </td>
                            </tr>
                          )}
                          {ui.visible("leads-teaas-3610") && (
                            <tr
                              data-lid={"L-0405"}
                              data-native-key="leads-teaas-3610"
                              onClick={(event) => ui.activate("leads-teaas-3610", event)}
                            >
                              <td
                                className={ui.className("leads-teaas-3611", "sno")}
                                data-native-key="leads-teaas-3611"
                              ></td>
                              <td data-native-key="leads-teaas-3612">
                                <span
                                  className={ui.className("leads-teaas-3613", "co")}
                                  data-id={"L-0405"}
                                  role={"link"}
                                  tabIndex={"0"}
                                  data-native-key="leads-teaas-3613"
                                  onClick={(event) => ui.activate("leads-teaas-3613", event)}
                                >
                                  {ui.text("leads-teaas-3614", "Vasavi Ladies Hostel")}
                                </span>
                                <span
                                  className={ui.className("leads-teaas-3615", "sub mono")}
                                  data-native-key="leads-teaas-3615"
                                >
                                  {ui.text("leads-teaas-3616", "L-0405")}
                                </span>
                              </td>
                              <td data-native-key="leads-teaas-3617">
                                {ui.text("leads-teaas-3618", "Kothapet")}
                                <span
                                  className={ui.className("leads-teaas-3619", "sub")}
                                  data-native-key="leads-teaas-3619"
                                >
                                  {ui.text("leads-teaas-3620", "Telangana")}
                                </span>
                              </td>
                              <td data-native-key="leads-teaas-3621">
                                {ui.text("leads-teaas-3622", "Hostel")}
                              </td>
                              <td
                                className={ui.className("leads-teaas-3623", "r")}
                                data-native-key="leads-teaas-3623"
                              >
                                <b
                                  className={ui.className("leads-teaas-3624", "num")}
                                  data-native-key="leads-teaas-3624"
                                >
                                  {ui.text("leads-teaas-3625", "18")}
                                </b>
                                <span
                                  className={ui.className("leads-teaas-3626", "lines sub")}
                                  data-native-key="leads-teaas-3626"
                                >
                                  {ui.text("leads-teaas-3627", "19 kg × 18")}
                                </span>
                              </td>
                              <td data-native-key="leads-teaas-3628">
                                {ui.text("leads-teaas-3629", "Total")}
                                <span
                                  className={ui.className("leads-teaas-3630", "sub")}
                                  data-native-key="leads-teaas-3630"
                                >
                                  {ui.text("leads-teaas-3631", "Total Gas, Balanagar")}
                                </span>
                              </td>
                              <td
                                className={ui.className("leads-teaas-3632", "r num")}
                                data-native-key="leads-teaas-3632"
                              >
                                {ui.text("leads-teaas-3633", "₹3.65 L")}
                                <span
                                  className={ui.className("leads-teaas-3634", "sub")}
                                  data-native-key="leads-teaas-3634"
                                >
                                  {ui.text("leads-teaas-3635", "₹30,420 / month")}
                                </span>
                              </td>
                              <td
                                className={ui.className("leads-teaas-3636", "r num")}
                                data-native-key="leads-teaas-3636"
                              >
                                <b data-native-key="leads-teaas-3637">{ui.text("leads-teaas-3638", "0")}</b>
                                <span
                                  className={ui.className("leads-teaas-3639", "scoreb")}
                                  data-native-key="leads-teaas-3639"
                                >
                                  <i style={{ width: "0%" }} data-native-key="leads-teaas-3640"></i>
                                </span>
                                <br data-native-key="leads-teaas-3641" />
                                <span
                                  className={ui.className("leads-teaas-3642", "pill won")}
                                  data-native-key="leads-teaas-3642"
                                >
                                  {ui.text("leads-teaas-3643", "Won")}
                                </span>
                              </td>
                              <td
                                className={ui.className("leads-teaas-3644", "nowrap")}
                                data-native-key="leads-teaas-3644"
                              >
                                <span
                                  className={ui.className("leads-teaas-3645", "pill stage")}
                                  data-native-key="leads-teaas-3645"
                                >
                                  {ui.text("leads-teaas-3646", "Supplying")}
                                </span>
                              </td>
                              <td
                                className={ui.className("leads-teaas-3647", "nowrap")}
                                data-native-key="leads-teaas-3647"
                              >
                                {ui.text("leads-teaas-3648", "—")}
                                <span
                                  className={ui.className("leads-teaas-3649", "sub")}
                                  data-native-key="leads-teaas-3649"
                                >
                                  {ui.text("leads-teaas-3650", "refill due 03-Dec-2026")}
                                </span>
                              </td>
                              <td data-native-key="leads-teaas-3651">
                                {ui.text("leads-teaas-3652", "Ravi Kumar")}
                              </td>
                            </tr>
                          )}
                          {ui.visible("leads-teaas-3653") && (
                            <tr
                              data-lid={"L-0411"}
                              data-native-key="leads-teaas-3653"
                              onClick={(event) => ui.activate("leads-teaas-3653", event)}
                            >
                              <td
                                className={ui.className("leads-teaas-3654", "sno")}
                                data-native-key="leads-teaas-3654"
                              ></td>
                              <td data-native-key="leads-teaas-3655">
                                <span
                                  className={ui.className("leads-teaas-3656", "co")}
                                  data-id={"L-0411"}
                                  role={"link"}
                                  tabIndex={"0"}
                                  data-native-key="leads-teaas-3656"
                                  onClick={(event) => ui.activate("leads-teaas-3656", event)}
                                >
                                  {ui.text("leads-teaas-3657", "Sri Sai Sweets & Bakery")}
                                </span>
                                <span
                                  className={ui.className("leads-teaas-3658", "sub mono")}
                                  data-native-key="leads-teaas-3658"
                                >
                                  {ui.text("leads-teaas-3659", "L-0411")}
                                </span>
                              </td>
                              <td data-native-key="leads-teaas-3660">
                                {ui.text("leads-teaas-3661", "B.N. Reddy Nagar")}
                                <span
                                  className={ui.className("leads-teaas-3662", "sub")}
                                  data-native-key="leads-teaas-3662"
                                >
                                  {ui.text("leads-teaas-3663", "Telangana")}
                                </span>
                              </td>
                              <td data-native-key="leads-teaas-3664">
                                {ui.text("leads-teaas-3665", "Bakery")}
                              </td>
                              <td
                                className={ui.className("leads-teaas-3666", "r")}
                                data-native-key="leads-teaas-3666"
                              >
                                <b
                                  className={ui.className("leads-teaas-3667", "num")}
                                  data-native-key="leads-teaas-3667"
                                >
                                  {ui.text("leads-teaas-3668", "30")}
                                </b>
                                <span
                                  className={ui.className("leads-teaas-3669", "lines sub")}
                                  data-native-key="leads-teaas-3669"
                                >
                                  {ui.text("leads-teaas-3670", "19 kg × 30")}
                                </span>
                              </td>
                              <td data-native-key="leads-teaas-3671">
                                {ui.text("leads-teaas-3672", "Indane")}
                                <span
                                  className={ui.className("leads-teaas-3673", "sub")}
                                  data-native-key="leads-teaas-3673"
                                >
                                  {ui.text("leads-teaas-3674", "Sri Sai Gas Agency")}
                                </span>
                              </td>
                              <td
                                className={ui.className("leads-teaas-3675", "r num")}
                                data-native-key="leads-teaas-3675"
                              >
                                {ui.text("leads-teaas-3676", "₹6.08 L")}
                                <span
                                  className={ui.className("leads-teaas-3677", "sub")}
                                  data-native-key="leads-teaas-3677"
                                >
                                  {ui.text("leads-teaas-3678", "₹50,700 / month")}
                                </span>
                              </td>
                              <td
                                className={ui.className("leads-teaas-3679", "r num")}
                                data-native-key="leads-teaas-3679"
                              >
                                <b data-native-key="leads-teaas-3680">{ui.text("leads-teaas-3681", "0")}</b>
                                <span
                                  className={ui.className("leads-teaas-3682", "scoreb")}
                                  data-native-key="leads-teaas-3682"
                                >
                                  <i style={{ width: "0%" }} data-native-key="leads-teaas-3683"></i>
                                </span>
                                <br data-native-key="leads-teaas-3684" />
                                <span
                                  className={ui.className("leads-teaas-3685", "pill won")}
                                  data-native-key="leads-teaas-3685"
                                >
                                  {ui.text("leads-teaas-3686", "Won")}
                                </span>
                              </td>
                              <td
                                className={ui.className("leads-teaas-3687", "nowrap")}
                                data-native-key="leads-teaas-3687"
                              >
                                <span
                                  className={ui.className("leads-teaas-3688", "pill stage")}
                                  data-native-key="leads-teaas-3688"
                                >
                                  {ui.text("leads-teaas-3689", "Supplying")}
                                </span>
                              </td>
                              <td
                                className={ui.className("leads-teaas-3690", "nowrap")}
                                data-native-key="leads-teaas-3690"
                              >
                                {ui.text("leads-teaas-3691", "—")}
                                <span
                                  className={ui.className("leads-teaas-3692", "sub")}
                                  data-native-key="leads-teaas-3692"
                                >
                                  {ui.text("leads-teaas-3693", "refill due 07-Dec-2026")}
                                </span>
                              </td>
                              <td data-native-key="leads-teaas-3694">
                                {ui.text("leads-teaas-3695", "Akshay")}
                              </td>
                            </tr>
                          )}
                        </>,
                      )}
                    </tbody>
                  </table>
                  <div
                    className={ui.className("leads-teaas-3696", "v12empty muted")}
                    hidden={true}
                    style={{ padding: "24px", textAlign: "center" }}
                    data-native-key="leads-teaas-3696"
                  >
                    {ui.text("leads-teaas-3697", "No leads match these filters.")}
                  </div>
                </div>
                <div
                  className={ui.className("leads-teaas-3698", "note v12foot")}
                  style={{ marginTop: "10px" }}
                  data-native-key="leads-teaas-3698"
                >
                  {ui.text(
                    "leads-teaas-3699",
                    "Score and priority come from the Admin’s retail rubric. Deal value = cylinders/month × our price × 12, with our price from the Admin price list.",
                  )}
                </div>
              </div>
              <div
                className={ui.className("leads-teaas-3700", "v12pane")}
                data-seg={"teaas"}
                style={{}}
                data-native-key="leads-teaas-3700"
                onClick={(event) => ui.activate("leads-teaas-3700", event)}
              >
                <div className={ui.className("leads-teaas-3701", "kpis")} data-native-key="leads-teaas-3701">
                  <div className={ui.className("leads-teaas-3702", "kpi")} data-native-key="leads-teaas-3702">
                    <div className={ui.className("leads-teaas-3703", "v")} data-native-key="leads-teaas-3703">
                      {ui.text("leads-teaas-3704", "6")}
                    </div>
                    <div className={ui.className("leads-teaas-3705", "l")} data-native-key="leads-teaas-3705">
                      {ui.text("leads-teaas-3706", "Open TEaaS leads")}
                    </div>
                    <div className={ui.className("leads-teaas-3707", "s")} data-native-key="leads-teaas-3707">
                      {ui.text("leads-teaas-3708", "6 total · 0 won")}
                    </div>
                  </div>
                  <div
                    className={ui.className("leads-teaas-3709", "kpi good")}
                    data-native-key="leads-teaas-3709"
                  >
                    <div className={ui.className("leads-teaas-3710", "v")} data-native-key="leads-teaas-3710">
                      {ui.text("leads-teaas-3711", "3")}
                    </div>
                    <div className={ui.className("leads-teaas-3712", "l")} data-native-key="leads-teaas-3712">
                      {ui.text("leads-teaas-3713", "High priority")}
                    </div>
                    <div className={ui.className("leads-teaas-3714", "s")} data-native-key="leads-teaas-3714">
                      {ui.text("leads-teaas-3715", "score ≥ 70 · 3 medium · 0 low")}
                    </div>
                  </div>
                  <div
                    className={ui.className("leads-teaas-3716", "kpi alert")}
                    data-native-key="leads-teaas-3716"
                  >
                    <div className={ui.className("leads-teaas-3717", "v")} data-native-key="leads-teaas-3717">
                      {ui.text("leads-teaas-3718", "1")}
                    </div>
                    <div className={ui.className("leads-teaas-3719", "l")} data-native-key="leads-teaas-3719">
                      {ui.text("leads-teaas-3720", "Follow-ups due")}
                    </div>
                    <div className={ui.className("leads-teaas-3721", "s")} data-native-key="leads-teaas-3721">
                      {ui.text("leads-teaas-3722", "0 overdue · 1 today")}
                    </div>
                  </div>
                  <div className={ui.className("leads-teaas-3723", "kpi")} data-native-key="leads-teaas-3723">
                    <div className={ui.className("leads-teaas-3724", "v")} data-native-key="leads-teaas-3724">
                      {ui.text("leads-teaas-3725", "97 lakh")}
                    </div>
                    <div className={ui.className("leads-teaas-3726", "l")} data-native-key="leads-teaas-3726">
                      {ui.text("leads-teaas-3727", "Pipeline · heat load (kcal/hr)")}
                    </div>
                    <div className={ui.className("leads-teaas-3728", "s")} data-native-key="leads-teaas-3728">
                      {ui.text("leads-teaas-3729", "steam 10.5 TPH")}
                    </div>
                  </div>
                  <div
                    className={ui.className("leads-teaas-3730", "kpi good")}
                    data-native-key="leads-teaas-3730"
                  >
                    <div className={ui.className("leads-teaas-3731", "v")} data-native-key="leads-teaas-3731">
                      {ui.text("leads-teaas-3732", "₹2.49 Cr")}
                    </div>
                    <div className={ui.className("leads-teaas-3733", "l")} data-native-key="leads-teaas-3733">
                      {ui.text("leads-teaas-3734", "Pipeline · TEaaS billing / month")}
                    </div>
                    <div className={ui.className("leads-teaas-3735", "s")} data-native-key="leads-teaas-3735">
                      {ui.text("leads-teaas-3736", "at the tariffs on each lead")}
                    </div>
                  </div>
                  <div className={ui.className("leads-teaas-3737", "kpi")} data-native-key="leads-teaas-3737">
                    <div className={ui.className("leads-teaas-3738", "v")} data-native-key="leads-teaas-3738">
                      {ui.text("leads-teaas-3739", "₹1.79 Cr")}
                    </div>
                    <div className={ui.className("leads-teaas-3740", "l")} data-native-key="leads-teaas-3740">
                      {ui.text("leads-teaas-3741", "Customer savings / month")}
                    </div>
                    <div className={ui.className("leads-teaas-3742", "s")} data-native-key="leads-teaas-3742">
                      {ui.text("leads-teaas-3743", "open leads with a saving")}
                    </div>
                  </div>
                </div>
                <div
                  className={ui.className("leads-teaas-3744", "toolbar")}
                  data-native-key="leads-teaas-3744"
                >
                  <div
                    className={ui.className("leads-teaas-3745", "grow")}
                    data-native-key="leads-teaas-3745"
                  >
                    <input
                      className={ui.className("leads-teaas-3746", "input")}
                      data-f={"q"}
                      placeholder={"Search company, city, industry, equipment, fuel…"}
                      data-native-key="leads-teaas-3746"
                      value={ui.value("leads-teaas-3746", "")}
                      onChange={(event) => ui.change("leads-teaas-3746", event.target.value, event)}
                    />
                  </div>
                  <select
                    className={ui.className("leads-teaas-3747", "select")}
                    data-f={"stage"}
                    style={{ width: "150px" }}
                    data-native-key="leads-teaas-3747"
                    value={ui.value("leads-teaas-3747", "")}
                    onChange={(event) => ui.change("leads-teaas-3747", event.target.value, event)}
                  >
                    <option data-native-key="leads-teaas-3748">
                      {ui.text("leads-teaas-3749", "All stages")}
                    </option>
                    <option data-native-key="leads-teaas-3750">{ui.text("leads-teaas-3751", "New")}</option>
                    <option data-native-key="leads-teaas-3752">
                      {ui.text("leads-teaas-3753", "Contacted")}
                    </option>
                    <option data-native-key="leads-teaas-3754">
                      {ui.text("leads-teaas-3755", "Qualified")}
                    </option>
                    <option data-native-key="leads-teaas-3756">
                      {ui.text("leads-teaas-3757", "Site Survey")}
                    </option>
                    <option data-native-key="leads-teaas-3758">
                      {ui.text("leads-teaas-3759", "Proposal Sent")}
                    </option>
                    <option data-native-key="leads-teaas-3760">
                      {ui.text("leads-teaas-3761", "Negotiation")}
                    </option>
                    <option data-native-key="leads-teaas-3762">
                      {ui.text("leads-teaas-3763", "On Hold")}
                    </option>
                    <option data-native-key="leads-teaas-3764">{ui.text("leads-teaas-3765", "Won")}</option>
                    <option data-native-key="leads-teaas-3766">{ui.text("leads-teaas-3767", "Lost")}</option>
                  </select>
                  <select
                    className={ui.className("leads-teaas-3768", "select")}
                    data-f={"prio"}
                    style={{ width: "140px" }}
                    data-native-key="leads-teaas-3768"
                    value={ui.value("leads-teaas-3768", "")}
                    onChange={(event) => ui.change("leads-teaas-3768", event.target.value, event)}
                  >
                    <option data-native-key="leads-teaas-3769">
                      {ui.text("leads-teaas-3770", "All priorities")}
                    </option>
                    <option data-native-key="leads-teaas-3771">{ui.text("leads-teaas-3772", "High")}</option>
                    <option data-native-key="leads-teaas-3773">
                      {ui.text("leads-teaas-3774", "Medium")}
                    </option>
                    <option data-native-key="leads-teaas-3775">{ui.text("leads-teaas-3776", "Low")}</option>
                  </select>
                  <select
                    className={ui.className("leads-teaas-3777", "select")}
                    data-f={"owner"}
                    style={{ width: "190px" }}
                    data-native-key="leads-teaas-3777"
                    value={ui.value("leads-teaas-3777", "")}
                    onChange={(event) => ui.change("leads-teaas-3777", event.target.value, event)}
                  >
                    <option data-native-key="leads-teaas-3778">
                      {ui.text("leads-teaas-3779", "All sales engineers")}
                    </option>
                    <option data-native-key="leads-teaas-3780">
                      {ui.text("leads-teaas-3781", "Akshay")}
                    </option>
                    <option data-native-key="leads-teaas-3782">
                      {ui.text("leads-teaas-3783", "Amit Patil")}
                    </option>
                    <option data-native-key="leads-teaas-3784">{ui.text("leads-teaas-3785", "Anil")}</option>
                    <option data-native-key="leads-teaas-3786">
                      {ui.text("leads-teaas-3787", "Bijay Nayak")}
                    </option>
                    <option data-native-key="leads-teaas-3788">
                      {ui.text("leads-teaas-3789", "Dhiraj")}
                    </option>
                    <option data-native-key="leads-teaas-3790">
                      {ui.text("leads-teaas-3791", "Naveen Kumar S")}
                    </option>
                    <option data-native-key="leads-teaas-3792">
                      {ui.text("leads-teaas-3793", "Ravi Kumar")}
                    </option>
                    <option data-native-key="leads-teaas-3794">
                      {ui.text("leads-teaas-3795", "Ravi Teja")}
                    </option>
                    <option data-native-key="leads-teaas-3796">
                      {ui.text("leads-teaas-3797", "Sneha Verma")}
                    </option>
                  </select>
                  <span
                    className={ui.className("leads-teaas-3798", "muted v12cnt")}
                    style={{ marginLeft: "auto" }}
                    data-native-key="leads-teaas-3798"
                  >
                    {ui.text("leads-teaas-3799", "6 of 6")}
                  </span>
                  <button
                    className={ui.className("leads-teaas-3800", "btn primary")}
                    data-a={"new"}
                    type={"button"}
                    data-native-key="leads-teaas-3800"
                    onClick={(event) => ui.activate("leads-teaas-3800", event)}
                  >
                    {ui.text("leads-teaas-3801", "+ New TEaaS lead")}
                  </button>
                </div>
                <div
                  className={ui.className("leads-teaas-3802", "v12note note")}
                  style={{ margin: "0 0 8px" }}
                  data-native-key="leads-teaas-3802"
                >
                  {ui.text("leads-teaas-3803", "Sorted by ")}
                  <b data-native-key="leads-teaas-3804">{ui.text("leads-teaas-3805", "Score")}</b>
                  {ui.text(
                    "leads-teaas-3806",
                    ", high to low / Z to A. Click any column heading to sort; click again to reverse.",
                  )}
                </div>
                <div
                  className={ui.className("leads-teaas-3807", "tablewrap")}
                  data-native-key="leads-teaas-3807"
                >
                  <table style={{ minWidth: "1300px" }} data-native-key="leads-teaas-3808">
                    <thead data-native-key="leads-teaas-3809">
                      <tr
                        data-native-key="leads-teaas-3810"
                        onClick={(event) => ui.activate("leads-teaas-3810", event)}
                      >
                        <th
                          className={ui.className("leads-teaas-3811", "sno")}
                          data-native-key="leads-teaas-3811"
                          onClick={(event) => ui.activate("leads-teaas-3811", event)}
                        >
                          {ui.text("leads-teaas-3812", "S.No")}
                        </th>
                        <th
                          className={ui.className("leads-teaas-3813", "v12s")}
                          tabIndex={"0"}
                          data-c={"0"}
                          title={"Sort by Company"}
                          aria-sort={"none"}
                          data-native-key="leads-teaas-3813"
                          onClick={(event) => ui.activate("leads-teaas-3813", event)}
                        >
                          {ui.text("leads-teaas-3814", "Company")}
                          <span
                            className={ui.className("leads-teaas-3815", "v12a")}
                            aria-hidden={"true"}
                            data-native-key="leads-teaas-3815"
                          >
                            {ui.text("leads-teaas-3816", "▾")}
                          </span>
                        </th>
                        <th
                          className={ui.className("leads-teaas-3817", "v12s")}
                          tabIndex={"0"}
                          data-c={"1"}
                          title={"Sort by City"}
                          aria-sort={"none"}
                          data-native-key="leads-teaas-3817"
                          onClick={(event) => ui.activate("leads-teaas-3817", event)}
                        >
                          {ui.text("leads-teaas-3818", "City")}
                          <span
                            className={ui.className("leads-teaas-3819", "v12a")}
                            aria-hidden={"true"}
                            data-native-key="leads-teaas-3819"
                          >
                            {ui.text("leads-teaas-3820", "▾")}
                          </span>
                        </th>
                        <th
                          className={ui.className("leads-teaas-3821", "v12s")}
                          tabIndex={"0"}
                          data-c={"2"}
                          title={"Sort by Industry"}
                          aria-sort={"none"}
                          data-native-key="leads-teaas-3821"
                          onClick={(event) => ui.activate("leads-teaas-3821", event)}
                        >
                          {ui.text("leads-teaas-3822", "Industry")}
                          <span
                            className={ui.className("leads-teaas-3823", "v12a")}
                            aria-hidden={"true"}
                            data-native-key="leads-teaas-3823"
                          >
                            {ui.text("leads-teaas-3824", "▾")}
                          </span>
                        </th>
                        <th
                          className={ui.className("leads-teaas-3825", "v12s")}
                          tabIndex={"0"}
                          data-c={"3"}
                          title={"Sort by Equipment"}
                          aria-sort={"none"}
                          data-native-key="leads-teaas-3825"
                          onClick={(event) => ui.activate("leads-teaas-3825", event)}
                        >
                          {ui.text("leads-teaas-3826", "Equipment")}
                          <span
                            className={ui.className("leads-teaas-3827", "v12a")}
                            aria-hidden={"true"}
                            data-native-key="leads-teaas-3827"
                          >
                            {ui.text("leads-teaas-3828", "▾")}
                          </span>
                        </th>
                        <th
                          className={ui.className("leads-teaas-3829", "v12s r")}
                          tabIndex={"0"}
                          data-c={"4"}
                          title={"Sort by Heat load"}
                          aria-sort={"none"}
                          data-native-key="leads-teaas-3829"
                          onClick={(event) => ui.activate("leads-teaas-3829", event)}
                        >
                          {ui.text("leads-teaas-3830", "Heat load")}
                          <span
                            className={ui.className("leads-teaas-3831", "v12a")}
                            aria-hidden={"true"}
                            data-native-key="leads-teaas-3831"
                          >
                            {ui.text("leads-teaas-3832", "▾")}
                          </span>
                        </th>
                        <th
                          className={ui.className("leads-teaas-3833", "v12s")}
                          tabIndex={"0"}
                          data-c={"5"}
                          title={"Sort by Current fuel"}
                          aria-sort={"none"}
                          data-native-key="leads-teaas-3833"
                          onClick={(event) => ui.activate("leads-teaas-3833", event)}
                        >
                          {ui.text("leads-teaas-3834", "Current fuel")}
                          <span
                            className={ui.className("leads-teaas-3835", "v12a")}
                            aria-hidden={"true"}
                            data-native-key="leads-teaas-3835"
                          >
                            {ui.text("leads-teaas-3836", "▾")}
                          </span>
                        </th>
                        <th
                          className={ui.className("leads-teaas-3837", "v12s")}
                          tabIndex={"0"}
                          data-c={"6"}
                          title={"Sort by Tariff"}
                          aria-sort={"none"}
                          data-native-key="leads-teaas-3837"
                          onClick={(event) => ui.activate("leads-teaas-3837", event)}
                        >
                          {ui.text("leads-teaas-3838", "Tariff")}
                          <span
                            className={ui.className("leads-teaas-3839", "v12a")}
                            aria-hidden={"true"}
                            data-native-key="leads-teaas-3839"
                          >
                            {ui.text("leads-teaas-3840", "▾")}
                          </span>
                        </th>
                        <th
                          className={ui.className("leads-teaas-3841", "v12s r")}
                          tabIndex={"0"}
                          data-c={"7"}
                          title={"Sort by Saving ₹/mo"}
                          aria-sort={"none"}
                          data-native-key="leads-teaas-3841"
                          onClick={(event) => ui.activate("leads-teaas-3841", event)}
                        >
                          {ui.text("leads-teaas-3842", "Saving ₹/mo")}
                          <span
                            className={ui.className("leads-teaas-3843", "v12a")}
                            aria-hidden={"true"}
                            data-native-key="leads-teaas-3843"
                          >
                            {ui.text("leads-teaas-3844", "▾")}
                          </span>
                        </th>
                        <th
                          className={ui.className("leads-teaas-3845", "v12s r sorted")}
                          tabIndex={"0"}
                          data-c={"8"}
                          title={"Sort by Score"}
                          aria-sort={"descending"}
                          data-native-key="leads-teaas-3845"
                          onClick={(event) => ui.activate("leads-teaas-3845", event)}
                        >
                          {ui.text("leads-teaas-3846", "Score")}
                          <span
                            className={ui.className("leads-teaas-3847", "v12a")}
                            aria-hidden={"true"}
                            data-native-key="leads-teaas-3847"
                          >
                            {ui.text("leads-teaas-3848", "▾")}
                          </span>
                        </th>
                        <th
                          className={ui.className("leads-teaas-3849", "v12s")}
                          tabIndex={"0"}
                          data-c={"9"}
                          title={"Sort by Stage"}
                          aria-sort={"none"}
                          data-native-key="leads-teaas-3849"
                          onClick={(event) => ui.activate("leads-teaas-3849", event)}
                        >
                          {ui.text("leads-teaas-3850", "Stage")}
                          <span
                            className={ui.className("leads-teaas-3851", "v12a")}
                            aria-hidden={"true"}
                            data-native-key="leads-teaas-3851"
                          >
                            {ui.text("leads-teaas-3852", "▾")}
                          </span>
                        </th>
                        <th
                          className={ui.className("leads-teaas-3853", "v12s")}
                          tabIndex={"0"}
                          data-c={"10"}
                          title={"Sort by Follow-up"}
                          aria-sort={"none"}
                          data-native-key="leads-teaas-3853"
                          onClick={(event) => ui.activate("leads-teaas-3853", event)}
                        >
                          {ui.text("leads-teaas-3854", "Follow-up")}
                          <span
                            className={ui.className("leads-teaas-3855", "v12a")}
                            aria-hidden={"true"}
                            data-native-key="leads-teaas-3855"
                          >
                            {ui.text("leads-teaas-3856", "▾")}
                          </span>
                        </th>
                        <th
                          className={ui.className("leads-teaas-3857", "v12s")}
                          tabIndex={"0"}
                          data-c={"11"}
                          title={"Sort by Owner"}
                          aria-sort={"none"}
                          data-native-key="leads-teaas-3857"
                          onClick={(event) => ui.activate("leads-teaas-3857", event)}
                        >
                          {ui.text("leads-teaas-3858", "Owner")}
                          <span
                            className={ui.className("leads-teaas-3859", "v12a")}
                            aria-hidden={"true"}
                            data-native-key="leads-teaas-3859"
                          >
                            {ui.text("leads-teaas-3860", "▾")}
                          </span>
                        </th>
                      </tr>
                    </thead>
                    <tbody data-native-key="leads-teaas-3861">
                      {ui.rows(
                        "leads-teaas-3861",
                        <>
                          {ui.visible("leads-teaas-3862") && (
                            <tr
                              data-lid={"L-0545"}
                              data-native-key="leads-teaas-3862"
                              onClick={(event) => ui.activate("leads-teaas-3862", event)}
                            >
                              <td
                                className={ui.className("leads-teaas-3863", "sno")}
                                data-native-key="leads-teaas-3863"
                              ></td>
                              <td data-native-key="leads-teaas-3864">
                                <span
                                  className={ui.className("leads-teaas-3865", "co")}
                                  data-id={"L-0545"}
                                  role={"link"}
                                  tabIndex={"0"}
                                  data-native-key="leads-teaas-3865"
                                  onClick={(event) => ui.activate("leads-teaas-3865", event)}
                                >
                                  {ui.text("leads-teaas-3866", "Sri Lakshmi Dairy Products Pvt Ltd")}
                                </span>
                                <span
                                  className={ui.className("leads-teaas-3867", "sub mono")}
                                  data-native-key="leads-teaas-3867"
                                >
                                  {ui.text("leads-teaas-3868", "L-0545")}
                                </span>
                              </td>
                              <td data-native-key="leads-teaas-3869">
                                {ui.text("leads-teaas-3870", "Shamshabad")}
                                <span
                                  className={ui.className("leads-teaas-3871", "sub")}
                                  data-native-key="leads-teaas-3871"
                                >
                                  {ui.text("leads-teaas-3872", "Telangana")}
                                </span>
                              </td>
                              <td data-native-key="leads-teaas-3873">
                                {ui.text("leads-teaas-3874", "Dairy")}
                              </td>
                              <td data-native-key="leads-teaas-3875">
                                <div
                                  className={ui.className("leads-teaas-3876", "eqs")}
                                  data-native-key="leads-teaas-3876"
                                >
                                  <span data-native-key="leads-teaas-3877">
                                    {ui.text("leads-teaas-3878", "Boiler 2 TPH")}
                                  </span>
                                  <span data-native-key="leads-teaas-3879">
                                    {ui.text("leads-teaas-3880", "Hot water generator 3 L kcal/hr")}
                                  </span>
                                </div>
                              </td>
                              <td
                                className={ui.className("leads-teaas-3881", "r num")}
                                data-native-key="leads-teaas-3881"
                              >
                                {ui.text("leads-teaas-3882", "15 L kcal/hr")}
                                <span
                                  className={ui.className("leads-teaas-3883", "sub")}
                                  data-native-key="leads-teaas-3883"
                                >
                                  {ui.text("leads-teaas-3884", "steam 2,000 kg/hr")}
                                </span>
                              </td>
                              <td data-native-key="leads-teaas-3885">
                                {ui.text("leads-teaas-3886", "Furnace oil (FO)")}
                                <span
                                  className={ui.className("leads-teaas-3887", "sub")}
                                  data-native-key="leads-teaas-3887"
                                >
                                  {ui.text("leads-teaas-3888", "₹85.10 L / month")}
                                </span>
                              </td>
                              <td
                                className={ui.className("leads-teaas-3889", "nowrap")}
                                data-native-key="leads-teaas-3889"
                              >
                                {ui.text("leads-teaas-3890", "₹2,600 / t steam")}
                                <span
                                  className={ui.className("leads-teaas-3891", "sub")}
                                  data-native-key="leads-teaas-3891"
                                >
                                  {ui.text("leads-teaas-3892", "₹4.4 / 1,000 kcal")}
                                </span>
                                <span
                                  className={ui.className("leads-teaas-3893", "sub")}
                                  data-native-key="leads-teaas-3893"
                                >
                                  {ui.text("leads-teaas-3894", "10-year contract")}
                                </span>
                              </td>
                              <td
                                className={ui.className("leads-teaas-3895", "r num")}
                                data-native-key="leads-teaas-3895"
                              >
                                <b data-native-key="leads-teaas-3896">
                                  {ui.text("leads-teaas-3897", "₹47.56 L")}
                                </b>
                              </td>
                              <td
                                className={ui.className("leads-teaas-3898", "r num")}
                                data-native-key="leads-teaas-3898"
                              >
                                <b data-native-key="leads-teaas-3899">{ui.text("leads-teaas-3900", "85")}</b>
                                <span
                                  className={ui.className("leads-teaas-3901", "scoreb")}
                                  data-native-key="leads-teaas-3901"
                                >
                                  <i style={{ width: "85%" }} data-native-key="leads-teaas-3902"></i>
                                </span>
                                <br data-native-key="leads-teaas-3903" />
                                <span
                                  className={ui.className("leads-teaas-3904", "pill hot")}
                                  data-native-key="leads-teaas-3904"
                                >
                                  {ui.text("leads-teaas-3905", "High")}
                                </span>
                              </td>
                              <td
                                className={ui.className("leads-teaas-3906", "nowrap")}
                                data-native-key="leads-teaas-3906"
                              >
                                <span
                                  className={ui.className("leads-teaas-3907", "pill stage")}
                                  data-native-key="leads-teaas-3907"
                                >
                                  {ui.text("leads-teaas-3908", "Site Survey")}
                                </span>
                              </td>
                              <td
                                className={ui.className("leads-teaas-3909", "nowrap")}
                                data-native-key="leads-teaas-3909"
                              >
                                {ui.text("leads-teaas-3910", "06-Dec-2026")}
                              </td>
                              <td data-native-key="leads-teaas-3911">
                                {ui.text("leads-teaas-3912", "Sneha Verma")}
                              </td>
                            </tr>
                          )}
                          {ui.visible("leads-teaas-3913") && (
                            <tr
                              data-lid={"L-0547"}
                              data-native-key="leads-teaas-3913"
                              onClick={(event) => ui.activate("leads-teaas-3913", event)}
                            >
                              <td
                                className={ui.className("leads-teaas-3914", "sno")}
                                data-native-key="leads-teaas-3914"
                              ></td>
                              <td data-native-key="leads-teaas-3915">
                                <span
                                  className={ui.className("leads-teaas-3916", "co")}
                                  data-id={"L-0547"}
                                  role={"link"}
                                  tabIndex={"0"}
                                  data-native-key="leads-teaas-3916"
                                  onClick={(event) => ui.activate("leads-teaas-3916", event)}
                                >
                                  {ui.text("leads-teaas-3917", "Medchal Pharma Labs Pvt Ltd")}
                                </span>
                                <span
                                  className={ui.className("leads-teaas-3918", "sub mono")}
                                  data-native-key="leads-teaas-3918"
                                >
                                  {ui.text("leads-teaas-3919", "L-0547")}
                                </span>
                              </td>
                              <td data-native-key="leads-teaas-3920">
                                {ui.text("leads-teaas-3921", "Medchal")}
                                <span
                                  className={ui.className("leads-teaas-3922", "sub")}
                                  data-native-key="leads-teaas-3922"
                                >
                                  {ui.text("leads-teaas-3923", "Telangana")}
                                </span>
                              </td>
                              <td data-native-key="leads-teaas-3924">
                                {ui.text("leads-teaas-3925", "Pharma & bulk drugs")}
                              </td>
                              <td data-native-key="leads-teaas-3926">
                                <div
                                  className={ui.className("leads-teaas-3927", "eqs")}
                                  data-native-key="leads-teaas-3927"
                                >
                                  <span data-native-key="leads-teaas-3928">
                                    {ui.text("leads-teaas-3929", "Boiler 3 TPH")}
                                  </span>
                                </div>
                              </td>
                              <td
                                className={ui.className("leads-teaas-3930", "r num")}
                                data-native-key="leads-teaas-3930"
                              >
                                {ui.text("leads-teaas-3931", "18 L kcal/hr")}
                                <span
                                  className={ui.className("leads-teaas-3932", "sub")}
                                  data-native-key="leads-teaas-3932"
                                >
                                  {ui.text("leads-teaas-3933", "steam 3,000 kg/hr")}
                                </span>
                              </td>
                              <td data-native-key="leads-teaas-3934">
                                {ui.text("leads-teaas-3935", "HSD / diesel")}
                                <span
                                  className={ui.className("leads-teaas-3936", "sub")}
                                  data-native-key="leads-teaas-3936"
                                >
                                  {ui.text("leads-teaas-3937", "₹1.67 Cr / month")}
                                </span>
                              </td>
                              <td
                                className={ui.className("leads-teaas-3938", "nowrap")}
                                data-native-key="leads-teaas-3938"
                              >
                                {ui.text("leads-teaas-3939", "₹3,400 / t steam")}
                                <span
                                  className={ui.className("leads-teaas-3940", "sub")}
                                  data-native-key="leads-teaas-3940"
                                >
                                  {ui.text("leads-teaas-3941", "10-year contract")}
                                </span>
                              </td>
                              <td
                                className={ui.className("leads-teaas-3942", "r num")}
                                data-native-key="leads-teaas-3942"
                              >
                                <b data-native-key="leads-teaas-3943">
                                  {ui.text("leads-teaas-3944", "₹93.95 L")}
                                </b>
                              </td>
                              <td
                                className={ui.className("leads-teaas-3945", "r num")}
                                data-native-key="leads-teaas-3945"
                              >
                                <b data-native-key="leads-teaas-3946">{ui.text("leads-teaas-3947", "85")}</b>
                                <span
                                  className={ui.className("leads-teaas-3948", "scoreb")}
                                  data-native-key="leads-teaas-3948"
                                >
                                  <i style={{ width: "85%" }} data-native-key="leads-teaas-3949"></i>
                                </span>
                                <br data-native-key="leads-teaas-3950" />
                                <span
                                  className={ui.className("leads-teaas-3951", "pill hot")}
                                  data-native-key="leads-teaas-3951"
                                >
                                  {ui.text("leads-teaas-3952", "High")}
                                </span>
                              </td>
                              <td
                                className={ui.className("leads-teaas-3953", "nowrap")}
                                data-native-key="leads-teaas-3953"
                              >
                                <span
                                  className={ui.className("leads-teaas-3954", "pill stage")}
                                  data-native-key="leads-teaas-3954"
                                >
                                  {ui.text("leads-teaas-3955", "Proposal Sent")}
                                </span>
                              </td>
                              <td
                                className={ui.className("leads-teaas-3956", "nowrap")}
                                data-native-key="leads-teaas-3956"
                              >
                                {ui.text("leads-teaas-3957", "04-Dec-2026")}
                              </td>
                              <td data-native-key="leads-teaas-3958">
                                {ui.text("leads-teaas-3959", "Akshay")}
                              </td>
                            </tr>
                          )}
                          {ui.visible("leads-teaas-3960") && (
                            <tr
                              data-lid={"L-0550"}
                              data-native-key="leads-teaas-3960"
                              onClick={(event) => ui.activate("leads-teaas-3960", event)}
                            >
                              <td
                                className={ui.className("leads-teaas-3961", "sno")}
                                data-native-key="leads-teaas-3961"
                              ></td>
                              <td data-native-key="leads-teaas-3962">
                                <span
                                  className={ui.className("leads-teaas-3963", "co")}
                                  data-id={"L-0550"}
                                  role={"link"}
                                  tabIndex={"0"}
                                  data-native-key="leads-teaas-3963"
                                  onClick={(event) => ui.activate("leads-teaas-3963", event)}
                                >
                                  {ui.text("leads-teaas-3964", "Nizam Biscuits Pvt Ltd")}
                                </span>
                                <span
                                  className={ui.className("leads-teaas-3965", "sub mono")}
                                  data-native-key="leads-teaas-3965"
                                >
                                  {ui.text("leads-teaas-3966", "L-0550")}
                                </span>
                              </td>
                              <td data-native-key="leads-teaas-3967">
                                {ui.text("leads-teaas-3968", "Patancheru")}
                                <span
                                  className={ui.className("leads-teaas-3969", "sub")}
                                  data-native-key="leads-teaas-3969"
                                >
                                  {ui.text("leads-teaas-3970", "Telangana")}
                                </span>
                              </td>
                              <td data-native-key="leads-teaas-3971">
                                {ui.text("leads-teaas-3972", "Bakery & biscuits")}
                              </td>
                              <td data-native-key="leads-teaas-3973">
                                <div
                                  className={ui.className("leads-teaas-3974", "eqs")}
                                  data-native-key="leads-teaas-3974"
                                >
                                  <span data-native-key="leads-teaas-3975">
                                    {ui.text("leads-teaas-3976", "Thermic fluid heater 6 L kcal/hr")}
                                  </span>
                                  <span data-native-key="leads-teaas-3977">
                                    {ui.text("leads-teaas-3978", "Hot air generator 3 L kcal/hr")}
                                  </span>
                                </div>
                              </td>
                              <td
                                className={ui.className("leads-teaas-3979", "r num")}
                                data-native-key="leads-teaas-3979"
                              >
                                {ui.text("leads-teaas-3980", "9 L kcal/hr")}
                              </td>
                              <td data-native-key="leads-teaas-3981">
                                {ui.text("leads-teaas-3982", "Furnace oil (FO)")}
                                <span
                                  className={ui.className("leads-teaas-3983", "sub")}
                                  data-native-key="leads-teaas-3983"
                                >
                                  {ui.text("leads-teaas-3984", "₹46.91 L / month")}
                                </span>
                              </td>
                              <td
                                className={ui.className("leads-teaas-3985", "nowrap")}
                                data-native-key="leads-teaas-3985"
                              >
                                {ui.text("leads-teaas-3986", "₹5.6 / 1,000 kcal")}
                                <span
                                  className={ui.className("leads-teaas-3987", "sub")}
                                  data-native-key="leads-teaas-3987"
                                >
                                  {ui.text("leads-teaas-3988", "10-year contract")}
                                </span>
                              </td>
                              <td
                                className={ui.className("leads-teaas-3989", "r num")}
                                data-native-key="leads-teaas-3989"
                              >
                                <b data-native-key="leads-teaas-3990">
                                  {ui.text("leads-teaas-3991", "₹20.70 L")}
                                </b>
                              </td>
                              <td
                                className={ui.className("leads-teaas-3992", "r num")}
                                data-native-key="leads-teaas-3992"
                              >
                                <b data-native-key="leads-teaas-3993">{ui.text("leads-teaas-3994", "84")}</b>
                                <span
                                  className={ui.className("leads-teaas-3995", "scoreb")}
                                  data-native-key="leads-teaas-3995"
                                >
                                  <i style={{ width: "84%" }} data-native-key="leads-teaas-3996"></i>
                                </span>
                                <br data-native-key="leads-teaas-3997" />
                                <span
                                  className={ui.className("leads-teaas-3998", "pill hot")}
                                  data-native-key="leads-teaas-3998"
                                >
                                  {ui.text("leads-teaas-3999", "High")}
                                </span>
                              </td>
                              <td
                                className={ui.className("leads-teaas-4000", "nowrap")}
                                data-native-key="leads-teaas-4000"
                              >
                                <span
                                  className={ui.className("leads-teaas-4001", "pill stage")}
                                  data-native-key="leads-teaas-4001"
                                >
                                  {ui.text("leads-teaas-4002", "Negotiation")}
                                </span>
                              </td>
                              <td
                                className={ui.className("leads-teaas-4003", "nowrap")}
                                data-native-key="leads-teaas-4003"
                              >
                                {ui.text("leads-teaas-4004", "05-Dec-2026")}
                              </td>
                              <td data-native-key="leads-teaas-4005">
                                {ui.text("leads-teaas-4006", "Sneha Verma")}
                              </td>
                            </tr>
                          )}
                          {ui.visible("leads-teaas-4007") && (
                            <tr
                              data-lid={"L-0546"}
                              data-native-key="leads-teaas-4007"
                              onClick={(event) => ui.activate("leads-teaas-4007", event)}
                            >
                              <td
                                className={ui.className("leads-teaas-4008", "sno")}
                                data-native-key="leads-teaas-4008"
                              ></td>
                              <td data-native-key="leads-teaas-4009">
                                <span
                                  className={ui.className("leads-teaas-4010", "co")}
                                  data-id={"L-0546"}
                                  role={"link"}
                                  tabIndex={"0"}
                                  data-native-key="leads-teaas-4010"
                                  onClick={(event) => ui.activate("leads-teaas-4010", event)}
                                >
                                  {ui.text("leads-teaas-4011", "Mahaveer Textile Processors")}
                                </span>
                                <span
                                  className={ui.className("leads-teaas-4012", "sub mono")}
                                  data-native-key="leads-teaas-4012"
                                >
                                  {ui.text("leads-teaas-4013", "L-0546")}
                                </span>
                              </td>
                              <td data-native-key="leads-teaas-4014">
                                {ui.text("leads-teaas-4015", "Ichalkaranji")}
                                <span
                                  className={ui.className("leads-teaas-4016", "sub")}
                                  data-native-key="leads-teaas-4016"
                                >
                                  {ui.text("leads-teaas-4017", "Maharashtra")}
                                </span>
                              </td>
                              <td data-native-key="leads-teaas-4018">
                                {ui.text("leads-teaas-4019", "Textiles, dyeing & processing")}
                              </td>
                              <td data-native-key="leads-teaas-4020">
                                <div
                                  className={ui.className("leads-teaas-4021", "eqs")}
                                  data-native-key="leads-teaas-4021"
                                >
                                  <span data-native-key="leads-teaas-4022">
                                    {ui.text("leads-teaas-4023", "Boiler 4 TPH")}
                                  </span>
                                  <span data-native-key="leads-teaas-4024">
                                    {ui.text("leads-teaas-4025", "Thermic fluid heater 10 L kcal/hr")}
                                  </span>
                                </div>
                              </td>
                              <td
                                className={ui.className("leads-teaas-4026", "r num")}
                                data-native-key="leads-teaas-4026"
                              >
                                {ui.text("leads-teaas-4027", "34 L kcal/hr")}
                                <span
                                  className={ui.className("leads-teaas-4028", "sub")}
                                  data-native-key="leads-teaas-4028"
                                >
                                  {ui.text("leads-teaas-4029", "steam 4,000 kg/hr")}
                                </span>
                              </td>
                              <td data-native-key="leads-teaas-4030">
                                {ui.text("leads-teaas-4031", "Indian coal (G-grade)")}
                                <span
                                  className={ui.className("leads-teaas-4032", "sub")}
                                  data-native-key="leads-teaas-4032"
                                >
                                  {ui.text("leads-teaas-4033", "₹78.20 L / month")}
                                </span>
                              </td>
                              <td
                                className={ui.className("leads-teaas-4034", "nowrap")}
                                data-native-key="leads-teaas-4034"
                              >
                                {ui.text("leads-teaas-4035", "₹2,350 / t steam")}
                                <span
                                  className={ui.className("leads-teaas-4036", "sub")}
                                  data-native-key="leads-teaas-4036"
                                >
                                  {ui.text("leads-teaas-4037", "₹3.9 / 1,000 kcal")}
                                </span>
                                <span
                                  className={ui.className("leads-teaas-4038", "sub")}
                                  data-native-key="leads-teaas-4038"
                                >
                                  {ui.text("leads-teaas-4039", "7-year contract")}
                                </span>
                              </td>
                              <td
                                className={ui.className("leads-teaas-4040", "r num")}
                                data-native-key="leads-teaas-4040"
                              >
                                <span
                                  style={{ color: "var(--terracotta,#B5462B)" }}
                                  data-native-key="leads-teaas-4041"
                                >
                                  {ui.text("leads-teaas-4042", "−₹3.73 L")}
                                </span>
                                <span
                                  className={ui.className("leads-teaas-4043", "sub")}
                                  data-native-key="leads-teaas-4043"
                                >
                                  {ui.text("leads-teaas-4044", "dearer than today")}
                                </span>
                              </td>
                              <td
                                className={ui.className("leads-teaas-4045", "r num")}
                                data-native-key="leads-teaas-4045"
                              >
                                <b data-native-key="leads-teaas-4046">{ui.text("leads-teaas-4047", "55")}</b>
                                <span
                                  className={ui.className("leads-teaas-4048", "scoreb")}
                                  data-native-key="leads-teaas-4048"
                                >
                                  <i style={{ width: "55%" }} data-native-key="leads-teaas-4049"></i>
                                </span>
                                <br data-native-key="leads-teaas-4050" />
                                <span
                                  className={ui.className("leads-teaas-4051", "pill warm")}
                                  data-native-key="leads-teaas-4051"
                                >
                                  {ui.text("leads-teaas-4052", "Medium")}
                                </span>
                              </td>
                              <td
                                className={ui.className("leads-teaas-4053", "nowrap")}
                                data-native-key="leads-teaas-4053"
                              >
                                <span
                                  className={ui.className("leads-teaas-4054", "pill stage")}
                                  data-native-key="leads-teaas-4054"
                                >
                                  {ui.text("leads-teaas-4055", "Qualified")}
                                </span>
                              </td>
                              <td
                                className={ui.className("leads-teaas-4056", "nowrap")}
                                data-native-key="leads-teaas-4056"
                              >
                                {ui.text("leads-teaas-4057", "08-Dec-2026")}
                              </td>
                              <td data-native-key="leads-teaas-4058">
                                {ui.text("leads-teaas-4059", "Amit Patil")}
                              </td>
                            </tr>
                          )}
                          {ui.visible("leads-teaas-4060") && (
                            <tr
                              data-lid={"L-0549"}
                              data-native-key="leads-teaas-4060"
                              onClick={(event) => ui.activate("leads-teaas-4060", event)}
                            >
                              <td
                                className={ui.className("leads-teaas-4061", "sno")}
                                data-native-key="leads-teaas-4061"
                              ></td>
                              <td data-native-key="leads-teaas-4062">
                                <span
                                  className={ui.className("leads-teaas-4063", "co")}
                                  data-id={"L-0549"}
                                  role={"link"}
                                  tabIndex={"0"}
                                  data-native-key="leads-teaas-4063"
                                  onClick={(event) => ui.activate("leads-teaas-4063", event)}
                                >
                                  {ui.text("leads-teaas-4064", "Krishna Galvanisers")}
                                </span>
                                <span
                                  className={ui.className("leads-teaas-4065", "sub mono")}
                                  data-native-key="leads-teaas-4065"
                                >
                                  {ui.text("leads-teaas-4066", "L-0549")}
                                </span>
                              </td>
                              <td data-native-key="leads-teaas-4067">
                                {ui.text("leads-teaas-4068", "Jharsuguda")}
                                <span
                                  className={ui.className("leads-teaas-4069", "sub")}
                                  data-native-key="leads-teaas-4069"
                                >
                                  {ui.text("leads-teaas-4070", "Odisha")}
                                </span>
                              </td>
                              <td data-native-key="leads-teaas-4071">
                                {ui.text("leads-teaas-4072", "Hot-dip galvanizing")}
                              </td>
                              <td data-native-key="leads-teaas-4073">
                                <div
                                  className={ui.className("leads-teaas-4074", "eqs")}
                                  data-native-key="leads-teaas-4074"
                                >
                                  <span data-native-key="leads-teaas-4075">
                                    {ui.text("leads-teaas-4076", "Hot water generator 4 L kcal/hr")}
                                  </span>
                                </div>
                              </td>
                              <td
                                className={ui.className("leads-teaas-4077", "r num")}
                                data-native-key="leads-teaas-4077"
                              >
                                {ui.text("leads-teaas-4078", "4 L kcal/hr")}
                              </td>
                              <td data-native-key="leads-teaas-4079">
                                {ui.text("leads-teaas-4080", "Light diesel oil (LDO)")}
                                <span
                                  className={ui.className("leads-teaas-4081", "sub")}
                                  data-native-key="leads-teaas-4081"
                                >
                                  {ui.text("leads-teaas-4082", "₹26.75 L / month")}
                                </span>
                              </td>
                              <td
                                className={ui.className("leads-teaas-4083", "nowrap")}
                                data-native-key="leads-teaas-4083"
                              >
                                {ui.text("leads-teaas-4084", "₹5.2 / 1,000 kcal")}
                                <span
                                  className={ui.className("leads-teaas-4085", "sub")}
                                  data-native-key="leads-teaas-4085"
                                >
                                  {ui.text("leads-teaas-4086", "7-year contract")}
                                </span>
                              </td>
                              <td
                                className={ui.className("leads-teaas-4087", "r num")}
                                data-native-key="leads-teaas-4087"
                              >
                                <b data-native-key="leads-teaas-4088">
                                  {ui.text("leads-teaas-4089", "₹17.02 L")}
                                </b>
                              </td>
                              <td
                                className={ui.className("leads-teaas-4090", "r num")}
                                data-native-key="leads-teaas-4090"
                              >
                                <b data-native-key="leads-teaas-4091">{ui.text("leads-teaas-4092", "53")}</b>
                                <span
                                  className={ui.className("leads-teaas-4093", "scoreb")}
                                  data-native-key="leads-teaas-4093"
                                >
                                  <i style={{ width: "53%" }} data-native-key="leads-teaas-4094"></i>
                                </span>
                                <br data-native-key="leads-teaas-4095" />
                                <span
                                  className={ui.className("leads-teaas-4096", "pill warm")}
                                  data-native-key="leads-teaas-4096"
                                >
                                  {ui.text("leads-teaas-4097", "Medium")}
                                </span>
                              </td>
                              <td
                                className={ui.className("leads-teaas-4098", "nowrap")}
                                data-native-key="leads-teaas-4098"
                              >
                                <span
                                  className={ui.className("leads-teaas-4099", "pill stage")}
                                  data-native-key="leads-teaas-4099"
                                >
                                  {ui.text("leads-teaas-4100", "New")}
                                </span>
                              </td>
                              <td
                                className={ui.className("leads-teaas-4101", "nowrap")}
                                data-native-key="leads-teaas-4101"
                              >
                                {ui.text("leads-teaas-4102", "07-Dec-2026")}
                              </td>
                              <td data-native-key="leads-teaas-4103">
                                {ui.text("leads-teaas-4104", "Bijay Nayak")}
                              </td>
                            </tr>
                          )}
                          {ui.visible("leads-teaas-4105") && (
                            <tr
                              data-lid={"L-0548"}
                              data-native-key="leads-teaas-4105"
                              onClick={(event) => ui.activate("leads-teaas-4105", event)}
                            >
                              <td
                                className={ui.className("leads-teaas-4106", "sno")}
                                data-native-key="leads-teaas-4106"
                              ></td>
                              <td data-native-key="leads-teaas-4107">
                                <span
                                  className={ui.className("leads-teaas-4108", "co")}
                                  data-id={"L-0548"}
                                  role={"link"}
                                  tabIndex={"0"}
                                  data-native-key="leads-teaas-4108"
                                  onClick={(event) => ui.activate("leads-teaas-4108", event)}
                                >
                                  {ui.text("leads-teaas-4109", "Godavari Rice Industries")}
                                </span>
                                <span
                                  className={ui.className("leads-teaas-4110", "sub mono")}
                                  data-native-key="leads-teaas-4110"
                                >
                                  {ui.text("leads-teaas-4111", "L-0548")}
                                </span>
                              </td>
                              <td data-native-key="leads-teaas-4112">
                                {ui.text("leads-teaas-4113", "Kakinada")}
                                <span
                                  className={ui.className("leads-teaas-4114", "sub")}
                                  data-native-key="leads-teaas-4114"
                                >
                                  {ui.text("leads-teaas-4115", "Andhra Pradesh")}
                                </span>
                              </td>
                              <td data-native-key="leads-teaas-4116">
                                {ui.text("leads-teaas-4117", "Agro processing (rice, spices, tea, seeds)")}
                              </td>
                              <td data-native-key="leads-teaas-4118">
                                <div
                                  className={ui.className("leads-teaas-4119", "eqs")}
                                  data-native-key="leads-teaas-4119"
                                >
                                  <span data-native-key="leads-teaas-4120">
                                    {ui.text("leads-teaas-4121", "Boiler 1.5 TPH")}
                                  </span>
                                  <span data-native-key="leads-teaas-4122">
                                    {ui.text("leads-teaas-4123", "Hot air generator 8 L kcal/hr")}
                                  </span>
                                </div>
                              </td>
                              <td
                                className={ui.className("leads-teaas-4124", "r num")}
                                data-native-key="leads-teaas-4124"
                              >
                                {ui.text("leads-teaas-4125", "17 L kcal/hr")}
                                <span
                                  className={ui.className("leads-teaas-4126", "sub")}
                                  data-native-key="leads-teaas-4126"
                                >
                                  {ui.text("leads-teaas-4127", "steam 1,500 kg/hr")}
                                </span>
                              </td>
                              <td data-native-key="leads-teaas-4128">
                                {ui.text("leads-teaas-4129", "Rice husk")}
                                <span
                                  className={ui.className("leads-teaas-4130", "sub")}
                                  data-native-key="leads-teaas-4130"
                                >
                                  {ui.text("leads-teaas-4131", "₹12.80 L / month")}
                                </span>
                              </td>
                              <td
                                className={ui.className("leads-teaas-4132", "nowrap")}
                                data-native-key="leads-teaas-4132"
                              >
                                {ui.text("leads-teaas-4133", "₹1,900 / t steam")}
                                <span
                                  className={ui.className("leads-teaas-4134", "sub")}
                                  data-native-key="leads-teaas-4134"
                                >
                                  {ui.text("leads-teaas-4135", "₹2.6 / 1,000 kcal")}
                                </span>
                                <span
                                  className={ui.className("leads-teaas-4136", "sub")}
                                  data-native-key="leads-teaas-4136"
                                >
                                  {ui.text("leads-teaas-4137", "5-year contract")}
                                </span>
                              </td>
                              <td
                                className={ui.className("leads-teaas-4138", "r num")}
                                data-native-key="leads-teaas-4138"
                              >
                                <span
                                  style={{ color: "var(--terracotta,#B5462B)" }}
                                  data-native-key="leads-teaas-4139"
                                >
                                  {ui.text("leads-teaas-4140", "−₹7.71 L")}
                                </span>
                                <span
                                  className={ui.className("leads-teaas-4141", "sub")}
                                  data-native-key="leads-teaas-4141"
                                >
                                  {ui.text("leads-teaas-4142", "dearer than today")}
                                </span>
                              </td>
                              <td
                                className={ui.className("leads-teaas-4143", "r num")}
                                data-native-key="leads-teaas-4143"
                              >
                                <b data-native-key="leads-teaas-4144">{ui.text("leads-teaas-4145", "47")}</b>
                                <span
                                  className={ui.className("leads-teaas-4146", "scoreb")}
                                  data-native-key="leads-teaas-4146"
                                >
                                  <i style={{ width: "47%" }} data-native-key="leads-teaas-4147"></i>
                                </span>
                                <br data-native-key="leads-teaas-4148" />
                                <span
                                  className={ui.className("leads-teaas-4149", "pill warm")}
                                  data-native-key="leads-teaas-4149"
                                >
                                  {ui.text("leads-teaas-4150", "Medium")}
                                </span>
                              </td>
                              <td
                                className={ui.className("leads-teaas-4151", "nowrap")}
                                data-native-key="leads-teaas-4151"
                              >
                                <span
                                  className={ui.className("leads-teaas-4152", "pill stage")}
                                  data-native-key="leads-teaas-4152"
                                >
                                  {ui.text("leads-teaas-4153", "Contacted")}
                                </span>
                              </td>
                              <td
                                className={ui.className("leads-teaas-4154", "nowrap due-today")}
                                data-native-key="leads-teaas-4154"
                              >
                                {ui.text("leads-teaas-4155", "03-Dec-2026")}
                                <span
                                  className={ui.className("leads-teaas-4156", "sub")}
                                  data-native-key="leads-teaas-4156"
                                >
                                  {ui.text("leads-teaas-4157", "today")}
                                </span>
                              </td>
                              <td data-native-key="leads-teaas-4158">
                                {ui.text("leads-teaas-4159", "Naveen Kumar S")}
                              </td>
                            </tr>
                          )}
                        </>,
                      )}
                    </tbody>
                  </table>
                  <div
                    className={ui.className("leads-teaas-4160", "v12empty muted")}
                    hidden={true}
                    style={{ padding: "24px", textAlign: "center" }}
                    data-native-key="leads-teaas-4160"
                  >
                    {ui.text("leads-teaas-4161", "No leads match these filters.")}
                  </div>
                </div>
                <div
                  className={ui.className("leads-teaas-4162", "note v12foot")}
                  style={{ marginTop: "10px" }}
                  data-native-key="leads-teaas-4162"
                >
                  {ui.text(
                    "leads-teaas-4163",
                    "Heat load counts a boiler at 600 kcal per kg of steam. Saving = their fuel bill today − the TEaaS bill at the tariffs on the lead. Scored with the Industrial rubric: heat load 30 · saving 20 · current fuel 15 · contact 15 · stage 20. The equipment list follows the industry (Admin › Masters).",
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
        {ui.text("leads-teaas-4164", "\n  \n\n")}
        {ui.text("leads-teaas-4166", "\n\n  \n")}
      </section>
    </div>
  );
}
