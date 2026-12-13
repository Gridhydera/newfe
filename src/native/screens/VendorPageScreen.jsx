// Native JSX migrated from the supplied Grid design. No HTML parser or runtime scripts.
export default function VendorPageScreen({ ui }) {
  return (
    <div className="native-document native-outer" data-native-screen="vendor-page">
      <section
        className={ui.className("vendor-page-1", "mockup-section active")}
        id={"vendor-page"}
        data-native-key="vendor-page-1"
      >
        <div className={ui.className("vendor-page-2", "app-shell")} data-native-key="vendor-page-2">
          <aside className={ui.className("vendor-page-3", "app-side")} data-native-key="vendor-page-3">
            {ui.text("vendor-page-4", "\n  ")}
            <a
              className={ui.className("vendor-page-5", "brand")}
              href={"#overview"}
              title={"Back to the overview"}
              data-native-key="vendor-page-5"
              onClick={(event) => ui.activate("vendor-page-5", event)}
            >
              <span
                className={ui.className("vendor-page-6", "brand-logo")}
                role={"img"}
                aria-label={"Clear Energy"}
                data-native-key="vendor-page-6"
                onClick={(event) => ui.activate("vendor-page-6", event)}
              ></span>
            </a>
            {ui.text("vendor-page-7", "\n  ")}
            <nav className={ui.className("vendor-page-8", "app-nav")} data-native-key="vendor-page-8">
              {ui.text("vendor-page-9", "\n    ")}
              <div className={ui.className("vendor-page-10", "nav-group")} data-native-key="vendor-page-10">
                <a
                  className={ui.className("vendor-page-11", "nav-item")}
                  href={"#today"}
                  data-v4tab={"today"}
                  title={"Opens web tab 21 · Today"}
                  data-native-key="vendor-page-11"
                  onClick={(event) => ui.activate("vendor-page-11", event)}
                >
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
                    data-native-key="vendor-page-12"
                  >
                    <circle cx={"12"} cy={"12"} r={"10"} data-native-key="vendor-page-13"></circle>
                    <path d={"M12 6v6l4 2"} data-native-key="vendor-page-14"></path>
                  </svg>
                  {ui.text("vendor-page-15", "Today ")}
                  <span
                    className={ui.className("vendor-page-16", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="vendor-page-16"
                  >
                    {ui.text("vendor-page-17", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("vendor-page-18", "nav-item")}
                  href={"#dashboard"}
                  data-v4tab={"dashboard"}
                  title={"Opens web tab 22 · Dashboard"}
                  data-native-key="vendor-page-18"
                  onClick={(event) => ui.activate("vendor-page-18", event)}
                >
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
                    data-native-key="vendor-page-19"
                  >
                    <rect x={"3"} y={"3"} width={"7"} height={"7"} data-native-key="vendor-page-20"></rect>
                    <rect x={"14"} y={"3"} width={"7"} height={"7"} data-native-key="vendor-page-21"></rect>
                    <rect x={"3"} y={"14"} width={"7"} height={"7"} data-native-key="vendor-page-22"></rect>
                    <rect x={"14"} y={"14"} width={"7"} height={"7"} data-native-key="vendor-page-23"></rect>
                  </svg>
                  {ui.text("vendor-page-24", "Dashboard ")}
                  <span
                    className={ui.className("vendor-page-25", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="vendor-page-25"
                  >
                    {ui.text("vendor-page-26", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("vendor-page-27", "nav-item")}
                  href={"#task-filters"}
                  data-v4tab={"task-filters"}
                  title={"Opens web tab 15 · Task filters"}
                  data-native-key="vendor-page-27"
                  onClick={(event) => ui.activate("vendor-page-27", event)}
                >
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
                    data-native-key="vendor-page-28"
                  >
                    <rect
                      x={"3"}
                      y={"3"}
                      width={"18"}
                      height={"18"}
                      rx={"2"}
                      data-native-key="vendor-page-29"
                    ></rect>
                    <path d={"M9 11l2 2 4-4"} data-native-key="vendor-page-30"></path>
                  </svg>
                  {ui.text("vendor-page-31", "Tasks")}
                  <span
                    className={ui.className("vendor-page-32", "cnt")}
                    data-v6cnt={"task-filters"}
                    data-native-key="vendor-page-32"
                    onClick={(event) => ui.activate("vendor-page-32", event)}
                  >
                    {ui.text("vendor-page-33", "11")}
                  </span>
                </a>
                <a
                  className={ui.className("vendor-page-34", "nav-item")}
                  href={"#leads"}
                  data-v4tab={"leads"}
                  title={"Opens web tab 1 · Leads grid"}
                  data-native-key="vendor-page-34"
                  onClick={(event) => ui.activate("vendor-page-34", event)}
                >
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
                    data-native-key="vendor-page-35"
                  >
                    <path d={"M3 3v18h18M7 14l4-4 4 4 5-5"} data-native-key="vendor-page-36"></path>
                  </svg>
                  {ui.text("vendor-page-37", "Leads")}
                  <span
                    className={ui.className("vendor-page-38", "cnt")}
                    data-v6cnt={"leads"}
                    data-native-key="vendor-page-38"
                    onClick={(event) => ui.activate("vendor-page-38", event)}
                  >
                    {ui.text("vendor-page-39", "26")}
                  </span>
                </a>
                <a
                  className={ui.className("vendor-page-40", "nav-item active")}
                  href={"#vendors"}
                  data-v4tab={"vendors"}
                  title={"Opens web tab 4 · Vendors"}
                  data-native-key="vendor-page-40"
                  onClick={(event) => ui.activate("vendor-page-40", event)}
                >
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
                    data-native-key="vendor-page-41"
                  >
                    <path d={"M3 7h11v8H3zM14 10h4l3 3v2h-7z"} data-native-key="vendor-page-42"></path>
                    <circle cx={"7"} cy={"17"} r={"2"} data-native-key="vendor-page-43"></circle>
                    <circle cx={"17"} cy={"17"} r={"2"} data-native-key="vendor-page-44"></circle>
                  </svg>
                  {ui.text("vendor-page-45", "Vendors")}
                  <span
                    className={ui.className("vendor-page-46", "cnt")}
                    data-v6cnt={"vendors"}
                    data-native-key="vendor-page-46"
                    onClick={(event) => ui.activate("vendor-page-46", event)}
                  >
                    {ui.text("vendor-page-47", "11")}
                  </span>
                </a>
                <a
                  className={ui.className("vendor-page-48", "nav-item")}
                  href={"#inventory"}
                  data-v4tab={"inventory"}
                  title={"Opens web tab 24 · Inventory"}
                  data-native-key="vendor-page-48"
                  onClick={(event) => ui.activate("vendor-page-48", event)}
                >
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
                    data-native-key="vendor-page-49"
                  >
                    <path d={"M21 8l-9-5-9 5v8l9 5 9-5z"} data-native-key="vendor-page-50"></path>
                    <path d={"M3 8l9 5 9-5M12 13v8"} data-native-key="vendor-page-51"></path>
                  </svg>
                  {ui.text("vendor-page-52", "Inventory ")}
                  <span
                    className={ui.className("vendor-page-53", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="vendor-page-53"
                  >
                    {ui.text("vendor-page-54", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("vendor-page-55", "nav-item")}
                  href={"#people"}
                  data-v4tab={"people"}
                  title={"Opens web tab 23 · People"}
                  data-native-key="vendor-page-55"
                  onClick={(event) => ui.activate("vendor-page-55", event)}
                >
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
                    data-native-key="vendor-page-56"
                  >
                    <circle cx={"9"} cy={"7"} r={"4"} data-native-key="vendor-page-57"></circle>
                    <path
                      d={"M2 21v-2a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v2"}
                      data-native-key="vendor-page-58"
                    ></path>
                  </svg>
                  {ui.text("vendor-page-59", "People ")}
                  <span
                    className={ui.className("vendor-page-60", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="vendor-page-60"
                  >
                    {ui.text("vendor-page-61", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("vendor-page-62", "nav-item")}
                  href={"#leave-appeals"}
                  data-v4tab={"leave-appeals"}
                  title={"Opens web tab 18 · Leave appeals"}
                  data-native-key="vendor-page-62"
                  onClick={(event) => ui.activate("vendor-page-62", event)}
                >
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
                    data-native-key="vendor-page-63"
                  >
                    <rect
                      x={"3"}
                      y={"5"}
                      width={"18"}
                      height={"16"}
                      rx={"2"}
                      data-native-key="vendor-page-64"
                    ></rect>
                    <path d={"M3 10h18M8 3v4M16 3v4M9 15l2 2 4-4"} data-native-key="vendor-page-65"></path>
                  </svg>
                  {ui.text("vendor-page-66", "Leave ")}
                  <span
                    className={ui.className("vendor-page-67", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="vendor-page-67"
                  >
                    {ui.text("vendor-page-68", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("vendor-page-69", "nav-item")}
                  href={"#field-activity"}
                  data-v4tab={"field-activity"}
                  title={"Opens tab 13 · Field Activity"}
                  data-native-key="vendor-page-69"
                  onClick={(event) => ui.activate("vendor-page-69", event)}
                >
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
                    data-native-key="vendor-page-70"
                  >
                    <circle cx={"12"} cy={"10"} r={"3"} data-native-key="vendor-page-71"></circle>
                    <path
                      d={"M12 2a8 8 0 0 0-8 8c0 6 8 12 8 12s8-6 8-12a8 8 0 0 0-8-8z"}
                      data-native-key="vendor-page-72"
                    ></path>
                  </svg>
                  {ui.text("vendor-page-73", "Field Activity")}
                </a>
                <a
                  className={ui.className("vendor-page-74", "nav-item")}
                  href={"#announcements"}
                  data-v4tab={"announcements"}
                  title={"Opens web tab 19 · Announcements"}
                  data-native-key="vendor-page-74"
                  onClick={(event) => ui.activate("vendor-page-74", event)}
                >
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
                    data-native-key="vendor-page-75"
                  >
                    <path
                      d={
                        "M3 11v2a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1zM15 8.5a5 5 0 0 1 0 7M18 6a8.5 8.5 0 0 1 0 12"
                      }
                      data-native-key="vendor-page-76"
                    ></path>
                  </svg>
                  {ui.text("vendor-page-77", "Announcements ")}
                  <span
                    className={ui.className("vendor-page-78", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="vendor-page-78"
                  >
                    {ui.text("vendor-page-79", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("vendor-page-80", "nav-item")}
                  href={"#reports"}
                  data-v4tab={"reports"}
                  title={"Opens web tab 10 · Reports & analytics"}
                  data-native-key="vendor-page-80"
                  onClick={(event) => ui.activate("vendor-page-80", event)}
                >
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
                    data-native-key="vendor-page-81"
                  >
                    <path d={"M3 3v18h18"} data-native-key="vendor-page-82"></path>
                    <rect x={"7"} y={"13"} width={"3"} height={"5"} data-native-key="vendor-page-83"></rect>
                    <rect x={"12"} y={"9"} width={"3"} height={"9"} data-native-key="vendor-page-84"></rect>
                    <rect x={"17"} y={"6"} width={"3"} height={"12"} data-native-key="vendor-page-85"></rect>
                  </svg>
                  {ui.text("vendor-page-86", "Reports")}
                </a>
              </div>
              {ui.text("vendor-page-87", "\n    ")}
              <div className={ui.className("vendor-page-88", "nav-group")} data-native-key="vendor-page-88">
                <h6 data-native-key="vendor-page-89">{ui.text("vendor-page-90", "Admin")}</h6>
                <a
                  className={ui.className("vendor-page-91", "nav-item")}
                  href={"#priority"}
                  data-v4tab={"priority"}
                  title={"Opens web tab 9 · Priority parameters"}
                  data-native-key="vendor-page-91"
                  onClick={(event) => ui.activate("vendor-page-91", event)}
                >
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
                    data-native-key="vendor-page-92"
                  >
                    <path
                      d={"M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"}
                      data-native-key="vendor-page-93"
                    ></path>
                  </svg>
                  {ui.text("vendor-page-94", "Priority parameters")}
                </a>
                <a
                  className={ui.className("vendor-page-95", "nav-item")}
                  href={"#masters"}
                  data-v4tab={"masters"}
                  title={"Opens web tab 11 · Masters"}
                  data-native-key="vendor-page-95"
                  onClick={(event) => ui.activate("vendor-page-95", event)}
                >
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
                    data-native-key="vendor-page-96"
                  >
                    <ellipse cx={"12"} cy={"5"} rx={"8"} ry={"3"} data-native-key="vendor-page-97"></ellipse>
                    <path
                      d={"M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"}
                      data-native-key="vendor-page-98"
                    ></path>
                  </svg>
                  {ui.text("vendor-page-99", "Masters")}
                  <span
                    className={ui.className("vendor-page-100", "cnt v10cnt")}
                    title={"2 new items waiting for approval"}
                    data-native-key="vendor-page-100"
                  >
                    {ui.text("vendor-page-101", "2")}
                  </span>
                </a>
                <a
                  className={ui.className("vendor-page-102", "nav-item")}
                  href={"#reporting-timings"}
                  data-v4tab={"reporting-timings:roles"}
                  title={"Opens web tab 20 · Settings › Roles & permissions"}
                  data-native-key="vendor-page-102"
                  onClick={(event) => ui.activate("vendor-page-102", event)}
                >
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
                    data-native-key="vendor-page-103"
                  >
                    <path
                      d={"M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"}
                      data-native-key="vendor-page-104"
                    ></path>
                    <path d={"M9 12l2 2 4-4"} data-native-key="vendor-page-105"></path>
                  </svg>
                  {ui.text("vendor-page-106", "Users & permissions")}
                </a>
                <a
                  className={ui.className("vendor-page-107", "nav-item")}
                  href={"#reporting-timings"}
                  data-v4tab={"reporting-timings:offices"}
                  title={"Opens web tab 20 · Settings › Offices"}
                  data-native-key="vendor-page-107"
                  onClick={(event) => ui.activate("vendor-page-107", event)}
                >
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
                    data-native-key="vendor-page-108"
                  >
                    <path
                      d={"M4 21V5l8-3v19M12 8h8v13M2 21h20M8 9h.01M8 13h.01M8 17h.01M16 12h.01M16 16h.01"}
                      data-native-key="vendor-page-109"
                    ></path>
                  </svg>
                  {ui.text("vendor-page-110", "Offices")}
                </a>
                <a
                  className={ui.className("vendor-page-111", "nav-item")}
                  href={"#system-activity"}
                  data-v4tab={"system-activity"}
                  title={"Opens web tab 14 · System Activity"}
                  data-native-key="vendor-page-111"
                  onClick={(event) => ui.activate("vendor-page-111", event)}
                >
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
                    data-native-key="vendor-page-112"
                  >
                    <path d={"M3 12h4l3-8 4 16 3-8h4"} data-native-key="vendor-page-113"></path>
                  </svg>
                  {ui.text("vendor-page-114", "System activity ")}
                  <span
                    className={ui.className("vendor-page-115", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="vendor-page-115"
                  >
                    {ui.text("vendor-page-116", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("vendor-page-117", "nav-item")}
                  href={"#reporting-timings"}
                  data-v4tab={"reporting-timings:timings"}
                  title={"Opens web tab 20 · Settings › Reporting timings"}
                  data-native-key="vendor-page-117"
                  onClick={(event) => ui.activate("vendor-page-117", event)}
                >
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
                    data-native-key="vendor-page-118"
                  >
                    <circle cx={"12"} cy={"13"} r={"8"} data-native-key="vendor-page-119"></circle>
                    <path d={"M12 9v4l2 2M10 2h4"} data-native-key="vendor-page-120"></path>
                  </svg>
                  {ui.text("vendor-page-121", "Reporting timings ")}
                  <span
                    className={ui.className("vendor-page-122", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="vendor-page-122"
                  >
                    {ui.text("vendor-page-123", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("vendor-page-124", "nav-item")}
                  href={"#reporting-timings"}
                  data-v4tab={"reporting-timings:general"}
                  title={"Opens web tab 20 · Settings › General"}
                  data-native-key="vendor-page-124"
                  onClick={(event) => ui.activate("vendor-page-124", event)}
                >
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
                    data-native-key="vendor-page-125"
                  >
                    <circle cx={"12"} cy={"12"} r={"3"} data-native-key="vendor-page-126"></circle>
                    <path
                      d={
                        "M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1 7 17M17 7l2.1-2.1"
                      }
                      data-native-key="vendor-page-127"
                    ></path>
                  </svg>
                  {ui.text("vendor-page-128", "Settings")}
                </a>
                <a
                  className={ui.className("vendor-page-129", "nav-item")}
                  href={"#task-filters"}
                  data-v4tab={"task-filters:trash"}
                  title={"Opens web tab 15 · Admin › Trash"}
                  data-native-key="vendor-page-129"
                  onClick={(event) => ui.activate("vendor-page-129", event)}
                >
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
                    data-native-key="vendor-page-130"
                  >
                    <path
                      d={"M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14M10 11v6M14 11v6"}
                      data-native-key="vendor-page-131"
                    ></path>
                  </svg>
                  {ui.text("vendor-page-132", "Trash ")}
                  <span
                    className={ui.className("vendor-page-133", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="vendor-page-133"
                  >
                    {ui.text("vendor-page-134", "new")}
                  </span>
                </a>
              </div>
              {ui.text("vendor-page-135", "\n  ")}
            </nav>
            {ui.text("vendor-page-136", "\n  ")}
            <div
              className={ui.className("vendor-page-137", "side-foot v5me")}
              role={"button"}
              tabIndex={"0"}
              aria-haspopup={"menu"}
              title={"Account · profile, help, sign out"}
              data-native-key="vendor-page-137"
              onClick={(event) => ui.account(event)}
            >
              <div className={ui.className("vendor-page-138", "avatar")} data-native-key="vendor-page-138">
                {ui.identity("initials")}
              </div>
              <div data-native-key="vendor-page-140">
                <div className={ui.className("vendor-page-141", "ws-name")} data-native-key="vendor-page-141">
                  {ui.identity("name")}
                </div>
                <div className={ui.className("vendor-page-143", "ws-meta")} data-native-key="vendor-page-143">
                  {ui.identity("meta")}
                </div>
              </div>
            </div>
            {ui.text("vendor-page-145", "\n")}
          </aside>
          <div className={ui.className("vendor-page-146", "app-main")} data-native-key="vendor-page-146">
            <div className={ui.className("vendor-page-147", "topbar")} data-native-key="vendor-page-147">
              <div data-native-key="vendor-page-148">
                <div className={ui.className("vendor-page-149", "crumb")} data-native-key="vendor-page-149">
                  <a
                    href={"#today"}
                    className={ui.className("vendor-page-150", "v7cl")}
                    data-native-key="vendor-page-150"
                    onClick={(event) => ui.activate("vendor-page-150", event)}
                  >
                    {ui.text("vendor-page-151", "Workspace")}
                  </a>
                  {ui.text("vendor-page-152", " ")}
                  <i className={ui.className("vendor-page-153", "v7cs")} data-native-key="vendor-page-153">
                    {ui.text("vendor-page-154", "›")}
                  </i>
                  {ui.text("vendor-page-155", " ")}
                  <a
                    href={"#vendors"}
                    className={ui.className("vendor-page-156", "v7cl")}
                    data-native-key="vendor-page-156"
                    onClick={(event) => ui.activate("vendor-page-156", event)}
                  >
                    {ui.text("vendor-page-157", "Vendors")}
                  </a>
                  {ui.text("vendor-page-158", " ")}
                  <i className={ui.className("vendor-page-159", "v7cs")} data-native-key="vendor-page-159">
                    {ui.text("vendor-page-160", "›")}
                  </i>
                  {ui.text("vendor-page-161", " ")}
                  <b data-native-key="vendor-page-162">{ui.text("vendor-page-163", "V-0031")}</b>
                </div>
                <h1 data-native-key="vendor-page-164">
                  {ui.heading("vendor-page-165", "Gas-train dealer – Madas (Mumbai)")}
                </h1>
              </div>
              <span
                className={ui.className("vendor-page-166", "pill active")}
                style={{ marginLeft: "12px" }}
                data-native-key="vendor-page-166"
              >
                {ui.text("vendor-page-167", "Active")}
              </span>
              <span
                className={ui.className("vendor-page-168", "pill stage")}
                data-native-key="vendor-page-168"
              >
                {ui.text("vendor-page-169", "Gas trains & controls · Filters")}
              </span>
              <span className={ui.className("vendor-page-170", "badge cr")} data-native-key="vendor-page-170">
                {ui.text("vendor-page-171", "Authorised dealer")}
              </span>
              <div
                className={ui.className("vendor-page-172", "cmdk")}
                role={"button"}
                tabIndex={"0"}
                title={"Search · ⌘K"}
                data-native-key="vendor-page-172"
                onClick={(event) => ui.activate("vendor-page-172", event)}
              >
                <svg
                  width={"16"}
                  height={"16"}
                  viewBox={"0 0 24 24"}
                  fill={"none"}
                  stroke={"currentColor"}
                  strokeWidth={"1.8"}
                  strokeLinecap={"round"}
                  strokeLinejoin={"round"}
                  data-native-key="vendor-page-173"
                >
                  <circle cx={"11"} cy={"11"} r={"7"} data-native-key="vendor-page-174"></circle>
                  <path d={"M20 20l-3.5-3.5"} data-native-key="vendor-page-175"></path>
                </svg>
                {ui.text("vendor-page-176", " Search leads, tasks, vendors… ")}
                <kbd data-native-key="vendor-page-177">{ui.text("vendor-page-178", "⌘K")}</kbd>
              </div>
            </div>
            {ui.text("vendor-page-179", "\n")}
            <div className={ui.className("vendor-page-180", "content")} data-native-key="vendor-page-180">
              {ui.text("vendor-page-181", "\n  ")}
              <div className={ui.className("vendor-page-182", "quick")} data-native-key="vendor-page-182">
                {ui.text("vendor-page-183", "\n    ")}
                <a
                  className={ui.className("vendor-page-184", "btn")}
                  href={"tel:+919000030031"}
                  title={"Call the sales engineer · +91 90000 30031"}
                  data-native-key="vendor-page-184"
                  onClick={(event) => ui.activate("vendor-page-184", event)}
                >
                  <svg
                    width={"16"}
                    height={"16"}
                    viewBox={"0 0 24 24"}
                    fill={"none"}
                    stroke={"currentColor"}
                    strokeWidth={"1.8"}
                    strokeLinecap={"round"}
                    strokeLinejoin={"round"}
                    data-native-key="vendor-page-185"
                  >
                    <path
                      d={
                        "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.6a2 2 0 0 1-.5 2.1L8 9.7a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.8.3 1.7.5 2.6.7a2 2 0 0 1 1.7 2z"
                      }
                      data-native-key="vendor-page-186"
                    ></path>
                  </svg>
                  {ui.text("vendor-page-187", " Call")}
                </a>
                <a
                  className={ui.className("vendor-page-188", "btn")}
                  href={
                    "https://wa.me/919000030031?text=Hello%2C%20this%20is%20Sneha%20Verma%20from%20Clear%20Energy%20(Grid)%20about%20your%20quotation."
                  }
                  style={{ color: "#1E8E3E" }}
                  title={"WhatsApp +91 90000 30031"}
                  target={"_blank"}
                  rel={"noopener"}
                  data-native-key="vendor-page-188"
                  onClick={(event) => ui.activate("vendor-page-188", event)}
                >
                  <svg
                    width={"13"}
                    height={"13"}
                    viewBox={"0 0 24 24"}
                    fill={"currentColor"}
                    data-native-key="vendor-page-189"
                  >
                    <path
                      d={
                        "M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1l-.9 1.1c-.2.2-.3.2-.6.1-1.6-.8-2.9-2-3.9-3.7-.1-.3 0-.4.1-.6l.6-.8c.1-.2.1-.4 0-.6l-.9-2.1c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.1 1.1-1.1 2.7s1.2 3.2 1.3 3.4c.2.2 2.3 3.6 5.7 5 .8.3 1.4.5 1.9.7.8.2 1.5.2 2.1.1.6-.1 1.8-.8 2.1-1.5.3-.7.3-1.3.2-1.5-.1-.1-.3-.2-.7-.3zM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z"
                      }
                      data-native-key="vendor-page-190"
                    ></path>
                  </svg>
                  {ui.text("vendor-page-191", " WhatsApp")}
                </a>
                <a
                  className={ui.className("vendor-page-192", "btn")}
                  href={"mailto:sales@madas-dealer.example?subject=Clear%20Energy%20%C2%B7%20enquiry"}
                  title={"Email sales@madas-dealer.example"}
                  data-native-key="vendor-page-192"
                  onClick={(event) => ui.activate("vendor-page-192", event)}
                >
                  <svg
                    width={"16"}
                    height={"16"}
                    viewBox={"0 0 24 24"}
                    fill={"none"}
                    stroke={"currentColor"}
                    strokeWidth={"1.8"}
                    strokeLinecap={"round"}
                    strokeLinejoin={"round"}
                    data-native-key="vendor-page-193"
                  >
                    <rect
                      x={"3"}
                      y={"5"}
                      width={"18"}
                      height={"14"}
                      rx={"2"}
                      data-native-key="vendor-page-194"
                    ></rect>
                    <path d={"M3 7l9 6 9-6"} data-native-key="vendor-page-195"></path>
                  </svg>
                  {ui.text("vendor-page-196", " Email")}
                </a>
                {ui.text("vendor-page-197", "\n    ")}
                <button
                  className={ui.className("vendor-page-198", "btn")}
                  type={"button"}
                  data-native-key="vendor-page-198"
                  onClick={(event) => ui.activate("vendor-page-198", event)}
                >
                  <svg
                    width={"16"}
                    height={"16"}
                    viewBox={"0 0 24 24"}
                    fill={"none"}
                    stroke={"currentColor"}
                    strokeWidth={"1.8"}
                    strokeLinecap={"round"}
                    strokeLinejoin={"round"}
                    data-native-key="vendor-page-199"
                  >
                    <path d={"M12 5v14M5 12h14"} data-native-key="vendor-page-200"></path>
                  </svg>
                  {ui.text("vendor-page-201", " Add quote")}
                </button>
                <button
                  className={ui.className("vendor-page-202", "btn")}
                  type={"button"}
                  data-native-key="vendor-page-202"
                  onClick={(event) => ui.activate("vendor-page-202", event)}
                >
                  <svg
                    width={"16"}
                    height={"16"}
                    viewBox={"0 0 24 24"}
                    fill={"none"}
                    stroke={"currentColor"}
                    strokeWidth={"1.8"}
                    strokeLinecap={"round"}
                    strokeLinejoin={"round"}
                    data-native-key="vendor-page-203"
                  >
                    <path d={"M6 2h8l6 6v14H6z"} data-native-key="vendor-page-204"></path>
                    <path d={"M14 2v6h6M9 13h6M9 17h6"} data-native-key="vendor-page-205"></path>
                  </svg>
                  {ui.text("vendor-page-206", " Raise PO")}
                </button>
                <button
                  className={ui.className("vendor-page-207", "btn")}
                  type={"button"}
                  data-native-key="vendor-page-207"
                  onClick={(event) => ui.activate("vendor-page-207", event)}
                >
                  <svg
                    width={"16"}
                    height={"16"}
                    viewBox={"0 0 24 24"}
                    fill={"none"}
                    stroke={"currentColor"}
                    strokeWidth={"1.8"}
                    strokeLinecap={"round"}
                    strokeLinejoin={"round"}
                    data-native-key="vendor-page-208"
                  >
                    <path d={"M12 21V9M6 13l6-6 6 6M4 3h16"} data-native-key="vendor-page-209"></path>
                  </svg>
                  {ui.text("vendor-page-210", " Upload document")}
                </button>
                {ui.text("vendor-page-211", "\n    ")}
                <span style={{ flex: "1" }} data-native-key="vendor-page-212"></span>
                <button
                  className={ui.className("vendor-page-213", "btn")}
                  type={"button"}
                  data-native-key="vendor-page-213"
                  onClick={(event) => ui.activate("vendor-page-213", event)}
                >
                  <svg
                    width={"16"}
                    height={"16"}
                    viewBox={"0 0 24 24"}
                    fill={"none"}
                    stroke={"currentColor"}
                    strokeWidth={"1.8"}
                    strokeLinecap={"round"}
                    strokeLinejoin={"round"}
                    data-native-key="vendor-page-214"
                  >
                    <path d={"M4 20h4l10-10-4-4L4 16z"} data-native-key="vendor-page-215"></path>
                  </svg>
                  {ui.text("vendor-page-216", " Edit")}
                </button>
                <button
                  className={ui.className("vendor-page-217", "btn danger")}
                  type={"button"}
                  data-native-key="vendor-page-217"
                  onClick={(event) => ui.activate("vendor-page-217", event)}
                >
                  {ui.text("vendor-page-218", "Put on hold")}
                </button>
                {ui.text("vendor-page-219", "\n  ")}
              </div>
              {ui.text("vendor-page-220", "\n  ")}
              <div className={ui.className("vendor-page-221", "kpis")} data-native-key="vendor-page-221">
                {ui.text("vendor-page-222", "\n    ")}
                <div className={ui.className("vendor-page-223", "kpi")} data-native-key="vendor-page-223">
                  <div className={ui.className("vendor-page-224", "v")} data-native-key="vendor-page-224">
                    {ui.text("vendor-page-225", "7")}
                  </div>
                  <div className={ui.className("vendor-page-226", "l")} data-native-key="vendor-page-226">
                    {ui.text("vendor-page-227", "Items quoted")}
                  </div>
                  <div className={ui.className("vendor-page-228", "s")} data-native-key="vendor-page-228">
                    {ui.text("vendor-page-229", "4 at L1 today")}
                  </div>
                </div>
                {ui.text("vendor-page-230", "\n    ")}
                <div
                  className={ui.className("vendor-page-231", "kpi good")}
                  data-native-key="vendor-page-231"
                >
                  <div className={ui.className("vendor-page-232", "v")} data-native-key="vendor-page-232">
                    {ui.text("vendor-page-233", "₹9.4 L")}
                  </div>
                  <div className={ui.className("vendor-page-234", "l")} data-native-key="vendor-page-234">
                    {ui.text("vendor-page-235", "Business, 12 months")}
                  </div>
                  <div className={ui.className("vendor-page-236", "s")} data-native-key="vendor-page-236">
                    {ui.text("vendor-page-237", "6 POs · 2 open")}
                  </div>
                </div>
                {ui.text("vendor-page-238", "\n    ")}
                <div
                  className={ui.className("vendor-page-239", "kpi good")}
                  data-native-key="vendor-page-239"
                >
                  <div className={ui.className("vendor-page-240", "v")} data-native-key="vendor-page-240">
                    {ui.text("vendor-page-241", "92 %")}
                  </div>
                  <div className={ui.className("vendor-page-242", "l")} data-native-key="vendor-page-242">
                    {ui.text("vendor-page-243", "On-time delivery")}
                  </div>
                  <div className={ui.className("vendor-page-244", "s")} data-native-key="vendor-page-244">
                    {ui.text("vendor-page-245", "1 late of 12 deliveries")}
                    <span className={ui.className("vendor-page-246", "mk")} data-native-key="vendor-page-246">
                      {ui.text("vendor-page-247", "6")}
                    </span>
                  </div>
                </div>
                {ui.text("vendor-page-248", "\n    ")}
                <div className={ui.className("vendor-page-249", "kpi")} data-native-key="vendor-page-249">
                  <div className={ui.className("vendor-page-250", "v")} data-native-key="vendor-page-250">
                    {ui.text("vendor-page-251", "0")}
                  </div>
                  <div className={ui.className("vendor-page-252", "l")} data-native-key="vendor-page-252">
                    {ui.text("vendor-page-253", "Quality rejections")}
                  </div>
                  <div className={ui.className("vendor-page-254", "s")} data-native-key="vendor-page-254">
                    {ui.text("vendor-page-255", "last 12 months")}
                  </div>
                </div>
                {ui.text("vendor-page-256", "\n    ")}
                <div
                  className={ui.className("vendor-page-257", "kpi alert")}
                  data-native-key="vendor-page-257"
                >
                  <div className={ui.className("vendor-page-258", "v")} data-native-key="vendor-page-258">
                    {ui.text("vendor-page-259", "2")}
                  </div>
                  <div className={ui.className("vendor-page-260", "l")} data-native-key="vendor-page-260">
                    {ui.text("vendor-page-261", "Documents expiring")}
                  </div>
                  <div className={ui.className("vendor-page-262", "s")} data-native-key="vendor-page-262">
                    {ui.text("vendor-page-263", "PESO cert · authorisation letter")}
                    <span className={ui.className("vendor-page-264", "mk")} data-native-key="vendor-page-264">
                      {ui.text("vendor-page-265", "4")}
                    </span>
                  </div>
                </div>
                {ui.text("vendor-page-266", "\n  ")}
              </div>
              {ui.text("vendor-page-267", "\n  ")}
              <div
                className={ui.className("vendor-page-268", "detail-layout")}
                data-native-key="vendor-page-268"
              >
                {ui.text("vendor-page-269", "\n    ")}
                <div className={ui.className("vendor-page-270", "stack")} data-native-key="vendor-page-270">
                  {ui.text("vendor-page-271", "\n      ")}
                  <div
                    className={ui.className("vendor-page-272", "card v11box")}
                    data-native-key="vendor-page-272"
                  >
                    <h3
                      className={ui.className("vendor-page-273", "v11h")}
                      aria-expanded={"true"}
                      tabIndex={"0"}
                      data-native-key="vendor-page-273"
                      onClick={(event) => ui.fold("vendor-page-273", event)}
                    >
                      {ui.text("vendor-page-274", "Identity & registration")}
                      <span
                        className={ui.className("vendor-page-275", "mk")}
                        data-native-key="vendor-page-275"
                      >
                        {ui.text("vendor-page-276", "1")}
                      </span>
                      <button
                        type={"button"}
                        className={ui.className("vendor-page-277", "v11chev")}
                        aria-label={"Fold or open this box"}
                        tabIndex={"-1"}
                        data-native-key="vendor-page-277"
                        onClick={(event) => ui.activate("vendor-page-277", event)}
                      ></button>
                    </h3>
                    <div
                      className={ui.className("vendor-page-278", "grid2")}
                      data-native-key="vendor-page-278"
                    >
                      {ui.text("vendor-page-279", "\n        ")}
                      <dl
                        className={ui.className("vendor-page-280", "kv")}
                        style={{ marginTop: "0" }}
                        data-native-key="vendor-page-280"
                      >
                        <dt data-native-key="vendor-page-281">{ui.text("vendor-page-282", "Legal name")}</dt>
                        <dd data-native-key="vendor-page-283">
                          <b data-native-key="vendor-page-284">
                            {ui.text("vendor-page-285", "Gas-train dealer – Madas (Mumbai)")}
                          </b>
                        </dd>
                        <dt data-native-key="vendor-page-286">{ui.text("vendor-page-287", "Vendor type")}</dt>
                        <dd data-native-key="vendor-page-288">
                          {ui.text("vendor-page-289", "Dealer / stockist (authorised)")}
                        </dd>
                        <dt data-native-key="vendor-page-290">
                          {ui.text("vendor-page-291", "Brands / OEM authorisation")}
                        </dt>
                        <dd data-native-key="vendor-page-292">
                          {ui.text("vendor-page-293", "Madas · Dungs (gas trains, filters, regulators)")}
                        </dd>
                        <dt data-native-key="vendor-page-294">
                          {ui.text("vendor-page-295", "Year established")}
                        </dt>
                        <dd data-native-key="vendor-page-296">
                          {ui.text("vendor-page-297", "2009 · 17 years")}
                        </dd>
                        <dt data-native-key="vendor-page-298">{ui.text("vendor-page-299", "GSTIN")}</dt>
                        <dd data-native-key="vendor-page-300">
                          <span
                            className={ui.className("vendor-page-301", "mono")}
                            data-native-key="vendor-page-301"
                          >
                            {ui.text("vendor-page-302", "27XXXXX0000X1Z0")}
                          </span>
                          {ui.text("vendor-page-303", " ✓ verified")}
                        </dd>
                        <dt data-native-key="vendor-page-304">{ui.text("vendor-page-305", "PAN")}</dt>
                        <dd data-native-key="vendor-page-306">
                          <span
                            className={ui.className("vendor-page-307", "mono")}
                            data-native-key="vendor-page-307"
                          >
                            {ui.text("vendor-page-308", "AAXXX0000X")}
                          </span>
                        </dd>
                        <dt data-native-key="vendor-page-309">
                          {ui.text("vendor-page-310", "MSME / Udyam")}
                        </dt>
                        <dd data-native-key="vendor-page-311">
                          <span
                            className={ui.className("vendor-page-312", "mono")}
                            data-native-key="vendor-page-312"
                          >
                            {ui.text("vendor-page-313", "UDYAM-MH-00-0000000")}
                          </span>
                          {ui.text("vendor-page-314", " · Small")}
                        </dd>
                        <dt data-native-key="vendor-page-315">{ui.text("vendor-page-316", "CIN / LLPIN")}</dt>
                        <dd data-native-key="vendor-page-317">
                          <span
                            className={ui.className("vendor-page-318", "mono")}
                            data-native-key="vendor-page-318"
                          >
                            {ui.text("vendor-page-319", "U29XXXMH2009PTC000000")}
                          </span>
                        </dd>
                      </dl>
                      {ui.text("vendor-page-320", "\n        ")}
                      <dl
                        className={ui.className("vendor-page-321", "kv")}
                        style={{ marginTop: "0" }}
                        data-native-key="vendor-page-321"
                      >
                        <dt data-native-key="vendor-page-322">
                          {ui.text("vendor-page-323", "Registered address")}
                        </dt>
                        <dd data-native-key="vendor-page-324">
                          {ui.text("vendor-page-325", "Andheri East, Mumbai 400093")}
                        </dd>
                        <dt data-native-key="vendor-page-326">
                          {ui.text("vendor-page-327", "Works / warehouse")}
                        </dt>
                        <dd data-native-key="vendor-page-328">
                          {ui.text("vendor-page-329", "Bhiwandi, Thane")}
                        </dd>
                        <dt data-native-key="vendor-page-330">
                          {ui.text("vendor-page-331", "Delivery area")}
                        </dt>
                        <dd data-native-key="vendor-page-332">
                          {ui.text("vendor-page-333", "Pan-India by transport · Mumbai ex-stock")}
                        </dd>
                        <dt data-native-key="vendor-page-334">{ui.text("vendor-page-335", "Website")}</dt>
                        <dd data-native-key="vendor-page-336">
                          {ui.text("vendor-page-337", "www.… (verified)")}
                        </dd>
                        <dt data-native-key="vendor-page-338">
                          {ui.text("vendor-page-339", "Nature of supply")}
                        </dt>
                        <dd data-native-key="vendor-page-340">
                          {ui.text("vendor-page-341", "Supply only (no installation)")}
                        </dd>
                        <dt data-native-key="vendor-page-342">
                          {ui.text("vendor-page-343", "Payment mode")}
                        </dt>
                        <dd data-native-key="vendor-page-344">{ui.text("vendor-page-345", "NEFT / RTGS")}</dd>
                        <dt data-native-key="vendor-page-346">
                          {ui.text("vendor-page-347", "Vendor since")}
                        </dt>
                        <dd data-native-key="vendor-page-348">
                          {ui.text("vendor-page-349", "Mar-2024 · added by Naveen")}
                        </dd>
                        <dt data-native-key="vendor-page-350">
                          {ui.text("vendor-page-351", "Duplicate check")}
                        </dt>
                        <dd data-native-key="vendor-page-352">
                          {ui.text("vendor-page-353", "GSTIN unique ✓")}
                        </dd>
                      </dl>
                      {ui.text("vendor-page-354", "\n      ")}
                    </div>
                  </div>
                  {ui.text("vendor-page-355", "\n      ")}
                  <div
                    className={ui.className("vendor-page-356", "card v11box")}
                    data-native-key="vendor-page-356"
                  >
                    <h3
                      className={ui.className("vendor-page-357", "v11h")}
                      aria-expanded={"true"}
                      tabIndex={"0"}
                      data-native-key="vendor-page-357"
                      onClick={(event) => ui.fold("vendor-page-357", event)}
                    >
                      {ui.text("vendor-page-358", "Contacts")}
                      <span
                        className={ui.className("vendor-page-359", "mk")}
                        data-native-key="vendor-page-359"
                      >
                        {ui.text("vendor-page-360", "2")}
                      </span>
                      <button
                        type={"button"}
                        className={ui.className("vendor-page-361", "v11chev")}
                        aria-label={"Fold or open this box"}
                        tabIndex={"-1"}
                        data-native-key="vendor-page-361"
                        onClick={(event) => ui.activate("vendor-page-361", event)}
                      ></button>
                    </h3>
                    {ui.text("vendor-page-362", "\n        ")}
                    <div
                      className={ui.className("vendor-page-363", "tablewrap")}
                      style={{ border: "0" }}
                      data-native-key="vendor-page-363"
                    >
                      <table style={{ minWidth: "0", fontSize: "12.5px" }} data-native-key="vendor-page-364">
                        <thead data-native-key="vendor-page-365">
                          <tr
                            data-native-key="vendor-page-366"
                            onClick={(event) => ui.activate("vendor-page-366", event)}
                          >
                            <th
                              className={ui.className("vendor-page-367", "gs-h")}
                              tabIndex={"0"}
                              title={"Sort by Name"}
                              aria-sort={"none"}
                              data-native-key="vendor-page-367"
                              onClick={(event) => ui.activate("vendor-page-367", event)}
                            >
                              {ui.text("vendor-page-368", "Name")}
                            </th>
                            <th
                              className={ui.className("vendor-page-369", "gs-h")}
                              tabIndex={"0"}
                              title={"Sort by Role"}
                              aria-sort={"none"}
                              data-native-key="vendor-page-369"
                              onClick={(event) => ui.activate("vendor-page-369", event)}
                            >
                              {ui.text("vendor-page-370", "Role")}
                            </th>
                            <th
                              className={ui.className("vendor-page-371", "gs-h")}
                              tabIndex={"0"}
                              title={"Sort by Mobile"}
                              aria-sort={"none"}
                              data-native-key="vendor-page-371"
                              onClick={(event) => ui.activate("vendor-page-371", event)}
                            >
                              {ui.text("vendor-page-372", "Mobile")}
                            </th>
                            <th
                              className={ui.className("vendor-page-373", "gs-h")}
                              tabIndex={"0"}
                              title={"Sort by Email"}
                              aria-sort={"none"}
                              data-native-key="vendor-page-373"
                              onClick={(event) => ui.activate("vendor-page-373", event)}
                            >
                              {ui.text("vendor-page-374", "Email")}
                            </th>
                            <th
                              className={ui.className("vendor-page-375", "gs-h")}
                              tabIndex={"0"}
                              title={"Sort by For"}
                              aria-sort={"none"}
                              data-native-key="vendor-page-375"
                              onClick={(event) => ui.activate("vendor-page-375", event)}
                            >
                              {ui.text("vendor-page-376", "For")}
                            </th>
                            <th
                              data-native-key="vendor-page-377"
                              onClick={(event) => ui.activate("vendor-page-377", event)}
                            ></th>
                          </tr>
                        </thead>
                        <tbody data-native-key="vendor-page-378">
                          {ui.rows(
                            "vendor-page-378",
                            <>
                              {ui.text("vendor-page-379", "\n          ")}
                              {ui.visible("vendor-page-380") && (
                                <tr
                                  data-native-key="vendor-page-380"
                                  onClick={(event) => ui.activate("vendor-page-380", event)}
                                >
                                  <td data-native-key="vendor-page-381">
                                    <b data-native-key="vendor-page-382">
                                      {ui.text("vendor-page-383", "Sales engineer")}
                                    </b>
                                  </td>
                                  <td data-native-key="vendor-page-384">
                                    {ui.text("vendor-page-385", "Sales / quotations")}
                                  </td>
                                  <td
                                    className={ui.className("vendor-page-386", "mono")}
                                    data-native-key="vendor-page-386"
                                  >
                                    {ui.text("vendor-page-387", "+91 98XXX XXXXX")}
                                  </td>
                                  <td data-native-key="vendor-page-388">
                                    {ui.text("vendor-page-389", "sales@…")}
                                  </td>
                                  <td data-native-key="vendor-page-390">
                                    {ui.text("vendor-page-391", "Quotes, technical selection")}
                                  </td>
                                  <td data-native-key="vendor-page-392">
                                    <a
                                      className={ui.className("vendor-page-393", "ico")}
                                      href={"tel:+919000030031"}
                                      title={"Call +91 90000 30031"}
                                      data-native-key="vendor-page-393"
                                      onClick={(event) => ui.activate("vendor-page-393", event)}
                                    >
                                      <svg
                                        width={"16"}
                                        height={"16"}
                                        viewBox={"0 0 24 24"}
                                        fill={"none"}
                                        stroke={"currentColor"}
                                        strokeWidth={"1.8"}
                                        strokeLinecap={"round"}
                                        strokeLinejoin={"round"}
                                        data-native-key="vendor-page-394"
                                      >
                                        <path
                                          d={
                                            "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.6a2 2 0 0 1-.5 2.1L8 9.7a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.8.3 1.7.5 2.6.7a2 2 0 0 1 1.7 2z"
                                          }
                                          data-native-key="vendor-page-395"
                                        ></path>
                                      </svg>
                                    </a>
                                    <a
                                      className={ui.className("vendor-page-396", "ico wa")}
                                      href={"https://wa.me/919000030031"}
                                      title={"WhatsApp +91 90000 30031"}
                                      target={"_blank"}
                                      rel={"noopener"}
                                      data-native-key="vendor-page-396"
                                      onClick={(event) => ui.activate("vendor-page-396", event)}
                                    >
                                      <svg
                                        width={"13"}
                                        height={"13"}
                                        viewBox={"0 0 24 24"}
                                        fill={"currentColor"}
                                        data-native-key="vendor-page-397"
                                      >
                                        <path
                                          d={
                                            "M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1l-.9 1.1c-.2.2-.3.2-.6.1-1.6-.8-2.9-2-3.9-3.7-.1-.3 0-.4.1-.6l.6-.8c.1-.2.1-.4 0-.6l-.9-2.1c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.1 1.1-1.1 2.7s1.2 3.2 1.3 3.4c.2.2 2.3 3.6 5.7 5 .8.3 1.4.5 1.9.7.8.2 1.5.2 2.1.1.6-.1 1.8-.8 2.1-1.5.3-.7.3-1.3.2-1.5-.1-.1-.3-.2-.7-.3zM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z"
                                          }
                                          data-native-key="vendor-page-398"
                                        ></path>
                                      </svg>
                                    </a>
                                  </td>
                                </tr>
                              )}
                              {ui.text("vendor-page-399", "\n          ")}
                              {ui.visible("vendor-page-400") && (
                                <tr
                                  data-native-key="vendor-page-400"
                                  onClick={(event) => ui.activate("vendor-page-400", event)}
                                >
                                  <td data-native-key="vendor-page-401">
                                    {ui.text("vendor-page-402", "Accounts")}
                                  </td>
                                  <td data-native-key="vendor-page-403">
                                    {ui.text("vendor-page-404", "Billing / payments")}
                                  </td>
                                  <td
                                    className={ui.className("vendor-page-405", "mono")}
                                    data-native-key="vendor-page-405"
                                  >
                                    {ui.text("vendor-page-406", "+91 98XXX XXXXX")}
                                  </td>
                                  <td data-native-key="vendor-page-407">
                                    {ui.text("vendor-page-408", "accounts@…")}
                                  </td>
                                  <td data-native-key="vendor-page-409">
                                    {ui.text("vendor-page-410", "Invoices, PI, ledger")}
                                  </td>
                                  <td data-native-key="vendor-page-411">
                                    <a
                                      className={ui.className("vendor-page-412", "ico")}
                                      href={"tel:+919000030131"}
                                      title={"Call +91 90000 30131"}
                                      data-native-key="vendor-page-412"
                                      onClick={(event) => ui.activate("vendor-page-412", event)}
                                    >
                                      <svg
                                        width={"16"}
                                        height={"16"}
                                        viewBox={"0 0 24 24"}
                                        fill={"none"}
                                        stroke={"currentColor"}
                                        strokeWidth={"1.8"}
                                        strokeLinecap={"round"}
                                        strokeLinejoin={"round"}
                                        data-native-key="vendor-page-413"
                                      >
                                        <path
                                          d={
                                            "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.6a2 2 0 0 1-.5 2.1L8 9.7a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.8.3 1.7.5 2.6.7a2 2 0 0 1 1.7 2z"
                                          }
                                          data-native-key="vendor-page-414"
                                        ></path>
                                      </svg>
                                    </a>
                                    <a
                                      className={ui.className("vendor-page-415", "ico wa")}
                                      href={"https://wa.me/919000030131"}
                                      title={"WhatsApp +91 90000 30131"}
                                      target={"_blank"}
                                      rel={"noopener"}
                                      data-native-key="vendor-page-415"
                                      onClick={(event) => ui.activate("vendor-page-415", event)}
                                    >
                                      <svg
                                        width={"13"}
                                        height={"13"}
                                        viewBox={"0 0 24 24"}
                                        fill={"currentColor"}
                                        data-native-key="vendor-page-416"
                                      >
                                        <path
                                          d={
                                            "M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1l-.9 1.1c-.2.2-.3.2-.6.1-1.6-.8-2.9-2-3.9-3.7-.1-.3 0-.4.1-.6l.6-.8c.1-.2.1-.4 0-.6l-.9-2.1c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.1 1.1-1.1 2.7s1.2 3.2 1.3 3.4c.2.2 2.3 3.6 5.7 5 .8.3 1.4.5 1.9.7.8.2 1.5.2 2.1.1.6-.1 1.8-.8 2.1-1.5.3-.7.3-1.3.2-1.5-.1-.1-.3-.2-.7-.3zM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z"
                                          }
                                          data-native-key="vendor-page-417"
                                        ></path>
                                      </svg>
                                    </a>
                                  </td>
                                </tr>
                              )}
                              {ui.text("vendor-page-418", "\n          ")}
                              {ui.visible("vendor-page-419") && (
                                <tr
                                  data-native-key="vendor-page-419"
                                  onClick={(event) => ui.activate("vendor-page-419", event)}
                                >
                                  <td data-native-key="vendor-page-420">
                                    {ui.text("vendor-page-421", "Proprietor")}
                                  </td>
                                  <td data-native-key="vendor-page-422">
                                    {ui.text("vendor-page-423", "Escalation")}
                                  </td>
                                  <td
                                    className={ui.className("vendor-page-424", "mono")}
                                    data-native-key="vendor-page-424"
                                  >
                                    {ui.text("vendor-page-425", "+91 98XXX XXXXX")}
                                  </td>
                                  <td data-native-key="vendor-page-426">{ui.text("vendor-page-427", "—")}</td>
                                  <td data-native-key="vendor-page-428">
                                    {ui.text("vendor-page-429", "Delays, disputes")}
                                  </td>
                                  <td data-native-key="vendor-page-430">
                                    <a
                                      className={ui.className("vendor-page-431", "ico")}
                                      href={"tel:+919000030231"}
                                      title={"Call +91 90000 30231"}
                                      data-native-key="vendor-page-431"
                                      onClick={(event) => ui.activate("vendor-page-431", event)}
                                    >
                                      <svg
                                        width={"16"}
                                        height={"16"}
                                        viewBox={"0 0 24 24"}
                                        fill={"none"}
                                        stroke={"currentColor"}
                                        strokeWidth={"1.8"}
                                        strokeLinecap={"round"}
                                        strokeLinejoin={"round"}
                                        data-native-key="vendor-page-432"
                                      >
                                        <path
                                          d={
                                            "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.6a2 2 0 0 1-.5 2.1L8 9.7a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.8.3 1.7.5 2.6.7a2 2 0 0 1 1.7 2z"
                                          }
                                          data-native-key="vendor-page-433"
                                        ></path>
                                      </svg>
                                    </a>
                                  </td>
                                </tr>
                              )}
                              {ui.text("vendor-page-434", "\n        ")}
                            </>,
                          )}
                        </tbody>
                      </table>
                    </div>
                    {ui.text("vendor-page-435", "\n      ")}
                  </div>
                  {ui.text("vendor-page-436", "\n      ")}
                  <div
                    className={ui.className("vendor-page-437", "card v11box")}
                    data-native-key="vendor-page-437"
                  >
                    <h3
                      className={ui.className("vendor-page-438", "v11h")}
                      aria-expanded={"true"}
                      tabIndex={"0"}
                      data-native-key="vendor-page-438"
                      onClick={(event) => ui.fold("vendor-page-438", event)}
                    >
                      {ui.text("vendor-page-439", "Commercial terms")}
                      <span
                        className={ui.className("vendor-page-440", "mk")}
                        data-native-key="vendor-page-440"
                      >
                        {ui.text("vendor-page-441", "3")}
                      </span>
                      <button
                        type={"button"}
                        className={ui.className("vendor-page-442", "v11chev")}
                        aria-label={"Fold or open this box"}
                        tabIndex={"-1"}
                        data-native-key="vendor-page-442"
                        onClick={(event) => ui.activate("vendor-page-442", event)}
                      ></button>
                    </h3>
                    <div
                      className={ui.className("vendor-page-443", "grid2")}
                      data-native-key="vendor-page-443"
                    >
                      {ui.text("vendor-page-444", "\n        ")}
                      <dl
                        className={ui.className("vendor-page-445", "kv")}
                        style={{ marginTop: "0" }}
                        data-native-key="vendor-page-445"
                      >
                        <dt data-native-key="vendor-page-446">
                          {ui.text("vendor-page-447", "Payment terms")}
                        </dt>
                        <dd data-native-key="vendor-page-448">
                          {ui.text("vendor-page-449", "Against PI (new) · 15 days after 3 POs")}
                        </dd>
                        <dt data-native-key="vendor-page-450">
                          {ui.text("vendor-page-451", "Credit limit")}
                        </dt>
                        <dd data-native-key="vendor-page-452">{ui.text("vendor-page-453", "₹2,00,000")}</dd>
                        <dt data-native-key="vendor-page-454">
                          {ui.text("vendor-page-455", "Typical lead time")}
                        </dt>
                        <dd data-native-key="vendor-page-456">
                          {ui.text("vendor-page-457", "5 days (stock) · 3–4 weeks (indent)")}
                        </dd>
                        <dt data-native-key="vendor-page-458">{ui.text("vendor-page-459", "MOQ")}</dt>
                        <dd data-native-key="vendor-page-460">
                          {ui.text("vendor-page-461", "1 No. (filters) · 5 (fittings)")}
                        </dd>
                        <dt data-native-key="vendor-page-462">
                          {ui.text("vendor-page-463", "Price validity")}
                        </dt>
                        <dd data-native-key="vendor-page-464">
                          {ui.text("vendor-page-465", "30 days from quotation")}
                        </dd>
                        <dt data-native-key="vendor-page-466">{ui.text("vendor-page-467", "Freight")}</dt>
                        <dd data-native-key="vendor-page-468">
                          {ui.text("vendor-page-469", "Extra at actuals · to-pay")}
                        </dd>
                      </dl>
                      {ui.text("vendor-page-470", "\n        ")}
                      <dl
                        className={ui.className("vendor-page-471", "kv")}
                        style={{ marginTop: "0" }}
                        data-native-key="vendor-page-471"
                      >
                        <dt data-native-key="vendor-page-472">{ui.text("vendor-page-473", "Warranty")}</dt>
                        <dd data-native-key="vendor-page-474">
                          {ui.text("vendor-page-475", "12 months from supply (OEM)")}
                        </dd>
                        <dt data-native-key="vendor-page-476">
                          {ui.text("vendor-page-477", "After-sales / service")}
                        </dt>
                        <dd data-native-key="vendor-page-478">
                          {ui.text("vendor-page-479", "OEM service through dealer; spares ex-stock")}
                        </dd>
                        <dt data-native-key="vendor-page-480">
                          {ui.text("vendor-page-481", "Returns / rejections")}
                        </dt>
                        <dd data-native-key="vendor-page-482">
                          {ui.text("vendor-page-483", "Replacement within 7 days, freight on vendor")}
                        </dd>
                        <dt data-native-key="vendor-page-484">
                          {ui.text("vendor-page-485", "Rate contract")}
                        </dt>
                        <dd data-native-key="vendor-page-486">
                          {ui.text("vendor-page-487", "None — quote per item")}
                        </dd>
                        <dt data-native-key="vendor-page-488">
                          {ui.text("vendor-page-489", "Agreement / NDA")}
                        </dt>
                        <dd data-native-key="vendor-page-490">
                          {ui.text("vendor-page-491", "Vendor agreement signed 12-Mar-2024")}
                        </dd>
                        <dt data-native-key="vendor-page-492">{ui.text("vendor-page-493", "Insurance")}</dt>
                        <dd data-native-key="vendor-page-494">
                          {ui.text("vendor-page-495", "Transit insurance by Clear Energy")}
                        </dd>
                      </dl>
                      {ui.text("vendor-page-496", "\n      ")}
                    </div>
                  </div>
                  {ui.text("vendor-page-497", "\n      ")}
                  <div
                    className={ui.className("vendor-page-498", "card v11box")}
                    data-native-key="vendor-page-498"
                  >
                    <h3
                      className={ui.className("vendor-page-499", "v11h")}
                      aria-expanded={"true"}
                      tabIndex={"0"}
                      data-native-key="vendor-page-499"
                      onClick={(event) => ui.fold("vendor-page-499", event)}
                    >
                      {ui.text("vendor-page-500", "Items & current quotes ")}
                      <small data-native-key="vendor-page-501">{ui.text("vendor-page-502", "7 items")}</small>
                      <button
                        type={"button"}
                        className={ui.className("vendor-page-503", "v11chev")}
                        aria-label={"Fold or open this box"}
                        tabIndex={"-1"}
                        data-native-key="vendor-page-503"
                        onClick={(event) => ui.activate("vendor-page-503", event)}
                      ></button>
                    </h3>
                    {ui.text("vendor-page-504", "\n        ")}
                    <div
                      className={ui.className("vendor-page-505", "tablewrap")}
                      style={{ border: "0" }}
                      data-native-key="vendor-page-505"
                    >
                      <table style={{ minWidth: "0", fontSize: "12.5px" }} data-native-key="vendor-page-506">
                        <thead data-native-key="vendor-page-507">
                          <tr
                            data-native-key="vendor-page-508"
                            onClick={(event) => ui.activate("vendor-page-508", event)}
                          >
                            <th
                              className={ui.className("vendor-page-509", "gs-h")}
                              tabIndex={"0"}
                              title={"Sort by Item"}
                              aria-sort={"none"}
                              data-native-key="vendor-page-509"
                              onClick={(event) => ui.activate("vendor-page-509", event)}
                            >
                              {ui.text("vendor-page-510", "Item")}
                            </th>
                            <th
                              className={ui.className("vendor-page-511", "r gs-h")}
                              tabIndex={"0"}
                              title={"Sort by Quoted price"}
                              aria-sort={"none"}
                              data-native-key="vendor-page-511"
                              onClick={(event) => ui.activate("vendor-page-511", event)}
                            >
                              {ui.text("vendor-page-512", "Quoted price")}
                            </th>
                            <th
                              className={ui.className("vendor-page-513", "gs-h")}
                              tabIndex={"0"}
                              title={"Sort by Valid till"}
                              aria-sort={"none"}
                              data-native-key="vendor-page-513"
                              onClick={(event) => ui.activate("vendor-page-513", event)}
                            >
                              {ui.text("vendor-page-514", "Valid till")}
                            </th>
                            <th
                              className={ui.className("vendor-page-515", "gs-h")}
                              tabIndex={"0"}
                              title={"Sort by Position"}
                              aria-sort={"none"}
                              data-native-key="vendor-page-515"
                              onClick={(event) => ui.activate("vendor-page-515", event)}
                            >
                              {ui.text("vendor-page-516", "Position")}
                            </th>
                            <th
                              className={ui.className("vendor-page-517", "gs-h")}
                              tabIndex={"0"}
                              title={"Sort by Last PO"}
                              aria-sort={"none"}
                              data-native-key="vendor-page-517"
                              onClick={(event) => ui.activate("vendor-page-517", event)}
                            >
                              {ui.text("vendor-page-518", "Last PO")}
                            </th>
                          </tr>
                        </thead>
                        <tbody data-native-key="vendor-page-519">
                          {ui.rows(
                            "vendor-page-519",
                            <>
                              {ui.text("vendor-page-520", "\n          ")}
                              {ui.visible("vendor-page-521") && (
                                <tr
                                  data-native-key="vendor-page-521"
                                  onClick={(event) => ui.activate("vendor-page-521", event)}
                                >
                                  <td data-native-key="vendor-page-522">
                                    {ui.text("vendor-page-523", "Gas filter Madas FM060000-D20 (DN20)")}
                                  </td>
                                  <td
                                    className={ui.className("vendor-page-524", "r mono")}
                                    data-native-key="vendor-page-524"
                                  >
                                    {ui.text("vendor-page-525", "₹3,049.65")}
                                  </td>
                                  <td data-native-key="vendor-page-526">
                                    {ui.text("vendor-page-527", "31-Jan-2027")}
                                  </td>
                                  <td data-native-key="vendor-page-528">
                                    <span
                                      className={ui.className("vendor-page-529", "pill active")}
                                      data-native-key="vendor-page-529"
                                    >
                                      {ui.text("vendor-page-530", "L1 of 3")}
                                    </span>
                                  </td>
                                  <td data-native-key="vendor-page-531">
                                    {ui.text("vendor-page-532", "Aug-2026")}
                                  </td>
                                </tr>
                              )}
                              {ui.text("vendor-page-533", "\n          ")}
                              {ui.visible("vendor-page-534") && (
                                <tr
                                  data-native-key="vendor-page-534"
                                  onClick={(event) => ui.activate("vendor-page-534", event)}
                                >
                                  <td data-native-key="vendor-page-535">
                                    {ui.text("vendor-page-536", "Gas Filter - DN50 (Madas)")}
                                  </td>
                                  <td
                                    className={ui.className("vendor-page-537", "r mono")}
                                    data-native-key="vendor-page-537"
                                  >
                                    {ui.text("vendor-page-538", "₹4,042.00")}
                                  </td>
                                  <td data-native-key="vendor-page-539">
                                    {ui.text("vendor-page-540", "31-Jan-2027")}
                                  </td>
                                  <td data-native-key="vendor-page-541">
                                    <span
                                      className={ui.className("vendor-page-542", "pill active")}
                                      data-native-key="vendor-page-542"
                                    >
                                      {ui.text("vendor-page-543", "L1 of 2")}
                                    </span>
                                  </td>
                                  <td data-native-key="vendor-page-544">
                                    {ui.text("vendor-page-545", "Jul-2026")}
                                  </td>
                                </tr>
                              )}
                              {ui.text("vendor-page-546", "\n          ")}
                              {ui.visible("vendor-page-547") && (
                                <tr
                                  data-native-key="vendor-page-547"
                                  onClick={(event) => ui.activate("vendor-page-547", event)}
                                >
                                  <td data-native-key="vendor-page-548">
                                    {ui.text("vendor-page-549", "Dungs Gas Solenoid Valve MVDLE 210/5")}
                                  </td>
                                  <td
                                    className={ui.className("vendor-page-550", "r mono")}
                                    data-native-key="vendor-page-550"
                                  >
                                    {ui.text("vendor-page-551", "₹27,500.00")}
                                  </td>
                                  <td data-native-key="vendor-page-552">
                                    {ui.text("vendor-page-553", "15-Jan-2027")}
                                  </td>
                                  <td data-native-key="vendor-page-554">
                                    <span
                                      className={ui.className("vendor-page-555", "pill cold")}
                                      data-native-key="vendor-page-555"
                                    >
                                      {ui.text("vendor-page-556", "only vendor")}
                                    </span>
                                  </td>
                                  <td data-native-key="vendor-page-557">
                                    {ui.text("vendor-page-558", "Jun-2026")}
                                  </td>
                                </tr>
                              )}
                              {ui.text("vendor-page-559", "\n          ")}
                              {ui.visible("vendor-page-560") && (
                                <tr
                                  data-native-key="vendor-page-560"
                                  onClick={(event) => ui.activate("vendor-page-560", event)}
                                >
                                  <td data-native-key="vendor-page-561">
                                    {ui.text("vendor-page-562", "Multiblock Solenoid Valve")}
                                  </td>
                                  <td
                                    className={ui.className("vendor-page-563", "r mono")}
                                    data-native-key="vendor-page-563"
                                  >
                                    {ui.text("vendor-page-564", "₹46,575.00")}
                                  </td>
                                  <td data-native-key="vendor-page-565">
                                    {ui.text("vendor-page-566", "15-Jan-2027")}
                                  </td>
                                  <td data-native-key="vendor-page-567">
                                    <span
                                      className={ui.className("vendor-page-568", "pill warm")}
                                      data-native-key="vendor-page-568"
                                    >
                                      {ui.text("vendor-page-569", "L2 of 2 · +3.1 %")}
                                    </span>
                                  </td>
                                  <td data-native-key="vendor-page-570">{ui.text("vendor-page-571", "—")}</td>
                                </tr>
                              )}
                              {ui.text("vendor-page-572", "\n          ")}
                              {ui.visible("vendor-page-573") && (
                                <tr
                                  data-native-key="vendor-page-573"
                                  onClick={(event) => ui.activate("vendor-page-573", event)}
                                >
                                  <td data-native-key="vendor-page-574">
                                    {ui.text("vendor-page-575", "Pressure Gauge 0 – 400 m Bar")}
                                  </td>
                                  <td
                                    className={ui.className("vendor-page-576", "r mono")}
                                    data-native-key="vendor-page-576"
                                  >
                                    {ui.text("vendor-page-577", "₹1,740.00")}
                                  </td>
                                  <td data-native-key="vendor-page-578">
                                    {ui.text("vendor-page-579", "31-Dec-2026")}
                                  </td>
                                  <td data-native-key="vendor-page-580">
                                    <span
                                      className={ui.className("vendor-page-581", "pill active")}
                                      data-native-key="vendor-page-581"
                                    >
                                      {ui.text("vendor-page-582", "L1 of 2")}
                                    </span>
                                  </td>
                                  <td data-native-key="vendor-page-583">
                                    {ui.text("vendor-page-584", "Aug-2026")}
                                  </td>
                                </tr>
                              )}
                              {ui.text("vendor-page-585", "\n        ")}
                            </>,
                          )}
                        </tbody>
                      </table>
                    </div>
                    {ui.text("vendor-page-586", "\n      ")}
                  </div>
                  {ui.text("vendor-page-587", "\n    ")}
                </div>
                {ui.text("vendor-page-588", "\n    ")}
                <div className={ui.className("vendor-page-589", "stack")} data-native-key="vendor-page-589">
                  {ui.text("vendor-page-590", "\n      ")}
                  <div
                    className={ui.className("vendor-page-591", "card v11box")}
                    data-native-key="vendor-page-591"
                  >
                    <h3
                      className={ui.className("vendor-page-592", "v11h")}
                      aria-expanded={"true"}
                      tabIndex={"0"}
                      data-native-key="vendor-page-592"
                      onClick={(event) => ui.fold("vendor-page-592", event)}
                    >
                      {ui.text("vendor-page-593", "Approvals & certifications")}
                      <span
                        className={ui.className("vendor-page-594", "mk")}
                        data-native-key="vendor-page-594"
                      >
                        {ui.text("vendor-page-595", "4")}
                      </span>
                      <button
                        type={"button"}
                        className={ui.className("vendor-page-596", "v11chev")}
                        aria-label={"Fold or open this box"}
                        tabIndex={"-1"}
                        data-native-key="vendor-page-596"
                        onClick={(event) => ui.activate("vendor-page-596", event)}
                      ></button>
                    </h3>
                    {ui.text("vendor-page-597", "\n        ")}
                    <div
                      className={ui.className("vendor-page-598", "checks")}
                      style={{ gridTemplateColumns: "1fr" }}
                      data-native-key="vendor-page-598"
                    >
                      <div data-native-key="vendor-page-599">
                        <span
                          className={ui.className("vendor-page-600", "cb on")}
                          data-native-key="vendor-page-600"
                        >
                          {ui.text("vendor-page-601", "✓")}
                        </span>
                        {ui.text("vendor-page-602", "GST registration certificate ")}
                        <span
                          className={ui.className("vendor-page-603", "muted")}
                          style={{ fontSize: "11px" }}
                          data-native-key="vendor-page-603"
                        >
                          {ui.text("vendor-page-604", "· verified 12-Mar-2024")}
                        </span>
                      </div>
                      <div data-native-key="vendor-page-605">
                        <span
                          className={ui.className("vendor-page-606", "cb on")}
                          data-native-key="vendor-page-606"
                        >
                          {ui.text("vendor-page-607", "✓")}
                        </span>
                        {ui.text("vendor-page-608", "PAN card")}
                      </div>
                      <div data-native-key="vendor-page-609">
                        <span
                          className={ui.className("vendor-page-610", "cb on")}
                          data-native-key="vendor-page-610"
                        >
                          {ui.text("vendor-page-611", "✓")}
                        </span>
                        {ui.text("vendor-page-612", "MSME / Udyam certificate")}
                      </div>
                      <div data-native-key="vendor-page-613">
                        <span
                          className={ui.className("vendor-page-614", "cb on")}
                          data-native-key="vendor-page-614"
                        >
                          {ui.text("vendor-page-615", "✓")}
                        </span>
                        {ui.text("vendor-page-616", "Cancelled cheque / bank letter ")}
                        <span
                          className={ui.className("vendor-page-617", "muted")}
                          style={{ fontSize: "11px" }}
                          data-native-key="vendor-page-617"
                        >
                          {ui.text("vendor-page-618", "· Admin view")}
                        </span>
                      </div>
                      <div data-native-key="vendor-page-619">
                        <span
                          className={ui.className("vendor-page-620", "cb on")}
                          data-native-key="vendor-page-620"
                        >
                          {ui.text("vendor-page-621", "✓")}
                        </span>
                        {ui.text("vendor-page-622", "OEM authorisation letter (Madas) ")}
                        <span
                          className={ui.className("vendor-page-623", "muted")}
                          style={{ fontSize: "11px" }}
                          data-native-key="vendor-page-623"
                        >
                          {ui.text("vendor-page-624", "· expires 31-Dec-2026 ⚠")}
                        </span>
                      </div>
                      <div data-native-key="vendor-page-625">
                        <span
                          className={ui.className("vendor-page-626", "cb on")}
                          data-native-key="vendor-page-626"
                        >
                          {ui.text("vendor-page-627", "✓")}
                        </span>
                        {ui.text("vendor-page-628", "PESO / CCOE approval (flameproof items) ")}
                        <span
                          className={ui.className("vendor-page-629", "muted")}
                          style={{ fontSize: "11px" }}
                          data-native-key="vendor-page-629"
                        >
                          {ui.text("vendor-page-630", "· expires 15-Nov-2026 ⚠")}
                        </span>
                      </div>
                      <div data-native-key="vendor-page-631">
                        <span
                          className={ui.className("vendor-page-632", "cb ")}
                          data-native-key="vendor-page-632"
                        >
                          {ui.text("vendor-page-633", " ")}
                        </span>
                        {ui.text("vendor-page-634", "ISO 9001 ")}
                        <span
                          className={ui.className("vendor-page-635", "muted")}
                          style={{ fontSize: "11px" }}
                          data-native-key="vendor-page-635"
                        >
                          {ui.text("vendor-page-636", "· not provided")}
                        </span>
                      </div>
                      <div data-native-key="vendor-page-637">
                        <span
                          className={ui.className("vendor-page-638", "cb on")}
                          data-native-key="vendor-page-638"
                        >
                          {ui.text("vendor-page-639", "✓")}
                        </span>
                        {ui.text("vendor-page-640", "Test certificates with each supply ")}
                        <span
                          className={ui.className("vendor-page-641", "muted")}
                          style={{ fontSize: "11px" }}
                          data-native-key="vendor-page-641"
                        >
                          {ui.text("vendor-page-642", "· per PO")}
                        </span>
                      </div>
                      <div data-native-key="vendor-page-643">
                        <span
                          className={ui.className("vendor-page-644", "cb on")}
                          data-native-key="vendor-page-644"
                        >
                          {ui.text("vendor-page-645", "✓")}
                        </span>
                        {ui.text("vendor-page-646", "Vendor agreement / NDA ")}
                        <span
                          className={ui.className("vendor-page-647", "muted")}
                          style={{ fontSize: "11px" }}
                          data-native-key="vendor-page-647"
                        >
                          {ui.text("vendor-page-648", "· 12-Mar-2024")}
                        </span>
                      </div>
                    </div>
                    {ui.text("vendor-page-649", "\n        ")}
                    <div
                      className={ui.className("vendor-page-650", "note")}
                      style={{ marginTop: "8px" }}
                      data-native-key="vendor-page-650"
                    >
                      {ui.text(
                        "vendor-page-651",
                        "Expiry dates create a Task 30 days before; a vendor with an expired mandatory document cannot be picked for a PO until renewed.",
                      )}
                    </div>
                    {ui.text("vendor-page-652", "\n      ")}
                  </div>
                  {ui.text("vendor-page-653", "\n      ")}
                  <div
                    className={ui.className("vendor-page-654", "card v11box")}
                    data-native-key="vendor-page-654"
                  >
                    <h3
                      className={ui.className("vendor-page-655", "v11h")}
                      aria-expanded={"true"}
                      tabIndex={"0"}
                      data-native-key="vendor-page-655"
                      onClick={(event) => ui.fold("vendor-page-655", event)}
                    >
                      {ui.text("vendor-page-656", "Performance")}
                      <span
                        className={ui.className("vendor-page-657", "mk")}
                        data-native-key="vendor-page-657"
                      >
                        {ui.text("vendor-page-658", "6")}
                      </span>
                      <button
                        type={"button"}
                        className={ui.className("vendor-page-659", "v11chev")}
                        aria-label={"Fold or open this box"}
                        tabIndex={"-1"}
                        data-native-key="vendor-page-659"
                        onClick={(event) => ui.activate("vendor-page-659", event)}
                      ></button>
                    </h3>
                    {ui.text("vendor-page-660", "\n        ")}
                    <dl
                      className={ui.className("vendor-page-661", "kv")}
                      style={{ marginTop: "0" }}
                      data-native-key="vendor-page-661"
                    >
                      <dt data-native-key="vendor-page-662">
                        {ui.text("vendor-page-663", "Rating (PO close-outs)")}
                      </dt>
                      <dd data-native-key="vendor-page-664">
                        <span
                          className={ui.className("vendor-page-665", "stars")}
                          data-native-key="vendor-page-665"
                        >
                          {ui.text("vendor-page-666", "★★★★★")}
                        </span>
                        {ui.text("vendor-page-667", " 4.8 / 5")}
                      </dd>
                      <dt data-native-key="vendor-page-668">
                        {ui.text("vendor-page-669", "On-time delivery")}
                      </dt>
                      <dd data-native-key="vendor-page-670">
                        {ui.text("vendor-page-671", "92 % (11 of 12)")}
                      </dd>
                      <dt data-native-key="vendor-page-672">
                        {ui.text("vendor-page-673", "Quality rejections")}
                      </dt>
                      <dd data-native-key="vendor-page-674">
                        {ui.text("vendor-page-675", "0 in 12 months")}
                      </dd>
                      <dt data-native-key="vendor-page-676">
                        {ui.text("vendor-page-677", "Quote response time")}
                      </dt>
                      <dd data-native-key="vendor-page-678">{ui.text("vendor-page-679", "avg 1.2 days")}</dd>
                      <dt data-native-key="vendor-page-680">
                        {ui.text("vendor-page-681", "Price competitiveness")}
                      </dt>
                      <dd data-native-key="vendor-page-682">
                        {ui.text("vendor-page-683", "L1 on 4 of 7 items")}
                      </dd>
                      <dt data-native-key="vendor-page-684">
                        {ui.text("vendor-page-685", "Disputes / claims")}
                      </dt>
                      <dd data-native-key="vendor-page-686">{ui.text("vendor-page-687", "None")}</dd>
                    </dl>
                    {ui.text("vendor-page-688", "\n      ")}
                  </div>
                  {ui.text("vendor-page-689", "\n      ")}
                  <div
                    className={ui.className("vendor-page-690", "card v11box")}
                    data-native-key="vendor-page-690"
                  >
                    <h3
                      className={ui.className("vendor-page-691", "v11h")}
                      aria-expanded={"true"}
                      tabIndex={"0"}
                      data-native-key="vendor-page-691"
                      onClick={(event) => ui.fold("vendor-page-691", event)}
                    >
                      {ui.text("vendor-page-692", "Bank details ")}
                      <small data-native-key="vendor-page-693">
                        {ui.text("vendor-page-694", "Admin only")}
                      </small>
                      <span
                        className={ui.className("vendor-page-695", "mk")}
                        data-native-key="vendor-page-695"
                      >
                        {ui.text("vendor-page-696", "5")}
                      </span>
                      <button
                        type={"button"}
                        className={ui.className("vendor-page-697", "v11chev")}
                        aria-label={"Fold or open this box"}
                        tabIndex={"-1"}
                        data-native-key="vendor-page-697"
                        onClick={(event) => ui.activate("vendor-page-697", event)}
                      ></button>
                    </h3>
                    <dl
                      className={ui.className("vendor-page-698", "kv")}
                      style={{ marginTop: "0" }}
                      data-native-key="vendor-page-698"
                    >
                      <dt data-native-key="vendor-page-699">{ui.text("vendor-page-700", "Bank")}</dt>
                      <dd data-native-key="vendor-page-701">
                        {ui.text("vendor-page-702", "•••• Bank, Andheri East")}
                      </dd>
                      <dt data-native-key="vendor-page-703">{ui.text("vendor-page-704", "Account")}</dt>
                      <dd data-native-key="vendor-page-705">
                        <span
                          className={ui.className("vendor-page-706", "mono")}
                          data-native-key="vendor-page-706"
                        >
                          {ui.text("vendor-page-707", "XXXXXX4421")}
                        </span>
                      </dd>
                      <dt data-native-key="vendor-page-708">{ui.text("vendor-page-709", "IFSC")}</dt>
                      <dd data-native-key="vendor-page-710">
                        <span
                          className={ui.className("vendor-page-711", "mono")}
                          data-native-key="vendor-page-711"
                        >
                          {ui.text("vendor-page-712", "XXXX0000XXX")}
                        </span>
                      </dd>
                      <dt data-native-key="vendor-page-713">{ui.text("vendor-page-714", "Verified")}</dt>
                      <dd data-native-key="vendor-page-715">
                        {ui.text("vendor-page-716", "penny-drop ✓ 12-Mar-2024")}
                      </dd>
                    </dl>
                  </div>
                  {ui.text("vendor-page-717", "\n      ")}
                  <div
                    className={ui.className("vendor-page-718", "card v11box")}
                    data-native-key="vendor-page-718"
                  >
                    <h3
                      className={ui.className("vendor-page-719", "v11h")}
                      aria-expanded={"true"}
                      tabIndex={"0"}
                      data-native-key="vendor-page-719"
                      onClick={(event) => ui.fold("vendor-page-719", event)}
                    >
                      {ui.text("vendor-page-720", "PO history ")}
                      <small data-native-key="vendor-page-721">{ui.text("vendor-page-722", "6 POs")}</small>
                      <button
                        type={"button"}
                        className={ui.className("vendor-page-723", "v11chev")}
                        aria-label={"Fold or open this box"}
                        tabIndex={"-1"}
                        data-native-key="vendor-page-723"
                        onClick={(event) => ui.activate("vendor-page-723", event)}
                      ></button>
                    </h3>
                    {ui.text("vendor-page-724", "\n        ")}
                    <div
                      className={ui.className("vendor-page-725", "timeline")}
                      data-native-key="vendor-page-725"
                    >
                      {ui.text("vendor-page-726", "\n          ")}
                      <div
                        className={ui.className("vendor-page-727", "tl")}
                        data-native-key="vendor-page-727"
                      >
                        <div
                          className={ui.className("vendor-page-728", "dot task")}
                          data-native-key="vendor-page-728"
                        ></div>
                        <div data-native-key="vendor-page-729">
                          <div
                            className={ui.className("vendor-page-730", "t")}
                            data-native-key="vendor-page-730"
                          >
                            <b data-native-key="vendor-page-731">
                              {ui.text("vendor-page-732", "PO-2026-044")}
                            </b>
                            {ui.text("vendor-page-733", " · KNR — 2 × DN20 filters, gauges · ₹9,140 ")}
                            <span
                              className={ui.className("vendor-page-734", "pill hold")}
                              data-native-key="vendor-page-734"
                            >
                              {ui.text("vendor-page-735", "Open")}
                            </span>
                          </div>
                          <div
                            className={ui.className("vendor-page-736", "m")}
                            data-native-key="vendor-page-736"
                          >
                            {ui.text("vendor-page-737", "due 08-Dec-2026")}
                          </div>
                        </div>
                      </div>
                      {ui.text("vendor-page-738", "\n          ")}
                      <div
                        className={ui.className("vendor-page-739", "tl")}
                        data-native-key="vendor-page-739"
                      >
                        <div
                          className={ui.className("vendor-page-740", "dot done")}
                          data-native-key="vendor-page-740"
                        ></div>
                        <div data-native-key="vendor-page-741">
                          <div
                            className={ui.className("vendor-page-742", "t")}
                            data-native-key="vendor-page-742"
                          >
                            <b data-native-key="vendor-page-743">
                              {ui.text("vendor-page-744", "PO-2026-039")}
                            </b>
                            {ui.text(
                              "vendor-page-745",
                              " · K2 Infragen — gas train items · ₹1,84,300 · delivered 4 days",
                            )}
                          </div>
                          <div
                            className={ui.className("vendor-page-746", "m")}
                            data-native-key="vendor-page-746"
                          >
                            {ui.text("vendor-page-747", "Aug-2026 · rated 5★")}
                          </div>
                        </div>
                      </div>
                      {ui.text("vendor-page-748", "\n          ")}
                      <div
                        className={ui.className("vendor-page-749", "tl")}
                        data-native-key="vendor-page-749"
                      >
                        <div
                          className={ui.className("vendor-page-750", "dot done")}
                          data-native-key="vendor-page-750"
                        ></div>
                        <div data-native-key="vendor-page-751">
                          <div
                            className={ui.className("vendor-page-752", "t")}
                            data-native-key="vendor-page-752"
                          >
                            <b data-native-key="vendor-page-753">
                              {ui.text("vendor-page-754", "PO-2026-021")}
                            </b>
                            {ui.text(
                              "vendor-page-755",
                              " · Tripura Bio-Tech — solenoid valve, filters · ₹62,900 · delivered 6 days (late by 1)",
                            )}
                          </div>
                          <div
                            className={ui.className("vendor-page-756", "m")}
                            data-native-key="vendor-page-756"
                          >
                            {ui.text("vendor-page-757", "Jun-2026 · rated 4★")}
                          </div>
                        </div>
                      </div>
                      {ui.text("vendor-page-758", "\n        ")}
                    </div>
                    {ui.text("vendor-page-759", "\n      ")}
                  </div>
                  {ui.text("vendor-page-760", "\n      ")}
                  <div
                    className={ui.className("vendor-page-761", "card notes v11box")}
                    data-native-key="vendor-page-761"
                  >
                    <h3
                      className={ui.className("vendor-page-762", "v11h")}
                      aria-expanded={"true"}
                      tabIndex={"0"}
                      data-native-key="vendor-page-762"
                      onClick={(event) => ui.fold("vendor-page-762", event)}
                    >
                      {ui.text("vendor-page-763", "Notes & risk")}
                      <span
                        className={ui.className("vendor-page-764", "mk")}
                        data-native-key="vendor-page-764"
                      >
                        {ui.text("vendor-page-765", "7")}
                      </span>
                      <button
                        type={"button"}
                        className={ui.className("vendor-page-766", "v11chev")}
                        aria-label={"Fold or open this box"}
                        tabIndex={"-1"}
                        data-native-key="vendor-page-766"
                        onClick={(event) => ui.activate("vendor-page-766", event)}
                      ></button>
                    </h3>
                    <div
                      className={ui.className("vendor-page-767", "v4notes")}
                      data-native-key="vendor-page-767"
                    ></div>
                    <textarea
                      placeholder={"Write a note for the team…"}
                      data-native-key="vendor-page-768"
                      value={ui.value(
                        "vendor-page-768",
                        "Reliable for Madas / Dungs items; keep as primary for gas-train spares. Ask for renewed OEM authorisation before Dec. Do not use for site work.",
                      )}
                      onChange={(event) => ui.change("vendor-page-768", event.target.value, event)}
                    ></textarea>
                    <div
                      className={ui.className("vendor-page-769", "mrow")}
                      style={{ marginTop: "8px" }}
                      data-native-key="vendor-page-769"
                    >
                      <span
                        className={ui.className("vendor-page-770", "muted")}
                        style={{ fontSize: "11px" }}
                        data-native-key="vendor-page-770"
                      >
                        {ui.text("vendor-page-771", "Status changes: Active since Mar-2024 · no holds")}
                      </span>
                      <button
                        className={ui.className("vendor-page-772", "btn sm")}
                        type={"button"}
                        data-native-key="vendor-page-772"
                        onClick={(event) => ui.activate("vendor-page-772", event)}
                      >
                        {ui.text("vendor-page-773", "Add note")}
                      </button>
                    </div>
                  </div>
                  {ui.text("vendor-page-774", "\n    ")}
                </div>
                {ui.text("vendor-page-775", "\n  ")}
              </div>
              {ui.text("vendor-page-776", "\n")}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
