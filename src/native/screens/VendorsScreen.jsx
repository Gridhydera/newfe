// Native JSX migrated from the supplied Grid design. No HTML parser or runtime scripts.
export default function VendorsScreen({ ui }) {
  return (
    <div className="native-document native-outer" data-native-screen="vendors">
      <section
        className={ui.className("vendors-1", "mockup-section active")}
        id={"vendors"}
        data-native-key="vendors-1"
      >
        <div className={ui.className("vendors-2", "app-shell")} data-native-key="vendors-2">
          <aside className={ui.className("vendors-3", "app-side")} data-native-key="vendors-3">
            {ui.text("vendors-4", "\n  ")}
            <a
              className={ui.className("vendors-5", "brand")}
              href={"#overview"}
              title={"Back to the overview"}
              data-native-key="vendors-5"
              onClick={(event) => ui.activate("vendors-5", event)}
            >
              <span
                className={ui.className("vendors-6", "brand-logo")}
                role={"img"}
                aria-label={"Clear Energy"}
                data-native-key="vendors-6"
                onClick={(event) => ui.activate("vendors-6", event)}
              ></span>
            </a>
            {ui.text("vendors-7", "\n  ")}
            <nav className={ui.className("vendors-8", "app-nav")} data-native-key="vendors-8">
              {ui.text("vendors-9", "\n    ")}
              <div className={ui.className("vendors-10", "nav-group")} data-native-key="vendors-10">
                <a
                  className={ui.className("vendors-11", "nav-item")}
                  href={"#today"}
                  data-v4tab={"today"}
                  title={"Opens web tab 21 · Today"}
                  data-native-key="vendors-11"
                  onClick={(event) => ui.activate("vendors-11", event)}
                >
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
                    data-native-key="vendors-12"
                  >
                    <circle cx={"12"} cy={"12"} r={"10"} data-native-key="vendors-13"></circle>
                    <path d={"M12 6v6l4 2"} data-native-key="vendors-14"></path>
                  </svg>
                  {ui.text("vendors-15", "Today ")}
                  <span
                    className={ui.className("vendors-16", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="vendors-16"
                  >
                    {ui.text("vendors-17", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("vendors-18", "nav-item")}
                  href={"#dashboard"}
                  data-v4tab={"dashboard"}
                  title={"Opens web tab 22 · Dashboard"}
                  data-native-key="vendors-18"
                  onClick={(event) => ui.activate("vendors-18", event)}
                >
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
                    data-native-key="vendors-19"
                  >
                    <rect x={"3"} y={"3"} width={"7"} height={"7"} data-native-key="vendors-20"></rect>
                    <rect x={"14"} y={"3"} width={"7"} height={"7"} data-native-key="vendors-21"></rect>
                    <rect x={"3"} y={"14"} width={"7"} height={"7"} data-native-key="vendors-22"></rect>
                    <rect x={"14"} y={"14"} width={"7"} height={"7"} data-native-key="vendors-23"></rect>
                  </svg>
                  {ui.text("vendors-24", "Dashboard ")}
                  <span
                    className={ui.className("vendors-25", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="vendors-25"
                  >
                    {ui.text("vendors-26", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("vendors-27", "nav-item")}
                  href={"#task-filters"}
                  data-v4tab={"task-filters"}
                  title={"Opens web tab 15 · Task filters"}
                  data-native-key="vendors-27"
                  onClick={(event) => ui.activate("vendors-27", event)}
                >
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
                    data-native-key="vendors-28"
                  >
                    <rect
                      x={"3"}
                      y={"3"}
                      width={"18"}
                      height={"18"}
                      rx={"2"}
                      data-native-key="vendors-29"
                    ></rect>
                    <path d={"M9 11l2 2 4-4"} data-native-key="vendors-30"></path>
                  </svg>
                  {ui.text("vendors-31", "Tasks")}
                  <span
                    className={ui.className("vendors-32", "cnt")}
                    data-v6cnt={"task-filters"}
                    data-native-key="vendors-32"
                    onClick={(event) => ui.activate("vendors-32", event)}
                  >
                    {ui.text("vendors-33", "11")}
                  </span>
                </a>
                <a
                  className={ui.className("vendors-34", "nav-item")}
                  href={"#leads"}
                  data-v4tab={"leads"}
                  title={"Opens web tab 1 · Leads grid"}
                  data-native-key="vendors-34"
                  onClick={(event) => ui.activate("vendors-34", event)}
                >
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
                    data-native-key="vendors-35"
                  >
                    <path d={"M3 3v18h18M7 14l4-4 4 4 5-5"} data-native-key="vendors-36"></path>
                  </svg>
                  {ui.text("vendors-37", "Leads")}
                  <span
                    className={ui.className("vendors-38", "cnt")}
                    data-v6cnt={"leads"}
                    data-native-key="vendors-38"
                    onClick={(event) => ui.activate("vendors-38", event)}
                  >
                    {ui.text("vendors-39", "26")}
                  </span>
                </a>
                <a
                  className={ui.className("vendors-40", "nav-item active")}
                  href={"#vendors"}
                  data-v4tab={"vendors"}
                  title={"Opens web tab 4 · Vendors"}
                  data-native-key="vendors-40"
                  onClick={(event) => ui.activate("vendors-40", event)}
                >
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
                    data-native-key="vendors-41"
                  >
                    <path d={"M3 7h11v8H3zM14 10h4l3 3v2h-7z"} data-native-key="vendors-42"></path>
                    <circle cx={"7"} cy={"17"} r={"2"} data-native-key="vendors-43"></circle>
                    <circle cx={"17"} cy={"17"} r={"2"} data-native-key="vendors-44"></circle>
                  </svg>
                  {ui.text("vendors-45", "Vendors")}
                  <span
                    className={ui.className("vendors-46", "cnt")}
                    data-v6cnt={"vendors"}
                    data-native-key="vendors-46"
                    onClick={(event) => ui.activate("vendors-46", event)}
                  >
                    {ui.text("vendors-47", "11")}
                  </span>
                </a>
                <a
                  className={ui.className("vendors-48", "nav-item")}
                  href={"#inventory"}
                  data-v4tab={"inventory"}
                  title={"Opens web tab 24 · Inventory"}
                  data-native-key="vendors-48"
                  onClick={(event) => ui.activate("vendors-48", event)}
                >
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
                    data-native-key="vendors-49"
                  >
                    <path d={"M21 8l-9-5-9 5v8l9 5 9-5z"} data-native-key="vendors-50"></path>
                    <path d={"M3 8l9 5 9-5M12 13v8"} data-native-key="vendors-51"></path>
                  </svg>
                  {ui.text("vendors-52", "Inventory ")}
                  <span
                    className={ui.className("vendors-53", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="vendors-53"
                  >
                    {ui.text("vendors-54", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("vendors-55", "nav-item")}
                  href={"#people"}
                  data-v4tab={"people"}
                  title={"Opens web tab 23 · People"}
                  data-native-key="vendors-55"
                  onClick={(event) => ui.activate("vendors-55", event)}
                >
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
                    data-native-key="vendors-56"
                  >
                    <circle cx={"9"} cy={"7"} r={"4"} data-native-key="vendors-57"></circle>
                    <path d={"M2 21v-2a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v2"} data-native-key="vendors-58"></path>
                  </svg>
                  {ui.text("vendors-59", "People ")}
                  <span
                    className={ui.className("vendors-60", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="vendors-60"
                  >
                    {ui.text("vendors-61", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("vendors-62", "nav-item")}
                  href={"#leave-appeals"}
                  data-v4tab={"leave-appeals"}
                  title={"Opens web tab 18 · Leave appeals"}
                  data-native-key="vendors-62"
                  onClick={(event) => ui.activate("vendors-62", event)}
                >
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
                    data-native-key="vendors-63"
                  >
                    <rect
                      x={"3"}
                      y={"5"}
                      width={"18"}
                      height={"16"}
                      rx={"2"}
                      data-native-key="vendors-64"
                    ></rect>
                    <path d={"M3 10h18M8 3v4M16 3v4M9 15l2 2 4-4"} data-native-key="vendors-65"></path>
                  </svg>
                  {ui.text("vendors-66", "Leave ")}
                  <span
                    className={ui.className("vendors-67", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="vendors-67"
                  >
                    {ui.text("vendors-68", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("vendors-69", "nav-item")}
                  href={"#field-activity"}
                  data-v4tab={"field-activity"}
                  title={"Opens tab 13 · Field Activity"}
                  data-native-key="vendors-69"
                  onClick={(event) => ui.activate("vendors-69", event)}
                >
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
                    data-native-key="vendors-70"
                  >
                    <circle cx={"12"} cy={"10"} r={"3"} data-native-key="vendors-71"></circle>
                    <path
                      d={"M12 2a8 8 0 0 0-8 8c0 6 8 12 8 12s8-6 8-12a8 8 0 0 0-8-8z"}
                      data-native-key="vendors-72"
                    ></path>
                  </svg>
                  {ui.text("vendors-73", "Field Activity")}
                </a>
                <a
                  className={ui.className("vendors-74", "nav-item")}
                  href={"#announcements"}
                  data-v4tab={"announcements"}
                  title={"Opens web tab 19 · Announcements"}
                  data-native-key="vendors-74"
                  onClick={(event) => ui.activate("vendors-74", event)}
                >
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
                    data-native-key="vendors-75"
                  >
                    <path
                      d={
                        "M3 11v2a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1zM15 8.5a5 5 0 0 1 0 7M18 6a8.5 8.5 0 0 1 0 12"
                      }
                      data-native-key="vendors-76"
                    ></path>
                  </svg>
                  {ui.text("vendors-77", "Announcements ")}
                  <span
                    className={ui.className("vendors-78", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="vendors-78"
                  >
                    {ui.text("vendors-79", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("vendors-80", "nav-item")}
                  href={"#reports"}
                  data-v4tab={"reports"}
                  title={"Opens web tab 10 · Reports & analytics"}
                  data-native-key="vendors-80"
                  onClick={(event) => ui.activate("vendors-80", event)}
                >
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
                    data-native-key="vendors-81"
                  >
                    <path d={"M3 3v18h18"} data-native-key="vendors-82"></path>
                    <rect x={"7"} y={"13"} width={"3"} height={"5"} data-native-key="vendors-83"></rect>
                    <rect x={"12"} y={"9"} width={"3"} height={"9"} data-native-key="vendors-84"></rect>
                    <rect x={"17"} y={"6"} width={"3"} height={"12"} data-native-key="vendors-85"></rect>
                  </svg>
                  {ui.text("vendors-86", "Reports")}
                </a>
              </div>
              {ui.text("vendors-87", "\n    ")}
              <div className={ui.className("vendors-88", "nav-group")} data-native-key="vendors-88">
                <h6 data-native-key="vendors-89">{ui.text("vendors-90", "Admin")}</h6>
                <a
                  className={ui.className("vendors-91", "nav-item")}
                  href={"#priority"}
                  data-v4tab={"priority"}
                  title={"Opens web tab 9 · Priority parameters"}
                  data-native-key="vendors-91"
                  onClick={(event) => ui.activate("vendors-91", event)}
                >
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
                    data-native-key="vendors-92"
                  >
                    <path
                      d={"M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"}
                      data-native-key="vendors-93"
                    ></path>
                  </svg>
                  {ui.text("vendors-94", "Priority parameters")}
                </a>
                <a
                  className={ui.className("vendors-95", "nav-item")}
                  href={"#masters"}
                  data-v4tab={"masters"}
                  title={"Opens web tab 11 · Masters"}
                  data-native-key="vendors-95"
                  onClick={(event) => ui.activate("vendors-95", event)}
                >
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
                    data-native-key="vendors-96"
                  >
                    <ellipse cx={"12"} cy={"5"} rx={"8"} ry={"3"} data-native-key="vendors-97"></ellipse>
                    <path
                      d={"M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"}
                      data-native-key="vendors-98"
                    ></path>
                  </svg>
                  {ui.text("vendors-99", "Masters")}
                  <span
                    className={ui.className("vendors-100", "cnt v10cnt")}
                    title={"2 new items waiting for approval"}
                    data-native-key="vendors-100"
                  >
                    {ui.text("vendors-101", "2")}
                  </span>
                </a>
                <a
                  className={ui.className("vendors-102", "nav-item")}
                  href={"#reporting-timings"}
                  data-v4tab={"reporting-timings:roles"}
                  title={"Opens web tab 20 · Settings › Roles & permissions"}
                  data-native-key="vendors-102"
                  onClick={(event) => ui.activate("vendors-102", event)}
                >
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
                    data-native-key="vendors-103"
                  >
                    <path
                      d={"M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"}
                      data-native-key="vendors-104"
                    ></path>
                    <path d={"M9 12l2 2 4-4"} data-native-key="vendors-105"></path>
                  </svg>
                  {ui.text("vendors-106", "Users & permissions")}
                </a>
                <a
                  className={ui.className("vendors-107", "nav-item")}
                  href={"#reporting-timings"}
                  data-v4tab={"reporting-timings:offices"}
                  title={"Opens web tab 20 · Settings › Offices"}
                  data-native-key="vendors-107"
                  onClick={(event) => ui.activate("vendors-107", event)}
                >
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
                    data-native-key="vendors-108"
                  >
                    <path
                      d={"M4 21V5l8-3v19M12 8h8v13M2 21h20M8 9h.01M8 13h.01M8 17h.01M16 12h.01M16 16h.01"}
                      data-native-key="vendors-109"
                    ></path>
                  </svg>
                  {ui.text("vendors-110", "Offices")}
                </a>
                <a
                  className={ui.className("vendors-111", "nav-item")}
                  href={"#system-activity"}
                  data-v4tab={"system-activity"}
                  title={"Opens web tab 14 · System Activity"}
                  data-native-key="vendors-111"
                  onClick={(event) => ui.activate("vendors-111", event)}
                >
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
                    data-native-key="vendors-112"
                  >
                    <path d={"M3 12h4l3-8 4 16 3-8h4"} data-native-key="vendors-113"></path>
                  </svg>
                  {ui.text("vendors-114", "System activity ")}
                  <span
                    className={ui.className("vendors-115", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="vendors-115"
                  >
                    {ui.text("vendors-116", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("vendors-117", "nav-item")}
                  href={"#reporting-timings"}
                  data-v4tab={"reporting-timings:timings"}
                  title={"Opens web tab 20 · Settings › Reporting timings"}
                  data-native-key="vendors-117"
                  onClick={(event) => ui.activate("vendors-117", event)}
                >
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
                    data-native-key="vendors-118"
                  >
                    <circle cx={"12"} cy={"13"} r={"8"} data-native-key="vendors-119"></circle>
                    <path d={"M12 9v4l2 2M10 2h4"} data-native-key="vendors-120"></path>
                  </svg>
                  {ui.text("vendors-121", "Reporting timings ")}
                  <span
                    className={ui.className("vendors-122", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="vendors-122"
                  >
                    {ui.text("vendors-123", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("vendors-124", "nav-item")}
                  href={"#reporting-timings"}
                  data-v4tab={"reporting-timings:general"}
                  title={"Opens web tab 20 · Settings › General"}
                  data-native-key="vendors-124"
                  onClick={(event) => ui.activate("vendors-124", event)}
                >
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
                    data-native-key="vendors-125"
                  >
                    <circle cx={"12"} cy={"12"} r={"3"} data-native-key="vendors-126"></circle>
                    <path
                      d={
                        "M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1 7 17M17 7l2.1-2.1"
                      }
                      data-native-key="vendors-127"
                    ></path>
                  </svg>
                  {ui.text("vendors-128", "Settings")}
                </a>
                <a
                  className={ui.className("vendors-129", "nav-item")}
                  href={"#task-filters"}
                  data-v4tab={"task-filters:trash"}
                  title={"Opens web tab 15 · Admin › Trash"}
                  data-native-key="vendors-129"
                  onClick={(event) => ui.activate("vendors-129", event)}
                >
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
                    data-native-key="vendors-130"
                  >
                    <path
                      d={"M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14M10 11v6M14 11v6"}
                      data-native-key="vendors-131"
                    ></path>
                  </svg>
                  {ui.text("vendors-132", "Trash ")}
                  <span
                    className={ui.className("vendors-133", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="vendors-133"
                  >
                    {ui.text("vendors-134", "new")}
                  </span>
                </a>
              </div>
              {ui.text("vendors-135", "\n  ")}
            </nav>
            {ui.text("vendors-136", "\n  ")}
            <div
              className={ui.className("vendors-137", "side-foot v5me")}
              role={"button"}
              tabIndex={"0"}
              aria-haspopup={"menu"}
              title={"Account · profile, help, sign out"}
              data-native-key="vendors-137"
              onClick={(event) => ui.account(event)}
            >
              <div className={ui.className("vendors-138", "avatar")} data-native-key="vendors-138">
                {ui.identity("initials")}
              </div>
              <div data-native-key="vendors-140">
                <div className={ui.className("vendors-141", "ws-name")} data-native-key="vendors-141">
                  {ui.identity("name")}
                </div>
                <div className={ui.className("vendors-143", "ws-meta")} data-native-key="vendors-143">
                  {ui.identity("meta")}
                </div>
              </div>
            </div>
            {ui.text("vendors-145", "\n")}
          </aside>
          <div className={ui.className("vendors-146", "app-main")} data-native-key="vendors-146">
            <div className={ui.className("vendors-147", "topbar")} data-native-key="vendors-147">
              <div data-native-key="vendors-148">
                <div className={ui.className("vendors-149", "crumb")} data-native-key="vendors-149">
                  <a
                    href={"#today"}
                    className={ui.className("vendors-150", "v7cl")}
                    data-native-key="vendors-150"
                    onClick={(event) => ui.activate("vendors-150", event)}
                  >
                    {ui.text("vendors-151", "Workspace")}
                  </a>
                  {ui.text("vendors-152", " ")}
                  <i className={ui.className("vendors-153", "v7cs")} data-native-key="vendors-153">
                    {ui.text("vendors-154", "›")}
                  </i>
                  {ui.text("vendors-155", " ")}
                  <b data-native-key="vendors-156">{ui.text("vendors-157", "Vendors")}</b>
                </div>
                <h1 data-native-key="vendors-158">{ui.heading("vendors-159", "Vendors")}</h1>
              </div>
              <span
                className={ui.className("vendors-160", "badge new")}
                style={{ marginLeft: "12px" }}
                data-native-key="vendors-160"
              >
                {ui.text("vendors-161", "New module · CR-14")}
              </span>
              <div
                className={ui.className("vendors-162", "cmdk")}
                role={"button"}
                tabIndex={"0"}
                title={"Search · ⌘K"}
                data-native-key="vendors-162"
                onClick={(event) => ui.activate("vendors-162", event)}
              >
                <svg
                  width={"16"}
                  height={"16"}
                  viewBox={"0 0 24 24"}
                  fill={"none"}
                  stroke={"currentColor"}
                  strokeWidth={"1.8"}
                  strokeLinecap={"round"}
                  strokeLinejoin={"round"}
                  data-native-key="vendors-163"
                >
                  <circle cx={"11"} cy={"11"} r={"7"} data-native-key="vendors-164"></circle>
                  <path d={"M20 20l-3.5-3.5"} data-native-key="vendors-165"></path>
                </svg>
                {ui.text("vendors-166", " Search leads, tasks, vendors… ")}
                <kbd data-native-key="vendors-167">{ui.text("vendors-168", "⌘K")}</kbd>
              </div>
            </div>
            {ui.text("vendors-169", "\n")}
            <div className={ui.className("vendors-170", "content")} data-native-key="vendors-170">
              {ui.text("vendors-171", "\n  ")}
              <div className={ui.className("vendors-172", "kpis")} data-native-key="vendors-172">
                {ui.text("vendors-173", "\n    ")}
                <div className={ui.className("vendors-174", "kpi")} data-native-key="vendors-174">
                  <div className={ui.className("vendors-175", "v")} data-native-key="vendors-175">
                    {ui.text("vendors-176", "9")}
                  </div>
                  <div className={ui.className("vendors-177", "l")} data-native-key="vendors-177">
                    {ui.text("vendors-178", "Vendors")}
                  </div>
                  <div className={ui.className("vendors-179", "s")} data-native-key="vendors-179">
                    {ui.text("vendors-180", "8 active · 1 blacklisted")}
                  </div>
                </div>
                {ui.text("vendors-181", "\n    ")}
                <div className={ui.className("vendors-182", "kpi")} data-native-key="vendors-182">
                  <div className={ui.className("vendors-183", "v")} data-native-key="vendors-183">
                    {ui.text("vendors-184", "9 / 13")}
                  </div>
                  <div className={ui.className("vendors-185", "l")} data-native-key="vendors-185">
                    {ui.text("vendors-186", "BOQ heads covered")}
                  </div>
                  <div className={ui.className("vendors-187", "s")} data-native-key="vendors-187">
                    {ui.text(
                      "vendors-188",
                      "no vendor yet: valves & instrumentation, electrical, scissor lift, PESO consultant",
                    )}
                    <span className={ui.className("vendors-189", "mk")} data-native-key="vendors-189">
                      {ui.text("vendors-190", "2")}
                    </span>
                  </div>
                </div>
                {ui.text("vendors-191", "\n    ")}
                <div className={ui.className("vendors-192", "kpi good")} data-native-key="vendors-192">
                  <div className={ui.className("vendors-193", "v")} data-native-key="vendors-193">
                    {ui.text("vendors-194", "2")}
                  </div>
                  <div className={ui.className("vendors-195", "l")} data-native-key="vendors-195">
                    {ui.text("vendors-196", "Items quoted by 2+ vendors")}
                  </div>
                  <div className={ui.className("vendors-197", "s")} data-native-key="vendors-197">
                    {ui.text("vendors-198", "compared automatically below")}
                    <span className={ui.className("vendors-199", "mk")} data-native-key="vendors-199">
                      {ui.text("vendors-200", "7")}
                    </span>
                  </div>
                </div>
                {ui.text("vendors-201", "\n    ")}
                <div className={ui.className("vendors-202", "kpi")} data-native-key="vendors-202">
                  <div className={ui.className("vendors-203", "v")} data-native-key="vendors-203">
                    {ui.text("vendors-204", "3")}
                  </div>
                  <div className={ui.className("vendors-205", "l")} data-native-key="vendors-205">
                    {ui.text("vendors-206", "POs this month")}
                  </div>
                  <div className={ui.className("vendors-207", "s")} data-native-key="vendors-207">
                    {ui.text("vendors-208", "K2 · KNR mobilisation")}
                  </div>
                </div>
                {ui.text("vendors-209", "\n  ")}
              </div>
              {ui.text("vendors-210", "\n  ")}
              <div className={ui.className("vendors-211", "toolbar")} data-native-key="vendors-211">
                {ui.text("vendors-212", "\n    ")}
                <div className={ui.className("vendors-213", "grow")} data-native-key="vendors-213">
                  <input
                    className={ui.className("vendors-214", "input")}
                    placeholder={"Search vendor, item, category, city…"}
                    data-native-key="vendors-214"
                    value={ui.value("vendors-214", "")}
                    onChange={(event) => ui.change("vendors-214", event.target.value, event)}
                  />
                </div>
                {ui.text("vendors-215", "\n    ")}
                <select
                  className={ui.className("vendors-216", "select")}
                  style={{ width: "190px" }}
                  data-native-key="vendors-216"
                  value={ui.value("vendors-216", "All categories (BOQ heads)")}
                  onChange={(event) => ui.change("vendors-216", event.target.value, event)}
                >
                  <option data-native-key="vendors-217">
                    {ui.text("vendors-218", "All categories (BOQ heads)")}
                  </option>
                  <option data-native-key="vendors-219">{ui.text("vendors-220", "Burner")}</option>
                  <option data-native-key="vendors-221">{ui.text("vendors-222", "Vaporiser")}</option>
                  <option data-native-key="vendors-223">
                    {ui.text("vendors-224", "Cylinder manifold / LOT")}
                  </option>
                  <option data-native-key="vendors-225">{ui.text("vendors-226", "Gas detection")}</option>
                  <option data-native-key="vendors-227">{ui.text("vendors-228", "Fire protection")}</option>
                  <option data-native-key="vendors-229">
                    {ui.text("vendors-230", "Pipeline & fittings")}
                  </option>
                  <option data-native-key="vendors-231">
                    {ui.text("vendors-232", "Valves & instrumentation")}
                  </option>
                  <option data-native-key="vendors-233">{ui.text("vendors-234", "Civil & shed")}</option>
                  <option data-native-key="vendors-235">
                    {ui.text("vendors-236", "Electrical & cabling")}
                  </option>
                  <option data-native-key="vendors-237">
                    {ui.text("vendors-238", "Installation contractor")}
                  </option>
                  <option data-native-key="vendors-239">
                    {ui.text("vendors-240", "Scissor lift / equipment")}
                  </option>
                  <option data-native-key="vendors-241">{ui.text("vendors-242", "Transport")}</option>
                  <option data-native-key="vendors-243">{ui.text("vendors-244", "PESO / consultant")}</option>
                  <option data-native-key="vendors-245">{ui.text("vendors-246", "Other")}</option>
                </select>
                <span className={ui.className("vendors-247", "mk")} data-native-key="vendors-247">
                  {ui.text("vendors-248", "1")}
                </span>
                {ui.text("vendors-249", "\n    ")}
                <select
                  className={ui.className("vendors-250", "select")}
                  style={{ width: "130px" }}
                  data-native-key="vendors-250"
                  value={ui.value("vendors-250", "All statuses")}
                  onChange={(event) => ui.change("vendors-250", event.target.value, event)}
                >
                  <option data-native-key="vendors-251">{ui.text("vendors-252", "All statuses")}</option>
                  <option data-native-key="vendors-253">{ui.text("vendors-254", "Active")}</option>
                  <option data-native-key="vendors-255">{ui.text("vendors-256", "On Hold")}</option>
                  <option data-native-key="vendors-257">{ui.text("vendors-258", "Blacklisted")}</option>
                </select>
                {ui.text("vendors-259", "\n    ")}
                <span
                  className={ui.className("vendors-260", "chip v4c")}
                  role={"button"}
                  tabIndex={"0"}
                  aria-pressed={"false"}
                  title={"Show only items quoted by two or more vendors"}
                  data-native-key="vendors-260"
                  onClick={(event) => ui.activate("vendors-260", event)}
                >
                  {ui.text("vendors-261", "Items with 2+ quotes ")}
                  <span className={ui.className("vendors-262", "cnt")} data-native-key="vendors-262">
                    {ui.text("vendors-263", "2")}
                  </span>
                </span>
                {ui.text("vendors-264", "\n    ")}
                <span className={ui.className("vendors-265", "count")} data-native-key="vendors-265">
                  {ui.text("vendors-266", "11 quotations · 9 vendors")}
                </span>
                {ui.text("vendors-267", "\n    ")}
                <button
                  className={ui.className("vendors-268", "btn")}
                  type={"button"}
                  data-native-key="vendors-268"
                  onClick={(event) => ui.activate("vendors-268", event)}
                >
                  <svg
                    width={"16"}
                    height={"16"}
                    viewBox={"0 0 24 24"}
                    fill={"none"}
                    stroke={"currentColor"}
                    strokeWidth={"1.8"}
                    strokeLinecap={"round"}
                    strokeLinejoin={"round"}
                    data-native-key="vendors-269"
                  >
                    <path d={"M12 21V9M6 13l6-6 6 6M4 3h16"} data-native-key="vendors-270"></path>
                  </svg>
                  {ui.text("vendors-271", " Import vendor list (Excel)")}
                </button>
                {ui.text("vendors-272", "\n    ")}
                <button
                  className={ui.className("vendors-273", "btn")}
                  type={"button"}
                  data-native-key="vendors-273"
                  onClick={(event) => ui.activate("vendors-273", event)}
                >
                  <svg
                    width={"16"}
                    height={"16"}
                    viewBox={"0 0 24 24"}
                    fill={"none"}
                    stroke={"currentColor"}
                    strokeWidth={"1.8"}
                    strokeLinecap={"round"}
                    strokeLinejoin={"round"}
                    data-native-key="vendors-274"
                  >
                    <path d={"M12 3v12M6 11l6 6 6-6M4 21h16"} data-native-key="vendors-275"></path>
                  </svg>
                  {ui.text("vendors-276", " Download CSV")}
                </button>
                {ui.text("vendors-277", "\n    ")}
                <button
                  className={ui.className("vendors-278", "btn")}
                  type={"button"}
                  data-native-key="vendors-278"
                  onClick={(event) => ui.activate("vendors-278", event)}
                >
                  <svg
                    width={"16"}
                    height={"16"}
                    viewBox={"0 0 24 24"}
                    fill={"none"}
                    stroke={"currentColor"}
                    strokeWidth={"1.8"}
                    strokeLinecap={"round"}
                    strokeLinejoin={"round"}
                    data-native-key="vendors-279"
                  >
                    <rect x={"3"} y={"3"} width={"7"} height={"7"} data-native-key="vendors-280"></rect>
                    <rect x={"14"} y={"3"} width={"7"} height={"7"} data-native-key="vendors-281"></rect>
                    <rect x={"3"} y={"14"} width={"7"} height={"7"} data-native-key="vendors-282"></rect>
                    <rect x={"14"} y={"14"} width={"7"} height={"7"} data-native-key="vendors-283"></rect>
                  </svg>
                  {ui.text("vendors-284", " Items & quotes")}
                </button>
                {ui.text("vendors-285", "\n    ")}
                <span className={ui.className("vendors-286", "v7addw")} data-native-key="vendors-286">
                  <button
                    className={ui.className("vendors-287", "btn v4menu-b")}
                    type={"button"}
                    role={"button"}
                    tabIndex={"0"}
                    aria-haspopup={"menu"}
                    title={"Add a category, sub-category or item to the item master"}
                    data-native-key="vendors-287"
                    onClick={(event) => ui.activate("vendors-287", event)}
                  >
                    {ui.text("vendors-288", "+ Category / item")}
                  </button>
                </span>
                <button
                  className={ui.className("vendors-289", "btn primary")}
                  type={"button"}
                  data-native-key="vendors-289"
                  onClick={(event) => ui.activate("vendors-289", event)}
                >
                  <svg
                    width={"16"}
                    height={"16"}
                    viewBox={"0 0 24 24"}
                    fill={"none"}
                    stroke={"currentColor"}
                    strokeWidth={"1.8"}
                    strokeLinecap={"round"}
                    strokeLinejoin={"round"}
                    data-native-key="vendors-290"
                  >
                    <path d={"M12 5v14M5 12h14"} data-native-key="vendors-291"></path>
                  </svg>
                  {ui.text("vendors-292", " Add vendor")}
                </button>
                <span className={ui.className("vendors-293", "mk")} data-native-key="vendors-293">
                  {ui.text("vendors-294", "6")}
                </span>
                {ui.text("vendors-295", "\n  ")}
              </div>
              {ui.text("vendors-296", "\n  ")}
              <div className={ui.className("vendors-297", "tablewrap")} data-native-key="vendors-297">
                <table style={{ minWidth: "1720px", fontSize: "11.5px" }} data-native-key="vendors-298">
                  {ui.text("vendors-299", "\n    ")}
                  <thead data-native-key="vendors-300">
                    <tr data-native-key="vendors-301" onClick={(event) => ui.activate("vendors-301", event)}>
                      <th
                        className={ui.className("vendors-302", "gs-h")}
                        tabIndex={"0"}
                        title={"Sort by Item / service5"}
                        aria-sort={"none"}
                        data-native-key="vendors-302"
                        onClick={(event) => ui.activate("vendors-302", event)}
                      >
                        {ui.text("vendors-303", "Item / service")}
                        <span className={ui.className("vendors-304", "mk")} data-native-key="vendors-304">
                          {ui.text("vendors-305", "5")}
                        </span>
                      </th>
                      <th
                        className={ui.className("vendors-306", "gs-h")}
                        tabIndex={"0"}
                        title={"Sort by Category"}
                        aria-sort={"none"}
                        data-native-key="vendors-306"
                        onClick={(event) => ui.activate("vendors-306", event)}
                      >
                        {ui.text("vendors-307", "Category")}
                      </th>
                      <th
                        className={ui.className("vendors-308", "gs-h")}
                        tabIndex={"0"}
                        title={"Sort by Vendor"}
                        aria-sort={"none"}
                        data-native-key="vendors-308"
                        onClick={(event) => ui.activate("vendors-308", event)}
                      >
                        {ui.text("vendors-309", "Vendor")}
                      </th>
                      <th
                        className={ui.className("vendors-310", "gs-h")}
                        tabIndex={"0"}
                        title={"Sort by City"}
                        aria-sort={"none"}
                        data-native-key="vendors-310"
                        onClick={(event) => ui.activate("vendors-310", event)}
                      >
                        {ui.text("vendors-311", "City")}
                      </th>
                      <th
                        className={ui.className("vendors-312", "gs-h")}
                        tabIndex={"0"}
                        title={"Sort by Contact name & no."}
                        aria-sort={"none"}
                        data-native-key="vendors-312"
                        onClick={(event) => ui.activate("vendors-312", event)}
                      >
                        {ui.text("vendors-313", "Contact name & no.")}
                      </th>
                      <th
                        className={ui.className("vendors-314", "gs-h")}
                        tabIndex={"0"}
                        title={"Sort by Email ID"}
                        aria-sort={"none"}
                        data-native-key="vendors-314"
                        onClick={(event) => ui.activate("vendors-314", event)}
                      >
                        {ui.text("vendors-315", "Email ID")}
                      </th>
                      <th
                        className={ui.className("vendors-316", "gs-h")}
                        tabIndex={"0"}
                        title={"Sort by Lead time"}
                        aria-sort={"none"}
                        data-native-key="vendors-316"
                        onClick={(event) => ui.activate("vendors-316", event)}
                      >
                        {ui.text("vendors-317", "Lead time")}
                      </th>
                      <th
                        className={ui.className("vendors-318", "gs-h")}
                        tabIndex={"0"}
                        title={"Sort by Payment terms"}
                        aria-sort={"none"}
                        data-native-key="vendors-318"
                        onClick={(event) => ui.activate("vendors-318", event)}
                      >
                        {ui.text("vendors-319", "Payment terms")}
                      </th>
                      <th
                        className={ui.className("vendors-320", "r gs-h")}
                        tabIndex={"0"}
                        title={"Sort by Item price (₹/unit)8"}
                        aria-sort={"none"}
                        data-native-key="vendors-320"
                        onClick={(event) => ui.activate("vendors-320", event)}
                      >
                        {ui.text("vendors-321", "Item price (₹/unit)")}
                        <span className={ui.className("vendors-322", "mk")} data-native-key="vendors-322">
                          {ui.text("vendors-323", "8")}
                        </span>
                      </th>
                      <th
                        className={ui.className("vendors-324", "gs-h")}
                        tabIndex={"0"}
                        title={"Sort by Quotation9"}
                        aria-sort={"none"}
                        data-native-key="vendors-324"
                        onClick={(event) => ui.activate("vendors-324", event)}
                      >
                        {ui.text("vendors-325", "Quotation")}
                        <span className={ui.className("vendors-326", "mk")} data-native-key="vendors-326">
                          {ui.text("vendors-327", "9")}
                        </span>
                      </th>
                      <th
                        className={ui.className("vendors-328", "gs-h")}
                        tabIndex={"0"}
                        title={"Sort by Note about the product"}
                        aria-sort={"none"}
                        data-native-key="vendors-328"
                        onClick={(event) => ui.activate("vendors-328", event)}
                      >
                        {ui.text("vendors-329", "Note about the product")}
                      </th>
                      <th
                        className={ui.className("vendors-330", "gs-h")}
                        tabIndex={"0"}
                        title={"Sort by Valid till"}
                        aria-sort={"none"}
                        data-native-key="vendors-330"
                        onClick={(event) => ui.activate("vendors-330", event)}
                      >
                        {ui.text("vendors-331", "Valid till")}
                      </th>
                      <th
                        className={ui.className("vendors-332", "gs-h")}
                        tabIndex={"0"}
                        title={"Sort by Status4"}
                        aria-sort={"none"}
                        data-native-key="vendors-332"
                        onClick={(event) => ui.activate("vendors-332", event)}
                      >
                        {ui.text("vendors-333", "Status")}
                        <span className={ui.className("vendors-334", "mk")} data-native-key="vendors-334">
                          {ui.text("vendors-335", "4")}
                        </span>
                      </th>
                      <th
                        className={ui.className("vendors-336", "gs-h")}
                        tabIndex={"0"}
                        title={"Sort by Last PO"}
                        aria-sort={"none"}
                        data-native-key="vendors-336"
                        onClick={(event) => ui.activate("vendors-336", event)}
                      >
                        {ui.text("vendors-337", "Last PO")}
                      </th>
                      <th
                        className={ui.className("vendors-338", "gs-h")}
                        tabIndex={"0"}
                        title={"Sort by GSTIN"}
                        aria-sort={"none"}
                        data-native-key="vendors-338"
                        onClick={(event) => ui.activate("vendors-338", event)}
                      >
                        {ui.text("vendors-339", "GSTIN")}
                      </th>
                      <th
                        data-native-key="vendors-340"
                        onClick={(event) => ui.activate("vendors-340", event)}
                      ></th>
                    </tr>
                  </thead>
                  {ui.text("vendors-341", "\n    ")}
                  <tbody data-native-key="vendors-342">
                    {ui.rows(
                      "vendors-342",
                      <>
                        {ui.text("vendors-343", "\n    ")}
                        {ui.visible("vendors-344") && (
                          <tr
                            className={ui.className("vendors-344", "addrow")}
                            data-native-key="vendors-344"
                            onClick={(event) => ui.activate("vendors-344", event)}
                          >
                            <td style={{ minWidth: "260px" }} data-native-key="vendors-345">
                              <select
                                className={ui.className("vendors-346", "select")}
                                data-native-key="vendors-346"
                                value={ui.value("vendors-346", "▼ Select item / service — all 928 items")}
                                onChange={(event) => ui.change("vendors-346", event.target.value, event)}
                              >
                                <option data-native-key="vendors-347">
                                  {ui.text("vendors-348", "▼ Select item / service — all 928 items")}
                                </option>
                                <optgroup
                                  label={
                                    "Cylinders & LPG › LPG cylinders (filled & empty, 2–47.5 kg, 425 kg) (19)"
                                  }
                                  data-native-key="vendors-349"
                                >
                                  <option data-native-key="vendors-350">
                                    {ui.text("vendors-351", "19 KG FILLED HP GAS RAZOR")}
                                  </option>
                                  <option data-native-key="vendors-352">
                                    {ui.text("vendors-353", "19 Kg Flame Plus")}
                                  </option>
                                  <option data-native-key="vendors-354">
                                    {ui.text("vendors-355", "19Kg Empty HP Cylinder")}
                                  </option>
                                  <option data-native-key="vendors-356">
                                    {ui.text("vendors-357", "19Kg LPG")}
                                  </option>
                                  <option data-native-key="vendors-358">
                                    {ui.text("vendors-359", "2 KG  FTL FILLED")}
                                  </option>
                                  <option data-native-key="vendors-360">
                                    {ui.text("vendors-361", "2 KG REFILL FILLED")}
                                  </option>
                                  <option data-native-key="vendors-362">
                                    {ui.text("vendors-363", "2kg Filled LPG Cylinder")}
                                  </option>
                                  <option data-native-key="vendors-364">
                                    {ui.text("vendors-365", "2Kg LPG Cylinder")}
                                  </option>
                                  <option data-native-key="vendors-366">
                                    {ui.text("vendors-367", "35Kg LPG Cylinder")}
                                  </option>
                                  <option data-native-key="vendors-368">
                                    {ui.text("vendors-369", "425 KGS IN 450 FILLED LPG CYL")}
                                  </option>
                                  <option data-native-key="vendors-370">
                                    {ui.text("vendors-371", "425KG FILLED HP GAS FLAME PLUS")}
                                  </option>
                                  <option data-native-key="vendors-372">
                                    {ui.text("vendors-373", "425Kg Flameplus SUMO Cylinder")}
                                  </option>
                                  <option data-native-key="vendors-374">
                                    {ui.text("vendors-375", "425Kg LPG Cylinder")}
                                  </option>
                                  <option data-native-key="vendors-376">
                                    {ui.text("vendors-377", "47.5Kg LPG Cylinder")}
                                  </option>
                                  <option data-native-key="vendors-378">
                                    {ui.text("vendors-379", "5KG CYLINDER BLUE (NON DOM)FUL")}
                                  </option>
                                  <option data-native-key="vendors-380">
                                    {ui.text("vendors-381", "5Kg Empty")}
                                  </option>
                                  <option data-native-key="vendors-382">
                                    {ui.text("vendors-383", "5kg LPG Cylinder")}
                                  </option>
                                  <option data-native-key="vendors-384">
                                    {ui.text("vendors-385", "5Kg ND New Connection")}
                                  </option>
                                  <option data-native-key="vendors-386">
                                    {ui.text("vendors-387", "Dummy 19 Kg Cylinder")}
                                  </option>
                                </optgroup>
                                <optgroup
                                  label={"Cylinders & LPG › Bulk LPG, propane & industrial gases (4)"}
                                  data-native-key="vendors-388"
                                >
                                  <option data-native-key="vendors-389">
                                    {ui.text("vendors-390", "Bulk Propane")}
                                  </option>
                                  <option data-native-key="vendors-391">
                                    {ui.text("vendors-392", "LPG")}
                                  </option>
                                  <option data-native-key="vendors-393">
                                    {ui.text("vendors-394", "Nitrogen Cylinders")}
                                  </option>
                                  <option data-native-key="vendors-395">
                                    {ui.text("vendors-396", "Razor Metal Cutting Gas")}
                                  </option>
                                </optgroup>
                                <optgroup
                                  label={"Cylinders & LPG › Bulk storage, tanks & tankers (4)"}
                                  data-native-key="vendors-397"
                                >
                                  <option data-native-key="vendors-398">
                                    {ui.text(
                                      "vendors-399",
                                      "19.8 MT (45.3m3) Propane Road Tanker with mounting on Primover - CA 1.0mm",
                                    )}
                                  </option>
                                  <option data-native-key="vendors-400">
                                    {ui.text("vendors-401", "LPG Bullet Tank - 28213.66 kg")}
                                  </option>
                                  <option data-native-key="vendors-402">
                                    {ui.text("vendors-403", "LPG Bullet Tank :  47022.77 kg LPG Tank")}
                                  </option>
                                  <option data-native-key="vendors-404">
                                    {ui.text("vendors-405", "LPG Shed")}
                                  </option>
                                </optgroup>
                                <optgroup
                                  label={"Cylinders & LPG › Hoses, adaptors & pipes (7)"}
                                  data-native-key="vendors-406"
                                >
                                  <option data-native-key="vendors-407">
                                    {ui.text(
                                      "vendors-408",
                                      "20mm ID 1.2 Meter LPG Hose meets EN BS  4089 Type D",
                                    )}
                                  </option>
                                  <option data-native-key="vendors-409">
                                    {ui.text("vendors-410", "3/4'' LPG Hose")}
                                  </option>
                                  <option data-native-key="vendors-411">
                                    {ui.text("vendors-412", "3/8 unreduced pressure LPG adapter")}
                                  </option>
                                  <option data-native-key="vendors-413">
                                    {ui.text("vendors-414", "7/8 unreduced pressure LPG adapter")}
                                  </option>
                                  <option data-native-key="vendors-415">
                                    {ui.text("vendors-416", "Copper pipe for Domestic LPG")}
                                  </option>
                                  <option data-native-key="vendors-417">
                                    {ui.text("vendors-418", "LPG Adaptor")}
                                  </option>
                                  <option data-native-key="vendors-419">
                                    {ui.text("vendors-420", "SS316 3/8 inch LPG Hose Pipe")}
                                  </option>
                                </optgroup>
                                <optgroup
                                  label={"Cylinders & LPG › Pressure reducing stations (5)"}
                                  data-native-key="vendors-421"
                                >
                                  <option data-native-key="vendors-422">
                                    {ui.text(
                                      "vendors-423",
                                      "Pressure Reducing Station up to 150 kg/hr  with Standby (L&T) for LPG",
                                    )}
                                  </option>
                                  <option data-native-key="vendors-424">
                                    {ui.text(
                                      "vendors-425",
                                      "Pressure Reducing Station up to 150 kg/hr  with Standby for LPG",
                                    )}
                                  </option>
                                  <option data-native-key="vendors-426">
                                    {ui.text(
                                      "vendors-427",
                                      "Pressure Reducing Station up to 250 kg/hr  with Standby (L&T) for LPG",
                                    )}
                                  </option>
                                  <option data-native-key="vendors-428">
                                    {ui.text(
                                      "vendors-429",
                                      "Pressure Reducing Station up to 30 kg/hr for LPG",
                                    )}
                                  </option>
                                  <option data-native-key="vendors-430">
                                    {ui.text(
                                      "vendors-431",
                                      "Pressure Reducing Station up to 500 kg/hr  with Standby (L&T) for LPG",
                                    )}
                                  </option>
                                </optgroup>
                                <optgroup
                                  label={"Cylinders & LPG › Liquid off-take & vaporiser units (5)"}
                                  data-native-key="vendors-432"
                                >
                                  <option data-native-key="vendors-433">
                                    {ui.text(
                                      "vendors-434",
                                      "FlowRight mini Plug & Use Self Standing Stationary LPG Liquid Off Take System Nos (FRMAA-430)",
                                    )}
                                  </option>
                                  <option data-native-key="vendors-435">
                                    {ui.text(
                                      "vendors-436",
                                      "FlowRight mini Plug & Use Self Standing Stationary LPG Liquid Off Take System Nos (FRMAA-6630)",
                                    )}
                                  </option>
                                  <option data-native-key="vendors-437">
                                    {ui.text(
                                      "vendors-438",
                                      "FlowRight mini-AA Plug & Use Self Standing Stationary LPG Liquid Off Take System (FRMAA-515)",
                                    )}
                                  </option>
                                  <option data-native-key="vendors-439">
                                    {ui.text(
                                      "vendors-440",
                                      "FlowRight mini-FDAA Plug & Use Self Standing Stationary LPG Liquid Off Take System (FRMFDAA-7750)",
                                    )}
                                  </option>
                                  <option data-native-key="vendors-441">
                                    {ui.text("vendors-442", "LPG VAPOURISER MINIVAP 30KG/HR")}
                                  </option>
                                </optgroup>
                                <optgroup
                                  label={"Cylinders & LPG › Filtration & liquid trap (4)"}
                                  data-native-key="vendors-443"
                                >
                                  <option data-native-key="vendors-444">
                                    {ui.text(
                                      "vendors-445",
                                      "LPG GAS FILTRATION SYSTEMS - FILTRATION LEVEL: 0.01 MICRON",
                                    )}
                                  </option>
                                  <option data-native-key="vendors-446">
                                    {ui.text(
                                      "vendors-447",
                                      "LPG GAS FILTRATION SYSTEMS - FILTRATION LEVEL: 0.1 TO 0.2 MICRON",
                                    )}
                                  </option>
                                  <option data-native-key="vendors-448">
                                    {ui.text(
                                      "vendors-449",
                                      "LPG GAS FILTRATION SYSTEMS - FILTRATION LEVEL: 05 TO 10 MICRON",
                                    )}
                                  </option>
                                  <option data-native-key="vendors-450">
                                    {ui.text("vendors-451", "LPG Liquid Trap")}
                                  </option>
                                </optgroup>
                                <optgroup
                                  label={"Cylinders & LPG › Cylinder handling (dock, stacker) (2)"}
                                  data-native-key="vendors-452"
                                >
                                  <option data-native-key="vendors-453">
                                    {ui.text(
                                      "vendors-454",
                                      "Elevating Dock for loading and unloading ofLPG 425/450 kg cylinders",
                                    )}
                                  </option>
                                  <option data-native-key="vendors-455">
                                    {ui.text(
                                      "vendors-456",
                                      "Manual Stacker for loading and unloading ofLPG 425/450 kg cylinders",
                                    )}
                                  </option>
                                </optgroup>
                                <optgroup
                                  label={"Cylinders & LPG › Deposits, recoveries & returns (8)"}
                                  data-native-key="vendors-457"
                                >
                                  <option data-native-key="vendors-458">
                                    {ui.text("vendors-459", "Cylinder Deposit")}
                                  </option>
                                  <option data-native-key="vendors-460">
                                    {ui.text("vendors-461", "DEF RETURN LPG IN 19 KG CYL")}
                                  </option>
                                  <option data-native-key="vendors-462">
                                    {ui.text("vendors-463", "DEF RETURN LPG IN 35 KG CYL")}
                                  </option>
                                  <option data-native-key="vendors-464">
                                    {ui.text("vendors-465", "DEF RETURN LPG IN 425 KG CYL")}
                                  </option>
                                  <option data-native-key="vendors-466">
                                    {ui.text("vendors-467", "DEF RETURN LPG IN 425 KG FLAMEPLUS CYL")}
                                  </option>
                                  <option data-native-key="vendors-468">
                                    {ui.text("vendors-469", "DEF RETURN LPG IN 47.5 KG CYL")}
                                  </option>
                                  <option data-native-key="vendors-470">
                                    {ui.text("vendors-471", "RECOVERY FOR CAPS SHORTAGE")}
                                  </option>
                                  <option data-native-key="vendors-472">
                                    {ui.text("vendors-473", "STANDARD RECOVERY 19 KG CYLINDER")}
                                  </option>
                                </optgroup>
                                <optgroup
                                  label={"Vaporisers › Manifold + vaporiser packages (2)"}
                                  data-native-key="vendors-474"
                                >
                                  <option data-native-key="vendors-475">
                                    {ui.text(
                                      "vendors-476",
                                      "2+2 Cyl Manifold with Ambient Air Vaporizer 15Kg/hr with Stand by regulation",
                                    )}
                                  </option>
                                  <option data-native-key="vendors-477">
                                    {ui.text(
                                      "vendors-478",
                                      "4 Cyl Manifold with Ambient Air Vaporizer 30Kg/hr with Stand by regulation & OPSO",
                                    )}
                                  </option>
                                </optgroup>
                                <optgroup
                                  label={"Vaporisers › Heaterless / indirect-heated (3)"}
                                  data-native-key="vendors-479"
                                >
                                  <option data-native-key="vendors-480">
                                    {ui.text(
                                      "vendors-481",
                                      "Vapo Right Heaterless Type  LPG Vaporiser 150 Kg/hr",
                                    )}
                                  </option>
                                  <option data-native-key="vendors-482">
                                    {ui.text(
                                      "vendors-483",
                                      "Vapo Right Heaterless Type  LPG Vaporiser 250 Kg/hr",
                                    )}
                                  </option>
                                  <option data-native-key="vendors-484">
                                    {ui.text(
                                      "vendors-485",
                                      "VapoRight (HLHWPE) - Heater-less, indirect heated LPG/Propane Vaporizer",
                                    )}
                                  </option>
                                </optgroup>
                                <optgroup
                                  label={"Vaporisers › Forced-draft ambient air (12)"}
                                  data-native-key="vendors-486"
                                >
                                  <option data-native-key="vendors-487">
                                    {ui.text(
                                      "vendors-488",
                                      "Forced Draft Ambient Air LPG Vaporizer 150 kg/hr",
                                    )}
                                  </option>
                                  <option data-native-key="vendors-489">
                                    {ui.text(
                                      "vendors-490",
                                      "Forced Draft Ambient Air LPG Vaporizer 200 kg/hr with standby Forced draft fan (Dual Fan)",
                                    )}
                                  </option>
                                  <option data-native-key="vendors-491">
                                    {ui.text("vendors-492", "Forced Draft Ambient Air Vaporizer 100Kg/hr")}
                                  </option>
                                  <option data-native-key="vendors-493">
                                    {ui.text("vendors-494", "Forced Draft Ambient Air Vaporizer 10Kg/hr")}
                                  </option>
                                  <option data-native-key="vendors-495">
                                    {ui.text("vendors-496", "Forced Draft Ambient Air Vaporizer 250Kg/hr")}
                                  </option>
                                  <option data-native-key="vendors-497">
                                    {ui.text("vendors-498", "Forced Draft Ambient Air Vaporizer 30Kg/hr")}
                                  </option>
                                  <option data-native-key="vendors-499">
                                    {ui.text("vendors-500", "Forced Draft Ambient Air Vaporizer 50Kg/hr")}
                                  </option>
                                  <option data-native-key="vendors-501">
                                    {ui.text("vendors-502", "Forced Draft Ambient Air Vaporizer 65Kg/hr")}
                                  </option>
                                  <option data-native-key="vendors-503">
                                    {ui.text(
                                      "vendors-504",
                                      "VapoRight FAA Forced Draft Ambient Air LPG  Vaporizer250 kg/hr with Standby Forced Draft  fan(Dual fan)",
                                    )}
                                  </option>
                                  <option data-native-key="vendors-505">
                                    {ui.text(
                                      "vendors-506",
                                      "VapoRight FAA Forced Draft Ambient Air LPG Vaporizer250 kg/hr with Standby Forced Draft fan",
                                    )}
                                  </option>
                                  <option data-native-key="vendors-507">
                                    {ui.text(
                                      "vendors-508",
                                      "VapoRight FDAA Forced Draft Ambient Air LPG Vaporizer 150 kg/hr",
                                    )}
                                  </option>
                                  <option data-native-key="vendors-509">
                                    {ui.text(
                                      "vendors-510",
                                      "VapoRight FDAA Forced Draft Ambient Air LPG Vaporizer 50 kg/hr",
                                    )}
                                  </option>
                                </optgroup>
                                <optgroup
                                  label={"Vaporisers › Hot-water bath type (11)"}
                                  data-native-key="vendors-511"
                                >
                                  <option data-native-key="vendors-512">
                                    {ui.text(
                                      "vendors-513",
                                      "Add on for FlowRight mini - 60 kg/hr Water  Bath Compact Vaporizer as standby",
                                    )}
                                  </option>
                                  <option data-native-key="vendors-514">
                                    {ui.text(
                                      "vendors-515",
                                      "Vapo Right WB Classic Hot Water Bath Type  LPG Vaporiser 150 Kg/hr",
                                    )}
                                  </option>
                                  <option data-native-key="vendors-516">
                                    {ui.text(
                                      "vendors-517",
                                      "Vapo Right WB Classic Hot Water Bath Type  LPG Vaporiser 250 Kg/hr",
                                    )}
                                  </option>
                                  <option data-native-key="vendors-518">
                                    {ui.text(
                                      "vendors-519",
                                      "VapoRight WB Hot Water Bath Type LPG Vaporiser 300 Kg/hr",
                                    )}
                                  </option>
                                  <option data-native-key="vendors-520">
                                    {ui.text(
                                      "vendors-521",
                                      "VapoRight WBC Compact Hot Water Bath Type LPG Vaporiser 100 Kg/hr",
                                    )}
                                  </option>
                                  <option data-native-key="vendors-522">
                                    {ui.text(
                                      "vendors-523",
                                      "VapoRight WBC Compact Hot Water Bath Type LPG Vaporiser 150 Kg/hr",
                                    )}
                                  </option>
                                  <option data-native-key="vendors-524">
                                    {ui.text(
                                      "vendors-525",
                                      "VapoRight WBC Compact Hot Water Bath Type LPG Vaporiser 30 Kg/hr",
                                    )}
                                  </option>
                                  <option data-native-key="vendors-526">
                                    {ui.text(
                                      "vendors-527",
                                      "VapoRight WBC Compact Hot Water Bath Type LPG Vaporiser 50 Kg/hr",
                                    )}
                                  </option>
                                  <option data-native-key="vendors-528">
                                    {ui.text(
                                      "vendors-529",
                                      "VapoRight WBC Compact Water Bath Vaporizer 60 Kg/hr",
                                    )}
                                  </option>
                                  <option data-native-key="vendors-530">
                                    {ui.text(
                                      "vendors-531",
                                      "VapoRight WBC Hot Water Bath Type LPG Vaporiser 150 Kg/hr",
                                    )}
                                  </option>
                                  <option data-native-key="vendors-532">
                                    {ui.text(
                                      "vendors-533",
                                      "VapoRight WBC Hot Water Bath Type LPG Vaporiser 200 Kg/hr",
                                    )}
                                  </option>
                                </optgroup>
                                <optgroup
                                  label={"Vaporisers › LOT & mini vaporisers (2)"}
                                  data-native-key="vendors-534"
                                >
                                  <option data-native-key="vendors-535">
                                    {ui.text("vendors-536", "LPG Lot Gas  Vaporizer 250Kg -Ultra Model")}
                                  </option>
                                  <option data-native-key="vendors-537">
                                    {ui.text("vendors-538", "LPG LOT Gas Vaporizer")}
                                  </option>
                                </optgroup>
                                <optgroup
                                  label={"Vaporisers › Ambient air (natural draft) (2)"}
                                  data-native-key="vendors-539"
                                >
                                  <option data-native-key="vendors-540">
                                    {ui.text("vendors-541", "Ambient Air Vaporizer 15Kg/hr")}
                                  </option>
                                  <option data-native-key="vendors-542">
                                    {ui.text(
                                      "vendors-543",
                                      "VapoRight AA Ambient Air LPG Vaporizer 30 kg/hr",
                                    )}
                                  </option>
                                </optgroup>
                                <optgroup
                                  label={"Vaporisers › Other vaporisers (by capacity) (2)"}
                                  data-native-key="vendors-544"
                                >
                                  <option data-native-key="vendors-545">
                                    {ui.text("vendors-546", "Vaporiser 10 Kg/hr")}
                                  </option>
                                  <option data-native-key="vendors-547">
                                    {ui.text("vendors-548", "Vaporizer - 30 kg/hr")}
                                  </option>
                                </optgroup>
                                <optgroup
                                  label={"Burners › Burner regulation (pressure train per burner) (7)"}
                                  data-native-key="vendors-549"
                                >
                                  <option data-native-key="vendors-550">
                                    {ui.text(
                                      "vendors-551",
                                      "Burner Regulation 25MM upto 100 kg/hr with OPSO & Liquid Trap",
                                    )}
                                  </option>
                                  <option data-native-key="vendors-552">
                                    {ui.text(
                                      "vendors-553",
                                      "Burner Regulation 50MM upto 300 kg/hr with OPSO & Liquid Trap",
                                    )}
                                  </option>
                                  <option data-native-key="vendors-554">
                                    {ui.text("vendors-555", "Burner Regulation with Safety shut off valve")}
                                  </option>
                                  <option data-native-key="vendors-556">
                                    {ui.text(
                                      "vendors-557",
                                      "Burner Regulation with Safety shut off valve  100MM",
                                    )}
                                  </option>
                                  <option data-native-key="vendors-558">
                                    {ui.text(
                                      "vendors-559",
                                      "Burner Regulation with Safety shut off valve 80MM",
                                    )}
                                  </option>
                                  <option data-native-key="vendors-560">
                                    {ui.text(
                                      "vendors-561",
                                      "Burner Regulation with Slam shut off valve 50MM",
                                    )}
                                  </option>
                                  <option data-native-key="vendors-562">
                                    {ui.text(
                                      "vendors-563",
                                      "Vanaz Burner Regulation 25MM upto 100 kg/hr with Liquid Trap",
                                    )}
                                  </option>
                                </optgroup>
                                <optgroup
                                  label={"Burners › Burner controllers, monitors & panels (5)"}
                                  data-native-key="vendors-564"
                                >
                                  <option data-native-key="vendors-565">
                                    {ui.text("vendors-566", "Burner Monitor Controller")}
                                  </option>
                                  <option data-native-key="vendors-567">
                                    {ui.text("vendors-568", "Burner Sequence Controller")}
                                  </option>
                                  <option data-native-key="vendors-569">
                                    {ui.text("vendors-570", "Control Panel Board for Burner")}
                                  </option>
                                  <option data-native-key="vendors-571">
                                    {ui.text(
                                      "vendors-572",
                                      "Control Panel for the Burner with Honeywell PID Controller & Burner controller",
                                    )}
                                  </option>
                                  <option data-native-key="vendors-573">
                                    {ui.text("vendors-574", "GAS BURNER SEQUENCE CONTROLLER")}
                                  </option>
                                </optgroup>
                                <optgroup
                                  label={"Burners › Packaged boiler (burner separate) (1)"}
                                  data-native-key="vendors-575"
                                >
                                  <option data-native-key="vendors-576">
                                    {ui.text(
                                      "vendors-577",
                                      "Forbes Marshall Make Modular 4 TPH LPG Fired Boiler without burner, 10.5 Kg/cm2 (g)",
                                    )}
                                  </option>
                                </optgroup>
                                <optgroup
                                  label={"Burners › Modulating burners for TFH / hot-water boilers (8)"}
                                  data-native-key="vendors-578"
                                >
                                  <option data-native-key="vendors-579">
                                    {ui.text(
                                      "vendors-580",
                                      "Dual Block Burner – BI-3X # 2500 KW, Dual Fuel LDO/Gas for DM50",
                                    )}
                                  </option>
                                  <option data-native-key="vendors-581">
                                    {ui.text(
                                      "vendors-582",
                                      "E-RS/M BLU modulating gas burner  for Thermic Fluid Heater",
                                    )}
                                  </option>
                                  <option data-native-key="vendors-583">
                                    {ui.text(
                                      "vendors-584",
                                      "E-RS/M BLU modulating gas burner for Thermic Fluid Heater 500/ KW/hr (Min)",
                                    )}
                                  </option>
                                  <option data-native-key="vendors-585">
                                    {ui.text(
                                      "vendors-586",
                                      "Modulating gas burner for 10,00,000K cal Thermic fluid heater",
                                    )}
                                  </option>
                                  <option data-native-key="vendors-587">
                                    {ui.text(
                                      "vendors-588",
                                      "Modulating gas burner for 15,00,000K cal Hot Water Boiler",
                                    )}
                                  </option>
                                  <option data-native-key="vendors-589">
                                    {ui.text(
                                      "vendors-590",
                                      "Modulating gas burner for 15,00,000K cal Thermic fluid heater",
                                    )}
                                  </option>
                                  <option data-native-key="vendors-591">
                                    {ui.text(
                                      "vendors-592",
                                      "Modulating gas burner for 20,00,000K cal Thermic fluid heater",
                                    )}
                                  </option>
                                  <option data-native-key="vendors-593">
                                    {ui.text(
                                      "vendors-594",
                                      "Modulating gas burner for 30,00,000K cal Thermic fluid heater",
                                    )}
                                  </option>
                                </optgroup>
                                <optgroup
                                  label={"Burners › Kiln & open-flame burners (3)"}
                                  data-native-key="vendors-595"
                                >
                                  <option data-native-key="vendors-596">
                                    {ui.text("vendors-597", "Linofire burner")}
                                  </option>
                                  <option data-native-key="vendors-598">
                                    {ui.text("vendors-599", "REKO-NxT-SIK-FF series open flame burner")}
                                  </option>
                                  <option data-native-key="vendors-600">
                                    {ui.text("vendors-601", "RKG Rotary Kiln Burner")}
                                  </option>
                                </optgroup>
                                <optgroup
                                  label={"Burners › Riello burners (8)"}
                                  data-native-key="vendors-602"
                                >
                                  <option data-native-key="vendors-603">
                                    {ui.text("vendors-604", "BP N 18 GV Riello High Temperature Gas Burner")}
                                  </option>
                                  <option data-native-key="vendors-605">
                                    {ui.text("vendors-606", "Riello Gas Burner FS10")}
                                  </option>
                                  <option data-native-key="vendors-607">
                                    {ui.text("vendors-608", "Riello Gas Burner FS20")}
                                  </option>
                                  <option data-native-key="vendors-609">
                                    {ui.text("vendors-610", "Riello Gas Burner FS20 Long Blast Tube")}
                                  </option>
                                  <option data-native-key="vendors-611">
                                    {ui.text("vendors-612", "Riello Gas Burner Gas 3")}
                                  </option>
                                  <option data-native-key="vendors-613">
                                    {ui.text("vendors-614", "RIELLO GAS BURNER GAS 4")}
                                  </option>
                                  <option data-native-key="vendors-615">
                                    {ui.text("vendors-616", "RIELLO GAS BURNER GAS4")}
                                  </option>
                                  <option data-native-key="vendors-617">
                                    {ui.text(
                                      "vendors-618",
                                      "RIELLO Industrial Modulating Gas Burner Model: DB 2 S/E TC FS1",
                                    )}
                                  </option>
                                </optgroup>
                                <optgroup
                                  label={"Burners › Flame Right duo-bloc burners (4)"}
                                  data-native-key="vendors-619"
                                >
                                  <option data-native-key="vendors-620">
                                    {ui.text(
                                      "vendors-621",
                                      "Flame Right DuoBloc LPG/NG Burner with  Single Stage operation with MultiBloc multi  functional gas controls - VBCB-VFDBPO1SLN1352",
                                    )}
                                  </option>
                                  <option data-native-key="vendors-622">
                                    {ui.text(
                                      "vendors-623",
                                      "Flame Right DuoBloc LPG/NG Burner with  Single Stage operation with MultiBloc multi  functional gas controls - VFDBPO1SLN1770",
                                    )}
                                  </option>
                                  <option data-native-key="vendors-624">
                                    {ui.text(
                                      "vendors-625",
                                      "Flame Right DuoBloc LPG/NG Burner with Single Stage operation - 1SVB167668",
                                    )}
                                  </option>
                                  <option data-native-key="vendors-626">
                                    {ui.text(
                                      "vendors-627",
                                      "Flame Right DuoBloc LPG/NG Burner with Single Stage operation with MultiBloc multi functional gas controls - VFDBPO1SLN1770",
                                    )}
                                  </option>
                                </optgroup>
                                <optgroup
                                  label={"Burners › Wesman burners & jackets (4)"}
                                  data-native-key="vendors-628"
                                >
                                  <option data-native-key="vendors-629">
                                    {ui.text("vendors-630", "AISI-304 JACKET FOR WESMAN4425-3 BURNER")}
                                  </option>
                                  <option data-native-key="vendors-631">
                                    {ui.text("vendors-632", "Gas Burner 25 - 6 (30-400KW) - Wesman")}
                                  </option>
                                  <option data-native-key="vendors-633">
                                    {ui.text(
                                      "vendors-634",
                                      "WESMAN 4425-3 GAS BURNER WITH STANDARD CI MOUNTING",
                                    )}
                                  </option>
                                  <option data-native-key="vendors-635">
                                    {ui.text(
                                      "vendors-636",
                                      "WESMAN SQUARE WHYTHEAT-KOR EQUIVALENT BURNER BLOCKB4-2121/2 BURNER MODEL 44253",
                                    )}
                                  </option>
                                </optgroup>
                                <optgroup
                                  label={"Burners › Tecflame burners (4)"}
                                  data-native-key="vendors-637"
                                >
                                  <option data-native-key="vendors-638">
                                    {ui.text("vendors-639", "Tecflame burner")}
                                  </option>
                                  <option data-native-key="vendors-640">
                                    {ui.text("vendors-641", "Tecflame burner 400 Kw")}
                                  </option>
                                  <option data-native-key="vendors-642">
                                    {ui.text("vendors-643", "Tecflame burner 439Kw")}
                                  </option>
                                  <option data-native-key="vendors-644">
                                    {ui.text("vendors-645", "Tecflame burner 550 Kw")}
                                  </option>
                                </optgroup>
                                <optgroup
                                  label={"Burners › Burner accessories & spares (3)"}
                                  data-native-key="vendors-646"
                                >
                                  <option data-native-key="vendors-647">
                                    {ui.text("vendors-648", "2nd Stage Gas Train for Burner")}
                                  </option>
                                  <option data-native-key="vendors-649">
                                    {ui.text("vendors-650", "3/8 Burner Flexible")}
                                  </option>
                                  <option data-native-key="vendors-651">
                                    {ui.text("vendors-652", "Wall spacer Adaptor for REKO-70 Burner")}
                                  </option>
                                </optgroup>
                                <optgroup
                                  label={
                                    "Burners › Other-make gas burners (Baltur, FBR, TBR, Dual-block) (10)"
                                  }
                                  data-native-key="vendors-653"
                                >
                                  <option data-native-key="vendors-654">
                                    {ui.text(
                                      "vendors-655",
                                      "12T -E-RB9SMC03T250 modulating gas burner including blower",
                                    )}
                                  </option>
                                  <option data-native-key="vendors-656">
                                    {ui.text("vendors-657", "Baltur TBG 85 P - 80 LX P")}
                                  </option>
                                  <option data-native-key="vendors-658">
                                    {ui.text("vendors-659", "BTG20 Burner")}
                                  </option>
                                  <option data-native-key="vendors-660">
                                    {ui.text("vendors-661", "E-RB Dual Block Burner")}
                                  </option>
                                  <option data-native-key="vendors-662">
                                    {ui.text("vendors-663", "FBR Bruciatori Burner Model GAS P 150/2 CE-03")}
                                  </option>
                                  <option data-native-key="vendors-664">
                                    {ui.text("vendors-665", "FBR Bruciatori Gas Burner Model GASP150/2")}
                                  </option>
                                  <option data-native-key="vendors-666">
                                    {ui.text("vendors-667", "Fully Automatic, Dual Block Gas Burner")}
                                  </option>
                                  <option data-native-key="vendors-668">
                                    {ui.text("vendors-669", "Gas Burner Modal BI-07-B-G-M-S (6,000 KW)")}
                                  </option>
                                  <option data-native-key="vendors-670">
                                    {ui.text("vendors-671", "GAS FIRED BURNER")}
                                  </option>
                                  <option data-native-key="vendors-672">
                                    {ui.text("vendors-673", "LPG Burner With Regulation")}
                                  </option>
                                </optgroup>
                                <optgroup
                                  label={"Gas trains & controls › Gas trains & multiblocks (6)"}
                                  data-native-key="vendors-674"
                                >
                                  <option data-native-key="vendors-675">
                                    {ui.text("vendors-676", "GAS MULTI BLOCK")}
                                  </option>
                                  <option data-native-key="vendors-677">
                                    {ui.text("vendors-678", "Gas Train")}
                                  </option>
                                  <option data-native-key="vendors-679">
                                    {ui.text(
                                      "vendors-680",
                                      "Low Pressure (Lp) Gas Train For 3.5 Tph Boiler. Complete Assembly Of Multiblock And Pilot Block VPS .",
                                    )}
                                  </option>
                                  <option data-native-key="vendors-681">
                                    {ui.text(
                                      "vendors-682",
                                      "Multi Block SKU : CUST-MBS MB-DLE 412 B01 S50 AC 230V",
                                    )}
                                  </option>
                                  <option data-native-key="vendors-683">
                                    {ui.text("vendors-684", "MULTI BLOCK SOLENOID VALVE")}
                                  </option>
                                  <option data-native-key="vendors-685">
                                    {ui.text("vendors-686", "Multiblock Solenoid Valve")}
                                  </option>
                                </optgroup>
                                <optgroup
                                  label={"Gas trains & controls › Ignition (transformers, rods, cables) (8)"}
                                  data-native-key="vendors-687"
                                >
                                  <option data-native-key="vendors-688">
                                    {ui.text("vendors-689", "Ignition cable")}
                                  </option>
                                  <option data-native-key="vendors-690">
                                    {ui.text("vendors-691", "IGNITION CABLE WITH LUGS")}
                                  </option>
                                  <option data-native-key="vendors-692">
                                    {ui.text("vendors-693", "Ignition Rod")}
                                  </option>
                                  <option data-native-key="vendors-694">
                                    {ui.text(
                                      "vendors-695",
                                      "Ignition Rod SKU : GCTS-IGROD Ceramic tube & ferule included",
                                    )}
                                  </option>
                                  <option data-native-key="vendors-696">
                                    {ui.text("vendors-697", "Ignition Transformer")}
                                  </option>
                                  <option data-native-key="vendors-698">
                                    {ui.text("vendors-699", "Ignition transformer")}
                                  </option>
                                  <option data-native-key="vendors-700">
                                    {ui.text("vendors-701", "IGNITION TRANSFORMER - MAKE COFI MODEL TRE 820")}
                                  </option>
                                  <option data-native-key="vendors-702">
                                    {ui.text("vendors-703", "IGNITION TRANSFORMER - MAKE COFI MODEL TRE 830")}
                                  </option>
                                </optgroup>
                                <optgroup
                                  label={"Gas trains & controls › Sequence & temperature controllers (3)"}
                                  data-native-key="vendors-704"
                                >
                                  <option data-native-key="vendors-705">
                                    {ui.text("vendors-706", "Sequence Controller(LME11.330C2)")}
                                  </option>
                                  <option data-native-key="vendors-707">
                                    {ui.text("vendors-708", "Temp Controller 72X72 PT-100")}
                                  </option>
                                  <option data-native-key="vendors-709">
                                    {ui.text("vendors-710", "Temp Controller 96X96 PT-100 SKU : SVAP-TC9696")}
                                  </option>
                                </optgroup>
                                <optgroup
                                  label={
                                    "Gas trains & controls › Leak-detection controllers & auto changeover (11)"
                                  }
                                  data-native-key="vendors-711"
                                >
                                  <option data-native-key="vendors-712">
                                    {ui.text("vendors-713", "Addressable Gas Leak Monitoring Controller")}
                                  </option>
                                  <option data-native-key="vendors-714">
                                    {ui.text(
                                      "vendors-715",
                                      "Addressable Gas Leak Monitoring Controllerwith Cylinder Auto Changeover System",
                                    )}
                                  </option>
                                  <option data-native-key="vendors-716">
                                    {ui.text(
                                      "vendors-717",
                                      "Auto Changeover Module for DetectRight  Controller Pro/Plus",
                                    )}
                                  </option>
                                  <option data-native-key="vendors-718">
                                    {ui.text(
                                      "vendors-719",
                                      "Auto Changeover Module for Gas Leak Monitoring Controller",
                                    )}
                                  </option>
                                  <option data-native-key="vendors-720">
                                    {ui.text(
                                      "vendors-721",
                                      "Auto Changeover Solenoid Valve Skid 25MM with bypass",
                                    )}
                                  </option>
                                  <option data-native-key="vendors-722">
                                    {ui.text("vendors-723", "Detect Right Controller Pro")}
                                  </option>
                                  <option data-native-key="vendors-724">
                                    {ui.text("vendors-725", "DetectRight Controller Plus")}
                                  </option>
                                  <option data-native-key="vendors-726">
                                    {ui.text("vendors-727", "Flame Proof Gas Leak Detector (CatalyticType)")}
                                  </option>
                                  <option data-native-key="vendors-728">
                                    {ui.text("vendors-729", "Indian Controller")}
                                  </option>
                                  <option data-native-key="vendors-730">
                                    {ui.text("vendors-731", "Leak Detection System Controller")}
                                  </option>
                                  <option data-native-key="vendors-732">
                                    {ui.text(
                                      "vendors-733",
                                      "Leak Detector system with 16 channels + 8 sensors & Monitoring Controller",
                                    )}
                                  </option>
                                </optgroup>
                                <optgroup
                                  label={"Gas trains & controls › Solenoid & shut-off valves (7)"}
                                  data-native-key="vendors-734"
                                >
                                  <option data-native-key="vendors-735">
                                    {ui.text(
                                      "vendors-736",
                                      "Air Solenoid flow control valve (3 position High/Low/OFF or ON/OFF)",
                                    )}
                                  </option>
                                  <option data-native-key="vendors-737">
                                    {ui.text("vendors-738", "Dungs Gas Solenoid Valve MVDLE 210/5")}
                                  </option>
                                  <option data-native-key="vendors-739">
                                    {ui.text("vendors-740", "EVPCF06V-008 - Solenoid Valve")}
                                  </option>
                                  <option data-native-key="vendors-741">
                                    {ui.text("vendors-742", "EWF02V-008 - Solenoid Valve")}
                                  </option>
                                  <option data-native-key="vendors-743">
                                    {ui.text("vendors-744", "Flame Proof PESO Approved 40mm Solenoid\nvalve")}
                                  </option>
                                  <option data-native-key="vendors-745">
                                    {ui.text("vendors-746", "Gas shut off solenoid valve")}
                                  </option>
                                  <option data-native-key="vendors-747">
                                    {ui.text("vendors-748", "Solenoid Valve")}
                                  </option>
                                </optgroup>
                                <optgroup
                                  label={
                                    "Gas trains & controls › Flame-proof accessories (hooter, switch, enclosure) (4)"
                                  }
                                  data-native-key="vendors-749"
                                >
                                  <option data-native-key="vendors-750">
                                    {ui.text("vendors-751", "Flame Proof Heater Enclosure 3/4''")}
                                  </option>
                                  <option data-native-key="vendors-752">
                                    {ui.text("vendors-753", "Flame Proof Hooter")}
                                  </option>
                                  <option data-native-key="vendors-754">
                                    {ui.text(
                                      "vendors-755",
                                      "Flame Proof PESO approved Pressure Switch\nAssembly for low pressure indication",
                                    )}
                                  </option>
                                  <option data-native-key="vendors-756">
                                    {ui.text(
                                      "vendors-757",
                                      "Pressure Switch Flame Proof PESO Approved  Assembly",
                                    )}
                                  </option>
                                </optgroup>
                                <optgroup
                                  label={"Manifolds & LOT › Auto changeover & PLC control (2)"}
                                  data-native-key="vendors-758"
                                >
                                  <option data-native-key="vendors-759">
                                    {ui.text("vendors-760", "Auto Changeover with Bypass 40MM")}
                                  </option>
                                  <option data-native-key="vendors-761">
                                    {ui.text(
                                      "vendors-762",
                                      "PLC Based Cylinder Auto Changeover Control\nPanel",
                                    )}
                                  </option>
                                </optgroup>
                                <optgroup
                                  label={"Manifolds & LOT › VOT manifolds (5)"}
                                  data-native-key="vendors-763"
                                >
                                  <option data-native-key="vendors-764">
                                    {ui.text("vendors-765", "10 Point VOT Manifold")}
                                  </option>
                                  <option data-native-key="vendors-766">
                                    {ui.text(
                                      "vendors-767",
                                      '20 Cylinder LPG VOT (SS316 SCH80 Seamless) Manifold with 1" ASA300 Fire Safe Ball Valve',
                                    )}
                                  </option>
                                  <option data-native-key="vendors-768">
                                    {ui.text("vendors-769", "4 point VOT manifold")}
                                  </option>
                                  <option data-native-key="vendors-770">
                                    {ui.text("vendors-771", "5 No. VOT Manifold")}
                                  </option>
                                  <option data-native-key="vendors-772">
                                    {ui.text("vendors-773", "5 Point VOT Manifold")}
                                  </option>
                                </optgroup>
                                <optgroup
                                  label={"Manifolds & LOT › LOT cylinder manifolds (SCH80) (18)"}
                                  data-native-key="vendors-774"
                                >
                                  <option data-native-key="vendors-775">
                                    {ui.text(
                                      "vendors-776",
                                      '10 Cylinder LPG LOT (SCH80 Seamless) Manifold with 1" ASA300 Fire Safe Ball Valve',
                                    )}
                                  </option>
                                  <option data-native-key="vendors-777">
                                    {ui.text(
                                      "vendors-778",
                                      '12 Cylinder LPG LOT (SCH80 Seamless) Manifold with 1" ASA300 Fire Safe Ball Valve',
                                    )}
                                  </option>
                                  <option data-native-key="vendors-779">
                                    {ui.text(
                                      "vendors-780",
                                      '15 Cylinder LPG LOT (SCH80 Seamless) Manifold with 1" ASA300 Fire Safe Ball Valve',
                                    )}
                                  </option>
                                  <option data-native-key="vendors-781">
                                    {ui.text(
                                      "vendors-782",
                                      '20 Cylinder LPG LOT (SCH80 Seamless) Manifold with 1" ASA300 Fire Safe Ball Valve',
                                    )}
                                  </option>
                                  <option data-native-key="vendors-783">
                                    {ui.text(
                                      "vendors-784",
                                      '5 Cylinder LPG LOT (SCH80 Seamless) Manifold with 1" ASA300 Fire Safe Ball Valve',
                                    )}
                                  </option>
                                  <option data-native-key="vendors-785">
                                    {ui.text("vendors-786", "5*2 CYLINDER MANIFOLD SYSTEM")}
                                  </option>
                                  <option data-native-key="vendors-787">
                                    {ui.text(
                                      "vendors-788",
                                      '6 Cylinder LPG LOT (SCH80 Seamless) Manifold with 1" ASA300 Fire Safe Ball Valve',
                                    )}
                                  </option>
                                  <option data-native-key="vendors-789">
                                    {ui.text(
                                      "vendors-790",
                                      "7 Cylinder LPG LOT (SCH80 Seamless) Manifold for 47.5KG LOT Cylinders",
                                    )}
                                  </option>
                                  <option data-native-key="vendors-791">
                                    {ui.text(
                                      "vendors-792",
                                      '8 Cylinder LPG LOT (SCH80 Seamless) Manifold with 1" ASA300 Fire Safe Ball Valve',
                                    )}
                                  </option>
                                  <option data-native-key="vendors-793">
                                    {ui.text(
                                      "vendors-794",
                                      "8 Cylinder LPG LOT (SCH80 Seamless) Manifold with 20mm ASA300 Fire Safe Ball Valve",
                                    )}
                                  </option>
                                  <option data-native-key="vendors-795">
                                    {ui.text(
                                      "vendors-796",
                                      "LOT Cylinder Header System for 2 Nos of 425 / 450 Kg Cylinders with isolation valve (Hydro- tested at 25 Kgf/cm2)",
                                    )}
                                  </option>
                                  <option data-native-key="vendors-797">
                                    {ui.text(
                                      "vendors-798",
                                      "LOT Cylinder Manifold for 1 No of 425/450 Kg  Cylinders with 25MM outlet",
                                    )}
                                  </option>
                                  <option data-native-key="vendors-799">
                                    {ui.text(
                                      "vendors-800",
                                      "LOT Cylinder Manifold for 2 Nos of 422/425 /450 Kg Cylinders with 25MM outlet",
                                    )}
                                  </option>
                                  <option data-native-key="vendors-801">
                                    {ui.text(
                                      "vendors-802",
                                      "LOT Cylinder Manifold for 2 Nos of 425/450 Kg  Cylinders with 25MM outlet",
                                    )}
                                  </option>
                                  <option data-native-key="vendors-803">
                                    {ui.text(
                                      "vendors-804",
                                      "LOT Cylinder Manifold System for 16 Nos of 33/35  /47.5 kg Cylinders with 25MM outlet",
                                    )}
                                  </option>
                                  <option data-native-key="vendors-805">
                                    {ui.text(
                                      "vendors-806",
                                      "LOT Cylinder Manifold System for 20Nos of 33/35/47.5 kg Cylinder with 25MM outlet",
                                    )}
                                  </option>
                                  <option data-native-key="vendors-807">
                                    {ui.text(
                                      "vendors-808",
                                      "LOT Cylinder Manifold System for 4 Nos of 33/35  /47.5 kg Cylinders with 25MM outlet",
                                    )}
                                  </option>
                                  <option data-native-key="vendors-809">
                                    {ui.text(
                                      "vendors-810",
                                      "LOT Cylinder Manifold System for 6 Nos of 33/35  /47.5 kg Cylinders with 25MM outlet",
                                    )}
                                  </option>
                                </optgroup>
                                <optgroup
                                  label={"Manifolds & LOT › Manifold points (5 / 15 point) (2)"}
                                  data-native-key="vendors-811"
                                >
                                  <option data-native-key="vendors-812">
                                    {ui.text("vendors-813", "Manifold 15 point")}
                                  </option>
                                  <option data-native-key="vendors-814">
                                    {ui.text("vendors-815", "Manifold 5 Point")}
                                  </option>
                                </optgroup>
                                <optgroup
                                  label={"Manifolds & LOT › LOT valves (ball, non-return) (4)"}
                                  data-native-key="vendors-816"
                                >
                                  <option data-native-key="vendors-817">
                                    {ui.text("vendors-818", "1/2 BALL VALVE THREADED LOT")}
                                  </option>
                                  <option data-native-key="vendors-819">
                                    {ui.text("vendors-820", "Lot Non Return Valve 1/2")}
                                  </option>
                                  <option data-native-key="vendors-821">
                                    {ui.text("vendors-822", "LOT Non-Return Valve 15mm")}
                                  </option>
                                  <option data-native-key="vendors-823">
                                    {ui.text("vendors-824", "LOT NRV")}
                                  </option>
                                </optgroup>
                                <optgroup
                                  label={"Manifolds & LOT › LOT adaptors, hoses & pigtails (5)"}
                                  data-native-key="vendors-825"
                                >
                                  <option data-native-key="vendors-826">
                                    {ui.text(
                                      "vendors-827",
                                      "15mm ID 1 Meter LPG LOT Hose meets EN 1762 Type D",
                                    )}
                                  </option>
                                  <option data-native-key="vendors-828">
                                    {ui.text("vendors-829", "LOT Adapter Brass Forged Ribbed 3/8 F X ACME")}
                                  </option>
                                  <option data-native-key="vendors-830">
                                    {ui.text("vendors-831", "LOT ADAPTOR")}
                                  </option>
                                  <option data-native-key="vendors-832">
                                    {ui.text("vendors-833", "Lot Adaptor Nitco")}
                                  </option>
                                  <option data-native-key="vendors-834">
                                    {ui.text("vendors-835", 'SPECIAL BUILT HOUSE 36" CYLINDER PIGTAIL')}
                                  </option>
                                </optgroup>
                                <optgroup
                                  label={
                                    "Filters & strainers › Liquid-line filter skids (valve + strainer + sight glass) (3)"
                                  }
                                  data-native-key="vendors-836"
                                >
                                  <option data-native-key="vendors-837">
                                    {ui.text(
                                      "vendors-838",
                                      "Class 300 Fire Safe ball Valve,Y Strainer, Sight Glass Indicator for LPG Liquid Line 25MM",
                                    )}
                                  </option>
                                  <option data-native-key="vendors-839">
                                    {ui.text(
                                      "vendors-840",
                                      "Socket Weld Fire Safe ball Valve, Y Strainer,  Sight Flow Indicator with bypass for LPG  Liquid Line 25MM",
                                    )}
                                  </option>
                                  <option data-native-key="vendors-841">
                                    {ui.text(
                                      "vendors-842",
                                      "Socket Weld Fire Safe ball Valve, Y Strainer, Sight Flow Indicator with bypass for LPG Liquid Line 25MM",
                                    )}
                                  </option>
                                </optgroup>
                                <optgroup
                                  label={"Filters & strainers › Contaminant separators (Filter Right) (4)"}
                                  data-native-key="vendors-843"
                                >
                                  <option data-native-key="vendors-844">
                                    {ui.text(
                                      "vendors-845",
                                      "Filter Right Contaminant Separator (up to 100 Kg/hr)",
                                    )}
                                  </option>
                                  <option data-native-key="vendors-846">
                                    {ui.text(
                                      "vendors-847",
                                      "Filter Right Contaminant Separator (up to 150  Kg/hr.)",
                                    )}
                                  </option>
                                  <option data-native-key="vendors-848">
                                    {ui.text(
                                      "vendors-849",
                                      "Filter Right Contaminant Separator (up to 200 Kg/hr)",
                                    )}
                                  </option>
                                  <option data-native-key="vendors-850">
                                    {ui.text(
                                      "vendors-851",
                                      "Filter Right Contaminant Separator (up to 400 Kg/hr)",
                                    )}
                                  </option>
                                </optgroup>
                                <optgroup
                                  label={"Filters & strainers › Y-strainers (5)"}
                                  data-native-key="vendors-852"
                                >
                                  <option data-native-key="vendors-853">
                                    {ui.text("vendors-854", "25mm Y Strainer")}
                                  </option>
                                  <option data-native-key="vendors-855">
                                    {ui.text("vendors-856", "50 mm Y-Strainer")}
                                  </option>
                                  <option data-native-key="vendors-857">
                                    {ui.text("vendors-858", "80mm Class 150 flanged 'Y' Strainer")}
                                  </option>
                                  <option data-native-key="vendors-859">
                                    {ui.text("vendors-860", "C I \"Y Strainer Flange End Size 3''")}
                                  </option>
                                  <option data-native-key="vendors-861">
                                    {ui.text("vendors-862", "Y Strainer 25MM 300# Flanged")}
                                  </option>
                                </optgroup>
                                <optgroup
                                  label={"Filters & strainers › Gas filters & filter elements (16)"}
                                  data-native-key="vendors-863"
                                >
                                  <option data-ni={"NI-0008"} data-native-key="vendors-864">
                                    {ui.text(
                                      "vendors-865",
                                      "Gas filter Madas FM25 (DN25, 6 bar, 50 µ) — pending approval",
                                    )}
                                  </option>
                                  <option data-native-key="vendors-866">
                                    {ui.text("vendors-867", "DN50 Eska Filter")}
                                  </option>
                                  <option data-native-key="vendors-868">
                                    {ui.text("vendors-869", 'F-0112 III ORANGE FILTER 1" 6BAR')}
                                  </option>
                                  <option data-native-key="vendors-870">
                                    {ui.text("vendors-871", "FF10A000 - M20- Gas Filter 20 micron")}
                                  </option>
                                  <option data-native-key="vendors-872">
                                    {ui.text("vendors-873", "Filter")}
                                  </option>
                                  <option data-native-key="vendors-874">
                                    {ui.text("vendors-875", "FM060000-D20 Madas Make, Gas Filter")}
                                  </option>
                                  <option data-native-key="vendors-876">
                                    {ui.text("vendors-877", "GAS Filter")}
                                  </option>
                                  <option data-native-key="vendors-878">
                                    {ui.text("vendors-879", "GAS FILTER - 50 Micron")}
                                  </option>
                                  <option data-native-key="vendors-880">
                                    {ui.text("vendors-881", "Gas Filter - DN50")}
                                  </option>
                                  <option data-native-key="vendors-882">
                                    {ui.text("vendors-883", "Gas Filter - FM060000-D20")}
                                  </option>
                                  <option data-native-key="vendors-884">
                                    {ui.text("vendors-885", "GAS FILTER SS316L - 0.2 Micron")}
                                  </option>
                                  <option data-native-key="vendors-886">
                                    {ui.text("vendors-887", "GAS FILTER SS316L - 0.4 Micron")}
                                  </option>
                                  <option data-native-key="vendors-888">
                                    {ui.text("vendors-889", "GAS FILTER SS316L - 1 Micron")}
                                  </option>
                                  <option data-native-key="vendors-890">
                                    {ui.text("vendors-891", "GAS FILTER SS316L - 10 Micron")}
                                  </option>
                                  <option data-native-key="vendors-892">
                                    {ui.text("vendors-893", "Gas Filter- DN25")}
                                  </option>
                                  <option data-native-key="vendors-894">
                                    {ui.text("vendors-895", "Orange Filter 1 Inch 6 bar")}
                                  </option>
                                  <option data-native-key="vendors-896">
                                    {ui.text("vendors-897", "Tanish Filter Element")}
                                  </option>
                                </optgroup>
                                <optgroup
                                  label={"Regulators › Pressure reducing stations (Regu Right) (8)"}
                                  data-native-key="vendors-898"
                                >
                                  <option data-native-key="vendors-899">
                                    {ui.text(
                                      "vendors-900",
                                      "Pressure Reducing Station from 6 Bar to 30 mBar for flow up to 60 kg/hr",
                                    )}
                                  </option>
                                  <option data-native-key="vendors-901">
                                    {ui.text(
                                      "vendors-902",
                                      "Regu Right Pressure Reducing Station - 16ERG1EGF15025",
                                    )}
                                  </option>
                                  <option data-native-key="vendors-903">
                                    {ui.text(
                                      "vendors-904",
                                      "Regu Right Pressure Reducing Station - 16ERG1EGF15025 - Shenco",
                                    )}
                                  </option>
                                  <option data-native-key="vendors-905">
                                    {ui.text(
                                      "vendors-906",
                                      "Regu Right Pressure Reducing Station - APR1-15GTS1SRV1",
                                    )}
                                  </option>
                                  <option data-native-key="vendors-907">
                                    {ui.text(
                                      "vendors-908",
                                      "Regu Right Pressure Reducing Station Model:  16ERG1EGF15025",
                                    )}
                                  </option>
                                  <option data-native-key="vendors-909">
                                    {ui.text(
                                      "vendors-910",
                                      "Regu Right Pressure Reducing Station upto 200 kg/hr with Stand-by for immediate use.",
                                    )}
                                  </option>
                                  <option data-native-key="vendors-911">
                                    {ui.text(
                                      "vendors-912",
                                      "Regu Right Pressure Reducing Station upto 250 kg/hr with Stand-by for immediate use.",
                                    )}
                                  </option>
                                  <option data-native-key="vendors-913">
                                    {ui.text(
                                      "vendors-914",
                                      "Regu Right Pressure Reducing Station upto 500 kg/hr with Stand-by for immediate use.",
                                    )}
                                  </option>
                                </optgroup>
                                <optgroup
                                  label={"Regulators › Slam-shut & ratio regulators (2)"}
                                  data-native-key="vendors-915"
                                >
                                  <option data-native-key="vendors-916">
                                    {ui.text(
                                      "vendors-917",
                                      "Eska ERG EH 5040 - Regulator with inbuilt slam shut valve",
                                    )}
                                  </option>
                                  <option data-native-key="vendors-918">
                                    {ui.text("vendors-919", "Gas ratio regulator")}
                                  </option>
                                </optgroup>
                                <optgroup
                                  label={"Regulators › Vanaz regulators (5)"}
                                  data-native-key="vendors-920"
                                >
                                  <option data-native-key="vendors-921">
                                    {ui.text("vendors-922", "R2301 Pressure Regulator")}
                                  </option>
                                  <option data-native-key="vendors-923">
                                    {ui.text("vendors-924", "Regulator - Vanaz R-2301")}
                                  </option>
                                  <option data-native-key="vendors-925">
                                    {ui.text("vendors-926", "Regulator - Vanaz R-5106")}
                                  </option>
                                  <option data-native-key="vendors-927">
                                    {ui.text("vendors-928", "vanaz Low pressure gas Regulator")}
                                  </option>
                                  <option data-native-key="vendors-929">
                                    {ui.text("vendors-930", "VANAZ Regulator")}
                                  </option>
                                </optgroup>
                                <optgroup
                                  label={"Regulators › Standby / add-on regulators (1)"}
                                  data-native-key="vendors-931"
                                >
                                  <option data-native-key="vendors-932">
                                    {ui.text(
                                      "vendors-933",
                                      "Add on for FlowRight mini - Adjustable  Pressure Regulator as Standby",
                                    )}
                                  </option>
                                </optgroup>
                                <optgroup
                                  label={
                                    "Regulators › Line & cylinder regulators (BSP / flanged / low-pressure) (9)"
                                  }
                                  data-native-key="vendors-934"
                                >
                                  <option data-native-key="vendors-935">
                                    {ui.text("vendors-936", "1/2 Inch regulator")}
                                  </option>
                                  <option data-native-key="vendors-937">
                                    {ui.text("vendors-938", "30 PSI Regulator")}
                                  </option>
                                  <option data-native-key="vendors-939">
                                    {ui.text("vendors-940", "5/8 Unreduced Pressure Regulator")}
                                  </option>
                                  <option data-native-key="vendors-941">
                                    {ui.text("vendors-942", 'BSP Regulator 1"')}
                                  </option>
                                  <option data-native-key="vendors-943">
                                    {ui.text("vendors-944", 'Flanged Regulator - 2"')}
                                  </option>
                                  <option data-native-key="vendors-945">
                                    {ui.text("vendors-946", "GAS Regulator")}
                                  </option>
                                  <option data-native-key="vendors-947">
                                    {ui.text("vendors-948", "Regulator")}
                                  </option>
                                  <option data-native-key="vendors-949">
                                    {ui.text("vendors-950", "Regulator Low Pressure - BSP")}
                                  </option>
                                  <option data-native-key="vendors-951">
                                    {ui.text(
                                      "vendors-952",
                                      "Regulator R10/S AP diaphragm SKU : PRGHPR-R10APD",
                                    )}
                                  </option>
                                </optgroup>
                                <optgroup
                                  label={"Valves › Ball valves – stainless & brass (Omega, threaded) (10)"}
                                  data-native-key="vendors-953"
                                >
                                  <option data-native-key="vendors-954">
                                    {ui.text("vendors-955", '1/2" Omega M x F T Handle Ball valve')}
                                  </option>
                                  <option data-native-key="vendors-956">
                                    {ui.text("vendors-957", '3/8" Omega Enolgas ball valve M x F')}
                                  </option>
                                  <option data-native-key="vendors-958">
                                    {ui.text("vendors-959", '3/8" omega M x F ball Valve')}
                                  </option>
                                  <option data-native-key="vendors-960">
                                    {ui.text("vendors-961", 'M/F OMEGA BALL VALVE 3/8" THANDLE')}
                                  </option>
                                  <option data-native-key="vendors-962">
                                    {ui.text("vendors-963", 'S.S BALL VALVE 1"')}
                                  </option>
                                  <option data-native-key="vendors-964">
                                    {ui.text("vendors-965", 'S.S BALL VALVE 1/2"')}
                                  </option>
                                  <option data-native-key="vendors-966">
                                    {ui.text("vendors-967", 'SS BALL VALVE 1.5"')}
                                  </option>
                                  <option data-native-key="vendors-968">
                                    {ui.text("vendors-969", 'SS BALL VALVE 1/4"')}
                                  </option>
                                  <option data-native-key="vendors-970">
                                    {ui.text("vendors-971", 'SS BALL VALVE 3/8"( DMCM1969)')}
                                  </option>
                                  <option data-native-key="vendors-972">
                                    {ui.text("vendors-973", 'SS BALL VALVE 3/8"(DMCM1969)')}
                                  </option>
                                </optgroup>
                                <optgroup
                                  label={"Valves › Excess-flow & remote-operated valves (4)"}
                                  data-native-key="vendors-974"
                                >
                                  <option data-native-key="vendors-975">
                                    {ui.text("vendors-976", "25 mm - Excess Flow Check valve")}
                                  </option>
                                  <option data-native-key="vendors-977">
                                    {ui.text("vendors-978", "40 mm - Remote Operated Valve")}
                                  </option>
                                  <option data-native-key="vendors-979">
                                    {ui.text("vendors-980", "50 mm - Excess Flow Check valve")}
                                  </option>
                                  <option data-native-key="vendors-981">
                                    {ui.text("vendors-982", "50 mm - Remote Operated Valve")}
                                  </option>
                                </optgroup>
                                <optgroup
                                  label={"Valves › Non-return & check valves (17)"}
                                  data-native-key="vendors-983"
                                >
                                  <option data-native-key="vendors-984">
                                    {ui.text(
                                      "vendors-985",
                                      '1-1/2" SCREWED-TYPE BUTTERFLY VALVE WITH MS FLAPPER AND SHAFT',
                                    )}
                                  </option>
                                  <option data-native-key="vendors-986">
                                    {ui.text("vendors-987", '1/2" Valstop Enolgas NRV')}
                                  </option>
                                  <option data-native-key="vendors-988">
                                    {ui.text("vendors-989", "150 mm Non return valve of 300# Rating")}
                                  </option>
                                  <option data-native-key="vendors-990">
                                    {ui.text("vendors-991", '3/4" Valstop Nrv Enolgas Make')}
                                  </option>
                                  <option data-native-key="vendors-992">
                                    {ui.text("vendors-993", "3/8 NCV Valve")}
                                  </option>
                                  <option data-native-key="vendors-994">
                                    {ui.text("vendors-995", "3/8 NRV")}
                                  </option>
                                  <option data-native-key="vendors-996">
                                    {ui.text("vendors-997", "40 mm Non return valve of 300# Rating")}
                                  </option>
                                  <option data-native-key="vendors-998">
                                    {ui.text(
                                      "vendors-999",
                                      "50 mm Non return valve of 300# Rating,Design Standards API 600",
                                    )}
                                  </option>
                                  <option data-native-key="vendors-1000">
                                    {ui.text("vendors-1001", "80 mm Non return valve of 300# Rating")}
                                  </option>
                                  <option data-native-key="vendors-1002">
                                    {ui.text("vendors-1003", "Flap type NRV")}
                                  </option>
                                  <option data-native-key="vendors-1004">
                                    {ui.text("vendors-1005", "NC Valve Short")}
                                  </option>
                                  <option data-native-key="vendors-1006">
                                    {ui.text("vendors-1007", "NRV")}
                                  </option>
                                  <option data-native-key="vendors-1008">
                                    {ui.text("vendors-1009", 'NRV 3/4"')}
                                  </option>
                                  <option data-native-key="vendors-1010">
                                    {ui.text("vendors-1011", "NRV Valve 1/2 inch")}
                                  </option>
                                  <option data-native-key="vendors-1012">
                                    {ui.text("vendors-1013", "VALSTOP CHECK VALVE 1/2")}
                                  </option>
                                  <option data-native-key="vendors-1014">
                                    {ui.text("vendors-1015", 'Valstop Foot valve Enolgas-1/2"')}
                                  </option>
                                  <option data-native-key="vendors-1016">
                                    {ui.text("vendors-1017", 'Valstop Nrv Enolgas Make-3/4"')}
                                  </option>
                                </optgroup>
                                <optgroup
                                  label={"Valves › Butterfly valves (8)"}
                                  data-native-key="vendors-1018"
                                >
                                  <option data-native-key="vendors-1019">
                                    {ui.text(
                                      "vendors-1020",
                                      "'L&T/LTV' Aquaseal PN10 C I Body & Disc Wafer Type Butterfly Valve",
                                    )}
                                  </option>
                                  <option data-native-key="vendors-1021">
                                    {ui.text("vendors-1022", "25mm CI Butterfly Valve")}
                                  </option>
                                  <option data-native-key="vendors-1023">
                                    {ui.text("vendors-1024", "40mm CI Butterfly Valve")}
                                  </option>
                                  <option data-native-key="vendors-1025">
                                    {ui.text("vendors-1026", "50mm Class 150 Cast Iron Butterfly Valve")}
                                  </option>
                                  <option data-native-key="vendors-1027">
                                    {ui.text(
                                      "vendors-1028",
                                      "65MM Butterfly Valve (Wafer Type) PN 1.6 with S.G  Iron Disc",
                                    )}
                                  </option>
                                  <option data-native-key="vendors-1029">
                                    {ui.text("vendors-1030", "80mm Class 150 Cast Iron Butterfly Valve")}
                                  </option>
                                  <option data-native-key="vendors-1031">
                                    {ui.text("vendors-1032", "ButterflyValve 3/8''")}
                                  </option>
                                  <option data-native-key="vendors-1033">
                                    {ui.text("vendors-1034", "Manual butterfly valve")}
                                  </option>
                                </optgroup>
                                <optgroup
                                  label={"Valves › Over-pressure, pop-action & limiting orifice (4)"}
                                  data-native-key="vendors-1035"
                                >
                                  <option data-native-key="vendors-1036">
                                    {ui.text("vendors-1037", "LIMITING ORIFICE VALVE")}
                                  </option>
                                  <option data-native-key="vendors-1038">
                                    {ui.text("vendors-1039", "Over Pressure Shut-Off valve with Bypass skid")}
                                  </option>
                                  <option data-native-key="vendors-1040">
                                    {ui.text("vendors-1041", "Pop Action Valve")}
                                  </option>
                                  <option data-native-key="vendors-1042">
                                    {ui.text("vendors-1043", "WESMAN 1807-1 (1'') LIMITING ORIFICE VALVE")}
                                  </option>
                                </optgroup>
                                <optgroup
                                  label={
                                    "Valves › Ball valves – carbon steel (flanged, socket-weld, threaded) (18)"
                                  }
                                  data-native-key="vendors-1044"
                                >
                                  <option data-native-key="vendors-1045">
                                    {ui.text("vendors-1046", "'L&T/LTV' 800 LBS CS (WCB) BALL VALVE")}
                                  </option>
                                  <option data-native-key="vendors-1047">
                                    {ui.text(
                                      "vendors-1048",
                                      "1 1/2 inch Carbon Steel Ball Valve Flanged - L&T make",
                                    )}
                                  </option>
                                  <option data-native-key="vendors-1049">
                                    {ui.text("vendors-1050", "1 inch L & T Ball Valve")}
                                  </option>
                                  <option data-native-key="vendors-1051">
                                    {ui.text("vendors-1052", "15MM - A-105 800# 3PC BALL VALVE Threaded")}
                                  </option>
                                  <option data-native-key="vendors-1053">
                                    {ui.text(
                                      "vendors-1054",
                                      "2 inch Carbon Steel Ball Valve Flanged - L&T make",
                                    )}
                                  </option>
                                  <option data-native-key="vendors-1055">
                                    {ui.text("vendors-1056", "20MM -A-105 800# 3PC BALL VALVE 5/E")}
                                  </option>
                                  <option data-native-key="vendors-1057">
                                    {ui.text(
                                      "vendors-1058",
                                      "25MM - A-105 800# 3PC BALL VALVE Socket Welded",
                                    )}
                                  </option>
                                  <option data-native-key="vendors-1059">
                                    {ui.text(
                                      "vendors-1060",
                                      "25MM Ball Valve Single Piece Flanged Firesafe WCB (CS) ASA150",
                                    )}
                                  </option>
                                  <option data-native-key="vendors-1061">
                                    {ui.text("vendors-1062", "25mm L&T Three Piece Socket Welded Ball Valve")}
                                  </option>
                                  <option data-native-key="vendors-1063">
                                    {ui.text(
                                      "vendors-1064",
                                      "3 inch Carbon Steel Ball Valve Flanged - L&T make",
                                    )}
                                  </option>
                                  <option data-native-key="vendors-1065">
                                    {ui.text(
                                      "vendors-1066",
                                      "40 MM Three Piece Carbon Steel Fire-safe Ball Valve",
                                    )}
                                  </option>
                                  <option data-native-key="vendors-1067">
                                    {ui.text(
                                      "vendors-1068",
                                      "40MM - A-105 800# 3PC BALL VALVE Socket welded",
                                    )}
                                  </option>
                                  <option data-native-key="vendors-1069">
                                    {ui.text("vendors-1070", "40MM Cast steel ball valve S/W Others")}
                                  </option>
                                  <option data-native-key="vendors-1071">
                                    {ui.text(
                                      "vendors-1072",
                                      "40MM Two Piece Carbon Steel Fire-safe #150 Flanged Ball Valves",
                                    )}
                                  </option>
                                  <option data-native-key="vendors-1073">
                                    {ui.text(
                                      "vendors-1074",
                                      "50MM L&T Single Piece Carbon Steel Firesafe ASA 150 Flanged Ball Valve",
                                    )}
                                  </option>
                                  <option data-native-key="vendors-1075">
                                    {ui.text("vendors-1076", "Ball Valve")}
                                  </option>
                                  <option data-native-key="vendors-1077">
                                    {ui.text("vendors-1078", 'BALL VALVE 1" FOR GAS/AIR SCREWED-TYPE')}
                                  </option>
                                  <option data-native-key="vendors-1079">
                                    {ui.text("vendors-1080", 'C.S ball Valve 1" DRP')}
                                  </option>
                                </optgroup>
                                <optgroup
                                  label={"Valves › Drain, deluge, diaphragm & other valves (10)"}
                                  data-native-key="vendors-1081"
                                >
                                  <option data-native-key="vendors-1082">
                                    {ui.text("vendors-1083", "AUTO DRAIN VALVE WITH DIGITAL TIMER")}
                                  </option>
                                  <option data-native-key="vendors-1084">
                                    {ui.text("vendors-1085", "AUTODRAIN VALVE WITH DIGITAL TIMER")}
                                  </option>
                                  <option data-native-key="vendors-1086">
                                    {ui.text("vendors-1087", "Bleed valve 3/8")}
                                  </option>
                                  <option data-native-key="vendors-1088">
                                    {ui.text("vendors-1089", "BOILER MOUNTED VALVES")}
                                  </option>
                                  <option data-native-key="vendors-1090">
                                    {ui.text("vendors-1091", "Deluge Valve")}
                                  </option>
                                  <option data-native-key="vendors-1092">
                                    {ui.text(
                                      "vendors-1093",
                                      "Deluge Valve -A, 80 NB, Flanged ANSI B16.1, with DI Clapper (Catalogue No. HD 101)",
                                    )}
                                  </option>
                                  <option data-native-key="vendors-1094">
                                    {ui.text("vendors-1095", "Diaphragm Valve")}
                                  </option>
                                  <option data-native-key="vendors-1096">
                                    {ui.text("vendors-1097", "GAS VALVE 3/8")}
                                  </option>
                                  <option data-native-key="vendors-1098">
                                    {ui.text("vendors-1099", "RECOVERY FOR VALVE DAMAGE")}
                                  </option>
                                  <option data-native-key="vendors-1100">
                                    {ui.text("vendors-1101", "Valves")}
                                  </option>
                                </optgroup>
                                <optgroup
                                  label={"Pipes & fittings › Flow Right Mini off-take systems (4)"}
                                  data-native-key="vendors-1102"
                                >
                                  <option data-native-key="vendors-1103">
                                    {ui.text(
                                      "vendors-1104",
                                      "Flow Right Mini Plug & Use Liquid Off-take  System WBC60V1212C",
                                    )}
                                  </option>
                                  <option data-native-key="vendors-1105">
                                    {ui.text(
                                      "vendors-1106",
                                      "Flow Right Mini Plug & Use Liquid Off-take System WBC30M55",
                                    )}
                                  </option>
                                  <option data-native-key="vendors-1107">
                                    {ui.text(
                                      "vendors-1108",
                                      "Flow Right Mini Plug & Use Liquid Off-take System WBC50M1010",
                                    )}
                                  </option>
                                  <option data-native-key="vendors-1109">
                                    {ui.text(
                                      "vendors-1110",
                                      "MLC Pipe 15 meters with standard fittings for SRV Vent Line for FlowRight mini",
                                    )}
                                  </option>
                                </optgroup>
                                <optgroup
                                  label={"Pipes & fittings › Pipe supply & erection (labour included) (2)"}
                                  data-native-key="vendors-1111"
                                >
                                  <option data-native-key="vendors-1112">
                                    {ui.text(
                                      "vendors-1113",
                                      "Supply and fabrication of 100 MM MS pipes including errection",
                                    )}
                                  </option>
                                  <option data-native-key="vendors-1114">
                                    {ui.text(
                                      "vendors-1115",
                                      "Supply and fabrication of 125 MM MS pipes including errection",
                                    )}
                                  </option>
                                </optgroup>
                                <optgroup
                                  label={"Pipes & fittings › Hoses & quick couplings (17)"}
                                  data-native-key="vendors-1116"
                                >
                                  <option data-native-key="vendors-1117">
                                    {ui.text("vendors-1118", "1 Metre Suraksha Hose pipe 3/8")}
                                  </option>
                                  <option data-native-key="vendors-1119">
                                    {ui.text("vendors-1120", "1 Metre Suraksha Hose pipe 7/8")}
                                  </option>
                                  <option data-native-key="vendors-1121">
                                    {ui.text("vendors-1122", "1.5 Metre Suraksha Hose pipe 3/8")}
                                  </option>
                                  <option data-native-key="vendors-1123">
                                    {ui.text("vendors-1124", "1.5 Metre Suraksha Hose pipe 7/8")}
                                  </option>
                                  <option data-native-key="vendors-1125">
                                    {ui.text("vendors-1126", "3 Feet Hose Pipe")}
                                  </option>
                                  <option data-native-key="vendors-1127">
                                    {ui.text("vendors-1128", "3/8 Suraksha Hose Pipe")}
                                  </option>
                                  <option data-native-key="vendors-1129">
                                    {ui.text("vendors-1130", "40 mm Unloading Hose")}
                                  </option>
                                  <option data-native-key="vendors-1131">
                                    {ui.text("vendors-1132", "5/8 Industrial Hose Pipe")}
                                  </option>
                                  <option data-native-key="vendors-1133">
                                    {ui.text("vendors-1134", "50 mm Unloading Hose")}
                                  </option>
                                  <option data-native-key="vendors-1135">
                                    {ui.text(
                                      "vendors-1136",
                                      "FLEXIBLE MS AIR HOSE 1-1/2'' BSPX 500 MM WITH CONNECTOR",
                                    )}
                                  </option>
                                  <option data-native-key="vendors-1137">
                                    {ui.text("vendors-1138", "Hose Pipe")}
                                  </option>
                                  <option data-native-key="vendors-1139">
                                    {ui.text("vendors-1140", "Hydrolic Hose Pipe")}
                                  </option>
                                  <option data-native-key="vendors-1141">
                                    {ui.text("vendors-1142", "QRC Coupling - Male")}
                                  </option>
                                  <option data-native-key="vendors-1143">
                                    {ui.text("vendors-1144", "QRC Coupling as per ISO 14245")}
                                  </option>
                                  <option data-native-key="vendors-1145">
                                    {ui.text("vendors-1146", "Quick Connect Coupling")}
                                  </option>
                                  <option data-native-key="vendors-1147">
                                    {ui.text("vendors-1148", "R1 3/4 Hose pipe 1.5mtr")}
                                  </option>
                                  <option data-native-key="vendors-1149">
                                    {ui.text("vendors-1150", "R1 3/4X3/4 Hose Pipe 1mtr")}
                                  </option>
                                </optgroup>
                                <optgroup
                                  label={"Pipes & fittings › Welding, cutting tools & consumables (17)"}
                                  data-native-key="vendors-1151"
                                >
                                  <option data-native-key="vendors-1152">
                                    {ui.text("vendors-1153", "25.NB SOCKET WELDING 90* ELBOW 3000#.")}
                                  </option>
                                  <option data-native-key="vendors-1154">
                                    {ui.text("vendors-1155", "3.15 welding rod")}
                                  </option>
                                  <option data-native-key="vendors-1156">
                                    {ui.text("vendors-1157", "cutting dish bosch 14''")}
                                  </option>
                                  <option data-native-key="vendors-1158">
                                    {ui.text("vendors-1159", "NBP Electrode BPN18 R-20178571")}
                                  </option>
                                  <option data-native-key="vendors-1160">
                                    {ui.text("vendors-1161", "Rods")}
                                  </option>
                                  <option data-native-key="vendors-1162">
                                    {ui.text("vendors-1163", "Taparia socket bit")}
                                  </option>
                                  <option data-native-key="vendors-1164">
                                    {ui.text("vendors-1165", "Teflon Tape")}
                                  </option>
                                  <option data-native-key="vendors-1166">
                                    {ui.text("vendors-1167", "Welding Black Glass")}
                                  </option>
                                  <option data-native-key="vendors-1168">
                                    {ui.text("vendors-1169", "Welding Electrode 3.15X350 MM(8 Packets)")}
                                  </option>
                                  <option data-native-key="vendors-1170">
                                    {ui.text("vendors-1171", "Welding electrode packet")}
                                  </option>
                                  <option data-native-key="vendors-1172">
                                    {ui.text("vendors-1173", "welding glass plate")}
                                  </option>
                                  <option data-native-key="vendors-1174">
                                    {ui.text("vendors-1175", "WELDING HEAD SCREN")}
                                  </option>
                                  <option data-native-key="vendors-1176">
                                    {ui.text("vendors-1177", "welding helmet")}
                                  </option>
                                  <option data-native-key="vendors-1178">
                                    {ui.text("vendors-1179", "welding holder")}
                                  </option>
                                  <option data-native-key="vendors-1180">
                                    {ui.text("vendors-1181", "Welding Machine")}
                                  </option>
                                  <option data-native-key="vendors-1182">
                                    {ui.text("vendors-1183", "Welding Rod")}
                                  </option>
                                  <option data-native-key="vendors-1184">
                                    {ui.text("vendors-1185", "Welding Rod 3.15mm")}
                                  </option>
                                </optgroup>
                                <optgroup
                                  label={"Pipes & fittings › Flanges & gaskets (24)"}
                                  data-native-key="vendors-1186"
                                >
                                  <option data-native-key="vendors-1187">
                                    {ui.text("vendors-1188", "1 inch MS Flange")}
                                  </option>
                                  <option data-native-key="vendors-1189">
                                    {ui.text("vendors-1190", "20MM MS Flange ASA 150")}
                                  </option>
                                  <option data-native-key="vendors-1191">
                                    {ui.text("vendors-1192", "25mm MS FLANGE ASA 150")}
                                  </option>
                                  <option data-native-key="vendors-1193">
                                    {ui.text("vendors-1194", "40MM MS Dummy Flange ASA 150")}
                                  </option>
                                  <option data-native-key="vendors-1195">
                                    {ui.text("vendors-1196", "40MM MS Flange ASA 150")}
                                  </option>
                                  <option data-native-key="vendors-1197">
                                    {ui.text("vendors-1198", "50MM MS Dummy Flange ASA 150")}
                                  </option>
                                  <option data-native-key="vendors-1199">
                                    {ui.text("vendors-1200", "50MM MS Flange ASA 150")}
                                  </option>
                                  <option data-native-key="vendors-1201">
                                    {ui.text("vendors-1202", "65MM MS Flange ASA 150")}
                                  </option>
                                  <option data-native-key="vendors-1203">
                                    {ui.text("vendors-1204", "80MM M.S. Siplon Flange ASA 150")}
                                  </option>
                                  <option data-native-key="vendors-1205">
                                    {ui.text("vendors-1206", "Flange")}
                                  </option>
                                  <option data-native-key="vendors-1207">
                                    {ui.text("vendors-1208", "Flange 25mm")}
                                  </option>
                                  <option data-native-key="vendors-1209">
                                    {ui.text("vendors-1210", "flange 40mm")}
                                  </option>
                                  <option data-native-key="vendors-1211">
                                    {ui.text("vendors-1212", "flange 50mm")}
                                  </option>
                                  <option data-native-key="vendors-1213">
                                    {ui.text("vendors-1214", "Gasket 40mm")}
                                  </option>
                                  <option data-native-key="vendors-1215">
                                    {ui.text("vendors-1216", "IBR Flange Asa Class 150")}
                                  </option>
                                  <option data-native-key="vendors-1217">
                                    {ui.text("vendors-1218", 'M.S FLANGE 1.5"')}
                                  </option>
                                  <option data-native-key="vendors-1219">
                                    {ui.text(
                                      "vendors-1220",
                                      "Miscellaneous items like Nails, flanges, dummy, sockets",
                                    )}
                                  </option>
                                  <option data-native-key="vendors-1221">
                                    {ui.text("vendors-1222", "MS Flange")}
                                  </option>
                                  <option data-native-key="vendors-1223">
                                    {ui.text("vendors-1224", 'Ms Flange 1" (’c’ Class)')}
                                  </option>
                                  <option data-native-key="vendors-1225">
                                    {ui.text("vendors-1226", 'MS FLANGE 2"')}
                                  </option>
                                  <option data-native-key="vendors-1227">
                                    {ui.text("vendors-1228", "MS FLANGE ASA 150 40MM")}
                                  </option>
                                  <option data-native-key="vendors-1229">
                                    {ui.text("vendors-1230", "ms flange Asa Class 150")}
                                  </option>
                                  <option data-native-key="vendors-1231">
                                    {ui.text("vendors-1232", "MS Flange Asa Hy 250mm")}
                                  </option>
                                  <option data-native-key="vendors-1233">
                                    {ui.text("vendors-1234", "Spiral Wound Metallic Gasket")}
                                  </option>
                                </optgroup>
                                <optgroup
                                  label={"Pipes & fittings › Nipples (26)"}
                                  data-native-key="vendors-1235"
                                >
                                  <option data-native-key="vendors-1236">
                                    {ui.text("vendors-1237", '1" LPS Hex Nipple')}
                                  </option>
                                  <option data-native-key="vendors-1238">
                                    {ui.text("vendors-1239", "10MM MS Forged Hex Nipple")}
                                  </option>
                                  <option data-native-key="vendors-1240">
                                    {ui.text("vendors-1241", '1M.S Nipple 1/2" x 6"')}
                                  </option>
                                  <option data-native-key="vendors-1242">
                                    {ui.text("vendors-1243", "1X9 GI Nipple")}
                                  </option>
                                  <option data-native-key="vendors-1244">
                                    {ui.text("vendors-1245", "20MM MS Forged Hex Nipple")}
                                  </option>
                                  <option data-native-key="vendors-1246">
                                    {ui.text("vendors-1247", "20mm X 225mm M.S Nipple C Class")}
                                  </option>
                                  <option data-native-key="vendors-1248">
                                    {ui.text("vendors-1249", "3/4X6 MS Nipple")}
                                  </option>
                                  <option data-native-key="vendors-1250">
                                    {ui.text("vendors-1251", "50mm X 150mm M.S Nipple C Class")}
                                  </option>
                                  <option data-native-key="vendors-1252">
                                    {ui.text("vendors-1253", 'Fulx1/2"Schedue Collor Seamless Nipples')}
                                  </option>
                                  <option data-native-key="vendors-1254">
                                    {ui.text("vendors-1255", "Hex Nipple")}
                                  </option>
                                  <option data-native-key="vendors-1256">
                                    {ui.text("vendors-1257", 'Hex Nipple 1"')}
                                  </option>
                                  <option data-native-key="vendors-1258">
                                    {ui.text("vendors-1259", "Hex Nipple 1''")}
                                  </option>
                                  <option data-native-key="vendors-1260">
                                    {ui.text("vendors-1261", "Hex Nipple 3/8")}
                                  </option>
                                  <option data-native-key="vendors-1262">
                                    {ui.text("vendors-1263", "Hex Nipple 50MM")}
                                  </option>
                                  <option data-native-key="vendors-1264">
                                    {ui.text("vendors-1265", "Hyd Hex Nipple 40mm")}
                                  </option>
                                  <option data-native-key="vendors-1266">
                                    {ui.text("vendors-1267", 'M S Hex Nipple 1"x 1/2"')}
                                  </option>
                                  <option data-native-key="vendors-1268">
                                    {ui.text("vendors-1269", "M.S Hex Nipple 1/2 x 3/8")}
                                  </option>
                                  <option data-native-key="vendors-1270">
                                    {ui.text("vendors-1271", 'M.S Nipple 1"X6"')}
                                  </option>
                                  <option data-native-key="vendors-1272">
                                    {ui.text("vendors-1273", 'M.S Nipple 3/4" x 6"')}
                                  </option>
                                  <option data-native-key="vendors-1274">
                                    {ui.text("vendors-1275", "MS Hex Nipple 1/2''")}
                                  </option>
                                  <option data-native-key="vendors-1276">
                                    {ui.text("vendors-1277", 'MS HEX NIPPLE 3/4"')}
                                  </option>
                                  <option data-native-key="vendors-1278">
                                    {ui.text("vendors-1279", 'MS Nipple - 1.5"x9"')}
                                  </option>
                                  <option data-native-key="vendors-1280">
                                    {ui.text("vendors-1281", "MS NIPPLE 1 X 9")}
                                  </option>
                                  <option data-native-key="vendors-1282">
                                    {ui.text("vendors-1283", 'MS NIPPLE 1.5" X 9"')}
                                  </option>
                                  <option data-native-key="vendors-1284">
                                    {ui.text("vendors-1285", "Nipple 150mm Long x 25mm")}
                                  </option>
                                  <option data-native-key="vendors-1286">
                                    {ui.text("vendors-1287", "SS Hex 1/2 X 1/4")}
                                  </option>
                                </optgroup>
                                <optgroup
                                  label={"Pipes & fittings › Adaptors (6)"}
                                  data-native-key="vendors-1288"
                                >
                                  <option data-native-key="vendors-1289">
                                    {ui.text("vendors-1290", 'ADAPTOR 1" X 1"')}
                                  </option>
                                  <option data-native-key="vendors-1291">
                                    {ui.text("vendors-1292", "ADAPTOR 1/4 X 1/4")}
                                  </option>
                                  <option data-native-key="vendors-1293">
                                    {ui.text("vendors-1294", "Adaptor 25.6mm")}
                                  </option>
                                  <option data-native-key="vendors-1295">
                                    {ui.text("vendors-1296", "Adaptor 3/8x3/8")}
                                  </option>
                                  <option data-native-key="vendors-1297">
                                    {ui.text("vendors-1298", "HYDROLIC ADAPTOR 1/2 X 1/2")}
                                  </option>
                                  <option data-native-key="vendors-1299">
                                    {ui.text("vendors-1300", "TVL 3/8 inch Adapter")}
                                  </option>
                                </optgroup>
                                <optgroup
                                  label={"Pipes & fittings › Clamps, U-bolts, brackets & supports (15)"}
                                  data-native-key="vendors-1301"
                                >
                                  <option data-native-key="vendors-1302">
                                    {ui.text("vendors-1303", "1 GI Clamp")}
                                  </option>
                                  <option data-native-key="vendors-1304">
                                    {ui.text("vendors-1305", "1 Inch Clamp")}
                                  </option>
                                  <option data-native-key="vendors-1306">
                                    {ui.text("vendors-1307", "1''/25MM U bolts nuts &/ U Clamps")}
                                  </option>
                                  <option data-native-key="vendors-1308">
                                    {ui.text("vendors-1309", "11/2''/40MM U  Bolts & Nuts/ U Clamps")}
                                  </option>
                                  <option data-native-key="vendors-1310">
                                    {ui.text("vendors-1311", "2 Universal Clamp")}
                                  </option>
                                  <option data-native-key="vendors-1312">
                                    {ui.text("vendors-1313", "4 Wall Bracket")}
                                  </option>
                                  <option data-native-key="vendors-1314">
                                    {ui.text("vendors-1315", "6 wall Bracket")}
                                  </option>
                                  <option data-native-key="vendors-1316">
                                    {ui.text("vendors-1317", "8X1mtr Tai Rod")}
                                  </option>
                                  <option data-native-key="vendors-1318">
                                    {ui.text("vendors-1319", 'Clamp 1" x 2"')}
                                  </option>
                                  <option data-native-key="vendors-1320">
                                    {ui.text("vendors-1321", 'Clamp 1.5"')}
                                  </option>
                                  <option data-native-key="vendors-1322">
                                    {ui.text("vendors-1323", "Fabrication of brackets")}
                                  </option>
                                  <option data-native-key="vendors-1324">
                                    {ui.text("vendors-1325", "Fabrication of roof pipe")}
                                  </option>
                                  <option data-native-key="vendors-1326">
                                    {ui.text("vendors-1327", "GI U Clamp")}
                                  </option>
                                  <option data-native-key="vendors-1328">
                                    {ui.text("vendors-1329", "Grouting of brackets")}
                                  </option>
                                  <option data-native-key="vendors-1330">
                                    {ui.text("vendors-1331", "Stand for Mainfold & Pipe Supports")}
                                  </option>
                                </optgroup>
                                <optgroup
                                  label={"Pipes & fittings › Nuts, bolts & fasteners (4)"}
                                  data-native-key="vendors-1332"
                                >
                                  <option data-native-key="vendors-1333">
                                    {ui.text("vendors-1334", "HEX BOLT 12 X 50")}
                                  </option>
                                  <option data-native-key="vendors-1335">
                                    {ui.text("vendors-1336", 'HEX NUT 1/2"')}
                                  </option>
                                  <option data-native-key="vendors-1337">
                                    {ui.text("vendors-1338", "HEX NUT BOLT & WASHER 1/2X50")}
                                  </option>
                                  <option data-native-key="vendors-1339">
                                    {ui.text("vendors-1340", "MS Hex Bolt FT 1/4 X Associated Sizes")}
                                  </option>
                                </optgroup>
                                <optgroup
                                  label={"Pipes & fittings › Elbows, tees, sockets, reducers & bends (56)"}
                                  data-native-key="vendors-1341"
                                >
                                  <option data-native-key="vendors-1342">
                                    {ui.text("vendors-1343", "1 inch Forged Bends")}
                                  </option>
                                  <option data-native-key="vendors-1344">
                                    {ui.text("vendors-1345", "1 inch Forged Tee")}
                                  </option>
                                  <option data-native-key="vendors-1346">
                                    {ui.text("vendors-1347", "100MM Mild Steel 'C' Class ERW Piping")}
                                  </option>
                                  <option data-native-key="vendors-1348">
                                    {ui.text("vendors-1349", "100mm X 50mm MS B/W Reducer C Class")}
                                  </option>
                                  <option data-native-key="vendors-1350">
                                    {ui.text("vendors-1351", "10MM MS Forged Socket Threaded")}
                                  </option>
                                  <option data-native-key="vendors-1352">
                                    {ui.text("vendors-1353", "150 Mild Steel 'C' Class ERW Piping")}
                                  </option>
                                  <option data-native-key="vendors-1354">
                                    {ui.text("vendors-1355", "20MM Mild Steel SCH80 Seamless Pipeline")}
                                  </option>
                                  <option data-native-key="vendors-1356">
                                    {ui.text("vendors-1357", "20MM MS Forged Socket Weld Elbow")}
                                  </option>
                                  <option data-native-key="vendors-1358">
                                    {ui.text("vendors-1359", "20MM MS Forged Socket Weld Tee")}
                                  </option>
                                  <option data-native-key="vendors-1360">
                                    {ui.text("vendors-1361", "20MM NB 'C' Heavy Jindal Steel Tubes")}
                                  </option>
                                  <option data-native-key="vendors-1362">
                                    {ui.text("vendors-1363", "25 NB NPS SOCKET - WEDING TEE 3000#.")}
                                  </option>
                                  <option data-native-key="vendors-1364">
                                    {ui.text("vendors-1365", "25MM Mild Steel 'C' Class ERW Pipeline")}
                                  </option>
                                  <option data-native-key="vendors-1366">
                                    {ui.text("vendors-1367", "25MM Mild Steel SCH80 Seamless Pipeline")}
                                  </option>
                                  <option data-native-key="vendors-1368">
                                    {ui.text("vendors-1369", "25MM MS forged Socket Weld Elbow")}
                                  </option>
                                  <option data-native-key="vendors-1370">
                                    {ui.text("vendors-1371", "25MM MS Forged Socket Weld Tee")}
                                  </option>
                                  <option data-native-key="vendors-1372">
                                    {ui.text("vendors-1373", "25MM NB ’C’ HEAVY MS JINDAL STEEL TUBES")}
                                  </option>
                                  <option data-native-key="vendors-1374">
                                    {ui.text("vendors-1375", "25MM Socket Weld Elbow")}
                                  </option>
                                  <option data-native-key="vendors-1376">
                                    {ui.text("vendors-1377", "40MM MS Forged Socket Weld Elbow")}
                                  </option>
                                  <option data-native-key="vendors-1378">
                                    {ui.text("vendors-1379", "40MM NB 'C' Heavy MS Jindal Steel Tubes")}
                                  </option>
                                  <option data-native-key="vendors-1380">
                                    {ui.text("vendors-1381", "40MM Socket Weld Elbow")}
                                  </option>
                                  <option data-native-key="vendors-1382">
                                    {ui.text("vendors-1383", "40MM Socket Weld TEE")}
                                  </option>
                                  <option data-native-key="vendors-1384">
                                    {ui.text("vendors-1385", "40X25MM MS FORGED RED SOCKET")}
                                  </option>
                                  <option data-native-key="vendors-1386">
                                    {ui.text("vendors-1387", "50MM Mild Steel 'C' Class Pipeline")}
                                  </option>
                                  <option data-native-key="vendors-1388">
                                    {ui.text("vendors-1389", "50MM MS Forged Socket Weld Elbow")}
                                  </option>
                                  <option data-native-key="vendors-1390">
                                    {ui.text("vendors-1391", "50MM MS Forged Socket Weld Tee")}
                                  </option>
                                  <option data-native-key="vendors-1392">
                                    {ui.text("vendors-1393", "65MM Mild Steel 'C' Class Pipeline")}
                                  </option>
                                  <option data-native-key="vendors-1394">
                                    {ui.text("vendors-1395", "80MM Mild Steel 'C' Class ERW Pipeline")}
                                  </option>
                                  <option data-native-key="vendors-1396">
                                    {ui.text("vendors-1397", "80mm X 40mm MS B/W Reducer C Class")}
                                  </option>
                                  <option data-native-key="vendors-1398">
                                    {ui.text("vendors-1399", "Elbow 40MM")}
                                  </option>
                                  <option data-native-key="vendors-1400">
                                    {ui.text("vendors-1401", "GI B/W Elbow 80mm")}
                                  </option>
                                  <option data-native-key="vendors-1402">
                                    {ui.text("vendors-1403", "IBR Reducer 3X4")}
                                  </option>
                                  <option data-native-key="vendors-1404">
                                    {ui.text("vendors-1405", 'M.S Elbow 1/2 "THR')}
                                  </option>
                                  <option data-native-key="vendors-1406">
                                    {ui.text("vendors-1407", 'M.S Forged Socket 1/2"')}
                                  </option>
                                  <option data-native-key="vendors-1408">
                                    {ui.text("vendors-1409", 'M.S Forged Socket 3/8"')}
                                  </option>
                                  <option data-native-key="vendors-1410">
                                    {ui.text("vendors-1411", 'M.S Socket 1/2"')}
                                  </option>
                                  <option data-native-key="vendors-1412">
                                    {ui.text("vendors-1413", "M.S Tee 1/2 ThrMS")}
                                  </option>
                                  <option data-native-key="vendors-1414">
                                    {ui.text("vendors-1415", 'MS forged Socket 3/4"')}
                                  </option>
                                  <option data-native-key="vendors-1416">
                                    {ui.text("vendors-1417", 'MS R SOCKET 1.5" X 1"')}
                                  </option>
                                  <option data-native-key="vendors-1418">
                                    {ui.text("vendors-1419", 'MS REDUCER 1.5" X 1"')}
                                  </option>
                                  <option data-native-key="vendors-1420">
                                    {ui.text("vendors-1421", "MS S/W Socket 25mm")}
                                  </option>
                                  <option data-native-key="vendors-1422">
                                    {ui.text("vendors-1423", "MS S/Weld Bend 25mm")}
                                  </option>
                                  <option data-native-key="vendors-1424">
                                    {ui.text("vendors-1425", "MS Short Bend 3/4'")}
                                  </option>
                                  <option data-native-key="vendors-1426">
                                    {ui.text("vendors-1427", 'MS SOCKET 1/2"')}
                                  </option>
                                  <option data-native-key="vendors-1428">
                                    {ui.text("vendors-1429", 'MS SOCKET 1/4"')}
                                  </option>
                                  <option data-native-key="vendors-1430">
                                    {ui.text("vendors-1431", "Ms Socket 3/8x3/8")}
                                  </option>
                                  <option data-native-key="vendors-1432">
                                    {ui.text("vendors-1433", 'MS SW ELBOW 1.5"')}
                                  </option>
                                  <option data-native-key="vendors-1434">
                                    {ui.text("vendors-1435", 'MS SW REDUCER 2" x 1"')}
                                  </option>
                                  <option data-native-key="vendors-1436">
                                    {ui.text("vendors-1437", "MS SW TEE 40 MM")}
                                  </option>
                                  <option data-native-key="vendors-1438">
                                    {ui.text("vendors-1439", 'MS SWL ELBOW 1"')}
                                  </option>
                                  <option data-native-key="vendors-1440">
                                    {ui.text("vendors-1441", 'MS TEE 1"')}
                                  </option>
                                  <option data-native-key="vendors-1442">
                                    {ui.text("vendors-1443", "socket")}
                                  </option>
                                  <option data-native-key="vendors-1444">
                                    {ui.text("vendors-1445", "SS Elbow")}
                                  </option>
                                  <option data-native-key="vendors-1446">
                                    {ui.text("vendors-1447", "SS IC Socket 1/2")}
                                  </option>
                                  <option data-native-key="vendors-1448">
                                    {ui.text("vendors-1449", "SS Sockets 3/8''")}
                                  </option>
                                  <option data-native-key="vendors-1450">
                                    {ui.text("vendors-1451", "SS TEE")}
                                  </option>
                                  <option data-native-key="vendors-1452">
                                    {ui.text("vendors-1453", "SS Union")}
                                  </option>
                                </optgroup>
                                <optgroup
                                  label={"Pipes & fittings › SS pipes (9)"}
                                  data-native-key="vendors-1454"
                                >
                                  <option data-native-key="vendors-1455">
                                    {ui.text("vendors-1456", "1 inch Seamless Pipe 25mm")}
                                  </option>
                                  <option data-native-key="vendors-1457">
                                    {ui.text("vendors-1458", "20MM Seamless Pipes Sch 80MSL/Jindal")}
                                  </option>
                                  <option data-native-key="vendors-1459">
                                    {ui.text("vendors-1460", "25mm GI 'B' Class Pipeline")}
                                  </option>
                                  <option data-native-key="vendors-1461">
                                    {ui.text("vendors-1462", "25MM SEAM LESS PIPES SCH 80 MSL/ JINDAL")}
                                  </option>
                                  <option data-native-key="vendors-1463">
                                    {ui.text("vendors-1464", "25MM SS316L ERW Pipeline")}
                                  </option>
                                  <option data-native-key="vendors-1465">
                                    {ui.text("vendors-1466", "50mm GI 'B' Class Pipeline")}
                                  </option>
                                  <option data-native-key="vendors-1467">
                                    {ui.text("vendors-1468", "80mm GI 'B' Class Pipeline")}
                                  </option>
                                  <option data-native-key="vendors-1469">
                                    {ui.text("vendors-1470", "SEAMLESS PIPE 25 MM")}
                                  </option>
                                  <option data-native-key="vendors-1471">
                                    {ui.text("vendors-1472", "SS PIPE 316")}
                                  </option>
                                </optgroup>
                                <optgroup
                                  label={"Pipes & fittings › Square-section MS pipes (2)"}
                                  data-native-key="vendors-1473"
                                >
                                  <option data-native-key="vendors-1474">
                                    {ui.text("vendors-1475", "MS SQUARE SECTION PIPES 50 x 50 x 3 MM")}
                                  </option>
                                  <option data-native-key="vendors-1476">
                                    {ui.text("vendors-1477", "MS SQUARE SECTION PIPES 72 x 72 x 4 MM")}
                                  </option>
                                </optgroup>
                                <optgroup
                                  label={"Pipes & fittings › Seamless pipes (SCH 80) (6)"}
                                  data-native-key="vendors-1478"
                                >
                                  <option data-native-key="vendors-1479">
                                    {ui.text("vendors-1480", "100mm Dia (SCH 80)")}
                                  </option>
                                  <option data-native-key="vendors-1481">
                                    {ui.text("vendors-1482", "25 mm Dia (SCH 80)")}
                                  </option>
                                  <option data-native-key="vendors-1483">
                                    {ui.text("vendors-1484", "25.NB ROUND SCH 80 PIPE SEMLESS.")}
                                  </option>
                                  <option data-native-key="vendors-1485">
                                    {ui.text("vendors-1486", "40 mm Dia (SCH 80)")}
                                  </option>
                                  <option data-native-key="vendors-1487">
                                    {ui.text("vendors-1488", "50 mm Dia (SCH 80)")}
                                  </option>
                                  <option data-native-key="vendors-1489">
                                    {ui.text("vendors-1490", 'MS PIPE SEAMLESS SCH-80 025MM (1")')}
                                  </option>
                                </optgroup>
                                <optgroup
                                  label={"Pipes & fittings › MS pipes – 'C' class / ERW / general (7)"}
                                  data-native-key="vendors-1491"
                                >
                                  <option data-native-key="vendors-1492">
                                    {ui.text("vendors-1493", "1/2 inch pipeline")}
                                  </option>
                                  <option data-native-key="vendors-1494">
                                    {ui.text("vendors-1495", "Level Pipe")}
                                  </option>
                                  <option data-native-key="vendors-1496">
                                    {ui.text("vendors-1497", 'MS PIPE "C" 040 MM (1.5")')}
                                  </option>
                                  <option data-native-key="vendors-1498">
                                    {ui.text("vendors-1499", 'MS PIPE 1" C CLASS')}
                                  </option>
                                  <option data-native-key="vendors-1500">
                                    {ui.text("vendors-1501", 'MS PIPE 1.5" (’C’ CLASS)')}
                                  </option>
                                  <option data-native-key="vendors-1502">
                                    {ui.text("vendors-1503", "MS PIPES 73066100")}
                                  </option>
                                  <option data-native-key="vendors-1504">
                                    {ui.text("vendors-1505", "PIPE")}
                                  </option>
                                </optgroup>
                                <optgroup
                                  label={"Pipes & fittings › Insurance, packing & miscellaneous (3)"}
                                  data-native-key="vendors-1506"
                                >
                                  <option data-native-key="vendors-1507">
                                    {ui.text("vendors-1508", "[600101] Carton Box Cost forProduct")}
                                  </option>
                                  <option data-native-key="vendors-1509">
                                    {ui.text(
                                      "vendors-1510",
                                      "[620001] Insurance @ 0.15%Insurance for Product items at0.15% of Basic Cost",
                                    )}
                                  </option>
                                  <option data-native-key="vendors-1511">
                                    {ui.text("vendors-1512", "Landis GYR G10 With MS Fittings")}
                                  </option>
                                </optgroup>
                                <optgroup
                                  label={"Gauges & instruments › Level gauges & switches (2)"}
                                  data-native-key="vendors-1513"
                                >
                                  <option data-native-key="vendors-1514">
                                    {ui.text(
                                      "vendors-1515",
                                      "Magnetel Liquid Level Gauge with remote readout and display from Rouchester Guages Int.",
                                    )}
                                  </option>
                                  <option data-native-key="vendors-1516">
                                    {ui.text(
                                      "vendors-1517",
                                      "Side Mounted Magnetic Float Type Level  Switch (SMT-SS316-FLP",
                                    )}
                                  </option>
                                </optgroup>
                                <optgroup
                                  label={
                                    "Gauges & instruments › Gas meters, flow meters & volume converters (9)"
                                  }
                                  data-native-key="vendors-1518"
                                >
                                  <option data-native-key="vendors-1519">
                                    {ui.text("vendors-1520", '2" Flow meter Bypass skid')}
                                  </option>
                                  <option data-native-key="vendors-1521">
                                    {ui.text("vendors-1522", "[270213] Gas Flow Meter M1010 (1.5 Bar)")}
                                  </option>
                                  <option data-native-key="vendors-1523">
                                    {ui.text(
                                      "vendors-1524",
                                      "Electronic Volume Converter for Rotary Gas Meter ELCOR",
                                    )}
                                  </option>
                                  <option data-native-key="vendors-1525">
                                    {ui.text(
                                      "vendors-1526",
                                      "Electronic Volume Converter for Rotary Gas Meter MACBAT 5",
                                    )}
                                  </option>
                                  <option data-native-key="vendors-1527">
                                    {ui.text("vendors-1528", "G65 DN50 FMG RPD Flowmeter")}
                                  </option>
                                  <option data-native-key="vendors-1529">
                                    {ui.text("vendors-1530", "Manual Hydraulic Stacker 1 Ton 1.6 meter")}
                                  </option>
                                  <option data-native-key="vendors-1531">
                                    {ui.text(
                                      "vendors-1532",
                                      "Rotary Gas Flow Meter G160 | DN80 | Qmax 250 M3",
                                    )}
                                  </option>
                                  <option data-native-key="vendors-1533">
                                    {ui.text("vendors-1534", "Rotary Gas Flow Meter G40 | DN40")}
                                  </option>
                                  <option data-native-key="vendors-1535">
                                    {ui.text(
                                      "vendors-1536",
                                      "Rotary Gas Flow Meter G65 | DN50 | Qmax 100 NM3",
                                    )}
                                  </option>
                                </optgroup>
                                <optgroup
                                  label={"Gauges & instruments › Pressure transmitters (3)"}
                                  data-native-key="vendors-1537"
                                >
                                  <option data-native-key="vendors-1538">
                                    {ui.text("vendors-1539", "Pressure Transmitter")}
                                  </option>
                                  <option data-native-key="vendors-1540">
                                    {ui.text("vendors-1541", "Pressure Transmitter - Analogue & Flameproof")}
                                  </option>
                                  <option data-native-key="vendors-1542">
                                    {ui.text("vendors-1543", "Pressure Transmitter - Digital & Flameproof")}
                                  </option>
                                </optgroup>
                                <optgroup
                                  label={"Gauges & instruments › Pressure switches & DP indicators (7)"}
                                  data-native-key="vendors-1544"
                                >
                                  <option data-native-key="vendors-1545">
                                    {ui.text("vendors-1546", "DPG/ DPI INDICATOR")}
                                  </option>
                                  <option data-native-key="vendors-1547">
                                    {ui.text("vendors-1548", "DPG/DPI INDICATOR")}
                                  </option>
                                  <option data-native-key="vendors-1549">
                                    {ui.text("vendors-1550", "Pressure Switch -  2 To 14Kg/Cm Range")}
                                  </option>
                                  <option data-native-key="vendors-1551">
                                    {ui.text("vendors-1552", "Pressure Switch - O.7 To 7Kg/Cm Range")}
                                  </option>
                                  <option data-native-key="vendors-1553">
                                    {ui.text("vendors-1554", "Pressure Switch assembly")}
                                  </option>
                                  <option data-native-key="vendors-1555">
                                    {ui.text(
                                      "vendors-1556",
                                      "Pressure Switch SKU : SVAP-0004 Make: Danfoss 0-10 kg",
                                    )}
                                  </option>
                                  <option data-native-key="vendors-1557">
                                    {ui.text(
                                      "vendors-1558",
                                      "Pressure Switch SKU : SVAP-0004 Make: Danfoss 0-4 kg",
                                    )}
                                  </option>
                                </optgroup>
                                <optgroup
                                  label={"Gauges & instruments › Temperature gauges (1)"}
                                  data-native-key="vendors-1559"
                                >
                                  <option data-native-key="vendors-1560">
                                    {ui.text("vendors-1561", "Temperature Gauge")}
                                  </option>
                                </optgroup>
                                <optgroup
                                  label={"Gauges & instruments › Pressure gauges (13)"}
                                  data-native-key="vendors-1562"
                                >
                                  <option data-ni={"NI-0006"} data-native-key="vendors-1563">
                                    {ui.text(
                                      "vendors-1564",
                                      "Pressure gauge 0–4 bar, 100 mm dial, glycerine filled",
                                    )}
                                  </option>
                                  <option data-native-key="vendors-1565">
                                    {ui.text("vendors-1566", "0-6000MMWC Pressure Gauge")}
                                  </option>
                                  <option data-native-key="vendors-1567">
                                    {ui.text("vendors-1568", "Capsule Pressure Gauge")}
                                  </option>
                                  <option data-native-key="vendors-1569">
                                    {ui.text("vendors-1570", "Gauge")}
                                  </option>
                                  <option data-native-key="vendors-1571">
                                    {ui.text(
                                      "vendors-1572",
                                      "Glycerin Filled Bourdon Tube Pressure Gauge  0 to 21 Kg/cm2",
                                    )}
                                  </option>
                                  <option data-native-key="vendors-1573">
                                    {ui.text(
                                      "vendors-1574",
                                      "Glycerin Filled Bourdon Tube Pressure Gauge  0 to 4/10/21 Kg/cm2 as per requirement",
                                    )}
                                  </option>
                                  <option data-native-key="vendors-1575">
                                    {ui.text("vendors-1576", "Industrial Pressure Gauge Akvalo Make")}
                                  </option>
                                  <option data-native-key="vendors-1577">
                                    {ui.text("vendors-1578", "P Gauge 60 psi")}
                                  </option>
                                  <option data-native-key="vendors-1579">
                                    {ui.text("vendors-1580", "Pressure Gauge 0 - 400 m Bar")}
                                  </option>
                                  <option data-native-key="vendors-1581">
                                    {ui.text("vendors-1582", "Pressure Gauge 0-10kg/cm")}
                                  </option>
                                  <option data-native-key="vendors-1583">
                                    {ui.text("vendors-1584", "Pressure Gauge 10Kg")}
                                  </option>
                                  <option data-native-key="vendors-1585">
                                    {ui.text("vendors-1586", "Pressure Gauge 4Kg")}
                                  </option>
                                  <option data-native-key="vendors-1587">
                                    {ui.text("vendors-1588", "Pressure Gauges")}
                                  </option>
                                  <option data-native-key="vendors-1589">
                                    {ui.text("vendors-1590", "WAAX4400 Baumer Make Capsul, Gauge SS")}
                                  </option>
                                </optgroup>
                                <optgroup
                                  label={"Detection & safety › Safety relief & pop-action valves (6)"}
                                  data-native-key="vendors-1591"
                                >
                                  <option data-native-key="vendors-1592">
                                    {ui.text(
                                      "vendors-1593",
                                      "15mm POP Action Valve 225 Psi with 800# Fire Safe Isolation Ball Valve",
                                    )}
                                  </option>
                                  <option data-native-key="vendors-1594">
                                    {ui.text("vendors-1595", "50 mm Safety Relief Valve")}
                                  </option>
                                  <option data-native-key="vendors-1596">
                                    {ui.text(
                                      "vendors-1597",
                                      "Pop Action Type Safety Relief Valve 16 Bar  with Isolation Valve",
                                    )}
                                  </option>
                                  <option data-native-key="vendors-1598">
                                    {ui.text("vendors-1599", "Safety Relief Pop Action Valve")}
                                  </option>
                                  <option data-native-key="vendors-1600">
                                    {ui.text("vendors-1601", "Safety Valve")}
                                  </option>
                                  <option data-native-key="vendors-1602">
                                    {ui.text("vendors-1603", "Safety Valve 1/2 inch")}
                                  </option>
                                </optgroup>
                                <optgroup
                                  label={
                                    "Detection & safety › Slam-shut, over-pressure & emergency shut-off (5)"
                                  }
                                  data-native-key="vendors-1604"
                                >
                                  <option data-native-key="vendors-1605">
                                    {ui.text("vendors-1606", "DN 25MM Slam Shut off Valve")}
                                  </option>
                                  <option data-native-key="vendors-1607">
                                    {ui.text("vendors-1608", "Emergency Stop System")}
                                  </option>
                                  <option data-native-key="vendors-1609">
                                    {ui.text("vendors-1610", "Gas shut off ball valve")}
                                  </option>
                                  <option data-native-key="vendors-1611">
                                    {ui.text("vendors-1612", "Over Pressure Shut Off Valve 2''")}
                                  </option>
                                  <option data-native-key="vendors-1613">
                                    {ui.text("vendors-1614", "V-4322 SLAM SHUT-OFF VALVE")}
                                  </option>
                                </optgroup>
                                <optgroup
                                  label={"Detection & safety › Fire-safe ball valves (13)"}
                                  data-native-key="vendors-1615"
                                >
                                  <option data-native-key="vendors-1616">
                                    {ui.text(
                                      "vendors-1617",
                                      "100 Fire Safe reduce bore Ball valve 150# with single piece construction",
                                    )}
                                  </option>
                                  <option data-native-key="vendors-1618">
                                    {ui.text("vendors-1619", "100 MM 150# Two Piece Fire Safe")}
                                  </option>
                                  <option data-native-key="vendors-1620">
                                    {ui.text(
                                      "vendors-1621",
                                      "15MM BSP Fire Safe Design Three Piece 800#  CS Ball Valve",
                                    )}
                                  </option>
                                  <option data-native-key="vendors-1622">
                                    {ui.text(
                                      "vendors-1623",
                                      "15mm CF8 (SS304) Three Piece Fire Safe Design Ball Valve",
                                    )}
                                  </option>
                                  <option data-native-key="vendors-1624">
                                    {ui.text("vendors-1625", "20MM SW 800# Fire Safe CS Ball Valve")}
                                  </option>
                                  <option data-native-key="vendors-1626">
                                    {ui.text(
                                      "vendors-1627",
                                      "20MM SW 800# Three Piece Fire Safe CS Full  Bore Ball Valve",
                                    )}
                                  </option>
                                  <option data-native-key="vendors-1628">
                                    {ui.text(
                                      "vendors-1629",
                                      "25 mm Fire Safe reduce bore Ball valve 300# with single piece construction",
                                    )}
                                  </option>
                                  <option data-native-key="vendors-1630">
                                    {ui.text("vendors-1631", "25 MM Three Piece Fire Safe ball valve")}
                                  </option>
                                  <option data-native-key="vendors-1632">
                                    {ui.text("vendors-1633", "25mm 150 Class Fire Safe Ball Valve")}
                                  </option>
                                  <option data-native-key="vendors-1634">
                                    {ui.text(
                                      "vendors-1635",
                                      "40 mm Fire Safe reduce bore Ball valve 300# with single piece construction",
                                    )}
                                  </option>
                                  <option data-native-key="vendors-1636">
                                    {ui.text(
                                      "vendors-1637",
                                      "50 mm Fire Safe reduce bore Ball valve 300# with single piece construction",
                                    )}
                                  </option>
                                  <option data-native-key="vendors-1638">
                                    {ui.text("vendors-1639", "50 MM Three Piece Fire Safe Ball Valve")}
                                  </option>
                                  <option data-native-key="vendors-1640">
                                    {ui.text("vendors-1641", 'Isolating Fire Safe Ball Valve 1"300#25NB')}
                                  </option>
                                </optgroup>
                                <optgroup
                                  label={"Detection & safety › Fire detection & extinguishing (7)"}
                                  data-native-key="vendors-1642"
                                >
                                  <option data-native-key="vendors-1643">
                                    {ui.text("vendors-1644", "Fire Create Super.")}
                                  </option>
                                  <option data-native-key="vendors-1645">
                                    {ui.text("vendors-1646", "Fire Extinguisher | ABC Type")}
                                  </option>
                                  <option data-native-key="vendors-1647">
                                    {ui.text("vendors-1648", "Fire Extinguisher | CO2 Type")}
                                  </option>
                                  <option data-native-key="vendors-1649">
                                    {ui.text("vendors-1650", "Fire Safety System")}
                                  </option>
                                  <option data-native-key="vendors-1651">
                                    {ui.text(
                                      "vendors-1652",
                                      "GST 1 Loop panel with inbuilt loop card and\nhooter(excluding battery)",
                                    )}
                                  </option>
                                  <option data-native-key="vendors-1653">
                                    {ui.text("vendors-1654", "GST Smoke and heat detector system")}
                                  </option>
                                  <option data-native-key="vendors-1655">
                                    {ui.text("vendors-1656", "Standard Response Pendant Sprinklers Bulbs")}
                                  </option>
                                </optgroup>
                                <optgroup
                                  label={"Detection & safety › Gas leak detectors & alarms (3)"}
                                  data-native-key="vendors-1657"
                                >
                                  <option data-native-key="vendors-1658">
                                    {ui.text(
                                      "vendors-1659",
                                      "Detect Right Fixed Type Gas Detector for LPG /NG (Catalytic sensing)",
                                    )}
                                  </option>
                                  <option data-native-key="vendors-1660">
                                    {ui.text("vendors-1661", "Hooter - 230V AC")}
                                  </option>
                                  <option data-native-key="vendors-1662">
                                    {ui.text("vendors-1663", "Portable leak detector")}
                                  </option>
                                </optgroup>
                                <optgroup
                                  label={"Detection & safety › Sensors (RTD, water level) (2)"}
                                  data-native-key="vendors-1664"
                                >
                                  <option data-native-key="vendors-1665">
                                    {ui.text("vendors-1666", "RTD Sensor 100mm SKU : VSVAP-RS100")}
                                  </option>
                                  <option data-native-key="vendors-1667">
                                    {ui.text("vendors-1668", "Water Level Sensor 150MM SKU : VRSP-W150")}
                                  </option>
                                </optgroup>
                                <optgroup
                                  label={"Detection & safety › Safety signage & SOP boards (1)"}
                                  data-native-key="vendors-1669"
                                >
                                  <option data-native-key="vendors-1670">
                                    {ui.text(
                                      "vendors-1671",
                                      "Safety and Standard Operation Procedure Boards",
                                    )}
                                  </option>
                                </optgroup>
                                <optgroup
                                  label={"Electrical & cables › Instrument, signal & data cables (4)"}
                                  data-native-key="vendors-1672"
                                >
                                  <option data-native-key="vendors-1673">
                                    {ui.text(
                                      "vendors-1674",
                                      "Cabling for Gas Leak Detection System - Datacable",
                                    )}
                                  </option>
                                  <option data-native-key="vendors-1675">
                                    {ui.text("vendors-1676", "CCTV Cable")}
                                  </option>
                                  <option data-native-key="vendors-1677">
                                    {ui.text("vendors-1678", "Instrument Signal cable")}
                                  </option>
                                  <option data-native-key="vendors-1679">
                                    {ui.text("vendors-1680", "RTD Cable")}
                                  </option>
                                </optgroup>
                                <optgroup
                                  label={"Electrical & cables › Cable trays, earthing & lighting (4)"}
                                  data-native-key="vendors-1681"
                                >
                                  <option data-native-key="vendors-1682">
                                    {ui.text("vendors-1683", "350 mm tie cable avs")}
                                  </option>
                                  <option data-native-key="vendors-1684">
                                    {ui.text("vendors-1685", "Cable Tray")}
                                  </option>
                                  <option data-native-key="vendors-1686">
                                    {ui.text("vendors-1687", "Earthing")}
                                  </option>
                                  <option data-native-key="vendors-1688">
                                    {ui.text("vendors-1689", "Flameproof, Weatherproof Single Light")}
                                  </option>
                                </optgroup>
                                <optgroup
                                  label={"Electrical & cables › Control panels, starters & MCB (5)"}
                                  data-native-key="vendors-1690"
                                >
                                  <option data-native-key="vendors-1691">
                                    {ui.text("vendors-1692", "Control Panel")}
                                  </option>
                                  <option data-native-key="vendors-1693">
                                    {ui.text(
                                      "vendors-1694",
                                      "CONTROL PANEL BOX ASSEMBLY-of instruments mounted in the panel",
                                    )}
                                  </option>
                                  <option data-native-key="vendors-1695">
                                    {ui.text(
                                      "vendors-1696",
                                      "CONTROL PANEL BOX ASSEMBLY-Panel box specification",
                                    )}
                                  </option>
                                  <option data-native-key="vendors-1697">
                                    {ui.text("vendors-1698", "MCB 3 Pole 40 amps")}
                                  </option>
                                  <option data-native-key="vendors-1699">
                                    {ui.text(
                                      "vendors-1700",
                                      "Starter Cum Control Panel suitable for safe area",
                                    )}
                                  </option>
                                </optgroup>
                                <optgroup
                                  label={"Electrical & cables › Blowers, pumps & motors (6)"}
                                  data-native-key="vendors-1701"
                                >
                                  <option data-native-key="vendors-1702">
                                    {ui.text("vendors-1703", "Blower along with motor 7.5 HP with Ducting")}
                                  </option>
                                  <option data-native-key="vendors-1704">
                                    {ui.text("vendors-1705", "Blower Impeller")}
                                  </option>
                                  <option data-native-key="vendors-1706">
                                    {ui.text("vendors-1707", "Boiler Feed Water Pump And Motor")}
                                  </option>
                                  <option data-native-key="vendors-1708">
                                    {ui.text("vendors-1709", "FEED WATER PUMP ASSEMBLY")}
                                  </option>
                                  <option data-native-key="vendors-1710">
                                    {ui.text("vendors-1711", "Pumping Unit")}
                                  </option>
                                  <option data-native-key="vendors-1712">
                                    {ui.text("vendors-1713", "Wesman Blower RSZI - 010")}
                                  </option>
                                </optgroup>
                                <optgroup
                                  label={"Electrical & cables › Boiler electricals (1)"}
                                  data-native-key="vendors-1714"
                                >
                                  <option data-native-key="vendors-1715">
                                    {ui.text("vendors-1716", "Boiler Electricals –Pre Wired")}
                                  </option>
                                </optgroup>
                                <optgroup
                                  label={"Electrical & cables › Masonry (filed here in Zoho — to review) (1)"}
                                  data-native-key="vendors-1717"
                                >
                                  <option data-native-key="vendors-1718">
                                    {ui.text(
                                      "vendors-1719",
                                      "Construction of CC block masonry with 1:6 cement motor using robo sand",
                                    )}
                                  </option>
                                </optgroup>
                                <optgroup
                                  label={"Electrical & cables › Power & control cables, wires (18)"}
                                  data-native-key="vendors-1720"
                                >
                                  <option data-native-key="vendors-1721">
                                    {ui.text(
                                      "vendors-1722",
                                      "1.1 kv Grade XLPE, FRLS Control cables (Armoured) 3x2.5 sqmm (cu)",
                                    )}
                                  </option>
                                  <option data-native-key="vendors-1723">
                                    {ui.text(
                                      "vendors-1724",
                                      "1.1 kv Grade XLPE, FRLS Control cables (Armoured) 4x4 sqmm (cu)",
                                    )}
                                  </option>
                                  <option data-native-key="vendors-1725">
                                    {ui.text(
                                      "vendors-1726",
                                      "1.1 kv Grade XLPE, FRLS Control cables (Armoured) 4x6 sqmm (cu)",
                                    )}
                                  </option>
                                  <option data-native-key="vendors-1727">
                                    {ui.text("vendors-1728", "1.5 Sqmm 2 core Armored cable")}
                                  </option>
                                  <option data-native-key="vendors-1729">
                                    {ui.text("vendors-1730", "1.5 sqmm X3 Core Copper Arm Cable")}
                                  </option>
                                  <option data-native-key="vendors-1731">
                                    {ui.text("vendors-1732", "Armoured Cable 1.5Sqmm X 3Core")}
                                  </option>
                                  <option data-native-key="vendors-1733">
                                    {ui.text("vendors-1734", "Cable 6 Sqmm X 2 Core Alluminium")}
                                  </option>
                                  <option data-native-key="vendors-1735">
                                    {ui.text("vendors-1736", "Core Copper Arm Cable")}
                                  </option>
                                  <option data-native-key="vendors-1737">
                                    {ui.text("vendors-1738", "core copper flexible wire")}
                                  </option>
                                  <option data-native-key="vendors-1739">
                                    {ui.text("vendors-1740", "Core Copper Sheilded Arm Cable")}
                                  </option>
                                  <option data-native-key="vendors-1741">
                                    {ui.text("vendors-1742", "Electric Wire")}
                                  </option>
                                  <option data-native-key="vendors-1743">
                                    {ui.text("vendors-1744", "Polycab PVC Arm Cable")}
                                  </option>
                                  <option data-native-key="vendors-1745">
                                    {ui.text(
                                      "vendors-1746",
                                      "Power and Control Cables - 7 stranded / 0.53 mm dia (1.5 mm2) annealed tinned copper conductors of electrolytic grade copper.",
                                    )}
                                  </option>
                                  <option data-native-key="vendors-1747">
                                    {ui.text(
                                      "vendors-1748",
                                      "Power and Control Cables - 7 stranded / 0.67 mm dia. (2.5 mm2) annealed tinned copper conductors of electrolytic grade copper.",
                                    )}
                                  </option>
                                  <option data-native-key="vendors-1749">
                                    {ui.text(
                                      "vendors-1750",
                                      "Power and Control Cables - 7 stranded/ 4x4 sqmm annealed tinned copper conductors of electrolytic grade copper.",
                                    )}
                                  </option>
                                  <option data-native-key="vendors-1751">
                                    {ui.text(
                                      "vendors-1752",
                                      "Power and Control Cables - 7 stranded/ 4x6 sqmm annealed tinned copper conductors of electrolytic grade copper.",
                                    )}
                                  </option>
                                  <option data-native-key="vendors-1753">
                                    {ui.text("vendors-1754", "Wire 1.0 Sqr MM 2 Core")}
                                  </option>
                                  <option data-native-key="vendors-1755">
                                    {ui.text("vendors-1756", "Wire 1.0Sq MM 2 Core")}
                                  </option>
                                </optgroup>
                                <optgroup
                                  label={"Boilers & heaters › Packaged boilers (2)"}
                                  data-native-key="vendors-1757"
                                >
                                  <option data-native-key="vendors-1758">
                                    {ui.text(
                                      "vendors-1759",
                                      "Boiler Model SMG Ultra DB 40 capable of generating 4000 Kg/hr",
                                    )}
                                  </option>
                                  <option data-native-key="vendors-1760">
                                    {ui.text(
                                      "vendors-1761",
                                      "Marshall B Packaged Boiler 5TPH(F&A100°C)/ SMG Ultra_DB_17.5_NG",
                                    )}
                                  </option>
                                </optgroup>
                                <optgroup
                                  label={"Boilers & heaters › Hot-water generators & heaters (2)"}
                                  data-native-key="vendors-1762"
                                >
                                  <option data-native-key="vendors-1763">
                                    {ui.text("vendors-1764", "Gassol Hot Water Generator | 2,50,000 kCal/h")}
                                  </option>
                                  <option data-native-key="vendors-1765">
                                    {ui.text("vendors-1766", "Heater Coil 12kW 350MM SKU : VRSP-HC123-2211")}
                                  </option>
                                </optgroup>
                                <optgroup
                                  label={"Boilers & heaters › Boiler tests & mounted instruments (2)"}
                                  data-native-key="vendors-1767"
                                >
                                  <option data-native-key="vendors-1768">
                                    {ui.text("vendors-1769", "BOILER MOUNTED INSTRUMENTS")}
                                  </option>
                                  <option data-native-key="vendors-1770">
                                    {ui.text("vendors-1771", "Boiler Steam Test")}
                                  </option>
                                </optgroup>
                                <optgroup
                                  label={
                                    "Civil & fabrication › Lifting & handling (scissor lift, pallet truck) (5)"
                                  }
                                  data-native-key="vendors-1772"
                                >
                                  <option data-native-key="vendors-1773">
                                    {ui.text("vendors-1774", "Hydraulic Hand Pallet Truck")}
                                  </option>
                                  <option data-native-key="vendors-1775">
                                    {ui.text(
                                      "vendors-1776",
                                      "Manual Hydraulic Hand Pallet Truck with 2500 kg Capacity",
                                    )}
                                  </option>
                                  <option data-native-key="vendors-1777">
                                    {ui.text("vendors-1778", "Powerlift")}
                                  </option>
                                  <option data-native-key="vendors-1779">
                                    {ui.text("vendors-1780", "Scissor Lift")}
                                  </option>
                                  <option data-native-key="vendors-1781">
                                    {ui.text(
                                      "vendors-1782",
                                      "Scissor Lift with Hydraulic Power Pack for  electrical operation",
                                    )}
                                  </option>
                                </optgroup>
                                <optgroup
                                  label={"Civil & fabrication › Earthwork & backfilling (3)"}
                                  data-native-key="vendors-1783"
                                >
                                  <option data-native-key="vendors-1784">
                                    {ui.text("vendors-1785", "Back filling and Consolidation of Earth")}
                                  </option>
                                  <option data-native-key="vendors-1786">
                                    {ui.text("vendors-1787", "Earth filling with exacavated")}
                                  </option>
                                  <option data-native-key="vendors-1788">
                                    {ui.text("vendors-1789", "Earth work excavation")}
                                  </option>
                                </optgroup>
                                <optgroup
                                  label={"Civil & fabrication › Concrete, masonry, plaster & flooring (11)"}
                                  data-native-key="vendors-1790"
                                >
                                  <option data-native-key="vendors-1791">
                                    {ui.text("vendors-1792", "50mm thickness Mastic Flooring")}
                                  </option>
                                  <option data-native-key="vendors-1793">
                                    {ui.text("vendors-1794", "construction of CC brick")}
                                  </option>
                                  <option data-native-key="vendors-1795">
                                    {ui.text("vendors-1796", "Fabrication of steel/Reinforcement")}
                                  </option>
                                  <option data-native-key="vendors-1797">
                                    {ui.text(
                                      "vendors-1798",
                                      "Layering of RCC with M20(1:1:5:3) concrete with 20mm",
                                    )}
                                  </option>
                                  <option data-native-key="vendors-1799">
                                    {ui.text("vendors-1800", "Plastering for outside CC Brick Wall")}
                                  </option>
                                  <option data-native-key="vendors-1801">
                                    {ui.text("vendors-1802", "plastering of outside brickwall 20mm")}
                                  </option>
                                  <option data-native-key="vendors-1803">
                                    {ui.text("vendors-1804", "RCC concrete (M20) for Column beam pedestral")}
                                  </option>
                                  <option data-native-key="vendors-1805">
                                    {ui.text("vendors-1806", "RMC M20")}
                                  </option>
                                  <option data-native-key="vendors-1807">
                                    {ui.text("vendors-1808", "Shuttering Material")}
                                  </option>
                                  <option data-native-key="vendors-1809">
                                    {ui.text("vendors-1810", "Solid brick Work - Stone Masnory/CC Brick")}
                                  </option>
                                  <option data-native-key="vendors-1811">
                                    {ui.text("vendors-1812", "Steel For Reinforcement")}
                                  </option>
                                </optgroup>
                                <optgroup
                                  label={"Civil & fabrication › Roofing & insert plates (2)"}
                                  data-native-key="vendors-1813"
                                >
                                  <option data-native-key="vendors-1814">
                                    {ui.text("vendors-1815", "Supply and fixing of insert plate")}
                                  </option>
                                  <option data-native-key="vendors-1816">
                                    {ui.text(
                                      "vendors-1817",
                                      "Supply and laying and fixing of ACC sheet roofing per sqm",
                                    )}
                                  </option>
                                </optgroup>
                                <optgroup
                                  label={"Civil & fabrication › Anchor bolts, nuts & fasteners (14)"}
                                  data-native-key="vendors-1818"
                                >
                                  <option data-native-key="vendors-1819">
                                    {ui.text("vendors-1820", "8X50M Anchor Bolt")}
                                  </option>
                                  <option data-native-key="vendors-1821">
                                    {ui.text("vendors-1822", "Anchor Bolt")}
                                  </option>
                                  <option data-native-key="vendors-1823">
                                    {ui.text("vendors-1824", "Anchor Bolt 10x100")}
                                  </option>
                                  <option data-native-key="vendors-1825">
                                    {ui.text("vendors-1826", "Anchor Bolt 8 x 100")}
                                  </option>
                                  <option data-native-key="vendors-1827">
                                    {ui.text("vendors-1828", "Anchor Fast 8X100mm Wedge")}
                                  </option>
                                  <option data-native-key="vendors-1829">
                                    {ui.text("vendors-1830", "Anchor fastner")}
                                  </option>
                                  <option data-native-key="vendors-1831">
                                    {ui.text("vendors-1832", "Bolt Nut Washer")}
                                  </option>
                                  <option data-native-key="vendors-1833">
                                    {ui.text("vendors-1834", "GI Nut Bolt")}
                                  </option>
                                  <option data-native-key="vendors-1835">
                                    {ui.text("vendors-1836", "Ms Nut & Bolts")}
                                  </option>
                                  <option data-native-key="vendors-1837">
                                    {ui.text("vendors-1838", "Nuts & Bolts")}
                                  </option>
                                  <option data-native-key="vendors-1839">
                                    {ui.text("vendors-1840", "Studs and Bolts")}
                                  </option>
                                  <option data-native-key="vendors-1841">
                                    {ui.text("vendors-1842", "U BOLT 20 MM")}
                                  </option>
                                  <option data-native-key="vendors-1843">
                                    {ui.text("vendors-1844", "U Bolt 25")}
                                  </option>
                                  <option data-native-key="vendors-1845">
                                    {ui.text("vendors-1846", "U Bolt 40")}
                                  </option>
                                </optgroup>
                                <optgroup
                                  label={
                                    "Civil & fabrication › Fire-fighting nozzles, sight glass & orifice (7)"
                                  }
                                  data-native-key="vendors-1847"
                                >
                                  <option data-native-key="vendors-1848">
                                    {ui.text("vendors-1849", "50 mm Sight Glass")}
                                  </option>
                                  <option data-native-key="vendors-1850">
                                    {ui.text("vendors-1851", "BRASS NOZZEL")}
                                  </option>
                                  <option data-native-key="vendors-1852">
                                    {ui.text(
                                      "vendors-1853",
                                      'Medium Velocity Spray Nozzle MV-A, brass,\nnickel chrome plated , 1/2" BSPT/NPT, Kfactor-\n102 & Spray Angle- 65deg UL & FM\nApproved',
                                    )}
                                  </option>
                                  <option data-native-key="vendors-1854">
                                    {ui.text("vendors-1855", "Medium Velocity Spray Nozzles(Open Type)")}
                                  </option>
                                  <option data-native-key="vendors-1856">
                                    {ui.text("vendors-1857", "METERING ORIFICE WITH PLATE-324")}
                                  </option>
                                  <option data-native-key="vendors-1858">
                                    {ui.text("vendors-1859", 'SS PG 4"D, 21 kg BAUMER')}
                                  </option>
                                  <option data-native-key="vendors-1860">
                                    {ui.text(
                                      "vendors-1861",
                                      "WESMAN 8697-1-A (1'') METERING ORIFICE WITH PLATE- 387",
                                    )}
                                  </option>
                                </optgroup>
                                <optgroup
                                  label={
                                    "Civil & fabrication › Structural steel – angles, channels, plates, bars (16)"
                                  }
                                  data-native-key="vendors-1862"
                                >
                                  <option data-native-key="vendors-1863">
                                    {ui.text("vendors-1864", "25MM MS Angle")}
                                  </option>
                                  <option data-native-key="vendors-1865">
                                    {ui.text("vendors-1866", "6 Right Angle")}
                                  </option>
                                  <option data-native-key="vendors-1867">
                                    {ui.text("vendors-1868", "angle grinder")}
                                  </option>
                                  <option data-native-key="vendors-1869">
                                    {ui.text("vendors-1870", "Channels-721610")}
                                  </option>
                                  <option data-native-key="vendors-1871">
                                    {ui.text("vendors-1872", "Copper Sheet Strip Plate")}
                                  </option>
                                  <option data-native-key="vendors-1873">
                                    {ui.text("vendors-1874", "M.S Plate")}
                                  </option>
                                  <option data-native-key="vendors-1875">
                                    {ui.text("vendors-1876", "MS Angle")}
                                  </option>
                                  <option data-native-key="vendors-1877">
                                    {ui.text("vendors-1878", "MS ANGLE 40 MM")}
                                  </option>
                                  <option data-native-key="vendors-1879">
                                    {ui.text("vendors-1880", "MS Angle Mtr")}
                                  </option>
                                  <option data-native-key="vendors-1881">
                                    {ui.text("vendors-1882", "MS Bar")}
                                  </option>
                                  <option data-native-key="vendors-1883">
                                    {ui.text("vendors-1884", "MS CHANNELS 72165000")}
                                  </option>
                                  <option data-native-key="vendors-1885">
                                    {ui.text("vendors-1886", "MS Flat")}
                                  </option>
                                  <option data-native-key="vendors-1887">
                                    {ui.text("vendors-1888", "PVC Channel 45X60")}
                                  </option>
                                  <option data-native-key="vendors-1889">
                                    {ui.text("vendors-1890", "right Angle 8''")}
                                  </option>
                                  <option data-native-key="vendors-1891">
                                    {ui.text("vendors-1892", "Steel grey ASPA")}
                                  </option>
                                  <option data-native-key="vendors-1893">
                                    {ui.text(
                                      "vendors-1894",
                                      "Supply and fabrication of 50mmx50mm 5mm thick angles for intermediate bracings",
                                    )}
                                  </option>
                                </optgroup>
                                <optgroup
                                  label={"Civil & fabrication › MS pipe short pieces & weld fittings (9)"}
                                  data-native-key="vendors-1895"
                                >
                                  <option data-native-key="vendors-1896">
                                    {ui.text("vendors-1897", "20MM NB MS 'C' Heavy Others")}
                                  </option>
                                  <option data-native-key="vendors-1898">
                                    {ui.text("vendors-1899", "MS B/W/R 1'' X 3/4''")}
                                  </option>
                                  <option data-native-key="vendors-1900">
                                    {ui.text("vendors-1901", "MS C Class 1'' Tata")}
                                  </option>
                                  <option data-native-key="vendors-1902">
                                    {ui.text("vendors-1903", "MS S/W/E 1''")}
                                  </option>
                                  <option data-native-key="vendors-1904">
                                    {ui.text("vendors-1905", "MS S/W/E 3/4''")}
                                  </option>
                                  <option data-native-key="vendors-1906">
                                    {ui.text("vendors-1907", "MS S/W/T 1''")}
                                  </option>
                                  <option data-native-key="vendors-1908">
                                    {ui.text("vendors-1909", 'MS SHORT PIECE 11/2" x 9" Medium')}
                                  </option>
                                  <option data-native-key="vendors-1910">
                                    {ui.text("vendors-1911", 'MS SHORT PIECE 2" x 9"')}
                                  </option>
                                  <option data-native-key="vendors-1912">
                                    {ui.text("vendors-1913", "Multi Layered Composite Piping 1216")}
                                  </option>
                                </optgroup>
                                <optgroup
                                  label={"Civil & fabrication › Paint, signage, jointing sheets & tools (7)"}
                                  data-native-key="vendors-1914"
                                >
                                  <option data-native-key="vendors-1915">
                                    {ui.text("vendors-1916", "Cathodic Protection")}
                                  </option>
                                  <option data-native-key="vendors-1917">
                                    {ui.text("vendors-1918", "HSS Drill Bit 3/8")}
                                  </option>
                                  <option data-native-key="vendors-1919">
                                    {ui.text("vendors-1920", "MS Profile Cutting")}
                                  </option>
                                  <option data-native-key="vendors-1921">
                                    {ui.text("vendors-1922", "Paint")}
                                  </option>
                                  <option data-native-key="vendors-1923">
                                    {ui.text("vendors-1924", "Paints")}
                                  </option>
                                  <option data-native-key="vendors-1925">
                                    {ui.text("vendors-1926", "statutory signages/SOP/displays")}
                                  </option>
                                  <option data-native-key="vendors-1927">
                                    {ui.text(
                                      "vendors-1928",
                                      "Style 20 5 MM Met Jointing Sheet Champion Make",
                                    )}
                                  </option>
                                </optgroup>
                                <optgroup
                                  label={"Services & labour › Civil labour & site works (12)"}
                                  data-native-key="vendors-1929"
                                >
                                  <option data-native-key="vendors-1930">
                                    {ui.text("vendors-1931", "Civil work for  SKU : CWGB-0001")}
                                  </option>
                                  <option data-native-key="vendors-1932">
                                    {ui.text(
                                      "vendors-1933",
                                      "Labour charge for earthwork excavation for footings and basement foundation etc. per cft",
                                    )}
                                  </option>
                                  <option data-native-key="vendors-1934">
                                    {ui.text(
                                      "vendors-1935",
                                      "Labour charges for laying of 1:2:4 PCC with 20mm metal and robo sand",
                                    )}
                                  </option>
                                  <option data-native-key="vendors-1936">
                                    {ui.text(
                                      "vendors-1937",
                                      "Labour charges for laying of 1:3:6 PCC with 20mm metal and robo sand",
                                    )}
                                  </option>
                                  <option data-native-key="vendors-1938">
                                    {ui.text(
                                      "vendors-1939",
                                      "Labour charges for laying of 1:3:6 PCC with 50mm metal and robo sand",
                                    )}
                                  </option>
                                  <option data-native-key="vendors-1940">
                                    {ui.text(
                                      "vendors-1941",
                                      "Laying of RCC with 1:1.5:3 concrete and 10mm steel including shuttering and labour",
                                    )}
                                  </option>
                                  <option data-native-key="vendors-1942">
                                    {ui.text(
                                      "vendors-1943",
                                      "supply and erection of Chain linking fencing with 12 gauge, 50mm x 50mm",
                                    )}
                                  </option>
                                  <option data-native-key="vendors-1944">
                                    {ui.text(
                                      "vendors-1945",
                                      "Supply and fabrication of 150 ISMB including erection",
                                    )}
                                  </option>
                                  <option data-native-key="vendors-1946">
                                    {ui.text(
                                      "vendors-1947",
                                      "Supply and fabrication of 75mm dia pipe trusses including erection",
                                    )}
                                  </option>
                                  <option data-native-key="vendors-1948">
                                    {ui.text(
                                      "vendors-1949",
                                      "Supply and laying of GI sheets including labour charges",
                                    )}
                                  </option>
                                  <option data-native-key="vendors-1950">
                                    {ui.text("vendors-1951", "Supply and transportation of red soil")}
                                  </option>
                                  <option data-native-key="vendors-1952">
                                    {ui.text("vendors-1953", "Top PCC work with Material (M15) and Labour")}
                                  </option>
                                </optgroup>
                                <optgroup
                                  label={"Services & labour › Installation, testing & commissioning (10)"}
                                  data-native-key="vendors-1954"
                                >
                                  <option data-native-key="vendors-1955">
                                    {ui.text("vendors-1956", "Commissioning charges")}
                                  </option>
                                  <option data-native-key="vendors-1957">
                                    {ui.text(
                                      "vendors-1958",
                                      "DONT USE Installation & commissioning (Day basis)",
                                    )}
                                  </option>
                                  <option data-native-key="vendors-1959">
                                    {ui.text("vendors-1960", "Installation & commissioning")}
                                  </option>
                                  <option data-native-key="vendors-1961">
                                    {ui.text("vendors-1962", "Installation & Pressure Testing")}
                                  </option>
                                  <option data-native-key="vendors-1963">
                                    {ui.text(
                                      "vendors-1964",
                                      "Installation, Pressure Testing & Commissioning",
                                    )}
                                  </option>
                                  <option data-native-key="vendors-1965">
                                    {ui.text(
                                      "vendors-1966",
                                      "Labour Charges for erection, installation and commissioning of LPG system",
                                    )}
                                  </option>
                                  <option data-native-key="vendors-1967">
                                    {ui.text("vendors-1968", "leakage and testing")}
                                  </option>
                                  <option data-native-key="vendors-1969">
                                    {ui.text("vendors-1970", "Nitrogen Testing")}
                                  </option>
                                  <option data-native-key="vendors-1971">
                                    {ui.text("vendors-1972", "Supervision Charges (Day Basis)")}
                                  </option>
                                  <option data-native-key="vendors-1973">
                                    {ui.text("vendors-1974", "Supervision of installation and Commissioning")}
                                  </option>
                                </optgroup>
                                <optgroup
                                  label={"Services & labour › Freight, transport & loading (8)"}
                                  data-native-key="vendors-1975"
                                >
                                  <option data-native-key="vendors-1976">
                                    {ui.text("vendors-1977", "Delivery Charges")}
                                  </option>
                                  <option data-native-key="vendors-1978">
                                    {ui.text("vendors-1979", "eicher pro 6028")}
                                  </option>
                                  <option data-native-key="vendors-1980">
                                    {ui.text("vendors-1981", "Freight Charges")}
                                  </option>
                                  <option data-native-key="vendors-1982">
                                    {ui.text("vendors-1983", "Loading Charges")}
                                  </option>
                                  <option data-native-key="vendors-1984">
                                    {ui.text("vendors-1985", "Packing/Forwarding charges")}
                                  </option>
                                  <option data-native-key="vendors-1986">
                                    {ui.text("vendors-1987", "Transportation Charges")}
                                  </option>
                                  <option data-native-key="vendors-1988">
                                    {ui.text("vendors-1989", "Transportation Charges.")}
                                  </option>
                                  <option data-native-key="vendors-1990">
                                    {ui.text("vendors-1991", "Travelling Charges.")}
                                  </option>
                                </optgroup>
                                <optgroup
                                  label={"Services & labour › Licences, certification & consultancy (4)"}
                                  data-native-key="vendors-1992"
                                >
                                  <option data-native-key="vendors-1993">
                                    {ui.text("vendors-1994", "Certification Services")}
                                  </option>
                                  <option data-native-key="vendors-1995">
                                    {ui.text("vendors-1996", "GST Consultancy")}
                                  </option>
                                  <option data-native-key="vendors-1997">
                                    {ui.text(
                                      "vendors-1998",
                                      "PESO License Charges (Including 5 Years License Fees)",
                                    )}
                                  </option>
                                  <option data-native-key="vendors-1999">
                                    {ui.text("vendors-2000", "Tax Audit Fees")}
                                  </option>
                                </optgroup>
                                <optgroup
                                  label={"Services & labour › Pipeline, painting & job-work labour (7)"}
                                  data-native-key="vendors-2001"
                                >
                                  <option data-native-key="vendors-2002">
                                    {ui.text(
                                      "vendors-2003",
                                      "40MM Mild Steel 'C' Class Pipeline including Labour Charges",
                                    )}
                                  </option>
                                  <option data-native-key="vendors-2004">
                                    {ui.text(
                                      "vendors-2005",
                                      "80MM Mild Steel 'C' Class Pipeline including Labour Charges",
                                    )}
                                  </option>
                                  <option data-native-key="vendors-2006">
                                    {ui.text("vendors-2007", "JOB WORK CHARGES")}
                                  </option>
                                  <option data-native-key="vendors-2008">
                                    {ui.text("vendors-2009", "Labour Charges")}
                                  </option>
                                  <option data-native-key="vendors-2010">
                                    {ui.text("vendors-2011", "Painting Charges")}
                                  </option>
                                  <option data-native-key="vendors-2012">
                                    {ui.text("vendors-2013", "Painting Charges - Service")}
                                  </option>
                                  <option data-native-key="vendors-2014">
                                    {ui.text("vendors-2015", "Service Charge for Pipeline Rework")}
                                  </option>
                                </optgroup>
                                <optgroup
                                  label={"Services & labour › Insurance, rentals & service fees (10)"}
                                  data-native-key="vendors-2016"
                                >
                                  <option data-native-key="vendors-2017">
                                    {ui.text("vendors-2018", "Ad Services")}
                                  </option>
                                  <option data-native-key="vendors-2019">
                                    {ui.text("vendors-2020", "Cylinder Rent")}
                                  </option>
                                  <option data-native-key="vendors-2021">
                                    {ui.text("vendors-2022", "DOC. CHARGES PART DEF. RETURN")}
                                  </option>
                                  <option data-native-key="vendors-2023">
                                    {ui.text(
                                      "vendors-2024",
                                      "Growth Level 1 Monthly fixed or 0.35% of sales whichever is higher",
                                    )}
                                  </option>
                                  <option data-native-key="vendors-2025">
                                    {ui.text("vendors-2026", "INSURANCE FOR LPG")}
                                  </option>
                                  <option data-native-key="vendors-2027">
                                    {ui.text("vendors-2028", "Material Charges")}
                                  </option>
                                  <option data-native-key="vendors-2029">
                                    {ui.text("vendors-2030", "Material charges")}
                                  </option>
                                  <option data-native-key="vendors-2031">
                                    {ui.text("vendors-2032", "Miscellaneous.")}
                                  </option>
                                  <option data-native-key="vendors-2033">
                                    {ui.text("vendors-2034", "Rental recovery")}
                                  </option>
                                  <option data-native-key="vendors-2035">
                                    {ui.text("vendors-2036", "Service Charges")}
                                  </option>
                                </optgroup>
                                <optgroup
                                  label={"Adjustments › Energy-saving & recovery equipment (2)"}
                                  data-native-key="vendors-2037"
                                >
                                  <option data-native-key="vendors-2038">
                                    {ui.text("vendors-2039", "Heat Recovery Unit(Economiser)")}
                                  </option>
                                  <option data-native-key="vendors-2040">
                                    {ui.text("vendors-2041", "Vapour Recovery Compresso")}
                                  </option>
                                </optgroup>
                                <optgroup
                                  label={"Adjustments › Charges & adjustments (3)"}
                                  data-native-key="vendors-2042"
                                >
                                  <option data-native-key="vendors-2043">
                                    {ui.text("vendors-2044", "Custom Item")}
                                  </option>
                                  <option data-native-key="vendors-2045">
                                    {ui.text("vendors-2046", "HPCL Interest")}
                                  </option>
                                  <option data-native-key="vendors-2047">
                                    {ui.text("vendors-2048", "Penalty")}
                                  </option>
                                </optgroup>
                                <optgroup
                                  label={"Other › To be reviewed (unclear names / part codes) (6)"}
                                  data-native-key="vendors-2049"
                                >
                                  <option data-native-key="vendors-2050">
                                    {ui.text("vendors-2051", "02F3331SG")}
                                  </option>
                                  <option data-native-key="vendors-2052">
                                    {ui.text("vendors-2053", "05F3331SN")}
                                  </option>
                                  <option data-native-key="vendors-2054">
                                    {ui.text("vendors-2055", "06F3331CG")}
                                  </option>
                                  <option data-native-key="vendors-2056">
                                    {ui.text("vendors-2057", "Jalaram Lock")}
                                  </option>
                                  <option data-native-key="vendors-2058">
                                    {ui.text("vendors-2059", "Mijagra")}
                                  </option>
                                  <option data-native-key="vendors-2060">
                                    {ui.text("vendors-2061", "odamba")}
                                  </option>
                                </optgroup>
                                <optgroup
                                  label={"Other › Vehicles & trailers (4)"}
                                  data-native-key="vendors-2062"
                                >
                                  <option data-native-key="vendors-2063">
                                    {ui.text("vendors-2064", "ASHOK LEYLAND 1415 HE, 14.05T GVW")}
                                  </option>
                                  <option data-native-key="vendors-2065">
                                    {ui.text("vendors-2066", "Bharat Benz 4032T AMT")}
                                  </option>
                                  <option data-native-key="vendors-2067">
                                    {ui.text(
                                      "vendors-2068",
                                      "Supply of Tripple Axle Running Gear/Semi Trailer (Length 6000mm)",
                                    )}
                                  </option>
                                  <option data-native-key="vendors-2069">
                                    {ui.text("vendors-2070", "TATA Infra EV FB LX White")}
                                  </option>
                                </optgroup>
                                <optgroup
                                  label={"Other › Insurance, audit & statutory fees (6)"}
                                  data-native-key="vendors-2071"
                                >
                                  <option data-native-key="vendors-2072">
                                    {ui.text("vendors-2073", "Fuel Expenses")}
                                  </option>
                                  <option data-native-key="vendors-2074">
                                    {ui.text("vendors-2075", "GSTR 9 & 9C - Audit Fee")}
                                  </option>
                                  <option data-native-key="vendors-2076">
                                    {ui.text("vendors-2077", "Insurance")}
                                  </option>
                                  <option data-native-key="vendors-2078">
                                    {ui.text(
                                      "vendors-2079",
                                      "Layout approval from CCOE & Grant of License including Certification",
                                    )}
                                  </option>
                                  <option data-native-key="vendors-2080">
                                    {ui.text("vendors-2081", "Steam")}
                                  </option>
                                  <option data-native-key="vendors-2082">
                                    {ui.text("vendors-2083", "Transit Insurance")}
                                  </option>
                                </optgroup>
                                <optgroup
                                  label={"Other › Burner, boiler & combustion equipment (11)"}
                                  data-native-key="vendors-2084"
                                >
                                  <option data-native-key="vendors-2085">
                                    {ui.text(
                                      "vendors-2086",
                                      "1000 Kg/hr Water-cooled premix flat-flame low-NOx steam generator - Clear Energy Make",
                                    )}
                                  </option>
                                  <option data-native-key="vendors-2087">
                                    {ui.text("vendors-2088", "AIR /GAS REGULATING ASSEMBLY")}
                                  </option>
                                  <option data-native-key="vendors-2089">
                                    {ui.text(
                                      "vendors-2090",
                                      "BI.01.X.1.G.S  for Bitumen Tank Heating of 15 to 25 Tons",
                                    )}
                                  </option>
                                  <option data-native-key="vendors-2091">
                                    {ui.text("vendors-2092", "Champion Gas Kit")}
                                  </option>
                                  <option data-native-key="vendors-2093">
                                    {ui.text("vendors-2094", "CONVERSION KIT FROM WESMAN")}
                                  </option>
                                  <option data-native-key="vendors-2095">
                                    {ui.text("vendors-2096", "Corken Coro-Vane")}
                                  </option>
                                  <option data-native-key="vendors-2097">
                                    {ui.text("vendors-2098", "Efficiency Monitoring System")}
                                  </option>
                                  <option data-native-key="vendors-2099">
                                    {ui.text("vendors-2100", "FORCED DRAFT COMBUSTION AIR FAN")}
                                  </option>
                                  <option data-native-key="vendors-2101">
                                    {ui.text(
                                      "vendors-2102",
                                      "Oxygen Control kit QGO2 (Siemens) With QGO2 Probe & PLL Module (Optional)",
                                    )}
                                  </option>
                                  <option data-native-key="vendors-2103">
                                    {ui.text(
                                      "vendors-2104",
                                      "TBR FGR 16 A.C.250 with Adjustable Flame Geometry",
                                    )}
                                  </option>
                                  <option data-native-key="vendors-2105">
                                    {ui.text("vendors-2106", "vaporighVapoRight FDAA Forced Draft Ambientt")}
                                  </option>
                                </optgroup>
                                <optgroup
                                  label={"Other › Gas spares (PCB, multiblock, probes, RTD) (8)"}
                                  data-native-key="vendors-2107"
                                >
                                  <option data-native-key="vendors-2108">
                                    {ui.text("vendors-2109", "ERS.LP.KPL.MB 410/412/415 AC230V GEM.")}
                                  </option>
                                  <option data-native-key="vendors-2110">
                                    {ui.text(
                                      "vendors-2111",
                                      "EWF04V-008 NORMALLY CLOSED FOFC AUTOMATICRESET GAS",
                                    )}
                                  </option>
                                  <option data-native-key="vendors-2112">
                                    {ui.text("vendors-2113", "N.C.V (S) 3/8")}
                                  </option>
                                  <option data-native-key="vendors-2114">
                                    {ui.text("vendors-2115", "NBP Sonda BPN 18 R-20178574")}
                                  </option>
                                  <option data-native-key="vendors-2116">
                                    {ui.text("vendors-2117", "O ring")}
                                  </option>
                                  <option data-native-key="vendors-2118">
                                    {ui.text("vendors-2119", "PCB for MB-DLE 410 B01 S20")}
                                  </option>
                                  <option data-native-key="vendors-2120">
                                    {ui.text("vendors-2121", "RTD Assly 475Lg")}
                                  </option>
                                  <option data-native-key="vendors-2122">
                                    {ui.text("vendors-2123", "Spare PCB for MBDLE410")}
                                  </option>
                                </optgroup>
                                <optgroup
                                  label={"Other › Regulation, liquid traps, arrestors & flexibles (20)"}
                                  data-native-key="vendors-2124"
                                >
                                  <option data-native-key="vendors-2125">
                                    {ui.text("vendors-2126", '1"Liquidtorap with Accessories')}
                                  </option>
                                  <option data-native-key="vendors-2127">
                                    {ui.text("vendors-2128", "19Kg Opening Stock")}
                                  </option>
                                  <option data-native-key="vendors-2129">
                                    {ui.text("vendors-2130", "1ST STAGE GAS REGULATION STATION")}
                                  </option>
                                  <option data-native-key="vendors-2131">
                                    {ui.text("vendors-2132", "32X1'' MTA")}
                                  </option>
                                  <option data-native-key="vendors-2133">
                                    {ui.text("vendors-2134", "ACCESSORIES")}
                                  </option>
                                  <option data-native-key="vendors-2135">
                                    {ui.text("vendors-2136", "ADBLUE GAULF ( 20 L)")}
                                  </option>
                                  <option data-native-key="vendors-2137">
                                    {ui.text("vendors-2138", "Connector")}
                                  </option>
                                  <option data-native-key="vendors-2139">
                                    {ui.text("vendors-2140", 'Double Doom Liquid trap 1.5"')}
                                  </option>
                                  <option data-native-key="vendors-2141">
                                    {ui.text("vendors-2142", "Flexible Connector")}
                                  </option>
                                  <option data-native-key="vendors-2143">
                                    {ui.text("vendors-2144", "Flexible Connector - F50")}
                                  </option>
                                  <option data-native-key="vendors-2145">
                                    {ui.text("vendors-2146", "GAS Flow Mater M1010 - 1.5 Bar Landis GYR")}
                                  </option>
                                  <option data-native-key="vendors-2147">
                                    {ui.text("vendors-2148", 'Liquid Trap - 1"')}
                                  </option>
                                  <option data-native-key="vendors-2149">
                                    {ui.text("vendors-2150", "P. Guage")}
                                  </option>
                                  <option data-native-key="vendors-2151">
                                    {ui.text("vendors-2152", "Qrc Female")}
                                  </option>
                                  <option data-native-key="vendors-2153">
                                    {ui.text("vendors-2154", "R1 Flexible 3/4''")}
                                  </option>
                                  <option data-native-key="vendors-2155">
                                    {ui.text("vendors-2156", 'R9102Vanaz Flame Arrestor 1"BSP')}
                                  </option>
                                  <option data-native-key="vendors-2157">
                                    {ui.text("vendors-2158", "Suraksha Flexible -3 Cyl")}
                                  </option>
                                  <option data-native-key="vendors-2159">
                                    {ui.text("vendors-2160", "Vanaz Flame Arrestor")}
                                  </option>
                                  <option data-native-key="vendors-2161">
                                    {ui.text("vendors-2162", "vanaz R-2301")}
                                  </option>
                                  <option data-native-key="vendors-2163">
                                    {ui.text("vendors-2164", "Y Type Stainner")}
                                  </option>
                                </optgroup>
                                <optgroup
                                  label={"Other › Electrical & control (contactors, MCB, batteries) (16)"}
                                  data-native-key="vendors-2165"
                                >
                                  <option data-native-key="vendors-2166">
                                    {ui.text("vendors-2167", "16AMP 3PIN TOP")}
                                  </option>
                                  <option data-native-key="vendors-2168">
                                    {ui.text("vendors-2169", "4-6X6 Copper Lug")}
                                  </option>
                                  <option data-native-key="vendors-2170">
                                    {ui.text("vendors-2171", "6 sq mm 4 core CU Flexi")}
                                  </option>
                                  <option data-native-key="vendors-2172">
                                    {ui.text("vendors-2173", "ACO Display")}
                                  </option>
                                  <option data-native-key="vendors-2174">
                                    {ui.text("vendors-2175", "BNC (JASCOM)")}
                                  </option>
                                  <option data-native-key="vendors-2176">
                                    {ui.text("vendors-2177", "CCTV Camera")}
                                  </option>
                                  <option data-native-key="vendors-2178">
                                    {ui.text("vendors-2179", "Contactor")}
                                  </option>
                                  <option data-native-key="vendors-2180">
                                    {ui.text("vendors-2181", "EXIDE")}
                                  </option>
                                  <option data-native-key="vendors-2182">
                                    {ui.text("vendors-2183", "EXIDE EEZY")}
                                  </option>
                                  <option data-native-key="vendors-2184">
                                    {ui.text("vendors-2185", "GLD Board")}
                                  </option>
                                  <option data-native-key="vendors-2186">
                                    {ui.text("vendors-2187", "GLD unit with TFT Display")}
                                  </option>
                                  <option data-native-key="vendors-2188">
                                    {ui.text("vendors-2189", "MCC cum ICP")}
                                  </option>
                                  <option data-native-key="vendors-2190">
                                    {ui.text("vendors-2191", "MNX25 3 Pole Contractor [ CS941122a]")}
                                  </option>
                                  <option data-native-key="vendors-2192">
                                    {ui.text("vendors-2193", "MNX25 3 Pole Contractor[CS9411 Orl 10a]")}
                                  </option>
                                  <option data-native-key="vendors-2194">
                                    {ui.text("vendors-2195", "RCBO 40 A 4 Pole")}
                                  </option>
                                  <option data-native-key="vendors-2196">
                                    {ui.text("vendors-2197", "Straco 12 Modular Box")}
                                  </option>
                                </optgroup>
                                <optgroup
                                  label={"Other › Paints, thinners & adhesives (14)"}
                                  data-native-key="vendors-2198"
                                >
                                  <option data-native-key="vendors-2199">
                                    {ui.text("vendors-2200", "Apcolite")}
                                  </option>
                                  <option data-native-key="vendors-2201">
                                    {ui.text("vendors-2202", "Araldite 90 Gm")}
                                  </option>
                                  <option data-native-key="vendors-2203">
                                    {ui.text("vendors-2204", "Black Japan")}
                                  </option>
                                  <option data-native-key="vendors-2205">
                                    {ui.text("vendors-2206", "brush 50mm")}
                                  </option>
                                  <option data-native-key="vendors-2207">
                                    {ui.text("vendors-2208", "Dordu Industrial Yellow")}
                                  </option>
                                  <option data-native-key="vendors-2209">
                                    {ui.text("vendors-2210", "G P thinner")}
                                  </option>
                                  <option data-native-key="vendors-2211">
                                    {ui.text("vendors-2212", "Golden Yellow")}
                                  </option>
                                  <option data-native-key="vendors-2213">
                                    {ui.text("vendors-2214", "GP Thinner 5ltr")}
                                  </option>
                                  <option data-native-key="vendors-2215">
                                    {ui.text("vendors-2216", "M-Seal (90gm) (P06010013)")}
                                  </option>
                                  <option data-native-key="vendors-2217">
                                    {ui.text("vendors-2218", "Roller Brush")}
                                  </option>
                                  <option data-native-key="vendors-2219">
                                    {ui.text("vendors-2220", "TARFLED (18 %)")}
                                  </option>
                                  <option data-native-key="vendors-2221">
                                    {ui.text("vendors-2222", "THINNER(DFBM0041)")}
                                  </option>
                                  <option data-native-key="vendors-2223">
                                    {ui.text("vendors-2224", "Unvulcanised Rubber Black Neoprene")}
                                  </option>
                                  <option data-native-key="vendors-2225">
                                    {ui.text("vendors-2226", "yellow metal primer")}
                                  </option>
                                </optgroup>
                                <optgroup
                                  label={"Other › Civil, flooring & site work (5)"}
                                  data-native-key="vendors-2227"
                                >
                                  <option data-native-key="vendors-2228">
                                    {ui.text("vendors-2229", "Form Work for Column pedestal beams")}
                                  </option>
                                  <option data-native-key="vendors-2230">
                                    {ui.text("vendors-2231", "Laying of 1:3:6 PCC with 40mm metal")}
                                  </option>
                                  <option data-native-key="vendors-2232">
                                    {ui.text("vendors-2233", "RCC M25 over PCC work for flooring work")}
                                  </option>
                                  <option data-native-key="vendors-2234">
                                    {ui.text("vendors-2235", "supply and filling of murrum")}
                                  </option>
                                  <option data-native-key="vendors-2236">
                                    {ui.text("vendors-2237", "VDF Flooring")}
                                  </option>
                                </optgroup>
                                <optgroup
                                  label={"Other › MS weld fittings & short pieces (6)"}
                                  data-native-key="vendors-2238"
                                >
                                  <option data-native-key="vendors-2239">
                                    {ui.text("vendors-2240", 'M.S B/W/R 1" x 3/4"')}
                                  </option>
                                  <option data-native-key="vendors-2241">
                                    {ui.text("vendors-2242", 'M.S B/w/r 1.5 " x 1"')}
                                  </option>
                                  <option data-native-key="vendors-2243">
                                    {ui.text("vendors-2244", 'M.S S/W/E 1"')}
                                  </option>
                                  <option data-native-key="vendors-2245">
                                    {ui.text("vendors-2246", "M.S S/W/E 3''")}
                                  </option>
                                  <option data-native-key="vendors-2247">
                                    {ui.text("vendors-2248", "M.S S/W/S 50mm")}
                                  </option>
                                  <option data-native-key="vendors-2249">
                                    {ui.text("vendors-2250", 'M.S S/W/T 1"')}
                                  </option>
                                </optgroup>
                                <optgroup
                                  label={"Other › Tools, cutting wheels, PPE & consumables (38)"}
                                  data-native-key="vendors-2251"
                                >
                                  <option data-native-key="vendors-2252">
                                    {ui.text("vendors-2253", "1 LB Hammer")}
                                  </option>
                                  <option data-native-key="vendors-2254">
                                    {ui.text("vendors-2255", '12" Leather Canvas Handgloves')}
                                  </option>
                                  <option data-native-key="vendors-2256">
                                    {ui.text("vendors-2257", "4 Cutting wheel")}
                                  </option>
                                  <option data-native-key="vendors-2258">
                                    {ui.text("vendors-2259", "4 Grending wheel")}
                                  </option>
                                  <option data-native-key="vendors-2260">
                                    {ui.text("vendors-2261", "4*1 MM cut off wheel Slim Cut Green D/Net")}
                                  </option>
                                  <option data-native-key="vendors-2262">
                                    {ui.text("vendors-2263", "4X1MM CUT OFF WHEEL GREEN")}
                                  </option>
                                  <option data-native-key="vendors-2264">
                                    {ui.text("vendors-2265", "Black Glass")}
                                  </option>
                                  <option data-native-key="vendors-2266">
                                    {ui.text("vendors-2267", "chisel")}
                                  </option>
                                  <option data-native-key="vendors-2268">
                                    {ui.text("vendors-2269", "Cut off Machine GCO 220")}
                                  </option>
                                  <option data-native-key="vendors-2270">
                                    {ui.text("vendors-2271", "cutting disc 4'' freemens")}
                                  </option>
                                  <option data-native-key="vendors-2272">
                                    {ui.text("vendors-2273", 'CUTTING WHEEL 4"(DFBM977)')}
                                  </option>
                                  <option data-native-key="vendors-2274">
                                    {ui.text("vendors-2275", "DC Wheel 4X6(Black)")}
                                  </option>
                                  <option data-native-key="vendors-2276">
                                    {ui.text("vendors-2277", 'Fastener 8mm x 3"')}
                                  </option>
                                  <option data-native-key="vendors-2278">
                                    {ui.text("vendors-2279", "Fix Spenner")}
                                  </option>
                                  <option data-native-key="vendors-2280">
                                    {ui.text("vendors-2281", "grainding disc 4''")}
                                  </option>
                                  <option data-native-key="vendors-2282">
                                    {ui.text("vendors-2283", "hammer")}
                                  </option>
                                  <option data-native-key="vendors-2284">
                                    {ui.text("vendors-2285", "Hammer Drill Bit")}
                                  </option>
                                  <option data-native-key="vendors-2286">
                                    {ui.text("vendors-2287", "Hammer Drill Bit 8mm")}
                                  </option>
                                  <option data-native-key="vendors-2288">
                                    {ui.text("vendors-2289", "Jeans Hand Gloves( 50004127)")}
                                  </option>
                                  <option data-native-key="vendors-2290">
                                    {ui.text("vendors-2291", "kach paper 150")}
                                  </option>
                                  <option data-native-key="vendors-2292">
                                    {ui.text("vendors-2293", "Kach Paper for Metal")}
                                  </option>
                                  <option data-native-key="vendors-2294">
                                    {ui.text("vendors-2295", "Leval Bottle")}
                                  </option>
                                  <option data-native-key="vendors-2296">
                                    {ui.text("vendors-2297", "line dori cotton")}
                                  </option>
                                  <option data-native-key="vendors-2298">
                                    {ui.text("vendors-2299", "Major tape 3mtrs")}
                                  </option>
                                  <option data-native-key="vendors-2300">
                                    {ui.text("vendors-2301", "Major tape 5mtrs")}
                                  </option>
                                  <option data-native-key="vendors-2302">
                                    {ui.text("vendors-2303", "Metal Screw 25*8")}
                                  </option>
                                  <option data-native-key="vendors-2304">
                                    {ui.text("vendors-2305", "RAWL FASTENER 10 MM")}
                                  </option>
                                  <option data-native-key="vendors-2306">
                                    {ui.text("vendors-2307", "roller")}
                                  </option>
                                  <option data-native-key="vendors-2308">
                                    {ui.text("vendors-2309", "self drilling screw 20*10")}
                                  </option>
                                  <option data-native-key="vendors-2310">
                                    {ui.text("vendors-2311", "Taflon Tape")}
                                  </option>
                                  <option data-native-key="vendors-2312">
                                    {ui.text("vendors-2313", "Taparia Fix Spainer 24X26")}
                                  </option>
                                  <option data-native-key="vendors-2314">
                                    {ui.text("vendors-2315", "Taparia ring spainer 24'27")}
                                  </option>
                                  <option data-native-key="vendors-2316">
                                    {ui.text("vendors-2317", "Taparia Screw Driver 905")}
                                  </option>
                                  <option data-native-key="vendors-2318">
                                    {ui.text("vendors-2319", "Taparia Tester 814")}
                                  </option>
                                  <option data-native-key="vendors-2320">
                                    {ui.text("vendors-2321", "Tape")}
                                  </option>
                                  <option data-native-key="vendors-2322">
                                    {ui.text("vendors-2323", "tiles cutter")}
                                  </option>
                                  <option data-native-key="vendors-2324">
                                    {ui.text("vendors-2325", "WASHER M-12")}
                                  </option>
                                  <option data-native-key="vendors-2326">
                                    {ui.text("vendors-2327", "White Glass")}
                                  </option>
                                </optgroup>
                                <optgroup
                                  className={ui.className("vendors-2328", "v10og")}
                                  label={"Not in the list?"}
                                  data-native-key="vendors-2328"
                                >
                                  {ui.itemApprovalQuoteItems().map((row) => (
                                    <option key={row.id} value={row.id}>
                                      {row.name}{row.pending ? " · Pending approval" : ""}
                                    </option>
                                  ))}
                                  <option data-native-key="vendors-2329">
                                    {ui.text("vendors-2330", "+ Create new item…")}
                                  </option>
                                </optgroup>
                              </select>
                              <span
                                className={ui.className("vendors-2331", "mk")}
                                data-native-key="vendors-2331"
                              >
                                {ui.text("vendors-2332", "6")}
                              </span>
                            </td>
                            <td data-native-key="vendors-2333">
                              <select
                                className={ui.className("vendors-2334", "select")}
                                data-native-key="vendors-2334"
                                value={ui.value("vendors-2334", "Category…")}
                                onChange={(event) => ui.change("vendors-2334", event.target.value, event)}
                              >
                                <option data-native-key="vendors-2335">
                                  {ui.text("vendors-2336", "Category…")}
                                </option>
                                <option data-native-key="vendors-2337">
                                  {ui.text("vendors-2338", "Burner")}
                                </option>
                                <option data-native-key="vendors-2339">
                                  {ui.text("vendors-2340", "Vaporiser")}
                                </option>
                                <option data-native-key="vendors-2341">
                                  {ui.text("vendors-2342", "Cylinder manifold / LOT")}
                                </option>
                                <option data-native-key="vendors-2343">
                                  {ui.text("vendors-2344", "Gas detection")}
                                </option>
                                <option data-native-key="vendors-2345">
                                  {ui.text("vendors-2346", "Fire protection")}
                                </option>
                                <option data-native-key="vendors-2347">
                                  {ui.text("vendors-2348", "Pipeline & fittings")}
                                </option>
                                <option data-native-key="vendors-2349">
                                  {ui.text("vendors-2350", "Valves & instrumentation")}
                                </option>
                                <option data-native-key="vendors-2351">
                                  {ui.text("vendors-2352", "Civil & shed")}
                                </option>
                                <option data-native-key="vendors-2353">
                                  {ui.text("vendors-2354", "Electrical & cabling")}
                                </option>
                                <option data-native-key="vendors-2355">
                                  {ui.text("vendors-2356", "Installation contractor")}
                                </option>
                                <option data-native-key="vendors-2357">
                                  {ui.text("vendors-2358", "Scissor lift / equipment")}
                                </option>
                                <option data-native-key="vendors-2359">
                                  {ui.text("vendors-2360", "Transport")}
                                </option>
                                <option data-native-key="vendors-2361">
                                  {ui.text("vendors-2362", "PESO / consultant")}
                                </option>
                                <option data-native-key="vendors-2363">
                                  {ui.text("vendors-2364", "Other")}
                                </option>
                              </select>
                            </td>
                            <td data-native-key="vendors-2365">
                              <input
                                className={ui.className("vendors-2366", "input")}
                                placeholder={"Vendor name *"}
                                data-native-key="vendors-2366"
                                value={ui.value("vendors-2366", "")}
                                onChange={(event) => ui.change("vendors-2366", event.target.value, event)}
                              />
                            </td>
                            <td data-native-key="vendors-2367">
                              <input
                                className={ui.className("vendors-2368", "input")}
                                placeholder={"City"}
                                data-native-key="vendors-2368"
                                value={ui.value("vendors-2368", "")}
                                onChange={(event) => ui.change("vendors-2368", event.target.value, event)}
                              />
                            </td>
                            <td data-native-key="vendors-2369">
                              <input
                                className={ui.className("vendors-2370", "input")}
                                placeholder={"Name · +91"}
                                data-native-key="vendors-2370"
                                value={ui.value("vendors-2370", "")}
                                onChange={(event) => ui.change("vendors-2370", event.target.value, event)}
                              />
                            </td>
                            <td data-native-key="vendors-2371">
                              <input
                                className={ui.className("vendors-2372", "input")}
                                placeholder={"email"}
                                data-native-key="vendors-2372"
                                value={ui.value("vendors-2372", "")}
                                onChange={(event) => ui.change("vendors-2372", event.target.value, event)}
                              />
                            </td>
                            <td data-native-key="vendors-2373">
                              <input
                                className={ui.className("vendors-2374", "input")}
                                placeholder={"e.g. 2 wks"}
                                data-native-key="vendors-2374"
                                value={ui.value("vendors-2374", "")}
                                onChange={(event) => ui.change("vendors-2374", event.target.value, event)}
                              />
                            </td>
                            <td data-native-key="vendors-2375">
                              <select
                                className={ui.className("vendors-2376", "select")}
                                data-native-key="vendors-2376"
                                value={ui.value("vendors-2376", "Terms…")}
                                onChange={(event) => ui.change("vendors-2376", event.target.value, event)}
                              >
                                <option data-native-key="vendors-2377">
                                  {ui.text("vendors-2378", "Terms…")}
                                </option>
                                <option data-native-key="vendors-2379">
                                  {ui.text("vendors-2380", "Against PI")}
                                </option>
                                <option data-native-key="vendors-2381">
                                  {ui.text("vendors-2382", "50 % advance")}
                                </option>
                                <option data-native-key="vendors-2383">
                                  {ui.text("vendors-2384", "15 days")}
                                </option>
                                <option data-native-key="vendors-2385">
                                  {ui.text("vendors-2386", "30 days")}
                                </option>
                                <option data-native-key="vendors-2387">
                                  {ui.text("vendors-2388", "RA bills")}
                                </option>
                              </select>
                            </td>
                            <td data-native-key="vendors-2389">
                              <input
                                className={ui.className("vendors-2390", "input mono")}
                                placeholder={"Item price ₹ / unit"}
                                data-native-key="vendors-2390"
                                value={ui.value("vendors-2390", "")}
                                onChange={(event) => ui.change("vendors-2390", event.target.value, event)}
                              />
                            </td>
                            <td data-native-key="vendors-2391">
                              <label
                                className={ui.className("vendors-2392", "btn sm")}
                                style={{ cursor: "pointer" }}
                                data-native-key="vendors-2392"
                              >
                                <svg
                                  width={"16"}
                                  height={"16"}
                                  viewBox={"0 0 24 24"}
                                  fill={"none"}
                                  stroke={"currentColor"}
                                  strokeWidth={"1.8"}
                                  strokeLinecap={"round"}
                                  strokeLinejoin={"round"}
                                  data-native-key="vendors-2393"
                                >
                                  <path
                                    d={"M12 21V9M6 13l6-6 6 6M4 3h16"}
                                    data-native-key="vendors-2394"
                                  ></path>
                                </svg>
                                {ui.text("vendors-2395", " Upload quotation")}
                                <input
                                  type={"file"}
                                  style={{ display: "none" }}
                                  data-native-key="vendors-2396"
                                  onChange={(event) => ui.file("vendors-2396", event.target.files)}
                                />
                              </label>
                            </td>
                            <td data-native-key="vendors-2397">
                              <input
                                className={ui.className("vendors-2398", "input")}
                                placeholder={"Note about the product"}
                                data-native-key="vendors-2398"
                                value={ui.value("vendors-2398", "")}
                                onChange={(event) => ui.change("vendors-2398", event.target.value, event)}
                              />
                            </td>
                            <td data-native-key="vendors-2399">
                              <input
                                className={ui.className("vendors-2400", "input mono")}
                                placeholder={"dd-mm-yyyy"}
                                data-native-key="vendors-2400"
                                value={ui.value("vendors-2400", "")}
                                onChange={(event) => ui.change("vendors-2400", event.target.value, event)}
                              />
                            </td>
                            <td data-native-key="vendors-2401">
                              <select
                                className={ui.className("vendors-2402", "select")}
                                data-native-key="vendors-2402"
                                value={ui.value("vendors-2402", "Active")}
                                onChange={(event) => ui.change("vendors-2402", event.target.value, event)}
                              >
                                <option data-native-key="vendors-2403">
                                  {ui.text("vendors-2404", "Active")}
                                </option>
                                <option data-native-key="vendors-2405">
                                  {ui.text("vendors-2406", "On Hold")}
                                </option>
                              </select>
                            </td>
                            <td
                              className={ui.className("vendors-2407", "muted")}
                              data-native-key="vendors-2407"
                            >
                              {ui.text("vendors-2408", "—")}
                            </td>
                            <td data-native-key="vendors-2409">
                              <input
                                className={ui.className("vendors-2410", "input mono")}
                                placeholder={"GSTIN"}
                                data-native-key="vendors-2410"
                                value={ui.value("vendors-2410", "")}
                                onChange={(event) => ui.change("vendors-2410", event.target.value, event)}
                              />
                            </td>
                            <td data-native-key="vendors-2411">
                              <button
                                className={ui.className("vendors-2412", "btn sm primary")}
                                type={"button"}
                                data-native-key="vendors-2412"
                                onClick={(event) => ui.activate("vendors-2412", event)}
                              >
                                {ui.text("vendors-2413", "Save")}
                              </button>
                            </td>
                          </tr>
                        )}
                        {ui.text("vendors-2414", "\n    ")}
                        {ui.visible("vendors-2415") && (
                          <tr
                            className={ui.className("vendors-2415", "grouprow")}
                            data-native-key="vendors-2415"
                            onClick={(event) => ui.activate("vendors-2415", event)}
                          >
                            <td data-native-key="vendors-2416">
                              <b data-native-key="vendors-2417">
                                {ui.text("vendors-2418", "Gas filter Madas FM060000-D20 (DN20, 6 bar)")}
                              </b>
                              <span
                                className={ui.className("vendors-2419", "sub")}
                                data-native-key="vendors-2419"
                              >
                                {ui.text("vendors-2420", "Filters & strainers · per No.")}
                              </span>
                            </td>
                            <td data-native-key="vendors-2421">
                              {ui.text("vendors-2422", "Filters & strainers")}
                            </td>
                            <td data-native-key="vendors-2423">
                              <button
                                className={ui.className("vendors-2424", "btn sm ddbtn open")}
                                data-g={"g1"}
                                type={"button"}
                                data-native-key="vendors-2424"
                                onClick={(event) => ui.activate("vendors-2424", event)}
                              >
                                <span
                                  className={ui.className("vendors-2425", "caret")}
                                  data-native-key="vendors-2425"
                                >
                                  {ui.text("vendors-2426", "▼")}
                                </span>
                                {ui.text("vendors-2427", " 3 vendors — compare")}
                              </button>
                              <span
                                className={ui.className("vendors-2428", "mk")}
                                data-native-key="vendors-2428"
                              >
                                {ui.text("vendors-2429", "7")}
                              </span>
                            </td>
                            <td
                              colSpan={"5"}
                              className={ui.className("vendors-2430", "muted")}
                              style={{ fontSize: "11.5px" }}
                              data-native-key="vendors-2430"
                            >
                              {ui.text(
                                "vendors-2431",
                                "Same item quoted by 3 vendors · open the dropdown to see each vendor's line · spread ₹350.35 (11.5 %)",
                              )}
                            </td>
                            <td
                              className={ui.className("vendors-2432", "r mono l1cell")}
                              data-native-key="vendors-2432"
                            >
                              <b style={{ color: "var(--primary)" }} data-native-key="vendors-2433">
                                {ui.text("vendors-2434", "₹3,049.65")}
                              </b>
                              <span
                                className={ui.className("vendors-2435", "sub")}
                                data-native-key="vendors-2435"
                              >
                                {ui.text("vendors-2436", "L1 · Gas-train dealer – Madas (Mumbai)")}
                              </span>
                            </td>
                            <td colSpan={"6"} data-native-key="vendors-2437">
                              <a
                                href={"#compare"}
                                style={{ fontSize: "12px" }}
                                data-v4tab={"compare"}
                                title={"Opens web tab 8 · Price comparison"}
                                data-native-key="vendors-2438"
                                onClick={(event) => ui.activate("vendors-2438", event)}
                              >
                                {ui.text("vendors-2439", "Open full comparison ›")}
                              </a>
                            </td>
                          </tr>
                        )}
                        {ui.visible("vendors-2440") && (
                          <tr
                            className={ui.className("vendors-2440", "sub sel")}
                            data-g={"g1"}
                            data-native-key="vendors-2440"
                            onClick={(event) => ui.activate("vendors-2440", event)}
                          >
                            <td data-native-key="vendors-2441">
                              <span
                                className={ui.className("vendors-2442", "muted")}
                                data-native-key="vendors-2442"
                              >
                                {ui.text("vendors-2443", "↳ vendor 1")}
                              </span>
                              <span
                                className={ui.className("vendors-2444", "sub")}
                                data-native-key="vendors-2444"
                              >
                                {ui.text("vendors-2445", "Filters & strainers · per No.")}
                              </span>
                            </td>
                            <td data-native-key="vendors-2446">
                              {ui.text("vendors-2447", "Filters & strainers")}
                            </td>
                            <td data-native-key="vendors-2448">
                              <a
                                href={"#vendor-page"}
                                className={ui.className("vendors-2449", "co")}
                                style={{ textDecoration: "none" }}
                                data-v4tab={"vendor-page"}
                                title={"Opens web tab 6 · Vendor page"}
                                data-native-key="vendors-2449"
                                onClick={(event) => ui.activate("vendors-2449", event)}
                              >
                                {ui.text("vendors-2450", "Gas-train dealer – Madas (Mumbai)")}
                              </a>
                              <span
                                className={ui.className("vendors-2451", "sub")}
                                data-native-key="vendors-2451"
                              >
                                {ui.text("vendors-2452", "ⓘ vendor page")}
                              </span>
                            </td>
                            <td data-native-key="vendors-2453">{ui.text("vendors-2454", "Mumbai")}</td>
                            <td data-native-key="vendors-2455">
                              {ui.text("vendors-2456", "Sales engineer ")}
                              <a
                                className={ui.className("vendors-2457", "ico")}
                                href={"tel:+919000031292"}
                                title={"Call +91 90000 31292"}
                                data-native-key="vendors-2457"
                                onClick={(event) => ui.activate("vendors-2457", event)}
                              >
                                <svg
                                  width={"16"}
                                  height={"16"}
                                  viewBox={"0 0 24 24"}
                                  fill={"none"}
                                  stroke={"currentColor"}
                                  strokeWidth={"1.8"}
                                  strokeLinecap={"round"}
                                  strokeLinejoin={"round"}
                                  data-native-key="vendors-2458"
                                >
                                  <path
                                    d={
                                      "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.6a2 2 0 0 1-.5 2.1L8 9.7a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.8.3 1.7.5 2.6.7a2 2 0 0 1 1.7 2z"
                                    }
                                    data-native-key="vendors-2459"
                                  ></path>
                                </svg>
                              </a>
                              <a
                                className={ui.className("vendors-2460", "ico wa")}
                                href={"https://wa.me/919000031292"}
                                title={"WhatsApp +91 90000 31292"}
                                target={"_blank"}
                                rel={"noopener"}
                                data-native-key="vendors-2460"
                                onClick={(event) => ui.activate("vendors-2460", event)}
                              >
                                <svg
                                  width={"13"}
                                  height={"13"}
                                  viewBox={"0 0 24 24"}
                                  fill={"currentColor"}
                                  data-native-key="vendors-2461"
                                >
                                  <path
                                    d={
                                      "M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1l-.9 1.1c-.2.2-.3.2-.6.1-1.6-.8-2.9-2-3.9-3.7-.1-.3 0-.4.1-.6l.6-.8c.1-.2.1-.4 0-.6l-.9-2.1c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.1 1.1-1.1 2.7s1.2 3.2 1.3 3.4c.2.2 2.3 3.6 5.7 5 .8.3 1.4.5 1.9.7.8.2 1.5.2 2.1.1.6-.1 1.8-.8 2.1-1.5.3-.7.3-1.3.2-1.5-.1-.1-.3-.2-.7-.3zM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z"
                                    }
                                    data-native-key="vendors-2462"
                                  ></path>
                                </svg>
                              </a>
                              <span
                                className={ui.className("vendors-2463", "sub mono")}
                                data-native-key="vendors-2463"
                              >
                                {ui.text("vendors-2464", "+91 98XXX XXXXX")}
                              </span>
                            </td>
                            <td
                              className={ui.className("vendors-2465", "mono")}
                              style={{ fontSize: "11.5px" }}
                              data-native-key="vendors-2465"
                            >
                              {ui.text("vendors-2466", "sales@…")}
                            </td>
                            <td
                              className={ui.className("vendors-2467", "nowrap")}
                              data-native-key="vendors-2467"
                            >
                              {ui.text("vendors-2468", "5 days")}
                            </td>
                            <td data-native-key="vendors-2469">{ui.text("vendors-2470", "Against PI")}</td>
                            <td
                              className={ui.className("vendors-2471", "r mono l1cell")}
                              data-native-key="vendors-2471"
                            >
                              <b style={{ color: "var(--primary)" }} data-native-key="vendors-2472">
                                {ui.text("vendors-2473", "₹3,049.65")}
                              </b>
                              {ui.text("vendors-2474", " ")}
                              <span
                                className={ui.className("vendors-2475", "pill active")}
                                style={{ fontSize: "9.5px" }}
                                data-native-key="vendors-2475"
                              >
                                {ui.text("vendors-2476", "L1")}
                              </span>
                            </td>
                            <td data-native-key="vendors-2477">
                              <a
                                href={"#"}
                                data-v4doc={"1"}
                                title={"Open Q-2026-118.pdf"}
                                data-native-key="vendors-2478"
                                onClick={(event) => ui.activate("vendors-2478", event)}
                              >
                                <svg
                                  width={"16"}
                                  height={"16"}
                                  viewBox={"0 0 24 24"}
                                  fill={"none"}
                                  stroke={"currentColor"}
                                  strokeWidth={"1.8"}
                                  strokeLinecap={"round"}
                                  strokeLinejoin={"round"}
                                  data-native-key="vendors-2479"
                                >
                                  <path d={"M6 2h8l6 6v14H6z"} data-native-key="vendors-2480"></path>
                                  <path d={"M14 2v6h6M9 13h6M9 17h6"} data-native-key="vendors-2481"></path>
                                </svg>
                                {ui.text("vendors-2482", " Q-2026-118.pdf")}
                              </a>
                            </td>
                            <td
                              style={{ minWidth: "170px", fontSize: "11.5px" }}
                              data-native-key="vendors-2483"
                            >
                              {ui.text(
                                "vendors-2484",
                                "Madas OEM part, DN20, 6 bar, 50 µ element; 12-month warranty",
                              )}
                            </td>
                            <td
                              className={ui.className("vendors-2485", "nowrap")}
                              data-native-key="vendors-2485"
                            >
                              {ui.text("vendors-2486", "31-Jan-2027")}
                            </td>
                            <td data-native-key="vendors-2487">
                              <span
                                className={ui.className("vendors-2488", "pill active")}
                                data-native-key="vendors-2488"
                              >
                                {ui.text("vendors-2489", "Active")}
                              </span>
                            </td>
                            <td
                              className={ui.className("vendors-2490", "nowrap")}
                              data-native-key="vendors-2490"
                            >
                              {ui.text("vendors-2491", "Aug-2026 · ₹3,049.65")}
                            </td>
                            <td
                              className={ui.className("vendors-2492", "mono")}
                              style={{ fontSize: "11px" }}
                              data-native-key="vendors-2492"
                            >
                              {ui.text("vendors-2493", "27XXXXX…")}
                            </td>
                            <td style={{ position: "relative" }} data-native-key="vendors-2494">
                              <span
                                className={ui.className("vendors-2495", "ico v4menu-b")}
                                role={"button"}
                                tabIndex={"0"}
                                aria-haspopup={"menu"}
                                title={"More actions"}
                                data-native-key="vendors-2495"
                                onClick={(event) => ui.activate("vendors-2495", event)}
                              >
                                <svg
                                  width={"16"}
                                  height={"16"}
                                  viewBox={"0 0 24 24"}
                                  fill={"none"}
                                  stroke={"currentColor"}
                                  strokeWidth={"1.8"}
                                  strokeLinecap={"round"}
                                  strokeLinejoin={"round"}
                                  data-native-key="vendors-2496"
                                >
                                  <circle
                                    cx={"5"}
                                    cy={"12"}
                                    r={"1.6"}
                                    fill={"currentColor"}
                                    data-native-key="vendors-2497"
                                  ></circle>
                                  <circle
                                    cx={"12"}
                                    cy={"12"}
                                    r={"1.6"}
                                    fill={"currentColor"}
                                    data-native-key="vendors-2498"
                                  ></circle>
                                  <circle
                                    cx={"19"}
                                    cy={"12"}
                                    r={"1.6"}
                                    fill={"currentColor"}
                                    data-native-key="vendors-2499"
                                  ></circle>
                                </svg>
                              </span>
                            </td>
                          </tr>
                        )}
                        {ui.visible("vendors-2500") && (
                          <tr
                            className={ui.className("vendors-2500", "sub ")}
                            data-g={"g1"}
                            data-native-key="vendors-2500"
                            onClick={(event) => ui.activate("vendors-2500", event)}
                          >
                            <td data-native-key="vendors-2501">
                              <span
                                className={ui.className("vendors-2502", "muted")}
                                data-native-key="vendors-2502"
                              >
                                {ui.text("vendors-2503", "↳ vendor 2")}
                              </span>
                              <span
                                className={ui.className("vendors-2504", "sub")}
                                data-native-key="vendors-2504"
                              >
                                {ui.text("vendors-2505", "Filters & strainers · per No.")}
                              </span>
                            </td>
                            <td data-native-key="vendors-2506">
                              {ui.text("vendors-2507", "Filters & strainers")}
                            </td>
                            <td data-native-key="vendors-2508">
                              <a
                                href={"#vendor-page"}
                                className={ui.className("vendors-2509", "co")}
                                style={{ textDecoration: "none" }}
                                data-v4tab={"vendor-page"}
                                title={"Opens web tab 6 · Vendor page"}
                                data-native-key="vendors-2509"
                                onClick={(event) => ui.activate("vendors-2509", event)}
                              >
                                {ui.text("vendors-2510", "Valves & instrumentation stockist (Secunderabad)")}
                              </a>
                              <span
                                className={ui.className("vendors-2511", "sub")}
                                data-native-key="vendors-2511"
                              >
                                {ui.text("vendors-2512", "ⓘ vendor page")}
                              </span>
                            </td>
                            <td data-native-key="vendors-2513">{ui.text("vendors-2514", "Secunderabad")}</td>
                            <td data-native-key="vendors-2515">
                              {ui.text("vendors-2516", "Partner ")}
                              <a
                                className={ui.className("vendors-2517", "ico")}
                                href={"tel:+919000031862"}
                                title={"Call +91 90000 31862"}
                                data-native-key="vendors-2517"
                                onClick={(event) => ui.activate("vendors-2517", event)}
                              >
                                <svg
                                  width={"16"}
                                  height={"16"}
                                  viewBox={"0 0 24 24"}
                                  fill={"none"}
                                  stroke={"currentColor"}
                                  strokeWidth={"1.8"}
                                  strokeLinecap={"round"}
                                  strokeLinejoin={"round"}
                                  data-native-key="vendors-2518"
                                >
                                  <path
                                    d={
                                      "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.6a2 2 0 0 1-.5 2.1L8 9.7a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.8.3 1.7.5 2.6.7a2 2 0 0 1 1.7 2z"
                                    }
                                    data-native-key="vendors-2519"
                                  ></path>
                                </svg>
                              </a>
                              <a
                                className={ui.className("vendors-2520", "ico wa")}
                                href={"https://wa.me/919000031862"}
                                title={"WhatsApp +91 90000 31862"}
                                target={"_blank"}
                                rel={"noopener"}
                                data-native-key="vendors-2520"
                                onClick={(event) => ui.activate("vendors-2520", event)}
                              >
                                <svg
                                  width={"13"}
                                  height={"13"}
                                  viewBox={"0 0 24 24"}
                                  fill={"currentColor"}
                                  data-native-key="vendors-2521"
                                >
                                  <path
                                    d={
                                      "M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1l-.9 1.1c-.2.2-.3.2-.6.1-1.6-.8-2.9-2-3.9-3.7-.1-.3 0-.4.1-.6l.6-.8c.1-.2.1-.4 0-.6l-.9-2.1c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.1 1.1-1.1 2.7s1.2 3.2 1.3 3.4c.2.2 2.3 3.6 5.7 5 .8.3 1.4.5 1.9.7.8.2 1.5.2 2.1.1.6-.1 1.8-.8 2.1-1.5.3-.7.3-1.3.2-1.5-.1-.1-.3-.2-.7-.3zM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z"
                                    }
                                    data-native-key="vendors-2522"
                                  ></path>
                                </svg>
                              </a>
                              <span
                                className={ui.className("vendors-2523", "sub mono")}
                                data-native-key="vendors-2523"
                              >
                                {ui.text("vendors-2524", "+91 98XXX XXXXX")}
                              </span>
                            </td>
                            <td
                              className={ui.className("vendors-2525", "mono")}
                              style={{ fontSize: "11.5px" }}
                              data-native-key="vendors-2525"
                            >
                              {ui.text("vendors-2526", "stock@…")}
                            </td>
                            <td
                              className={ui.className("vendors-2527", "nowrap")}
                              data-native-key="vendors-2527"
                            >
                              {ui.text("vendors-2528", "3 days")}
                            </td>
                            <td data-native-key="vendors-2529">{ui.text("vendors-2530", "Against PI")}</td>
                            <td
                              className={ui.className("vendors-2531", "r mono ")}
                              data-native-key="vendors-2531"
                            >
                              {ui.text("vendors-2532", "₹3,180.00")}
                              <span
                                className={ui.className("vendors-2533", "sub due-over")}
                                data-native-key="vendors-2533"
                              >
                                {ui.text("vendors-2534", "+₹130.35 · +4.3 %")}
                              </span>
                            </td>
                            <td data-native-key="vendors-2535">
                              <a
                                href={"#"}
                                data-v4doc={"1"}
                                title={"Open WhatsApp quote (image)"}
                                data-native-key="vendors-2536"
                                onClick={(event) => ui.activate("vendors-2536", event)}
                              >
                                <svg
                                  width={"16"}
                                  height={"16"}
                                  viewBox={"0 0 24 24"}
                                  fill={"none"}
                                  stroke={"currentColor"}
                                  strokeWidth={"1.8"}
                                  strokeLinecap={"round"}
                                  strokeLinejoin={"round"}
                                  data-native-key="vendors-2537"
                                >
                                  <path d={"M6 2h8l6 6v14H6z"} data-native-key="vendors-2538"></path>
                                  <path d={"M14 2v6h6M9 13h6M9 17h6"} data-native-key="vendors-2539"></path>
                                </svg>
                                {ui.text("vendors-2540", " WhatsApp quote (image)")}
                              </a>
                            </td>
                            <td
                              style={{ minWidth: "170px", fontSize: "11.5px" }}
                              data-native-key="vendors-2541"
                            >
                              {ui.text("vendors-2542", "MOQ 5; verify OEM packing")}
                            </td>
                            <td
                              className={ui.className("vendors-2543", "nowrap")}
                              data-native-key="vendors-2543"
                            >
                              {ui.text("vendors-2544", "31-Dec-2026")}
                            </td>
                            <td data-native-key="vendors-2545">
                              <span
                                className={ui.className("vendors-2546", "pill active")}
                                data-native-key="vendors-2546"
                              >
                                {ui.text("vendors-2547", "Active")}
                              </span>
                            </td>
                            <td
                              className={ui.className("vendors-2548", "nowrap")}
                              data-native-key="vendors-2548"
                            >
                              {ui.text("vendors-2549", "—")}
                            </td>
                            <td
                              className={ui.className("vendors-2550", "mono")}
                              style={{ fontSize: "11px" }}
                              data-native-key="vendors-2550"
                            >
                              {ui.text("vendors-2551", "36XXXXX…")}
                            </td>
                            <td style={{ position: "relative" }} data-native-key="vendors-2552">
                              <span
                                className={ui.className("vendors-2553", "ico v4menu-b")}
                                role={"button"}
                                tabIndex={"0"}
                                aria-haspopup={"menu"}
                                title={"More actions"}
                                data-native-key="vendors-2553"
                                onClick={(event) => ui.activate("vendors-2553", event)}
                              >
                                <svg
                                  width={"16"}
                                  height={"16"}
                                  viewBox={"0 0 24 24"}
                                  fill={"none"}
                                  stroke={"currentColor"}
                                  strokeWidth={"1.8"}
                                  strokeLinecap={"round"}
                                  strokeLinejoin={"round"}
                                  data-native-key="vendors-2554"
                                >
                                  <circle
                                    cx={"5"}
                                    cy={"12"}
                                    r={"1.6"}
                                    fill={"currentColor"}
                                    data-native-key="vendors-2555"
                                  ></circle>
                                  <circle
                                    cx={"12"}
                                    cy={"12"}
                                    r={"1.6"}
                                    fill={"currentColor"}
                                    data-native-key="vendors-2556"
                                  ></circle>
                                  <circle
                                    cx={"19"}
                                    cy={"12"}
                                    r={"1.6"}
                                    fill={"currentColor"}
                                    data-native-key="vendors-2557"
                                  ></circle>
                                </svg>
                              </span>
                            </td>
                          </tr>
                        )}
                        {ui.visible("vendors-2558") && (
                          <tr
                            className={ui.className("vendors-2558", "sub ")}
                            data-g={"g1"}
                            data-native-key="vendors-2558"
                            onClick={(event) => ui.activate("vendors-2558", event)}
                          >
                            <td data-native-key="vendors-2559">
                              <span
                                className={ui.className("vendors-2560", "muted")}
                                data-native-key="vendors-2560"
                              >
                                {ui.text("vendors-2561", "↳ vendor 3")}
                              </span>
                              <span
                                className={ui.className("vendors-2562", "sub")}
                                data-native-key="vendors-2562"
                              >
                                {ui.text("vendors-2563", "Filters & strainers · per No.")}
                              </span>
                            </td>
                            <td data-native-key="vendors-2564">
                              {ui.text("vendors-2565", "Filters & strainers")}
                            </td>
                            <td data-native-key="vendors-2566">
                              <a
                                href={"#vendor-page"}
                                className={ui.className("vendors-2567", "co")}
                                style={{ textDecoration: "none" }}
                                data-v4tab={"vendor-page"}
                                title={"Opens web tab 6 · Vendor page"}
                                data-native-key="vendors-2567"
                                onClick={(event) => ui.activate("vendors-2567", event)}
                              >
                                {ui.text("vendors-2568", "Pipeline & fittings dealer (Hyderabad)")}
                              </a>
                              <span
                                className={ui.className("vendors-2569", "sub")}
                                data-native-key="vendors-2569"
                              >
                                {ui.text("vendors-2570", "ⓘ vendor page")}
                              </span>
                            </td>
                            <td data-native-key="vendors-2571">{ui.text("vendors-2572", "Cherlapally")}</td>
                            <td data-native-key="vendors-2573">
                              {ui.text("vendors-2574", "Owner ")}
                              <a
                                className={ui.className("vendors-2575", "ico")}
                                href={"tel:+919000031486"}
                                title={"Call +91 90000 31486"}
                                data-native-key="vendors-2575"
                                onClick={(event) => ui.activate("vendors-2575", event)}
                              >
                                <svg
                                  width={"16"}
                                  height={"16"}
                                  viewBox={"0 0 24 24"}
                                  fill={"none"}
                                  stroke={"currentColor"}
                                  strokeWidth={"1.8"}
                                  strokeLinecap={"round"}
                                  strokeLinejoin={"round"}
                                  data-native-key="vendors-2576"
                                >
                                  <path
                                    d={
                                      "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.6a2 2 0 0 1-.5 2.1L8 9.7a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.8.3 1.7.5 2.6.7a2 2 0 0 1 1.7 2z"
                                    }
                                    data-native-key="vendors-2577"
                                  ></path>
                                </svg>
                              </a>
                              <a
                                className={ui.className("vendors-2578", "ico wa")}
                                href={"https://wa.me/919000031486"}
                                title={"WhatsApp +91 90000 31486"}
                                target={"_blank"}
                                rel={"noopener"}
                                data-native-key="vendors-2578"
                                onClick={(event) => ui.activate("vendors-2578", event)}
                              >
                                <svg
                                  width={"13"}
                                  height={"13"}
                                  viewBox={"0 0 24 24"}
                                  fill={"currentColor"}
                                  data-native-key="vendors-2579"
                                >
                                  <path
                                    d={
                                      "M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1l-.9 1.1c-.2.2-.3.2-.6.1-1.6-.8-2.9-2-3.9-3.7-.1-.3 0-.4.1-.6l.6-.8c.1-.2.1-.4 0-.6l-.9-2.1c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.1 1.1-1.1 2.7s1.2 3.2 1.3 3.4c.2.2 2.3 3.6 5.7 5 .8.3 1.4.5 1.9.7.8.2 1.5.2 2.1.1.6-.1 1.8-.8 2.1-1.5.3-.7.3-1.3.2-1.5-.1-.1-.3-.2-.7-.3zM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z"
                                    }
                                    data-native-key="vendors-2580"
                                  ></path>
                                </svg>
                              </a>
                              <span
                                className={ui.className("vendors-2581", "sub mono")}
                                data-native-key="vendors-2581"
                              >
                                {ui.text("vendors-2582", "+91 98XXX XXXXX")}
                              </span>
                            </td>
                            <td
                              className={ui.className("vendors-2583", "mono")}
                              style={{ fontSize: "11.5px" }}
                              data-native-key="vendors-2583"
                            >
                              {ui.text("vendors-2584", "—")}
                            </td>
                            <td
                              className={ui.className("vendors-2585", "nowrap")}
                              data-native-key="vendors-2585"
                            >
                              {ui.text("vendors-2586", "ex-stock")}
                            </td>
                            <td data-native-key="vendors-2587">{ui.text("vendors-2588", "15 days")}</td>
                            <td
                              className={ui.className("vendors-2589", "r mono ")}
                              data-native-key="vendors-2589"
                            >
                              {ui.text("vendors-2590", "₹3,400.00")}
                              <span
                                className={ui.className("vendors-2591", "sub due-over")}
                                data-native-key="vendors-2591"
                              >
                                {ui.text("vendors-2592", "+₹350.35 · +11.5 %")}
                              </span>
                            </td>
                            <td data-native-key="vendors-2593">
                              <a
                                href={"#"}
                                data-v4doc={"1"}
                                title={"Open Q-2026-127.pdf"}
                                data-native-key="vendors-2594"
                                onClick={(event) => ui.activate("vendors-2594", event)}
                              >
                                <svg
                                  width={"16"}
                                  height={"16"}
                                  viewBox={"0 0 24 24"}
                                  fill={"none"}
                                  stroke={"currentColor"}
                                  strokeWidth={"1.8"}
                                  strokeLinecap={"round"}
                                  strokeLinejoin={"round"}
                                  data-native-key="vendors-2595"
                                >
                                  <path d={"M6 2h8l6 6v14H6z"} data-native-key="vendors-2596"></path>
                                  <path d={"M14 2v6h6M9 13h6M9 17h6"} data-native-key="vendors-2597"></path>
                                </svg>
                                {ui.text("vendors-2598", " Q-2026-127.pdf")}
                              </a>
                            </td>
                            <td
                              style={{ minWidth: "170px", fontSize: "11.5px" }}
                              data-native-key="vendors-2599"
                            >
                              {ui.text("vendors-2600", "Ex-stock Hyderabad; price incl. local delivery")}
                            </td>
                            <td
                              className={ui.className("vendors-2601", "nowrap")}
                              data-native-key="vendors-2601"
                            >
                              {ui.text("vendors-2602", "15-Jan-2027")}
                            </td>
                            <td data-native-key="vendors-2603">
                              <span
                                className={ui.className("vendors-2604", "pill active")}
                                data-native-key="vendors-2604"
                              >
                                {ui.text("vendors-2605", "Active")}
                              </span>
                            </td>
                            <td
                              className={ui.className("vendors-2606", "nowrap")}
                              data-native-key="vendors-2606"
                            >
                              {ui.text("vendors-2607", "Sep-2026 · ₹3,400.00")}
                            </td>
                            <td
                              className={ui.className("vendors-2608", "mono")}
                              style={{ fontSize: "11px" }}
                              data-native-key="vendors-2608"
                            >
                              {ui.text("vendors-2609", "36XXXXX…")}
                            </td>
                            <td style={{ position: "relative" }} data-native-key="vendors-2610">
                              <span
                                className={ui.className("vendors-2611", "ico v4menu-b")}
                                role={"button"}
                                tabIndex={"0"}
                                aria-haspopup={"menu"}
                                title={"More actions"}
                                data-native-key="vendors-2611"
                                onClick={(event) => ui.activate("vendors-2611", event)}
                              >
                                <svg
                                  width={"16"}
                                  height={"16"}
                                  viewBox={"0 0 24 24"}
                                  fill={"none"}
                                  stroke={"currentColor"}
                                  strokeWidth={"1.8"}
                                  strokeLinecap={"round"}
                                  strokeLinejoin={"round"}
                                  data-native-key="vendors-2612"
                                >
                                  <circle
                                    cx={"5"}
                                    cy={"12"}
                                    r={"1.6"}
                                    fill={"currentColor"}
                                    data-native-key="vendors-2613"
                                  ></circle>
                                  <circle
                                    cx={"12"}
                                    cy={"12"}
                                    r={"1.6"}
                                    fill={"currentColor"}
                                    data-native-key="vendors-2614"
                                  ></circle>
                                  <circle
                                    cx={"19"}
                                    cy={"12"}
                                    r={"1.6"}
                                    fill={"currentColor"}
                                    data-native-key="vendors-2615"
                                  ></circle>
                                </svg>
                              </span>
                            </td>
                          </tr>
                        )}
                        {ui.visible("vendors-2616") && (
                          <tr
                            className={ui.className("vendors-2616", "grouprow")}
                            data-native-key="vendors-2616"
                            onClick={(event) => ui.activate("vendors-2616", event)}
                          >
                            <td data-native-key="vendors-2617">
                              <b data-native-key="vendors-2618">
                                {ui.text("vendors-2619", '1" ASA300 Fire Safe Ball Valve')}
                              </b>
                              <span
                                className={ui.className("vendors-2620", "sub")}
                                data-native-key="vendors-2620"
                              >
                                {ui.text("vendors-2621", "Valves · per No.")}
                              </span>
                            </td>
                            <td data-native-key="vendors-2622">{ui.text("vendors-2623", "Valves")}</td>
                            <td data-native-key="vendors-2624">
                              <button
                                className={ui.className("vendors-2625", "btn sm ddbtn ")}
                                data-g={"g2"}
                                type={"button"}
                                data-native-key="vendors-2625"
                                onClick={(event) => ui.activate("vendors-2625", event)}
                              >
                                <span
                                  className={ui.className("vendors-2626", "caret")}
                                  data-native-key="vendors-2626"
                                >
                                  {ui.text("vendors-2627", "▼")}
                                </span>
                                {ui.text("vendors-2628", " 2 vendors — compare")}
                              </button>
                              <span
                                className={ui.className("vendors-2629", "mk")}
                                data-native-key="vendors-2629"
                              >
                                {ui.text("vendors-2630", "7")}
                              </span>
                            </td>
                            <td
                              colSpan={"5"}
                              className={ui.className("vendors-2631", "muted")}
                              style={{ fontSize: "11.5px" }}
                              data-native-key="vendors-2631"
                            >
                              {ui.text(
                                "vendors-2632",
                                "Same item quoted by 2 vendors · open the dropdown to see each vendor's line · spread ₹100.00 (2.0 %)",
                              )}
                            </td>
                            <td
                              className={ui.className("vendors-2633", "r mono l1cell")}
                              data-native-key="vendors-2633"
                            >
                              <b style={{ color: "var(--primary)" }} data-native-key="vendors-2634">
                                {ui.text("vendors-2635", "₹5,100.00")}
                              </b>
                              <span
                                className={ui.className("vendors-2636", "sub")}
                                data-native-key="vendors-2636"
                              >
                                {ui.text(
                                  "vendors-2637",
                                  "L1 · Valves & instrumentation stockist (Secunderabad)",
                                )}
                              </span>
                            </td>
                            <td colSpan={"6"} data-native-key="vendors-2638">
                              <a
                                href={"#compare"}
                                style={{ fontSize: "12px" }}
                                data-v4tab={"compare"}
                                title={"Opens web tab 8 · Price comparison"}
                                data-native-key="vendors-2639"
                                onClick={(event) => ui.activate("vendors-2639", event)}
                              >
                                {ui.text("vendors-2640", "Open full comparison ›")}
                              </a>
                            </td>
                          </tr>
                        )}
                        {ui.visible("vendors-2641") && (
                          <tr
                            className={ui.className("vendors-2641", "sub sel hidden")}
                            data-g={"g2"}
                            data-native-key="vendors-2641"
                            onClick={(event) => ui.activate("vendors-2641", event)}
                          >
                            <td data-native-key="vendors-2642">
                              <span
                                className={ui.className("vendors-2643", "muted")}
                                data-native-key="vendors-2643"
                              >
                                {ui.text("vendors-2644", "↳ vendor 1")}
                              </span>
                              <span
                                className={ui.className("vendors-2645", "sub")}
                                data-native-key="vendors-2645"
                              >
                                {ui.text("vendors-2646", "Valves · per No.")}
                              </span>
                            </td>
                            <td data-native-key="vendors-2647">{ui.text("vendors-2648", "Valves")}</td>
                            <td data-native-key="vendors-2649">
                              <a
                                href={"#vendor-page"}
                                className={ui.className("vendors-2650", "co")}
                                style={{ textDecoration: "none" }}
                                data-v4tab={"vendor-page"}
                                title={"Opens web tab 6 · Vendor page"}
                                data-native-key="vendors-2650"
                                onClick={(event) => ui.activate("vendors-2650", event)}
                              >
                                {ui.text("vendors-2651", "Valves & instrumentation stockist (Secunderabad)")}
                              </a>
                              <span
                                className={ui.className("vendors-2652", "sub")}
                                data-native-key="vendors-2652"
                              >
                                {ui.text("vendors-2653", "ⓘ vendor page")}
                              </span>
                            </td>
                            <td data-native-key="vendors-2654">{ui.text("vendors-2655", "Secunderabad")}</td>
                            <td data-native-key="vendors-2656">
                              {ui.text("vendors-2657", "Partner ")}
                              <a
                                className={ui.className("vendors-2658", "ico")}
                                href={"tel:+919000031862"}
                                title={"Call +91 90000 31862"}
                                data-native-key="vendors-2658"
                                onClick={(event) => ui.activate("vendors-2658", event)}
                              >
                                <svg
                                  width={"16"}
                                  height={"16"}
                                  viewBox={"0 0 24 24"}
                                  fill={"none"}
                                  stroke={"currentColor"}
                                  strokeWidth={"1.8"}
                                  strokeLinecap={"round"}
                                  strokeLinejoin={"round"}
                                  data-native-key="vendors-2659"
                                >
                                  <path
                                    d={
                                      "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.6a2 2 0 0 1-.5 2.1L8 9.7a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.8.3 1.7.5 2.6.7a2 2 0 0 1 1.7 2z"
                                    }
                                    data-native-key="vendors-2660"
                                  ></path>
                                </svg>
                              </a>
                              <a
                                className={ui.className("vendors-2661", "ico wa")}
                                href={"https://wa.me/919000031862"}
                                title={"WhatsApp +91 90000 31862"}
                                target={"_blank"}
                                rel={"noopener"}
                                data-native-key="vendors-2661"
                                onClick={(event) => ui.activate("vendors-2661", event)}
                              >
                                <svg
                                  width={"13"}
                                  height={"13"}
                                  viewBox={"0 0 24 24"}
                                  fill={"currentColor"}
                                  data-native-key="vendors-2662"
                                >
                                  <path
                                    d={
                                      "M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1l-.9 1.1c-.2.2-.3.2-.6.1-1.6-.8-2.9-2-3.9-3.7-.1-.3 0-.4.1-.6l.6-.8c.1-.2.1-.4 0-.6l-.9-2.1c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.1 1.1-1.1 2.7s1.2 3.2 1.3 3.4c.2.2 2.3 3.6 5.7 5 .8.3 1.4.5 1.9.7.8.2 1.5.2 2.1.1.6-.1 1.8-.8 2.1-1.5.3-.7.3-1.3.2-1.5-.1-.1-.3-.2-.7-.3zM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z"
                                    }
                                    data-native-key="vendors-2663"
                                  ></path>
                                </svg>
                              </a>
                              <span
                                className={ui.className("vendors-2664", "sub mono")}
                                data-native-key="vendors-2664"
                              >
                                {ui.text("vendors-2665", "+91 98XXX XXXXX")}
                              </span>
                            </td>
                            <td
                              className={ui.className("vendors-2666", "mono")}
                              style={{ fontSize: "11.5px" }}
                              data-native-key="vendors-2666"
                            >
                              {ui.text("vendors-2667", "stock@…")}
                            </td>
                            <td
                              className={ui.className("vendors-2668", "nowrap")}
                              data-native-key="vendors-2668"
                            >
                              {ui.text("vendors-2669", "3 days")}
                            </td>
                            <td data-native-key="vendors-2670">{ui.text("vendors-2671", "Against PI")}</td>
                            <td
                              className={ui.className("vendors-2672", "r mono l1cell")}
                              data-native-key="vendors-2672"
                            >
                              <b style={{ color: "var(--primary)" }} data-native-key="vendors-2673">
                                {ui.text("vendors-2674", "₹5,100.00")}
                              </b>
                              {ui.text("vendors-2675", " ")}
                              <span
                                className={ui.className("vendors-2676", "pill active")}
                                style={{ fontSize: "9.5px" }}
                                data-native-key="vendors-2676"
                              >
                                {ui.text("vendors-2677", "L1")}
                              </span>
                            </td>
                            <td data-native-key="vendors-2678">
                              <a
                                href={"#"}
                                data-v4doc={"1"}
                                title={"Open Q-2026-131.pdf"}
                                data-native-key="vendors-2679"
                                onClick={(event) => ui.activate("vendors-2679", event)}
                              >
                                <svg
                                  width={"16"}
                                  height={"16"}
                                  viewBox={"0 0 24 24"}
                                  fill={"none"}
                                  stroke={"currentColor"}
                                  strokeWidth={"1.8"}
                                  strokeLinecap={"round"}
                                  strokeLinejoin={"round"}
                                  data-native-key="vendors-2680"
                                >
                                  <path d={"M6 2h8l6 6v14H6z"} data-native-key="vendors-2681"></path>
                                  <path d={"M14 2v6h6M9 13h6M9 17h6"} data-native-key="vendors-2682"></path>
                                </svg>
                                {ui.text("vendors-2683", " Q-2026-131.pdf")}
                              </a>
                            </td>
                            <td
                              style={{ minWidth: "170px", fontSize: "11.5px" }}
                              data-native-key="vendors-2684"
                            >
                              {ui.text("vendors-2685", "Alternate make; API 607 cert attached")}
                            </td>
                            <td
                              className={ui.className("vendors-2686", "nowrap")}
                              data-native-key="vendors-2686"
                            >
                              {ui.text("vendors-2687", "31-Dec-2026")}
                            </td>
                            <td data-native-key="vendors-2688">
                              <span
                                className={ui.className("vendors-2689", "pill active")}
                                data-native-key="vendors-2689"
                              >
                                {ui.text("vendors-2690", "Active")}
                              </span>
                            </td>
                            <td
                              className={ui.className("vendors-2691", "nowrap")}
                              data-native-key="vendors-2691"
                            >
                              {ui.text("vendors-2692", "—")}
                            </td>
                            <td
                              className={ui.className("vendors-2693", "mono")}
                              style={{ fontSize: "11px" }}
                              data-native-key="vendors-2693"
                            >
                              {ui.text("vendors-2694", "36XXXXX…")}
                            </td>
                            <td style={{ position: "relative" }} data-native-key="vendors-2695">
                              <span
                                className={ui.className("vendors-2696", "ico v4menu-b")}
                                role={"button"}
                                tabIndex={"0"}
                                aria-haspopup={"menu"}
                                title={"More actions"}
                                data-native-key="vendors-2696"
                                onClick={(event) => ui.activate("vendors-2696", event)}
                              >
                                <svg
                                  width={"16"}
                                  height={"16"}
                                  viewBox={"0 0 24 24"}
                                  fill={"none"}
                                  stroke={"currentColor"}
                                  strokeWidth={"1.8"}
                                  strokeLinecap={"round"}
                                  strokeLinejoin={"round"}
                                  data-native-key="vendors-2697"
                                >
                                  <circle
                                    cx={"5"}
                                    cy={"12"}
                                    r={"1.6"}
                                    fill={"currentColor"}
                                    data-native-key="vendors-2698"
                                  ></circle>
                                  <circle
                                    cx={"12"}
                                    cy={"12"}
                                    r={"1.6"}
                                    fill={"currentColor"}
                                    data-native-key="vendors-2699"
                                  ></circle>
                                  <circle
                                    cx={"19"}
                                    cy={"12"}
                                    r={"1.6"}
                                    fill={"currentColor"}
                                    data-native-key="vendors-2700"
                                  ></circle>
                                </svg>
                              </span>
                            </td>
                          </tr>
                        )}
                        {ui.visible("vendors-2701") && (
                          <tr
                            className={ui.className("vendors-2701", "sub hidden")}
                            data-g={"g2"}
                            data-native-key="vendors-2701"
                            onClick={(event) => ui.activate("vendors-2701", event)}
                          >
                            <td data-native-key="vendors-2702">
                              <span
                                className={ui.className("vendors-2703", "muted")}
                                data-native-key="vendors-2703"
                              >
                                {ui.text("vendors-2704", "↳ vendor 2")}
                              </span>
                              <span
                                className={ui.className("vendors-2705", "sub")}
                                data-native-key="vendors-2705"
                              >
                                {ui.text("vendors-2706", "Valves · per No.")}
                              </span>
                            </td>
                            <td data-native-key="vendors-2707">{ui.text("vendors-2708", "Valves")}</td>
                            <td data-native-key="vendors-2709">
                              <a
                                href={"#vendor-page"}
                                className={ui.className("vendors-2710", "co")}
                                style={{ textDecoration: "none" }}
                                data-v4tab={"vendor-page"}
                                title={"Opens web tab 6 · Vendor page"}
                                data-native-key="vendors-2710"
                                onClick={(event) => ui.activate("vendors-2710", event)}
                              >
                                {ui.text("vendors-2711", "Pipeline & fittings dealer (Hyderabad)")}
                              </a>
                              <span
                                className={ui.className("vendors-2712", "sub")}
                                data-native-key="vendors-2712"
                              >
                                {ui.text("vendors-2713", "ⓘ vendor page")}
                              </span>
                            </td>
                            <td data-native-key="vendors-2714">{ui.text("vendors-2715", "Cherlapally")}</td>
                            <td data-native-key="vendors-2716">
                              {ui.text("vendors-2717", "Owner ")}
                              <a
                                className={ui.className("vendors-2718", "ico")}
                                href={"tel:+919000031486"}
                                title={"Call +91 90000 31486"}
                                data-native-key="vendors-2718"
                                onClick={(event) => ui.activate("vendors-2718", event)}
                              >
                                <svg
                                  width={"16"}
                                  height={"16"}
                                  viewBox={"0 0 24 24"}
                                  fill={"none"}
                                  stroke={"currentColor"}
                                  strokeWidth={"1.8"}
                                  strokeLinecap={"round"}
                                  strokeLinejoin={"round"}
                                  data-native-key="vendors-2719"
                                >
                                  <path
                                    d={
                                      "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.6a2 2 0 0 1-.5 2.1L8 9.7a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.8.3 1.7.5 2.6.7a2 2 0 0 1 1.7 2z"
                                    }
                                    data-native-key="vendors-2720"
                                  ></path>
                                </svg>
                              </a>
                              <a
                                className={ui.className("vendors-2721", "ico wa")}
                                href={"https://wa.me/919000031486"}
                                title={"WhatsApp +91 90000 31486"}
                                target={"_blank"}
                                rel={"noopener"}
                                data-native-key="vendors-2721"
                                onClick={(event) => ui.activate("vendors-2721", event)}
                              >
                                <svg
                                  width={"13"}
                                  height={"13"}
                                  viewBox={"0 0 24 24"}
                                  fill={"currentColor"}
                                  data-native-key="vendors-2722"
                                >
                                  <path
                                    d={
                                      "M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1l-.9 1.1c-.2.2-.3.2-.6.1-1.6-.8-2.9-2-3.9-3.7-.1-.3 0-.4.1-.6l.6-.8c.1-.2.1-.4 0-.6l-.9-2.1c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.1 1.1-1.1 2.7s1.2 3.2 1.3 3.4c.2.2 2.3 3.6 5.7 5 .8.3 1.4.5 1.9.7.8.2 1.5.2 2.1.1.6-.1 1.8-.8 2.1-1.5.3-.7.3-1.3.2-1.5-.1-.1-.3-.2-.7-.3zM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z"
                                    }
                                    data-native-key="vendors-2723"
                                  ></path>
                                </svg>
                              </a>
                              <span
                                className={ui.className("vendors-2724", "sub mono")}
                                data-native-key="vendors-2724"
                              >
                                {ui.text("vendors-2725", "+91 98XXX XXXXX")}
                              </span>
                            </td>
                            <td
                              className={ui.className("vendors-2726", "mono")}
                              style={{ fontSize: "11.5px" }}
                              data-native-key="vendors-2726"
                            >
                              {ui.text("vendors-2727", "—")}
                            </td>
                            <td
                              className={ui.className("vendors-2728", "nowrap")}
                              data-native-key="vendors-2728"
                            >
                              {ui.text("vendors-2729", "ex-stock")}
                            </td>
                            <td data-native-key="vendors-2730">{ui.text("vendors-2731", "15 days")}</td>
                            <td
                              className={ui.className("vendors-2732", "r mono ")}
                              data-native-key="vendors-2732"
                            >
                              {ui.text("vendors-2733", "₹5,200.00")}
                              <span
                                className={ui.className("vendors-2734", "sub due-over")}
                                data-native-key="vendors-2734"
                              >
                                {ui.text("vendors-2735", "+₹100.00 · +2.0 %")}
                              </span>
                            </td>
                            <td data-native-key="vendors-2736">
                              <a
                                href={"#"}
                                data-v4doc={"1"}
                                title={"Open Q-2026-127.pdf"}
                                data-native-key="vendors-2737"
                                onClick={(event) => ui.activate("vendors-2737", event)}
                              >
                                <svg
                                  width={"16"}
                                  height={"16"}
                                  viewBox={"0 0 24 24"}
                                  fill={"none"}
                                  stroke={"currentColor"}
                                  strokeWidth={"1.8"}
                                  strokeLinecap={"round"}
                                  strokeLinejoin={"round"}
                                  data-native-key="vendors-2738"
                                >
                                  <path d={"M6 2h8l6 6v14H6z"} data-native-key="vendors-2739"></path>
                                  <path d={"M14 2v6h6M9 13h6M9 17h6"} data-native-key="vendors-2740"></path>
                                </svg>
                                {ui.text("vendors-2741", " Q-2026-127.pdf")}
                              </a>
                            </td>
                            <td
                              style={{ minWidth: "170px", fontSize: "11.5px" }}
                              data-native-key="vendors-2742"
                            >
                              {ui.text("vendors-2743", "ASA300 fire-safe, SS trim")}
                            </td>
                            <td
                              className={ui.className("vendors-2744", "nowrap")}
                              data-native-key="vendors-2744"
                            >
                              {ui.text("vendors-2745", "15-Jan-2027")}
                            </td>
                            <td data-native-key="vendors-2746">
                              <span
                                className={ui.className("vendors-2747", "pill active")}
                                data-native-key="vendors-2747"
                              >
                                {ui.text("vendors-2748", "Active")}
                              </span>
                            </td>
                            <td
                              className={ui.className("vendors-2749", "nowrap")}
                              data-native-key="vendors-2749"
                            >
                              {ui.text("vendors-2750", "Sep-2026 · ₹5,200.00")}
                            </td>
                            <td
                              className={ui.className("vendors-2751", "mono")}
                              style={{ fontSize: "11px" }}
                              data-native-key="vendors-2751"
                            >
                              {ui.text("vendors-2752", "36XXXXX…")}
                            </td>
                            <td style={{ position: "relative" }} data-native-key="vendors-2753">
                              <span
                                className={ui.className("vendors-2754", "ico v4menu-b")}
                                role={"button"}
                                tabIndex={"0"}
                                aria-haspopup={"menu"}
                                title={"More actions"}
                                data-native-key="vendors-2754"
                                onClick={(event) => ui.activate("vendors-2754", event)}
                              >
                                <svg
                                  width={"16"}
                                  height={"16"}
                                  viewBox={"0 0 24 24"}
                                  fill={"none"}
                                  stroke={"currentColor"}
                                  strokeWidth={"1.8"}
                                  strokeLinecap={"round"}
                                  strokeLinejoin={"round"}
                                  data-native-key="vendors-2755"
                                >
                                  <circle
                                    cx={"5"}
                                    cy={"12"}
                                    r={"1.6"}
                                    fill={"currentColor"}
                                    data-native-key="vendors-2756"
                                  ></circle>
                                  <circle
                                    cx={"12"}
                                    cy={"12"}
                                    r={"1.6"}
                                    fill={"currentColor"}
                                    data-native-key="vendors-2757"
                                  ></circle>
                                  <circle
                                    cx={"19"}
                                    cy={"12"}
                                    r={"1.6"}
                                    fill={"currentColor"}
                                    data-native-key="vendors-2758"
                                  ></circle>
                                </svg>
                              </span>
                            </td>
                          </tr>
                        )}
                        {ui.visible("vendors-2759") && (
                          <tr
                            className={ui.className("vendors-2759", " ")}
                            data-native-key="vendors-2759"
                            onClick={(event) => ui.activate("vendors-2759", event)}
                          >
                            <td data-native-key="vendors-2760">
                              <b data-native-key="vendors-2761">
                                {ui.text(
                                  "vendors-2762",
                                  "LOT Cylinder Manifold for 2 Nos of 425/450 Kg Cylinders with 25MM outlet",
                                )}
                              </b>
                              <span
                                className={ui.className("vendors-2763", "sub")}
                                data-native-key="vendors-2763"
                              >
                                {ui.text("vendors-2764", "Manifolds & LOT · per No.")}
                              </span>
                            </td>
                            <td data-native-key="vendors-2765">
                              {ui.text("vendors-2766", "Manifolds & LOT")}
                            </td>
                            <td data-native-key="vendors-2767">
                              <a
                                href={"#vendor-page"}
                                className={ui.className("vendors-2768", "co")}
                                style={{ textDecoration: "none" }}
                                data-v4tab={"vendor-page"}
                                title={"Opens web tab 6 · Vendor page"}
                                data-native-key="vendors-2768"
                                onClick={(event) => ui.activate("vendors-2768", event)}
                              >
                                {ui.text("vendors-2769", "Manifold fabricator (Hyderabad)")}
                              </a>
                              <span
                                className={ui.className("vendors-2770", "sub")}
                                data-native-key="vendors-2770"
                              >
                                {ui.text("vendors-2771", "ⓘ vendor page")}
                              </span>
                            </td>
                            <td data-native-key="vendors-2772">{ui.text("vendors-2773", "Jeedimetla")}</td>
                            <td data-native-key="vendors-2774">
                              {ui.text("vendors-2775", "Partner ")}
                              <a
                                className={ui.className("vendors-2776", "ico")}
                                href={"tel:+919000031224"}
                                title={"Call +91 90000 31224"}
                                data-native-key="vendors-2776"
                                onClick={(event) => ui.activate("vendors-2776", event)}
                              >
                                <svg
                                  width={"16"}
                                  height={"16"}
                                  viewBox={"0 0 24 24"}
                                  fill={"none"}
                                  stroke={"currentColor"}
                                  strokeWidth={"1.8"}
                                  strokeLinecap={"round"}
                                  strokeLinejoin={"round"}
                                  data-native-key="vendors-2777"
                                >
                                  <path
                                    d={
                                      "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.6a2 2 0 0 1-.5 2.1L8 9.7a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.8.3 1.7.5 2.6.7a2 2 0 0 1 1.7 2z"
                                    }
                                    data-native-key="vendors-2778"
                                  ></path>
                                </svg>
                              </a>
                              <a
                                className={ui.className("vendors-2779", "ico wa")}
                                href={"https://wa.me/919000031224"}
                                title={"WhatsApp +91 90000 31224"}
                                target={"_blank"}
                                rel={"noopener"}
                                data-native-key="vendors-2779"
                                onClick={(event) => ui.activate("vendors-2779", event)}
                              >
                                <svg
                                  width={"13"}
                                  height={"13"}
                                  viewBox={"0 0 24 24"}
                                  fill={"currentColor"}
                                  data-native-key="vendors-2780"
                                >
                                  <path
                                    d={
                                      "M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1l-.9 1.1c-.2.2-.3.2-.6.1-1.6-.8-2.9-2-3.9-3.7-.1-.3 0-.4.1-.6l.6-.8c.1-.2.1-.4 0-.6l-.9-2.1c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.1 1.1-1.1 2.7s1.2 3.2 1.3 3.4c.2.2 2.3 3.6 5.7 5 .8.3 1.4.5 1.9.7.8.2 1.5.2 2.1.1.6-.1 1.8-.8 2.1-1.5.3-.7.3-1.3.2-1.5-.1-.1-.3-.2-.7-.3zM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z"
                                    }
                                    data-native-key="vendors-2781"
                                  ></path>
                                </svg>
                              </a>
                              <span
                                className={ui.className("vendors-2782", "sub mono")}
                                data-native-key="vendors-2782"
                              >
                                {ui.text("vendors-2783", "+91 98XXX XXXXX")}
                              </span>
                            </td>
                            <td
                              className={ui.className("vendors-2784", "mono")}
                              style={{ fontSize: "11.5px" }}
                              data-native-key="vendors-2784"
                            >
                              {ui.text("vendors-2785", "—")}
                            </td>
                            <td
                              className={ui.className("vendors-2786", "nowrap")}
                              data-native-key="vendors-2786"
                            >
                              {ui.text("vendors-2787", "2 wks")}
                            </td>
                            <td data-native-key="vendors-2788">{ui.text("vendors-2789", "15 days")}</td>
                            <td
                              className={ui.className("vendors-2790", "r mono ")}
                              data-native-key="vendors-2790"
                            >
                              {ui.text("vendors-2791", "₹28,746.00")}
                            </td>
                            <td data-native-key="vendors-2792">
                              <a
                                href={"#"}
                                data-v4doc={"1"}
                                title={"Open Q-2026-102.pdf"}
                                data-native-key="vendors-2793"
                                onClick={(event) => ui.activate("vendors-2793", event)}
                              >
                                <svg
                                  width={"16"}
                                  height={"16"}
                                  viewBox={"0 0 24 24"}
                                  fill={"none"}
                                  stroke={"currentColor"}
                                  strokeWidth={"1.8"}
                                  strokeLinecap={"round"}
                                  strokeLinejoin={"round"}
                                  data-native-key="vendors-2794"
                                >
                                  <path d={"M6 2h8l6 6v14H6z"} data-native-key="vendors-2795"></path>
                                  <path d={"M14 2v6h6M9 13h6M9 17h6"} data-native-key="vendors-2796"></path>
                                </svg>
                                {ui.text("vendors-2797", " Q-2026-102.pdf")}
                              </a>
                            </td>
                            <td
                              style={{ minWidth: "170px", fontSize: "11.5px" }}
                              data-native-key="vendors-2798"
                            >
                              {ui.text("vendors-2799", "SCH80 seamless, hydro-tested; 2 × 425 kg")}
                            </td>
                            <td
                              className={ui.className("vendors-2800", "nowrap")}
                              data-native-key="vendors-2800"
                            >
                              {ui.text("vendors-2801", "31-Dec-2026")}
                            </td>
                            <td data-native-key="vendors-2802">
                              <span
                                className={ui.className("vendors-2803", "pill active")}
                                data-native-key="vendors-2803"
                              >
                                {ui.text("vendors-2804", "Active")}
                              </span>
                            </td>
                            <td
                              className={ui.className("vendors-2805", "nowrap")}
                              data-native-key="vendors-2805"
                            >
                              {ui.text("vendors-2806", "01-Sep-2026")}
                            </td>
                            <td
                              className={ui.className("vendors-2807", "mono")}
                              style={{ fontSize: "11px" }}
                              data-native-key="vendors-2807"
                            >
                              {ui.text("vendors-2808", "36XXXXX…")}
                            </td>
                            <td style={{ position: "relative" }} data-native-key="vendors-2809">
                              <span
                                className={ui.className("vendors-2810", "ico v4menu-b")}
                                role={"button"}
                                tabIndex={"0"}
                                aria-haspopup={"menu"}
                                title={"More actions"}
                                data-native-key="vendors-2810"
                                onClick={(event) => ui.activate("vendors-2810", event)}
                              >
                                <svg
                                  width={"16"}
                                  height={"16"}
                                  viewBox={"0 0 24 24"}
                                  fill={"none"}
                                  stroke={"currentColor"}
                                  strokeWidth={"1.8"}
                                  strokeLinecap={"round"}
                                  strokeLinejoin={"round"}
                                  data-native-key="vendors-2811"
                                >
                                  <circle
                                    cx={"5"}
                                    cy={"12"}
                                    r={"1.6"}
                                    fill={"currentColor"}
                                    data-native-key="vendors-2812"
                                  ></circle>
                                  <circle
                                    cx={"12"}
                                    cy={"12"}
                                    r={"1.6"}
                                    fill={"currentColor"}
                                    data-native-key="vendors-2813"
                                  ></circle>
                                  <circle
                                    cx={"19"}
                                    cy={"12"}
                                    r={"1.6"}
                                    fill={"currentColor"}
                                    data-native-key="vendors-2814"
                                  ></circle>
                                </svg>
                              </span>
                            </td>
                          </tr>
                        )}
                        {ui.visible("vendors-2815") && (
                          <tr
                            className={ui.className("vendors-2815", " ")}
                            data-native-key="vendors-2815"
                            onClick={(event) => ui.activate("vendors-2815", event)}
                          >
                            <td data-native-key="vendors-2816">
                              <b data-native-key="vendors-2817">
                                {ui.text(
                                  "vendors-2818",
                                  "VapoRight WBC Hot Water Bath Type LPG Vaporiser 150 Kg/hr",
                                )}
                              </b>
                              <span
                                className={ui.className("vendors-2819", "sub")}
                                data-native-key="vendors-2819"
                              >
                                {ui.text("vendors-2820", "Vaporisers · per No.")}
                              </span>
                            </td>
                            <td data-native-key="vendors-2821">{ui.text("vendors-2822", "Vaporisers")}</td>
                            <td data-native-key="vendors-2823">
                              <a
                                href={"#vendor-page"}
                                className={ui.className("vendors-2824", "co")}
                                style={{ textDecoration: "none" }}
                                data-v4tab={"vendor-page"}
                                title={"Opens web tab 6 · Vendor page"}
                                data-native-key="vendors-2824"
                                onClick={(event) => ui.activate("vendors-2824", event)}
                              >
                                {ui.text("vendors-2825", "Vaporiser OEM (forced draft)")}
                              </a>
                              <span
                                className={ui.className("vendors-2826", "sub")}
                                data-native-key="vendors-2826"
                              >
                                {ui.text("vendors-2827", "ⓘ vendor page")}
                              </span>
                            </td>
                            <td data-native-key="vendors-2828">{ui.text("vendors-2829", "Ahmedabad")}</td>
                            <td data-native-key="vendors-2830">
                              {ui.text("vendors-2831", "Proprietor ")}
                              <a
                                className={ui.className("vendors-2832", "ico")}
                                href={"tel:+919000031122"}
                                title={"Call +91 90000 31122"}
                                data-native-key="vendors-2832"
                                onClick={(event) => ui.activate("vendors-2832", event)}
                              >
                                <svg
                                  width={"16"}
                                  height={"16"}
                                  viewBox={"0 0 24 24"}
                                  fill={"none"}
                                  stroke={"currentColor"}
                                  strokeWidth={"1.8"}
                                  strokeLinecap={"round"}
                                  strokeLinejoin={"round"}
                                  data-native-key="vendors-2833"
                                >
                                  <path
                                    d={
                                      "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.6a2 2 0 0 1-.5 2.1L8 9.7a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.8.3 1.7.5 2.6.7a2 2 0 0 1 1.7 2z"
                                    }
                                    data-native-key="vendors-2834"
                                  ></path>
                                </svg>
                              </a>
                              <a
                                className={ui.className("vendors-2835", "ico wa")}
                                href={"https://wa.me/919000031122"}
                                title={"WhatsApp +91 90000 31122"}
                                target={"_blank"}
                                rel={"noopener"}
                                data-native-key="vendors-2835"
                                onClick={(event) => ui.activate("vendors-2835", event)}
                              >
                                <svg
                                  width={"13"}
                                  height={"13"}
                                  viewBox={"0 0 24 24"}
                                  fill={"currentColor"}
                                  data-native-key="vendors-2836"
                                >
                                  <path
                                    d={
                                      "M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1l-.9 1.1c-.2.2-.3.2-.6.1-1.6-.8-2.9-2-3.9-3.7-.1-.3 0-.4.1-.6l.6-.8c.1-.2.1-.4 0-.6l-.9-2.1c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.1 1.1-1.1 2.7s1.2 3.2 1.3 3.4c.2.2 2.3 3.6 5.7 5 .8.3 1.4.5 1.9.7.8.2 1.5.2 2.1.1.6-.1 1.8-.8 2.1-1.5.3-.7.3-1.3.2-1.5-.1-.1-.3-.2-.7-.3zM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z"
                                    }
                                    data-native-key="vendors-2837"
                                  ></path>
                                </svg>
                              </a>
                              <span
                                className={ui.className("vendors-2838", "sub mono")}
                                data-native-key="vendors-2838"
                              >
                                {ui.text("vendors-2839", "+91 98XXX XXXXX")}
                              </span>
                            </td>
                            <td
                              className={ui.className("vendors-2840", "mono")}
                              style={{ fontSize: "11.5px" }}
                              data-native-key="vendors-2840"
                            >
                              {ui.text("vendors-2841", "info@…")}
                            </td>
                            <td
                              className={ui.className("vendors-2842", "nowrap")}
                              data-native-key="vendors-2842"
                            >
                              {ui.text("vendors-2843", "4 wks")}
                            </td>
                            <td data-native-key="vendors-2844">{ui.text("vendors-2845", "30 days")}</td>
                            <td
                              className={ui.className("vendors-2846", "r mono ")}
                              data-native-key="vendors-2846"
                            >
                              {ui.text("vendors-2847", "₹1,84,290.00")}
                            </td>
                            <td data-native-key="vendors-2848">
                              <a
                                href={"#"}
                                data-v4doc={"1"}
                                title={"Open Q-2026-096.pdf"}
                                data-native-key="vendors-2849"
                                onClick={(event) => ui.activate("vendors-2849", event)}
                              >
                                <svg
                                  width={"16"}
                                  height={"16"}
                                  viewBox={"0 0 24 24"}
                                  fill={"none"}
                                  stroke={"currentColor"}
                                  strokeWidth={"1.8"}
                                  strokeLinecap={"round"}
                                  strokeLinejoin={"round"}
                                  data-native-key="vendors-2850"
                                >
                                  <path d={"M6 2h8l6 6v14H6z"} data-native-key="vendors-2851"></path>
                                  <path d={"M14 2v6h6M9 13h6M9 17h6"} data-native-key="vendors-2852"></path>
                                </svg>
                                {ui.text("vendors-2853", " Q-2026-096.pdf")}
                              </a>
                            </td>
                            <td
                              style={{ minWidth: "170px", fontSize: "11.5px" }}
                              data-native-key="vendors-2854"
                            >
                              {ui.text("vendors-2855", "150 kg/hr; includes solenoid shut-off")}
                            </td>
                            <td
                              className={ui.className("vendors-2856", "nowrap")}
                              data-native-key="vendors-2856"
                            >
                              {ui.text("vendors-2857", "31-Jan-2027")}
                            </td>
                            <td data-native-key="vendors-2858">
                              <span
                                className={ui.className("vendors-2859", "pill active")}
                                data-native-key="vendors-2859"
                              >
                                {ui.text("vendors-2860", "Active")}
                              </span>
                            </td>
                            <td
                              className={ui.className("vendors-2861", "nowrap")}
                              data-native-key="vendors-2861"
                            >
                              {ui.text("vendors-2862", "20-Jul-2026")}
                            </td>
                            <td
                              className={ui.className("vendors-2863", "mono")}
                              style={{ fontSize: "11px" }}
                              data-native-key="vendors-2863"
                            >
                              {ui.text("vendors-2864", "24XXXXX…")}
                            </td>
                            <td style={{ position: "relative" }} data-native-key="vendors-2865">
                              <span
                                className={ui.className("vendors-2866", "ico v4menu-b")}
                                role={"button"}
                                tabIndex={"0"}
                                aria-haspopup={"menu"}
                                title={"More actions"}
                                data-native-key="vendors-2866"
                                onClick={(event) => ui.activate("vendors-2866", event)}
                              >
                                <svg
                                  width={"16"}
                                  height={"16"}
                                  viewBox={"0 0 24 24"}
                                  fill={"none"}
                                  stroke={"currentColor"}
                                  strokeWidth={"1.8"}
                                  strokeLinecap={"round"}
                                  strokeLinejoin={"round"}
                                  data-native-key="vendors-2867"
                                >
                                  <circle
                                    cx={"5"}
                                    cy={"12"}
                                    r={"1.6"}
                                    fill={"currentColor"}
                                    data-native-key="vendors-2868"
                                  ></circle>
                                  <circle
                                    cx={"12"}
                                    cy={"12"}
                                    r={"1.6"}
                                    fill={"currentColor"}
                                    data-native-key="vendors-2869"
                                  ></circle>
                                  <circle
                                    cx={"19"}
                                    cy={"12"}
                                    r={"1.6"}
                                    fill={"currentColor"}
                                    data-native-key="vendors-2870"
                                  ></circle>
                                </svg>
                              </span>
                            </td>
                          </tr>
                        )}
                        {ui.visible("vendors-2871") && (
                          <tr
                            className={ui.className("vendors-2871", " ")}
                            data-native-key="vendors-2871"
                            onClick={(event) => ui.activate("vendors-2871", event)}
                          >
                            <td data-native-key="vendors-2872">
                              <b data-native-key="vendors-2873">
                                {ui.text("vendors-2874", "TBR FGR 16 A.C.250 burner, 500–10,000 kW")}
                              </b>
                              <span
                                className={ui.className("vendors-2875", "sub")}
                                data-native-key="vendors-2875"
                              >
                                {ui.text("vendors-2876", "Burners · per No.")}
                              </span>
                            </td>
                            <td data-native-key="vendors-2877">{ui.text("vendors-2878", "Burners")}</td>
                            <td data-native-key="vendors-2879">
                              <a
                                href={"#vendor-page"}
                                className={ui.className("vendors-2880", "co")}
                                style={{ textDecoration: "none" }}
                                data-v4tab={"vendor-page"}
                                title={"Opens web tab 6 · Vendor page"}
                                data-native-key="vendors-2880"
                                onClick={(event) => ui.activate("vendors-2880", event)}
                              >
                                {ui.text("vendors-2881", "Burner OEM – TBR")}
                              </a>
                              <span
                                className={ui.className("vendors-2882", "sub")}
                                data-native-key="vendors-2882"
                              >
                                {ui.text("vendors-2883", "ⓘ vendor page")}
                              </span>
                            </td>
                            <td data-native-key="vendors-2884">{ui.text("vendors-2885", "Pune")}</td>
                            <td data-native-key="vendors-2886">
                              {ui.text("vendors-2887", "Sales engineer ")}
                              <a
                                className={ui.className("vendors-2888", "ico")}
                                href={"tel:+919000030658"}
                                title={"Call +91 90000 30658"}
                                data-native-key="vendors-2888"
                                onClick={(event) => ui.activate("vendors-2888", event)}
                              >
                                <svg
                                  width={"16"}
                                  height={"16"}
                                  viewBox={"0 0 24 24"}
                                  fill={"none"}
                                  stroke={"currentColor"}
                                  strokeWidth={"1.8"}
                                  strokeLinecap={"round"}
                                  strokeLinejoin={"round"}
                                  data-native-key="vendors-2889"
                                >
                                  <path
                                    d={
                                      "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.6a2 2 0 0 1-.5 2.1L8 9.7a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.8.3 1.7.5 2.6.7a2 2 0 0 1 1.7 2z"
                                    }
                                    data-native-key="vendors-2890"
                                  ></path>
                                </svg>
                              </a>
                              <a
                                className={ui.className("vendors-2891", "ico wa")}
                                href={"https://wa.me/919000030658"}
                                title={"WhatsApp +91 90000 30658"}
                                target={"_blank"}
                                rel={"noopener"}
                                data-native-key="vendors-2891"
                                onClick={(event) => ui.activate("vendors-2891", event)}
                              >
                                <svg
                                  width={"13"}
                                  height={"13"}
                                  viewBox={"0 0 24 24"}
                                  fill={"currentColor"}
                                  data-native-key="vendors-2892"
                                >
                                  <path
                                    d={
                                      "M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1l-.9 1.1c-.2.2-.3.2-.6.1-1.6-.8-2.9-2-3.9-3.7-.1-.3 0-.4.1-.6l.6-.8c.1-.2.1-.4 0-.6l-.9-2.1c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.1 1.1-1.1 2.7s1.2 3.2 1.3 3.4c.2.2 2.3 3.6 5.7 5 .8.3 1.4.5 1.9.7.8.2 1.5.2 2.1.1.6-.1 1.8-.8 2.1-1.5.3-.7.3-1.3.2-1.5-.1-.1-.3-.2-.7-.3zM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z"
                                    }
                                    data-native-key="vendors-2893"
                                  ></path>
                                </svg>
                              </a>
                              <span
                                className={ui.className("vendors-2894", "sub mono")}
                                data-native-key="vendors-2894"
                              >
                                {ui.text("vendors-2895", "+91 98XXX XXXXX")}
                              </span>
                            </td>
                            <td
                              className={ui.className("vendors-2896", "mono")}
                              style={{ fontSize: "11.5px" }}
                              data-native-key="vendors-2896"
                            >
                              {ui.text("vendors-2897", "sales@…")}
                            </td>
                            <td
                              className={ui.className("vendors-2898", "nowrap")}
                              data-native-key="vendors-2898"
                            >
                              {ui.text("vendors-2899", "6–8 wks")}
                            </td>
                            <td data-native-key="vendors-2900">
                              {ui.text("vendors-2901", "50 % adv · 50 % on dispatch")}
                            </td>
                            <td
                              className={ui.className("vendors-2902", "r mono ")}
                              data-native-key="vendors-2902"
                            >
                              <span
                                className={ui.className("vendors-2903", "muted")}
                                data-native-key="vendors-2903"
                              >
                                {ui.text("vendors-2904", "on request")}
                              </span>
                            </td>
                            <td data-native-key="vendors-2905">
                              <span
                                className={ui.className("vendors-2906", "muted")}
                                data-native-key="vendors-2906"
                              >
                                {ui.text("vendors-2907", "—")}
                              </span>
                            </td>
                            <td
                              style={{ minWidth: "170px", fontSize: "11.5px" }}
                              data-native-key="vendors-2908"
                            >
                              {ui.text("vendors-2909", "Price on request per burner sizing")}
                            </td>
                            <td
                              className={ui.className("vendors-2910", "nowrap")}
                              data-native-key="vendors-2910"
                            >
                              {ui.text("vendors-2911", "—")}
                            </td>
                            <td data-native-key="vendors-2912">
                              <span
                                className={ui.className("vendors-2913", "pill active")}
                                data-native-key="vendors-2913"
                              >
                                {ui.text("vendors-2914", "Active")}
                              </span>
                            </td>
                            <td
                              className={ui.className("vendors-2915", "nowrap")}
                              data-native-key="vendors-2915"
                            >
                              {ui.text("vendors-2916", "12-Aug-2026")}
                            </td>
                            <td
                              className={ui.className("vendors-2917", "mono")}
                              style={{ fontSize: "11px" }}
                              data-native-key="vendors-2917"
                            >
                              {ui.text("vendors-2918", "27XXXXX…")}
                            </td>
                            <td style={{ position: "relative" }} data-native-key="vendors-2919">
                              <span
                                className={ui.className("vendors-2920", "ico v4menu-b")}
                                role={"button"}
                                tabIndex={"0"}
                                aria-haspopup={"menu"}
                                title={"More actions"}
                                data-native-key="vendors-2920"
                                onClick={(event) => ui.activate("vendors-2920", event)}
                              >
                                <svg
                                  width={"16"}
                                  height={"16"}
                                  viewBox={"0 0 24 24"}
                                  fill={"none"}
                                  stroke={"currentColor"}
                                  strokeWidth={"1.8"}
                                  strokeLinecap={"round"}
                                  strokeLinejoin={"round"}
                                  data-native-key="vendors-2921"
                                >
                                  <circle
                                    cx={"5"}
                                    cy={"12"}
                                    r={"1.6"}
                                    fill={"currentColor"}
                                    data-native-key="vendors-2922"
                                  ></circle>
                                  <circle
                                    cx={"12"}
                                    cy={"12"}
                                    r={"1.6"}
                                    fill={"currentColor"}
                                    data-native-key="vendors-2923"
                                  ></circle>
                                  <circle
                                    cx={"19"}
                                    cy={"12"}
                                    r={"1.6"}
                                    fill={"currentColor"}
                                    data-native-key="vendors-2924"
                                  ></circle>
                                </svg>
                              </span>
                            </td>
                          </tr>
                        )}
                        {ui.visible("vendors-2925") && (
                          <tr
                            className={ui.className("vendors-2925", " ")}
                            data-native-key="vendors-2925"
                            onClick={(event) => ui.activate("vendors-2925", event)}
                          >
                            <td data-native-key="vendors-2926">
                              <b data-native-key="vendors-2927">
                                {ui.text(
                                  "vendors-2928",
                                  "Detect Right Fixed Type Gas Detector for LPG /NG (Catalytic sensing)",
                                )}
                              </b>
                              <span
                                className={ui.className("vendors-2929", "sub")}
                                data-native-key="vendors-2929"
                              >
                                {ui.text("vendors-2930", "Detection & safety · per No.")}
                              </span>
                            </td>
                            <td data-native-key="vendors-2931">
                              {ui.text("vendors-2932", "Detection & safety")}
                            </td>
                            <td data-native-key="vendors-2933">
                              <a
                                href={"#vendor-page"}
                                className={ui.className("vendors-2934", "co")}
                                style={{ textDecoration: "none" }}
                                data-v4tab={"vendor-page"}
                                title={"Opens web tab 6 · Vendor page"}
                                data-native-key="vendors-2934"
                                onClick={(event) => ui.activate("vendors-2934", event)}
                              >
                                {ui.text("vendors-2935", "Gas detection – Detect Right")}
                              </a>
                              <span
                                className={ui.className("vendors-2936", "sub")}
                                data-native-key="vendors-2936"
                              >
                                {ui.text("vendors-2937", "ⓘ vendor page")}
                              </span>
                            </td>
                            <td data-native-key="vendors-2938">{ui.text("vendors-2939", "Bengaluru")}</td>
                            <td data-native-key="vendors-2940">
                              {ui.text("vendors-2941", "Dealer ")}
                              <a
                                className={ui.className("vendors-2942", "ico")}
                                href={"tel:+919000031107"}
                                title={"Call +91 90000 31107"}
                                data-native-key="vendors-2942"
                                onClick={(event) => ui.activate("vendors-2942", event)}
                              >
                                <svg
                                  width={"16"}
                                  height={"16"}
                                  viewBox={"0 0 24 24"}
                                  fill={"none"}
                                  stroke={"currentColor"}
                                  strokeWidth={"1.8"}
                                  strokeLinecap={"round"}
                                  strokeLinejoin={"round"}
                                  data-native-key="vendors-2943"
                                >
                                  <path
                                    d={
                                      "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.6a2 2 0 0 1-.5 2.1L8 9.7a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.8.3 1.7.5 2.6.7a2 2 0 0 1 1.7 2z"
                                    }
                                    data-native-key="vendors-2944"
                                  ></path>
                                </svg>
                              </a>
                              <a
                                className={ui.className("vendors-2945", "ico wa")}
                                href={"https://wa.me/919000031107"}
                                title={"WhatsApp +91 90000 31107"}
                                target={"_blank"}
                                rel={"noopener"}
                                data-native-key="vendors-2945"
                                onClick={(event) => ui.activate("vendors-2945", event)}
                              >
                                <svg
                                  width={"13"}
                                  height={"13"}
                                  viewBox={"0 0 24 24"}
                                  fill={"currentColor"}
                                  data-native-key="vendors-2946"
                                >
                                  <path
                                    d={
                                      "M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1l-.9 1.1c-.2.2-.3.2-.6.1-1.6-.8-2.9-2-3.9-3.7-.1-.3 0-.4.1-.6l.6-.8c.1-.2.1-.4 0-.6l-.9-2.1c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.1 1.1-1.1 2.7s1.2 3.2 1.3 3.4c.2.2 2.3 3.6 5.7 5 .8.3 1.4.5 1.9.7.8.2 1.5.2 2.1.1.6-.1 1.8-.8 2.1-1.5.3-.7.3-1.3.2-1.5-.1-.1-.3-.2-.7-.3zM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z"
                                    }
                                    data-native-key="vendors-2947"
                                  ></path>
                                </svg>
                              </a>
                              <span
                                className={ui.className("vendors-2948", "sub mono")}
                                data-native-key="vendors-2948"
                              >
                                {ui.text("vendors-2949", "+91 98XXX XXXXX")}
                              </span>
                            </td>
                            <td
                              className={ui.className("vendors-2950", "mono")}
                              style={{ fontSize: "11.5px" }}
                              data-native-key="vendors-2950"
                            >
                              {ui.text("vendors-2951", "orders@…")}
                            </td>
                            <td
                              className={ui.className("vendors-2952", "nowrap")}
                              data-native-key="vendors-2952"
                            >
                              {ui.text("vendors-2953", "3 wks")}
                            </td>
                            <td data-native-key="vendors-2954">{ui.text("vendors-2955", "Against PI")}</td>
                            <td
                              className={ui.className("vendors-2956", "r mono ")}
                              data-native-key="vendors-2956"
                            >
                              {ui.text("vendors-2957", "₹16,675.00")}
                            </td>
                            <td data-native-key="vendors-2958">
                              <a
                                href={"#"}
                                data-v4doc={"1"}
                                title={"Open Q-2026-110.pdf"}
                                data-native-key="vendors-2959"
                                onClick={(event) => ui.activate("vendors-2959", event)}
                              >
                                <svg
                                  width={"16"}
                                  height={"16"}
                                  viewBox={"0 0 24 24"}
                                  fill={"none"}
                                  stroke={"currentColor"}
                                  strokeWidth={"1.8"}
                                  strokeLinecap={"round"}
                                  strokeLinejoin={"round"}
                                  data-native-key="vendors-2960"
                                >
                                  <path d={"M6 2h8l6 6v14H6z"} data-native-key="vendors-2961"></path>
                                  <path d={"M14 2v6h6M9 13h6M9 17h6"} data-native-key="vendors-2962"></path>
                                </svg>
                                {ui.text("vendors-2963", " Q-2026-110.pdf")}
                              </a>
                            </td>
                            <td
                              style={{ minWidth: "170px", fontSize: "11.5px" }}
                              data-native-key="vendors-2964"
                            >
                              {ui.text("vendors-2965", "Catalytic LPG/NG, PESO flameproof")}
                            </td>
                            <td
                              className={ui.className("vendors-2966", "nowrap")}
                              data-native-key="vendors-2966"
                            >
                              {ui.text("vendors-2967", "31-Jan-2027")}
                            </td>
                            <td data-native-key="vendors-2968">
                              <span
                                className={ui.className("vendors-2969", "pill active")}
                                data-native-key="vendors-2969"
                              >
                                {ui.text("vendors-2970", "Active")}
                              </span>
                            </td>
                            <td
                              className={ui.className("vendors-2971", "nowrap")}
                              data-native-key="vendors-2971"
                            >
                              {ui.text("vendors-2972", "28-Aug-2026")}
                            </td>
                            <td
                              className={ui.className("vendors-2973", "mono")}
                              style={{ fontSize: "11px" }}
                              data-native-key="vendors-2973"
                            >
                              {ui.text("vendors-2974", "29XXXXX…")}
                            </td>
                            <td style={{ position: "relative" }} data-native-key="vendors-2975">
                              <span
                                className={ui.className("vendors-2976", "ico v4menu-b")}
                                role={"button"}
                                tabIndex={"0"}
                                aria-haspopup={"menu"}
                                title={"More actions"}
                                data-native-key="vendors-2976"
                                onClick={(event) => ui.activate("vendors-2976", event)}
                              >
                                <svg
                                  width={"16"}
                                  height={"16"}
                                  viewBox={"0 0 24 24"}
                                  fill={"none"}
                                  stroke={"currentColor"}
                                  strokeWidth={"1.8"}
                                  strokeLinecap={"round"}
                                  strokeLinejoin={"round"}
                                  data-native-key="vendors-2977"
                                >
                                  <circle
                                    cx={"5"}
                                    cy={"12"}
                                    r={"1.6"}
                                    fill={"currentColor"}
                                    data-native-key="vendors-2978"
                                  ></circle>
                                  <circle
                                    cx={"12"}
                                    cy={"12"}
                                    r={"1.6"}
                                    fill={"currentColor"}
                                    data-native-key="vendors-2979"
                                  ></circle>
                                  <circle
                                    cx={"19"}
                                    cy={"12"}
                                    r={"1.6"}
                                    fill={"currentColor"}
                                    data-native-key="vendors-2980"
                                  ></circle>
                                </svg>
                              </span>
                            </td>
                          </tr>
                        )}
                        {ui.visible("vendors-2981") && (
                          <tr
                            className={ui.className("vendors-2981", " ")}
                            data-native-key="vendors-2981"
                            onClick={(event) => ui.activate("vendors-2981", event)}
                          >
                            <td data-native-key="vendors-2982">
                              <b data-native-key="vendors-2983">
                                {ui.text("vendors-2984", "150 sqm LPG shed, plinth, bund (civil)")}
                              </b>
                              <span
                                className={ui.className("vendors-2985", "sub")}
                                data-native-key="vendors-2985"
                              >
                                {ui.text("vendors-2986", "Civil & fabrication · per job")}
                              </span>
                            </td>
                            <td data-native-key="vendors-2987">
                              {ui.text("vendors-2988", "Civil & fabrication")}
                            </td>
                            <td data-native-key="vendors-2989">
                              <a
                                href={"#vendor-page"}
                                className={ui.className("vendors-2990", "co")}
                                style={{ textDecoration: "none" }}
                                data-v4tab={"vendor-page"}
                                title={"Opens web tab 6 · Vendor page"}
                                data-native-key="vendors-2990"
                                onClick={(event) => ui.activate("vendors-2990", event)}
                              >
                                {ui.text("vendors-2991", "Civil & shed contractor")}
                              </a>
                              <span
                                className={ui.className("vendors-2992", "sub")}
                                data-native-key="vendors-2992"
                              >
                                {ui.text("vendors-2993", "ⓘ vendor page")}
                              </span>
                            </td>
                            <td data-native-key="vendors-2994">{ui.text("vendors-2995", "L B Nagar")}</td>
                            <td data-native-key="vendors-2996">
                              {ui.text("vendors-2997", "Owner ")}
                              <a
                                className={ui.className("vendors-2998", "ico")}
                                href={"tel:+919000030918"}
                                title={"Call +91 90000 30918"}
                                data-native-key="vendors-2998"
                                onClick={(event) => ui.activate("vendors-2998", event)}
                              >
                                <svg
                                  width={"16"}
                                  height={"16"}
                                  viewBox={"0 0 24 24"}
                                  fill={"none"}
                                  stroke={"currentColor"}
                                  strokeWidth={"1.8"}
                                  strokeLinecap={"round"}
                                  strokeLinejoin={"round"}
                                  data-native-key="vendors-2999"
                                >
                                  <path
                                    d={
                                      "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.6a2 2 0 0 1-.5 2.1L8 9.7a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.8.3 1.7.5 2.6.7a2 2 0 0 1 1.7 2z"
                                    }
                                    data-native-key="vendors-3000"
                                  ></path>
                                </svg>
                              </a>
                              <a
                                className={ui.className("vendors-3001", "ico wa")}
                                href={"https://wa.me/919000030918"}
                                title={"WhatsApp +91 90000 30918"}
                                target={"_blank"}
                                rel={"noopener"}
                                data-native-key="vendors-3001"
                                onClick={(event) => ui.activate("vendors-3001", event)}
                              >
                                <svg
                                  width={"13"}
                                  height={"13"}
                                  viewBox={"0 0 24 24"}
                                  fill={"currentColor"}
                                  data-native-key="vendors-3002"
                                >
                                  <path
                                    d={
                                      "M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1l-.9 1.1c-.2.2-.3.2-.6.1-1.6-.8-2.9-2-3.9-3.7-.1-.3 0-.4.1-.6l.6-.8c.1-.2.1-.4 0-.6l-.9-2.1c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.1 1.1-1.1 2.7s1.2 3.2 1.3 3.4c.2.2 2.3 3.6 5.7 5 .8.3 1.4.5 1.9.7.8.2 1.5.2 2.1.1.6-.1 1.8-.8 2.1-1.5.3-.7.3-1.3.2-1.5-.1-.1-.3-.2-.7-.3zM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z"
                                    }
                                    data-native-key="vendors-3003"
                                  ></path>
                                </svg>
                              </a>
                              <span
                                className={ui.className("vendors-3004", "sub mono")}
                                data-native-key="vendors-3004"
                              >
                                {ui.text("vendors-3005", "+91 98XXX XXXXX")}
                              </span>
                            </td>
                            <td
                              className={ui.className("vendors-3006", "mono")}
                              style={{ fontSize: "11.5px" }}
                              data-native-key="vendors-3006"
                            >
                              {ui.text("vendors-3007", "—")}
                            </td>
                            <td
                              className={ui.className("vendors-3008", "nowrap")}
                              data-native-key="vendors-3008"
                            >
                              {ui.text("vendors-3009", "site")}
                            </td>
                            <td data-native-key="vendors-3010">{ui.text("vendors-3011", "RA bills")}</td>
                            <td
                              className={ui.className("vendors-3012", "r mono ")}
                              data-native-key="vendors-3012"
                            >
                              <span
                                className={ui.className("vendors-3013", "muted")}
                                data-native-key="vendors-3013"
                              >
                                {ui.text("vendors-3014", "on request")}
                              </span>
                            </td>
                            <td data-native-key="vendors-3015">
                              <a
                                href={"#"}
                                data-v4doc={"1"}
                                title={"Open Estimate.pdf"}
                                data-native-key="vendors-3016"
                                onClick={(event) => ui.activate("vendors-3016", event)}
                              >
                                <svg
                                  width={"16"}
                                  height={"16"}
                                  viewBox={"0 0 24 24"}
                                  fill={"none"}
                                  stroke={"currentColor"}
                                  strokeWidth={"1.8"}
                                  strokeLinecap={"round"}
                                  strokeLinejoin={"round"}
                                  data-native-key="vendors-3017"
                                >
                                  <path d={"M6 2h8l6 6v14H6z"} data-native-key="vendors-3018"></path>
                                  <path d={"M14 2v6h6M9 13h6M9 17h6"} data-native-key="vendors-3019"></path>
                                </svg>
                                {ui.text("vendors-3020", " Estimate.pdf")}
                              </a>
                            </td>
                            <td
                              style={{ minWidth: "170px", fontSize: "11.5px" }}
                              data-native-key="vendors-3021"
                            >
                              {ui.text("vendors-3022", "Rate per sqm; RA bills")}
                            </td>
                            <td
                              className={ui.className("vendors-3023", "nowrap")}
                              data-native-key="vendors-3023"
                            >
                              {ui.text("vendors-3024", "—")}
                            </td>
                            <td data-native-key="vendors-3025">
                              <span
                                className={ui.className("vendors-3026", "pill active")}
                                data-native-key="vendors-3026"
                              >
                                {ui.text("vendors-3027", "Active")}
                              </span>
                            </td>
                            <td
                              className={ui.className("vendors-3028", "nowrap")}
                              data-native-key="vendors-3028"
                            >
                              {ui.text("vendors-3029", "10-Sep-2026")}
                            </td>
                            <td
                              className={ui.className("vendors-3030", "mono")}
                              style={{ fontSize: "11px" }}
                              data-native-key="vendors-3030"
                            >
                              {ui.text("vendors-3031", "36XXXXX…")}
                            </td>
                            <td style={{ position: "relative" }} data-native-key="vendors-3032">
                              <span
                                className={ui.className("vendors-3033", "ico v4menu-b")}
                                role={"button"}
                                tabIndex={"0"}
                                aria-haspopup={"menu"}
                                title={"More actions"}
                                data-native-key="vendors-3033"
                                onClick={(event) => ui.activate("vendors-3033", event)}
                              >
                                <svg
                                  width={"16"}
                                  height={"16"}
                                  viewBox={"0 0 24 24"}
                                  fill={"none"}
                                  stroke={"currentColor"}
                                  strokeWidth={"1.8"}
                                  strokeLinecap={"round"}
                                  strokeLinejoin={"round"}
                                  data-native-key="vendors-3034"
                                >
                                  <circle
                                    cx={"5"}
                                    cy={"12"}
                                    r={"1.6"}
                                    fill={"currentColor"}
                                    data-native-key="vendors-3035"
                                  ></circle>
                                  <circle
                                    cx={"12"}
                                    cy={"12"}
                                    r={"1.6"}
                                    fill={"currentColor"}
                                    data-native-key="vendors-3036"
                                  ></circle>
                                  <circle
                                    cx={"19"}
                                    cy={"12"}
                                    r={"1.6"}
                                    fill={"currentColor"}
                                    data-native-key="vendors-3037"
                                  ></circle>
                                </svg>
                              </span>
                            </td>
                          </tr>
                        )}
                        {ui.visible("vendors-3038") && (
                          <tr
                            className={ui.className("vendors-3038", " ")}
                            data-native-key="vendors-3038"
                            onClick={(event) => ui.activate("vendors-3038", event)}
                          >
                            <td data-native-key="vendors-3039">
                              <b data-native-key="vendors-3040">
                                {ui.text("vendors-3041", "425 kg cylinder transport, statewide")}
                              </b>
                              <span
                                className={ui.className("vendors-3042", "sub")}
                                data-native-key="vendors-3042"
                              >
                                {ui.text("vendors-3043", "Services & labour · per trip")}
                              </span>
                            </td>
                            <td data-native-key="vendors-3044">
                              {ui.text("vendors-3045", "Services & labour")}
                            </td>
                            <td data-native-key="vendors-3046">
                              <a
                                href={"#vendor-page"}
                                className={ui.className("vendors-3047", "co")}
                                style={{ textDecoration: "none" }}
                                data-v4tab={"vendor-page"}
                                title={"Opens web tab 6 · Vendor page"}
                                data-native-key="vendors-3047"
                                onClick={(event) => ui.activate("vendors-3047", event)}
                              >
                                {ui.text("vendors-3048", "Cylinder transporter")}
                              </a>
                              <span
                                className={ui.className("vendors-3049", "sub")}
                                data-native-key="vendors-3049"
                              >
                                {ui.text("vendors-3050", "ⓘ vendor page")}
                              </span>
                            </td>
                            <td data-native-key="vendors-3051">{ui.text("vendors-3052", "Hyderabad")}</td>
                            <td data-native-key="vendors-3053">
                              {ui.text("vendors-3054", "Fleet manager ")}
                              <a
                                className={ui.className("vendors-3055", "ico")}
                                href={"tel:+919000030807"}
                                title={"Call +91 90000 30807"}
                                data-native-key="vendors-3055"
                                onClick={(event) => ui.activate("vendors-3055", event)}
                              >
                                <svg
                                  width={"16"}
                                  height={"16"}
                                  viewBox={"0 0 24 24"}
                                  fill={"none"}
                                  stroke={"currentColor"}
                                  strokeWidth={"1.8"}
                                  strokeLinecap={"round"}
                                  strokeLinejoin={"round"}
                                  data-native-key="vendors-3056"
                                >
                                  <path
                                    d={
                                      "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.6a2 2 0 0 1-.5 2.1L8 9.7a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.8.3 1.7.5 2.6.7a2 2 0 0 1 1.7 2z"
                                    }
                                    data-native-key="vendors-3057"
                                  ></path>
                                </svg>
                              </a>
                              <a
                                className={ui.className("vendors-3058", "ico wa")}
                                href={"https://wa.me/919000030807"}
                                title={"WhatsApp +91 90000 30807"}
                                target={"_blank"}
                                rel={"noopener"}
                                data-native-key="vendors-3058"
                                onClick={(event) => ui.activate("vendors-3058", event)}
                              >
                                <svg
                                  width={"13"}
                                  height={"13"}
                                  viewBox={"0 0 24 24"}
                                  fill={"currentColor"}
                                  data-native-key="vendors-3059"
                                >
                                  <path
                                    d={
                                      "M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1l-.9 1.1c-.2.2-.3.2-.6.1-1.6-.8-2.9-2-3.9-3.7-.1-.3 0-.4.1-.6l.6-.8c.1-.2.1-.4 0-.6l-.9-2.1c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.1 1.1-1.1 2.7s1.2 3.2 1.3 3.4c.2.2 2.3 3.6 5.7 5 .8.3 1.4.5 1.9.7.8.2 1.5.2 2.1.1.6-.1 1.8-.8 2.1-1.5.3-.7.3-1.3.2-1.5-.1-.1-.3-.2-.7-.3zM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z"
                                    }
                                    data-native-key="vendors-3060"
                                  ></path>
                                </svg>
                              </a>
                              <span
                                className={ui.className("vendors-3061", "sub mono")}
                                data-native-key="vendors-3061"
                              >
                                {ui.text("vendors-3062", "+91 98XXX XXXXX")}
                              </span>
                            </td>
                            <td
                              className={ui.className("vendors-3063", "mono")}
                              style={{ fontSize: "11.5px" }}
                              data-native-key="vendors-3063"
                            >
                              {ui.text("vendors-3064", "—")}
                            </td>
                            <td
                              className={ui.className("vendors-3065", "nowrap")}
                              data-native-key="vendors-3065"
                            >
                              {ui.text("vendors-3066", "—")}
                            </td>
                            <td data-native-key="vendors-3067">{ui.text("vendors-3068", "—")}</td>
                            <td
                              className={ui.className("vendors-3069", "r mono ")}
                              data-native-key="vendors-3069"
                            >
                              <span
                                className={ui.className("vendors-3070", "muted")}
                                data-native-key="vendors-3070"
                              >
                                {ui.text("vendors-3071", "on request")}
                              </span>
                            </td>
                            <td data-native-key="vendors-3072">
                              <span
                                className={ui.className("vendors-3073", "muted")}
                                data-native-key="vendors-3073"
                              >
                                {ui.text("vendors-3074", "—")}
                              </span>
                            </td>
                            <td
                              style={{ minWidth: "170px", fontSize: "11.5px" }}
                              data-native-key="vendors-3075"
                            >
                              {ui.text("vendors-3076", "Blacklisted — delivery failures Jul-2026")}
                            </td>
                            <td
                              className={ui.className("vendors-3077", "nowrap")}
                              data-native-key="vendors-3077"
                            >
                              {ui.text("vendors-3078", "—")}
                            </td>
                            <td data-native-key="vendors-3079">
                              <span
                                className={ui.className("vendors-3080", "pill black")}
                                data-native-key="vendors-3080"
                              >
                                {ui.text("vendors-3081", "Blacklisted")}
                              </span>
                            </td>
                            <td
                              className={ui.className("vendors-3082", "nowrap")}
                              data-native-key="vendors-3082"
                            >
                              {ui.text("vendors-3083", "—")}
                            </td>
                            <td
                              className={ui.className("vendors-3084", "mono")}
                              style={{ fontSize: "11px" }}
                              data-native-key="vendors-3084"
                            >
                              {ui.text("vendors-3085", "36XXXXX…")}
                            </td>
                            <td style={{ position: "relative" }} data-native-key="vendors-3086">
                              <span
                                className={ui.className("vendors-3087", "ico v4menu-b")}
                                role={"button"}
                                tabIndex={"0"}
                                aria-haspopup={"menu"}
                                title={"More actions"}
                                data-native-key="vendors-3087"
                                onClick={(event) => ui.activate("vendors-3087", event)}
                              >
                                <svg
                                  width={"16"}
                                  height={"16"}
                                  viewBox={"0 0 24 24"}
                                  fill={"none"}
                                  stroke={"currentColor"}
                                  strokeWidth={"1.8"}
                                  strokeLinecap={"round"}
                                  strokeLinejoin={"round"}
                                  data-native-key="vendors-3088"
                                >
                                  <circle
                                    cx={"5"}
                                    cy={"12"}
                                    r={"1.6"}
                                    fill={"currentColor"}
                                    data-native-key="vendors-3089"
                                  ></circle>
                                  <circle
                                    cx={"12"}
                                    cy={"12"}
                                    r={"1.6"}
                                    fill={"currentColor"}
                                    data-native-key="vendors-3090"
                                  ></circle>
                                  <circle
                                    cx={"19"}
                                    cy={"12"}
                                    r={"1.6"}
                                    fill={"currentColor"}
                                    data-native-key="vendors-3091"
                                  ></circle>
                                </svg>
                              </span>
                            </td>
                          </tr>
                        )}
                        {ui.text("vendors-3092", "\n    ")}
                        {ui.visible("vendors-3093") && (
                          <tr
                            className={ui.className("vendors-3093", "v4gone")}
                            data-v7tid={"Vendor:VEN-0141"}
                            data-native-key="vendors-3093"
                            onClick={(event) => ui.activate("vendors-3093", event)}
                          >
                            <td data-native-key="vendors-3094">
                              <b data-native-key="vendors-3095">
                                {ui.text("vendors-3096", "Gas regulator 25 mm, 2-stage")}
                              </b>
                              <span
                                className={ui.className("vendors-3097", "sub")}
                                data-native-key="vendors-3097"
                              >
                                {ui.text("vendors-3098", "Regulators & valves · per No.")}
                              </span>
                            </td>
                            <td data-native-key="vendors-3099">
                              {ui.text("vendors-3100", "Regulators & valves")}
                            </td>
                            <td data-native-key="vendors-3101">
                              <a
                                href={"#vendor-page"}
                                className={ui.className("vendors-3102", "co")}
                                style={{ textDecoration: "none" }}
                                data-v4tab={"vendor-page"}
                                title={"Opens web tab 6 · Vendor page"}
                                data-native-key="vendors-3102"
                                onClick={(event) => ui.activate("vendors-3102", event)}
                              >
                                {ui.text("vendors-3103", "Shakti Gas Equipments (Pune)")}
                              </a>
                              <span
                                className={ui.className("vendors-3104", "sub")}
                                data-native-key="vendors-3104"
                              >
                                {ui.text("vendors-3105", "ⓘ vendor page")}
                              </span>
                            </td>
                            <td data-native-key="vendors-3106">{ui.text("vendors-3107", "Pune")}</td>
                            <td data-native-key="vendors-3108">
                              {ui.text("vendors-3109", "Partner ")}
                              <a
                                className={ui.className("vendors-3110", "ico")}
                                href={"tel:+919000031224"}
                                title={"Call +91 90000 31224"}
                                data-native-key="vendors-3110"
                                onClick={(event) => ui.activate("vendors-3110", event)}
                              >
                                <svg
                                  width={"16"}
                                  height={"16"}
                                  viewBox={"0 0 24 24"}
                                  fill={"none"}
                                  stroke={"currentColor"}
                                  strokeWidth={"1.8"}
                                  strokeLinecap={"round"}
                                  strokeLinejoin={"round"}
                                  data-native-key="vendors-3111"
                                >
                                  <path
                                    d={
                                      "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.6a2 2 0 0 1-.5 2.1L8 9.7a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.8.3 1.7.5 2.6.7a2 2 0 0 1 1.7 2z"
                                    }
                                    data-native-key="vendors-3112"
                                  ></path>
                                </svg>
                              </a>
                              <a
                                className={ui.className("vendors-3113", "ico wa")}
                                href={"https://wa.me/919000031224"}
                                title={"WhatsApp +91 90000 31224"}
                                target={"_blank"}
                                rel={"noopener"}
                                data-native-key="vendors-3113"
                                onClick={(event) => ui.activate("vendors-3113", event)}
                              >
                                <svg
                                  width={"13"}
                                  height={"13"}
                                  viewBox={"0 0 24 24"}
                                  fill={"currentColor"}
                                  data-native-key="vendors-3114"
                                >
                                  <path
                                    d={
                                      "M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1l-.9 1.1c-.2.2-.3.2-.6.1-1.6-.8-2.9-2-3.9-3.7-.1-.3 0-.4.1-.6l.6-.8c.1-.2.1-.4 0-.6l-.9-2.1c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.1 1.1-1.1 2.7s1.2 3.2 1.3 3.4c.2.2 2.3 3.6 5.7 5 .8.3 1.4.5 1.9.7.8.2 1.5.2 2.1.1.6-.1 1.8-.8 2.1-1.5.3-.7.3-1.3.2-1.5-.1-.1-.3-.2-.7-.3zM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z"
                                    }
                                    data-native-key="vendors-3115"
                                  ></path>
                                </svg>
                              </a>
                              <span
                                className={ui.className("vendors-3116", "sub mono")}
                                data-native-key="vendors-3116"
                              >
                                {ui.text("vendors-3117", "+91 98XXX XXXXX")}
                              </span>
                            </td>
                            <td
                              className={ui.className("vendors-3118", "mono")}
                              style={{ fontSize: "11.5px" }}
                              data-native-key="vendors-3118"
                            >
                              {ui.text("vendors-3119", "—")}
                            </td>
                            <td
                              className={ui.className("vendors-3120", "nowrap")}
                              data-native-key="vendors-3120"
                            >
                              {ui.text("vendors-3121", "2 wks")}
                            </td>
                            <td data-native-key="vendors-3122">{ui.text("vendors-3123", "15 days")}</td>
                            <td
                              className={ui.className("vendors-3124", "r mono ")}
                              data-native-key="vendors-3124"
                            >
                              {ui.text("vendors-3125", "₹4,150.00")}
                            </td>
                            <td data-native-key="vendors-3126">
                              <a
                                href={"#"}
                                data-v4doc={"1"}
                                title={"Open Q-2026-102.pdf"}
                                data-native-key="vendors-3127"
                                onClick={(event) => ui.activate("vendors-3127", event)}
                              >
                                <svg
                                  width={"16"}
                                  height={"16"}
                                  viewBox={"0 0 24 24"}
                                  fill={"none"}
                                  stroke={"currentColor"}
                                  strokeWidth={"1.8"}
                                  strokeLinecap={"round"}
                                  strokeLinejoin={"round"}
                                  data-native-key="vendors-3128"
                                >
                                  <path d={"M6 2h8l6 6v14H6z"} data-native-key="vendors-3129"></path>
                                  <path d={"M14 2v6h6M9 13h6M9 17h6"} data-native-key="vendors-3130"></path>
                                </svg>
                                {ui.text("vendors-3131", " Q-2026-096.pdf")}
                              </a>
                            </td>
                            <td
                              style={{ minWidth: "170px", fontSize: "11.5px" }}
                              data-native-key="vendors-3132"
                            >
                              {ui.text("vendors-3133", "Vendor stopped supplying Telangana")}
                            </td>
                            <td
                              className={ui.className("vendors-3134", "nowrap")}
                              data-native-key="vendors-3134"
                            >
                              {ui.text("vendors-3135", "31-Dec-2026")}
                            </td>
                            <td data-native-key="vendors-3136">
                              <span
                                className={ui.className("vendors-3137", "pill active")}
                                data-native-key="vendors-3137"
                              >
                                {ui.text("vendors-3138", "Active")}
                              </span>
                            </td>
                            <td
                              className={ui.className("vendors-3139", "nowrap")}
                              data-native-key="vendors-3139"
                            >
                              {ui.text("vendors-3140", "—")}
                            </td>
                            <td
                              className={ui.className("vendors-3141", "mono")}
                              style={{ fontSize: "11px" }}
                              data-native-key="vendors-3141"
                            >
                              {ui.text("vendors-3142", "36XXXXX…")}
                            </td>
                            <td style={{ position: "relative" }} data-native-key="vendors-3143">
                              <span
                                className={ui.className("vendors-3144", "ico v4menu-b")}
                                role={"button"}
                                tabIndex={"0"}
                                aria-haspopup={"menu"}
                                title={"More actions"}
                                data-native-key="vendors-3144"
                                onClick={(event) => ui.activate("vendors-3144", event)}
                              >
                                <svg
                                  width={"16"}
                                  height={"16"}
                                  viewBox={"0 0 24 24"}
                                  fill={"none"}
                                  stroke={"currentColor"}
                                  strokeWidth={"1.8"}
                                  strokeLinecap={"round"}
                                  strokeLinejoin={"round"}
                                  data-native-key="vendors-3145"
                                >
                                  <circle
                                    cx={"5"}
                                    cy={"12"}
                                    r={"1.6"}
                                    fill={"currentColor"}
                                    data-native-key="vendors-3146"
                                  ></circle>
                                  <circle
                                    cx={"12"}
                                    cy={"12"}
                                    r={"1.6"}
                                    fill={"currentColor"}
                                    data-native-key="vendors-3147"
                                  ></circle>
                                  <circle
                                    cx={"19"}
                                    cy={"12"}
                                    r={"1.6"}
                                    fill={"currentColor"}
                                    data-native-key="vendors-3148"
                                  ></circle>
                                </svg>
                              </span>
                            </td>
                          </tr>
                        )}
                        {ui.visible("vendors-3149") && (
                          <tr
                            className={ui.className("vendors-3149", "v4gone")}
                            data-v7tid={"Quote:Q-2026-109"}
                            data-native-key="vendors-3149"
                            onClick={(event) => ui.activate("vendors-3149", event)}
                          >
                            <td data-native-key="vendors-3150">
                              <b data-native-key="vendors-3151">
                                {ui.text("vendors-3152", "Gas filter Madas FM060000-D20 (DN20, 6 bar)")}
                              </b>
                              <span
                                className={ui.className("vendors-3153", "sub")}
                                data-native-key="vendors-3153"
                              >
                                {ui.text("vendors-3154", "Filters & strainers · per No.")}
                              </span>
                            </td>
                            <td data-native-key="vendors-3155">
                              {ui.text("vendors-3156", "Filters & strainers")}
                            </td>
                            <td data-native-key="vendors-3157">
                              <a
                                href={"#vendor-page"}
                                className={ui.className("vendors-3158", "co")}
                                style={{ textDecoration: "none" }}
                                data-v4tab={"vendor-page"}
                                title={"Opens web tab 6 · Vendor page"}
                                data-native-key="vendors-3158"
                                onClick={(event) => ui.activate("vendors-3158", event)}
                              >
                                {ui.text("vendors-3159", "Pipeline & fittings dealer (Hyderabad)")}
                              </a>
                              <span
                                className={ui.className("vendors-3160", "sub")}
                                data-native-key="vendors-3160"
                              >
                                {ui.text("vendors-3161", "ⓘ vendor page")}
                              </span>
                            </td>
                            <td data-native-key="vendors-3162">{ui.text("vendors-3163", "Cherlapally")}</td>
                            <td data-native-key="vendors-3164">
                              {ui.text("vendors-3165", "Partner ")}
                              <a
                                className={ui.className("vendors-3166", "ico")}
                                href={"tel:+919000031224"}
                                title={"Call +91 90000 31224"}
                                data-native-key="vendors-3166"
                                onClick={(event) => ui.activate("vendors-3166", event)}
                              >
                                <svg
                                  width={"16"}
                                  height={"16"}
                                  viewBox={"0 0 24 24"}
                                  fill={"none"}
                                  stroke={"currentColor"}
                                  strokeWidth={"1.8"}
                                  strokeLinecap={"round"}
                                  strokeLinejoin={"round"}
                                  data-native-key="vendors-3167"
                                >
                                  <path
                                    d={
                                      "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.6a2 2 0 0 1-.5 2.1L8 9.7a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.8.3 1.7.5 2.6.7a2 2 0 0 1 1.7 2z"
                                    }
                                    data-native-key="vendors-3168"
                                  ></path>
                                </svg>
                              </a>
                              <a
                                className={ui.className("vendors-3169", "ico wa")}
                                href={"https://wa.me/919000031224"}
                                title={"WhatsApp +91 90000 31224"}
                                target={"_blank"}
                                rel={"noopener"}
                                data-native-key="vendors-3169"
                                onClick={(event) => ui.activate("vendors-3169", event)}
                              >
                                <svg
                                  width={"13"}
                                  height={"13"}
                                  viewBox={"0 0 24 24"}
                                  fill={"currentColor"}
                                  data-native-key="vendors-3170"
                                >
                                  <path
                                    d={
                                      "M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1l-.9 1.1c-.2.2-.3.2-.6.1-1.6-.8-2.9-2-3.9-3.7-.1-.3 0-.4.1-.6l.6-.8c.1-.2.1-.4 0-.6l-.9-2.1c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.1 1.1-1.1 2.7s1.2 3.2 1.3 3.4c.2.2 2.3 3.6 5.7 5 .8.3 1.4.5 1.9.7.8.2 1.5.2 2.1.1.6-.1 1.8-.8 2.1-1.5.3-.7.3-1.3.2-1.5-.1-.1-.3-.2-.7-.3zM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z"
                                    }
                                    data-native-key="vendors-3171"
                                  ></path>
                                </svg>
                              </a>
                              <span
                                className={ui.className("vendors-3172", "sub mono")}
                                data-native-key="vendors-3172"
                              >
                                {ui.text("vendors-3173", "+91 98XXX XXXXX")}
                              </span>
                            </td>
                            <td
                              className={ui.className("vendors-3174", "mono")}
                              style={{ fontSize: "11.5px" }}
                              data-native-key="vendors-3174"
                            >
                              {ui.text("vendors-3175", "—")}
                            </td>
                            <td
                              className={ui.className("vendors-3176", "nowrap")}
                              data-native-key="vendors-3176"
                            >
                              {ui.text("vendors-3177", "2 wks")}
                            </td>
                            <td data-native-key="vendors-3178">{ui.text("vendors-3179", "15 days")}</td>
                            <td
                              className={ui.className("vendors-3180", "r mono ")}
                              data-native-key="vendors-3180"
                            >
                              {ui.text("vendors-3181", "₹3,520.00")}
                            </td>
                            <td data-native-key="vendors-3182">
                              <a
                                href={"#"}
                                data-v4doc={"1"}
                                title={"Open Q-2026-102.pdf"}
                                data-native-key="vendors-3183"
                                onClick={(event) => ui.activate("vendors-3183", event)}
                              >
                                <svg
                                  width={"16"}
                                  height={"16"}
                                  viewBox={"0 0 24 24"}
                                  fill={"none"}
                                  stroke={"currentColor"}
                                  strokeWidth={"1.8"}
                                  strokeLinecap={"round"}
                                  strokeLinejoin={"round"}
                                  data-native-key="vendors-3184"
                                >
                                  <path d={"M6 2h8l6 6v14H6z"} data-native-key="vendors-3185"></path>
                                  <path d={"M14 2v6h6M9 13h6M9 17h6"} data-native-key="vendors-3186"></path>
                                </svg>
                                {ui.text("vendors-3187", " Q-2026-109.pdf")}
                              </a>
                            </td>
                            <td
                              style={{ minWidth: "170px", fontSize: "11.5px" }}
                              data-native-key="vendors-3188"
                            >
                              {ui.text("vendors-3189", "Old price — superseded")}
                            </td>
                            <td
                              className={ui.className("vendors-3190", "nowrap")}
                              data-native-key="vendors-3190"
                            >
                              {ui.text("vendors-3191", "31-Dec-2026")}
                            </td>
                            <td data-native-key="vendors-3192">
                              <span
                                className={ui.className("vendors-3193", "pill active")}
                                data-native-key="vendors-3193"
                              >
                                {ui.text("vendors-3194", "Active")}
                              </span>
                            </td>
                            <td
                              className={ui.className("vendors-3195", "nowrap")}
                              data-native-key="vendors-3195"
                            >
                              {ui.text("vendors-3196", "—")}
                            </td>
                            <td
                              className={ui.className("vendors-3197", "mono")}
                              style={{ fontSize: "11px" }}
                              data-native-key="vendors-3197"
                            >
                              {ui.text("vendors-3198", "36XXXXX…")}
                            </td>
                            <td style={{ position: "relative" }} data-native-key="vendors-3199">
                              <span
                                className={ui.className("vendors-3200", "ico v4menu-b")}
                                role={"button"}
                                tabIndex={"0"}
                                aria-haspopup={"menu"}
                                title={"More actions"}
                                data-native-key="vendors-3200"
                                onClick={(event) => ui.activate("vendors-3200", event)}
                              >
                                <svg
                                  width={"16"}
                                  height={"16"}
                                  viewBox={"0 0 24 24"}
                                  fill={"none"}
                                  stroke={"currentColor"}
                                  strokeWidth={"1.8"}
                                  strokeLinecap={"round"}
                                  strokeLinejoin={"round"}
                                  data-native-key="vendors-3201"
                                >
                                  <circle
                                    cx={"5"}
                                    cy={"12"}
                                    r={"1.6"}
                                    fill={"currentColor"}
                                    data-native-key="vendors-3202"
                                  ></circle>
                                  <circle
                                    cx={"12"}
                                    cy={"12"}
                                    r={"1.6"}
                                    fill={"currentColor"}
                                    data-native-key="vendors-3203"
                                  ></circle>
                                  <circle
                                    cx={"19"}
                                    cy={"12"}
                                    r={"1.6"}
                                    fill={"currentColor"}
                                    data-native-key="vendors-3204"
                                  ></circle>
                                </svg>
                              </span>
                            </td>
                          </tr>
                        )}
                      </>,
                    )}
                  </tbody>
                </table>
              </div>
              {ui.text("vendors-3205", "\n  ")}
              <div className={ui.className("vendors-3206", "note")} data-native-key="vendors-3206">
                {ui.text(
                  "vendors-3207",
                  "One line per item. A vendor is plain text on the line. When a second vendor is added for the same item, the item gets a ",
                )}
                <b data-native-key="vendors-3208">{ui.text("vendors-3209", "vendors dropdown")}</b>
                {ui.text(
                  "vendors-3210",
                  " on its line; opening it shows each vendor's line for comparison, sorted by price, with L1 marked and the difference on the others.",
                )}
              </div>
              {ui.text("vendors-3211", "\n")}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
