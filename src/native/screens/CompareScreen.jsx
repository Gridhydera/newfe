// Native JSX migrated from the supplied Grid design. No HTML parser or runtime scripts.
export default function CompareScreen({ ui }) {
  return (
    <div className="native-document native-outer" data-native-screen="compare">
      <section
        className={ui.className("compare-1", "mockup-section active")}
        id={"compare"}
        data-native-key="compare-1"
      >
        <div className={ui.className("compare-2", "app-shell")} data-native-key="compare-2">
          <aside className={ui.className("compare-3", "app-side")} data-native-key="compare-3">
            {ui.text("compare-4", "\n  ")}
            <a
              className={ui.className("compare-5", "brand")}
              href={"#overview"}
              title={"Back to the overview"}
              data-native-key="compare-5"
              onClick={(event) => ui.activate("compare-5", event)}
            >
              <span
                className={ui.className("compare-6", "brand-logo")}
                role={"img"}
                aria-label={"Clear Energy"}
                data-native-key="compare-6"
                onClick={(event) => ui.activate("compare-6", event)}
              ></span>
            </a>
            {ui.text("compare-7", "\n  ")}
            <nav className={ui.className("compare-8", "app-nav")} data-native-key="compare-8">
              {ui.text("compare-9", "\n    ")}
              <div className={ui.className("compare-10", "nav-group")} data-native-key="compare-10">
                <a
                  className={ui.className("compare-11", "nav-item")}
                  href={"#today"}
                  data-v4tab={"today"}
                  title={"Opens web tab 21 · Today"}
                  data-native-key="compare-11"
                  onClick={(event) => ui.activate("compare-11", event)}
                >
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
                    data-native-key="compare-12"
                  >
                    <circle cx={"12"} cy={"12"} r={"10"} data-native-key="compare-13"></circle>
                    <path d={"M12 6v6l4 2"} data-native-key="compare-14"></path>
                  </svg>
                  {ui.text("compare-15", "Today ")}
                  <span
                    className={ui.className("compare-16", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="compare-16"
                  >
                    {ui.text("compare-17", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("compare-18", "nav-item")}
                  href={"#dashboard"}
                  data-v4tab={"dashboard"}
                  title={"Opens web tab 22 · Dashboard"}
                  data-native-key="compare-18"
                  onClick={(event) => ui.activate("compare-18", event)}
                >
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
                    data-native-key="compare-19"
                  >
                    <rect x={"3"} y={"3"} width={"7"} height={"7"} data-native-key="compare-20"></rect>
                    <rect x={"14"} y={"3"} width={"7"} height={"7"} data-native-key="compare-21"></rect>
                    <rect x={"3"} y={"14"} width={"7"} height={"7"} data-native-key="compare-22"></rect>
                    <rect x={"14"} y={"14"} width={"7"} height={"7"} data-native-key="compare-23"></rect>
                  </svg>
                  {ui.text("compare-24", "Dashboard ")}
                  <span
                    className={ui.className("compare-25", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="compare-25"
                  >
                    {ui.text("compare-26", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("compare-27", "nav-item")}
                  href={"#task-filters"}
                  data-v4tab={"task-filters"}
                  title={"Opens web tab 15 · Task filters"}
                  data-native-key="compare-27"
                  onClick={(event) => ui.activate("compare-27", event)}
                >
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
                    data-native-key="compare-28"
                  >
                    <rect
                      x={"3"}
                      y={"3"}
                      width={"18"}
                      height={"18"}
                      rx={"2"}
                      data-native-key="compare-29"
                    ></rect>
                    <path d={"M9 11l2 2 4-4"} data-native-key="compare-30"></path>
                  </svg>
                  {ui.text("compare-31", "Tasks")}
                  <span
                    className={ui.className("compare-32", "cnt")}
                    data-v6cnt={"task-filters"}
                    data-native-key="compare-32"
                    onClick={(event) => ui.activate("compare-32", event)}
                  >
                    {ui.text("compare-33", "11")}
                  </span>
                </a>
                <a
                  className={ui.className("compare-34", "nav-item")}
                  href={"#leads"}
                  data-v4tab={"leads"}
                  title={"Opens web tab 1 · Leads grid"}
                  data-native-key="compare-34"
                  onClick={(event) => ui.activate("compare-34", event)}
                >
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
                    data-native-key="compare-35"
                  >
                    <path d={"M3 3v18h18M7 14l4-4 4 4 5-5"} data-native-key="compare-36"></path>
                  </svg>
                  {ui.text("compare-37", "Leads")}
                  <span
                    className={ui.className("compare-38", "cnt")}
                    data-v6cnt={"leads"}
                    data-native-key="compare-38"
                    onClick={(event) => ui.activate("compare-38", event)}
                  >
                    {ui.text("compare-39", "26")}
                  </span>
                </a>
                <a
                  className={ui.className("compare-40", "nav-item active")}
                  href={"#vendors"}
                  data-v4tab={"vendors"}
                  title={"Opens web tab 4 · Vendors"}
                  data-native-key="compare-40"
                  onClick={(event) => ui.activate("compare-40", event)}
                >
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
                    data-native-key="compare-41"
                  >
                    <path d={"M3 7h11v8H3zM14 10h4l3 3v2h-7z"} data-native-key="compare-42"></path>
                    <circle cx={"7"} cy={"17"} r={"2"} data-native-key="compare-43"></circle>
                    <circle cx={"17"} cy={"17"} r={"2"} data-native-key="compare-44"></circle>
                  </svg>
                  {ui.text("compare-45", "Vendors")}
                  <span
                    className={ui.className("compare-46", "cnt")}
                    data-v6cnt={"vendors"}
                    data-native-key="compare-46"
                    onClick={(event) => ui.activate("compare-46", event)}
                  >
                    {ui.text("compare-47", "11")}
                  </span>
                </a>
                <a
                  className={ui.className("compare-48", "nav-item")}
                  href={"#inventory"}
                  data-v4tab={"inventory"}
                  title={"Opens web tab 24 · Inventory"}
                  data-native-key="compare-48"
                  onClick={(event) => ui.activate("compare-48", event)}
                >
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
                    data-native-key="compare-49"
                  >
                    <path d={"M21 8l-9-5-9 5v8l9 5 9-5z"} data-native-key="compare-50"></path>
                    <path d={"M3 8l9 5 9-5M12 13v8"} data-native-key="compare-51"></path>
                  </svg>
                  {ui.text("compare-52", "Inventory ")}
                  <span
                    className={ui.className("compare-53", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="compare-53"
                  >
                    {ui.text("compare-54", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("compare-55", "nav-item")}
                  href={"#people"}
                  data-v4tab={"people"}
                  title={"Opens web tab 23 · People"}
                  data-native-key="compare-55"
                  onClick={(event) => ui.activate("compare-55", event)}
                >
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
                    data-native-key="compare-56"
                  >
                    <circle cx={"9"} cy={"7"} r={"4"} data-native-key="compare-57"></circle>
                    <path d={"M2 21v-2a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v2"} data-native-key="compare-58"></path>
                  </svg>
                  {ui.text("compare-59", "People ")}
                  <span
                    className={ui.className("compare-60", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="compare-60"
                  >
                    {ui.text("compare-61", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("compare-62", "nav-item")}
                  href={"#leave-appeals"}
                  data-v4tab={"leave-appeals"}
                  title={"Opens web tab 18 · Leave appeals"}
                  data-native-key="compare-62"
                  onClick={(event) => ui.activate("compare-62", event)}
                >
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
                    data-native-key="compare-63"
                  >
                    <rect
                      x={"3"}
                      y={"5"}
                      width={"18"}
                      height={"16"}
                      rx={"2"}
                      data-native-key="compare-64"
                    ></rect>
                    <path d={"M3 10h18M8 3v4M16 3v4M9 15l2 2 4-4"} data-native-key="compare-65"></path>
                  </svg>
                  {ui.text("compare-66", "Leave ")}
                  <span
                    className={ui.className("compare-67", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="compare-67"
                  >
                    {ui.text("compare-68", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("compare-69", "nav-item")}
                  href={"#field-activity"}
                  data-v4tab={"field-activity"}
                  title={"Opens tab 13 · Field Activity"}
                  data-native-key="compare-69"
                  onClick={(event) => ui.activate("compare-69", event)}
                >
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
                    data-native-key="compare-70"
                  >
                    <circle cx={"12"} cy={"10"} r={"3"} data-native-key="compare-71"></circle>
                    <path
                      d={"M12 2a8 8 0 0 0-8 8c0 6 8 12 8 12s8-6 8-12a8 8 0 0 0-8-8z"}
                      data-native-key="compare-72"
                    ></path>
                  </svg>
                  {ui.text("compare-73", "Field Activity")}
                </a>
                <a
                  className={ui.className("compare-74", "nav-item")}
                  href={"#announcements"}
                  data-v4tab={"announcements"}
                  title={"Opens web tab 19 · Announcements"}
                  data-native-key="compare-74"
                  onClick={(event) => ui.activate("compare-74", event)}
                >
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
                    data-native-key="compare-75"
                  >
                    <path
                      d={
                        "M3 11v2a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1zM15 8.5a5 5 0 0 1 0 7M18 6a8.5 8.5 0 0 1 0 12"
                      }
                      data-native-key="compare-76"
                    ></path>
                  </svg>
                  {ui.text("compare-77", "Announcements ")}
                  <span
                    className={ui.className("compare-78", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="compare-78"
                  >
                    {ui.text("compare-79", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("compare-80", "nav-item")}
                  href={"#reports"}
                  data-v4tab={"reports"}
                  title={"Opens web tab 10 · Reports & analytics"}
                  data-native-key="compare-80"
                  onClick={(event) => ui.activate("compare-80", event)}
                >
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
                    data-native-key="compare-81"
                  >
                    <path d={"M3 3v18h18"} data-native-key="compare-82"></path>
                    <rect x={"7"} y={"13"} width={"3"} height={"5"} data-native-key="compare-83"></rect>
                    <rect x={"12"} y={"9"} width={"3"} height={"9"} data-native-key="compare-84"></rect>
                    <rect x={"17"} y={"6"} width={"3"} height={"12"} data-native-key="compare-85"></rect>
                  </svg>
                  {ui.text("compare-86", "Reports")}
                </a>
              </div>
              {ui.text("compare-87", "\n    ")}
              <div className={ui.className("compare-88", "nav-group")} data-native-key="compare-88">
                <h6 data-native-key="compare-89">{ui.text("compare-90", "Admin")}</h6>
                <a
                  className={ui.className("compare-91", "nav-item")}
                  href={"#priority"}
                  data-v4tab={"priority"}
                  title={"Opens web tab 9 · Priority parameters"}
                  data-native-key="compare-91"
                  onClick={(event) => ui.activate("compare-91", event)}
                >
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
                    data-native-key="compare-92"
                  >
                    <path
                      d={"M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"}
                      data-native-key="compare-93"
                    ></path>
                  </svg>
                  {ui.text("compare-94", "Priority parameters")}
                </a>
                <a
                  className={ui.className("compare-95", "nav-item")}
                  href={"#masters"}
                  data-v4tab={"masters"}
                  title={"Opens web tab 11 · Masters"}
                  data-native-key="compare-95"
                  onClick={(event) => ui.activate("compare-95", event)}
                >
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
                    data-native-key="compare-96"
                  >
                    <ellipse cx={"12"} cy={"5"} rx={"8"} ry={"3"} data-native-key="compare-97"></ellipse>
                    <path
                      d={"M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"}
                      data-native-key="compare-98"
                    ></path>
                  </svg>
                  {ui.text("compare-99", "Masters")}
                  <span
                    className={ui.className("compare-100", "cnt v10cnt")}
                    title={"2 new items waiting for approval"}
                    data-native-key="compare-100"
                  >
                    {ui.text("compare-101", "2")}
                  </span>
                </a>
                <a
                  className={ui.className("compare-102", "nav-item")}
                  href={"#reporting-timings"}
                  data-v4tab={"reporting-timings:roles"}
                  title={"Opens web tab 20 · Settings › Roles & permissions"}
                  data-native-key="compare-102"
                  onClick={(event) => ui.activate("compare-102", event)}
                >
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
                    data-native-key="compare-103"
                  >
                    <path
                      d={"M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"}
                      data-native-key="compare-104"
                    ></path>
                    <path d={"M9 12l2 2 4-4"} data-native-key="compare-105"></path>
                  </svg>
                  {ui.text("compare-106", "Users & permissions")}
                </a>
                <a
                  className={ui.className("compare-107", "nav-item")}
                  href={"#reporting-timings"}
                  data-v4tab={"reporting-timings:offices"}
                  title={"Opens web tab 20 · Settings › Offices"}
                  data-native-key="compare-107"
                  onClick={(event) => ui.activate("compare-107", event)}
                >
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
                    data-native-key="compare-108"
                  >
                    <path
                      d={"M4 21V5l8-3v19M12 8h8v13M2 21h20M8 9h.01M8 13h.01M8 17h.01M16 12h.01M16 16h.01"}
                      data-native-key="compare-109"
                    ></path>
                  </svg>
                  {ui.text("compare-110", "Offices")}
                </a>
                <a
                  className={ui.className("compare-111", "nav-item")}
                  href={"#system-activity"}
                  data-v4tab={"system-activity"}
                  title={"Opens web tab 14 · System Activity"}
                  data-native-key="compare-111"
                  onClick={(event) => ui.activate("compare-111", event)}
                >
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
                    data-native-key="compare-112"
                  >
                    <path d={"M3 12h4l3-8 4 16 3-8h4"} data-native-key="compare-113"></path>
                  </svg>
                  {ui.text("compare-114", "System activity ")}
                  <span
                    className={ui.className("compare-115", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="compare-115"
                  >
                    {ui.text("compare-116", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("compare-117", "nav-item")}
                  href={"#reporting-timings"}
                  data-v4tab={"reporting-timings:timings"}
                  title={"Opens web tab 20 · Settings › Reporting timings"}
                  data-native-key="compare-117"
                  onClick={(event) => ui.activate("compare-117", event)}
                >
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
                    data-native-key="compare-118"
                  >
                    <circle cx={"12"} cy={"13"} r={"8"} data-native-key="compare-119"></circle>
                    <path d={"M12 9v4l2 2M10 2h4"} data-native-key="compare-120"></path>
                  </svg>
                  {ui.text("compare-121", "Reporting timings ")}
                  <span
                    className={ui.className("compare-122", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="compare-122"
                  >
                    {ui.text("compare-123", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("compare-124", "nav-item")}
                  href={"#reporting-timings"}
                  data-v4tab={"reporting-timings:general"}
                  title={"Opens web tab 20 · Settings › General"}
                  data-native-key="compare-124"
                  onClick={(event) => ui.activate("compare-124", event)}
                >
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
                    data-native-key="compare-125"
                  >
                    <circle cx={"12"} cy={"12"} r={"3"} data-native-key="compare-126"></circle>
                    <path
                      d={
                        "M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1 7 17M17 7l2.1-2.1"
                      }
                      data-native-key="compare-127"
                    ></path>
                  </svg>
                  {ui.text("compare-128", "Settings")}
                </a>
                <a
                  className={ui.className("compare-129", "nav-item")}
                  href={"#task-filters"}
                  data-v4tab={"task-filters:trash"}
                  title={"Opens web tab 15 · Admin › Trash"}
                  data-native-key="compare-129"
                  onClick={(event) => ui.activate("compare-129", event)}
                >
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
                    data-native-key="compare-130"
                  >
                    <path
                      d={"M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14M10 11v6M14 11v6"}
                      data-native-key="compare-131"
                    ></path>
                  </svg>
                  {ui.text("compare-132", "Trash ")}
                  <span
                    className={ui.className("compare-133", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="compare-133"
                  >
                    {ui.text("compare-134", "new")}
                  </span>
                </a>
              </div>
              {ui.text("compare-135", "\n  ")}
            </nav>
            {ui.text("compare-136", "\n  ")}
            <div
              className={ui.className("compare-137", "side-foot v5me")}
              role={"button"}
              tabIndex={"0"}
              aria-haspopup={"menu"}
              title={"Account · profile, help, sign out"}
              data-native-key="compare-137"
              onClick={(event) => ui.account(event)}
            >
              <div className={ui.className("compare-138", "avatar")} data-native-key="compare-138">
                {ui.identity("initials")}
              </div>
              <div data-native-key="compare-140">
                <div className={ui.className("compare-141", "ws-name")} data-native-key="compare-141">
                  {ui.identity("name")}
                </div>
                <div className={ui.className("compare-143", "ws-meta")} data-native-key="compare-143">
                  {ui.identity("meta")}
                </div>
              </div>
            </div>
            {ui.text("compare-145", "\n")}
          </aside>
          <div className={ui.className("compare-146", "app-main")} data-native-key="compare-146">
            <div className={ui.className("compare-147", "topbar")} data-native-key="compare-147">
              <div data-native-key="compare-148">
                <div className={ui.className("compare-149", "crumb")} data-native-key="compare-149">
                  <a
                    href={"#today"}
                    className={ui.className("compare-150", "v7cl")}
                    data-native-key="compare-150"
                    onClick={(event) => ui.activate("compare-150", event)}
                  >
                    {ui.text("compare-151", "Workspace")}
                  </a>
                  {ui.text("compare-152", " ")}
                  <i className={ui.className("compare-153", "v7cs")} data-native-key="compare-153">
                    {ui.text("compare-154", "›")}
                  </i>
                  {ui.text("compare-155", " ")}
                  <a
                    href={"#vendors"}
                    className={ui.className("compare-156", "v7cl")}
                    data-native-key="compare-156"
                    onClick={(event) => ui.activate("compare-156", event)}
                  >
                    {ui.text("compare-157", "Vendors")}
                  </a>
                  {ui.text("compare-158", " ")}
                  <i className={ui.className("compare-159", "v7cs")} data-native-key="compare-159">
                    {ui.text("compare-160", "›")}
                  </i>
                  {ui.text("compare-161", " ")}
                  <a
                    href={"#items"}
                    className={ui.className("compare-162", "v7cl")}
                    data-native-key="compare-162"
                    onClick={(event) => ui.activate("compare-162", event)}
                  >
                    {ui.text("compare-163", "Items")}
                  </a>
                  {ui.text("compare-164", " ")}
                  <i className={ui.className("compare-165", "v7cs")} data-native-key="compare-165">
                    {ui.text("compare-166", "›")}
                  </i>
                  {ui.text("compare-167", " ")}
                  <b data-native-key="compare-168">{ui.text("compare-169", "FM060000-D20")}</b>
                </div>
                <h1 data-native-key="compare-170">
                  {ui.heading("compare-171", "Gas filter Madas FM060000-D20 (DN20, 6 bar)")}
                </h1>
              </div>
              <span
                className={ui.className("compare-172", "pill stage")}
                style={{ marginLeft: "12px" }}
                data-native-key="compare-172"
              >
                {ui.text("compare-173", "Filters & strainers")}
              </span>
              <span className={ui.className("compare-174", "badge cr")} data-native-key="compare-174">
                {ui.text("compare-175", "3 vendor quotes")}
              </span>
              <div
                className={ui.className("compare-176", "cmdk")}
                role={"button"}
                tabIndex={"0"}
                title={"Search · ⌘K"}
                data-native-key="compare-176"
                onClick={(event) => ui.activate("compare-176", event)}
              >
                <svg
                  width={"16"}
                  height={"16"}
                  viewBox={"0 0 24 24"}
                  fill={"none"}
                  stroke={"currentColor"}
                  strokeWidth={"1.8"}
                  strokeLinecap={"round"}
                  strokeLinejoin={"round"}
                  data-native-key="compare-177"
                >
                  <circle cx={"11"} cy={"11"} r={"7"} data-native-key="compare-178"></circle>
                  <path d={"M20 20l-3.5-3.5"} data-native-key="compare-179"></path>
                </svg>
                {ui.text("compare-180", " Search leads, tasks, vendors… ")}
                <kbd data-native-key="compare-181">{ui.text("compare-182", "⌘K")}</kbd>
              </div>
            </div>
            {ui.text("compare-183", "\n")}
            <div className={ui.className("compare-184", "content")} data-native-key="compare-184">
              {ui.text("compare-185", "\n  ")}
              <div
                className={ui.className("compare-186", "grid2")}
                style={{ gridTemplateColumns: "minmax(0,1fr) 300px", alignItems: "start" }}
                data-native-key="compare-186"
              >
                {ui.text("compare-187", "\n    ")}
                <div className={ui.className("compare-188", "card v11box")} data-native-key="compare-188">
                  <h3
                    className={ui.className("compare-189", "v11h")}
                    aria-expanded={"true"}
                    tabIndex={"0"}
                    data-native-key="compare-189"
                    onClick={(event) => ui.fold("compare-189", event)}
                  >
                    {ui.text("compare-190", "Vendor quotes — side by side ")}
                    <small data-native-key="compare-191">{ui.text("compare-192", "lowest first")}</small>
                    <span className={ui.className("compare-193", "mk")} data-native-key="compare-193">
                      {ui.text("compare-194", "1")}
                    </span>
                    <button
                      type={"button"}
                      className={ui.className("compare-195", "v11chev")}
                      aria-label={"Fold or open this box"}
                      tabIndex={"-1"}
                      data-native-key="compare-195"
                      onClick={(event) => ui.activate("compare-195", event)}
                    ></button>
                  </h3>
                  {ui.text("compare-196", "\n      ")}
                  <div className={ui.className("compare-197", "qgrid")} data-native-key="compare-197">
                    <div
                      className={ui.className("compare-198", "card qcard l1")}
                      data-native-key="compare-198"
                    >
                      {ui.text("compare-199", "\n  ")}
                      <div
                        className={ui.className("compare-200", "mrow")}
                        style={{ alignItems: "flex-start" }}
                        data-native-key="compare-200"
                      >
                        <b style={{ fontSize: "13px" }} data-native-key="compare-201">
                          {ui.text("compare-202", "Gas-train dealer – Madas (Mumbai)")}
                        </b>
                        <span
                          className={ui.className("compare-203", "pill active")}
                          data-native-key="compare-203"
                        >
                          {ui.text("compare-204", "L1 · lowest")}
                        </span>
                      </div>
                      {ui.text("compare-205", "\n  ")}
                      <div
                        className={ui.className("compare-206", "stars")}
                        style={{ margin: "2px 0 6px" }}
                        data-native-key="compare-206"
                      >
                        {ui.text("compare-207", "★★★★★")}
                        <span
                          className={ui.className("compare-208", "off")}
                          data-native-key="compare-208"
                        ></span>
                      </div>
                      {ui.text("compare-209", "\n  ")}
                      <div className={ui.className("compare-210", "qprice")} data-native-key="compare-210">
                        {ui.text("compare-211", "₹3,049.65")}
                        <small data-native-key="compare-212">{ui.text("compare-213", " / No.")}</small>
                      </div>
                      {ui.text("compare-214", "\n  ")}
                      <dl
                        className={ui.className("compare-215", "kv")}
                        style={{ marginTop: "6px" }}
                        data-native-key="compare-215"
                      >
                        <dt data-native-key="compare-216">{ui.text("compare-217", "GST")}</dt>
                        <dd data-native-key="compare-218">{ui.text("compare-219", "18 % → ₹3,598.59")}</dd>
                        <dt data-native-key="compare-220">{ui.text("compare-221", "vs L1")}</dt>
                        <dd className={ui.className("compare-222", "")} data-native-key="compare-222">
                          {ui.text("compare-223", "—")}
                        </dd>
                        <dt data-native-key="compare-224">{ui.text("compare-225", "MOQ")}</dt>
                        <dd data-native-key="compare-226">{ui.text("compare-227", "1")}</dd>
                        <dt data-native-key="compare-228">{ui.text("compare-229", "Lead time")}</dt>
                        <dd data-native-key="compare-230">{ui.text("compare-231", "5 days")}</dd>
                        <dt data-native-key="compare-232">{ui.text("compare-233", "Valid till")}</dt>
                        <dd data-native-key="compare-234">{ui.text("compare-235", "31-Jan-2027")}</dd>
                        <dt data-native-key="compare-236">{ui.text("compare-237", "Terms")}</dt>
                        <dd data-native-key="compare-238">{ui.text("compare-239", "Against PI")}</dd>
                        <dt data-native-key="compare-240">{ui.text("compare-241", "Quoted on")}</dt>
                        <dd data-native-key="compare-242">{ui.text("compare-243", "18-Nov-2026")}</dd>
                        <dt data-native-key="compare-244">{ui.text("compare-245", "Last PO")}</dt>
                        <dd style={{ fontSize: "11px" }} data-native-key="compare-246">
                          {ui.text("compare-247", "PO-2026-039 · Aug-2026 · ₹3,049.65")}
                        </dd>
                        <dt data-native-key="compare-248">{ui.text("compare-249", "Document")}</dt>
                        <dd data-native-key="compare-250">
                          <a
                            href={"#"}
                            data-v4doc={"1"}
                            title={"Open Q-2026-118.pdf"}
                            data-native-key="compare-251"
                            onClick={(event) => ui.activate("compare-251", event)}
                          >
                            {ui.text("compare-252", "Q-2026-118.pdf")}
                          </a>
                        </dd>
                      </dl>
                      {ui.text("compare-253", "\n  ")}
                      <div
                        className={ui.className("compare-254", "toolbar")}
                        style={{ marginTop: "8px" }}
                        data-native-key="compare-254"
                      >
                        <button
                          className={ui.className("compare-255", "btn sm primary")}
                          style={{ flex: "1", justifyContent: "center" }}
                          type={"button"}
                          data-native-key="compare-255"
                          onClick={(event) => ui.activate("compare-255", event)}
                        >
                          <svg
                            width={"16"}
                            height={"16"}
                            viewBox={"0 0 24 24"}
                            fill={"none"}
                            stroke={"currentColor"}
                            strokeWidth={"1.8"}
                            strokeLinecap={"round"}
                            strokeLinejoin={"round"}
                            data-native-key="compare-256"
                          >
                            <path d={"M6 2h8l6 6v14H6z"} data-native-key="compare-257"></path>
                            <path d={"M14 2v6h6M9 13h6M9 17h6"} data-native-key="compare-258"></path>
                          </svg>
                          {ui.text("compare-259", " Raise PO")}
                        </button>
                        <a
                          className={ui.className("compare-260", "btn sm")}
                          href={"tel:+919000030031"}
                          title={"Call Gas-train dealer – Madas (Mumbai) · +91 90000 30031"}
                          aria-label={"Call Gas-train dealer – Madas (Mumbai)"}
                          data-native-key="compare-260"
                          onClick={(event) => ui.activate("compare-260", event)}
                        >
                          <svg
                            width={"16"}
                            height={"16"}
                            viewBox={"0 0 24 24"}
                            fill={"none"}
                            stroke={"currentColor"}
                            strokeWidth={"1.8"}
                            strokeLinecap={"round"}
                            strokeLinejoin={"round"}
                            data-native-key="compare-261"
                          >
                            <path
                              d={
                                "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.6a2 2 0 0 1-.5 2.1L8 9.7a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.8.3 1.7.5 2.6.7a2 2 0 0 1 1.7 2z"
                              }
                              data-native-key="compare-262"
                            ></path>
                          </svg>
                        </a>
                        <a
                          className={ui.className("compare-263", "btn sm")}
                          href={
                            "https://wa.me/919000030031?text=Hello%2C%20this%20is%20Sneha%20Verma%20from%20Clear%20Energy%20about%20your%20quote%20for%20Gas%20filter%20Madas%20FM060000-D20%20(DN20%2C%206%20bar)."
                          }
                          style={{ color: "#1E8E3E" }}
                          title={"WhatsApp Gas-train dealer – Madas (Mumbai) · +91 90000 30031"}
                          target={"_blank"}
                          rel={"noopener"}
                          aria-label={"WhatsApp Gas-train dealer – Madas (Mumbai)"}
                          data-native-key="compare-263"
                          onClick={(event) => ui.activate("compare-263", event)}
                        >
                          <svg
                            width={"13"}
                            height={"13"}
                            viewBox={"0 0 24 24"}
                            fill={"currentColor"}
                            data-native-key="compare-264"
                          >
                            <path
                              d={
                                "M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1l-.9 1.1c-.2.2-.3.2-.6.1-1.6-.8-2.9-2-3.9-3.7-.1-.3 0-.4.1-.6l.6-.8c.1-.2.1-.4 0-.6l-.9-2.1c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.1 1.1-1.1 2.7s1.2 3.2 1.3 3.4c.2.2 2.3 3.6 5.7 5 .8.3 1.4.5 1.9.7.8.2 1.5.2 2.1.1.6-.1 1.8-.8 2.1-1.5.3-.7.3-1.3.2-1.5-.1-.1-.3-.2-.7-.3zM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z"
                              }
                              data-native-key="compare-265"
                            ></path>
                          </svg>
                        </a>
                      </div>
                      {ui.text("compare-266", "\n")}
                    </div>
                    <div className={ui.className("compare-267", "card qcard ")} data-native-key="compare-267">
                      {ui.text("compare-268", "\n  ")}
                      <div
                        className={ui.className("compare-269", "mrow")}
                        style={{ alignItems: "flex-start" }}
                        data-native-key="compare-269"
                      >
                        <b style={{ fontSize: "13px" }} data-native-key="compare-270">
                          {ui.text("compare-271", "Valves & instrumentation stockist (Secunderabad)")}
                        </b>
                      </div>
                      {ui.text("compare-272", "\n  ")}
                      <div
                        className={ui.className("compare-273", "stars")}
                        style={{ margin: "2px 0 6px" }}
                        data-native-key="compare-273"
                      >
                        {ui.text("compare-274", "★★★")}
                        <span className={ui.className("compare-275", "off")} data-native-key="compare-275">
                          {ui.text("compare-276", "★★")}
                        </span>
                      </div>
                      {ui.text("compare-277", "\n  ")}
                      <div className={ui.className("compare-278", "qprice")} data-native-key="compare-278">
                        {ui.text("compare-279", "₹3,180.00")}
                        <small data-native-key="compare-280">{ui.text("compare-281", " / No.")}</small>
                      </div>
                      {ui.text("compare-282", "\n  ")}
                      <dl
                        className={ui.className("compare-283", "kv")}
                        style={{ marginTop: "6px" }}
                        data-native-key="compare-283"
                      >
                        <dt data-native-key="compare-284">{ui.text("compare-285", "GST")}</dt>
                        <dd data-native-key="compare-286">{ui.text("compare-287", "18 % → ₹3,752.40")}</dd>
                        <dt data-native-key="compare-288">{ui.text("compare-289", "vs L1")}</dt>
                        <dd className={ui.className("compare-290", "due-over")} data-native-key="compare-290">
                          {ui.text("compare-291", "+₹130.35 (+4.3 %)")}
                        </dd>
                        <dt data-native-key="compare-292">{ui.text("compare-293", "MOQ")}</dt>
                        <dd data-native-key="compare-294">{ui.text("compare-295", "5")}</dd>
                        <dt data-native-key="compare-296">{ui.text("compare-297", "Lead time")}</dt>
                        <dd data-native-key="compare-298">{ui.text("compare-299", "3 days")}</dd>
                        <dt data-native-key="compare-300">{ui.text("compare-301", "Valid till")}</dt>
                        <dd data-native-key="compare-302">{ui.text("compare-303", "31-Dec-2026")}</dd>
                        <dt data-native-key="compare-304">{ui.text("compare-305", "Terms")}</dt>
                        <dd data-native-key="compare-306">{ui.text("compare-307", "Against PI")}</dd>
                        <dt data-native-key="compare-308">{ui.text("compare-309", "Quoted on")}</dt>
                        <dd data-native-key="compare-310">{ui.text("compare-311", "26-Nov-2026")}</dd>
                        <dt data-native-key="compare-312">{ui.text("compare-313", "Last PO")}</dt>
                        <dd style={{ fontSize: "11px" }} data-native-key="compare-314">
                          {ui.text("compare-315", "—")}
                        </dd>
                        <dt data-native-key="compare-316">{ui.text("compare-317", "Document")}</dt>
                        <dd data-native-key="compare-318">
                          <a
                            href={"#"}
                            data-v4doc={"1"}
                            title={"Open WhatsApp quote"}
                            data-native-key="compare-319"
                            onClick={(event) => ui.activate("compare-319", event)}
                          >
                            {ui.text("compare-320", "WhatsApp quote")}
                          </a>
                        </dd>
                      </dl>
                      {ui.text("compare-321", "\n  ")}
                      <div
                        className={ui.className("compare-322", "toolbar")}
                        style={{ marginTop: "8px" }}
                        data-native-key="compare-322"
                      >
                        <button
                          className={ui.className("compare-323", "btn sm ")}
                          style={{ flex: "1", justifyContent: "center" }}
                          type={"button"}
                          data-native-key="compare-323"
                          onClick={(event) => ui.activate("compare-323", event)}
                        >
                          <svg
                            width={"16"}
                            height={"16"}
                            viewBox={"0 0 24 24"}
                            fill={"none"}
                            stroke={"currentColor"}
                            strokeWidth={"1.8"}
                            strokeLinecap={"round"}
                            strokeLinejoin={"round"}
                            data-native-key="compare-324"
                          >
                            <path d={"M6 2h8l6 6v14H6z"} data-native-key="compare-325"></path>
                            <path d={"M14 2v6h6M9 13h6M9 17h6"} data-native-key="compare-326"></path>
                          </svg>
                          {ui.text("compare-327", " Raise PO")}
                        </button>
                        <a
                          className={ui.className("compare-328", "btn sm")}
                          href={"tel:+919000030038"}
                          title={"Call Valves & instrumentation stockist (Secunderabad) · +91 90000 30038"}
                          aria-label={"Call Valves & instrumentation stockist (Secunderabad)"}
                          data-native-key="compare-328"
                          onClick={(event) => ui.activate("compare-328", event)}
                        >
                          <svg
                            width={"16"}
                            height={"16"}
                            viewBox={"0 0 24 24"}
                            fill={"none"}
                            stroke={"currentColor"}
                            strokeWidth={"1.8"}
                            strokeLinecap={"round"}
                            strokeLinejoin={"round"}
                            data-native-key="compare-329"
                          >
                            <path
                              d={
                                "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.6a2 2 0 0 1-.5 2.1L8 9.7a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.8.3 1.7.5 2.6.7a2 2 0 0 1 1.7 2z"
                              }
                              data-native-key="compare-330"
                            ></path>
                          </svg>
                        </a>
                        <a
                          className={ui.className("compare-331", "btn sm")}
                          href={
                            "https://wa.me/919000030038?text=Hello%2C%20this%20is%20Sneha%20Verma%20from%20Clear%20Energy%20about%20your%20quote%20for%20Gas%20filter%20Madas%20FM060000-D20%20(DN20%2C%206%20bar)."
                          }
                          style={{ color: "#1E8E3E" }}
                          title={
                            "WhatsApp Valves & instrumentation stockist (Secunderabad) · +91 90000 30038"
                          }
                          target={"_blank"}
                          rel={"noopener"}
                          aria-label={"WhatsApp Valves & instrumentation stockist (Secunderabad)"}
                          data-native-key="compare-331"
                          onClick={(event) => ui.activate("compare-331", event)}
                        >
                          <svg
                            width={"13"}
                            height={"13"}
                            viewBox={"0 0 24 24"}
                            fill={"currentColor"}
                            data-native-key="compare-332"
                          >
                            <path
                              d={
                                "M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1l-.9 1.1c-.2.2-.3.2-.6.1-1.6-.8-2.9-2-3.9-3.7-.1-.3 0-.4.1-.6l.6-.8c.1-.2.1-.4 0-.6l-.9-2.1c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.1 1.1-1.1 2.7s1.2 3.2 1.3 3.4c.2.2 2.3 3.6 5.7 5 .8.3 1.4.5 1.9.7.8.2 1.5.2 2.1.1.6-.1 1.8-.8 2.1-1.5.3-.7.3-1.3.2-1.5-.1-.1-.3-.2-.7-.3zM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z"
                              }
                              data-native-key="compare-333"
                            ></path>
                          </svg>
                        </a>
                      </div>
                      {ui.text("compare-334", "\n")}
                    </div>
                    <div className={ui.className("compare-335", "card qcard ")} data-native-key="compare-335">
                      {ui.text("compare-336", "\n  ")}
                      <div
                        className={ui.className("compare-337", "mrow")}
                        style={{ alignItems: "flex-start" }}
                        data-native-key="compare-337"
                      >
                        <b style={{ fontSize: "13px" }} data-native-key="compare-338">
                          {ui.text("compare-339", "Pipeline & fittings dealer (Hyderabad)")}
                        </b>
                      </div>
                      {ui.text("compare-340", "\n  ")}
                      <div
                        className={ui.className("compare-341", "stars")}
                        style={{ margin: "2px 0 6px" }}
                        data-native-key="compare-341"
                      >
                        {ui.text("compare-342", "★★★★")}
                        <span className={ui.className("compare-343", "off")} data-native-key="compare-343">
                          {ui.text("compare-344", "★")}
                        </span>
                      </div>
                      {ui.text("compare-345", "\n  ")}
                      <div className={ui.className("compare-346", "qprice")} data-native-key="compare-346">
                        {ui.text("compare-347", "₹3,400.00")}
                        <small data-native-key="compare-348">{ui.text("compare-349", " / No.")}</small>
                      </div>
                      {ui.text("compare-350", "\n  ")}
                      <dl
                        className={ui.className("compare-351", "kv")}
                        style={{ marginTop: "6px" }}
                        data-native-key="compare-351"
                      >
                        <dt data-native-key="compare-352">{ui.text("compare-353", "GST")}</dt>
                        <dd data-native-key="compare-354">{ui.text("compare-355", "18 % → ₹4,012.00")}</dd>
                        <dt data-native-key="compare-356">{ui.text("compare-357", "vs L1")}</dt>
                        <dd className={ui.className("compare-358", "due-over")} data-native-key="compare-358">
                          {ui.text("compare-359", "+₹350.35 (+11.5 %)")}
                        </dd>
                        <dt data-native-key="compare-360">{ui.text("compare-361", "MOQ")}</dt>
                        <dd data-native-key="compare-362">{ui.text("compare-363", "2")}</dd>
                        <dt data-native-key="compare-364">{ui.text("compare-365", "Lead time")}</dt>
                        <dd data-native-key="compare-366">{ui.text("compare-367", "ex-stock")}</dd>
                        <dt data-native-key="compare-368">{ui.text("compare-369", "Valid till")}</dt>
                        <dd data-native-key="compare-370">{ui.text("compare-371", "15-Jan-2027")}</dd>
                        <dt data-native-key="compare-372">{ui.text("compare-373", "Terms")}</dt>
                        <dd data-native-key="compare-374">{ui.text("compare-375", "15 days")}</dd>
                        <dt data-native-key="compare-376">{ui.text("compare-377", "Quoted on")}</dt>
                        <dd data-native-key="compare-378">{ui.text("compare-379", "22-Nov-2026")}</dd>
                        <dt data-native-key="compare-380">{ui.text("compare-381", "Last PO")}</dt>
                        <dd style={{ fontSize: "11px" }} data-native-key="compare-382">
                          {ui.text("compare-383", "PO-2026-044 · Sep-2026 · ₹3,400.00")}
                        </dd>
                        <dt data-native-key="compare-384">{ui.text("compare-385", "Document")}</dt>
                        <dd data-native-key="compare-386">
                          <a
                            href={"#"}
                            data-v4doc={"1"}
                            title={"Open Q-2026-127.pdf"}
                            data-native-key="compare-387"
                            onClick={(event) => ui.activate("compare-387", event)}
                          >
                            {ui.text("compare-388", "Q-2026-127.pdf")}
                          </a>
                        </dd>
                      </dl>
                      {ui.text("compare-389", "\n  ")}
                      <div
                        className={ui.className("compare-390", "toolbar")}
                        style={{ marginTop: "8px" }}
                        data-native-key="compare-390"
                      >
                        <button
                          className={ui.className("compare-391", "btn sm ")}
                          style={{ flex: "1", justifyContent: "center" }}
                          type={"button"}
                          data-native-key="compare-391"
                          onClick={(event) => ui.activate("compare-391", event)}
                        >
                          <svg
                            width={"16"}
                            height={"16"}
                            viewBox={"0 0 24 24"}
                            fill={"none"}
                            stroke={"currentColor"}
                            strokeWidth={"1.8"}
                            strokeLinecap={"round"}
                            strokeLinejoin={"round"}
                            data-native-key="compare-392"
                          >
                            <path d={"M6 2h8l6 6v14H6z"} data-native-key="compare-393"></path>
                            <path d={"M14 2v6h6M9 13h6M9 17h6"} data-native-key="compare-394"></path>
                          </svg>
                          {ui.text("compare-395", " Raise PO")}
                        </button>
                        <a
                          className={ui.className("compare-396", "btn sm")}
                          href={"tel:+919000030045"}
                          title={"Call Pipeline & fittings dealer (Hyderabad) · +91 90000 30045"}
                          aria-label={"Call Pipeline & fittings dealer (Hyderabad)"}
                          data-native-key="compare-396"
                          onClick={(event) => ui.activate("compare-396", event)}
                        >
                          <svg
                            width={"16"}
                            height={"16"}
                            viewBox={"0 0 24 24"}
                            fill={"none"}
                            stroke={"currentColor"}
                            strokeWidth={"1.8"}
                            strokeLinecap={"round"}
                            strokeLinejoin={"round"}
                            data-native-key="compare-397"
                          >
                            <path
                              d={
                                "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.6a2 2 0 0 1-.5 2.1L8 9.7a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.8.3 1.7.5 2.6.7a2 2 0 0 1 1.7 2z"
                              }
                              data-native-key="compare-398"
                            ></path>
                          </svg>
                        </a>
                        <a
                          className={ui.className("compare-399", "btn sm")}
                          href={
                            "https://wa.me/919000030045?text=Hello%2C%20this%20is%20Sneha%20Verma%20from%20Clear%20Energy%20about%20your%20quote%20for%20Gas%20filter%20Madas%20FM060000-D20%20(DN20%2C%206%20bar)."
                          }
                          style={{ color: "#1E8E3E" }}
                          title={"WhatsApp Pipeline & fittings dealer (Hyderabad) · +91 90000 30045"}
                          target={"_blank"}
                          rel={"noopener"}
                          aria-label={"WhatsApp Pipeline & fittings dealer (Hyderabad)"}
                          data-native-key="compare-399"
                          onClick={(event) => ui.activate("compare-399", event)}
                        >
                          <svg
                            width={"13"}
                            height={"13"}
                            viewBox={"0 0 24 24"}
                            fill={"currentColor"}
                            data-native-key="compare-400"
                          >
                            <path
                              d={
                                "M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1l-.9 1.1c-.2.2-.3.2-.6.1-1.6-.8-2.9-2-3.9-3.7-.1-.3 0-.4.1-.6l.6-.8c.1-.2.1-.4 0-.6l-.9-2.1c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.1 1.1-1.1 2.7s1.2 3.2 1.3 3.4c.2.2 2.3 3.6 5.7 5 .8.3 1.4.5 1.9.7.8.2 1.5.2 2.1.1.6-.1 1.8-.8 2.1-1.5.3-.7.3-1.3.2-1.5-.1-.1-.3-.2-.7-.3zM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z"
                              }
                              data-native-key="compare-401"
                            ></path>
                          </svg>
                        </a>
                      </div>
                      {ui.text("compare-402", "\n")}
                    </div>
                  </div>
                  {ui.text("compare-403", "\n      ")}
                  <div
                    className={ui.className("compare-404", "callout")}
                    style={{ marginTop: "10px" }}
                    data-native-key="compare-404"
                  >
                    {ui.text(
                      "compare-405",
                      "Spread between L1 and L3 is ₹350.35 (11.5 %). Zoho holds this filter twice — ₹3,049.65 and ₹3,400 — one per vendor; both IDs are linked to this item.",
                    )}
                    <span className={ui.className("compare-406", "mk")} data-native-key="compare-406">
                      {ui.text("compare-407", "2")}
                    </span>
                  </div>
                  {ui.text("compare-408", "\n    ")}
                </div>
                {ui.text("compare-409", "\n    ")}
                <div className={ui.className("compare-410", "stack")} data-native-key="compare-410">
                  {ui.text("compare-411", "\n      ")}
                  <div className={ui.className("compare-412", "card v11box")} data-native-key="compare-412">
                    <h3
                      className={ui.className("compare-413", "v11h")}
                      aria-expanded={"true"}
                      tabIndex={"0"}
                      data-native-key="compare-413"
                      onClick={(event) => ui.fold("compare-413", event)}
                    >
                      {ui.text("compare-414", "Item")}
                      <button
                        type={"button"}
                        className={ui.className("compare-415", "v11chev")}
                        aria-label={"Fold or open this box"}
                        tabIndex={"-1"}
                        data-native-key="compare-415"
                        onClick={(event) => ui.activate("compare-415", event)}
                      ></button>
                    </h3>
                    <dl
                      className={ui.className("compare-416", "kv")}
                      style={{ marginTop: "0" }}
                      data-native-key="compare-416"
                    >
                      <dt data-native-key="compare-417">{ui.text("compare-418", "SKU")}</dt>
                      <dd className={ui.className("compare-419", "mono")} data-native-key="compare-419">
                        {ui.text("compare-420", "FM060000-D20")}
                      </dd>
                      <dt data-native-key="compare-421">{ui.text("compare-422", "HSN")}</dt>
                      <dd className={ui.className("compare-423", "mono")} data-native-key="compare-423">
                        {ui.text("compare-424", "84213990")}
                      </dd>
                      <dt data-native-key="compare-425">{ui.text("compare-426", "Unit")}</dt>
                      <dd data-native-key="compare-427">{ui.text("compare-428", "No.")}</dd>
                      <dt data-native-key="compare-429">{ui.text("compare-430", "Zoho purchase rate")}</dt>
                      <dd data-native-key="compare-431">{ui.text("compare-432", "₹3,049.65 / ₹3,400.00")}</dd>
                      <dt data-native-key="compare-433">{ui.text("compare-434", "Zoho sales rate")}</dt>
                      <dd data-native-key="compare-435">{ui.text("compare-436", "₹3,049.65 / ₹3,400.00")}</dd>
                      <dt data-native-key="compare-437">{ui.text("compare-438", "Used in BOQ line")}</dt>
                      <dd data-native-key="compare-439">
                        {ui.text("compare-440", "Gas train · filter DN20")}
                      </dd>
                      <dt data-native-key="compare-441">{ui.text("compare-442", "Linked Zoho IDs")}</dt>
                      <dd
                        className={ui.className("compare-443", "mono")}
                        style={{ fontSize: "10.5px" }}
                        data-native-key="compare-443"
                      >
                        {ui.text("compare-444", "…0561 · …0842")}
                      </dd>
                    </dl>
                  </div>
                  {ui.text("compare-445", "\n      ")}
                  <div className={ui.className("compare-446", "card v11box")} data-native-key="compare-446">
                    <h3
                      className={ui.className("compare-447", "v11h")}
                      aria-expanded={"true"}
                      tabIndex={"0"}
                      data-native-key="compare-447"
                      onClick={(event) => ui.fold("compare-447", event)}
                    >
                      {ui.text("compare-448", "Add vendor quote")}
                      <span className={ui.className("compare-449", "mk")} data-native-key="compare-449">
                        {ui.text("compare-450", "3")}
                      </span>
                      <button
                        type={"button"}
                        className={ui.className("compare-451", "v11chev")}
                        aria-label={"Fold or open this box"}
                        tabIndex={"-1"}
                        data-native-key="compare-451"
                        onClick={(event) => ui.activate("compare-451", event)}
                      ></button>
                    </h3>
                    <div
                      className={ui.className("compare-452", "grid2")}
                      style={{ gap: "8px" }}
                      data-native-key="compare-452"
                    >
                      {ui.text("compare-453", "\n        ")}
                      <div
                        className={ui.className("compare-454", "field wide")}
                        data-native-key="compare-454"
                      >
                        <label data-native-key="compare-455">{ui.text("compare-456", "Vendor")}</label>
                        <select
                          className={ui.className("compare-457", "select")}
                          data-native-key="compare-457"
                          value={ui.value("compare-457", "Select vendor…")}
                          onChange={(event) => ui.change("compare-457", event.target.value, event)}
                        >
                          <option data-native-key="compare-458">
                            {ui.text("compare-459", "Select vendor…")}
                          </option>
                          <option data-native-key="compare-460">
                            {ui.text("compare-461", "Gas-train dealer – Madas (Mumbai)")}
                          </option>
                          <option data-native-key="compare-462">
                            {ui.text("compare-463", "Valves & instrumentation stockist (Secunderabad)")}
                          </option>
                          <option data-native-key="compare-464">
                            {ui.text("compare-465", "Pipeline & fittings dealer (Hyderabad)")}
                          </option>
                          <option data-native-key="compare-466">
                            {ui.text("compare-467", "Burner & gas-train dealer (Pune)")}
                          </option>
                          <option data-native-key="compare-468">
                            {ui.text("compare-469", "Industrial safety supplies (Hyderabad)")}
                          </option>
                        </select>
                      </div>
                      {ui.text("compare-470", "\n        ")}
                      <div className={ui.className("compare-471", "field")} data-native-key="compare-471">
                        <label data-native-key="compare-472">
                          {ui.text("compare-473", "Price (₹ / No.)")}
                        </label>
                        <input
                          className={ui.className("compare-474", "input mono")}
                          placeholder={"0.00"}
                          data-native-key="compare-474"
                          value={ui.value("compare-474", "")}
                          onChange={(event) => ui.change("compare-474", event.target.value, event)}
                        />
                      </div>
                      <div className={ui.className("compare-475", "field")} data-native-key="compare-475">
                        <label data-native-key="compare-476">{ui.text("compare-477", "GST %")}</label>
                        <input
                          className={ui.className("compare-478", "input mono")}
                          data-native-key="compare-478"
                          value={ui.value("compare-478", "18")}
                          onChange={(event) => ui.change("compare-478", event.target.value, event)}
                        />
                      </div>
                      {ui.text("compare-479", "\n        ")}
                      <div className={ui.className("compare-480", "field")} data-native-key="compare-480">
                        <label data-native-key="compare-481">{ui.text("compare-482", "MOQ")}</label>
                        <input
                          className={ui.className("compare-483", "input mono")}
                          placeholder={"1"}
                          data-native-key="compare-483"
                          value={ui.value("compare-483", "")}
                          onChange={(event) => ui.change("compare-483", event.target.value, event)}
                        />
                      </div>
                      <div className={ui.className("compare-484", "field")} data-native-key="compare-484">
                        <label data-native-key="compare-485">{ui.text("compare-486", "Lead time")}</label>
                        <input
                          className={ui.className("compare-487", "input")}
                          placeholder={"days / ex-stock"}
                          data-native-key="compare-487"
                          value={ui.value("compare-487", "")}
                          onChange={(event) => ui.change("compare-487", event.target.value, event)}
                        />
                      </div>
                      {ui.text("compare-488", "\n        ")}
                      <div className={ui.className("compare-489", "field")} data-native-key="compare-489">
                        <label data-native-key="compare-490">{ui.text("compare-491", "Valid till")}</label>
                        <input
                          className={ui.className("compare-492", "input mono")}
                          placeholder={"dd-mm-yyyy"}
                          data-native-key="compare-492"
                          value={ui.value("compare-492", "")}
                          onChange={(event) => ui.change("compare-492", event.target.value, event)}
                        />
                      </div>
                      <div className={ui.className("compare-493", "field")} data-native-key="compare-493">
                        <label data-native-key="compare-494">{ui.text("compare-495", "Terms")}</label>
                        <select
                          className={ui.className("compare-496", "select")}
                          data-native-key="compare-496"
                          value={ui.value("compare-496", "Against PI")}
                          onChange={(event) => ui.change("compare-496", event.target.value, event)}
                        >
                          <option data-native-key="compare-497">
                            {ui.text("compare-498", "Against PI")}
                          </option>
                          <option data-native-key="compare-499">{ui.text("compare-500", "15 days")}</option>
                          <option data-native-key="compare-501">{ui.text("compare-502", "30 days")}</option>
                        </select>
                      </div>
                      {ui.text("compare-503", "\n        ")}
                      <div
                        className={ui.className("compare-504", "field wide")}
                        data-native-key="compare-504"
                      >
                        <label data-native-key="compare-505">
                          {ui.text("compare-506", "Quotation file / photo")}
                        </label>
                        <input
                          className={ui.className("compare-507", "input")}
                          type={"file"}
                          data-native-key="compare-507"
                          onChange={(event) => ui.file("compare-507", event.target.files)}
                        />
                      </div>
                      {ui.text("compare-508", "\n      ")}
                    </div>
                    <div
                      className={ui.className("compare-509", "toolbar")}
                      style={{ marginTop: "8px" }}
                      data-native-key="compare-509"
                    >
                      <button
                        className={ui.className("compare-510", "btn primary")}
                        style={{ flex: "1", justifyContent: "center" }}
                        type={"button"}
                        data-native-key="compare-510"
                        onClick={(event) => ui.activate("compare-510", event)}
                      >
                        {ui.text("compare-511", "Save quote")}
                      </button>
                    </div>
                  </div>
                  {ui.text("compare-512", "\n    ")}
                </div>
                {ui.text("compare-513", "\n  ")}
              </div>
              {ui.text("compare-514", "\n  ")}
              <div className={ui.className("compare-515", "card v11box")} data-native-key="compare-515">
                <h3
                  className={ui.className("compare-516", "v11h")}
                  aria-expanded={"true"}
                  tabIndex={"0"}
                  data-native-key="compare-516"
                  onClick={(event) => ui.fold("compare-516", event)}
                >
                  {ui.text("compare-517", "Comparative statement — K2 Infragen gas bank BOQ ")}
                  <small data-native-key="compare-518">
                    {ui.text("compare-519", "7 lines · 3 vendors · sample quotes")}
                  </small>
                  <span className={ui.className("compare-520", "mk")} data-native-key="compare-520">
                    {ui.text("compare-521", "4")}
                  </span>
                  <button
                    type={"button"}
                    className={ui.className("compare-522", "v11chev")}
                    aria-label={"Fold or open this box"}
                    tabIndex={"-1"}
                    data-native-key="compare-522"
                    onClick={(event) => ui.activate("compare-522", event)}
                  ></button>
                </h3>
                {ui.text("compare-523", "\n    ")}
                <div
                  className={ui.className("compare-524", "tablewrap")}
                  style={{ border: "0" }}
                  data-native-key="compare-524"
                >
                  <table style={{ minWidth: "1100px", fontSize: "12px" }} data-native-key="compare-525">
                    <thead data-native-key="compare-526">
                      <tr
                        data-native-key="compare-527"
                        onClick={(event) => ui.activate("compare-527", event)}
                      >
                        <th
                          style={{ minWidth: "280px" }}
                          className={ui.className("compare-528", "gs-h")}
                          tabIndex={"0"}
                          title={"Sort by Item"}
                          aria-sort={"none"}
                          data-native-key="compare-528"
                          onClick={(event) => ui.activate("compare-528", event)}
                        >
                          {ui.text("compare-529", "Item")}
                        </th>
                        <th
                          className={ui.className("compare-530", "r gs-h")}
                          tabIndex={"0"}
                          title={"Sort by Qty"}
                          aria-sort={"none"}
                          data-native-key="compare-530"
                          onClick={(event) => ui.activate("compare-530", event)}
                        >
                          {ui.text("compare-531", "Qty")}
                        </th>
                        <th
                          className={ui.className("compare-532", "r gs-h")}
                          tabIndex={"0"}
                          title={"Sort by Gas-train dealer – Madas (Mumbai)"}
                          aria-sort={"none"}
                          data-native-key="compare-532"
                          onClick={(event) => ui.activate("compare-532", event)}
                        >
                          {ui.text("compare-533", "Gas-train dealer – Madas (Mumbai)")}
                        </th>
                        <th
                          className={ui.className("compare-534", "r gs-h")}
                          tabIndex={"0"}
                          title={"Sort by Pipeline & fittings dealer (Hyderabad)"}
                          aria-sort={"none"}
                          data-native-key="compare-534"
                          onClick={(event) => ui.activate("compare-534", event)}
                        >
                          {ui.text("compare-535", "Pipeline & fittings dealer (Hyderabad)")}
                        </th>
                        <th
                          className={ui.className("compare-536", "r gs-h")}
                          tabIndex={"0"}
                          title={"Sort by Valves & instrumentation stockist (Secunderabad)"}
                          aria-sort={"none"}
                          data-native-key="compare-536"
                          onClick={(event) => ui.activate("compare-536", event)}
                        >
                          {ui.text("compare-537", "Valves & instrumentation stockist (Secunderabad)")}
                        </th>
                      </tr>
                    </thead>
                    <tbody data-native-key="compare-538">
                      {ui.rows(
                        "compare-538",
                        <>
                          {ui.visible("compare-539") && (
                            <tr
                              data-native-key="compare-539"
                              onClick={(event) => ui.activate("compare-539", event)}
                            >
                              <td data-native-key="compare-540">
                                <b data-native-key="compare-541">
                                  {ui.text(
                                    "compare-542",
                                    "LOT Cylinder Manifold for 2 Nos of 425/450 Kg Cylinders with 25MM outlet",
                                  )}
                                </b>
                                <span
                                  className={ui.className("compare-543", "sub")}
                                  data-native-key="compare-543"
                                >
                                  {ui.text("compare-544", "Zoho rate ₹28,746.00 · 9 No.")}
                                </span>
                              </td>
                              <td
                                className={ui.className("compare-545", "r mono")}
                                data-native-key="compare-545"
                              >
                                {ui.text("compare-546", "9")}
                              </td>
                              <td
                                className={ui.className("compare-547", "r mono l1cell")}
                                data-native-key="compare-547"
                              >
                                {ui.text("compare-548", "₹27,900.00 ")}
                                <span
                                  className={ui.className("compare-549", "pill active")}
                                  style={{ fontSize: "9px" }}
                                  data-native-key="compare-549"
                                >
                                  {ui.text("compare-550", "L1")}
                                </span>
                              </td>
                              <td
                                className={ui.className("compare-551", "r mono ")}
                                data-native-key="compare-551"
                              >
                                {ui.text("compare-552", "₹28,746.00")}
                                <span
                                  className={ui.className("compare-553", "sub")}
                                  data-native-key="compare-553"
                                >
                                  {ui.text("compare-554", "+3.0 %")}
                                </span>
                              </td>
                              <td
                                className={ui.className("compare-555", "r mono ")}
                                data-native-key="compare-555"
                              >
                                {ui.text("compare-556", "₹29,500.00")}
                                <span
                                  className={ui.className("compare-557", "sub")}
                                  data-native-key="compare-557"
                                >
                                  {ui.text("compare-558", "+5.7 %")}
                                </span>
                              </td>
                            </tr>
                          )}
                          {ui.visible("compare-559") && (
                            <tr
                              data-native-key="compare-559"
                              onClick={(event) => ui.activate("compare-559", event)}
                            >
                              <td data-native-key="compare-560">
                                <b data-native-key="compare-561">
                                  {ui.text("compare-562", "Gas filter Madas FM060000-D20 (DN20)")}
                                </b>
                                <span
                                  className={ui.className("compare-563", "sub")}
                                  data-native-key="compare-563"
                                >
                                  {ui.text("compare-564", "Zoho rate ₹3,400.00 · 2 No.")}
                                </span>
                              </td>
                              <td
                                className={ui.className("compare-565", "r mono")}
                                data-native-key="compare-565"
                              >
                                {ui.text("compare-566", "2")}
                              </td>
                              <td
                                className={ui.className("compare-567", "r mono l1cell")}
                                data-native-key="compare-567"
                              >
                                {ui.text("compare-568", "₹3,049.65 ")}
                                <span
                                  className={ui.className("compare-569", "pill active")}
                                  style={{ fontSize: "9px" }}
                                  data-native-key="compare-569"
                                >
                                  {ui.text("compare-570", "L1")}
                                </span>
                              </td>
                              <td
                                className={ui.className("compare-571", "r mono ")}
                                data-native-key="compare-571"
                              >
                                {ui.text("compare-572", "₹3,400.00")}
                                <span
                                  className={ui.className("compare-573", "sub")}
                                  data-native-key="compare-573"
                                >
                                  {ui.text("compare-574", "+11.5 %")}
                                </span>
                              </td>
                              <td
                                className={ui.className("compare-575", "r mono ")}
                                data-native-key="compare-575"
                              >
                                {ui.text("compare-576", "₹3,180.00")}
                                <span
                                  className={ui.className("compare-577", "sub")}
                                  data-native-key="compare-577"
                                >
                                  {ui.text("compare-578", "+4.3 %")}
                                </span>
                              </td>
                            </tr>
                          )}
                          {ui.visible("compare-579") && (
                            <tr
                              data-native-key="compare-579"
                              onClick={(event) => ui.activate("compare-579", event)}
                            >
                              <td data-native-key="compare-580">
                                <b data-native-key="compare-581">
                                  {ui.text(
                                    "compare-582",
                                    "Filter Right Contaminant Separator (up to 400 Kg/hr)",
                                  )}
                                </b>
                                <span
                                  className={ui.className("compare-583", "sub")}
                                  data-native-key="compare-583"
                                >
                                  {ui.text("compare-584", "Zoho rate ₹35,443.00 · 1 No.")}
                                </span>
                              </td>
                              <td
                                className={ui.className("compare-585", "r mono")}
                                data-native-key="compare-585"
                              >
                                {ui.text("compare-586", "1")}
                              </td>
                              <td
                                className={ui.className("compare-587", "r mono ")}
                                data-native-key="compare-587"
                              >
                                {ui.text("compare-588", "₹35,443.00")}
                                <span
                                  className={ui.className("compare-589", "sub")}
                                  data-native-key="compare-589"
                                >
                                  {ui.text("compare-590", "+3.6 %")}
                                </span>
                              </td>
                              <td
                                className={ui.className("compare-591", "r mono l1cell")}
                                data-native-key="compare-591"
                              >
                                {ui.text("compare-592", "₹34,200.00 ")}
                                <span
                                  className={ui.className("compare-593", "pill active")}
                                  style={{ fontSize: "9px" }}
                                  data-native-key="compare-593"
                                >
                                  {ui.text("compare-594", "L1")}
                                </span>
                              </td>
                              <td
                                className={ui.className("compare-595", "r mono ")}
                                data-native-key="compare-595"
                              >
                                <span
                                  className={ui.className("compare-596", "muted")}
                                  data-native-key="compare-596"
                                >
                                  {ui.text("compare-597", "not quoted")}
                                </span>
                              </td>
                            </tr>
                          )}
                          {ui.visible("compare-598") && (
                            <tr
                              data-native-key="compare-598"
                              onClick={(event) => ui.activate("compare-598", event)}
                            >
                              <td data-native-key="compare-599">
                                <b data-native-key="compare-600">
                                  {ui.text("compare-601", '1" ASA300 Fire Safe Ball Valve')}
                                </b>
                                <span
                                  className={ui.className("compare-602", "sub")}
                                  data-native-key="compare-602"
                                >
                                  {ui.text("compare-603", "Zoho rate ₹5,200.00 · 18 No.")}
                                </span>
                              </td>
                              <td
                                className={ui.className("compare-604", "r mono")}
                                data-native-key="compare-604"
                              >
                                {ui.text("compare-605", "18")}
                              </td>
                              <td
                                className={ui.className("compare-606", "r mono l1cell")}
                                data-native-key="compare-606"
                              >
                                {ui.text("compare-607", "₹4,950.00 ")}
                                <span
                                  className={ui.className("compare-608", "pill active")}
                                  style={{ fontSize: "9px" }}
                                  data-native-key="compare-608"
                                >
                                  {ui.text("compare-609", "L1")}
                                </span>
                              </td>
                              <td
                                className={ui.className("compare-610", "r mono ")}
                                data-native-key="compare-610"
                              >
                                {ui.text("compare-611", "₹5,200.00")}
                                <span
                                  className={ui.className("compare-612", "sub")}
                                  data-native-key="compare-612"
                                >
                                  {ui.text("compare-613", "+5.1 %")}
                                </span>
                              </td>
                              <td
                                className={ui.className("compare-614", "r mono ")}
                                data-native-key="compare-614"
                              >
                                {ui.text("compare-615", "₹5,100.00")}
                                <span
                                  className={ui.className("compare-616", "sub")}
                                  data-native-key="compare-616"
                                >
                                  {ui.text("compare-617", "+3.0 %")}
                                </span>
                              </td>
                            </tr>
                          )}
                          {ui.visible("compare-618") && (
                            <tr
                              data-native-key="compare-618"
                              onClick={(event) => ui.activate("compare-618", event)}
                            >
                              <td data-native-key="compare-619">
                                <b data-native-key="compare-620">
                                  {ui.text(
                                    "compare-621",
                                    "Glycerin Filled Bourdon Tube Pressure Gauge 0 to 21 Kg/cm2",
                                  )}
                                </b>
                                <span
                                  className={ui.className("compare-622", "sub")}
                                  data-native-key="compare-622"
                                >
                                  {ui.text("compare-623", "Zoho rate ₹1,620.00 · 6 No.")}
                                </span>
                              </td>
                              <td
                                className={ui.className("compare-624", "r mono")}
                                data-native-key="compare-624"
                              >
                                {ui.text("compare-625", "6")}
                              </td>
                              <td
                                className={ui.className("compare-626", "r mono ")}
                                data-native-key="compare-626"
                              >
                                {ui.text("compare-627", "₹1,580.00")}
                                <span
                                  className={ui.className("compare-628", "sub")}
                                  data-native-key="compare-628"
                                >
                                  {ui.text("compare-629", "+6.0 %")}
                                </span>
                              </td>
                              <td
                                className={ui.className("compare-630", "r mono ")}
                                data-native-key="compare-630"
                              >
                                {ui.text("compare-631", "₹1,620.00")}
                                <span
                                  className={ui.className("compare-632", "sub")}
                                  data-native-key="compare-632"
                                >
                                  {ui.text("compare-633", "+8.7 %")}
                                </span>
                              </td>
                              <td
                                className={ui.className("compare-634", "r mono l1cell")}
                                data-native-key="compare-634"
                              >
                                {ui.text("compare-635", "₹1,490.00 ")}
                                <span
                                  className={ui.className("compare-636", "pill active")}
                                  style={{ fontSize: "9px" }}
                                  data-native-key="compare-636"
                                >
                                  {ui.text("compare-637", "L1")}
                                </span>
                              </td>
                            </tr>
                          )}
                          {ui.visible("compare-638") && (
                            <tr
                              data-native-key="compare-638"
                              onClick={(event) => ui.activate("compare-638", event)}
                            >
                              <td data-native-key="compare-639">
                                <b data-native-key="compare-640">
                                  {ui.text(
                                    "compare-641",
                                    "Detect Right Fixed Type Gas Detector for LPG /NG (Catalytic sensing)",
                                  )}
                                </b>
                                <span
                                  className={ui.className("compare-642", "sub")}
                                  data-native-key="compare-642"
                                >
                                  {ui.text("compare-643", "Zoho rate ₹16,675.00 · 6 No.")}
                                </span>
                              </td>
                              <td
                                className={ui.className("compare-644", "r mono")}
                                data-native-key="compare-644"
                              >
                                {ui.text("compare-645", "6")}
                              </td>
                              <td
                                className={ui.className("compare-646", "r mono ")}
                                data-native-key="compare-646"
                              >
                                <span
                                  className={ui.className("compare-647", "muted")}
                                  data-native-key="compare-647"
                                >
                                  {ui.text("compare-648", "not quoted")}
                                </span>
                              </td>
                              <td
                                className={ui.className("compare-649", "r mono ")}
                                data-native-key="compare-649"
                              >
                                {ui.text("compare-650", "₹16,675.00")}
                                <span
                                  className={ui.className("compare-651", "sub")}
                                  data-native-key="compare-651"
                                >
                                  {ui.text("compare-652", "+3.6 %")}
                                </span>
                              </td>
                              <td
                                className={ui.className("compare-653", "r mono l1cell")}
                                data-native-key="compare-653"
                              >
                                {ui.text("compare-654", "₹16,100.00 ")}
                                <span
                                  className={ui.className("compare-655", "pill active")}
                                  style={{ fontSize: "9px" }}
                                  data-native-key="compare-655"
                                >
                                  {ui.text("compare-656", "L1")}
                                </span>
                              </td>
                            </tr>
                          )}
                          {ui.visible("compare-657") && (
                            <tr
                              data-native-key="compare-657"
                              onClick={(event) => ui.activate("compare-657", event)}
                            >
                              <td data-native-key="compare-658">
                                <b data-native-key="compare-659">
                                  {ui.text("compare-660", "65 mm MS 'C' class ERW pipe, IS 1239")}
                                </b>
                                <span
                                  className={ui.className("compare-661", "sub")}
                                  data-native-key="compare-661"
                                >
                                  {ui.text("compare-662", "Zoho rate ₹1,450.00 · 140 m")}
                                </span>
                              </td>
                              <td
                                className={ui.className("compare-663", "r mono")}
                                data-native-key="compare-663"
                              >
                                {ui.text("compare-664", "140")}
                              </td>
                              <td
                                className={ui.className("compare-665", "r mono l1cell")}
                                data-native-key="compare-665"
                              >
                                {ui.text("compare-666", "₹1,390.00 ")}
                                <span
                                  className={ui.className("compare-667", "pill active")}
                                  style={{ fontSize: "9px" }}
                                  data-native-key="compare-667"
                                >
                                  {ui.text("compare-668", "L1")}
                                </span>
                              </td>
                              <td
                                className={ui.className("compare-669", "r mono ")}
                                data-native-key="compare-669"
                              >
                                {ui.text("compare-670", "₹1,450.00")}
                                <span
                                  className={ui.className("compare-671", "sub")}
                                  data-native-key="compare-671"
                                >
                                  {ui.text("compare-672", "+4.3 %")}
                                </span>
                              </td>
                              <td
                                className={ui.className("compare-673", "r mono ")}
                                data-native-key="compare-673"
                              >
                                {ui.text("compare-674", "₹1,420.00")}
                                <span
                                  className={ui.className("compare-675", "sub")}
                                  data-native-key="compare-675"
                                >
                                  {ui.text("compare-676", "+2.2 %")}
                                </span>
                              </td>
                            </tr>
                          )}
                          {ui.text("compare-677", "\n      ")}
                          {ui.visible("compare-678") && (
                            <tr
                              style={{ background: "var(--cream)" }}
                              data-native-key="compare-678"
                              onClick={(event) => ui.activate("compare-678", event)}
                            >
                              <td data-native-key="compare-679">
                                <b data-native-key="compare-680">
                                  {ui.text("compare-681", "Total for lines quoted")}
                                </b>
                              </td>
                              <td data-native-key="compare-682"></td>
                              <td
                                className={ui.className("compare-683", "r mono")}
                                data-native-key="compare-683"
                              >
                                <b data-native-key="compare-684">{ui.text("compare-685", "₹5,85,822")}</b>
                                <span
                                  className={ui.className("compare-686", "sub")}
                                  data-native-key="compare-686"
                                >
                                  {ui.text("compare-687", "6 of 7 lines")}
                                </span>
                              </td>
                              <td
                                className={ui.className("compare-688", "r mono")}
                                data-native-key="compare-688"
                              >
                                <b data-native-key="compare-689">{ui.text("compare-690", "₹7,06,084")}</b>
                                <span
                                  className={ui.className("compare-691", "sub")}
                                  data-native-key="compare-691"
                                >
                                  {ui.text("compare-692", "7 of 7 lines")}
                                </span>
                              </td>
                              <td
                                className={ui.className("compare-693", "r mono")}
                                data-native-key="compare-693"
                              >
                                <b data-native-key="compare-694">{ui.text("compare-695", "₹6,68,000")}</b>
                                <span
                                  className={ui.className("compare-696", "sub")}
                                  data-native-key="compare-696"
                                >
                                  {ui.text("compare-697", "6 of 7 lines")}
                                </span>
                              </td>
                            </tr>
                          )}
                          {ui.text("compare-698", "\n    ")}
                        </>,
                      )}
                    </tbody>
                  </table>
                </div>
                {ui.text("compare-699", "\n    ")}
                <div
                  className={ui.className("compare-700", "toolbar")}
                  style={{ marginTop: "8px" }}
                  data-native-key="compare-700"
                >
                  <span className={ui.className("compare-701", "count")} data-native-key="compare-701">
                    {ui.text(
                      "compare-702",
                      "L1 per line highlighted · items not quoted stay blank · totals compare only what each vendor quoted",
                    )}
                  </span>
                  <span style={{ flex: "1" }} data-native-key="compare-703"></span>
                  <button
                    className={ui.className("compare-704", "btn")}
                    type={"button"}
                    data-native-key="compare-704"
                    onClick={(event) => ui.activate("compare-704", event)}
                  >
                    <svg
                      width={"16"}
                      height={"16"}
                      viewBox={"0 0 24 24"}
                      fill={"none"}
                      stroke={"currentColor"}
                      strokeWidth={"1.8"}
                      strokeLinecap={"round"}
                      strokeLinejoin={"round"}
                      data-native-key="compare-705"
                    >
                      <path d={"M12 3v12M6 11l6 6 6-6M4 21h16"} data-native-key="compare-706"></path>
                    </svg>
                    {ui.text("compare-707", " Download comparative statement")}
                  </button>
                  <button
                    className={ui.className("compare-708", "btn primary")}
                    type={"button"}
                    data-native-key="compare-708"
                    onClick={(event) => ui.activate("compare-708", event)}
                  >
                    <svg
                      width={"16"}
                      height={"16"}
                      viewBox={"0 0 24 24"}
                      fill={"none"}
                      stroke={"currentColor"}
                      strokeWidth={"1.8"}
                      strokeLinecap={"round"}
                      strokeLinejoin={"round"}
                      data-native-key="compare-709"
                    >
                      <path d={"M6 2h8l6 6v14H6z"} data-native-key="compare-710"></path>
                      <path d={"M14 2v6h6M9 13h6M9 17h6"} data-native-key="compare-711"></path>
                    </svg>
                    {ui.text("compare-712", " Raise POs to L1 per line")}
                  </button>
                </div>
                {ui.text("compare-713", "\n  ")}
              </div>
              {ui.text("compare-714", "\n")}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
