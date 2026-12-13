// Native JSX migrated from the supplied Grid design. No HTML parser or runtime scripts.
export default function VendorFormScreen({ ui }) {
  return (
    <div className="native-document native-outer" data-native-screen="vendor-form">
      <section
        className={ui.className("vendor-form-1", "mockup-section active")}
        id={"vendor-form"}
        data-native-key="vendor-form-1"
      >
        <div className={ui.className("vendor-form-2", "app-shell")} data-native-key="vendor-form-2">
          <aside className={ui.className("vendor-form-3", "app-side")} data-native-key="vendor-form-3">
            {ui.text("vendor-form-4", "\n  ")}
            <a
              className={ui.className("vendor-form-5", "brand")}
              href={"#overview"}
              title={"Back to the overview"}
              data-native-key="vendor-form-5"
              onClick={(event) => ui.activate("vendor-form-5", event)}
            >
              <span
                className={ui.className("vendor-form-6", "brand-logo")}
                role={"img"}
                aria-label={"Clear Energy"}
                data-native-key="vendor-form-6"
                onClick={(event) => ui.activate("vendor-form-6", event)}
              ></span>
            </a>
            {ui.text("vendor-form-7", "\n  ")}
            <nav className={ui.className("vendor-form-8", "app-nav")} data-native-key="vendor-form-8">
              {ui.text("vendor-form-9", "\n    ")}
              <div className={ui.className("vendor-form-10", "nav-group")} data-native-key="vendor-form-10">
                <a
                  className={ui.className("vendor-form-11", "nav-item")}
                  href={"#today"}
                  data-v4tab={"today"}
                  title={"Opens web tab 21 · Today"}
                  data-native-key="vendor-form-11"
                  onClick={(event) => ui.activate("vendor-form-11", event)}
                >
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
                    data-native-key="vendor-form-12"
                  >
                    <circle cx={"12"} cy={"12"} r={"10"} data-native-key="vendor-form-13"></circle>
                    <path d={"M12 6v6l4 2"} data-native-key="vendor-form-14"></path>
                  </svg>
                  {ui.text("vendor-form-15", "Today ")}
                  <span
                    className={ui.className("vendor-form-16", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="vendor-form-16"
                  >
                    {ui.text("vendor-form-17", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("vendor-form-18", "nav-item")}
                  href={"#dashboard"}
                  data-v4tab={"dashboard"}
                  title={"Opens web tab 22 · Dashboard"}
                  data-native-key="vendor-form-18"
                  onClick={(event) => ui.activate("vendor-form-18", event)}
                >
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
                    data-native-key="vendor-form-19"
                  >
                    <rect x={"3"} y={"3"} width={"7"} height={"7"} data-native-key="vendor-form-20"></rect>
                    <rect x={"14"} y={"3"} width={"7"} height={"7"} data-native-key="vendor-form-21"></rect>
                    <rect x={"3"} y={"14"} width={"7"} height={"7"} data-native-key="vendor-form-22"></rect>
                    <rect x={"14"} y={"14"} width={"7"} height={"7"} data-native-key="vendor-form-23"></rect>
                  </svg>
                  {ui.text("vendor-form-24", "Dashboard ")}
                  <span
                    className={ui.className("vendor-form-25", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="vendor-form-25"
                  >
                    {ui.text("vendor-form-26", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("vendor-form-27", "nav-item")}
                  href={"#task-filters"}
                  data-v4tab={"task-filters"}
                  title={"Opens web tab 15 · Task filters"}
                  data-native-key="vendor-form-27"
                  onClick={(event) => ui.activate("vendor-form-27", event)}
                >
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
                    data-native-key="vendor-form-28"
                  >
                    <rect
                      x={"3"}
                      y={"3"}
                      width={"18"}
                      height={"18"}
                      rx={"2"}
                      data-native-key="vendor-form-29"
                    ></rect>
                    <path d={"M9 11l2 2 4-4"} data-native-key="vendor-form-30"></path>
                  </svg>
                  {ui.text("vendor-form-31", "Tasks")}
                  <span
                    className={ui.className("vendor-form-32", "cnt")}
                    data-v6cnt={"task-filters"}
                    data-native-key="vendor-form-32"
                    onClick={(event) => ui.activate("vendor-form-32", event)}
                  >
                    {ui.text("vendor-form-33", "11")}
                  </span>
                </a>
                <a
                  className={ui.className("vendor-form-34", "nav-item")}
                  href={"#leads"}
                  data-v4tab={"leads"}
                  title={"Opens web tab 1 · Leads grid"}
                  data-native-key="vendor-form-34"
                  onClick={(event) => ui.activate("vendor-form-34", event)}
                >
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
                    data-native-key="vendor-form-35"
                  >
                    <path d={"M3 3v18h18M7 14l4-4 4 4 5-5"} data-native-key="vendor-form-36"></path>
                  </svg>
                  {ui.text("vendor-form-37", "Leads")}
                  <span
                    className={ui.className("vendor-form-38", "cnt")}
                    data-v6cnt={"leads"}
                    data-native-key="vendor-form-38"
                    onClick={(event) => ui.activate("vendor-form-38", event)}
                  >
                    {ui.text("vendor-form-39", "26")}
                  </span>
                </a>
                <a
                  className={ui.className("vendor-form-40", "nav-item active")}
                  href={"#vendors"}
                  data-v4tab={"vendors"}
                  title={"Opens web tab 4 · Vendors"}
                  data-native-key="vendor-form-40"
                  onClick={(event) => ui.activate("vendor-form-40", event)}
                >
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
                    data-native-key="vendor-form-41"
                  >
                    <path d={"M3 7h11v8H3zM14 10h4l3 3v2h-7z"} data-native-key="vendor-form-42"></path>
                    <circle cx={"7"} cy={"17"} r={"2"} data-native-key="vendor-form-43"></circle>
                    <circle cx={"17"} cy={"17"} r={"2"} data-native-key="vendor-form-44"></circle>
                  </svg>
                  {ui.text("vendor-form-45", "Vendors")}
                  <span
                    className={ui.className("vendor-form-46", "cnt")}
                    data-v6cnt={"vendors"}
                    data-native-key="vendor-form-46"
                    onClick={(event) => ui.activate("vendor-form-46", event)}
                  >
                    {ui.text("vendor-form-47", "11")}
                  </span>
                </a>
                <a
                  className={ui.className("vendor-form-48", "nav-item")}
                  href={"#inventory"}
                  data-v4tab={"inventory"}
                  title={"Opens web tab 24 · Inventory"}
                  data-native-key="vendor-form-48"
                  onClick={(event) => ui.activate("vendor-form-48", event)}
                >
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
                    data-native-key="vendor-form-49"
                  >
                    <path d={"M21 8l-9-5-9 5v8l9 5 9-5z"} data-native-key="vendor-form-50"></path>
                    <path d={"M3 8l9 5 9-5M12 13v8"} data-native-key="vendor-form-51"></path>
                  </svg>
                  {ui.text("vendor-form-52", "Inventory ")}
                  <span
                    className={ui.className("vendor-form-53", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="vendor-form-53"
                  >
                    {ui.text("vendor-form-54", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("vendor-form-55", "nav-item")}
                  href={"#people"}
                  data-v4tab={"people"}
                  title={"Opens web tab 23 · People"}
                  data-native-key="vendor-form-55"
                  onClick={(event) => ui.activate("vendor-form-55", event)}
                >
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
                    data-native-key="vendor-form-56"
                  >
                    <circle cx={"9"} cy={"7"} r={"4"} data-native-key="vendor-form-57"></circle>
                    <path
                      d={"M2 21v-2a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v2"}
                      data-native-key="vendor-form-58"
                    ></path>
                  </svg>
                  {ui.text("vendor-form-59", "People ")}
                  <span
                    className={ui.className("vendor-form-60", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="vendor-form-60"
                  >
                    {ui.text("vendor-form-61", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("vendor-form-62", "nav-item")}
                  href={"#leave-appeals"}
                  data-v4tab={"leave-appeals"}
                  title={"Opens web tab 18 · Leave appeals"}
                  data-native-key="vendor-form-62"
                  onClick={(event) => ui.activate("vendor-form-62", event)}
                >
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
                    data-native-key="vendor-form-63"
                  >
                    <rect
                      x={"3"}
                      y={"5"}
                      width={"18"}
                      height={"16"}
                      rx={"2"}
                      data-native-key="vendor-form-64"
                    ></rect>
                    <path d={"M3 10h18M8 3v4M16 3v4M9 15l2 2 4-4"} data-native-key="vendor-form-65"></path>
                  </svg>
                  {ui.text("vendor-form-66", "Leave ")}
                  <span
                    className={ui.className("vendor-form-67", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="vendor-form-67"
                  >
                    {ui.text("vendor-form-68", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("vendor-form-69", "nav-item")}
                  href={"#field-activity"}
                  data-v4tab={"field-activity"}
                  title={"Opens tab 13 · Field Activity"}
                  data-native-key="vendor-form-69"
                  onClick={(event) => ui.activate("vendor-form-69", event)}
                >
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
                    data-native-key="vendor-form-70"
                  >
                    <circle cx={"12"} cy={"10"} r={"3"} data-native-key="vendor-form-71"></circle>
                    <path
                      d={"M12 2a8 8 0 0 0-8 8c0 6 8 12 8 12s8-6 8-12a8 8 0 0 0-8-8z"}
                      data-native-key="vendor-form-72"
                    ></path>
                  </svg>
                  {ui.text("vendor-form-73", "Field Activity")}
                </a>
                <a
                  className={ui.className("vendor-form-74", "nav-item")}
                  href={"#announcements"}
                  data-v4tab={"announcements"}
                  title={"Opens web tab 19 · Announcements"}
                  data-native-key="vendor-form-74"
                  onClick={(event) => ui.activate("vendor-form-74", event)}
                >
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
                    data-native-key="vendor-form-75"
                  >
                    <path
                      d={
                        "M3 11v2a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1zM15 8.5a5 5 0 0 1 0 7M18 6a8.5 8.5 0 0 1 0 12"
                      }
                      data-native-key="vendor-form-76"
                    ></path>
                  </svg>
                  {ui.text("vendor-form-77", "Announcements ")}
                  <span
                    className={ui.className("vendor-form-78", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="vendor-form-78"
                  >
                    {ui.text("vendor-form-79", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("vendor-form-80", "nav-item")}
                  href={"#reports"}
                  data-v4tab={"reports"}
                  title={"Opens web tab 10 · Reports & analytics"}
                  data-native-key="vendor-form-80"
                  onClick={(event) => ui.activate("vendor-form-80", event)}
                >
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
                    data-native-key="vendor-form-81"
                  >
                    <path d={"M3 3v18h18"} data-native-key="vendor-form-82"></path>
                    <rect x={"7"} y={"13"} width={"3"} height={"5"} data-native-key="vendor-form-83"></rect>
                    <rect x={"12"} y={"9"} width={"3"} height={"9"} data-native-key="vendor-form-84"></rect>
                    <rect x={"17"} y={"6"} width={"3"} height={"12"} data-native-key="vendor-form-85"></rect>
                  </svg>
                  {ui.text("vendor-form-86", "Reports")}
                </a>
              </div>
              {ui.text("vendor-form-87", "\n    ")}
              <div className={ui.className("vendor-form-88", "nav-group")} data-native-key="vendor-form-88">
                <h6 data-native-key="vendor-form-89">{ui.text("vendor-form-90", "Admin")}</h6>
                <a
                  className={ui.className("vendor-form-91", "nav-item")}
                  href={"#priority"}
                  data-v4tab={"priority"}
                  title={"Opens web tab 9 · Priority parameters"}
                  data-native-key="vendor-form-91"
                  onClick={(event) => ui.activate("vendor-form-91", event)}
                >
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
                    data-native-key="vendor-form-92"
                  >
                    <path
                      d={"M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"}
                      data-native-key="vendor-form-93"
                    ></path>
                  </svg>
                  {ui.text("vendor-form-94", "Priority parameters")}
                </a>
                <a
                  className={ui.className("vendor-form-95", "nav-item")}
                  href={"#masters"}
                  data-v4tab={"masters"}
                  title={"Opens web tab 11 · Masters"}
                  data-native-key="vendor-form-95"
                  onClick={(event) => ui.activate("vendor-form-95", event)}
                >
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
                    data-native-key="vendor-form-96"
                  >
                    <ellipse cx={"12"} cy={"5"} rx={"8"} ry={"3"} data-native-key="vendor-form-97"></ellipse>
                    <path
                      d={"M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"}
                      data-native-key="vendor-form-98"
                    ></path>
                  </svg>
                  {ui.text("vendor-form-99", "Masters")}
                  <span
                    className={ui.className("vendor-form-100", "cnt v10cnt")}
                    title={"2 new items waiting for approval"}
                    data-native-key="vendor-form-100"
                  >
                    {ui.text("vendor-form-101", "2")}
                  </span>
                </a>
                <a
                  className={ui.className("vendor-form-102", "nav-item")}
                  href={"#reporting-timings"}
                  data-v4tab={"reporting-timings:roles"}
                  title={"Opens web tab 20 · Settings › Roles & permissions"}
                  data-native-key="vendor-form-102"
                  onClick={(event) => ui.activate("vendor-form-102", event)}
                >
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
                    data-native-key="vendor-form-103"
                  >
                    <path
                      d={"M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"}
                      data-native-key="vendor-form-104"
                    ></path>
                    <path d={"M9 12l2 2 4-4"} data-native-key="vendor-form-105"></path>
                  </svg>
                  {ui.text("vendor-form-106", "Users & permissions")}
                </a>
                <a
                  className={ui.className("vendor-form-107", "nav-item")}
                  href={"#reporting-timings"}
                  data-v4tab={"reporting-timings:offices"}
                  title={"Opens web tab 20 · Settings › Offices"}
                  data-native-key="vendor-form-107"
                  onClick={(event) => ui.activate("vendor-form-107", event)}
                >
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
                    data-native-key="vendor-form-108"
                  >
                    <path
                      d={"M4 21V5l8-3v19M12 8h8v13M2 21h20M8 9h.01M8 13h.01M8 17h.01M16 12h.01M16 16h.01"}
                      data-native-key="vendor-form-109"
                    ></path>
                  </svg>
                  {ui.text("vendor-form-110", "Offices")}
                </a>
                <a
                  className={ui.className("vendor-form-111", "nav-item")}
                  href={"#system-activity"}
                  data-v4tab={"system-activity"}
                  title={"Opens web tab 14 · System Activity"}
                  data-native-key="vendor-form-111"
                  onClick={(event) => ui.activate("vendor-form-111", event)}
                >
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
                    data-native-key="vendor-form-112"
                  >
                    <path d={"M3 12h4l3-8 4 16 3-8h4"} data-native-key="vendor-form-113"></path>
                  </svg>
                  {ui.text("vendor-form-114", "System activity ")}
                  <span
                    className={ui.className("vendor-form-115", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="vendor-form-115"
                  >
                    {ui.text("vendor-form-116", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("vendor-form-117", "nav-item")}
                  href={"#reporting-timings"}
                  data-v4tab={"reporting-timings:timings"}
                  title={"Opens web tab 20 · Settings › Reporting timings"}
                  data-native-key="vendor-form-117"
                  onClick={(event) => ui.activate("vendor-form-117", event)}
                >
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
                    data-native-key="vendor-form-118"
                  >
                    <circle cx={"12"} cy={"13"} r={"8"} data-native-key="vendor-form-119"></circle>
                    <path d={"M12 9v4l2 2M10 2h4"} data-native-key="vendor-form-120"></path>
                  </svg>
                  {ui.text("vendor-form-121", "Reporting timings ")}
                  <span
                    className={ui.className("vendor-form-122", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="vendor-form-122"
                  >
                    {ui.text("vendor-form-123", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("vendor-form-124", "nav-item")}
                  href={"#reporting-timings"}
                  data-v4tab={"reporting-timings:general"}
                  title={"Opens web tab 20 · Settings › General"}
                  data-native-key="vendor-form-124"
                  onClick={(event) => ui.activate("vendor-form-124", event)}
                >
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
                    data-native-key="vendor-form-125"
                  >
                    <circle cx={"12"} cy={"12"} r={"3"} data-native-key="vendor-form-126"></circle>
                    <path
                      d={
                        "M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1 7 17M17 7l2.1-2.1"
                      }
                      data-native-key="vendor-form-127"
                    ></path>
                  </svg>
                  {ui.text("vendor-form-128", "Settings")}
                </a>
                <a
                  className={ui.className("vendor-form-129", "nav-item")}
                  href={"#task-filters"}
                  data-v4tab={"task-filters:trash"}
                  title={"Opens web tab 15 · Admin › Trash"}
                  data-native-key="vendor-form-129"
                  onClick={(event) => ui.activate("vendor-form-129", event)}
                >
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
                    data-native-key="vendor-form-130"
                  >
                    <path
                      d={"M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14M10 11v6M14 11v6"}
                      data-native-key="vendor-form-131"
                    ></path>
                  </svg>
                  {ui.text("vendor-form-132", "Trash ")}
                  <span
                    className={ui.className("vendor-form-133", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="vendor-form-133"
                  >
                    {ui.text("vendor-form-134", "new")}
                  </span>
                </a>
              </div>
              {ui.text("vendor-form-135", "\n  ")}
            </nav>
            {ui.text("vendor-form-136", "\n  ")}
            <div
              className={ui.className("vendor-form-137", "side-foot v5me")}
              role={"button"}
              tabIndex={"0"}
              aria-haspopup={"menu"}
              title={"Account · profile, help, sign out"}
              data-native-key="vendor-form-137"
              onClick={(event) => ui.account(event)}
            >
              <div className={ui.className("vendor-form-138", "avatar")} data-native-key="vendor-form-138">
                {ui.identity("initials")}
              </div>
              <div data-native-key="vendor-form-140">
                <div className={ui.className("vendor-form-141", "ws-name")} data-native-key="vendor-form-141">
                  {ui.identity("name")}
                </div>
                <div className={ui.className("vendor-form-143", "ws-meta")} data-native-key="vendor-form-143">
                  {ui.identity("meta")}
                </div>
              </div>
            </div>
            {ui.text("vendor-form-145", "\n")}
          </aside>
          <div className={ui.className("vendor-form-146", "app-main")} data-native-key="vendor-form-146">
            <div className={ui.className("vendor-form-147", "topbar")} data-native-key="vendor-form-147">
              <div data-native-key="vendor-form-148">
                <div className={ui.className("vendor-form-149", "crumb")} data-native-key="vendor-form-149">
                  <a
                    href={"#today"}
                    className={ui.className("vendor-form-150", "v7cl")}
                    data-native-key="vendor-form-150"
                    onClick={(event) => ui.activate("vendor-form-150", event)}
                  >
                    {ui.text("vendor-form-151", "Workspace")}
                  </a>
                  {ui.text("vendor-form-152", " ")}
                  <i className={ui.className("vendor-form-153", "v7cs")} data-native-key="vendor-form-153">
                    {ui.text("vendor-form-154", "›")}
                  </i>
                  {ui.text("vendor-form-155", " ")}
                  <a
                    href={"#vendors"}
                    className={ui.className("vendor-form-156", "v7cl")}
                    data-native-key="vendor-form-156"
                    onClick={(event) => ui.activate("vendor-form-156", event)}
                  >
                    {ui.text("vendor-form-157", "Vendors")}
                  </a>
                  {ui.text("vendor-form-158", " ")}
                  <i className={ui.className("vendor-form-159", "v7cs")} data-native-key="vendor-form-159">
                    {ui.text("vendor-form-160", "›")}
                  </i>
                  {ui.text("vendor-form-161", " ")}
                  <b data-native-key="vendor-form-162">{ui.text("vendor-form-163", "New")}</b>
                </div>
                <h1 data-native-key="vendor-form-164">{ui.heading("vendor-form-165", "New vendor")}</h1>
              </div>
              <div
                className={ui.className("vendor-form-166", "cmdk")}
                role={"button"}
                tabIndex={"0"}
                title={"Search · ⌘K"}
                data-native-key="vendor-form-166"
                onClick={(event) => ui.activate("vendor-form-166", event)}
              >
                <svg
                  width={"16"}
                  height={"16"}
                  viewBox={"0 0 24 24"}
                  fill={"none"}
                  stroke={"currentColor"}
                  strokeWidth={"1.8"}
                  strokeLinecap={"round"}
                  strokeLinejoin={"round"}
                  data-native-key="vendor-form-167"
                >
                  <circle cx={"11"} cy={"11"} r={"7"} data-native-key="vendor-form-168"></circle>
                  <path d={"M20 20l-3.5-3.5"} data-native-key="vendor-form-169"></path>
                </svg>
                {ui.text("vendor-form-170", " Search leads, tasks, vendors… ")}
                <kbd data-native-key="vendor-form-171">{ui.text("vendor-form-172", "⌘K")}</kbd>
              </div>
            </div>
            {ui.text("vendor-form-173", "\n")}
            <div className={ui.className("vendor-form-174", "content")} data-native-key="vendor-form-174">
              <div
                className={ui.className("vendor-form-175", "form-layout")}
                data-native-key="vendor-form-175"
              >
                {ui.text("vendor-form-176", "\n  ")}
                <div className={ui.className("vendor-form-177", "stack")} data-native-key="vendor-form-177">
                  {ui.text("vendor-form-178", "\n    ")}
                  <div
                    className={ui.className("vendor-form-179", "card v11box")}
                    data-native-key="vendor-form-179"
                  >
                    <h3
                      className={ui.className("vendor-form-180", "v11h")}
                      aria-expanded={"true"}
                      tabIndex={"0"}
                      data-native-key="vendor-form-180"
                      onClick={(event) => ui.fold("vendor-form-180", event)}
                    >
                      {ui.text("vendor-form-181", "Vendor ")}
                      <small data-native-key="vendor-form-182">
                        {ui.text("vendor-form-183", "registration")}
                      </small>
                      <button
                        type={"button"}
                        className={ui.className("vendor-form-184", "v11chev")}
                        aria-label={"Fold or open this box"}
                        tabIndex={"-1"}
                        data-native-key="vendor-form-184"
                        onClick={(event) => ui.activate("vendor-form-184", event)}
                      ></button>
                    </h3>
                    <div
                      className={ui.className("vendor-form-185", "grid2")}
                      data-native-key="vendor-form-185"
                    >
                      {ui.text("vendor-form-186", "\n      ")}
                      <div
                        className={ui.className("vendor-form-187", "field wide")}
                        data-native-key="vendor-form-187"
                      >
                        <label data-native-key="vendor-form-188">
                          {ui.text("vendor-form-189", "Vendor name ")}
                          <span
                            className={ui.className("vendor-form-190", "req")}
                            data-native-key="vendor-form-190"
                          >
                            {ui.text("vendor-form-191", "*")}
                          </span>
                        </label>
                        <input
                          className={ui.className("vendor-form-192", "input")}
                          placeholder={"Legal name as on GST certificate"}
                          data-native-key="vendor-form-192"
                          value={ui.value("vendor-form-192", "")}
                          onChange={(event) => ui.change("vendor-form-192", event.target.value, event)}
                        />
                      </div>
                      {ui.text("vendor-form-193", "\n      ")}
                      <div
                        className={ui.className("vendor-form-194", "field")}
                        data-native-key="vendor-form-194"
                      >
                        <label data-native-key="vendor-form-195">
                          {ui.text("vendor-form-196", "Category (BOQ head) ")}
                          <span
                            className={ui.className("vendor-form-197", "req")}
                            data-native-key="vendor-form-197"
                          >
                            {ui.text("vendor-form-198", "*")}
                          </span>
                        </label>
                        <select
                          className={ui.className("vendor-form-199", "select")}
                          data-native-key="vendor-form-199"
                          value={ui.value("vendor-form-199", "Pipeline & fittings")}
                          onChange={(event) => ui.change("vendor-form-199", event.target.value, event)}
                        >
                          <option data-native-key="vendor-form-200">
                            {ui.text("vendor-form-201", "Burner")}
                          </option>
                          <option data-native-key="vendor-form-202">
                            {ui.text("vendor-form-203", "Vaporiser")}
                          </option>
                          <option data-native-key="vendor-form-204">
                            {ui.text("vendor-form-205", "Cylinder manifold / LOT")}
                          </option>
                          <option data-native-key="vendor-form-206">
                            {ui.text("vendor-form-207", "Gas detection")}
                          </option>
                          <option data-native-key="vendor-form-208">
                            {ui.text("vendor-form-209", "Fire protection")}
                          </option>
                          <option data-native-key="vendor-form-210">
                            {ui.text("vendor-form-211", "Pipeline & fittings")}
                          </option>
                          <option data-native-key="vendor-form-212">
                            {ui.text("vendor-form-213", "Valves & instrumentation")}
                          </option>
                          <option data-native-key="vendor-form-214">
                            {ui.text("vendor-form-215", "Civil & shed")}
                          </option>
                          <option data-native-key="vendor-form-216">
                            {ui.text("vendor-form-217", "Electrical & cabling")}
                          </option>
                          <option data-native-key="vendor-form-218">
                            {ui.text("vendor-form-219", "Installation contractor")}
                          </option>
                          <option data-native-key="vendor-form-220">
                            {ui.text("vendor-form-221", "Scissor lift / equipment")}
                          </option>
                          <option data-native-key="vendor-form-222">
                            {ui.text("vendor-form-223", "Transport")}
                          </option>
                          <option data-native-key="vendor-form-224">
                            {ui.text("vendor-form-225", "PESO / consultant")}
                          </option>
                          <option data-native-key="vendor-form-226">
                            {ui.text("vendor-form-227", "Other")}
                          </option>
                          <option data-native-key="vendor-form-228">
                            {ui.text("vendor-form-229", "Gas trains & controls")}
                          </option>
                          <option data-native-key="vendor-form-230">
                            {ui.text("vendor-form-231", "Filters & strainers")}
                          </option>
                          <option data-native-key="vendor-form-232">
                            {ui.text("vendor-form-233", "Regulators")}
                          </option>
                          <option data-native-key="vendor-form-234">
                            {ui.text("vendor-form-235", "Transport & logistics")}
                          </option>
                          <option data-native-key="vendor-form-236">
                            {ui.text("vendor-form-237", "PESO / statutory consultant")}
                          </option>
                          <option data-native-key="vendor-form-238">
                            {ui.text("vendor-form-239", "Other (type it below)")}
                          </option>
                        </select>
                        <input
                          className={ui.className("vendor-form-240", "input v8other")}
                          placeholder={"Type the new category (BOQ head)"}
                          hidden={true}
                          style={{ marginTop: "6px" }}
                          data-native-key="vendor-form-240"
                          value={ui.value("vendor-form-240", "")}
                          onChange={(event) => ui.change("vendor-form-240", event.target.value, event)}
                        />
                      </div>
                      {ui.text("vendor-form-241", "\n      ")}
                      <div
                        className={ui.className("vendor-form-242", "field")}
                        data-native-key="vendor-form-242"
                      >
                        <label data-native-key="vendor-form-243">
                          {ui.text("vendor-form-244", "Vendor type")}
                        </label>
                        <select
                          className={ui.className("vendor-form-245", "select")}
                          data-native-key="vendor-form-245"
                          value={ui.value("vendor-form-245", "Manufacturer / OEM")}
                          onChange={(event) => ui.change("vendor-form-245", event.target.value, event)}
                        >
                          <option data-native-key="vendor-form-246">
                            {ui.text("vendor-form-247", "Manufacturer / OEM")}
                          </option>
                          <option data-native-key="vendor-form-248">
                            {ui.text("vendor-form-249", "Dealer / stockist")}
                          </option>
                          <option data-native-key="vendor-form-250">
                            {ui.text("vendor-form-251", "Contractor")}
                          </option>
                          <option data-native-key="vendor-form-252">
                            {ui.text("vendor-form-253", "Service provider")}
                          </option>
                          <option data-native-key="vendor-form-254">
                            {ui.text("vendor-form-255", "Other (type it below)")}
                          </option>
                        </select>
                        <input
                          className={ui.className("vendor-form-256", "input v8other")}
                          placeholder={"Type the vendor type — e.g. Transporter, Consultant, Testing lab"}
                          hidden={true}
                          style={{ marginTop: "6px" }}
                          data-native-key="vendor-form-256"
                          value={ui.value("vendor-form-256", "")}
                          onChange={(event) => ui.change("vendor-form-256", event.target.value, event)}
                        />
                      </div>
                      {ui.text("vendor-form-257", "\n      ")}
                      <div
                        className={ui.className("vendor-form-258", "field")}
                        data-native-key="vendor-form-258"
                      >
                        <label data-native-key="vendor-form-259">{ui.text("vendor-form-260", "GSTIN")}</label>
                        <input
                          className={ui.className("vendor-form-261", "input mono")}
                          placeholder={"36AAAAA0000A1Z5"}
                          data-native-key="vendor-form-261"
                          value={ui.value("vendor-form-261", "")}
                          onChange={(event) => ui.change("vendor-form-261", event.target.value, event)}
                        />
                      </div>
                      {ui.text("vendor-form-262", "\n      ")}
                      <div
                        className={ui.className("vendor-form-263", "field")}
                        data-native-key="vendor-form-263"
                      >
                        <label data-native-key="vendor-form-264">{ui.text("vendor-form-265", "PAN")}</label>
                        <input
                          className={ui.className("vendor-form-266", "input mono")}
                          placeholder={"AAAAA0000A"}
                          data-native-key="vendor-form-266"
                          value={ui.value("vendor-form-266", "")}
                          onChange={(event) => ui.change("vendor-form-266", event.target.value, event)}
                        />
                      </div>
                      {ui.text("vendor-form-267", "\n      ")}
                      <div
                        className={ui.className("vendor-form-268", "field")}
                        data-native-key="vendor-form-268"
                      >
                        <label data-native-key="vendor-form-269">
                          {ui.text("vendor-form-270", "MSME / Udyam no.")}
                        </label>
                        <input
                          className={ui.className("vendor-form-271", "input mono")}
                          placeholder={"UDYAM-TS-00-0000000"}
                          data-native-key="vendor-form-271"
                          value={ui.value("vendor-form-271", "")}
                          onChange={(event) => ui.change("vendor-form-271", event.target.value, event)}
                        />
                      </div>
                      {ui.text("vendor-form-272", "\n      ")}
                      <div
                        className={ui.className("vendor-form-273", "field")}
                        data-native-key="vendor-form-273"
                      >
                        <label data-native-key="vendor-form-274">
                          {ui.text("vendor-form-275", "PESO / statutory approvals held")}
                        </label>
                        <input
                          className={ui.className("vendor-form-276", "input")}
                          placeholder={"e.g. PESO approved fabricator, IS 6044 installer"}
                          data-native-key="vendor-form-276"
                          value={ui.value("vendor-form-276", "")}
                          onChange={(event) => ui.change("vendor-form-276", event.target.value, event)}
                        />
                      </div>
                      {ui.text("vendor-form-277", "\n      ")}
                      <div
                        className={ui.className("vendor-form-278", "field")}
                        data-native-key="vendor-form-278"
                      >
                        <label data-native-key="vendor-form-279">
                          {ui.text("vendor-form-280", "Year established")}
                        </label>
                        <input
                          className={ui.className("vendor-form-281", "input mono")}
                          placeholder={"e.g. 2009"}
                          data-native-key="vendor-form-281"
                          value={ui.value("vendor-form-281", "")}
                          onChange={(event) => ui.change("vendor-form-281", event.target.value, event)}
                        />
                      </div>
                      {ui.text("vendor-form-282", "\n      ")}
                      <div
                        className={ui.className("vendor-form-283", "field")}
                        data-native-key="vendor-form-283"
                      >
                        <label data-native-key="vendor-form-284">
                          {ui.text("vendor-form-285", "Brands / OEM authorisation")}
                        </label>
                        <input
                          className={ui.className("vendor-form-286", "input")}
                          placeholder={"e.g. Madas, Dungs — attach authorisation letter"}
                          data-native-key="vendor-form-286"
                          value={ui.value("vendor-form-286", "")}
                          onChange={(event) => ui.change("vendor-form-286", event.target.value, event)}
                        />
                      </div>
                      {ui.text("vendor-form-287", "\n      ")}
                      <div
                        className={ui.className("vendor-form-288", "field")}
                        data-native-key="vendor-form-288"
                      >
                        <label data-native-key="vendor-form-289">
                          {ui.text("vendor-form-290", "Delivery area")}
                        </label>
                        <input
                          className={ui.className("vendor-form-291", "input")}
                          placeholder={"e.g. Pan-India · Hyderabad ex-stock"}
                          data-native-key="vendor-form-291"
                          value={ui.value("vendor-form-291", "")}
                          onChange={(event) => ui.change("vendor-form-291", event.target.value, event)}
                        />
                      </div>
                      {ui.text("vendor-form-292", "\n      ")}
                      <div
                        className={ui.className("vendor-form-293", "field wide")}
                        data-native-key="vendor-form-293"
                      >
                        <label data-native-key="vendor-form-294">
                          {ui.text("vendor-form-295", "Address")}
                        </label>
                        <input
                          className={ui.className("vendor-form-296", "input")}
                          placeholder={"Works / office address"}
                          data-native-key="vendor-form-296"
                          value={ui.value("vendor-form-296", "")}
                          onChange={(event) => ui.change("vendor-form-296", event.target.value, event)}
                        />
                      </div>
                      {ui.text("vendor-form-297", "\n      ")}
                      <div
                        className={ui.className("vendor-form-298", "field")}
                        data-native-key="vendor-form-298"
                      >
                        <label data-native-key="vendor-form-299">{ui.text("vendor-form-300", "City")}</label>
                        <input
                          className={ui.className("vendor-form-301", "input")}
                          data-native-key="vendor-form-301"
                          value={ui.value("vendor-form-301", "")}
                          onChange={(event) => ui.change("vendor-form-301", event.target.value, event)}
                        />
                      </div>
                      <div
                        className={ui.className("vendor-form-302", "field")}
                        data-native-key="vendor-form-302"
                      >
                        <label data-native-key="vendor-form-303">{ui.text("vendor-form-304", "State")}</label>
                        <input
                          className={ui.className("vendor-form-305", "input")}
                          data-native-key="vendor-form-305"
                          value={ui.value("vendor-form-305", "Telangana")}
                          onChange={(event) => ui.change("vendor-form-305", event.target.value, event)}
                        />
                      </div>
                      {ui.text("vendor-form-306", "\n    ")}
                    </div>
                  </div>
                  {ui.text("vendor-form-307", "\n    ")}
                  <div
                    className={ui.className("vendor-form-308", "card v11box")}
                    data-native-key="vendor-form-308"
                  >
                    <h3
                      className={ui.className("vendor-form-309", "v11h")}
                      aria-expanded={"true"}
                      tabIndex={"0"}
                      data-native-key="vendor-form-309"
                      onClick={(event) => ui.fold("vendor-form-309", event)}
                    >
                      {ui.text("vendor-form-310", "Contact")}
                      <button
                        type={"button"}
                        className={ui.className("vendor-form-311", "v11chev")}
                        aria-label={"Fold or open this box"}
                        tabIndex={"-1"}
                        data-native-key="vendor-form-311"
                        onClick={(event) => ui.activate("vendor-form-311", event)}
                      ></button>
                    </h3>
                    <div
                      className={ui.className("vendor-form-312", "grid3")}
                      data-native-key="vendor-form-312"
                    >
                      {ui.text("vendor-form-313", "\n      ")}
                      <div
                        className={ui.className("vendor-form-314", "field")}
                        data-native-key="vendor-form-314"
                      >
                        <label data-native-key="vendor-form-315">
                          {ui.text("vendor-form-316", "Contact person")}
                        </label>
                        <input
                          className={ui.className("vendor-form-317", "input")}
                          data-native-key="vendor-form-317"
                          value={ui.value("vendor-form-317", "")}
                          onChange={(event) => ui.change("vendor-form-317", event.target.value, event)}
                        />
                      </div>
                      <div
                        className={ui.className("vendor-form-318", "field")}
                        data-native-key="vendor-form-318"
                      >
                        <label data-native-key="vendor-form-319">
                          {ui.text("vendor-form-320", "Designation")}
                        </label>
                        <input
                          className={ui.className("vendor-form-321", "input")}
                          data-native-key="vendor-form-321"
                          value={ui.value("vendor-form-321", "")}
                          onChange={(event) => ui.change("vendor-form-321", event.target.value, event)}
                        />
                      </div>
                      <div
                        className={ui.className("vendor-form-322", "field")}
                        data-native-key="vendor-form-322"
                      >
                        <label data-native-key="vendor-form-323">
                          {ui.text("vendor-form-324", "Phone / Mobile")}
                        </label>
                        <input
                          className={ui.className("vendor-form-325", "input mono")}
                          placeholder={"+91"}
                          data-native-key="vendor-form-325"
                          value={ui.value("vendor-form-325", "")}
                          onChange={(event) => ui.change("vendor-form-325", event.target.value, event)}
                        />
                      </div>
                      {ui.text("vendor-form-326", "\n      ")}
                      <div
                        className={ui.className("vendor-form-327", "field")}
                        data-native-key="vendor-form-327"
                      >
                        <label data-native-key="vendor-form-328">{ui.text("vendor-form-329", "Email")}</label>
                        <input
                          className={ui.className("vendor-form-330", "input")}
                          data-native-key="vendor-form-330"
                          value={ui.value("vendor-form-330", "")}
                          onChange={(event) => ui.change("vendor-form-330", event.target.value, event)}
                        />
                      </div>
                      <div
                        className={ui.className("vendor-form-331", "field")}
                        data-native-key="vendor-form-331"
                      >
                        <label data-native-key="vendor-form-332">
                          {ui.text("vendor-form-333", "Alternate contact")}
                        </label>
                        <input
                          className={ui.className("vendor-form-334", "input")}
                          data-native-key="vendor-form-334"
                          value={ui.value("vendor-form-334", "")}
                          onChange={(event) => ui.change("vendor-form-334", event.target.value, event)}
                        />
                      </div>
                      <div
                        className={ui.className("vendor-form-335", "field")}
                        data-native-key="vendor-form-335"
                      >
                        <label data-native-key="vendor-form-336">
                          {ui.text("vendor-form-337", "Website")}
                        </label>
                        <input
                          className={ui.className("vendor-form-338", "input")}
                          data-native-key="vendor-form-338"
                          value={ui.value("vendor-form-338", "")}
                          onChange={(event) => ui.change("vendor-form-338", event.target.value, event)}
                        />
                      </div>
                      {ui.text("vendor-form-339", "\n    ")}
                    </div>
                  </div>
                  {ui.text("vendor-form-340", "\n    ")}
                  <div
                    className={ui.className("vendor-form-341", "card v11box")}
                    data-native-key="vendor-form-341"
                  >
                    <h3
                      className={ui.className("vendor-form-342", "v11h")}
                      aria-expanded={"true"}
                      tabIndex={"0"}
                      data-native-key="vendor-form-342"
                      onClick={(event) => ui.fold("vendor-form-342", event)}
                    >
                      {ui.text("vendor-form-343", "Supply & commercial")}
                      <button
                        type={"button"}
                        className={ui.className("vendor-form-344", "v11chev")}
                        aria-label={"Fold or open this box"}
                        tabIndex={"-1"}
                        data-native-key="vendor-form-344"
                        onClick={(event) => ui.activate("vendor-form-344", event)}
                      ></button>
                    </h3>
                    <div
                      className={ui.className("vendor-form-345", "grid3")}
                      data-native-key="vendor-form-345"
                    >
                      {ui.text("vendor-form-346", "\n      ")}
                      <div
                        className={ui.className("vendor-form-347", "field wide")}
                        style={{ gridColumn: "1/-1" }}
                        data-native-key="vendor-form-347"
                      >
                        <label data-native-key="vendor-form-348">
                          {ui.text("vendor-form-349", "Items / services supplied ")}
                          <span
                            className={ui.className("vendor-form-350", "muted")}
                            data-native-key="vendor-form-350"
                          >
                            {ui.text(
                              "vendor-form-351",
                              "— pick a Category, then a Sub-category, then tick the items",
                            )}
                          </span>
                          <span
                            className={ui.className("vendor-form-352", "mk")}
                            data-native-key="vendor-form-352"
                          >
                            {ui.text("vendor-form-353", "14")}
                          </span>
                        </label>
                        {ui.text("vendor-form-354", "\n        ")}
                        <div
                          className={ui.className("vendor-form-355", "pick")}
                          data-native-key="vendor-form-355"
                        >
                          <div
                            className={ui.className("vendor-form-356", "pk-top")}
                            data-native-key="vendor-form-356"
                          >
                            {ui.text("vendor-form-357", "\n            ")}
                            <div data-native-key="vendor-form-358">
                              <label
                                className={ui.className("vendor-form-359", "pk-l")}
                                data-native-key="vendor-form-359"
                              >
                                {ui.text("vendor-form-360", "Category")}
                              </label>
                              <select
                                className={ui.className("vendor-form-361", "select")}
                                id={"pkCat"}
                                data-native-key="vendor-form-361"
                                value={ui.value("vendor-form-361", "Cylinders & LPG")}
                                onChange={(event) => ui.change("vendor-form-361", event.target.value, event)}
                              >
                                <option data-native-key="vendor-form-362">
                                  {ui.text("vendor-form-363", "Cylinders & LPG (58 items)")}
                                </option>
                                <option data-native-key="vendor-form-364">
                                  {ui.text("vendor-form-365", "Vaporisers (34 items)")}
                                </option>
                                <option data-native-key="vendor-form-366">
                                  {ui.text("vendor-form-367", "Burners (57 items)")}
                                </option>
                                <option data-native-key="vendor-form-368">
                                  {ui.text("vendor-form-369", "Gas trains & controls (39 items)")}
                                </option>
                                <option data-native-key="vendor-form-370">
                                  {ui.text("vendor-form-371", "Manifolds & LOT (36 items)")}
                                </option>
                                <option data-native-key="vendor-form-372">
                                  {ui.text("vendor-form-373", "Filters & strainers (28 items)")}
                                </option>
                                <option data-native-key="vendor-form-374">
                                  {ui.text("vendor-form-375", "Regulators (25 items)")}
                                </option>
                                <option data-native-key="vendor-form-376">
                                  {ui.text("vendor-form-377", "Valves (71 items)")}
                                </option>
                                <option data-native-key="vendor-form-378">
                                  {ui.text("vendor-form-379", "Pipes & fittings (198 items)")}
                                </option>
                                <option data-native-key="vendor-form-380">
                                  {ui.text("vendor-form-381", "Gauges & instruments (35 items)")}
                                </option>
                                <option data-native-key="vendor-form-382">
                                  {ui.text("vendor-form-383", "Detection & safety (37 items)")}
                                </option>
                                <option data-native-key="vendor-form-384">
                                  {ui.text("vendor-form-385", "Electrical & cables (39 items)")}
                                </option>
                                <option data-native-key="vendor-form-386">
                                  {ui.text("vendor-form-387", "Boilers & heaters (6 items)")}
                                </option>
                                <option data-native-key="vendor-form-388">
                                  {ui.text("vendor-form-389", "Civil & fabrication (74 items)")}
                                </option>
                                <option data-native-key="vendor-form-390">
                                  {ui.text("vendor-form-391", "Services & labour (51 items)")}
                                </option>
                                <option data-native-key="vendor-form-392">
                                  {ui.text("vendor-form-393", "Adjustments (5 items)")}
                                </option>
                                <option data-native-key="vendor-form-394">
                                  {ui.text("vendor-form-395", "Other (134 items)")}
                                </option>
                              </select>
                            </div>
                            {ui.text("vendor-form-396", "\n            ")}
                            <div data-native-key="vendor-form-397">
                              <label
                                className={ui.className("vendor-form-398", "pk-l")}
                                data-native-key="vendor-form-398"
                              >
                                {ui.text("vendor-form-399", "Sub-category")}
                              </label>
                              <select
                                className={ui.className("vendor-form-400", "select")}
                                id={"pkSub"}
                                data-native-key="vendor-form-400"
                                value={ui.value("vendor-form-400", "0")}
                                onChange={(event) => ui.change("vendor-form-400", event.target.value, event)}
                              >
                                <option data-native-key="vendor-form-401">
                                  {ui.text(
                                    "vendor-form-402",
                                    "LPG cylinders (filled & empty, 2–47.5 kg, 425 kg) (19)",
                                  )}
                                </option>
                                <option data-native-key="vendor-form-403">
                                  {ui.text("vendor-form-404", "Bulk LPG, propane & industrial gases (4)")}
                                </option>
                                <option data-native-key="vendor-form-405">
                                  {ui.text("vendor-form-406", "Bulk storage, tanks & tankers (4)")}
                                </option>
                                <option data-native-key="vendor-form-407">
                                  {ui.text("vendor-form-408", "Hoses, adaptors & pipes (7)")}
                                </option>
                                <option data-native-key="vendor-form-409">
                                  {ui.text("vendor-form-410", "Pressure reducing stations (5)")}
                                </option>
                                <option data-native-key="vendor-form-411">
                                  {ui.text("vendor-form-412", "Liquid off-take & vaporiser units (5)")}
                                </option>
                                <option data-native-key="vendor-form-413">
                                  {ui.text("vendor-form-414", "Filtration & liquid trap (4)")}
                                </option>
                                <option data-native-key="vendor-form-415">
                                  {ui.text("vendor-form-416", "Cylinder handling (dock, stacker) (2)")}
                                </option>
                                <option data-native-key="vendor-form-417">
                                  {ui.text("vendor-form-418", "Deposits, recoveries & returns (8)")}
                                </option>
                              </select>
                            </div>
                            {ui.text("vendor-form-419", "\n            ")}
                            <div data-native-key="vendor-form-420">
                              <label
                                className={ui.className("vendor-form-421", "pk-l")}
                                data-native-key="vendor-form-421"
                              >
                                {ui.text("vendor-form-422", "Search item")}
                              </label>
                              <input
                                className={ui.className("vendor-form-423", "input")}
                                id={"pkQ"}
                                placeholder={"Search all 928 items by name…"}
                                data-native-key="vendor-form-423"
                                value={ui.value("vendor-form-423", "")}
                                onChange={(event) => ui.change("vendor-form-423", event.target.value, event)}
                              />
                            </div>
                            {ui.text("vendor-form-424", "\n          ")}
                          </div>
                          {ui.text("vendor-form-425", "\n          ")}
                          <div
                            className={ui.className("vendor-form-426", "pk-h")}
                            data-native-key="vendor-form-426"
                          >
                            <span
                              id={"pkItL"}
                              style={{
                                margin: "0",
                                fontWeight: "700",
                                letterSpacing: ".08em",
                                textTransform: "uppercase",
                                color: "var(--primary)",
                              }}
                              data-native-key="vendor-form-427"
                            >
                              {ui.text("vendor-form-428", "Items")}
                            </span>
                            <span id={"pkItN"} data-native-key="vendor-form-429">
                              {ui.text(
                                "vendor-form-430",
                                "19 in LPG cylinders (filled &amp; empty, 2–47.5 kg, 425 kg)",
                              )}
                            </span>
                          </div>
                          {ui.text("vendor-form-431", "\n          ")}
                          <ul id={"pkItems"} data-native-key="vendor-form-432">
                            <li
                              className={ui.className("vendor-form-433", "all it ")}
                              data-k={"Cylinders & LPG|LPG cylinders (filled & empty, 2–47.5 kg, 425 kg)|*"}
                              data-native-key="vendor-form-433"
                              onClick={(event) => ui.activate("vendor-form-433", event)}
                            >
                              <i data-native-key="vendor-form-434"></i>
                              <span data-native-key="vendor-form-435">
                                {ui.text("vendor-form-436", "All 19 items in this sub-category")}
                              </span>
                            </li>
                            <li
                              className={ui.className("vendor-form-437", "it ")}
                              data-k={
                                "Cylinders & LPG|LPG cylinders (filled & empty, 2–47.5 kg, 425 kg)|19 KG FILLED HP GAS RAZOR"
                              }
                              data-native-key="vendor-form-437"
                              onClick={(event) => ui.activate("vendor-form-437", event)}
                            >
                              <i data-native-key="vendor-form-438"></i>
                              <span data-native-key="vendor-form-439">
                                {ui.text("vendor-form-440", "19 KG FILLED HP GAS RAZOR")}
                              </span>
                            </li>
                            <li
                              className={ui.className("vendor-form-441", "it ")}
                              data-k={
                                "Cylinders & LPG|LPG cylinders (filled & empty, 2–47.5 kg, 425 kg)|19 Kg Flame Plus"
                              }
                              data-native-key="vendor-form-441"
                              onClick={(event) => ui.activate("vendor-form-441", event)}
                            >
                              <i data-native-key="vendor-form-442"></i>
                              <span data-native-key="vendor-form-443">
                                {ui.text("vendor-form-444", "19 Kg Flame Plus")}
                              </span>
                            </li>
                            <li
                              className={ui.className("vendor-form-445", "it ")}
                              data-k={
                                "Cylinders & LPG|LPG cylinders (filled & empty, 2–47.5 kg, 425 kg)|19Kg Empty HP Cylinder"
                              }
                              data-native-key="vendor-form-445"
                              onClick={(event) => ui.activate("vendor-form-445", event)}
                            >
                              <i data-native-key="vendor-form-446"></i>
                              <span data-native-key="vendor-form-447">
                                {ui.text("vendor-form-448", "19Kg Empty HP Cylinder")}
                              </span>
                            </li>
                            <li
                              className={ui.className("vendor-form-449", "it on")}
                              data-k={
                                "Cylinders & LPG|LPG cylinders (filled & empty, 2–47.5 kg, 425 kg)|19Kg LPG"
                              }
                              data-native-key="vendor-form-449"
                              onClick={(event) => ui.activate("vendor-form-449", event)}
                            >
                              <i data-native-key="vendor-form-450">{ui.text("vendor-form-451", "✓")}</i>
                              <span data-native-key="vendor-form-452">
                                {ui.text("vendor-form-453", "19Kg LPG")}
                              </span>
                            </li>
                            <li
                              className={ui.className("vendor-form-454", "it ")}
                              data-k={
                                "Cylinders & LPG|LPG cylinders (filled & empty, 2–47.5 kg, 425 kg)|2 KG  FTL FILLED"
                              }
                              data-native-key="vendor-form-454"
                              onClick={(event) => ui.activate("vendor-form-454", event)}
                            >
                              <i data-native-key="vendor-form-455"></i>
                              <span data-native-key="vendor-form-456">
                                {ui.text("vendor-form-457", "2 KG  FTL FILLED")}
                              </span>
                            </li>
                            <li
                              className={ui.className("vendor-form-458", "it ")}
                              data-k={
                                "Cylinders & LPG|LPG cylinders (filled & empty, 2–47.5 kg, 425 kg)|2 KG REFILL FILLED"
                              }
                              data-native-key="vendor-form-458"
                              onClick={(event) => ui.activate("vendor-form-458", event)}
                            >
                              <i data-native-key="vendor-form-459"></i>
                              <span data-native-key="vendor-form-460">
                                {ui.text("vendor-form-461", "2 KG REFILL FILLED")}
                              </span>
                            </li>
                            <li
                              className={ui.className("vendor-form-462", "it ")}
                              data-k={
                                "Cylinders & LPG|LPG cylinders (filled & empty, 2–47.5 kg, 425 kg)|2kg Filled LPG Cylinder"
                              }
                              data-native-key="vendor-form-462"
                              onClick={(event) => ui.activate("vendor-form-462", event)}
                            >
                              <i data-native-key="vendor-form-463"></i>
                              <span data-native-key="vendor-form-464">
                                {ui.text("vendor-form-465", "2kg Filled LPG Cylinder")}
                              </span>
                            </li>
                            <li
                              className={ui.className("vendor-form-466", "it ")}
                              data-k={
                                "Cylinders & LPG|LPG cylinders (filled & empty, 2–47.5 kg, 425 kg)|2Kg LPG Cylinder"
                              }
                              data-native-key="vendor-form-466"
                              onClick={(event) => ui.activate("vendor-form-466", event)}
                            >
                              <i data-native-key="vendor-form-467"></i>
                              <span data-native-key="vendor-form-468">
                                {ui.text("vendor-form-469", "2Kg LPG Cylinder")}
                              </span>
                            </li>
                            <li
                              className={ui.className("vendor-form-470", "it ")}
                              data-k={
                                "Cylinders & LPG|LPG cylinders (filled & empty, 2–47.5 kg, 425 kg)|35Kg LPG Cylinder"
                              }
                              data-native-key="vendor-form-470"
                              onClick={(event) => ui.activate("vendor-form-470", event)}
                            >
                              <i data-native-key="vendor-form-471"></i>
                              <span data-native-key="vendor-form-472">
                                {ui.text("vendor-form-473", "35Kg LPG Cylinder")}
                              </span>
                            </li>
                            <li
                              className={ui.className("vendor-form-474", "it ")}
                              data-k={
                                "Cylinders & LPG|LPG cylinders (filled & empty, 2–47.5 kg, 425 kg)|425 KGS IN 450 FILLED LPG CYL"
                              }
                              data-native-key="vendor-form-474"
                              onClick={(event) => ui.activate("vendor-form-474", event)}
                            >
                              <i data-native-key="vendor-form-475"></i>
                              <span data-native-key="vendor-form-476">
                                {ui.text("vendor-form-477", "425 KGS IN 450 FILLED LPG CYL")}
                              </span>
                            </li>
                            <li
                              className={ui.className("vendor-form-478", "it ")}
                              data-k={
                                "Cylinders & LPG|LPG cylinders (filled & empty, 2–47.5 kg, 425 kg)|425KG FILLED HP GAS FLAME PLUS"
                              }
                              data-native-key="vendor-form-478"
                              onClick={(event) => ui.activate("vendor-form-478", event)}
                            >
                              <i data-native-key="vendor-form-479"></i>
                              <span data-native-key="vendor-form-480">
                                {ui.text("vendor-form-481", "425KG FILLED HP GAS FLAME PLUS")}
                              </span>
                            </li>
                            <li
                              className={ui.className("vendor-form-482", "it ")}
                              data-k={
                                "Cylinders & LPG|LPG cylinders (filled & empty, 2–47.5 kg, 425 kg)|425Kg Flameplus SUMO Cylinder"
                              }
                              data-native-key="vendor-form-482"
                              onClick={(event) => ui.activate("vendor-form-482", event)}
                            >
                              <i data-native-key="vendor-form-483"></i>
                              <span data-native-key="vendor-form-484">
                                {ui.text("vendor-form-485", "425Kg Flameplus SUMO Cylinder")}
                              </span>
                            </li>
                            <li
                              className={ui.className("vendor-form-486", "it ")}
                              data-k={
                                "Cylinders & LPG|LPG cylinders (filled & empty, 2–47.5 kg, 425 kg)|425Kg LPG Cylinder"
                              }
                              data-native-key="vendor-form-486"
                              onClick={(event) => ui.activate("vendor-form-486", event)}
                            >
                              <i data-native-key="vendor-form-487"></i>
                              <span data-native-key="vendor-form-488">
                                {ui.text("vendor-form-489", "425Kg LPG Cylinder")}
                              </span>
                            </li>
                            <li
                              className={ui.className("vendor-form-490", "it ")}
                              data-k={
                                "Cylinders & LPG|LPG cylinders (filled & empty, 2–47.5 kg, 425 kg)|47.5Kg LPG Cylinder"
                              }
                              data-native-key="vendor-form-490"
                              onClick={(event) => ui.activate("vendor-form-490", event)}
                            >
                              <i data-native-key="vendor-form-491"></i>
                              <span data-native-key="vendor-form-492">
                                {ui.text("vendor-form-493", "47.5Kg LPG Cylinder")}
                              </span>
                            </li>
                            <li
                              className={ui.className("vendor-form-494", "it ")}
                              data-k={
                                "Cylinders & LPG|LPG cylinders (filled & empty, 2–47.5 kg, 425 kg)|5KG CYLINDER BLUE (NON DOM)FUL"
                              }
                              data-native-key="vendor-form-494"
                              onClick={(event) => ui.activate("vendor-form-494", event)}
                            >
                              <i data-native-key="vendor-form-495"></i>
                              <span data-native-key="vendor-form-496">
                                {ui.text("vendor-form-497", "5KG CYLINDER BLUE (NON DOM)FUL")}
                              </span>
                            </li>
                            <li
                              className={ui.className("vendor-form-498", "it ")}
                              data-k={
                                "Cylinders & LPG|LPG cylinders (filled & empty, 2–47.5 kg, 425 kg)|5Kg Empty"
                              }
                              data-native-key="vendor-form-498"
                              onClick={(event) => ui.activate("vendor-form-498", event)}
                            >
                              <i data-native-key="vendor-form-499"></i>
                              <span data-native-key="vendor-form-500">
                                {ui.text("vendor-form-501", "5Kg Empty")}
                              </span>
                            </li>
                            <li
                              className={ui.className("vendor-form-502", "it ")}
                              data-k={
                                "Cylinders & LPG|LPG cylinders (filled & empty, 2–47.5 kg, 425 kg)|5kg LPG Cylinder"
                              }
                              data-native-key="vendor-form-502"
                              onClick={(event) => ui.activate("vendor-form-502", event)}
                            >
                              <i data-native-key="vendor-form-503"></i>
                              <span data-native-key="vendor-form-504">
                                {ui.text("vendor-form-505", "5kg LPG Cylinder")}
                              </span>
                            </li>
                            <li
                              className={ui.className("vendor-form-506", "it ")}
                              data-k={
                                "Cylinders & LPG|LPG cylinders (filled & empty, 2–47.5 kg, 425 kg)|5Kg ND New Connection"
                              }
                              data-native-key="vendor-form-506"
                              onClick={(event) => ui.activate("vendor-form-506", event)}
                            >
                              <i data-native-key="vendor-form-507"></i>
                              <span data-native-key="vendor-form-508">
                                {ui.text("vendor-form-509", "5Kg ND New Connection")}
                              </span>
                            </li>
                            <li
                              className={ui.className("vendor-form-510", "it ")}
                              data-k={
                                "Cylinders & LPG|LPG cylinders (filled & empty, 2–47.5 kg, 425 kg)|Dummy 19 Kg Cylinder"
                              }
                              data-native-key="vendor-form-510"
                              onClick={(event) => ui.activate("vendor-form-510", event)}
                            >
                              <i data-native-key="vendor-form-511"></i>
                              <span data-native-key="vendor-form-512">
                                {ui.text("vendor-form-513", "Dummy 19 Kg Cylinder")}
                              </span>
                            </li>
                          </ul>
                          <div
                            className={ui.className("vendor-form-514", "v8other-item")}
                            data-native-key="vendor-form-514"
                          >
                            <span
                              className={ui.className("vendor-form-515", "muted")}
                              data-native-key="vendor-form-515"
                            >
                              {ui.text("vendor-form-516", "Other — item not in the list?")}
                            </span>
                            <input
                              className={ui.className("vendor-form-517", "input")}
                              placeholder={"Type the new item name"}
                              data-native-key="vendor-form-517"
                              value={ui.value("vendor-form-517", "")}
                              onChange={(event) => ui.change("vendor-form-517", event.target.value, event)}
                            />
                            <button
                              type={"button"}
                              className={ui.className("vendor-form-518", "btn sm")}
                              data-native-key="vendor-form-518"
                              onClick={(event) => ui.activate("vendor-form-518", event)}
                            >
                              {ui.text("vendor-form-519", "+ Create new item")}
                            </button>
                          </div>
                        </div>
                        {ui.text("vendor-form-520", "\n        ")}
                        <div
                          className={ui.className("vendor-form-521", "mchips")}
                          id={"pkChips"}
                          style={{ marginTop: "8px" }}
                          data-native-key="vendor-form-521"
                        >
                          <span
                            className={ui.className("vendor-form-522", "chip on")}
                            data-k={
                              "Cylinders & LPG|LPG cylinders (filled & empty, 2–47.5 kg, 425 kg)|19Kg LPG"
                            }
                            data-native-key="vendor-form-522"
                            onClick={(event) => ui.activate("vendor-form-522", event)}
                          >
                            {ui.text("vendor-form-523", "✓ 19Kg LPG ")}
                            <small data-native-key="vendor-form-524">
                              {ui.text(
                                "vendor-form-525",
                                "Cylinders & LPG › LPG cylinders (filled & empty, 2–47.5 kg, 425 kg)",
                              )}
                            </small>
                            {ui.text("vendor-form-526", " ")}
                            <span
                              className={ui.className("vendor-form-527", "x")}
                              title={"Remove"}
                              data-native-key="vendor-form-527"
                            >
                              {ui.text("vendor-form-528", "✕")}
                            </span>
                          </span>
                          <span
                            className={ui.className("vendor-form-529", "chip on")}
                            data-k={"Filters & strainers|Gas filters & filter elements|Gas Filter - DN50"}
                            data-native-key="vendor-form-529"
                            onClick={(event) => ui.activate("vendor-form-529", event)}
                          >
                            {ui.text("vendor-form-530", "✓ Gas Filter - DN50 ")}
                            <small data-native-key="vendor-form-531">
                              {ui.text(
                                "vendor-form-532",
                                "Filters & strainers › Gas filters & filter elements",
                              )}
                            </small>
                            {ui.text("vendor-form-533", " ")}
                            <span
                              className={ui.className("vendor-form-534", "x")}
                              title={"Remove"}
                              data-native-key="vendor-form-534"
                            >
                              {ui.text("vendor-form-535", "✕")}
                            </span>
                          </span>
                          <span
                            className={ui.className("vendor-form-536", "chip on")}
                            data-k={
                              "Pipes & fittings|MS pipes – 'C' class / ERW / general|MS PIPE 1\" C CLASS"
                            }
                            data-native-key="vendor-form-536"
                            onClick={(event) => ui.activate("vendor-form-536", event)}
                          >
                            {ui.text("vendor-form-537", '✓ MS PIPE 1" C CLASS ')}
                            <small data-native-key="vendor-form-538">
                              {ui.text(
                                "vendor-form-539",
                                "Pipes & fittings › MS pipes – 'C' class / ERW / general",
                              )}
                            </small>
                            {ui.text("vendor-form-540", " ")}
                            <span
                              className={ui.className("vendor-form-541", "x")}
                              title={"Remove"}
                              data-native-key="vendor-form-541"
                            >
                              {ui.text("vendor-form-542", "✕")}
                            </span>
                          </span>
                        </div>
                        <span
                          className={ui.className("vendor-form-543", "hint")}
                          data-native-key="vendor-form-543"
                        >
                          {ui.text(
                            "vendor-form-544",
                            "Every pick becomes a chip with its category and sub-category. A vendor picked for an item also appears in that item's price comparison.",
                          )}
                        </span>
                      </div>
                      {ui.text("vendor-form-545", "\n      ")}
                      <div
                        className={ui.className("vendor-form-546", "field wide")}
                        style={{ gridColumn: "1/-1" }}
                        data-native-key="vendor-form-546"
                      >
                        <label data-native-key="vendor-form-547">
                          {ui.text("vendor-form-548", "Item price, quotation and note ")}
                          <span
                            className={ui.className("vendor-form-549", "muted")}
                            data-native-key="vendor-form-549"
                          >
                            {ui.text("vendor-form-550", "— per item picked above")}
                          </span>
                        </label>
                        <div
                          className={ui.className("vendor-form-551", "grid3")}
                          style={{ gap: "8px" }}
                          data-native-key="vendor-form-551"
                        >
                          <input
                            className={ui.className("vendor-form-552", "input mono")}
                            placeholder={"Item price ₹ / unit"}
                            data-native-key="vendor-form-552"
                            value={ui.value("vendor-form-552", "")}
                            onChange={(event) => ui.change("vendor-form-552", event.target.value, event)}
                          />
                          <label
                            className={ui.className("vendor-form-553", "btn")}
                            style={{ cursor: "pointer", justifyContent: "center" }}
                            data-native-key="vendor-form-553"
                          >
                            <svg
                              width={"16"}
                              height={"16"}
                              viewBox={"0 0 24 24"}
                              fill={"none"}
                              stroke={"currentColor"}
                              strokeWidth={"1.8"}
                              strokeLinecap={"round"}
                              strokeLinejoin={"round"}
                              data-native-key="vendor-form-554"
                            >
                              <path
                                d={"M12 21V9M6 13l6-6 6 6M4 3h16"}
                                data-native-key="vendor-form-555"
                              ></path>
                            </svg>
                            {ui.text("vendor-form-556", " Upload quotation (PDF / photo)")}
                            <input
                              type={"file"}
                              style={{ display: "none" }}
                              data-native-key="vendor-form-557"
                              onChange={(event) => ui.file("vendor-form-557", event.target.files)}
                            />
                          </label>
                          <input
                            className={ui.className("vendor-form-558", "input")}
                            placeholder={"Note about the product"}
                            data-native-key="vendor-form-558"
                            value={ui.value("vendor-form-558", "")}
                            onChange={(event) => ui.change("vendor-form-558", event.target.value, event)}
                          />
                        </div>
                      </div>
                      {ui.text("vendor-form-559", "\n      ")}
                      <div
                        className={ui.className("vendor-form-560", "field")}
                        data-native-key="vendor-form-560"
                      >
                        <label data-native-key="vendor-form-561">
                          {ui.text("vendor-form-562", "Credit limit (₹)")}
                        </label>
                        <input
                          className={ui.className("vendor-form-563", "input mono")}
                          placeholder={"0"}
                          data-native-key="vendor-form-563"
                          value={ui.value("vendor-form-563", "")}
                          onChange={(event) => ui.change("vendor-form-563", event.target.value, event)}
                        />
                      </div>
                      {ui.text("vendor-form-564", "\n      ")}
                      <div
                        className={ui.className("vendor-form-565", "field")}
                        data-native-key="vendor-form-565"
                      >
                        <label data-native-key="vendor-form-566">
                          {ui.text("vendor-form-567", "Price validity")}
                        </label>
                        <input
                          className={ui.className("vendor-form-568", "input")}
                          placeholder={"e.g. 30 days"}
                          data-native-key="vendor-form-568"
                          value={ui.value("vendor-form-568", "")}
                          onChange={(event) => ui.change("vendor-form-568", event.target.value, event)}
                        />
                      </div>
                      {ui.text("vendor-form-569", "\n      ")}
                      <div
                        className={ui.className("vendor-form-570", "field")}
                        data-native-key="vendor-form-570"
                      >
                        <label data-native-key="vendor-form-571">
                          {ui.text("vendor-form-572", "MOQ / freight")}
                        </label>
                        <input
                          className={ui.className("vendor-form-573", "input")}
                          placeholder={"e.g. MOQ 1 · freight extra"}
                          data-native-key="vendor-form-573"
                          value={ui.value("vendor-form-573", "")}
                          onChange={(event) => ui.change("vendor-form-573", event.target.value, event)}
                        />
                      </div>
                      {ui.text("vendor-form-574", "\n      ")}
                      <div
                        className={ui.className("vendor-form-575", "field")}
                        data-native-key="vendor-form-575"
                      >
                        <label data-native-key="vendor-form-576">
                          {ui.text("vendor-form-577", "Warranty / after-sales")}
                        </label>
                        <input
                          className={ui.className("vendor-form-578", "input")}
                          placeholder={"e.g. 12 months · OEM service via dealer"}
                          data-native-key="vendor-form-578"
                          value={ui.value("vendor-form-578", "")}
                          onChange={(event) => ui.change("vendor-form-578", event.target.value, event)}
                        />
                      </div>
                      {ui.text("vendor-form-579", "\n      ")}
                      <div
                        className={ui.className("vendor-form-580", "field")}
                        data-native-key="vendor-form-580"
                      >
                        <label data-native-key="vendor-form-581">
                          {ui.text("vendor-form-582", "Returns / rejection policy")}
                        </label>
                        <input
                          className={ui.className("vendor-form-583", "input")}
                          placeholder={"e.g. replacement within 7 days"}
                          data-native-key="vendor-form-583"
                          value={ui.value("vendor-form-583", "")}
                          onChange={(event) => ui.change("vendor-form-583", event.target.value, event)}
                        />
                      </div>
                      {ui.text("vendor-form-584", "\n      ")}
                      <div
                        className={ui.className("vendor-form-585", "field")}
                        data-native-key="vendor-form-585"
                      >
                        <label data-native-key="vendor-form-586">
                          {ui.text("vendor-form-587", "Typical lead time")}
                        </label>
                        <input
                          className={ui.className("vendor-form-588", "input")}
                          placeholder={"e.g. 2 weeks"}
                          data-native-key="vendor-form-588"
                          value={ui.value("vendor-form-588", "")}
                          onChange={(event) => ui.change("vendor-form-588", event.target.value, event)}
                        />
                      </div>
                      {ui.text("vendor-form-589", "\n      ")}
                      <div
                        className={ui.className("vendor-form-590", "field")}
                        data-native-key="vendor-form-590"
                      >
                        <label data-native-key="vendor-form-591">
                          {ui.text("vendor-form-592", "Payment terms")}
                        </label>
                        <select
                          className={ui.className("vendor-form-593", "select")}
                          data-native-key="vendor-form-593"
                          value={ui.value("vendor-form-593", "Against PI")}
                          onChange={(event) => ui.change("vendor-form-593", event.target.value, event)}
                        >
                          <option data-native-key="vendor-form-594">
                            {ui.text("vendor-form-595", "Against PI")}
                          </option>
                          <option data-native-key="vendor-form-596">
                            {ui.text("vendor-form-597", "50 % advance")}
                          </option>
                          <option data-native-key="vendor-form-598">
                            {ui.text("vendor-form-599", "15 days")}
                          </option>
                          <option data-native-key="vendor-form-600">
                            {ui.text("vendor-form-601", "30 days")}
                          </option>
                          <option data-native-key="vendor-form-602">
                            {ui.text("vendor-form-603", "RA bills")}
                          </option>
                        </select>
                      </div>
                      {ui.text("vendor-form-604", "\n            ")}
                      <div
                        className={ui.className("vendor-form-605", "field")}
                        data-native-key="vendor-form-605"
                      >
                        <label data-native-key="vendor-form-606">
                          {ui.text("vendor-form-607", "Status")}
                        </label>
                        <select
                          className={ui.className("vendor-form-608", "select")}
                          data-native-key="vendor-form-608"
                          value={ui.value("vendor-form-608", "Active")}
                          onChange={(event) => ui.change("vendor-form-608", event.target.value, event)}
                        >
                          <option data-native-key="vendor-form-609">
                            {ui.text("vendor-form-610", "Active")}
                          </option>
                          <option data-native-key="vendor-form-611">
                            {ui.text("vendor-form-612", "On Hold")}
                          </option>
                          <option data-native-key="vendor-form-613">
                            {ui.text("vendor-form-614", "Blacklisted")}
                          </option>
                        </select>
                        <span
                          className={ui.className("vendor-form-615", "hint")}
                          data-native-key="vendor-form-615"
                        >
                          {ui.text("vendor-form-616", "Blacklisting needs a reason and an Admin")}
                          <span
                            className={ui.className("vendor-form-617", "mk")}
                            data-native-key="vendor-form-617"
                          >
                            {ui.text("vendor-form-618", "4")}
                          </span>
                        </span>
                      </div>
                      {ui.text("vendor-form-619", "\n      ")}
                      <div
                        className={ui.className("vendor-form-620", "field")}
                        data-native-key="vendor-form-620"
                      >
                        <label data-native-key="vendor-form-621">
                          {ui.text("vendor-form-622", "Bank (for payments)")}
                        </label>
                        <input
                          className={ui.className("vendor-form-623", "input")}
                          placeholder={"Bank · A/c · IFSC — Admin only"}
                          data-native-key="vendor-form-623"
                          value={ui.value("vendor-form-623", "")}
                          onChange={(event) => ui.change("vendor-form-623", event.target.value, event)}
                        />
                        <span
                          className={ui.className("vendor-form-624", "mk")}
                          data-native-key="vendor-form-624"
                        >
                          {ui.text("vendor-form-625", "11")}
                        </span>
                      </div>
                      {ui.text("vendor-form-626", "\n      ")}
                      <div
                        className={ui.className("vendor-form-627", "field")}
                        data-native-key="vendor-form-627"
                      >
                        <label data-native-key="vendor-form-628">
                          {ui.text("vendor-form-629", "Last PO")}
                        </label>
                        <input
                          className={ui.className("vendor-form-630", "input mono")}
                          placeholder={"dd-mm-yyyy"}
                          data-native-key="vendor-form-630"
                          value={ui.value("vendor-form-630", "")}
                          onChange={(event) => ui.change("vendor-form-630", event.target.value, event)}
                        />
                      </div>
                      {ui.text("vendor-form-631", "\n      ")}
                      <div
                        className={ui.className("vendor-form-632", "field wide")}
                        style={{ gridColumn: "1/-1" }}
                        data-native-key="vendor-form-632"
                      >
                        <label data-native-key="vendor-form-633">{ui.text("vendor-form-634", "Notes")}</label>
                        <textarea
                          className={ui.className("vendor-form-635", "input")}
                          style={{ minHeight: "60px" }}
                          placeholder={"Quality history, site behaviour, price basis…"}
                          data-native-key="vendor-form-635"
                          value={ui.value("vendor-form-635", "")}
                          onChange={(event) => ui.change("vendor-form-635", event.target.value, event)}
                        ></textarea>
                      </div>
                      {ui.text("vendor-form-636", "\n    ")}
                    </div>
                  </div>
                  {ui.text("vendor-form-637", "\n  ")}
                </div>
                {ui.text("vendor-form-638", "\n  ")}
                <div className={ui.className("vendor-form-639", "stack")} data-native-key="vendor-form-639">
                  {ui.text("vendor-form-640", "\n    ")}
                  <div
                    className={ui.className("vendor-form-641", "card v11box")}
                    data-native-key="vendor-form-641"
                  >
                    <h3
                      className={ui.className("vendor-form-642", "v11h")}
                      aria-expanded={"true"}
                      tabIndex={"0"}
                      data-native-key="vendor-form-642"
                      onClick={(event) => ui.fold("vendor-form-642", event)}
                    >
                      {ui.text("vendor-form-643", "Documents")}
                      <span
                        className={ui.className("vendor-form-644", "mk")}
                        data-native-key="vendor-form-644"
                      >
                        {ui.text("vendor-form-645", "10")}
                      </span>
                      <button
                        type={"button"}
                        className={ui.className("vendor-form-646", "v11chev")}
                        aria-label={"Fold or open this box"}
                        tabIndex={"-1"}
                        data-native-key="vendor-form-646"
                        onClick={(event) => ui.activate("vendor-form-646", event)}
                      ></button>
                    </h3>
                    <div
                      className={ui.className("vendor-form-647", "checks")}
                      style={{ gridTemplateColumns: "1fr" }}
                      data-native-key="vendor-form-647"
                    >
                      <div
                        className={ui.className("vendor-form-648", "v8doc")}
                        data-native-key="vendor-form-648"
                      >
                        <span
                          className={ui.className("vendor-form-649", "cb")}
                          data-native-key="vendor-form-649"
                        >
                          {ui.text("vendor-form-650", " ")}
                        </span>
                        {ui.text("vendor-form-651", "GST certificate")}
                        <span
                          className={ui.className("vendor-form-652", "v8fn muted")}
                          data-native-key="vendor-form-652"
                        ></span>
                        <button
                          type={"button"}
                          className={ui.className("vendor-form-653", "btn sm v8att")}
                          data-native-key="vendor-form-653"
                          onClick={(event) => ui.activate("vendor-form-653", event)}
                        >
                          {ui.text("vendor-form-654", "Attach")}
                        </button>
                        <input
                          type={"file"}
                          accept={".pdf,.jpg,.jpeg,.png,.doc,.docx"}
                          hidden={true}
                          data-native-key="vendor-form-655"
                          onChange={(event) => ui.file("vendor-form-655", event.target.files)}
                        />
                      </div>
                      <div
                        className={ui.className("vendor-form-656", "v8doc")}
                        data-native-key="vendor-form-656"
                      >
                        <span
                          className={ui.className("vendor-form-657", "cb")}
                          data-native-key="vendor-form-657"
                        >
                          {ui.text("vendor-form-658", " ")}
                        </span>
                        {ui.text("vendor-form-659", "PAN")}
                        <span
                          className={ui.className("vendor-form-660", "v8fn muted")}
                          data-native-key="vendor-form-660"
                        ></span>
                        <button
                          type={"button"}
                          className={ui.className("vendor-form-661", "btn sm v8att")}
                          data-native-key="vendor-form-661"
                          onClick={(event) => ui.activate("vendor-form-661", event)}
                        >
                          {ui.text("vendor-form-662", "Attach")}
                        </button>
                        <input
                          type={"file"}
                          accept={".pdf,.jpg,.jpeg,.png,.doc,.docx"}
                          hidden={true}
                          data-native-key="vendor-form-663"
                          onChange={(event) => ui.file("vendor-form-663", event.target.files)}
                        />
                      </div>
                      <div
                        className={ui.className("vendor-form-664", "v8doc")}
                        data-native-key="vendor-form-664"
                      >
                        <span
                          className={ui.className("vendor-form-665", "cb")}
                          data-native-key="vendor-form-665"
                        >
                          {ui.text("vendor-form-666", " ")}
                        </span>
                        {ui.text("vendor-form-667", "Cancelled cheque")}
                        <span
                          className={ui.className("vendor-form-668", "v8fn muted")}
                          data-native-key="vendor-form-668"
                        ></span>
                        <button
                          type={"button"}
                          className={ui.className("vendor-form-669", "btn sm v8att")}
                          data-native-key="vendor-form-669"
                          onClick={(event) => ui.activate("vendor-form-669", event)}
                        >
                          {ui.text("vendor-form-670", "Attach")}
                        </button>
                        <input
                          type={"file"}
                          accept={".pdf,.jpg,.jpeg,.png,.doc,.docx"}
                          hidden={true}
                          data-native-key="vendor-form-671"
                          onChange={(event) => ui.file("vendor-form-671", event.target.files)}
                        />
                      </div>
                      <div
                        className={ui.className("vendor-form-672", "v8doc")}
                        data-native-key="vendor-form-672"
                      >
                        <span
                          className={ui.className("vendor-form-673", "cb")}
                          data-native-key="vendor-form-673"
                        >
                          {ui.text("vendor-form-674", " ")}
                        </span>
                        {ui.text("vendor-form-675", "MSME certificate")}
                        <span
                          className={ui.className("vendor-form-676", "v8fn muted")}
                          data-native-key="vendor-form-676"
                        ></span>
                        <button
                          type={"button"}
                          className={ui.className("vendor-form-677", "btn sm v8att")}
                          data-native-key="vendor-form-677"
                          onClick={(event) => ui.activate("vendor-form-677", event)}
                        >
                          {ui.text("vendor-form-678", "Attach")}
                        </button>
                        <input
                          type={"file"}
                          accept={".pdf,.jpg,.jpeg,.png,.doc,.docx"}
                          hidden={true}
                          data-native-key="vendor-form-679"
                          onChange={(event) => ui.file("vendor-form-679", event.target.files)}
                        />
                      </div>
                      <div
                        className={ui.className("vendor-form-680", "v8doc")}
                        data-native-key="vendor-form-680"
                      >
                        <span
                          className={ui.className("vendor-form-681", "cb")}
                          data-native-key="vendor-form-681"
                        >
                          {ui.text("vendor-form-682", " ")}
                        </span>
                        {ui.text("vendor-form-683", "PESO / test certificates ")}
                        <span
                          className={ui.className("vendor-form-684", "muted")}
                          data-native-key="vendor-form-684"
                        >
                          {ui.text("vendor-form-685", "· expiry")}
                        </span>
                        <span
                          className={ui.className("vendor-form-686", "v8fn muted")}
                          data-native-key="vendor-form-686"
                        ></span>
                        <button
                          type={"button"}
                          className={ui.className("vendor-form-687", "btn sm v8att")}
                          data-native-key="vendor-form-687"
                          onClick={(event) => ui.activate("vendor-form-687", event)}
                        >
                          {ui.text("vendor-form-688", "Attach")}
                        </button>
                        <input
                          type={"file"}
                          accept={".pdf,.jpg,.jpeg,.png,.doc,.docx"}
                          hidden={true}
                          data-native-key="vendor-form-689"
                          onChange={(event) => ui.file("vendor-form-689", event.target.files)}
                        />
                      </div>
                      <div
                        className={ui.className("vendor-form-690", "v8doc")}
                        data-native-key="vendor-form-690"
                      >
                        <span
                          className={ui.className("vendor-form-691", "cb")}
                          data-native-key="vendor-form-691"
                        >
                          {ui.text("vendor-form-692", " ")}
                        </span>
                        {ui.text("vendor-form-693", "OEM authorisation letter ")}
                        <span
                          className={ui.className("vendor-form-694", "muted")}
                          data-native-key="vendor-form-694"
                        >
                          {ui.text("vendor-form-695", "· expiry")}
                        </span>
                        <span
                          className={ui.className("vendor-form-696", "v8fn muted")}
                          data-native-key="vendor-form-696"
                        ></span>
                        <button
                          type={"button"}
                          className={ui.className("vendor-form-697", "btn sm v8att")}
                          data-native-key="vendor-form-697"
                          onClick={(event) => ui.activate("vendor-form-697", event)}
                        >
                          {ui.text("vendor-form-698", "Attach")}
                        </button>
                        <input
                          type={"file"}
                          accept={".pdf,.jpg,.jpeg,.png,.doc,.docx"}
                          hidden={true}
                          data-native-key="vendor-form-699"
                          onChange={(event) => ui.file("vendor-form-699", event.target.files)}
                        />
                      </div>
                      <div
                        className={ui.className("vendor-form-700", "v8doc")}
                        data-native-key="vendor-form-700"
                      >
                        <span
                          className={ui.className("vendor-form-701", "cb")}
                          data-native-key="vendor-form-701"
                        >
                          {ui.text("vendor-form-702", " ")}
                        </span>
                        {ui.text("vendor-form-703", "ISO 9001")}
                        <span
                          className={ui.className("vendor-form-704", "v8fn muted")}
                          data-native-key="vendor-form-704"
                        ></span>
                        <button
                          type={"button"}
                          className={ui.className("vendor-form-705", "btn sm v8att")}
                          data-native-key="vendor-form-705"
                          onClick={(event) => ui.activate("vendor-form-705", event)}
                        >
                          {ui.text("vendor-form-706", "Attach")}
                        </button>
                        <input
                          type={"file"}
                          accept={".pdf,.jpg,.jpeg,.png,.doc,.docx"}
                          hidden={true}
                          data-native-key="vendor-form-707"
                          onChange={(event) => ui.file("vendor-form-707", event.target.files)}
                        />
                      </div>
                      <div
                        className={ui.className("vendor-form-708", "v8doc")}
                        data-native-key="vendor-form-708"
                      >
                        <span
                          className={ui.className("vendor-form-709", "cb")}
                          data-native-key="vendor-form-709"
                        >
                          {ui.text("vendor-form-710", " ")}
                        </span>
                        {ui.text("vendor-form-711", "Vendor agreement / NDA")}
                        <span
                          className={ui.className("vendor-form-712", "v8fn muted")}
                          data-native-key="vendor-form-712"
                        ></span>
                        <button
                          type={"button"}
                          className={ui.className("vendor-form-713", "btn sm v8att")}
                          data-native-key="vendor-form-713"
                          onClick={(event) => ui.activate("vendor-form-713", event)}
                        >
                          {ui.text("vendor-form-714", "Attach")}
                        </button>
                        <input
                          type={"file"}
                          accept={".pdf,.jpg,.jpeg,.png,.doc,.docx"}
                          hidden={true}
                          data-native-key="vendor-form-715"
                          onChange={(event) => ui.file("vendor-form-715", event.target.files)}
                        />
                      </div>
                      <div
                        className={ui.className("vendor-form-716", "v8doc")}
                        data-native-key="vendor-form-716"
                      >
                        <span
                          className={ui.className("vendor-form-717", "cb")}
                          data-native-key="vendor-form-717"
                        >
                          {ui.text("vendor-form-718", " ")}
                        </span>
                        {ui.text("vendor-form-719", "Rate contract / quotation")}
                        <span
                          className={ui.className("vendor-form-720", "v8fn muted")}
                          data-native-key="vendor-form-720"
                        ></span>
                        <button
                          type={"button"}
                          className={ui.className("vendor-form-721", "btn sm v8att")}
                          data-native-key="vendor-form-721"
                          onClick={(event) => ui.activate("vendor-form-721", event)}
                        >
                          {ui.text("vendor-form-722", "Attach")}
                        </button>
                        <input
                          type={"file"}
                          accept={".pdf,.jpg,.jpeg,.png,.doc,.docx"}
                          hidden={true}
                          data-native-key="vendor-form-723"
                          onChange={(event) => ui.file("vendor-form-723", event.target.files)}
                        />
                      </div>
                    </div>
                    <div
                      className={ui.className("vendor-form-724", "v8docadd")}
                      data-native-key="vendor-form-724"
                    >
                      <input
                        className={ui.className("vendor-form-725", "input")}
                        placeholder={"Other document — e.g. Factory licence, Test report"}
                        style={{ flex: "1" }}
                        data-native-key="vendor-form-725"
                        value={ui.value("vendor-form-725", "")}
                        onChange={(event) => ui.change("vendor-form-725", event.target.value, event)}
                      />
                      <button
                        type={"button"}
                        className={ui.className("vendor-form-726", "btn sm")}
                        data-native-key="vendor-form-726"
                        onClick={(event) => ui.activate("vendor-form-726", event)}
                      >
                        {ui.text("vendor-form-727", "+ Add document")}
                      </button>
                    </div>
                  </div>
                  {ui.text("vendor-form-728", "\n    ")}
                  <div
                    className={ui.className("vendor-form-729", "card v11box")}
                    data-native-key="vendor-form-729"
                  >
                    <h3
                      className={ui.className("vendor-form-730", "v11h")}
                      aria-expanded={"true"}
                      tabIndex={"0"}
                      data-native-key="vendor-form-730"
                      onClick={(event) => ui.fold("vendor-form-730", event)}
                    >
                      {ui.text("vendor-form-731", "Used on projects")}
                      <button
                        type={"button"}
                        className={ui.className("vendor-form-732", "v11chev")}
                        aria-label={"Fold or open this box"}
                        tabIndex={"-1"}
                        data-native-key="vendor-form-732"
                        onClick={(event) => ui.activate("vendor-form-732", event)}
                      ></button>
                    </h3>
                    <div
                      className={ui.className("vendor-form-733", "timeline")}
                      data-native-key="vendor-form-733"
                    >
                      <div
                        className={ui.className("vendor-form-734", "tl")}
                        data-native-key="vendor-form-734"
                      >
                        <div
                          className={ui.className("vendor-form-735", "dot done")}
                          data-native-key="vendor-form-735"
                        ></div>
                        <div data-native-key="vendor-form-736">
                          <div
                            className={ui.className("vendor-form-737", "t")}
                            data-native-key="vendor-form-737"
                          >
                            <b data-native-key="vendor-form-738">
                              {ui.text("vendor-form-739", "K2 Infragen")}
                            </b>
                            {ui.text("vendor-form-740", " — pipeline 140 m · PO-2026-041")}
                          </div>
                          <div
                            className={ui.className("vendor-form-741", "m")}
                            data-native-key="vendor-form-741"
                          >
                            {ui.text("vendor-form-742", "Sep-2026 · ₹4,90,000 · rated 4★")}
                          </div>
                        </div>
                      </div>
                      <div
                        className={ui.className("vendor-form-743", "tl")}
                        data-native-key="vendor-form-743"
                      >
                        <div
                          className={ui.className("vendor-form-744", "dot")}
                          data-native-key="vendor-form-744"
                        ></div>
                        <div data-native-key="vendor-form-745">
                          <div
                            className={ui.className("vendor-form-746", "t")}
                            data-native-key="vendor-form-746"
                          >
                            <b data-native-key="vendor-form-747">
                              {ui.text("vendor-form-748", "Tripura Bio-Tech")}
                            </b>
                            {ui.text("vendor-form-749", " — pipeline 90 m")}
                          </div>
                          <div
                            className={ui.className("vendor-form-750", "m")}
                            data-native-key="vendor-form-750"
                          >
                            {ui.text("vendor-form-751", "Mar-2026 · rated 4★")}
                          </div>
                        </div>
                      </div>
                    </div>
                    <div
                      className={ui.className("vendor-form-752", "note")}
                      style={{ marginTop: "8px" }}
                      data-native-key="vendor-form-752"
                    >
                      {ui.text(
                        "vendor-form-753",
                        "Links to Tasks: each PO creates a delivery task with the due date = PO date + lead time.",
                      )}
                      <span
                        className={ui.className("vendor-form-754", "mk")}
                        data-native-key="vendor-form-754"
                      >
                        {ui.text("vendor-form-755", "12")}
                      </span>
                    </div>
                  </div>
                  {ui.text("vendor-form-756", "\n    ")}
                  <div
                    className={ui.className("vendor-form-757", "card v11box")}
                    data-native-key="vendor-form-757"
                  >
                    <h3
                      className={ui.className("vendor-form-758", "v11h")}
                      aria-expanded={"true"}
                      tabIndex={"0"}
                      data-native-key="vendor-form-758"
                      onClick={(event) => ui.fold("vendor-form-758", event)}
                    >
                      {ui.text("vendor-form-759", "Access")}
                      <button
                        type={"button"}
                        className={ui.className("vendor-form-760", "v11chev")}
                        aria-label={"Fold or open this box"}
                        tabIndex={"-1"}
                        data-native-key="vendor-form-760"
                        onClick={(event) => ui.activate("vendor-form-760", event)}
                      ></button>
                    </h3>
                    <dl
                      className={ui.className("vendor-form-761", "kv")}
                      style={{ marginTop: "0" }}
                      data-native-key="vendor-form-761"
                    >
                      <dt data-native-key="vendor-form-762">{ui.text("vendor-form-763", "View")}</dt>
                      <dd data-native-key="vendor-form-764">{ui.text("vendor-form-765", "All users")}</dd>
                      <dt data-native-key="vendor-form-766">{ui.text("vendor-form-767", "Add / edit")}</dt>
                      <dd data-native-key="vendor-form-768">
                        {ui.text("vendor-form-769", "Sales engineers, Projects")}
                      </dd>
                      <dt data-native-key="vendor-form-770">
                        {ui.text("vendor-form-771", "Rating & status")}
                      </dt>
                      <dd data-native-key="vendor-form-772">
                        {ui.text("vendor-form-773", "Projects lead, Admin")}
                      </dd>
                      <dt data-native-key="vendor-form-774">{ui.text("vendor-form-775", "Bank details")}</dt>
                      <dd data-native-key="vendor-form-776">{ui.text("vendor-form-777", "Admin only")}</dd>
                      <dt data-native-key="vendor-form-778">{ui.text("vendor-form-779", "Delete")}</dt>
                      <dd data-native-key="vendor-form-780">
                        {ui.text("vendor-form-781", "Admin (trash, 30 days)")}
                      </dd>
                    </dl>
                    <span className={ui.className("vendor-form-782", "mk")} data-native-key="vendor-form-782">
                      {ui.text("vendor-form-783", "13")}
                    </span>
                  </div>
                  {ui.text("vendor-form-784", "\n  ")}
                </div>
                {ui.text("vendor-form-785", "\n")}
              </div>
            </div>
            {ui.text("vendor-form-786", "\n")}
            <div className={ui.className("vendor-form-787", "form-foot")} data-native-key="vendor-form-787">
              <div
                className={ui.className("vendor-form-788", "spacer")}
                data-native-key="vendor-form-788"
              ></div>
              <button
                className={ui.className("vendor-form-789", "btn ghost")}
                type={"button"}
                data-native-key="vendor-form-789"
                onClick={(event) => ui.activate("vendor-form-789", event)}
              >
                {ui.text("vendor-form-790", "Cancel")}
              </button>
              <button
                className={ui.className("vendor-form-791", "btn primary")}
                type={"button"}
                data-native-key="vendor-form-791"
                onClick={(event) => ui.activate("vendor-form-791", event)}
              >
                {ui.text("vendor-form-792", "Save vendor")}
              </button>
            </div>
          </div>
        </div>
        {ui.text("vendor-form-794", "\n")}
        <div
          className={ui.className("vendor-form-795", "card")}
          style={{ marginTop: "14px" }}
          data-native-key="vendor-form-795"
        >
          <h3 data-native-key="vendor-form-796" onClick={(event) => ui.fold("vendor-form-796", event)}>
            {ui.text("vendor-form-797", "Item classification — all 927 items ")}
            <small data-native-key="vendor-form-798">
              {ui.text("vendor-form-799", "17 categories · 121 sub-categories")}
            </small>
            <span className={ui.className("vendor-form-800", "mk")} data-native-key="vendor-form-800">
              {ui.text("vendor-form-801", "15")}
            </span>
          </h3>
          <div className={ui.className("vendor-form-802", "taxo")} data-native-key="vendor-form-802">
            {ui.visible("vendor-form-803") && (
              <div className={ui.className("vendor-form-803", "tc")} data-native-key="vendor-form-803">
                <h5 data-native-key="vendor-form-804">
                  {ui.text("vendor-form-805", "Cylinders & LPG")}
                  <span data-native-key="vendor-form-806">{ui.text("vendor-form-807", "58")}</span>
                </h5>
                <ul data-native-key="vendor-form-808">
                  <li data-native-key="vendor-form-809">
                    {ui.text("vendor-form-810", "LPG cylinders (filled & empty, 2–47.5 kg, 425 kg)")}
                    <span data-native-key="vendor-form-811">{ui.text("vendor-form-812", "19")}</span>
                  </li>
                  <li data-native-key="vendor-form-813">
                    {ui.text("vendor-form-814", "Bulk LPG, propane & industrial gases")}
                    <span data-native-key="vendor-form-815">{ui.text("vendor-form-816", "4")}</span>
                  </li>
                  <li data-native-key="vendor-form-817">
                    {ui.text("vendor-form-818", "Bulk storage, tanks & tankers")}
                    <span data-native-key="vendor-form-819">{ui.text("vendor-form-820", "4")}</span>
                  </li>
                  <li data-native-key="vendor-form-821">
                    {ui.text("vendor-form-822", "Hoses, adaptors & pipes")}
                    <span data-native-key="vendor-form-823">{ui.text("vendor-form-824", "7")}</span>
                  </li>
                  <li data-native-key="vendor-form-825">
                    {ui.text("vendor-form-826", "Pressure reducing stations")}
                    <span data-native-key="vendor-form-827">{ui.text("vendor-form-828", "5")}</span>
                  </li>
                  <li data-native-key="vendor-form-829">
                    {ui.text("vendor-form-830", "Liquid off-take & vaporiser units")}
                    <span data-native-key="vendor-form-831">{ui.text("vendor-form-832", "5")}</span>
                  </li>
                  <li data-native-key="vendor-form-833">
                    {ui.text("vendor-form-834", "Filtration & liquid trap")}
                    <span data-native-key="vendor-form-835">{ui.text("vendor-form-836", "4")}</span>
                  </li>
                  <li data-native-key="vendor-form-837">
                    {ui.text("vendor-form-838", "Cylinder handling (dock, stacker)")}
                    <span data-native-key="vendor-form-839">{ui.text("vendor-form-840", "2")}</span>
                  </li>
                  <li data-native-key="vendor-form-841">
                    {ui.text("vendor-form-842", "Deposits, recoveries & returns")}
                    <span data-native-key="vendor-form-843">{ui.text("vendor-form-844", "8")}</span>
                  </li>
                </ul>
              </div>
            )}
            {ui.visible("vendor-form-845") && (
              <div className={ui.className("vendor-form-845", "tc")} data-native-key="vendor-form-845">
                <h5 data-native-key="vendor-form-846">
                  {ui.text("vendor-form-847", "Vaporisers")}
                  <span data-native-key="vendor-form-848">{ui.text("vendor-form-849", "34")}</span>
                </h5>
                <ul data-native-key="vendor-form-850">
                  <li data-native-key="vendor-form-851">
                    {ui.text("vendor-form-852", "Manifold + vaporiser packages")}
                    <span data-native-key="vendor-form-853">{ui.text("vendor-form-854", "2")}</span>
                  </li>
                  <li data-native-key="vendor-form-855">
                    {ui.text("vendor-form-856", "Heaterless / indirect-heated")}
                    <span data-native-key="vendor-form-857">{ui.text("vendor-form-858", "3")}</span>
                  </li>
                  <li data-native-key="vendor-form-859">
                    {ui.text("vendor-form-860", "Forced-draft ambient air")}
                    <span data-native-key="vendor-form-861">{ui.text("vendor-form-862", "12")}</span>
                  </li>
                  <li data-native-key="vendor-form-863">
                    {ui.text("vendor-form-864", "Hot-water bath type")}
                    <span data-native-key="vendor-form-865">{ui.text("vendor-form-866", "11")}</span>
                  </li>
                  <li data-native-key="vendor-form-867">
                    {ui.text("vendor-form-868", "LOT & mini vaporisers")}
                    <span data-native-key="vendor-form-869">{ui.text("vendor-form-870", "2")}</span>
                  </li>
                  <li data-native-key="vendor-form-871">
                    {ui.text("vendor-form-872", "Ambient air (natural draft)")}
                    <span data-native-key="vendor-form-873">{ui.text("vendor-form-874", "2")}</span>
                  </li>
                  <li data-native-key="vendor-form-875">
                    {ui.text("vendor-form-876", "Other vaporisers (by capacity)")}
                    <span data-native-key="vendor-form-877">{ui.text("vendor-form-878", "2")}</span>
                  </li>
                </ul>
              </div>
            )}
            {ui.visible("vendor-form-879") && (
              <div className={ui.className("vendor-form-879", "tc")} data-native-key="vendor-form-879">
                <h5 data-native-key="vendor-form-880">
                  {ui.text("vendor-form-881", "Burners")}
                  <span data-native-key="vendor-form-882">{ui.text("vendor-form-883", "57")}</span>
                </h5>
                <ul data-native-key="vendor-form-884">
                  <li data-native-key="vendor-form-885">
                    {ui.text("vendor-form-886", "Burner regulation (pressure train per burner)")}
                    <span data-native-key="vendor-form-887">{ui.text("vendor-form-888", "7")}</span>
                  </li>
                  <li data-native-key="vendor-form-889">
                    {ui.text("vendor-form-890", "Burner controllers, monitors & panels")}
                    <span data-native-key="vendor-form-891">{ui.text("vendor-form-892", "5")}</span>
                  </li>
                  <li data-native-key="vendor-form-893">
                    {ui.text("vendor-form-894", "Packaged boiler (burner separate)")}
                    <span data-native-key="vendor-form-895">{ui.text("vendor-form-896", "1")}</span>
                  </li>
                  <li data-native-key="vendor-form-897">
                    {ui.text("vendor-form-898", "Modulating burners for TFH / hot-water boilers")}
                    <span data-native-key="vendor-form-899">{ui.text("vendor-form-900", "8")}</span>
                  </li>
                  <li data-native-key="vendor-form-901">
                    {ui.text("vendor-form-902", "Kiln & open-flame burners")}
                    <span data-native-key="vendor-form-903">{ui.text("vendor-form-904", "3")}</span>
                  </li>
                  <li data-native-key="vendor-form-905">
                    {ui.text("vendor-form-906", "Riello burners")}
                    <span data-native-key="vendor-form-907">{ui.text("vendor-form-908", "8")}</span>
                  </li>
                  <li data-native-key="vendor-form-909">
                    {ui.text("vendor-form-910", "Flame Right duo-bloc burners")}
                    <span data-native-key="vendor-form-911">{ui.text("vendor-form-912", "4")}</span>
                  </li>
                  <li data-native-key="vendor-form-913">
                    {ui.text("vendor-form-914", "Wesman burners & jackets")}
                    <span data-native-key="vendor-form-915">{ui.text("vendor-form-916", "4")}</span>
                  </li>
                  <li data-native-key="vendor-form-917">
                    {ui.text("vendor-form-918", "Tecflame burners")}
                    <span data-native-key="vendor-form-919">{ui.text("vendor-form-920", "4")}</span>
                  </li>
                  <li data-native-key="vendor-form-921">
                    {ui.text("vendor-form-922", "Burner accessories & spares")}
                    <span data-native-key="vendor-form-923">{ui.text("vendor-form-924", "3")}</span>
                  </li>
                  <li data-native-key="vendor-form-925">
                    {ui.text("vendor-form-926", "Other-make gas burners (Baltur, FBR, TBR, Dual-block)")}
                    <span data-native-key="vendor-form-927">{ui.text("vendor-form-928", "10")}</span>
                  </li>
                </ul>
              </div>
            )}
            {ui.visible("vendor-form-929") && (
              <div className={ui.className("vendor-form-929", "tc")} data-native-key="vendor-form-929">
                <h5 data-native-key="vendor-form-930">
                  {ui.text("vendor-form-931", "Gas trains & controls")}
                  <span data-native-key="vendor-form-932">{ui.text("vendor-form-933", "39")}</span>
                </h5>
                <ul data-native-key="vendor-form-934">
                  <li data-native-key="vendor-form-935">
                    {ui.text("vendor-form-936", "Gas trains & multiblocks")}
                    <span data-native-key="vendor-form-937">{ui.text("vendor-form-938", "6")}</span>
                  </li>
                  <li data-native-key="vendor-form-939">
                    {ui.text("vendor-form-940", "Ignition (transformers, rods, cables)")}
                    <span data-native-key="vendor-form-941">{ui.text("vendor-form-942", "8")}</span>
                  </li>
                  <li data-native-key="vendor-form-943">
                    {ui.text("vendor-form-944", "Sequence & temperature controllers")}
                    <span data-native-key="vendor-form-945">{ui.text("vendor-form-946", "3")}</span>
                  </li>
                  <li data-native-key="vendor-form-947">
                    {ui.text("vendor-form-948", "Leak-detection controllers & auto changeover")}
                    <span data-native-key="vendor-form-949">{ui.text("vendor-form-950", "11")}</span>
                  </li>
                  <li data-native-key="vendor-form-951">
                    {ui.text("vendor-form-952", "Solenoid & shut-off valves")}
                    <span data-native-key="vendor-form-953">{ui.text("vendor-form-954", "7")}</span>
                  </li>
                  <li data-native-key="vendor-form-955">
                    {ui.text("vendor-form-956", "Flame-proof accessories (hooter, switch, enclosure)")}
                    <span data-native-key="vendor-form-957">{ui.text("vendor-form-958", "4")}</span>
                  </li>
                </ul>
              </div>
            )}
            {ui.visible("vendor-form-959") && (
              <div className={ui.className("vendor-form-959", "tc")} data-native-key="vendor-form-959">
                <h5 data-native-key="vendor-form-960">
                  {ui.text("vendor-form-961", "Manifolds & LOT")}
                  <span data-native-key="vendor-form-962">{ui.text("vendor-form-963", "36")}</span>
                </h5>
                <ul data-native-key="vendor-form-964">
                  <li data-native-key="vendor-form-965">
                    {ui.text("vendor-form-966", "Auto changeover & PLC control")}
                    <span data-native-key="vendor-form-967">{ui.text("vendor-form-968", "2")}</span>
                  </li>
                  <li data-native-key="vendor-form-969">
                    {ui.text("vendor-form-970", "VOT manifolds")}
                    <span data-native-key="vendor-form-971">{ui.text("vendor-form-972", "5")}</span>
                  </li>
                  <li data-native-key="vendor-form-973">
                    {ui.text("vendor-form-974", "LOT cylinder manifolds (SCH80)")}
                    <span data-native-key="vendor-form-975">{ui.text("vendor-form-976", "18")}</span>
                  </li>
                  <li data-native-key="vendor-form-977">
                    {ui.text("vendor-form-978", "Manifold points (5 / 15 point)")}
                    <span data-native-key="vendor-form-979">{ui.text("vendor-form-980", "2")}</span>
                  </li>
                  <li data-native-key="vendor-form-981">
                    {ui.text("vendor-form-982", "LOT valves (ball, non-return)")}
                    <span data-native-key="vendor-form-983">{ui.text("vendor-form-984", "4")}</span>
                  </li>
                  <li data-native-key="vendor-form-985">
                    {ui.text("vendor-form-986", "LOT adaptors, hoses & pigtails")}
                    <span data-native-key="vendor-form-987">{ui.text("vendor-form-988", "5")}</span>
                  </li>
                </ul>
              </div>
            )}
            {ui.visible("vendor-form-989") && (
              <div className={ui.className("vendor-form-989", "tc")} data-native-key="vendor-form-989">
                <h5 data-native-key="vendor-form-990">
                  {ui.text("vendor-form-991", "Filters & strainers")}
                  <span data-native-key="vendor-form-992">{ui.text("vendor-form-993", "28")}</span>
                </h5>
                <ul data-native-key="vendor-form-994">
                  <li data-native-key="vendor-form-995">
                    {ui.text("vendor-form-996", "Liquid-line filter skids (valve + strainer + sight glass)")}
                    <span data-native-key="vendor-form-997">{ui.text("vendor-form-998", "3")}</span>
                  </li>
                  <li data-native-key="vendor-form-999">
                    {ui.text("vendor-form-1000", "Contaminant separators (Filter Right)")}
                    <span data-native-key="vendor-form-1001">{ui.text("vendor-form-1002", "4")}</span>
                  </li>
                  <li data-native-key="vendor-form-1003">
                    {ui.text("vendor-form-1004", "Y-strainers")}
                    <span data-native-key="vendor-form-1005">{ui.text("vendor-form-1006", "5")}</span>
                  </li>
                  <li data-native-key="vendor-form-1007">
                    {ui.text("vendor-form-1008", "Gas filters & filter elements")}
                    <span data-native-key="vendor-form-1009">{ui.text("vendor-form-1010", "16")}</span>
                  </li>
                </ul>
              </div>
            )}
            {ui.visible("vendor-form-1011") && (
              <div className={ui.className("vendor-form-1011", "tc")} data-native-key="vendor-form-1011">
                <h5 data-native-key="vendor-form-1012">
                  {ui.text("vendor-form-1013", "Regulators")}
                  <span data-native-key="vendor-form-1014">{ui.text("vendor-form-1015", "25")}</span>
                </h5>
                <ul data-native-key="vendor-form-1016">
                  <li data-native-key="vendor-form-1017">
                    {ui.text("vendor-form-1018", "Pressure reducing stations (Regu Right)")}
                    <span data-native-key="vendor-form-1019">{ui.text("vendor-form-1020", "8")}</span>
                  </li>
                  <li data-native-key="vendor-form-1021">
                    {ui.text("vendor-form-1022", "Slam-shut & ratio regulators")}
                    <span data-native-key="vendor-form-1023">{ui.text("vendor-form-1024", "2")}</span>
                  </li>
                  <li data-native-key="vendor-form-1025">
                    {ui.text("vendor-form-1026", "Vanaz regulators")}
                    <span data-native-key="vendor-form-1027">{ui.text("vendor-form-1028", "5")}</span>
                  </li>
                  <li data-native-key="vendor-form-1029">
                    {ui.text("vendor-form-1030", "Standby / add-on regulators")}
                    <span data-native-key="vendor-form-1031">{ui.text("vendor-form-1032", "1")}</span>
                  </li>
                  <li data-native-key="vendor-form-1033">
                    {ui.text("vendor-form-1034", "Line & cylinder regulators (BSP / flanged / low-pressure)")}
                    <span data-native-key="vendor-form-1035">{ui.text("vendor-form-1036", "9")}</span>
                  </li>
                </ul>
              </div>
            )}
            {ui.visible("vendor-form-1037") && (
              <div className={ui.className("vendor-form-1037", "tc")} data-native-key="vendor-form-1037">
                <h5 data-native-key="vendor-form-1038">
                  {ui.text("vendor-form-1039", "Valves")}
                  <span data-native-key="vendor-form-1040">{ui.text("vendor-form-1041", "71")}</span>
                </h5>
                <ul data-native-key="vendor-form-1042">
                  <li data-native-key="vendor-form-1043">
                    {ui.text("vendor-form-1044", "Ball valves – stainless & brass (Omega, threaded)")}
                    <span data-native-key="vendor-form-1045">{ui.text("vendor-form-1046", "10")}</span>
                  </li>
                  <li data-native-key="vendor-form-1047">
                    {ui.text("vendor-form-1048", "Excess-flow & remote-operated valves")}
                    <span data-native-key="vendor-form-1049">{ui.text("vendor-form-1050", "4")}</span>
                  </li>
                  <li data-native-key="vendor-form-1051">
                    {ui.text("vendor-form-1052", "Non-return & check valves")}
                    <span data-native-key="vendor-form-1053">{ui.text("vendor-form-1054", "17")}</span>
                  </li>
                  <li data-native-key="vendor-form-1055">
                    {ui.text("vendor-form-1056", "Butterfly valves")}
                    <span data-native-key="vendor-form-1057">{ui.text("vendor-form-1058", "8")}</span>
                  </li>
                  <li data-native-key="vendor-form-1059">
                    {ui.text("vendor-form-1060", "Over-pressure, pop-action & limiting orifice")}
                    <span data-native-key="vendor-form-1061">{ui.text("vendor-form-1062", "4")}</span>
                  </li>
                  <li data-native-key="vendor-form-1063">
                    {ui.text(
                      "vendor-form-1064",
                      "Ball valves – carbon steel (flanged, socket-weld, threaded)",
                    )}
                    <span data-native-key="vendor-form-1065">{ui.text("vendor-form-1066", "18")}</span>
                  </li>
                  <li data-native-key="vendor-form-1067">
                    {ui.text("vendor-form-1068", "Drain, deluge, diaphragm & other valves")}
                    <span data-native-key="vendor-form-1069">{ui.text("vendor-form-1070", "10")}</span>
                  </li>
                </ul>
              </div>
            )}
            {ui.visible("vendor-form-1071") && (
              <div className={ui.className("vendor-form-1071", "tc")} data-native-key="vendor-form-1071">
                <h5 data-native-key="vendor-form-1072">
                  {ui.text("vendor-form-1073", "Pipes & fittings")}
                  <span data-native-key="vendor-form-1074">{ui.text("vendor-form-1075", "198")}</span>
                </h5>
                <ul data-native-key="vendor-form-1076">
                  <li data-native-key="vendor-form-1077">
                    {ui.text("vendor-form-1078", "Flow Right Mini off-take systems")}
                    <span data-native-key="vendor-form-1079">{ui.text("vendor-form-1080", "4")}</span>
                  </li>
                  <li data-native-key="vendor-form-1081">
                    {ui.text("vendor-form-1082", "Pipe supply & erection (labour included)")}
                    <span data-native-key="vendor-form-1083">{ui.text("vendor-form-1084", "2")}</span>
                  </li>
                  <li data-native-key="vendor-form-1085">
                    {ui.text("vendor-form-1086", "Hoses & quick couplings")}
                    <span data-native-key="vendor-form-1087">{ui.text("vendor-form-1088", "17")}</span>
                  </li>
                  <li data-native-key="vendor-form-1089">
                    {ui.text("vendor-form-1090", "Welding, cutting tools & consumables")}
                    <span data-native-key="vendor-form-1091">{ui.text("vendor-form-1092", "17")}</span>
                  </li>
                  <li data-native-key="vendor-form-1093">
                    {ui.text("vendor-form-1094", "Flanges & gaskets")}
                    <span data-native-key="vendor-form-1095">{ui.text("vendor-form-1096", "24")}</span>
                  </li>
                  <li data-native-key="vendor-form-1097">
                    {ui.text("vendor-form-1098", "Nipples")}
                    <span data-native-key="vendor-form-1099">{ui.text("vendor-form-1100", "26")}</span>
                  </li>
                  <li data-native-key="vendor-form-1101">
                    {ui.text("vendor-form-1102", "Adaptors")}
                    <span data-native-key="vendor-form-1103">{ui.text("vendor-form-1104", "6")}</span>
                  </li>
                  <li data-native-key="vendor-form-1105">
                    {ui.text("vendor-form-1106", "Clamps, U-bolts, brackets & supports")}
                    <span data-native-key="vendor-form-1107">{ui.text("vendor-form-1108", "15")}</span>
                  </li>
                  <li data-native-key="vendor-form-1109">
                    {ui.text("vendor-form-1110", "Nuts, bolts & fasteners")}
                    <span data-native-key="vendor-form-1111">{ui.text("vendor-form-1112", "4")}</span>
                  </li>
                  <li data-native-key="vendor-form-1113">
                    {ui.text("vendor-form-1114", "Elbows, tees, sockets, reducers & bends")}
                    <span data-native-key="vendor-form-1115">{ui.text("vendor-form-1116", "56")}</span>
                  </li>
                  <li data-native-key="vendor-form-1117">
                    {ui.text("vendor-form-1118", "SS pipes")}
                    <span data-native-key="vendor-form-1119">{ui.text("vendor-form-1120", "9")}</span>
                  </li>
                  <li data-native-key="vendor-form-1121">
                    {ui.text("vendor-form-1122", "Square-section MS pipes")}
                    <span data-native-key="vendor-form-1123">{ui.text("vendor-form-1124", "2")}</span>
                  </li>
                  <li data-native-key="vendor-form-1125">
                    {ui.text("vendor-form-1126", "Seamless pipes (SCH 80)")}
                    <span data-native-key="vendor-form-1127">{ui.text("vendor-form-1128", "6")}</span>
                  </li>
                  <li data-native-key="vendor-form-1129">
                    {ui.text("vendor-form-1130", "MS pipes – 'C' class / ERW / general")}
                    <span data-native-key="vendor-form-1131">{ui.text("vendor-form-1132", "7")}</span>
                  </li>
                  <li data-native-key="vendor-form-1133">
                    {ui.text("vendor-form-1134", "Insurance, packing & miscellaneous")}
                    <span data-native-key="vendor-form-1135">{ui.text("vendor-form-1136", "3")}</span>
                  </li>
                </ul>
              </div>
            )}
            {ui.visible("vendor-form-1137") && (
              <div className={ui.className("vendor-form-1137", "tc")} data-native-key="vendor-form-1137">
                <h5 data-native-key="vendor-form-1138">
                  {ui.text("vendor-form-1139", "Gauges & instruments")}
                  <span data-native-key="vendor-form-1140">{ui.text("vendor-form-1141", "35")}</span>
                </h5>
                <ul data-native-key="vendor-form-1142">
                  <li data-native-key="vendor-form-1143">
                    {ui.text("vendor-form-1144", "Level gauges & switches")}
                    <span data-native-key="vendor-form-1145">{ui.text("vendor-form-1146", "2")}</span>
                  </li>
                  <li data-native-key="vendor-form-1147">
                    {ui.text("vendor-form-1148", "Gas meters, flow meters & volume converters")}
                    <span data-native-key="vendor-form-1149">{ui.text("vendor-form-1150", "9")}</span>
                  </li>
                  <li data-native-key="vendor-form-1151">
                    {ui.text("vendor-form-1152", "Pressure transmitters")}
                    <span data-native-key="vendor-form-1153">{ui.text("vendor-form-1154", "3")}</span>
                  </li>
                  <li data-native-key="vendor-form-1155">
                    {ui.text("vendor-form-1156", "Pressure switches & DP indicators")}
                    <span data-native-key="vendor-form-1157">{ui.text("vendor-form-1158", "7")}</span>
                  </li>
                  <li data-native-key="vendor-form-1159">
                    {ui.text("vendor-form-1160", "Temperature gauges")}
                    <span data-native-key="vendor-form-1161">{ui.text("vendor-form-1162", "1")}</span>
                  </li>
                  <li data-native-key="vendor-form-1163">
                    {ui.text("vendor-form-1164", "Pressure gauges")}
                    <span data-native-key="vendor-form-1165">{ui.text("vendor-form-1166", "13")}</span>
                  </li>
                </ul>
              </div>
            )}
            {ui.visible("vendor-form-1167") && (
              <div className={ui.className("vendor-form-1167", "tc")} data-native-key="vendor-form-1167">
                <h5 data-native-key="vendor-form-1168">
                  {ui.text("vendor-form-1169", "Detection & safety")}
                  <span data-native-key="vendor-form-1170">{ui.text("vendor-form-1171", "37")}</span>
                </h5>
                <ul data-native-key="vendor-form-1172">
                  <li data-native-key="vendor-form-1173">
                    {ui.text("vendor-form-1174", "Safety relief & pop-action valves")}
                    <span data-native-key="vendor-form-1175">{ui.text("vendor-form-1176", "6")}</span>
                  </li>
                  <li data-native-key="vendor-form-1177">
                    {ui.text("vendor-form-1178", "Slam-shut, over-pressure & emergency shut-off")}
                    <span data-native-key="vendor-form-1179">{ui.text("vendor-form-1180", "5")}</span>
                  </li>
                  <li data-native-key="vendor-form-1181">
                    {ui.text("vendor-form-1182", "Fire-safe ball valves")}
                    <span data-native-key="vendor-form-1183">{ui.text("vendor-form-1184", "13")}</span>
                  </li>
                  <li data-native-key="vendor-form-1185">
                    {ui.text("vendor-form-1186", "Fire detection & extinguishing")}
                    <span data-native-key="vendor-form-1187">{ui.text("vendor-form-1188", "7")}</span>
                  </li>
                  <li data-native-key="vendor-form-1189">
                    {ui.text("vendor-form-1190", "Gas leak detectors & alarms")}
                    <span data-native-key="vendor-form-1191">{ui.text("vendor-form-1192", "3")}</span>
                  </li>
                  <li data-native-key="vendor-form-1193">
                    {ui.text("vendor-form-1194", "Sensors (RTD, water level)")}
                    <span data-native-key="vendor-form-1195">{ui.text("vendor-form-1196", "2")}</span>
                  </li>
                  <li data-native-key="vendor-form-1197">
                    {ui.text("vendor-form-1198", "Safety signage & SOP boards")}
                    <span data-native-key="vendor-form-1199">{ui.text("vendor-form-1200", "1")}</span>
                  </li>
                </ul>
              </div>
            )}
            {ui.visible("vendor-form-1201") && (
              <div className={ui.className("vendor-form-1201", "tc")} data-native-key="vendor-form-1201">
                <h5 data-native-key="vendor-form-1202">
                  {ui.text("vendor-form-1203", "Electrical & cables")}
                  <span data-native-key="vendor-form-1204">{ui.text("vendor-form-1205", "39")}</span>
                </h5>
                <ul data-native-key="vendor-form-1206">
                  <li data-native-key="vendor-form-1207">
                    {ui.text("vendor-form-1208", "Instrument, signal & data cables")}
                    <span data-native-key="vendor-form-1209">{ui.text("vendor-form-1210", "4")}</span>
                  </li>
                  <li data-native-key="vendor-form-1211">
                    {ui.text("vendor-form-1212", "Cable trays, earthing & lighting")}
                    <span data-native-key="vendor-form-1213">{ui.text("vendor-form-1214", "4")}</span>
                  </li>
                  <li data-native-key="vendor-form-1215">
                    {ui.text("vendor-form-1216", "Control panels, starters & MCB")}
                    <span data-native-key="vendor-form-1217">{ui.text("vendor-form-1218", "5")}</span>
                  </li>
                  <li data-native-key="vendor-form-1219">
                    {ui.text("vendor-form-1220", "Blowers, pumps & motors")}
                    <span data-native-key="vendor-form-1221">{ui.text("vendor-form-1222", "6")}</span>
                  </li>
                  <li data-native-key="vendor-form-1223">
                    {ui.text("vendor-form-1224", "Boiler electricals")}
                    <span data-native-key="vendor-form-1225">{ui.text("vendor-form-1226", "1")}</span>
                  </li>
                  <li data-native-key="vendor-form-1227">
                    {ui.text("vendor-form-1228", "Masonry (filed here in Zoho — to review)")}
                    <span data-native-key="vendor-form-1229">{ui.text("vendor-form-1230", "1")}</span>
                  </li>
                  <li data-native-key="vendor-form-1231">
                    {ui.text("vendor-form-1232", "Power & control cables, wires")}
                    <span data-native-key="vendor-form-1233">{ui.text("vendor-form-1234", "18")}</span>
                  </li>
                </ul>
              </div>
            )}
            {ui.visible("vendor-form-1235") && (
              <div className={ui.className("vendor-form-1235", "tc")} data-native-key="vendor-form-1235">
                <h5 data-native-key="vendor-form-1236">
                  {ui.text("vendor-form-1237", "Boilers & heaters")}
                  <span data-native-key="vendor-form-1238">{ui.text("vendor-form-1239", "6")}</span>
                </h5>
                <ul data-native-key="vendor-form-1240">
                  <li data-native-key="vendor-form-1241">
                    {ui.text("vendor-form-1242", "Packaged boilers")}
                    <span data-native-key="vendor-form-1243">{ui.text("vendor-form-1244", "2")}</span>
                  </li>
                  <li data-native-key="vendor-form-1245">
                    {ui.text("vendor-form-1246", "Hot-water generators & heaters")}
                    <span data-native-key="vendor-form-1247">{ui.text("vendor-form-1248", "2")}</span>
                  </li>
                  <li data-native-key="vendor-form-1249">
                    {ui.text("vendor-form-1250", "Boiler tests & mounted instruments")}
                    <span data-native-key="vendor-form-1251">{ui.text("vendor-form-1252", "2")}</span>
                  </li>
                </ul>
              </div>
            )}
            {ui.visible("vendor-form-1253") && (
              <div className={ui.className("vendor-form-1253", "tc")} data-native-key="vendor-form-1253">
                <h5 data-native-key="vendor-form-1254">
                  {ui.text("vendor-form-1255", "Civil & fabrication")}
                  <span data-native-key="vendor-form-1256">{ui.text("vendor-form-1257", "74")}</span>
                </h5>
                <ul data-native-key="vendor-form-1258">
                  <li data-native-key="vendor-form-1259">
                    {ui.text("vendor-form-1260", "Lifting & handling (scissor lift, pallet truck)")}
                    <span data-native-key="vendor-form-1261">{ui.text("vendor-form-1262", "5")}</span>
                  </li>
                  <li data-native-key="vendor-form-1263">
                    {ui.text("vendor-form-1264", "Earthwork & backfilling")}
                    <span data-native-key="vendor-form-1265">{ui.text("vendor-form-1266", "3")}</span>
                  </li>
                  <li data-native-key="vendor-form-1267">
                    {ui.text("vendor-form-1268", "Concrete, masonry, plaster & flooring")}
                    <span data-native-key="vendor-form-1269">{ui.text("vendor-form-1270", "11")}</span>
                  </li>
                  <li data-native-key="vendor-form-1271">
                    {ui.text("vendor-form-1272", "Roofing & insert plates")}
                    <span data-native-key="vendor-form-1273">{ui.text("vendor-form-1274", "2")}</span>
                  </li>
                  <li data-native-key="vendor-form-1275">
                    {ui.text("vendor-form-1276", "Anchor bolts, nuts & fasteners")}
                    <span data-native-key="vendor-form-1277">{ui.text("vendor-form-1278", "14")}</span>
                  </li>
                  <li data-native-key="vendor-form-1279">
                    {ui.text("vendor-form-1280", "Fire-fighting nozzles, sight glass & orifice")}
                    <span data-native-key="vendor-form-1281">{ui.text("vendor-form-1282", "7")}</span>
                  </li>
                  <li data-native-key="vendor-form-1283">
                    {ui.text("vendor-form-1284", "Structural steel – angles, channels, plates, bars")}
                    <span data-native-key="vendor-form-1285">{ui.text("vendor-form-1286", "16")}</span>
                  </li>
                  <li data-native-key="vendor-form-1287">
                    {ui.text("vendor-form-1288", "MS pipe short pieces & weld fittings")}
                    <span data-native-key="vendor-form-1289">{ui.text("vendor-form-1290", "9")}</span>
                  </li>
                  <li data-native-key="vendor-form-1291">
                    {ui.text("vendor-form-1292", "Paint, signage, jointing sheets & tools")}
                    <span data-native-key="vendor-form-1293">{ui.text("vendor-form-1294", "7")}</span>
                  </li>
                </ul>
              </div>
            )}
            {ui.visible("vendor-form-1295") && (
              <div className={ui.className("vendor-form-1295", "tc")} data-native-key="vendor-form-1295">
                <h5 data-native-key="vendor-form-1296">
                  {ui.text("vendor-form-1297", "Services & labour")}
                  <span data-native-key="vendor-form-1298">{ui.text("vendor-form-1299", "51")}</span>
                </h5>
                <ul data-native-key="vendor-form-1300">
                  <li data-native-key="vendor-form-1301">
                    {ui.text("vendor-form-1302", "Civil labour & site works")}
                    <span data-native-key="vendor-form-1303">{ui.text("vendor-form-1304", "12")}</span>
                  </li>
                  <li data-native-key="vendor-form-1305">
                    {ui.text("vendor-form-1306", "Installation, testing & commissioning")}
                    <span data-native-key="vendor-form-1307">{ui.text("vendor-form-1308", "10")}</span>
                  </li>
                  <li data-native-key="vendor-form-1309">
                    {ui.text("vendor-form-1310", "Freight, transport & loading")}
                    <span data-native-key="vendor-form-1311">{ui.text("vendor-form-1312", "8")}</span>
                  </li>
                  <li data-native-key="vendor-form-1313">
                    {ui.text("vendor-form-1314", "Licences, certification & consultancy")}
                    <span data-native-key="vendor-form-1315">{ui.text("vendor-form-1316", "4")}</span>
                  </li>
                  <li data-native-key="vendor-form-1317">
                    {ui.text("vendor-form-1318", "Pipeline, painting & job-work labour")}
                    <span data-native-key="vendor-form-1319">{ui.text("vendor-form-1320", "7")}</span>
                  </li>
                  <li data-native-key="vendor-form-1321">
                    {ui.text("vendor-form-1322", "Insurance, rentals & service fees")}
                    <span data-native-key="vendor-form-1323">{ui.text("vendor-form-1324", "10")}</span>
                  </li>
                </ul>
              </div>
            )}
            {ui.visible("vendor-form-1325") && (
              <div className={ui.className("vendor-form-1325", "tc")} data-native-key="vendor-form-1325">
                <h5 data-native-key="vendor-form-1326">
                  {ui.text("vendor-form-1327", "Adjustments")}
                  <span data-native-key="vendor-form-1328">{ui.text("vendor-form-1329", "5")}</span>
                </h5>
                <ul data-native-key="vendor-form-1330">
                  <li data-native-key="vendor-form-1331">
                    {ui.text("vendor-form-1332", "Energy-saving & recovery equipment")}
                    <span data-native-key="vendor-form-1333">{ui.text("vendor-form-1334", "2")}</span>
                  </li>
                  <li data-native-key="vendor-form-1335">
                    {ui.text("vendor-form-1336", "Charges & adjustments")}
                    <span data-native-key="vendor-form-1337">{ui.text("vendor-form-1338", "3")}</span>
                  </li>
                </ul>
              </div>
            )}
            {ui.visible("vendor-form-1339") && (
              <div className={ui.className("vendor-form-1339", "tc")} data-native-key="vendor-form-1339">
                <h5 data-native-key="vendor-form-1340">
                  {ui.text("vendor-form-1341", "Other")}
                  <span data-native-key="vendor-form-1342">{ui.text("vendor-form-1343", "134")}</span>
                </h5>
                <ul data-native-key="vendor-form-1344">
                  <li data-native-key="vendor-form-1345">
                    {ui.text("vendor-form-1346", "To be reviewed (unclear names / part codes)")}
                    <span data-native-key="vendor-form-1347">{ui.text("vendor-form-1348", "6")}</span>
                  </li>
                  <li data-native-key="vendor-form-1349">
                    {ui.text("vendor-form-1350", "Vehicles & trailers")}
                    <span data-native-key="vendor-form-1351">{ui.text("vendor-form-1352", "4")}</span>
                  </li>
                  <li data-native-key="vendor-form-1353">
                    {ui.text("vendor-form-1354", "Insurance, audit & statutory fees")}
                    <span data-native-key="vendor-form-1355">{ui.text("vendor-form-1356", "6")}</span>
                  </li>
                  <li data-native-key="vendor-form-1357">
                    {ui.text("vendor-form-1358", "Burner, boiler & combustion equipment")}
                    <span data-native-key="vendor-form-1359">{ui.text("vendor-form-1360", "11")}</span>
                  </li>
                  <li data-native-key="vendor-form-1361">
                    {ui.text("vendor-form-1362", "Gas spares (PCB, multiblock, probes, RTD)")}
                    <span data-native-key="vendor-form-1363">{ui.text("vendor-form-1364", "8")}</span>
                  </li>
                  <li data-native-key="vendor-form-1365">
                    {ui.text("vendor-form-1366", "Regulation, liquid traps, arrestors & flexibles")}
                    <span data-native-key="vendor-form-1367">{ui.text("vendor-form-1368", "20")}</span>
                  </li>
                  <li data-native-key="vendor-form-1369">
                    {ui.text("vendor-form-1370", "Electrical & control (contactors, MCB, batteries)")}
                    <span data-native-key="vendor-form-1371">{ui.text("vendor-form-1372", "16")}</span>
                  </li>
                  <li data-native-key="vendor-form-1373">
                    {ui.text("vendor-form-1374", "Paints, thinners & adhesives")}
                    <span data-native-key="vendor-form-1375">{ui.text("vendor-form-1376", "14")}</span>
                  </li>
                  <li data-native-key="vendor-form-1377">
                    {ui.text("vendor-form-1378", "Civil, flooring & site work")}
                    <span data-native-key="vendor-form-1379">{ui.text("vendor-form-1380", "5")}</span>
                  </li>
                  <li data-native-key="vendor-form-1381">
                    {ui.text("vendor-form-1382", "MS weld fittings & short pieces")}
                    <span data-native-key="vendor-form-1383">{ui.text("vendor-form-1384", "6")}</span>
                  </li>
                  <li data-native-key="vendor-form-1385">
                    {ui.text("vendor-form-1386", "Tools, cutting wheels, PPE & consumables")}
                    <span data-native-key="vendor-form-1387">{ui.text("vendor-form-1388", "38")}</span>
                  </li>
                </ul>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
