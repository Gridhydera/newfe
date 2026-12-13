// Native JSX migrated from the supplied Grid design. No HTML parser or runtime scripts.
export default function MastersScreen({ ui }) {
  return (
    <div className="native-document native-outer" data-native-screen="masters">
      <section
        className={ui.className("masters-1", "mockup-section active")}
        id={"masters"}
        data-native-key="masters-1"
      >
        <div className={ui.className("masters-2", "app-shell")} data-native-key="masters-2">
          <aside className={ui.className("masters-3", "app-side")} data-native-key="masters-3">
            {ui.text("masters-4", "\n  ")}
            <a
              className={ui.className("masters-5", "brand")}
              href={"#overview"}
              title={"Back to the overview"}
              data-native-key="masters-5"
              onClick={(event) => ui.activate("masters-5", event)}
            >
              <span
                className={ui.className("masters-6", "brand-logo")}
                role={"img"}
                aria-label={"Clear Energy"}
                data-native-key="masters-6"
                onClick={(event) => ui.activate("masters-6", event)}
              ></span>
            </a>
            {ui.text("masters-7", "\n  ")}
            <nav className={ui.className("masters-8", "app-nav")} data-native-key="masters-8">
              {ui.text("masters-9", "\n    ")}
              <div className={ui.className("masters-10", "nav-group")} data-native-key="masters-10">
                <a
                  className={ui.className("masters-11", "nav-item")}
                  href={"#today"}
                  data-v4tab={"today"}
                  title={"Opens web tab 21 · Today"}
                  data-native-key="masters-11"
                  onClick={(event) => ui.activate("masters-11", event)}
                >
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
                    data-native-key="masters-12"
                  >
                    <circle cx={"12"} cy={"12"} r={"10"} data-native-key="masters-13"></circle>
                    <path d={"M12 6v6l4 2"} data-native-key="masters-14"></path>
                  </svg>
                  {ui.text("masters-15", "Today ")}
                  <span
                    className={ui.className("masters-16", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="masters-16"
                  >
                    {ui.text("masters-17", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("masters-18", "nav-item")}
                  href={"#dashboard"}
                  data-v4tab={"dashboard"}
                  title={"Opens web tab 22 · Dashboard"}
                  data-native-key="masters-18"
                  onClick={(event) => ui.activate("masters-18", event)}
                >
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
                    data-native-key="masters-19"
                  >
                    <rect x={"3"} y={"3"} width={"7"} height={"7"} data-native-key="masters-20"></rect>
                    <rect x={"14"} y={"3"} width={"7"} height={"7"} data-native-key="masters-21"></rect>
                    <rect x={"3"} y={"14"} width={"7"} height={"7"} data-native-key="masters-22"></rect>
                    <rect x={"14"} y={"14"} width={"7"} height={"7"} data-native-key="masters-23"></rect>
                  </svg>
                  {ui.text("masters-24", "Dashboard ")}
                  <span
                    className={ui.className("masters-25", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="masters-25"
                  >
                    {ui.text("masters-26", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("masters-27", "nav-item")}
                  href={"#task-filters"}
                  data-v4tab={"task-filters"}
                  title={"Opens web tab 15 · Task filters"}
                  data-native-key="masters-27"
                  onClick={(event) => ui.activate("masters-27", event)}
                >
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
                    data-native-key="masters-28"
                  >
                    <rect
                      x={"3"}
                      y={"3"}
                      width={"18"}
                      height={"18"}
                      rx={"2"}
                      data-native-key="masters-29"
                    ></rect>
                    <path d={"M9 11l2 2 4-4"} data-native-key="masters-30"></path>
                  </svg>
                  {ui.text("masters-31", "Tasks")}
                  <span
                    className={ui.className("masters-32", "cnt")}
                    data-v6cnt={"task-filters"}
                    data-native-key="masters-32"
                    onClick={(event) => ui.activate("masters-32", event)}
                  >
                    {ui.text("masters-33", "11")}
                  </span>
                </a>
                <a
                  className={ui.className("masters-34", "nav-item")}
                  href={"#leads"}
                  data-v4tab={"leads"}
                  title={"Opens web tab 1 · Leads grid"}
                  data-native-key="masters-34"
                  onClick={(event) => ui.activate("masters-34", event)}
                >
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
                    data-native-key="masters-35"
                  >
                    <path d={"M3 3v18h18M7 14l4-4 4 4 5-5"} data-native-key="masters-36"></path>
                  </svg>
                  {ui.text("masters-37", "Leads")}
                  <span
                    className={ui.className("masters-38", "cnt")}
                    data-v6cnt={"leads"}
                    data-native-key="masters-38"
                    onClick={(event) => ui.activate("masters-38", event)}
                  >
                    {ui.text("masters-39", "26")}
                  </span>
                </a>
                <a
                  className={ui.className("masters-40", "nav-item")}
                  href={"#vendors"}
                  data-v4tab={"vendors"}
                  title={"Opens web tab 4 · Vendors"}
                  data-native-key="masters-40"
                  onClick={(event) => ui.activate("masters-40", event)}
                >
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
                    data-native-key="masters-41"
                  >
                    <path d={"M3 7h11v8H3zM14 10h4l3 3v2h-7z"} data-native-key="masters-42"></path>
                    <circle cx={"7"} cy={"17"} r={"2"} data-native-key="masters-43"></circle>
                    <circle cx={"17"} cy={"17"} r={"2"} data-native-key="masters-44"></circle>
                  </svg>
                  {ui.text("masters-45", "Vendors")}
                  <span
                    className={ui.className("masters-46", "cnt")}
                    data-v6cnt={"vendors"}
                    data-native-key="masters-46"
                    onClick={(event) => ui.activate("masters-46", event)}
                  >
                    {ui.text("masters-47", "11")}
                  </span>
                </a>
                <a
                  className={ui.className("masters-48", "nav-item")}
                  href={"#inventory"}
                  data-v4tab={"inventory"}
                  title={"Opens web tab 24 · Inventory"}
                  data-native-key="masters-48"
                  onClick={(event) => ui.activate("masters-48", event)}
                >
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
                    data-native-key="masters-49"
                  >
                    <path d={"M21 8l-9-5-9 5v8l9 5 9-5z"} data-native-key="masters-50"></path>
                    <path d={"M3 8l9 5 9-5M12 13v8"} data-native-key="masters-51"></path>
                  </svg>
                  {ui.text("masters-52", "Inventory ")}
                  <span
                    className={ui.className("masters-53", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="masters-53"
                  >
                    {ui.text("masters-54", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("masters-55", "nav-item")}
                  href={"#people"}
                  data-v4tab={"people"}
                  title={"Opens web tab 23 · People"}
                  data-native-key="masters-55"
                  onClick={(event) => ui.activate("masters-55", event)}
                >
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
                    data-native-key="masters-56"
                  >
                    <circle cx={"9"} cy={"7"} r={"4"} data-native-key="masters-57"></circle>
                    <path d={"M2 21v-2a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v2"} data-native-key="masters-58"></path>
                  </svg>
                  {ui.text("masters-59", "People ")}
                  <span
                    className={ui.className("masters-60", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="masters-60"
                  >
                    {ui.text("masters-61", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("masters-62", "nav-item")}
                  href={"#leave-appeals"}
                  data-v4tab={"leave-appeals"}
                  title={"Opens web tab 18 · Leave appeals"}
                  data-native-key="masters-62"
                  onClick={(event) => ui.activate("masters-62", event)}
                >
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
                    data-native-key="masters-63"
                  >
                    <rect
                      x={"3"}
                      y={"5"}
                      width={"18"}
                      height={"16"}
                      rx={"2"}
                      data-native-key="masters-64"
                    ></rect>
                    <path d={"M3 10h18M8 3v4M16 3v4M9 15l2 2 4-4"} data-native-key="masters-65"></path>
                  </svg>
                  {ui.text("masters-66", "Leave ")}
                  <span
                    className={ui.className("masters-67", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="masters-67"
                  >
                    {ui.text("masters-68", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("masters-69", "nav-item")}
                  href={"#field-activity"}
                  data-v4tab={"field-activity"}
                  title={"Opens tab 13 · Field Activity"}
                  data-native-key="masters-69"
                  onClick={(event) => ui.activate("masters-69", event)}
                >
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
                    data-native-key="masters-70"
                  >
                    <circle cx={"12"} cy={"10"} r={"3"} data-native-key="masters-71"></circle>
                    <path
                      d={"M12 2a8 8 0 0 0-8 8c0 6 8 12 8 12s8-6 8-12a8 8 0 0 0-8-8z"}
                      data-native-key="masters-72"
                    ></path>
                  </svg>
                  {ui.text("masters-73", "Field Activity")}
                </a>
                <a
                  className={ui.className("masters-74", "nav-item")}
                  href={"#announcements"}
                  data-v4tab={"announcements"}
                  title={"Opens web tab 19 · Announcements"}
                  data-native-key="masters-74"
                  onClick={(event) => ui.activate("masters-74", event)}
                >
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
                    data-native-key="masters-75"
                  >
                    <path
                      d={
                        "M3 11v2a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1zM15 8.5a5 5 0 0 1 0 7M18 6a8.5 8.5 0 0 1 0 12"
                      }
                      data-native-key="masters-76"
                    ></path>
                  </svg>
                  {ui.text("masters-77", "Announcements ")}
                  <span
                    className={ui.className("masters-78", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="masters-78"
                  >
                    {ui.text("masters-79", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("masters-80", "nav-item")}
                  href={"#reports"}
                  data-v4tab={"reports"}
                  title={"Opens web tab 10 · Reports & analytics"}
                  data-native-key="masters-80"
                  onClick={(event) => ui.activate("masters-80", event)}
                >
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
                    data-native-key="masters-81"
                  >
                    <path d={"M3 3v18h18"} data-native-key="masters-82"></path>
                    <rect x={"7"} y={"13"} width={"3"} height={"5"} data-native-key="masters-83"></rect>
                    <rect x={"12"} y={"9"} width={"3"} height={"9"} data-native-key="masters-84"></rect>
                    <rect x={"17"} y={"6"} width={"3"} height={"12"} data-native-key="masters-85"></rect>
                  </svg>
                  {ui.text("masters-86", "Reports")}
                </a>
              </div>
              {ui.text("masters-87", "\n    ")}
              <div className={ui.className("masters-88", "nav-group")} data-native-key="masters-88">
                <h6 data-native-key="masters-89">{ui.text("masters-90", "Admin")}</h6>
                <a
                  className={ui.className("masters-91", "nav-item active")}
                  href={"#priority"}
                  data-v4tab={"priority"}
                  title={"Opens web tab 9 · Priority parameters"}
                  data-native-key="masters-91"
                  onClick={(event) => ui.activate("masters-91", event)}
                >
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
                    data-native-key="masters-92"
                  >
                    <path
                      d={"M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"}
                      data-native-key="masters-93"
                    ></path>
                  </svg>
                  {ui.text("masters-94", "Priority parameters")}
                </a>
                <a
                  className={ui.className("masters-95", "nav-item")}
                  href={"#masters"}
                  data-v4tab={"masters"}
                  title={"Opens web tab 11 · Masters"}
                  data-native-key="masters-95"
                  onClick={(event) => ui.activate("masters-95", event)}
                >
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
                    data-native-key="masters-96"
                  >
                    <ellipse cx={"12"} cy={"5"} rx={"8"} ry={"3"} data-native-key="masters-97"></ellipse>
                    <path
                      d={"M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"}
                      data-native-key="masters-98"
                    ></path>
                  </svg>
                  {ui.text("masters-99", "Masters")}
                  <span
                    className={ui.className("masters-100", "cnt v10cnt")}
                    title={"2 new items waiting for approval"}
                    data-native-key="masters-100"
                  >
                    {ui.text("masters-101", "2")}
                  </span>
                </a>
                <a
                  className={ui.className("masters-102", "nav-item")}
                  href={"#reporting-timings"}
                  data-v4tab={"reporting-timings:roles"}
                  title={"Opens web tab 20 · Settings › Roles & permissions"}
                  data-native-key="masters-102"
                  onClick={(event) => ui.activate("masters-102", event)}
                >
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
                    data-native-key="masters-103"
                  >
                    <path
                      d={"M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"}
                      data-native-key="masters-104"
                    ></path>
                    <path d={"M9 12l2 2 4-4"} data-native-key="masters-105"></path>
                  </svg>
                  {ui.text("masters-106", "Users & permissions")}
                </a>
                <a
                  className={ui.className("masters-107", "nav-item")}
                  href={"#reporting-timings"}
                  data-v4tab={"reporting-timings:offices"}
                  title={"Opens web tab 20 · Settings › Offices"}
                  data-native-key="masters-107"
                  onClick={(event) => ui.activate("masters-107", event)}
                >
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
                    data-native-key="masters-108"
                  >
                    <path
                      d={"M4 21V5l8-3v19M12 8h8v13M2 21h20M8 9h.01M8 13h.01M8 17h.01M16 12h.01M16 16h.01"}
                      data-native-key="masters-109"
                    ></path>
                  </svg>
                  {ui.text("masters-110", "Offices")}
                </a>
                <a
                  className={ui.className("masters-111", "nav-item")}
                  href={"#system-activity"}
                  data-v4tab={"system-activity"}
                  title={"Opens web tab 14 · System Activity"}
                  data-native-key="masters-111"
                  onClick={(event) => ui.activate("masters-111", event)}
                >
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
                    data-native-key="masters-112"
                  >
                    <path d={"M3 12h4l3-8 4 16 3-8h4"} data-native-key="masters-113"></path>
                  </svg>
                  {ui.text("masters-114", "System activity ")}
                  <span
                    className={ui.className("masters-115", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="masters-115"
                  >
                    {ui.text("masters-116", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("masters-117", "nav-item")}
                  href={"#reporting-timings"}
                  data-v4tab={"reporting-timings:timings"}
                  title={"Opens web tab 20 · Settings › Reporting timings"}
                  data-native-key="masters-117"
                  onClick={(event) => ui.activate("masters-117", event)}
                >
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
                    data-native-key="masters-118"
                  >
                    <circle cx={"12"} cy={"13"} r={"8"} data-native-key="masters-119"></circle>
                    <path d={"M12 9v4l2 2M10 2h4"} data-native-key="masters-120"></path>
                  </svg>
                  {ui.text("masters-121", "Reporting timings ")}
                  <span
                    className={ui.className("masters-122", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="masters-122"
                  >
                    {ui.text("masters-123", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("masters-124", "nav-item")}
                  href={"#reporting-timings"}
                  data-v4tab={"reporting-timings:general"}
                  title={"Opens web tab 20 · Settings › General"}
                  data-native-key="masters-124"
                  onClick={(event) => ui.activate("masters-124", event)}
                >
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
                    data-native-key="masters-125"
                  >
                    <circle cx={"12"} cy={"12"} r={"3"} data-native-key="masters-126"></circle>
                    <path
                      d={
                        "M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1 7 17M17 7l2.1-2.1"
                      }
                      data-native-key="masters-127"
                    ></path>
                  </svg>
                  {ui.text("masters-128", "Settings")}
                </a>
                <a
                  className={ui.className("masters-129", "nav-item")}
                  href={"#task-filters"}
                  data-v4tab={"task-filters:trash"}
                  title={"Opens web tab 15 · Admin › Trash"}
                  data-native-key="masters-129"
                  onClick={(event) => ui.activate("masters-129", event)}
                >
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
                    data-native-key="masters-130"
                  >
                    <path
                      d={"M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14M10 11v6M14 11v6"}
                      data-native-key="masters-131"
                    ></path>
                  </svg>
                  {ui.text("masters-132", "Trash ")}
                  <span
                    className={ui.className("masters-133", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="masters-133"
                  >
                    {ui.text("masters-134", "new")}
                  </span>
                </a>
              </div>
              {ui.text("masters-135", "\n  ")}
            </nav>
            {ui.text("masters-136", "\n  ")}
            <div
              className={ui.className("masters-137", "side-foot v5me")}
              role={"button"}
              tabIndex={"0"}
              aria-haspopup={"menu"}
              title={"Account · profile, help, sign out"}
              data-native-key="masters-137"
              onClick={(event) => ui.account(event)}
            >
              <div className={ui.className("masters-138", "avatar")} data-native-key="masters-138">
                {ui.identity("initials")}
              </div>
              <div data-native-key="masters-140">
                <div className={ui.className("masters-141", "ws-name")} data-native-key="masters-141">
                  {ui.identity("name")}
                </div>
                <div className={ui.className("masters-143", "ws-meta")} data-native-key="masters-143">
                  {ui.identity("meta")}
                </div>
              </div>
            </div>
            {ui.text("masters-145", "\n")}
          </aside>
          <div className={ui.className("masters-146", "app-main")} data-native-key="masters-146">
            <div className={ui.className("masters-147", "topbar")} data-native-key="masters-147">
              <div data-native-key="masters-148">
                <div className={ui.className("masters-149", "crumb")} data-native-key="masters-149">
                  <a
                    href={"#priority"}
                    className={ui.className("masters-150", "v7cl")}
                    data-native-key="masters-150"
                    onClick={(event) => ui.activate("masters-150", event)}
                  >
                    {ui.text("masters-151", "Admin")}
                  </a>
                  {ui.text("masters-152", " ")}
                  <i className={ui.className("masters-153", "v7cs")} data-native-key="masters-153">
                    {ui.text("masters-154", "›")}
                  </i>
                  {ui.text("masters-155", " ")}
                  <a
                    href={"#masters"}
                    className={ui.className("masters-156", "v7cl")}
                    data-native-key="masters-156"
                    onClick={(event) => ui.activate("masters-156", event)}
                  >
                    {ui.text("masters-157", "Masters")}
                  </a>
                  {ui.text("masters-158", " ")}
                  <i className={ui.className("masters-159", "v7cs")} data-native-key="masters-159">
                    {ui.text("masters-160", "›")}
                  </i>
                  {ui.text("masters-161", " ")}
                  <b data-native-key="masters-162">
                    {ui.text("masters-163", "Plant types · Equipment · Fuels")}
                  </b>
                </div>
                <h1 data-native-key="masters-164">{ui.heading("masters-165", "Masters")}</h1>
              </div>
              <span
                className={ui.className("masters-166", "badge cr")}
                style={{ marginLeft: "12px" }}
                data-native-key="masters-166"
              >
                {ui.text("masters-167", "Seed data")}
              </span>
              <div
                className={ui.className("masters-168", "cmdk")}
                role={"button"}
                tabIndex={"0"}
                title={"Search · ⌘K"}
                data-native-key="masters-168"
                onClick={(event) => ui.activate("masters-168", event)}
              >
                <svg
                  width={"16"}
                  height={"16"}
                  viewBox={"0 0 24 24"}
                  fill={"none"}
                  stroke={"currentColor"}
                  strokeWidth={"1.8"}
                  strokeLinecap={"round"}
                  strokeLinejoin={"round"}
                  data-native-key="masters-169"
                >
                  <circle cx={"11"} cy={"11"} r={"7"} data-native-key="masters-170"></circle>
                  <path d={"M20 20l-3.5-3.5"} data-native-key="masters-171"></path>
                </svg>
                {ui.text("masters-172", " Search leads, tasks, vendors… ")}
                <kbd data-native-key="masters-173">{ui.text("masters-174", "⌘K")}</kbd>
              </div>
            </div>
            {ui.text("masters-175", "\n")}
            <div className={ui.className("masters-176", "content")} data-native-key="masters-176">
              <div
                className={ui.className("masters-177", "card v10q-card v11box")}
                id={"v10approvals"}
                data-native-key="masters-177"
              >
                <h3
                  className={ui.className("masters-178", "v11h")}
                  aria-expanded={"true"}
                  tabIndex={"0"}
                  data-native-key="masters-178"
                  onClick={(event) => ui.fold("masters-178", event)}
                >
                  {ui.text("masters-179", "New item approvals ")}
                  <small data-native-key="masters-180">
                    {ui.text("masters-181", "2 waiting · reviewing as Rajender Reddy · Admin")}
                  </small>
                  <span className={ui.className("masters-182", "v10h-r")} data-native-key="masters-182">
                    <button
                      type={"button"}
                      className={ui.className("masters-183", "btn sm v10admnew")}
                      data-native-key="masters-183"
                      onClick={(event) => ui.activate("masters-183", event)}
                    >
                      {ui.text("masters-184", "+ Create item (goes live now)")}
                    </button>
                  </span>
                  <button
                    type={"button"}
                    className={ui.className("masters-185", "v11chev")}
                    aria-label={"Fold or open this box"}
                    tabIndex={"-1"}
                    data-native-key="masters-185"
                    onClick={(event) => ui.activate("masters-185", event)}
                  ></button>
                </h3>
                <p className={ui.className("masters-186", "muted v10lead")} data-native-key="masters-186">
                  {ui.text(
                    "masters-187",
                    "Items submitted from Items & Services or while creating a quotation. Review, edit if needed, then approve — the item joins the master for everyone — or reject with a reason the submitter sees.",
                  )}
                </p>
                <div
                  className={ui.className("masters-188", "tablewrap")}
                  style={{ border: "0" }}
                  data-native-key="masters-188"
                >
                  <table className={ui.className("masters-189", "v10t")} data-native-key="masters-189">
                    <thead data-native-key="masters-190">
                      <tr
                        data-native-key="masters-191"
                        onClick={(event) => ui.activate("masters-191", event)}
                      >
                        <th
                          className={ui.className("masters-192", "gs-h")}
                          tabIndex={"0"}
                          title={"Sort by Item"}
                          aria-sort={"none"}
                          data-native-key="masters-192"
                          onClick={(event) => ui.activate("masters-192", event)}
                        >
                          {ui.text("masters-193", "Item")}
                        </th>
                        <th
                          className={ui.className("masters-194", "gs-h")}
                          tabIndex={"0"}
                          title={"Sort by Category › sub-category"}
                          aria-sort={"none"}
                          data-native-key="masters-194"
                          onClick={(event) => ui.activate("masters-194", event)}
                        >
                          {ui.text("masters-195", "Category › sub-category")}
                        </th>
                        <th
                          className={ui.className("masters-196", "r gs-h")}
                          tabIndex={"0"}
                          title={"Sort by Cost"}
                          aria-sort={"none"}
                          data-native-key="masters-196"
                          onClick={(event) => ui.activate("masters-196", event)}
                        >
                          {ui.text("masters-197", "Cost")}
                        </th>
                        <th
                          className={ui.className("masters-198", "r gs-h")}
                          tabIndex={"0"}
                          title={"Sort by Selling"}
                          aria-sort={"none"}
                          data-native-key="masters-198"
                          onClick={(event) => ui.activate("masters-198", event)}
                        >
                          {ui.text("masters-199", "Selling")}
                        </th>
                        <th
                          className={ui.className("masters-200", "gs-h")}
                          tabIndex={"0"}
                          title={"Sort by Tax · unit"}
                          aria-sort={"none"}
                          data-native-key="masters-200"
                          onClick={(event) => ui.activate("masters-200", event)}
                        >
                          {ui.text("masters-201", "Tax · unit")}
                        </th>
                        <th
                          className={ui.className("masters-202", "gs-h")}
                          tabIndex={"0"}
                          title={"Sort by Submitted"}
                          aria-sort={"none"}
                          data-native-key="masters-202"
                          onClick={(event) => ui.activate("masters-202", event)}
                        >
                          {ui.text("masters-203", "Submitted")}
                        </th>
                        <th
                          className={ui.className("masters-204", "gs-h")}
                          tabIndex={"0"}
                          title={"Sort by Used in quotes"}
                          aria-sort={"none"}
                          data-native-key="masters-204"
                          onClick={(event) => ui.activate("masters-204", event)}
                        >
                          {ui.text("masters-205", "Used in quotes")}
                        </th>
                        <th
                          data-native-key="masters-206"
                          onClick={(event) => ui.activate("masters-206", event)}
                        ></th>
                      </tr>
                    </thead>
                    <tbody data-native-key="masters-207">
                      {ui.rows(
                        "masters-207",
                        <>
                          {ui.visible("masters-208") && (
                            <tr
                              data-v10id={"NI-0007"}
                              data-native-key="masters-208"
                              onClick={(event) => ui.activate("masters-208", event)}
                            >
                              <td data-native-key="masters-209">
                                <b data-native-key="masters-210">
                                  {ui.text(
                                    "masters-211",
                                    "LPG rubber hose 8 mm ID, 1.5 m with clamps (IS 9573)",
                                  )}
                                </b>
                                <span
                                  className={ui.className("masters-212", "sub mono")}
                                  data-native-key="masters-212"
                                >
                                  {ui.text("masters-213", "NI-0007 · 📎 1")}
                                </span>
                              </td>
                              <td data-native-key="masters-214">
                                {ui.text("masters-215", "Cylinders & LPG")}
                                <span
                                  className={ui.className("masters-216", "sub")}
                                  data-native-key="masters-216"
                                >
                                  {ui.text("masters-217", "Hoses, adaptors & pipes")}
                                </span>
                              </td>
                              <td
                                className={ui.className("masters-218", "r mono")}
                                data-native-key="masters-218"
                              >
                                {ui.text("masters-219", "₹410.00")}
                              </td>
                              <td
                                className={ui.className("masters-220", "r mono")}
                                data-native-key="masters-220"
                              >
                                {ui.text("masters-221", "₹520.00")}
                              </td>
                              <td data-native-key="masters-222">
                                {ui.text("masters-223", "HSN ")}
                                <span
                                  className={ui.className("masters-224", "mono")}
                                  data-native-key="masters-224"
                                >
                                  {ui.text("masters-225", "40093100")}
                                </span>
                                <span
                                  className={ui.className("masters-226", "sub")}
                                  data-native-key="masters-226"
                                >
                                  {ui.text("masters-227", "GST 18 % · No. · 10 per pack")}
                                </span>
                              </td>
                              <td data-native-key="masters-228">
                                {ui.text("masters-229", "Ravi Kumar")}
                                <span
                                  className={ui.className("masters-230", "sub")}
                                  data-native-key="masters-230"
                                >
                                  {ui.text("masters-231", "02 Dec, 16:40")}
                                </span>
                              </td>
                              <td data-native-key="masters-232">
                                <span
                                  className={ui.className("masters-233", "muted")}
                                  data-native-key="masters-233"
                                >
                                  {ui.text("masters-234", "—")}
                                </span>
                              </td>
                              <td
                                className={ui.className("masters-235", "nowrap")}
                                data-native-key="masters-235"
                              >
                                <button
                                  type={"button"}
                                  className={ui.className("masters-236", "btn sm primary")}
                                  data-v10rev={"NI-0007"}
                                  data-native-key="masters-236"
                                  onClick={(event) => ui.activate("masters-236", event)}
                                >
                                  {ui.text("masters-237", "Review")}
                                </button>
                              </td>
                            </tr>
                          )}
                          {ui.visible("masters-238") && (
                            <tr
                              data-v10id={"NI-0008"}
                              data-native-key="masters-238"
                              onClick={(event) => ui.activate("masters-238", event)}
                            >
                              <td data-native-key="masters-239">
                                <b data-native-key="masters-240">
                                  {ui.text("masters-241", "Gas filter Madas FM25 (DN25, 6 bar, 50 µ)")}
                                </b>
                                <span
                                  className={ui.className("masters-242", "sub mono")}
                                  data-native-key="masters-242"
                                >
                                  {ui.text("masters-243", "NI-0008 · 📎 1")}
                                </span>
                              </td>
                              <td data-native-key="masters-244">
                                {ui.text("masters-245", "Filters & strainers")}
                                <span
                                  className={ui.className("masters-246", "sub")}
                                  data-native-key="masters-246"
                                >
                                  {ui.text("masters-247", "Gas filters & filter elements")}
                                </span>
                              </td>
                              <td
                                className={ui.className("masters-248", "r mono")}
                                data-native-key="masters-248"
                              >
                                {ui.text("masters-249", "₹4,150.00")}
                              </td>
                              <td
                                className={ui.className("masters-250", "r mono")}
                                data-native-key="masters-250"
                              >
                                {ui.text("masters-251", "₹4,980.00")}
                              </td>
                              <td data-native-key="masters-252">
                                {ui.text("masters-253", "HSN ")}
                                <span
                                  className={ui.className("masters-254", "mono")}
                                  data-native-key="masters-254"
                                >
                                  {ui.text("masters-255", "84213990")}
                                </span>
                                <span
                                  className={ui.className("masters-256", "sub")}
                                  data-native-key="masters-256"
                                >
                                  {ui.text("masters-257", "GST 18 % · No.")}
                                </span>
                              </td>
                              <td data-native-key="masters-258">
                                {ui.text("masters-259", "Sneha Verma")}
                                <span
                                  className={ui.className("masters-260", "sub")}
                                  data-native-key="masters-260"
                                >
                                  {ui.text("masters-261", "03 Dec, 11:15 · from a quotation")}
                                </span>
                              </td>
                              <td data-native-key="masters-262">
                                {ui.text("masters-263", "Gas-train dealer – Madas (Mumbai) · ₹4,150.00")}
                              </td>
                              <td
                                className={ui.className("masters-264", "nowrap")}
                                data-native-key="masters-264"
                              >
                                <button
                                  type={"button"}
                                  className={ui.className("masters-265", "btn sm primary")}
                                  data-v10rev={"NI-0008"}
                                  data-native-key="masters-265"
                                  onClick={(event) => ui.activate("masters-265", event)}
                                >
                                  {ui.text("masters-266", "Review")}
                                </button>
                              </td>
                            </tr>
                          )}
                        </>,
                      )}
                    </tbody>
                  </table>
                </div>
                <details className={ui.className("masters-267", "v10hist")} data-native-key="masters-267">
                  <summary data-native-key="masters-268">{ui.text("masters-269", "Decided · 2")}</summary>
                  <div className={ui.className("masters-270", "v10row")} data-native-key="masters-270">
                    <div data-native-key="masters-271">
                      <b data-native-key="masters-272">
                        {ui.text("masters-273", "Pressure gauge 0–4 bar, 100 mm dial, glycerine filled")}
                      </b>
                      <small data-native-key="masters-274">
                        {ui.text(
                          "masters-275",
                          "NI-0006 · by Akshay · Gauges & instruments › Pressure gauges",
                        )}
                      </small>
                      <small className={ui.className("masters-276", "")} data-native-key="masters-276">
                        {ui.text(
                          "masters-277",
                          "Approved by Rajender Reddy · 29 Nov, 10:20 · changed: Selling price ₹820.00 → ₹850.00",
                        )}
                      </small>
                    </div>
                    <div data-native-key="masters-278">
                      <span
                        className={ui.className("masters-279", "pill active v10st")}
                        data-native-key="masters-279"
                      >
                        {ui.text("masters-280", "Approved")}
                      </span>
                    </div>
                  </div>
                  <div className={ui.className("masters-281", "v10row")} data-native-key="masters-281">
                    <div data-native-key="masters-282">
                      <b data-native-key="masters-283">
                        {ui.text("masters-284", "Gas filter 1 inch (local make)")}
                      </b>
                      <small data-native-key="masters-285">
                        {ui.text(
                          "masters-286",
                          "NI-0005 · by Ravi Kumar · Filters & strainers › Gas filters & filter elements",
                        )}
                      </small>
                      <small className={ui.className("masters-287", "v10why")} data-native-key="masters-287">
                        {ui.text(
                          "masters-288",
                          "Rejected by Rajender Reddy · 26 Nov, 09:40 · Duplicate of “FM060000-D20 Madas Make, Gas Filter” — use the master item; no make or pressure rating given.",
                        )}
                      </small>
                    </div>
                    <div data-native-key="masters-289">
                      <span
                        className={ui.className("masters-290", "pill v10rej v10st")}
                        data-native-key="masters-290"
                      >
                        {ui.text("masters-291", "Rejected")}
                      </span>
                    </div>
                  </div>
                </details>
              </div>
              {ui.text("masters-292", "\n  ")}
              <div className={ui.className("masters-293", "card v11box")} data-native-key="masters-293">
                <h3
                  className={ui.className("masters-294", "v11h")}
                  aria-expanded={"true"}
                  tabIndex={"0"}
                  data-native-key="masters-294"
                  onClick={(event) => ui.fold("masters-294", event)}
                >
                  {ui.text("masters-295", "Plant type → main equipment ")}
                  <small data-native-key="masters-296">
                    {ui.text("masters-297", "22 plant types + Other")}
                  </small>
                  <span className={ui.className("masters-298", "mk")} data-native-key="masters-298">
                    {ui.text("masters-299", "1")}
                  </span>
                  <button
                    type={"button"}
                    className={ui.className("masters-300", "v11chev")}
                    aria-label={"Fold or open this box"}
                    tabIndex={"-1"}
                    data-native-key="masters-300"
                    onClick={(event) => ui.activate("masters-300", event)}
                  ></button>
                </h3>
                {ui.text("masters-301", "\n    ")}
                <div
                  className={ui.className("masters-302", "tablewrap")}
                  style={{ border: "0" }}
                  data-native-key="masters-302"
                >
                  <table style={{ minWidth: "0", fontSize: "12.5px" }} data-native-key="masters-303">
                    <thead data-native-key="masters-304">
                      <tr
                        data-native-key="masters-305"
                        onClick={(event) => ui.activate("masters-305", event)}
                      >
                        <th
                          style={{ width: "30%" }}
                          className={ui.className("masters-306", "gs-h")}
                          tabIndex={"0"}
                          title={"Sort by Plant type (industry)"}
                          aria-sort={"none"}
                          data-native-key="masters-306"
                          onClick={(event) => ui.activate("masters-306", event)}
                        >
                          {ui.text("masters-307", "Plant type (industry)")}
                        </th>
                        <th
                          className={ui.className("masters-308", "gs-h")}
                          tabIndex={"0"}
                          title={"Sort by Main equipment to change for LPG2"}
                          aria-sort={"none"}
                          data-native-key="masters-308"
                          onClick={(event) => ui.activate("masters-308", event)}
                        >
                          {ui.text("masters-309", "Main equipment to change for LPG")}
                          <span className={ui.className("masters-310", "mk")} data-native-key="masters-310">
                            {ui.text("masters-311", "2")}
                          </span>
                        </th>
                      </tr>
                    </thead>
                    <tbody data-native-key="masters-312">
                      {ui.rows(
                        "masters-312",
                        <>
                          {ui.visible("masters-313") && (
                            <tr
                              className={ui.className("masters-313", "prow")}
                              data-plant={"Asphalt / hot mix plants"}
                              data-native-key="masters-313"
                              onClick={(event) => ui.activate("masters-313", event)}
                            >
                              <td data-native-key="masters-314">
                                <b data-native-key="masters-315">
                                  {ui.text("masters-316", "Asphalt / hot mix plants")}
                                </b>
                              </td>
                              <td data-native-key="masters-317">
                                <div
                                  className={ui.className("masters-318", "mchips pc")}
                                  data-native-key="masters-318"
                                >
                                  <span
                                    className={ui.className("masters-319", "chip on mchip")}
                                    data-eq={"Dryer drum burner"}
                                    data-native-key="masters-319"
                                    onClick={(event) => ui.activate("masters-319", event)}
                                  >
                                    {ui.text("masters-320", "Dryer drum burner ")}
                                    <span
                                      className={ui.className("masters-321", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-321"
                                    >
                                      {ui.text("masters-322", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-323", "chip on mchip")}
                                    data-eq={"Hot-mix plant dryer drum (batch mix)"}
                                    data-native-key="masters-323"
                                    onClick={(event) => ui.activate("masters-323", event)}
                                  >
                                    {ui.text("masters-324", "Hot-mix plant dryer drum (batch mix) ")}
                                    <span
                                      className={ui.className("masters-325", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-325"
                                    >
                                      {ui.text("masters-326", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-327", "chip on mchip")}
                                    data-eq={"Drum-mix (continuous) plant dryer"}
                                    data-native-key="masters-327"
                                    onClick={(event) => ui.activate("masters-327", event)}
                                  >
                                    {ui.text("masters-328", "Drum-mix (continuous) plant dryer ")}
                                    <span
                                      className={ui.className("masters-329", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-329"
                                    >
                                      {ui.text("masters-330", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-331", "chip on mchip")}
                                    data-eq={"Bitumen tank heater (thermic fluid)"}
                                    data-native-key="masters-331"
                                    onClick={(event) => ui.activate("masters-331", event)}
                                  >
                                    {ui.text("masters-332", "Bitumen tank heater (thermic fluid) ")}
                                    <span
                                      className={ui.className("masters-333", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-333"
                                    >
                                      {ui.text("masters-334", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-335", "chip on mchip")}
                                    data-eq={"Hot-oil heater for bitumen"}
                                    data-native-key="masters-335"
                                    onClick={(event) => ui.activate("masters-335", event)}
                                  >
                                    {ui.text("masters-336", "Hot-oil heater for bitumen ")}
                                    <span
                                      className={ui.className("masters-337", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-337"
                                    >
                                      {ui.text("masters-338", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-339", "chip on mchip")}
                                    data-eq={"Wet-mix / aggregate dryer"}
                                    data-native-key="masters-339"
                                    onClick={(event) => ui.activate("masters-339", event)}
                                  >
                                    {ui.text("masters-340", "Wet-mix / aggregate dryer ")}
                                    <span
                                      className={ui.className("masters-341", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-341"
                                    >
                                      {ui.text("masters-342", "✕")}
                                    </span>
                                  </span>
                                </div>
                                <div
                                  className={ui.className("masters-343", "addeq")}
                                  data-native-key="masters-343"
                                >
                                  <input
                                    className={ui.className("masters-344", "input")}
                                    placeholder={"Add equipment to Asphalt / hot mix plants"}
                                    data-native-key="masters-344"
                                    value={ui.value("masters-344", "")}
                                    onChange={(event) => ui.change("masters-344", event.target.value, event)}
                                  />
                                  <button
                                    type={"button"}
                                    className={ui.className("masters-345", "btn sm")}
                                    data-native-key="masters-345"
                                    onClick={(event) => ui.activate("masters-345", event)}
                                  >
                                    {ui.text("masters-346", "+ Add")}
                                  </button>
                                </div>
                              </td>
                            </tr>
                          )}
                          {ui.visible("masters-347") && (
                            <tr
                              className={ui.className("masters-347", "prow")}
                              data-plant={"Hot-dip galvanizing"}
                              data-native-key="masters-347"
                              onClick={(event) => ui.activate("masters-347", event)}
                            >
                              <td data-native-key="masters-348">
                                <b data-native-key="masters-349">
                                  {ui.text("masters-350", "Hot-dip galvanizing")}
                                </b>
                              </td>
                              <td data-native-key="masters-351">
                                <div
                                  className={ui.className("masters-352", "mchips pc")}
                                  data-native-key="masters-352"
                                >
                                  <span
                                    className={ui.className("masters-353", "chip on mchip")}
                                    data-eq={"Zinc kettle furnace"}
                                    data-native-key="masters-353"
                                    onClick={(event) => ui.activate("masters-353", event)}
                                  >
                                    {ui.text("masters-354", "Zinc kettle furnace ")}
                                    <span
                                      className={ui.className("masters-355", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-355"
                                    >
                                      {ui.text("masters-356", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-357", "chip on mchip")}
                                    data-eq={"Pre-treatment tank heating"}
                                    data-native-key="masters-357"
                                    onClick={(event) => ui.activate("masters-357", event)}
                                  >
                                    {ui.text("masters-358", "Pre-treatment tank heating ")}
                                    <span
                                      className={ui.className("masters-359", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-359"
                                    >
                                      {ui.text("masters-360", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-361", "chip on mchip")}
                                    data-eq={"Drying oven"}
                                    data-native-key="masters-361"
                                    onClick={(event) => ui.activate("masters-361", event)}
                                  >
                                    {ui.text("masters-362", "Drying oven ")}
                                    <span
                                      className={ui.className("masters-363", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-363"
                                    >
                                      {ui.text("masters-364", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-365", "chip on mchip")}
                                    data-eq={"Degreasing / pickling / flux tank heating (steam or hot water)"}
                                    data-native-key="masters-365"
                                    onClick={(event) => ui.activate("masters-365", event)}
                                  >
                                    {ui.text(
                                      "masters-366",
                                      "Degreasing / pickling / flux tank heating (steam or hot water) ",
                                    )}
                                    <span
                                      className={ui.className("masters-367", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-367"
                                    >
                                      {ui.text("masters-368", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-369", "chip on mchip")}
                                    data-eq={"Hot-air generator for drying"}
                                    data-native-key="masters-369"
                                    onClick={(event) => ui.activate("masters-369", event)}
                                  >
                                    {ui.text("masters-370", "Hot-air generator for drying ")}
                                    <span
                                      className={ui.className("masters-371", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-371"
                                    >
                                      {ui.text("masters-372", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-373", "chip on mchip")}
                                    data-eq={"Steam boiler for tank heating"}
                                    data-native-key="masters-373"
                                    onClick={(event) => ui.activate("masters-373", event)}
                                  >
                                    {ui.text("masters-374", "Steam boiler for tank heating ")}
                                    <span
                                      className={ui.className("masters-375", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-375"
                                    >
                                      {ui.text("masters-376", "✕")}
                                    </span>
                                  </span>
                                </div>
                                <div
                                  className={ui.className("masters-377", "addeq")}
                                  data-native-key="masters-377"
                                >
                                  <input
                                    className={ui.className("masters-378", "input")}
                                    placeholder={"Add equipment to Hot-dip galvanizing"}
                                    data-native-key="masters-378"
                                    value={ui.value("masters-378", "")}
                                    onChange={(event) => ui.change("masters-378", event.target.value, event)}
                                  />
                                  <button
                                    type={"button"}
                                    className={ui.className("masters-379", "btn sm")}
                                    data-native-key="masters-379"
                                    onClick={(event) => ui.activate("masters-379", event)}
                                  >
                                    {ui.text("masters-380", "+ Add")}
                                  </button>
                                </div>
                              </td>
                            </tr>
                          )}
                          {ui.visible("masters-381") && (
                            <tr
                              className={ui.className("masters-381", "prow")}
                              data-plant={"Pharma & bulk drugs"}
                              data-native-key="masters-381"
                              onClick={(event) => ui.activate("masters-381", event)}
                            >
                              <td data-native-key="masters-382">
                                <b data-native-key="masters-383">
                                  {ui.text("masters-384", "Pharma & bulk drugs")}
                                </b>
                              </td>
                              <td data-native-key="masters-385">
                                <div
                                  className={ui.className("masters-386", "mchips pc")}
                                  data-native-key="masters-386"
                                >
                                  <span
                                    className={ui.className("masters-387", "chip on mchip")}
                                    data-eq={"Steam boiler"}
                                    data-native-key="masters-387"
                                    onClick={(event) => ui.activate("masters-387", event)}
                                  >
                                    {ui.text("masters-388", "Steam boiler ")}
                                    <span
                                      className={ui.className("masters-389", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-389"
                                    >
                                      {ui.text("masters-390", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-391", "chip on mchip")}
                                    data-eq={"Thermic fluid heater"}
                                    data-native-key="masters-391"
                                    onClick={(event) => ui.activate("masters-391", event)}
                                  >
                                    {ui.text("masters-392", "Thermic fluid heater ")}
                                    <span
                                      className={ui.className("masters-393", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-393"
                                    >
                                      {ui.text("masters-394", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-395", "chip on mchip")}
                                    data-eq={"Dryers"}
                                    data-native-key="masters-395"
                                    onClick={(event) => ui.activate("masters-395", event)}
                                  >
                                    {ui.text("masters-396", "Dryers ")}
                                    <span
                                      className={ui.className("masters-397", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-397"
                                    >
                                      {ui.text("masters-398", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-399", "chip on mchip")}
                                    data-eq={"Fluid-bed dryer air heater"}
                                    data-native-key="masters-399"
                                    onClick={(event) => ui.activate("masters-399", event)}
                                  >
                                    {ui.text("masters-400", "Fluid-bed dryer air heater ")}
                                    <span
                                      className={ui.className("masters-401", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-401"
                                    >
                                      {ui.text("masters-402", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-403", "chip on mchip")}
                                    data-eq={"Tray / vacuum dryer (steam or hot-water heated)"}
                                    data-native-key="masters-403"
                                    onClick={(event) => ui.activate("masters-403", event)}
                                  >
                                    {ui.text(
                                      "masters-404",
                                      "Tray / vacuum dryer (steam or hot-water heated) ",
                                    )}
                                    <span
                                      className={ui.className("masters-405", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-405"
                                    >
                                      {ui.text("masters-406", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-407", "chip on mchip")}
                                    data-eq={"Spray dryer"}
                                    data-native-key="masters-407"
                                    onClick={(event) => ui.activate("masters-407", event)}
                                  >
                                    {ui.text("masters-408", "Spray dryer ")}
                                    <span
                                      className={ui.className("masters-409", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-409"
                                    >
                                      {ui.text("masters-410", "✕")}
                                    </span>
                                  </span>
                                </div>
                                <div
                                  className={ui.className("masters-411", "addeq")}
                                  data-native-key="masters-411"
                                >
                                  <input
                                    className={ui.className("masters-412", "input")}
                                    placeholder={"Add equipment to Pharma & bulk drugs"}
                                    data-native-key="masters-412"
                                    value={ui.value("masters-412", "")}
                                    onChange={(event) => ui.change("masters-412", event.target.value, event)}
                                  />
                                  <button
                                    type={"button"}
                                    className={ui.className("masters-413", "btn sm")}
                                    data-native-key="masters-413"
                                    onClick={(event) => ui.activate("masters-413", event)}
                                  >
                                    {ui.text("masters-414", "+ Add")}
                                  </button>
                                </div>
                              </td>
                            </tr>
                          )}
                          {ui.visible("masters-415") && (
                            <tr
                              className={ui.className("masters-415", "prow")}
                              data-plant={"Food processing"}
                              data-native-key="masters-415"
                              onClick={(event) => ui.activate("masters-415", event)}
                            >
                              <td data-native-key="masters-416">
                                <b data-native-key="masters-417">
                                  {ui.text("masters-418", "Food processing")}
                                </b>
                              </td>
                              <td data-native-key="masters-419">
                                <div
                                  className={ui.className("masters-420", "mchips pc")}
                                  data-native-key="masters-420"
                                >
                                  <span
                                    className={ui.className("masters-421", "chip on mchip")}
                                    data-eq={"Boiler"}
                                    data-native-key="masters-421"
                                    onClick={(event) => ui.activate("masters-421", event)}
                                  >
                                    {ui.text("masters-422", "Boiler ")}
                                    <span
                                      className={ui.className("masters-423", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-423"
                                    >
                                      {ui.text("masters-424", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-425", "chip on mchip")}
                                    data-eq={"Fryer"}
                                    data-native-key="masters-425"
                                    onClick={(event) => ui.activate("masters-425", event)}
                                  >
                                    {ui.text("masters-426", "Fryer ")}
                                    <span
                                      className={ui.className("masters-427", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-427"
                                    >
                                      {ui.text("masters-428", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-429", "chip on mchip")}
                                    data-eq={"Oven"}
                                    data-native-key="masters-429"
                                    onClick={(event) => ui.activate("masters-429", event)}
                                  >
                                    {ui.text("masters-430", "Oven ")}
                                    <span
                                      className={ui.className("masters-431", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-431"
                                    >
                                      {ui.text("masters-432", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-433", "chip on mchip")}
                                    data-eq={"Dryer"}
                                    data-native-key="masters-433"
                                    onClick={(event) => ui.activate("masters-433", event)}
                                  >
                                    {ui.text("masters-434", "Dryer ")}
                                    <span
                                      className={ui.className("masters-435", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-435"
                                    >
                                      {ui.text("masters-436", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-437", "chip on mchip")}
                                    data-eq={"Cooking kettle / steam-jacketed kettle"}
                                    data-native-key="masters-437"
                                    onClick={(event) => ui.activate("masters-437", event)}
                                  >
                                    {ui.text("masters-438", "Cooking kettle / steam-jacketed kettle ")}
                                    <span
                                      className={ui.className("masters-439", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-439"
                                    >
                                      {ui.text("masters-440", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-441", "chip on mchip")}
                                    data-eq={"Retort / pressure cooker (steam)"}
                                    data-native-key="masters-441"
                                    onClick={(event) => ui.activate("masters-441", event)}
                                  >
                                    {ui.text("masters-442", "Retort / pressure cooker (steam) ")}
                                    <span
                                      className={ui.className("masters-443", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-443"
                                    >
                                      {ui.text("masters-444", "✕")}
                                    </span>
                                  </span>
                                </div>
                                <div
                                  className={ui.className("masters-445", "addeq")}
                                  data-native-key="masters-445"
                                >
                                  <input
                                    className={ui.className("masters-446", "input")}
                                    placeholder={"Add equipment to Food processing"}
                                    data-native-key="masters-446"
                                    value={ui.value("masters-446", "")}
                                    onChange={(event) => ui.change("masters-446", event.target.value, event)}
                                  />
                                  <button
                                    type={"button"}
                                    className={ui.className("masters-447", "btn sm")}
                                    data-native-key="masters-447"
                                    onClick={(event) => ui.activate("masters-447", event)}
                                  >
                                    {ui.text("masters-448", "+ Add")}
                                  </button>
                                </div>
                              </td>
                            </tr>
                          )}
                          {ui.visible("masters-449") && (
                            <tr
                              className={ui.className("masters-449", "prow")}
                              data-plant={"Bakery & biscuits"}
                              data-native-key="masters-449"
                              onClick={(event) => ui.activate("masters-449", event)}
                            >
                              <td data-native-key="masters-450">
                                <b data-native-key="masters-451">
                                  {ui.text("masters-452", "Bakery & biscuits")}
                                </b>
                              </td>
                              <td data-native-key="masters-453">
                                <div
                                  className={ui.className("masters-454", "mchips pc")}
                                  data-native-key="masters-454"
                                >
                                  <span
                                    className={ui.className("masters-455", "chip on mchip")}
                                    data-eq={"Tunnel oven"}
                                    data-native-key="masters-455"
                                    onClick={(event) => ui.activate("masters-455", event)}
                                  >
                                    {ui.text("masters-456", "Tunnel oven ")}
                                    <span
                                      className={ui.className("masters-457", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-457"
                                    >
                                      {ui.text("masters-458", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-459", "chip on mchip")}
                                    data-eq={"Rotary rack oven"}
                                    data-native-key="masters-459"
                                    onClick={(event) => ui.activate("masters-459", event)}
                                  >
                                    {ui.text("masters-460", "Rotary rack oven ")}
                                    <span
                                      className={ui.className("masters-461", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-461"
                                    >
                                      {ui.text("masters-462", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-463", "chip on mchip")}
                                    data-eq={"Deck oven"}
                                    data-native-key="masters-463"
                                    onClick={(event) => ui.activate("masters-463", event)}
                                  >
                                    {ui.text("masters-464", "Deck oven ")}
                                    <span
                                      className={ui.className("masters-465", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-465"
                                    >
                                      {ui.text("masters-466", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-467", "chip on mchip")}
                                    data-eq={"Thermic-fluid baking oven"}
                                    data-native-key="masters-467"
                                    onClick={(event) => ui.activate("masters-467", event)}
                                  >
                                    {ui.text("masters-468", "Thermic-fluid baking oven ")}
                                    <span
                                      className={ui.className("masters-469", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-469"
                                    >
                                      {ui.text("masters-470", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-471", "chip on mchip")}
                                    data-eq={"Steam injection boiler (proofer / oven)"}
                                    data-native-key="masters-471"
                                    onClick={(event) => ui.activate("masters-471", event)}
                                  >
                                    {ui.text("masters-472", "Steam injection boiler (proofer / oven) ")}
                                    <span
                                      className={ui.className("masters-473", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-473"
                                    >
                                      {ui.text("masters-474", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-475", "chip on mchip")}
                                    data-eq={"Biscuit band-oven"}
                                    data-native-key="masters-475"
                                    onClick={(event) => ui.activate("masters-475", event)}
                                  >
                                    {ui.text("masters-476", "Biscuit band-oven ")}
                                    <span
                                      className={ui.className("masters-477", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-477"
                                    >
                                      {ui.text("masters-478", "✕")}
                                    </span>
                                  </span>
                                </div>
                                <div
                                  className={ui.className("masters-479", "addeq")}
                                  data-native-key="masters-479"
                                >
                                  <input
                                    className={ui.className("masters-480", "input")}
                                    placeholder={"Add equipment to Bakery & biscuits"}
                                    data-native-key="masters-480"
                                    value={ui.value("masters-480", "")}
                                    onChange={(event) => ui.change("masters-480", event.target.value, event)}
                                  />
                                  <button
                                    type={"button"}
                                    className={ui.className("masters-481", "btn sm")}
                                    data-native-key="masters-481"
                                    onClick={(event) => ui.activate("masters-481", event)}
                                  >
                                    {ui.text("masters-482", "+ Add")}
                                  </button>
                                </div>
                              </td>
                            </tr>
                          )}
                          {ui.visible("masters-483") && (
                            <tr
                              className={ui.className("masters-483", "prow")}
                              data-plant={"Dairy"}
                              data-native-key="masters-483"
                              onClick={(event) => ui.activate("masters-483", event)}
                            >
                              <td data-native-key="masters-484">
                                <b data-native-key="masters-485">{ui.text("masters-486", "Dairy")}</b>
                              </td>
                              <td data-native-key="masters-487">
                                <div
                                  className={ui.className("masters-488", "mchips pc")}
                                  data-native-key="masters-488"
                                >
                                  <span
                                    className={ui.className("masters-489", "chip on mchip")}
                                    data-eq={"Boiler"}
                                    data-native-key="masters-489"
                                    onClick={(event) => ui.activate("masters-489", event)}
                                  >
                                    {ui.text("masters-490", "Boiler ")}
                                    <span
                                      className={ui.className("masters-491", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-491"
                                    >
                                      {ui.text("masters-492", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-493", "chip on mchip")}
                                    data-eq={"Spray dryer"}
                                    data-native-key="masters-493"
                                    onClick={(event) => ui.activate("masters-493", event)}
                                  >
                                    {ui.text("masters-494", "Spray dryer ")}
                                    <span
                                      className={ui.className("masters-495", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-495"
                                    >
                                      {ui.text("masters-496", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-497", "chip on mchip")}
                                    data-eq={"Pasteuriser (steam / hot water)"}
                                    data-native-key="masters-497"
                                    onClick={(event) => ui.activate("masters-497", event)}
                                  >
                                    {ui.text("masters-498", "Pasteuriser (steam / hot water) ")}
                                    <span
                                      className={ui.className("masters-499", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-499"
                                    >
                                      {ui.text("masters-500", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-501", "chip on mchip")}
                                    data-eq={"Milk-powder spray dryer"}
                                    data-native-key="masters-501"
                                    onClick={(event) => ui.activate("masters-501", event)}
                                  >
                                    {ui.text("masters-502", "Milk-powder spray dryer ")}
                                    <span
                                      className={ui.className("masters-503", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-503"
                                    >
                                      {ui.text("masters-504", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-505", "chip on mchip")}
                                    data-eq={"Ghee / khoa kettle"}
                                    data-native-key="masters-505"
                                    onClick={(event) => ui.activate("masters-505", event)}
                                  >
                                    {ui.text("masters-506", "Ghee / khoa kettle ")}
                                    <span
                                      className={ui.className("masters-507", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-507"
                                    >
                                      {ui.text("masters-508", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-509", "chip on mchip")}
                                    data-eq={"Hot-water generator (CIP)"}
                                    data-native-key="masters-509"
                                    onClick={(event) => ui.activate("masters-509", event)}
                                  >
                                    {ui.text("masters-510", "Hot-water generator (CIP) ")}
                                    <span
                                      className={ui.className("masters-511", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-511"
                                    >
                                      {ui.text("masters-512", "✕")}
                                    </span>
                                  </span>
                                </div>
                                <div
                                  className={ui.className("masters-513", "addeq")}
                                  data-native-key="masters-513"
                                >
                                  <input
                                    className={ui.className("masters-514", "input")}
                                    placeholder={"Add equipment to Dairy"}
                                    data-native-key="masters-514"
                                    value={ui.value("masters-514", "")}
                                    onChange={(event) => ui.change("masters-514", event.target.value, event)}
                                  />
                                  <button
                                    type={"button"}
                                    className={ui.className("masters-515", "btn sm")}
                                    data-native-key="masters-515"
                                    onClick={(event) => ui.activate("masters-515", event)}
                                  >
                                    {ui.text("masters-516", "+ Add")}
                                  </button>
                                </div>
                              </td>
                            </tr>
                          )}
                          {ui.visible("masters-517") && (
                            <tr
                              className={ui.className("masters-517", "prow")}
                              data-plant={"Edible oil refinery / solvent extraction"}
                              data-native-key="masters-517"
                              onClick={(event) => ui.activate("masters-517", event)}
                            >
                              <td data-native-key="masters-518">
                                <b data-native-key="masters-519">
                                  {ui.text("masters-520", "Edible oil refinery / solvent extraction")}
                                </b>
                              </td>
                              <td data-native-key="masters-521">
                                <div
                                  className={ui.className("masters-522", "mchips pc")}
                                  data-native-key="masters-522"
                                >
                                  <span
                                    className={ui.className("masters-523", "chip on mchip")}
                                    data-eq={"Thermic fluid heater"}
                                    data-native-key="masters-523"
                                    onClick={(event) => ui.activate("masters-523", event)}
                                  >
                                    {ui.text("masters-524", "Thermic fluid heater ")}
                                    <span
                                      className={ui.className("masters-525", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-525"
                                    >
                                      {ui.text("masters-526", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-527", "chip on mchip")}
                                    data-eq={"Boiler"}
                                    data-native-key="masters-527"
                                    onClick={(event) => ui.activate("masters-527", event)}
                                  >
                                    {ui.text("masters-528", "Boiler ")}
                                    <span
                                      className={ui.className("masters-529", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-529"
                                    >
                                      {ui.text("masters-530", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-531", "chip on mchip")}
                                    data-eq={"Desolventiser-toaster (steam)"}
                                    data-native-key="masters-531"
                                    onClick={(event) => ui.activate("masters-531", event)}
                                  >
                                    {ui.text("masters-532", "Desolventiser-toaster (steam) ")}
                                    <span
                                      className={ui.className("masters-533", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-533"
                                    >
                                      {ui.text("masters-534", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-535", "chip on mchip")}
                                    data-eq={"Deodoriser heating (thermic fluid)"}
                                    data-native-key="masters-535"
                                    onClick={(event) => ui.activate("masters-535", event)}
                                  >
                                    {ui.text("masters-536", "Deodoriser heating (thermic fluid) ")}
                                    <span
                                      className={ui.className("masters-537", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-537"
                                    >
                                      {ui.text("masters-538", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-539", "chip on mchip")}
                                    data-eq={"Bleacher / neutraliser heating"}
                                    data-native-key="masters-539"
                                    onClick={(event) => ui.activate("masters-539", event)}
                                  >
                                    {ui.text("masters-540", "Bleacher / neutraliser heating ")}
                                    <span
                                      className={ui.className("masters-541", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-541"
                                    >
                                      {ui.text("masters-542", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-543", "chip on mchip")}
                                    data-eq={"Meal dryer / cooker"}
                                    data-native-key="masters-543"
                                    onClick={(event) => ui.activate("masters-543", event)}
                                  >
                                    {ui.text("masters-544", "Meal dryer / cooker ")}
                                    <span
                                      className={ui.className("masters-545", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-545"
                                    >
                                      {ui.text("masters-546", "✕")}
                                    </span>
                                  </span>
                                </div>
                                <div
                                  className={ui.className("masters-547", "addeq")}
                                  data-native-key="masters-547"
                                >
                                  <input
                                    className={ui.className("masters-548", "input")}
                                    placeholder={"Add equipment to Edible oil refinery / solv…"}
                                    data-native-key="masters-548"
                                    value={ui.value("masters-548", "")}
                                    onChange={(event) => ui.change("masters-548", event.target.value, event)}
                                  />
                                  <button
                                    type={"button"}
                                    className={ui.className("masters-549", "btn sm")}
                                    data-native-key="masters-549"
                                    onClick={(event) => ui.activate("masters-549", event)}
                                  >
                                    {ui.text("masters-550", "+ Add")}
                                  </button>
                                </div>
                              </td>
                            </tr>
                          )}
                          {ui.visible("masters-551") && (
                            <tr
                              className={ui.className("masters-551", "prow")}
                              data-plant={"Textiles, dyeing & processing"}
                              data-native-key="masters-551"
                              onClick={(event) => ui.activate("masters-551", event)}
                            >
                              <td data-native-key="masters-552">
                                <b data-native-key="masters-553">
                                  {ui.text("masters-554", "Textiles, dyeing & processing")}
                                </b>
                              </td>
                              <td data-native-key="masters-555">
                                <div
                                  className={ui.className("masters-556", "mchips pc")}
                                  data-native-key="masters-556"
                                >
                                  <span
                                    className={ui.className("masters-557", "chip on mchip")}
                                    data-eq={"Boiler"}
                                    data-native-key="masters-557"
                                    onClick={(event) => ui.activate("masters-557", event)}
                                  >
                                    {ui.text("masters-558", "Boiler ")}
                                    <span
                                      className={ui.className("masters-559", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-559"
                                    >
                                      {ui.text("masters-560", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-561", "chip on mchip")}
                                    data-eq={"Thermic fluid heater"}
                                    data-native-key="masters-561"
                                    onClick={(event) => ui.activate("masters-561", event)}
                                  >
                                    {ui.text("masters-562", "Thermic fluid heater ")}
                                    <span
                                      className={ui.className("masters-563", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-563"
                                    >
                                      {ui.text("masters-564", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-565", "chip on mchip")}
                                    data-eq={"Stenter"}
                                    data-native-key="masters-565"
                                    onClick={(event) => ui.activate("masters-565", event)}
                                  >
                                    {ui.text("masters-566", "Stenter ")}
                                    <span
                                      className={ui.className("masters-567", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-567"
                                    >
                                      {ui.text("masters-568", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-569", "chip on mchip")}
                                    data-eq={"Thermosol / heat-setting range"}
                                    data-native-key="masters-569"
                                    onClick={(event) => ui.activate("masters-569", event)}
                                  >
                                    {ui.text("masters-570", "Thermosol / heat-setting range ")}
                                    <span
                                      className={ui.className("masters-571", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-571"
                                    >
                                      {ui.text("masters-572", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-573", "chip on mchip")}
                                    data-eq={"Drying range / hot-air dryer"}
                                    data-native-key="masters-573"
                                    onClick={(event) => ui.activate("masters-573", event)}
                                  >
                                    {ui.text("masters-574", "Drying range / hot-air dryer ")}
                                    <span
                                      className={ui.className("masters-575", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-575"
                                    >
                                      {ui.text("masters-576", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-577", "chip on mchip")}
                                    data-eq={"Singeing machine"}
                                    data-native-key="masters-577"
                                    onClick={(event) => ui.activate("masters-577", event)}
                                  >
                                    {ui.text("masters-578", "Singeing machine ")}
                                    <span
                                      className={ui.className("masters-579", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-579"
                                    >
                                      {ui.text("masters-580", "✕")}
                                    </span>
                                  </span>
                                </div>
                                <div
                                  className={ui.className("masters-581", "addeq")}
                                  data-native-key="masters-581"
                                >
                                  <input
                                    className={ui.className("masters-582", "input")}
                                    placeholder={"Add equipment to Textiles, dyeing & process…"}
                                    data-native-key="masters-582"
                                    value={ui.value("masters-582", "")}
                                    onChange={(event) => ui.change("masters-582", event.target.value, event)}
                                  />
                                  <button
                                    type={"button"}
                                    className={ui.className("masters-583", "btn sm")}
                                    data-native-key="masters-583"
                                    onClick={(event) => ui.activate("masters-583", event)}
                                  >
                                    {ui.text("masters-584", "+ Add")}
                                  </button>
                                </div>
                              </td>
                            </tr>
                          )}
                          {ui.visible("masters-585") && (
                            <tr
                              className={ui.className("masters-585", "prow")}
                              data-plant={"Chemicals, dyes & paints"}
                              data-native-key="masters-585"
                              onClick={(event) => ui.activate("masters-585", event)}
                            >
                              <td data-native-key="masters-586">
                                <b data-native-key="masters-587">
                                  {ui.text("masters-588", "Chemicals, dyes & paints")}
                                </b>
                              </td>
                              <td data-native-key="masters-589">
                                <div
                                  className={ui.className("masters-590", "mchips pc")}
                                  data-native-key="masters-590"
                                >
                                  <span
                                    className={ui.className("masters-591", "chip on mchip")}
                                    data-eq={"Thermic fluid heater"}
                                    data-native-key="masters-591"
                                    onClick={(event) => ui.activate("masters-591", event)}
                                  >
                                    {ui.text("masters-592", "Thermic fluid heater ")}
                                    <span
                                      className={ui.className("masters-593", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-593"
                                    >
                                      {ui.text("masters-594", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-595", "chip on mchip")}
                                    data-eq={"Boiler"}
                                    data-native-key="masters-595"
                                    onClick={(event) => ui.activate("masters-595", event)}
                                  >
                                    {ui.text("masters-596", "Boiler ")}
                                    <span
                                      className={ui.className("masters-597", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-597"
                                    >
                                      {ui.text("masters-598", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-599", "chip on mchip")}
                                    data-eq={"Reactor heating"}
                                    data-native-key="masters-599"
                                    onClick={(event) => ui.activate("masters-599", event)}
                                  >
                                    {ui.text("masters-600", "Reactor heating ")}
                                    <span
                                      className={ui.className("masters-601", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-601"
                                    >
                                      {ui.text("masters-602", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-603", "chip on mchip")}
                                    data-eq={"Distillation column reboiler"}
                                    data-native-key="masters-603"
                                    onClick={(event) => ui.activate("masters-603", event)}
                                  >
                                    {ui.text("masters-604", "Distillation column reboiler ")}
                                    <span
                                      className={ui.className("masters-605", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-605"
                                    >
                                      {ui.text("masters-606", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-607", "chip on mchip")}
                                    data-eq={"Kettle heating (jacket)"}
                                    data-native-key="masters-607"
                                    onClick={(event) => ui.activate("masters-607", event)}
                                  >
                                    {ui.text("masters-608", "Kettle heating (jacket) ")}
                                    <span
                                      className={ui.className("masters-609", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-609"
                                    >
                                      {ui.text("masters-610", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-611", "chip on mchip")}
                                    data-eq={"Spray dryer"}
                                    data-native-key="masters-611"
                                    onClick={(event) => ui.activate("masters-611", event)}
                                  >
                                    {ui.text("masters-612", "Spray dryer ")}
                                    <span
                                      className={ui.className("masters-613", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-613"
                                    >
                                      {ui.text("masters-614", "✕")}
                                    </span>
                                  </span>
                                </div>
                                <div
                                  className={ui.className("masters-615", "addeq")}
                                  data-native-key="masters-615"
                                >
                                  <input
                                    className={ui.className("masters-616", "input")}
                                    placeholder={"Add equipment to Chemicals, dyes & paints"}
                                    data-native-key="masters-616"
                                    value={ui.value("masters-616", "")}
                                    onChange={(event) => ui.change("masters-616", event.target.value, event)}
                                  />
                                  <button
                                    type={"button"}
                                    className={ui.className("masters-617", "btn sm")}
                                    data-native-key="masters-617"
                                    onClick={(event) => ui.activate("masters-617", event)}
                                  >
                                    {ui.text("masters-618", "+ Add")}
                                  </button>
                                </div>
                              </td>
                            </tr>
                          )}
                          {ui.visible("masters-619") && (
                            <tr
                              className={ui.className("masters-619", "prow")}
                              data-plant={"Powder coating & paint shops"}
                              data-native-key="masters-619"
                              onClick={(event) => ui.activate("masters-619", event)}
                            >
                              <td data-native-key="masters-620">
                                <b data-native-key="masters-621">
                                  {ui.text("masters-622", "Powder coating & paint shops")}
                                </b>
                              </td>
                              <td data-native-key="masters-623">
                                <div
                                  className={ui.className("masters-624", "mchips pc")}
                                  data-native-key="masters-624"
                                >
                                  <span
                                    className={ui.className("masters-625", "chip on mchip")}
                                    data-eq={"Curing oven"}
                                    data-native-key="masters-625"
                                    onClick={(event) => ui.activate("masters-625", event)}
                                  >
                                    {ui.text("masters-626", "Curing oven ")}
                                    <span
                                      className={ui.className("masters-627", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-627"
                                    >
                                      {ui.text("masters-628", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-629", "chip on mchip")}
                                    data-eq={"Batch curing oven"}
                                    data-native-key="masters-629"
                                    onClick={(event) => ui.activate("masters-629", event)}
                                  >
                                    {ui.text("masters-630", "Batch curing oven ")}
                                    <span
                                      className={ui.className("masters-631", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-631"
                                    >
                                      {ui.text("masters-632", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-633", "chip on mchip")}
                                    data-eq={"Conveyorised curing oven"}
                                    data-native-key="masters-633"
                                    onClick={(event) => ui.activate("masters-633", event)}
                                  >
                                    {ui.text("masters-634", "Conveyorised curing oven ")}
                                    <span
                                      className={ui.className("masters-635", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-635"
                                    >
                                      {ui.text("masters-636", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-637", "chip on mchip")}
                                    data-eq={"Dry-off oven"}
                                    data-native-key="masters-637"
                                    onClick={(event) => ui.activate("masters-637", event)}
                                  >
                                    {ui.text("masters-638", "Dry-off oven ")}
                                    <span
                                      className={ui.className("masters-639", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-639"
                                    >
                                      {ui.text("masters-640", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-641", "chip on mchip")}
                                    data-eq={"Pre-treatment tank heater"}
                                    data-native-key="masters-641"
                                    onClick={(event) => ui.activate("masters-641", event)}
                                  >
                                    {ui.text("masters-642", "Pre-treatment tank heater ")}
                                    <span
                                      className={ui.className("masters-643", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-643"
                                    >
                                      {ui.text("masters-644", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-645", "chip on mchip")}
                                    data-eq={"Hot-air generator for booth"}
                                    data-native-key="masters-645"
                                    onClick={(event) => ui.activate("masters-645", event)}
                                  >
                                    {ui.text("masters-646", "Hot-air generator for booth ")}
                                    <span
                                      className={ui.className("masters-647", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-647"
                                    >
                                      {ui.text("masters-648", "✕")}
                                    </span>
                                  </span>
                                </div>
                                <div
                                  className={ui.className("masters-649", "addeq")}
                                  data-native-key="masters-649"
                                >
                                  <input
                                    className={ui.className("masters-650", "input")}
                                    placeholder={"Add equipment to Powder coating & paint shops"}
                                    data-native-key="masters-650"
                                    value={ui.value("masters-650", "")}
                                    onChange={(event) => ui.change("masters-650", event.target.value, event)}
                                  />
                                  <button
                                    type={"button"}
                                    className={ui.className("masters-651", "btn sm")}
                                    data-native-key="masters-651"
                                    onClick={(event) => ui.activate("masters-651", event)}
                                  >
                                    {ui.text("masters-652", "+ Add")}
                                  </button>
                                </div>
                              </td>
                            </tr>
                          )}
                          {ui.visible("masters-653") && (
                            <tr
                              className={ui.className("masters-653", "prow")}
                              data-plant={"Forging & heat treatment"}
                              data-native-key="masters-653"
                              onClick={(event) => ui.activate("masters-653", event)}
                            >
                              <td data-native-key="masters-654">
                                <b data-native-key="masters-655">
                                  {ui.text("masters-656", "Forging & heat treatment")}
                                </b>
                              </td>
                              <td data-native-key="masters-657">
                                <div
                                  className={ui.className("masters-658", "mchips pc")}
                                  data-native-key="masters-658"
                                >
                                  <span
                                    className={ui.className("masters-659", "chip on mchip")}
                                    data-eq={"Forging furnace"}
                                    data-native-key="masters-659"
                                    onClick={(event) => ui.activate("masters-659", event)}
                                  >
                                    {ui.text("masters-660", "Forging furnace ")}
                                    <span
                                      className={ui.className("masters-661", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-661"
                                    >
                                      {ui.text("masters-662", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-663", "chip on mchip")}
                                    data-eq={"Hardening / annealing / tempering furnace"}
                                    data-native-key="masters-663"
                                    onClick={(event) => ui.activate("masters-663", event)}
                                  >
                                    {ui.text("masters-664", "Hardening / annealing / tempering furnace ")}
                                    <span
                                      className={ui.className("masters-665", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-665"
                                    >
                                      {ui.text("masters-666", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-667", "chip on mchip")}
                                    data-eq={"Billet heater"}
                                    data-native-key="masters-667"
                                    onClick={(event) => ui.activate("masters-667", event)}
                                  >
                                    {ui.text("masters-668", "Billet heater ")}
                                    <span
                                      className={ui.className("masters-669", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-669"
                                    >
                                      {ui.text("masters-670", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-671", "chip on mchip")}
                                    data-eq={"Normalising furnace"}
                                    data-native-key="masters-671"
                                    onClick={(event) => ui.activate("masters-671", event)}
                                  >
                                    {ui.text("masters-672", "Normalising furnace ")}
                                    <span
                                      className={ui.className("masters-673", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-673"
                                    >
                                      {ui.text("masters-674", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-675", "chip on mchip")}
                                    data-eq={"Carburising / sealed-quench furnace"}
                                    data-native-key="masters-675"
                                    onClick={(event) => ui.activate("masters-675", event)}
                                  >
                                    {ui.text("masters-676", "Carburising / sealed-quench furnace ")}
                                    <span
                                      className={ui.className("masters-677", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-677"
                                    >
                                      {ui.text("masters-678", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-679", "chip on mchip")}
                                    data-eq={"Stress-relieving furnace"}
                                    data-native-key="masters-679"
                                    onClick={(event) => ui.activate("masters-679", event)}
                                  >
                                    {ui.text("masters-680", "Stress-relieving furnace ")}
                                    <span
                                      className={ui.className("masters-681", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-681"
                                    >
                                      {ui.text("masters-682", "✕")}
                                    </span>
                                  </span>
                                </div>
                                <div
                                  className={ui.className("masters-683", "addeq")}
                                  data-native-key="masters-683"
                                >
                                  <input
                                    className={ui.className("masters-684", "input")}
                                    placeholder={"Add equipment to Forging & heat treatment"}
                                    data-native-key="masters-684"
                                    value={ui.value("masters-684", "")}
                                    onChange={(event) => ui.change("masters-684", event.target.value, event)}
                                  />
                                  <button
                                    type={"button"}
                                    className={ui.className("masters-685", "btn sm")}
                                    data-native-key="masters-685"
                                    onClick={(event) => ui.activate("masters-685", event)}
                                  >
                                    {ui.text("masters-686", "+ Add")}
                                  </button>
                                </div>
                              </td>
                            </tr>
                          )}
                          {ui.visible("masters-687") && (
                            <tr
                              className={ui.className("masters-687", "prow")}
                              data-plant={"Foundry"}
                              data-native-key="masters-687"
                              onClick={(event) => ui.activate("masters-687", event)}
                            >
                              <td data-native-key="masters-688">
                                <b data-native-key="masters-689">{ui.text("masters-690", "Foundry")}</b>
                              </td>
                              <td data-native-key="masters-691">
                                <div
                                  className={ui.className("masters-692", "mchips pc")}
                                  data-native-key="masters-692"
                                >
                                  <span
                                    className={ui.className("masters-693", "chip on mchip")}
                                    data-eq={"Melting furnace"}
                                    data-native-key="masters-693"
                                    onClick={(event) => ui.activate("masters-693", event)}
                                  >
                                    {ui.text("masters-694", "Melting furnace ")}
                                    <span
                                      className={ui.className("masters-695", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-695"
                                    >
                                      {ui.text("masters-696", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-697", "chip on mchip")}
                                    data-eq={"Ladle preheating"}
                                    data-native-key="masters-697"
                                    onClick={(event) => ui.activate("masters-697", event)}
                                  >
                                    {ui.text("masters-698", "Ladle preheating ")}
                                    <span
                                      className={ui.className("masters-699", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-699"
                                    >
                                      {ui.text("masters-700", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-701", "chip on mchip")}
                                    data-eq={"Crucible / rotary / reverberatory melting furnace"}
                                    data-native-key="masters-701"
                                    onClick={(event) => ui.activate("masters-701", event)}
                                  >
                                    {ui.text(
                                      "masters-702",
                                      "Crucible / rotary / reverberatory melting furnace ",
                                    )}
                                    <span
                                      className={ui.className("masters-703", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-703"
                                    >
                                      {ui.text("masters-704", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-705", "chip on mchip")}
                                    data-eq={"Holding furnace"}
                                    data-native-key="masters-705"
                                    onClick={(event) => ui.activate("masters-705", event)}
                                  >
                                    {ui.text("masters-706", "Holding furnace ")}
                                    <span
                                      className={ui.className("masters-707", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-707"
                                    >
                                      {ui.text("masters-708", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-709", "chip on mchip")}
                                    data-eq={"Core / mould drying oven"}
                                    data-native-key="masters-709"
                                    onClick={(event) => ui.activate("masters-709", event)}
                                  >
                                    {ui.text("masters-710", "Core / mould drying oven ")}
                                    <span
                                      className={ui.className("masters-711", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-711"
                                    >
                                      {ui.text("masters-712", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-713", "chip on mchip")}
                                    data-eq={"Heat-treatment furnace"}
                                    data-native-key="masters-713"
                                    onClick={(event) => ui.activate("masters-713", event)}
                                  >
                                    {ui.text("masters-714", "Heat-treatment furnace ")}
                                    <span
                                      className={ui.className("masters-715", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-715"
                                    >
                                      {ui.text("masters-716", "✕")}
                                    </span>
                                  </span>
                                </div>
                                <div
                                  className={ui.className("masters-717", "addeq")}
                                  data-native-key="masters-717"
                                >
                                  <input
                                    className={ui.className("masters-718", "input")}
                                    placeholder={"Add equipment to Foundry"}
                                    data-native-key="masters-718"
                                    value={ui.value("masters-718", "")}
                                    onChange={(event) => ui.change("masters-718", event.target.value, event)}
                                  />
                                  <button
                                    type={"button"}
                                    className={ui.className("masters-719", "btn sm")}
                                    data-native-key="masters-719"
                                    onClick={(event) => ui.activate("masters-719", event)}
                                  >
                                    {ui.text("masters-720", "+ Add")}
                                  </button>
                                </div>
                              </td>
                            </tr>
                          )}
                          {ui.visible("masters-721") && (
                            <tr
                              className={ui.className("masters-721", "prow")}
                              data-plant={"Steel re-rolling mills"}
                              data-native-key="masters-721"
                              onClick={(event) => ui.activate("masters-721", event)}
                            >
                              <td data-native-key="masters-722">
                                <b data-native-key="masters-723">
                                  {ui.text("masters-724", "Steel re-rolling mills")}
                                </b>
                              </td>
                              <td data-native-key="masters-725">
                                <div
                                  className={ui.className("masters-726", "mchips pc")}
                                  data-native-key="masters-726"
                                >
                                  <span
                                    className={ui.className("masters-727", "chip on mchip")}
                                    data-eq={"Reheating furnace"}
                                    data-native-key="masters-727"
                                    onClick={(event) => ui.activate("masters-727", event)}
                                  >
                                    {ui.text("masters-728", "Reheating furnace ")}
                                    <span
                                      className={ui.className("masters-729", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-729"
                                    >
                                      {ui.text("masters-730", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-731", "chip on mchip")}
                                    data-eq={"Pusher / walking-beam reheating furnace"}
                                    data-native-key="masters-731"
                                    onClick={(event) => ui.activate("masters-731", event)}
                                  >
                                    {ui.text("masters-732", "Pusher / walking-beam reheating furnace ")}
                                    <span
                                      className={ui.className("masters-733", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-733"
                                    >
                                      {ui.text("masters-734", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-735", "chip on mchip")}
                                    data-eq={"Billet / ingot heater"}
                                    data-native-key="masters-735"
                                    onClick={(event) => ui.activate("masters-735", event)}
                                  >
                                    {ui.text("masters-736", "Billet / ingot heater ")}
                                    <span
                                      className={ui.className("masters-737", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-737"
                                    >
                                      {ui.text("masters-738", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-739", "chip on mchip")}
                                    data-eq={"Ladle preheater"}
                                    data-native-key="masters-739"
                                    onClick={(event) => ui.activate("masters-739", event)}
                                  >
                                    {ui.text("masters-740", "Ladle preheater ")}
                                    <span
                                      className={ui.className("masters-741", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-741"
                                    >
                                      {ui.text("masters-742", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-743", "chip on mchip")}
                                    data-eq={"Annealing furnace"}
                                    data-native-key="masters-743"
                                    onClick={(event) => ui.activate("masters-743", event)}
                                  >
                                    {ui.text("masters-744", "Annealing furnace ")}
                                    <span
                                      className={ui.className("masters-745", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-745"
                                    >
                                      {ui.text("masters-746", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-747", "chip on mchip")}
                                    data-eq={"Normalising furnace"}
                                    data-native-key="masters-747"
                                    onClick={(event) => ui.activate("masters-747", event)}
                                  >
                                    {ui.text("masters-748", "Normalising furnace ")}
                                    <span
                                      className={ui.className("masters-749", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-749"
                                    >
                                      {ui.text("masters-750", "✕")}
                                    </span>
                                  </span>
                                </div>
                                <div
                                  className={ui.className("masters-751", "addeq")}
                                  data-native-key="masters-751"
                                >
                                  <input
                                    className={ui.className("masters-752", "input")}
                                    placeholder={"Add equipment to Steel re-rolling mills"}
                                    data-native-key="masters-752"
                                    value={ui.value("masters-752", "")}
                                    onChange={(event) => ui.change("masters-752", event.target.value, event)}
                                  />
                                  <button
                                    type={"button"}
                                    className={ui.className("masters-753", "btn sm")}
                                    data-native-key="masters-753"
                                    onClick={(event) => ui.activate("masters-753", event)}
                                  >
                                    {ui.text("masters-754", "+ Add")}
                                  </button>
                                </div>
                              </td>
                            </tr>
                          )}
                          {ui.visible("masters-755") && (
                            <tr
                              className={ui.className("masters-755", "prow")}
                              data-plant={"Aluminium & non-ferrous"}
                              data-native-key="masters-755"
                              onClick={(event) => ui.activate("masters-755", event)}
                            >
                              <td data-native-key="masters-756">
                                <b data-native-key="masters-757">
                                  {ui.text("masters-758", "Aluminium & non-ferrous")}
                                </b>
                              </td>
                              <td data-native-key="masters-759">
                                <div
                                  className={ui.className("masters-760", "mchips pc")}
                                  data-native-key="masters-760"
                                >
                                  <span
                                    className={ui.className("masters-761", "chip on mchip")}
                                    data-eq={"Melting / holding furnace"}
                                    data-native-key="masters-761"
                                    onClick={(event) => ui.activate("masters-761", event)}
                                  >
                                    {ui.text("masters-762", "Melting / holding furnace ")}
                                    <span
                                      className={ui.className("masters-763", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-763"
                                    >
                                      {ui.text("masters-764", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-765", "chip on mchip")}
                                    data-eq={"Billet heater"}
                                    data-native-key="masters-765"
                                    onClick={(event) => ui.activate("masters-765", event)}
                                  >
                                    {ui.text("masters-766", "Billet heater ")}
                                    <span
                                      className={ui.className("masters-767", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-767"
                                    >
                                      {ui.text("masters-768", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-769", "chip on mchip")}
                                    data-eq={"Crucible / tilting furnace"}
                                    data-native-key="masters-769"
                                    onClick={(event) => ui.activate("masters-769", event)}
                                  >
                                    {ui.text("masters-770", "Crucible / tilting furnace ")}
                                    <span
                                      className={ui.className("masters-771", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-771"
                                    >
                                      {ui.text("masters-772", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-773", "chip on mchip")}
                                    data-eq={"Homogenising furnace"}
                                    data-native-key="masters-773"
                                    onClick={(event) => ui.activate("masters-773", event)}
                                  >
                                    {ui.text("masters-774", "Homogenising furnace ")}
                                    <span
                                      className={ui.className("masters-775", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-775"
                                    >
                                      {ui.text("masters-776", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-777", "chip on mchip")}
                                    data-eq={"Ageing oven"}
                                    data-native-key="masters-777"
                                    onClick={(event) => ui.activate("masters-777", event)}
                                  >
                                    {ui.text("masters-778", "Ageing oven ")}
                                    <span
                                      className={ui.className("masters-779", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-779"
                                    >
                                      {ui.text("masters-780", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-781", "chip on mchip")}
                                    data-eq={"Die pre-heating"}
                                    data-native-key="masters-781"
                                    onClick={(event) => ui.activate("masters-781", event)}
                                  >
                                    {ui.text("masters-782", "Die pre-heating ")}
                                    <span
                                      className={ui.className("masters-783", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-783"
                                    >
                                      {ui.text("masters-784", "✕")}
                                    </span>
                                  </span>
                                </div>
                                <div
                                  className={ui.className("masters-785", "addeq")}
                                  data-native-key="masters-785"
                                >
                                  <input
                                    className={ui.className("masters-786", "input")}
                                    placeholder={"Add equipment to Aluminium & non-ferrous"}
                                    data-native-key="masters-786"
                                    value={ui.value("masters-786", "")}
                                    onChange={(event) => ui.change("masters-786", event.target.value, event)}
                                  />
                                  <button
                                    type={"button"}
                                    className={ui.className("masters-787", "btn sm")}
                                    data-native-key="masters-787"
                                    onClick={(event) => ui.activate("masters-787", event)}
                                  >
                                    {ui.text("masters-788", "+ Add")}
                                  </button>
                                </div>
                              </td>
                            </tr>
                          )}
                          {ui.visible("masters-789") && (
                            <tr
                              className={ui.className("masters-789", "prow")}
                              data-plant={"Ceramics, tiles & sanitaryware"}
                              data-native-key="masters-789"
                              onClick={(event) => ui.activate("masters-789", event)}
                            >
                              <td data-native-key="masters-790">
                                <b data-native-key="masters-791">
                                  {ui.text("masters-792", "Ceramics, tiles & sanitaryware")}
                                </b>
                              </td>
                              <td data-native-key="masters-793">
                                <div
                                  className={ui.className("masters-794", "mchips pc")}
                                  data-native-key="masters-794"
                                >
                                  <span
                                    className={ui.className("masters-795", "chip on mchip")}
                                    data-eq={"Kiln"}
                                    data-native-key="masters-795"
                                    onClick={(event) => ui.activate("masters-795", event)}
                                  >
                                    {ui.text("masters-796", "Kiln ")}
                                    <span
                                      className={ui.className("masters-797", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-797"
                                    >
                                      {ui.text("masters-798", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-799", "chip on mchip")}
                                    data-eq={"Spray dryer"}
                                    data-native-key="masters-799"
                                    onClick={(event) => ui.activate("masters-799", event)}
                                  >
                                    {ui.text("masters-800", "Spray dryer ")}
                                    <span
                                      className={ui.className("masters-801", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-801"
                                    >
                                      {ui.text("masters-802", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-803", "chip on mchip")}
                                    data-eq={"Kiln (tunnel / shuttle / roller)"}
                                    data-native-key="masters-803"
                                    onClick={(event) => ui.activate("masters-803", event)}
                                  >
                                    {ui.text("masters-804", "Kiln (tunnel / shuttle / roller) ")}
                                    <span
                                      className={ui.className("masters-805", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-805"
                                    >
                                      {ui.text("masters-806", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-807", "chip on mchip")}
                                    data-eq={"Tile dryer (vertical / horizontal)"}
                                    data-native-key="masters-807"
                                    onClick={(event) => ui.activate("masters-807", event)}
                                  >
                                    {ui.text("masters-808", "Tile dryer (vertical / horizontal) ")}
                                    <span
                                      className={ui.className("masters-809", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-809"
                                    >
                                      {ui.text("masters-810", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-811", "chip on mchip")}
                                    data-eq={"Hot-air generator"}
                                    data-native-key="masters-811"
                                    onClick={(event) => ui.activate("masters-811", event)}
                                  >
                                    {ui.text("masters-812", "Hot-air generator ")}
                                    <span
                                      className={ui.className("masters-813", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-813"
                                    >
                                      {ui.text("masters-814", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-815", "chip on mchip")}
                                    data-eq={"Decoration / muffle kiln"}
                                    data-native-key="masters-815"
                                    onClick={(event) => ui.activate("masters-815", event)}
                                  >
                                    {ui.text("masters-816", "Decoration / muffle kiln ")}
                                    <span
                                      className={ui.className("masters-817", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-817"
                                    >
                                      {ui.text("masters-818", "✕")}
                                    </span>
                                  </span>
                                </div>
                                <div
                                  className={ui.className("masters-819", "addeq")}
                                  data-native-key="masters-819"
                                >
                                  <input
                                    className={ui.className("masters-820", "input")}
                                    placeholder={"Add equipment to Ceramics, tiles & sanitary…"}
                                    data-native-key="masters-820"
                                    value={ui.value("masters-820", "")}
                                    onChange={(event) => ui.change("masters-820", event.target.value, event)}
                                  />
                                  <button
                                    type={"button"}
                                    className={ui.className("masters-821", "btn sm")}
                                    data-native-key="masters-821"
                                    onClick={(event) => ui.activate("masters-821", event)}
                                  >
                                    {ui.text("masters-822", "+ Add")}
                                  </button>
                                </div>
                              </td>
                            </tr>
                          )}
                          {ui.visible("masters-823") && (
                            <tr
                              className={ui.className("masters-823", "prow")}
                              data-plant={"Glass"}
                              data-native-key="masters-823"
                              onClick={(event) => ui.activate("masters-823", event)}
                            >
                              <td data-native-key="masters-824">
                                <b data-native-key="masters-825">{ui.text("masters-826", "Glass")}</b>
                              </td>
                              <td data-native-key="masters-827">
                                <div
                                  className={ui.className("masters-828", "mchips pc")}
                                  data-native-key="masters-828"
                                >
                                  <span
                                    className={ui.className("masters-829", "chip on mchip")}
                                    data-eq={"Melting furnace"}
                                    data-native-key="masters-829"
                                    onClick={(event) => ui.activate("masters-829", event)}
                                  >
                                    {ui.text("masters-830", "Melting furnace ")}
                                    <span
                                      className={ui.className("masters-831", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-831"
                                    >
                                      {ui.text("masters-832", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-833", "chip on mchip")}
                                    data-eq={"Annealing lehr"}
                                    data-native-key="masters-833"
                                    onClick={(event) => ui.activate("masters-833", event)}
                                  >
                                    {ui.text("masters-834", "Annealing lehr ")}
                                    <span
                                      className={ui.className("masters-835", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-835"
                                    >
                                      {ui.text("masters-836", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-837", "chip on mchip")}
                                    data-eq={"Forehearth & feeder"}
                                    data-native-key="masters-837"
                                    onClick={(event) => ui.activate("masters-837", event)}
                                  >
                                    {ui.text("masters-838", "Forehearth & feeder ")}
                                    <span
                                      className={ui.className("masters-839", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-839"
                                    >
                                      {ui.text("masters-840", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-841", "chip on mchip")}
                                    data-eq={"Tempering furnace"}
                                    data-native-key="masters-841"
                                    onClick={(event) => ui.activate("masters-841", event)}
                                  >
                                    {ui.text("masters-842", "Tempering furnace ")}
                                    <span
                                      className={ui.className("masters-843", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-843"
                                    >
                                      {ui.text("masters-844", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-845", "chip on mchip")}
                                    data-eq={"Bending furnace"}
                                    data-native-key="masters-845"
                                    onClick={(event) => ui.activate("masters-845", event)}
                                  >
                                    {ui.text("masters-846", "Bending furnace ")}
                                    <span
                                      className={ui.className("masters-847", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-847"
                                    >
                                      {ui.text("masters-848", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-849", "chip on mchip")}
                                    data-eq={"Fire-polishing burners"}
                                    data-native-key="masters-849"
                                    onClick={(event) => ui.activate("masters-849", event)}
                                  >
                                    {ui.text("masters-850", "Fire-polishing burners ")}
                                    <span
                                      className={ui.className("masters-851", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-851"
                                    >
                                      {ui.text("masters-852", "✕")}
                                    </span>
                                  </span>
                                </div>
                                <div
                                  className={ui.className("masters-853", "addeq")}
                                  data-native-key="masters-853"
                                >
                                  <input
                                    className={ui.className("masters-854", "input")}
                                    placeholder={"Add equipment to Glass"}
                                    data-native-key="masters-854"
                                    value={ui.value("masters-854", "")}
                                    onChange={(event) => ui.change("masters-854", event.target.value, event)}
                                  />
                                  <button
                                    type={"button"}
                                    className={ui.className("masters-855", "btn sm")}
                                    data-native-key="masters-855"
                                    onClick={(event) => ui.activate("masters-855", event)}
                                  >
                                    {ui.text("masters-856", "+ Add")}
                                  </button>
                                </div>
                              </td>
                            </tr>
                          )}
                          {ui.visible("masters-857") && (
                            <tr
                              className={ui.className("masters-857", "prow")}
                              data-plant={"Rubber & tyre"}
                              data-native-key="masters-857"
                              onClick={(event) => ui.activate("masters-857", event)}
                            >
                              <td data-native-key="masters-858">
                                <b data-native-key="masters-859">{ui.text("masters-860", "Rubber & tyre")}</b>
                              </td>
                              <td data-native-key="masters-861">
                                <div
                                  className={ui.className("masters-862", "mchips pc")}
                                  data-native-key="masters-862"
                                >
                                  <span
                                    className={ui.className("masters-863", "chip on mchip")}
                                    data-eq={"Boiler"}
                                    data-native-key="masters-863"
                                    onClick={(event) => ui.activate("masters-863", event)}
                                  >
                                    {ui.text("masters-864", "Boiler ")}
                                    <span
                                      className={ui.className("masters-865", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-865"
                                    >
                                      {ui.text("masters-866", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-867", "chip on mchip")}
                                    data-eq={"Curing press heating (steam / thermic fluid)"}
                                    data-native-key="masters-867"
                                    onClick={(event) => ui.activate("masters-867", event)}
                                  >
                                    {ui.text("masters-868", "Curing press heating (steam / thermic fluid) ")}
                                    <span
                                      className={ui.className("masters-869", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-869"
                                    >
                                      {ui.text("masters-870", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-871", "chip on mchip")}
                                    data-eq={"Autoclave"}
                                    data-native-key="masters-871"
                                    onClick={(event) => ui.activate("masters-871", event)}
                                  >
                                    {ui.text("masters-872", "Autoclave ")}
                                    <span
                                      className={ui.className("masters-873", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-873"
                                    >
                                      {ui.text("masters-874", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-875", "chip on mchip")}
                                    data-eq={"Hot-air oven"}
                                    data-native-key="masters-875"
                                    onClick={(event) => ui.activate("masters-875", event)}
                                  >
                                    {ui.text("masters-876", "Hot-air oven ")}
                                    <span
                                      className={ui.className("masters-877", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-877"
                                    >
                                      {ui.text("masters-878", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-879", "chip on mchip")}
                                    data-eq={"Retreading chamber"}
                                    data-native-key="masters-879"
                                    onClick={(event) => ui.activate("masters-879", event)}
                                  >
                                    {ui.text("masters-880", "Retreading chamber ")}
                                    <span
                                      className={ui.className("masters-881", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-881"
                                    >
                                      {ui.text("masters-882", "✕")}
                                    </span>
                                  </span>
                                </div>
                                <div
                                  className={ui.className("masters-883", "addeq")}
                                  data-native-key="masters-883"
                                >
                                  <input
                                    className={ui.className("masters-884", "input")}
                                    placeholder={"Add equipment to Rubber & tyre"}
                                    data-native-key="masters-884"
                                    value={ui.value("masters-884", "")}
                                    onChange={(event) => ui.change("masters-884", event.target.value, event)}
                                  />
                                  <button
                                    type={"button"}
                                    className={ui.className("masters-885", "btn sm")}
                                    data-native-key="masters-885"
                                    onClick={(event) => ui.activate("masters-885", event)}
                                  >
                                    {ui.text("masters-886", "+ Add")}
                                  </button>
                                </div>
                              </td>
                            </tr>
                          )}
                          {ui.visible("masters-887") && (
                            <tr
                              className={ui.className("masters-887", "prow")}
                              data-plant={"Paper & corrugated packaging"}
                              data-native-key="masters-887"
                              onClick={(event) => ui.activate("masters-887", event)}
                            >
                              <td data-native-key="masters-888">
                                <b data-native-key="masters-889">
                                  {ui.text("masters-890", "Paper & corrugated packaging")}
                                </b>
                              </td>
                              <td data-native-key="masters-891">
                                <div
                                  className={ui.className("masters-892", "mchips pc")}
                                  data-native-key="masters-892"
                                >
                                  <span
                                    className={ui.className("masters-893", "chip on mchip")}
                                    data-eq={"Boiler"}
                                    data-native-key="masters-893"
                                    onClick={(event) => ui.activate("masters-893", event)}
                                  >
                                    {ui.text("masters-894", "Boiler ")}
                                    <span
                                      className={ui.className("masters-895", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-895"
                                    >
                                      {ui.text("masters-896", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-897", "chip on mchip")}
                                    data-eq={"Yankee hood burner"}
                                    data-native-key="masters-897"
                                    onClick={(event) => ui.activate("masters-897", event)}
                                  >
                                    {ui.text("masters-898", "Yankee hood burner ")}
                                    <span
                                      className={ui.className("masters-899", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-899"
                                    >
                                      {ui.text("masters-900", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-901", "chip on mchip")}
                                    data-eq={"Dryer cylinders (steam)"}
                                    data-native-key="masters-901"
                                    onClick={(event) => ui.activate("masters-901", event)}
                                  >
                                    {ui.text("masters-902", "Dryer cylinders (steam) ")}
                                    <span
                                      className={ui.className("masters-903", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-903"
                                    >
                                      {ui.text("masters-904", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-905", "chip on mchip")}
                                    data-eq={"Corrugator steam boiler"}
                                    data-native-key="masters-905"
                                    onClick={(event) => ui.activate("masters-905", event)}
                                  >
                                    {ui.text("masters-906", "Corrugator steam boiler ")}
                                    <span
                                      className={ui.className("masters-907", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-907"
                                    >
                                      {ui.text("masters-908", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-909", "chip on mchip")}
                                    data-eq={"Thermic fluid heater (calenders)"}
                                    data-native-key="masters-909"
                                    onClick={(event) => ui.activate("masters-909", event)}
                                  >
                                    {ui.text("masters-910", "Thermic fluid heater (calenders) ")}
                                    <span
                                      className={ui.className("masters-911", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-911"
                                    >
                                      {ui.text("masters-912", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-913", "chip on mchip")}
                                    data-eq={"Hot-air dryer hood"}
                                    data-native-key="masters-913"
                                    onClick={(event) => ui.activate("masters-913", event)}
                                  >
                                    {ui.text("masters-914", "Hot-air dryer hood ")}
                                    <span
                                      className={ui.className("masters-915", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-915"
                                    >
                                      {ui.text("masters-916", "✕")}
                                    </span>
                                  </span>
                                </div>
                                <div
                                  className={ui.className("masters-917", "addeq")}
                                  data-native-key="masters-917"
                                >
                                  <input
                                    className={ui.className("masters-918", "input")}
                                    placeholder={"Add equipment to Paper & corrugated packaging"}
                                    data-native-key="masters-918"
                                    value={ui.value("masters-918", "")}
                                    onChange={(event) => ui.change("masters-918", event.target.value, event)}
                                  />
                                  <button
                                    type={"button"}
                                    className={ui.className("masters-919", "btn sm")}
                                    data-native-key="masters-919"
                                    onClick={(event) => ui.activate("masters-919", event)}
                                  >
                                    {ui.text("masters-920", "+ Add")}
                                  </button>
                                </div>
                              </td>
                            </tr>
                          )}
                          {ui.visible("masters-921") && (
                            <tr
                              className={ui.className("masters-921", "prow")}
                              data-plant={"Distillery & brewery"}
                              data-native-key="masters-921"
                              onClick={(event) => ui.activate("masters-921", event)}
                            >
                              <td data-native-key="masters-922">
                                <b data-native-key="masters-923">
                                  {ui.text("masters-924", "Distillery & brewery")}
                                </b>
                              </td>
                              <td data-native-key="masters-925">
                                <div
                                  className={ui.className("masters-926", "mchips pc")}
                                  data-native-key="masters-926"
                                >
                                  <span
                                    className={ui.className("masters-927", "chip on mchip")}
                                    data-eq={"Boiler"}
                                    data-native-key="masters-927"
                                    onClick={(event) => ui.activate("masters-927", event)}
                                  >
                                    {ui.text("masters-928", "Boiler ")}
                                    <span
                                      className={ui.className("masters-929", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-929"
                                    >
                                      {ui.text("masters-930", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-931", "chip on mchip")}
                                    data-eq={"Still reboiler"}
                                    data-native-key="masters-931"
                                    onClick={(event) => ui.activate("masters-931", event)}
                                  >
                                    {ui.text("masters-932", "Still reboiler ")}
                                    <span
                                      className={ui.className("masters-933", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-933"
                                    >
                                      {ui.text("masters-934", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-935", "chip on mchip")}
                                    data-eq={"Spent-wash concentrator / incineration boiler"}
                                    data-native-key="masters-935"
                                    onClick={(event) => ui.activate("masters-935", event)}
                                  >
                                    {ui.text("masters-936", "Spent-wash concentrator / incineration boiler ")}
                                    <span
                                      className={ui.className("masters-937", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-937"
                                    >
                                      {ui.text("masters-938", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-939", "chip on mchip")}
                                    data-eq={"Hot-water generator"}
                                    data-native-key="masters-939"
                                    onClick={(event) => ui.activate("masters-939", event)}
                                  >
                                    {ui.text("masters-940", "Hot-water generator ")}
                                    <span
                                      className={ui.className("masters-941", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-941"
                                    >
                                      {ui.text("masters-942", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-943", "chip on mchip")}
                                    data-eq={"Malt kiln burner"}
                                    data-native-key="masters-943"
                                    onClick={(event) => ui.activate("masters-943", event)}
                                  >
                                    {ui.text("masters-944", "Malt kiln burner ")}
                                    <span
                                      className={ui.className("masters-945", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-945"
                                    >
                                      {ui.text("masters-946", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-947", "chip on mchip")}
                                    data-eq={"Wort kettle"}
                                    data-native-key="masters-947"
                                    onClick={(event) => ui.activate("masters-947", event)}
                                  >
                                    {ui.text("masters-948", "Wort kettle ")}
                                    <span
                                      className={ui.className("masters-949", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-949"
                                    >
                                      {ui.text("masters-950", "✕")}
                                    </span>
                                  </span>
                                </div>
                                <div
                                  className={ui.className("masters-951", "addeq")}
                                  data-native-key="masters-951"
                                >
                                  <input
                                    className={ui.className("masters-952", "input")}
                                    placeholder={"Add equipment to Distillery & brewery"}
                                    data-native-key="masters-952"
                                    value={ui.value("masters-952", "")}
                                    onChange={(event) => ui.change("masters-952", event.target.value, event)}
                                  />
                                  <button
                                    type={"button"}
                                    className={ui.className("masters-953", "btn sm")}
                                    data-native-key="masters-953"
                                    onClick={(event) => ui.activate("masters-953", event)}
                                  >
                                    {ui.text("masters-954", "+ Add")}
                                  </button>
                                </div>
                              </td>
                            </tr>
                          )}
                          {ui.visible("masters-955") && (
                            <tr
                              className={ui.className("masters-955", "prow")}
                              data-plant={"Hotels, hospitals & laundries"}
                              data-native-key="masters-955"
                              onClick={(event) => ui.activate("masters-955", event)}
                            >
                              <td data-native-key="masters-956">
                                <b data-native-key="masters-957">
                                  {ui.text("masters-958", "Hotels, hospitals & laundries")}
                                </b>
                              </td>
                              <td data-native-key="masters-959">
                                <div
                                  className={ui.className("masters-960", "mchips pc")}
                                  data-native-key="masters-960"
                                >
                                  <span
                                    className={ui.className("masters-961", "chip on mchip")}
                                    data-eq={"Boiler"}
                                    data-native-key="masters-961"
                                    onClick={(event) => ui.activate("masters-961", event)}
                                  >
                                    {ui.text("masters-962", "Boiler ")}
                                    <span
                                      className={ui.className("masters-963", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-963"
                                    >
                                      {ui.text("masters-964", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-965", "chip on mchip")}
                                    data-eq={"Hot water generator"}
                                    data-native-key="masters-965"
                                    onClick={(event) => ui.activate("masters-965", event)}
                                  >
                                    {ui.text("masters-966", "Hot water generator ")}
                                    <span
                                      className={ui.className("masters-967", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-967"
                                    >
                                      {ui.text("masters-968", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-969", "chip on mchip")}
                                    data-eq={"Laundry flatwork ironer"}
                                    data-native-key="masters-969"
                                    onClick={(event) => ui.activate("masters-969", event)}
                                  >
                                    {ui.text("masters-970", "Laundry flatwork ironer ")}
                                    <span
                                      className={ui.className("masters-971", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-971"
                                    >
                                      {ui.text("masters-972", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-973", "chip on mchip")}
                                    data-eq={"Tumble dryer"}
                                    data-native-key="masters-973"
                                    onClick={(event) => ui.activate("masters-973", event)}
                                  >
                                    {ui.text("masters-974", "Tumble dryer ")}
                                    <span
                                      className={ui.className("masters-975", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-975"
                                    >
                                      {ui.text("masters-976", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-977", "chip on mchip")}
                                    data-eq={"Bulk cooking range / tandoor"}
                                    data-native-key="masters-977"
                                    onClick={(event) => ui.activate("masters-977", event)}
                                  >
                                    {ui.text("masters-978", "Bulk cooking range / tandoor ")}
                                    <span
                                      className={ui.className("masters-979", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-979"
                                    >
                                      {ui.text("masters-980", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-981", "chip on mchip")}
                                    data-eq={"Autoclave / CSSD steam"}
                                    data-native-key="masters-981"
                                    onClick={(event) => ui.activate("masters-981", event)}
                                  >
                                    {ui.text("masters-982", "Autoclave / CSSD steam ")}
                                    <span
                                      className={ui.className("masters-983", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-983"
                                    >
                                      {ui.text("masters-984", "✕")}
                                    </span>
                                  </span>
                                </div>
                                <div
                                  className={ui.className("masters-985", "addeq")}
                                  data-native-key="masters-985"
                                >
                                  <input
                                    className={ui.className("masters-986", "input")}
                                    placeholder={"Add equipment to Hotels, hospitals & laundr…"}
                                    data-native-key="masters-986"
                                    value={ui.value("masters-986", "")}
                                    onChange={(event) => ui.change("masters-986", event.target.value, event)}
                                  />
                                  <button
                                    type={"button"}
                                    className={ui.className("masters-987", "btn sm")}
                                    data-native-key="masters-987"
                                    onClick={(event) => ui.activate("masters-987", event)}
                                  >
                                    {ui.text("masters-988", "+ Add")}
                                  </button>
                                </div>
                              </td>
                            </tr>
                          )}
                          {ui.visible("masters-989") && (
                            <tr
                              className={ui.className("masters-989", "prow")}
                              data-plant={"Agro processing (rice, spices, tea, seeds)"}
                              data-native-key="masters-989"
                              onClick={(event) => ui.activate("masters-989", event)}
                            >
                              <td data-native-key="masters-990">
                                <b data-native-key="masters-991">
                                  {ui.text("masters-992", "Agro processing (rice, spices, tea, seeds)")}
                                </b>
                              </td>
                              <td data-native-key="masters-993">
                                <div
                                  className={ui.className("masters-994", "mchips pc")}
                                  data-native-key="masters-994"
                                >
                                  <span
                                    className={ui.className("masters-995", "chip on mchip")}
                                    data-eq={"Dryer"}
                                    data-native-key="masters-995"
                                    onClick={(event) => ui.activate("masters-995", event)}
                                  >
                                    {ui.text("masters-996", "Dryer ")}
                                    <span
                                      className={ui.className("masters-997", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-997"
                                    >
                                      {ui.text("masters-998", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-999", "chip on mchip")}
                                    data-eq={"Parboiling boiler"}
                                    data-native-key="masters-999"
                                    onClick={(event) => ui.activate("masters-999", event)}
                                  >
                                    {ui.text("masters-1000", "Parboiling boiler ")}
                                    <span
                                      className={ui.className("masters-1001", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-1001"
                                    >
                                      {ui.text("masters-1002", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-1003", "chip on mchip")}
                                    data-eq={"Husk-fired boiler"}
                                    data-native-key="masters-1003"
                                    onClick={(event) => ui.activate("masters-1003", event)}
                                  >
                                    {ui.text("masters-1004", "Husk-fired boiler ")}
                                    <span
                                      className={ui.className("masters-1005", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-1005"
                                    >
                                      {ui.text("masters-1006", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-1007", "chip on mchip")}
                                    data-eq={"Rice mill dryer"}
                                    data-native-key="masters-1007"
                                    onClick={(event) => ui.activate("masters-1007", event)}
                                  >
                                    {ui.text("masters-1008", "Rice mill dryer ")}
                                    <span
                                      className={ui.className("masters-1009", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-1009"
                                    >
                                      {ui.text("masters-1010", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-1011", "chip on mchip")}
                                    data-eq={"Spice roaster / sterilizer"}
                                    data-native-key="masters-1011"
                                    onClick={(event) => ui.activate("masters-1011", event)}
                                  >
                                    {ui.text("masters-1012", "Spice roaster / sterilizer ")}
                                    <span
                                      className={ui.className("masters-1013", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-1013"
                                    >
                                      {ui.text("masters-1014", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-1015", "chip on mchip")}
                                    data-eq={"Tea dryer (fluid-bed)"}
                                    data-native-key="masters-1015"
                                    onClick={(event) => ui.activate("masters-1015", event)}
                                  >
                                    {ui.text("masters-1016", "Tea dryer (fluid-bed) ")}
                                    <span
                                      className={ui.className("masters-1017", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-1017"
                                    >
                                      {ui.text("masters-1018", "✕")}
                                    </span>
                                  </span>
                                </div>
                                <div
                                  className={ui.className("masters-1019", "addeq")}
                                  data-native-key="masters-1019"
                                >
                                  <input
                                    className={ui.className("masters-1020", "input")}
                                    placeholder={"Add equipment to Agro processing (rice, spi…"}
                                    data-native-key="masters-1020"
                                    value={ui.value("masters-1020", "")}
                                    onChange={(event) => ui.change("masters-1020", event.target.value, event)}
                                  />
                                  <button
                                    type={"button"}
                                    className={ui.className("masters-1021", "btn sm")}
                                    data-native-key="masters-1021"
                                    onClick={(event) => ui.activate("masters-1021", event)}
                                  >
                                    {ui.text("masters-1022", "+ Add")}
                                  </button>
                                </div>
                              </td>
                            </tr>
                          )}
                          {ui.visible("masters-1023") && (
                            <tr
                              className={ui.className("masters-1023", "prow")}
                              data-plant={"Plastics & PVC"}
                              data-native-key="masters-1023"
                              onClick={(event) => ui.activate("masters-1023", event)}
                            >
                              <td data-native-key="masters-1024">
                                <b data-native-key="masters-1025">
                                  {ui.text("masters-1026", "Plastics & PVC")}
                                </b>
                              </td>
                              <td data-native-key="masters-1027">
                                <div
                                  className={ui.className("masters-1028", "mchips pc")}
                                  data-native-key="masters-1028"
                                >
                                  <span
                                    className={ui.className("masters-1029", "chip on mchip")}
                                    data-eq={"Thermic fluid heater"}
                                    data-native-key="masters-1029"
                                    onClick={(event) => ui.activate("masters-1029", event)}
                                  >
                                    {ui.text("masters-1030", "Thermic fluid heater ")}
                                    <span
                                      className={ui.className("masters-1031", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-1031"
                                    >
                                      {ui.text("masters-1032", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-1033", "chip on mchip")}
                                    data-eq={"Calender roll heating (thermic fluid)"}
                                    data-native-key="masters-1033"
                                    onClick={(event) => ui.activate("masters-1033", event)}
                                  >
                                    {ui.text("masters-1034", "Calender roll heating (thermic fluid) ")}
                                    <span
                                      className={ui.className("masters-1035", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-1035"
                                    >
                                      {ui.text("masters-1036", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-1037", "chip on mchip")}
                                    data-eq={"Hopper / resin dryer"}
                                    data-native-key="masters-1037"
                                    onClick={(event) => ui.activate("masters-1037", event)}
                                  >
                                    {ui.text("masters-1038", "Hopper / resin dryer ")}
                                    <span
                                      className={ui.className("masters-1039", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-1039"
                                    >
                                      {ui.text("masters-1040", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-1041", "chip on mchip")}
                                    data-eq={"Thermoforming oven"}
                                    data-native-key="masters-1041"
                                    onClick={(event) => ui.activate("masters-1041", event)}
                                  >
                                    {ui.text("masters-1042", "Thermoforming oven ")}
                                    <span
                                      className={ui.className("masters-1043", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-1043"
                                    >
                                      {ui.text("masters-1044", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-1045", "chip on mchip")}
                                    data-eq={"Boiler"}
                                    data-native-key="masters-1045"
                                    onClick={(event) => ui.activate("masters-1045", event)}
                                  >
                                    {ui.text("masters-1046", "Boiler ")}
                                    <span
                                      className={ui.className("masters-1047", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-1047"
                                    >
                                      {ui.text("masters-1048", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-1049", "chip on mchip")}
                                    data-eq={"Hot-air generator"}
                                    data-native-key="masters-1049"
                                    onClick={(event) => ui.activate("masters-1049", event)}
                                  >
                                    {ui.text("masters-1050", "Hot-air generator ")}
                                    <span
                                      className={ui.className("masters-1051", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-1051"
                                    >
                                      {ui.text("masters-1052", "✕")}
                                    </span>
                                  </span>
                                </div>
                                <div
                                  className={ui.className("masters-1053", "addeq")}
                                  data-native-key="masters-1053"
                                >
                                  <input
                                    className={ui.className("masters-1054", "input")}
                                    placeholder={"Add equipment to Plastics & PVC"}
                                    data-native-key="masters-1054"
                                    value={ui.value("masters-1054", "")}
                                    onChange={(event) => ui.change("masters-1054", event.target.value, event)}
                                  />
                                  <button
                                    type={"button"}
                                    className={ui.className("masters-1055", "btn sm")}
                                    data-native-key="masters-1055"
                                    onClick={(event) => ui.activate("masters-1055", event)}
                                  >
                                    {ui.text("masters-1056", "+ Add")}
                                  </button>
                                </div>
                              </td>
                            </tr>
                          )}
                          {ui.visible("masters-1057") && (
                            <tr
                              data-native-key="masters-1057"
                              onClick={(event) => ui.activate("masters-1057", event)}
                            >
                              <td data-native-key="masters-1058">
                                <b data-native-key="masters-1059">{ui.text("masters-1060", "Other")}</b>
                              </td>
                              <td data-native-key="masters-1061">
                                <span
                                  className={ui.className("masters-1062", "muted")}
                                  data-native-key="masters-1062"
                                >
                                  {ui.text("masters-1063", "You type the industry and equipment")}
                                </span>
                              </td>
                            </tr>
                          )}
                        </>,
                      )}
                    </tbody>
                  </table>
                </div>
                {ui.text("masters-1064", "\n  ")}
              </div>
              {ui.text("masters-1065", "\n  ")}
              <div className={ui.className("masters-1066", "card v11box")} data-native-key="masters-1066">
                <h3
                  className={ui.className("masters-1067", "v11h")}
                  aria-expanded={"true"}
                  tabIndex={"0"}
                  data-native-key="masters-1067"
                  onClick={(event) => ui.fold("masters-1067", event)}
                >
                  {ui.text("masters-1068", "More plant types ")}
                  <small data-native-key="masters-1069">
                    {ui.text("masters-1070", "37 extended — Admin can enable")}
                  </small>
                  <span className={ui.className("masters-1071", "mk")} data-native-key="masters-1071">
                    {ui.text("masters-1072", "3")}
                  </span>
                  <button
                    type={"button"}
                    className={ui.className("masters-1073", "v11chev")}
                    aria-label={"Fold or open this box"}
                    tabIndex={"-1"}
                    data-native-key="masters-1073"
                    onClick={(event) => ui.activate("masters-1073", event)}
                  ></button>
                </h3>
                {ui.text("masters-1074", "\n    ")}
                <div
                  className={ui.className("masters-1075", "tablewrap")}
                  style={{ border: "0" }}
                  data-native-key="masters-1075"
                >
                  <table style={{ minWidth: "0", fontSize: "12px" }} data-native-key="masters-1076">
                    <thead data-native-key="masters-1077">
                      <tr
                        data-native-key="masters-1078"
                        onClick={(event) => ui.activate("masters-1078", event)}
                      >
                        <th
                          style={{ width: "30%" }}
                          className={ui.className("masters-1079", "gs-h")}
                          tabIndex={"0"}
                          title={"Sort by Plant type"}
                          aria-sort={"none"}
                          data-native-key="masters-1079"
                          onClick={(event) => ui.activate("masters-1079", event)}
                        >
                          {ui.text("masters-1080", "Plant type")}
                        </th>
                        <th
                          className={ui.className("masters-1081", "gs-h")}
                          tabIndex={"0"}
                          title={"Sort by Main equipment to change for LPG"}
                          aria-sort={"none"}
                          data-native-key="masters-1081"
                          onClick={(event) => ui.activate("masters-1081", event)}
                        >
                          {ui.text("masters-1082", "Main equipment to change for LPG")}
                        </th>
                      </tr>
                    </thead>
                    <tbody data-native-key="masters-1083">
                      {ui.rows(
                        "masters-1083",
                        <>
                          {ui.visible("masters-1084") && (
                            <tr
                              className={ui.className("masters-1084", "prow")}
                              data-plant={"Bitumen emulsion / modified bitumen"}
                              data-native-key="masters-1084"
                              onClick={(event) => ui.activate("masters-1084", event)}
                            >
                              <td data-native-key="masters-1085">
                                <b data-native-key="masters-1086">
                                  {ui.text("masters-1087", "Bitumen emulsion / modified bitumen")}
                                </b>
                              </td>
                              <td data-native-key="masters-1088">
                                <div
                                  className={ui.className("masters-1089", "mchips pc")}
                                  data-native-key="masters-1089"
                                >
                                  <span
                                    className={ui.className("masters-1090", "chip on mchip")}
                                    data-eq={"Bitumen tank heater"}
                                    data-native-key="masters-1090"
                                    onClick={(event) => ui.activate("masters-1090", event)}
                                  >
                                    {ui.text("masters-1091", "Bitumen tank heater ")}
                                    <span
                                      className={ui.className("masters-1092", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-1092"
                                    >
                                      {ui.text("masters-1093", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-1094", "chip on mchip")}
                                    data-eq={"Boiler"}
                                    data-native-key="masters-1094"
                                    onClick={(event) => ui.activate("masters-1094", event)}
                                  >
                                    {ui.text("masters-1095", "Boiler ")}
                                    <span
                                      className={ui.className("masters-1096", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-1096"
                                    >
                                      {ui.text("masters-1097", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-1098", "chip on mchip")}
                                    data-eq={"Bitumen heating coil (TFH)"}
                                    data-native-key="masters-1098"
                                    onClick={(event) => ui.activate("masters-1098", event)}
                                  >
                                    {ui.text("masters-1099", "Bitumen heating coil (TFH) ")}
                                    <span
                                      className={ui.className("masters-1100", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-1100"
                                    >
                                      {ui.text("masters-1101", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-1102", "chip on mchip")}
                                    data-eq={"Colloid-mill hot-water heater"}
                                    data-native-key="masters-1102"
                                    onClick={(event) => ui.activate("masters-1102", event)}
                                  >
                                    {ui.text("masters-1103", "Colloid-mill hot-water heater ")}
                                    <span
                                      className={ui.className("masters-1104", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-1104"
                                    >
                                      {ui.text("masters-1105", "✕")}
                                    </span>
                                  </span>
                                </div>
                                <div
                                  className={ui.className("masters-1106", "addeq")}
                                  data-native-key="masters-1106"
                                >
                                  <input
                                    className={ui.className("masters-1107", "input")}
                                    placeholder={"Add equipment to Bitumen emulsion / modifie…"}
                                    data-native-key="masters-1107"
                                    value={ui.value("masters-1107", "")}
                                    onChange={(event) => ui.change("masters-1107", event.target.value, event)}
                                  />
                                  <button
                                    type={"button"}
                                    className={ui.className("masters-1108", "btn sm")}
                                    data-native-key="masters-1108"
                                    onClick={(event) => ui.activate("masters-1108", event)}
                                  >
                                    {ui.text("masters-1109", "+ Add")}
                                  </button>
                                </div>
                              </td>
                            </tr>
                          )}
                          {ui.visible("masters-1110") && (
                            <tr
                              className={ui.className("masters-1110", "prow")}
                              data-plant={"Ready-mix concrete / aggregate & sand drying"}
                              data-native-key="masters-1110"
                              onClick={(event) => ui.activate("masters-1110", event)}
                            >
                              <td data-native-key="masters-1111">
                                <b data-native-key="masters-1112">
                                  {ui.text("masters-1113", "Ready-mix concrete / aggregate & sand drying")}
                                </b>
                              </td>
                              <td data-native-key="masters-1114">
                                <div
                                  className={ui.className("masters-1115", "mchips pc")}
                                  data-native-key="masters-1115"
                                >
                                  <span
                                    className={ui.className("masters-1116", "chip on mchip")}
                                    data-eq={"Sand / aggregate dryer"}
                                    data-native-key="masters-1116"
                                    onClick={(event) => ui.activate("masters-1116", event)}
                                  >
                                    {ui.text("masters-1117", "Sand / aggregate dryer ")}
                                    <span
                                      className={ui.className("masters-1118", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-1118"
                                    >
                                      {ui.text("masters-1119", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-1120", "chip on mchip")}
                                    data-eq={"Hot-water boiler for winter batching"}
                                    data-native-key="masters-1120"
                                    onClick={(event) => ui.activate("masters-1120", event)}
                                  >
                                    {ui.text("masters-1121", "Hot-water boiler for winter batching ")}
                                    <span
                                      className={ui.className("masters-1122", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-1122"
                                    >
                                      {ui.text("masters-1123", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-1124", "chip on mchip")}
                                    data-eq={"Rotary aggregate dryer"}
                                    data-native-key="masters-1124"
                                    onClick={(event) => ui.activate("masters-1124", event)}
                                  >
                                    {ui.text("masters-1125", "Rotary aggregate dryer ")}
                                    <span
                                      className={ui.className("masters-1126", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-1126"
                                    >
                                      {ui.text("masters-1127", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-1128", "chip on mchip")}
                                    data-eq={"Rotary sand dryer"}
                                    data-native-key="masters-1128"
                                    onClick={(event) => ui.activate("masters-1128", event)}
                                  >
                                    {ui.text("masters-1129", "Rotary sand dryer ")}
                                    <span
                                      className={ui.className("masters-1130", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-1130"
                                    >
                                      {ui.text("masters-1131", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-1132", "chip on mchip")}
                                    data-eq={"Fluid-bed sand dryer"}
                                    data-native-key="masters-1132"
                                    onClick={(event) => ui.activate("masters-1132", event)}
                                  >
                                    {ui.text("masters-1133", "Fluid-bed sand dryer ")}
                                    <span
                                      className={ui.className("masters-1134", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-1134"
                                    >
                                      {ui.text("masters-1135", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-1136", "chip on mchip")}
                                    data-eq={"Aggregate heater (winter)"}
                                    data-native-key="masters-1136"
                                    onClick={(event) => ui.activate("masters-1136", event)}
                                  >
                                    {ui.text("masters-1137", "Aggregate heater (winter) ")}
                                    <span
                                      className={ui.className("masters-1138", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-1138"
                                    >
                                      {ui.text("masters-1139", "✕")}
                                    </span>
                                  </span>
                                </div>
                                <div
                                  className={ui.className("masters-1140", "addeq")}
                                  data-native-key="masters-1140"
                                >
                                  <input
                                    className={ui.className("masters-1141", "input")}
                                    placeholder={"Add equipment to Ready-mix concrete / aggre…"}
                                    data-native-key="masters-1141"
                                    value={ui.value("masters-1141", "")}
                                    onChange={(event) => ui.change("masters-1141", event.target.value, event)}
                                  />
                                  <button
                                    type={"button"}
                                    className={ui.className("masters-1142", "btn sm")}
                                    data-native-key="masters-1142"
                                    onClick={(event) => ui.activate("masters-1142", event)}
                                  >
                                    {ui.text("masters-1143", "+ Add")}
                                  </button>
                                </div>
                              </td>
                            </tr>
                          )}
                          {ui.visible("masters-1144") && (
                            <tr
                              className={ui.className("masters-1144", "prow")}
                              data-plant={"Precast concrete / AAC blocks"}
                              data-native-key="masters-1144"
                              onClick={(event) => ui.activate("masters-1144", event)}
                            >
                              <td data-native-key="masters-1145">
                                <b data-native-key="masters-1146">
                                  {ui.text("masters-1147", "Precast concrete / AAC blocks")}
                                </b>
                              </td>
                              <td data-native-key="masters-1148">
                                <div
                                  className={ui.className("masters-1149", "mchips pc")}
                                  data-native-key="masters-1149"
                                >
                                  <span
                                    className={ui.className("masters-1150", "chip on mchip")}
                                    data-eq={"Steam boiler (curing / autoclave)"}
                                    data-native-key="masters-1150"
                                    onClick={(event) => ui.activate("masters-1150", event)}
                                  >
                                    {ui.text("masters-1151", "Steam boiler (curing / autoclave) ")}
                                    <span
                                      className={ui.className("masters-1152", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-1152"
                                    >
                                      {ui.text("masters-1153", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-1154", "chip on mchip")}
                                    data-eq={"Autoclave"}
                                    data-native-key="masters-1154"
                                    onClick={(event) => ui.activate("masters-1154", event)}
                                  >
                                    {ui.text("masters-1155", "Autoclave ")}
                                    <span
                                      className={ui.className("masters-1156", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-1156"
                                    >
                                      {ui.text("masters-1157", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-1158", "chip on mchip")}
                                    data-eq={"Curing chamber heater"}
                                    data-native-key="masters-1158"
                                    onClick={(event) => ui.activate("masters-1158", event)}
                                  >
                                    {ui.text("masters-1159", "Curing chamber heater ")}
                                    <span
                                      className={ui.className("masters-1160", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-1160"
                                    >
                                      {ui.text("masters-1161", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-1162", "chip on mchip")}
                                    data-eq={"Hot-water generator for mould heating"}
                                    data-native-key="masters-1162"
                                    onClick={(event) => ui.activate("masters-1162", event)}
                                  >
                                    {ui.text("masters-1163", "Hot-water generator for mould heating ")}
                                    <span
                                      className={ui.className("masters-1164", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-1164"
                                    >
                                      {ui.text("masters-1165", "✕")}
                                    </span>
                                  </span>
                                </div>
                                <div
                                  className={ui.className("masters-1166", "addeq")}
                                  data-native-key="masters-1166"
                                >
                                  <input
                                    className={ui.className("masters-1167", "input")}
                                    placeholder={"Add equipment to Precast concrete / AAC blo…"}
                                    data-native-key="masters-1167"
                                    value={ui.value("masters-1167", "")}
                                    onChange={(event) => ui.change("masters-1167", event.target.value, event)}
                                  />
                                  <button
                                    type={"button"}
                                    className={ui.className("masters-1168", "btn sm")}
                                    data-native-key="masters-1168"
                                    onClick={(event) => ui.activate("masters-1168", event)}
                                  >
                                    {ui.text("masters-1169", "+ Add")}
                                  </button>
                                </div>
                              </td>
                            </tr>
                          )}
                          {ui.visible("masters-1170") && (
                            <tr
                              className={ui.className("masters-1170", "prow")}
                              data-plant={"Cement & lime (mini kilns)"}
                              data-native-key="masters-1170"
                              onClick={(event) => ui.activate("masters-1170", event)}
                            >
                              <td data-native-key="masters-1171">
                                <b data-native-key="masters-1172">
                                  {ui.text("masters-1173", "Cement & lime (mini kilns)")}
                                </b>
                              </td>
                              <td data-native-key="masters-1174">
                                <div
                                  className={ui.className("masters-1175", "mchips pc")}
                                  data-native-key="masters-1175"
                                >
                                  <span
                                    className={ui.className("masters-1176", "chip on mchip")}
                                    data-eq={"Rotary / vertical kiln burner"}
                                    data-native-key="masters-1176"
                                    onClick={(event) => ui.activate("masters-1176", event)}
                                  >
                                    {ui.text("masters-1177", "Rotary / vertical kiln burner ")}
                                    <span
                                      className={ui.className("masters-1178", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-1178"
                                    >
                                      {ui.text("masters-1179", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-1180", "chip on mchip")}
                                    data-eq={"Hot air generator"}
                                    data-native-key="masters-1180"
                                    onClick={(event) => ui.activate("masters-1180", event)}
                                  >
                                    {ui.text("masters-1181", "Hot air generator ")}
                                    <span
                                      className={ui.className("masters-1182", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-1182"
                                    >
                                      {ui.text("masters-1183", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-1184", "chip on mchip")}
                                    data-eq={"Lime kiln burner"}
                                    data-native-key="masters-1184"
                                    onClick={(event) => ui.activate("masters-1184", event)}
                                  >
                                    {ui.text("masters-1185", "Lime kiln burner ")}
                                    <span
                                      className={ui.className("masters-1186", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-1186"
                                    >
                                      {ui.text("masters-1187", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-1188", "chip on mchip")}
                                    data-eq={"Raw-meal dryer"}
                                    data-native-key="masters-1188"
                                    onClick={(event) => ui.activate("masters-1188", event)}
                                  >
                                    {ui.text("masters-1189", "Raw-meal dryer ")}
                                    <span
                                      className={ui.className("masters-1190", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-1190"
                                    >
                                      {ui.text("masters-1191", "✕")}
                                    </span>
                                  </span>
                                </div>
                                <div
                                  className={ui.className("masters-1192", "addeq")}
                                  data-native-key="masters-1192"
                                >
                                  <input
                                    className={ui.className("masters-1193", "input")}
                                    placeholder={"Add equipment to Cement & lime (mini kilns)"}
                                    data-native-key="masters-1193"
                                    value={ui.value("masters-1193", "")}
                                    onChange={(event) => ui.change("masters-1193", event.target.value, event)}
                                  />
                                  <button
                                    type={"button"}
                                    className={ui.className("masters-1194", "btn sm")}
                                    data-native-key="masters-1194"
                                    onClick={(event) => ui.activate("masters-1194", event)}
                                  >
                                    {ui.text("masters-1195", "+ Add")}
                                  </button>
                                </div>
                              </td>
                            </tr>
                          )}
                          {ui.visible("masters-1196") && (
                            <tr
                              className={ui.className("masters-1196", "prow")}
                              data-plant={"Wire drawing & annealing"}
                              data-native-key="masters-1196"
                              onClick={(event) => ui.activate("masters-1196", event)}
                            >
                              <td data-native-key="masters-1197">
                                <b data-native-key="masters-1198">
                                  {ui.text("masters-1199", "Wire drawing & annealing")}
                                </b>
                              </td>
                              <td data-native-key="masters-1200">
                                <div
                                  className={ui.className("masters-1201", "mchips pc")}
                                  data-native-key="masters-1201"
                                >
                                  <span
                                    className={ui.className("masters-1202", "chip on mchip")}
                                    data-eq={"Annealing furnace"}
                                    data-native-key="masters-1202"
                                    onClick={(event) => ui.activate("masters-1202", event)}
                                  >
                                    {ui.text("masters-1203", "Annealing furnace ")}
                                    <span
                                      className={ui.className("masters-1204", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-1204"
                                    >
                                      {ui.text("masters-1205", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-1206", "chip on mchip")}
                                    data-eq={"Lead bath"}
                                    data-native-key="masters-1206"
                                    onClick={(event) => ui.activate("masters-1206", event)}
                                  >
                                    {ui.text("masters-1207", "Lead bath ")}
                                    <span
                                      className={ui.className("masters-1208", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-1208"
                                    >
                                      {ui.text("masters-1209", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-1210", "chip on mchip")}
                                    data-eq={"Patenting furnace"}
                                    data-native-key="masters-1210"
                                    onClick={(event) => ui.activate("masters-1210", event)}
                                  >
                                    {ui.text("masters-1211", "Patenting furnace ")}
                                    <span
                                      className={ui.className("masters-1212", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-1212"
                                    >
                                      {ui.text("masters-1213", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-1214", "chip on mchip")}
                                    data-eq={"Bell annealing furnace"}
                                    data-native-key="masters-1214"
                                    onClick={(event) => ui.activate("masters-1214", event)}
                                  >
                                    {ui.text("masters-1215", "Bell annealing furnace ")}
                                    <span
                                      className={ui.className("masters-1216", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-1216"
                                    >
                                      {ui.text("masters-1217", "✕")}
                                    </span>
                                  </span>
                                </div>
                                <div
                                  className={ui.className("masters-1218", "addeq")}
                                  data-native-key="masters-1218"
                                >
                                  <input
                                    className={ui.className("masters-1219", "input")}
                                    placeholder={"Add equipment to Wire drawing & annealing"}
                                    data-native-key="masters-1219"
                                    value={ui.value("masters-1219", "")}
                                    onChange={(event) => ui.change("masters-1219", event.target.value, event)}
                                  />
                                  <button
                                    type={"button"}
                                    className={ui.className("masters-1220", "btn sm")}
                                    data-native-key="masters-1220"
                                    onClick={(event) => ui.activate("masters-1220", event)}
                                  >
                                    {ui.text("masters-1221", "+ Add")}
                                  </button>
                                </div>
                              </td>
                            </tr>
                          )}
                          {ui.visible("masters-1222") && (
                            <tr
                              className={ui.className("masters-1222", "prow")}
                              data-plant={"Steel pipe & tube"}
                              data-native-key="masters-1222"
                              onClick={(event) => ui.activate("masters-1222", event)}
                            >
                              <td data-native-key="masters-1223">
                                <b data-native-key="masters-1224">
                                  {ui.text("masters-1225", "Steel pipe & tube")}
                                </b>
                              </td>
                              <td data-native-key="masters-1226">
                                <div
                                  className={ui.className("masters-1227", "mchips pc")}
                                  data-native-key="masters-1227"
                                >
                                  <span
                                    className={ui.className("masters-1228", "chip on mchip")}
                                    data-eq={"Normalising furnace"}
                                    data-native-key="masters-1228"
                                    onClick={(event) => ui.activate("masters-1228", event)}
                                  >
                                    {ui.text("masters-1229", "Normalising furnace ")}
                                    <span
                                      className={ui.className("masters-1230", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-1230"
                                    >
                                      {ui.text("masters-1231", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-1232", "chip on mchip")}
                                    data-eq={"Galvanizing kettle"}
                                    data-native-key="masters-1232"
                                    onClick={(event) => ui.activate("masters-1232", event)}
                                  >
                                    {ui.text("masters-1233", "Galvanizing kettle ")}
                                    <span
                                      className={ui.className("masters-1234", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-1234"
                                    >
                                      {ui.text("masters-1235", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-1236", "chip on mchip")}
                                    data-eq={"Reheating furnace"}
                                    data-native-key="masters-1236"
                                    onClick={(event) => ui.activate("masters-1236", event)}
                                  >
                                    {ui.text("masters-1237", "Reheating furnace ")}
                                    <span
                                      className={ui.className("masters-1238", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-1238"
                                    >
                                      {ui.text("masters-1239", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-1240", "chip on mchip")}
                                    data-eq={"Tube annealing furnace"}
                                    data-native-key="masters-1240"
                                    onClick={(event) => ui.activate("masters-1240", event)}
                                  >
                                    {ui.text("masters-1241", "Tube annealing furnace ")}
                                    <span
                                      className={ui.className("masters-1242", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-1242"
                                    >
                                      {ui.text("masters-1243", "✕")}
                                    </span>
                                  </span>
                                </div>
                                <div
                                  className={ui.className("masters-1244", "addeq")}
                                  data-native-key="masters-1244"
                                >
                                  <input
                                    className={ui.className("masters-1245", "input")}
                                    placeholder={"Add equipment to Steel pipe & tube"}
                                    data-native-key="masters-1245"
                                    value={ui.value("masters-1245", "")}
                                    onChange={(event) => ui.change("masters-1245", event.target.value, event)}
                                  />
                                  <button
                                    type={"button"}
                                    className={ui.className("masters-1246", "btn sm")}
                                    data-native-key="masters-1246"
                                    onClick={(event) => ui.activate("masters-1246", event)}
                                  >
                                    {ui.text("masters-1247", "+ Add")}
                                  </button>
                                </div>
                              </td>
                            </tr>
                          )}
                          {ui.visible("masters-1248") && (
                            <tr
                              className={ui.className("masters-1248", "prow")}
                              data-plant={"Lead / zinc / battery recycling"}
                              data-native-key="masters-1248"
                              onClick={(event) => ui.activate("masters-1248", event)}
                            >
                              <td data-native-key="masters-1249">
                                <b data-native-key="masters-1250">
                                  {ui.text("masters-1251", "Lead / zinc / battery recycling")}
                                </b>
                              </td>
                              <td data-native-key="masters-1252">
                                <div
                                  className={ui.className("masters-1253", "mchips pc")}
                                  data-native-key="masters-1253"
                                >
                                  <span
                                    className={ui.className("masters-1254", "chip on mchip")}
                                    data-eq={"Rotary furnace"}
                                    data-native-key="masters-1254"
                                    onClick={(event) => ui.activate("masters-1254", event)}
                                  >
                                    {ui.text("masters-1255", "Rotary furnace ")}
                                    <span
                                      className={ui.className("masters-1256", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-1256"
                                    >
                                      {ui.text("masters-1257", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-1258", "chip on mchip")}
                                    data-eq={"Pot furnace"}
                                    data-native-key="masters-1258"
                                    onClick={(event) => ui.activate("masters-1258", event)}
                                  >
                                    {ui.text("masters-1259", "Pot furnace ")}
                                    <span
                                      className={ui.className("masters-1260", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-1260"
                                    >
                                      {ui.text("masters-1261", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-1262", "chip on mchip")}
                                    data-eq={"Blast / short-rotary furnace"}
                                    data-native-key="masters-1262"
                                    onClick={(event) => ui.activate("masters-1262", event)}
                                  >
                                    {ui.text("masters-1263", "Blast / short-rotary furnace ")}
                                    <span
                                      className={ui.className("masters-1264", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-1264"
                                    >
                                      {ui.text("masters-1265", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-1266", "chip on mchip")}
                                    data-eq={"Refining kettle"}
                                    data-native-key="masters-1266"
                                    onClick={(event) => ui.activate("masters-1266", event)}
                                  >
                                    {ui.text("masters-1267", "Refining kettle ")}
                                    <span
                                      className={ui.className("masters-1268", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-1268"
                                    >
                                      {ui.text("masters-1269", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-1270", "chip on mchip")}
                                    data-eq={"Lead-pot / casting furnace"}
                                    data-native-key="masters-1270"
                                    onClick={(event) => ui.activate("masters-1270", event)}
                                  >
                                    {ui.text("masters-1271", "Lead-pot / casting furnace ")}
                                    <span
                                      className={ui.className("masters-1272", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-1272"
                                    >
                                      {ui.text("masters-1273", "✕")}
                                    </span>
                                  </span>
                                </div>
                                <div
                                  className={ui.className("masters-1274", "addeq")}
                                  data-native-key="masters-1274"
                                >
                                  <input
                                    className={ui.className("masters-1275", "input")}
                                    placeholder={"Add equipment to Lead / zinc / battery recy…"}
                                    data-native-key="masters-1275"
                                    value={ui.value("masters-1275", "")}
                                    onChange={(event) => ui.change("masters-1275", event.target.value, event)}
                                  />
                                  <button
                                    type={"button"}
                                    className={ui.className("masters-1276", "btn sm")}
                                    data-native-key="masters-1276"
                                    onClick={(event) => ui.activate("masters-1276", event)}
                                  >
                                    {ui.text("masters-1277", "+ Add")}
                                  </button>
                                </div>
                              </td>
                            </tr>
                          )}
                          {ui.visible("masters-1278") && (
                            <tr
                              className={ui.className("masters-1278", "prow")}
                              data-plant={"Auto components"}
                              data-native-key="masters-1278"
                              onClick={(event) => ui.activate("masters-1278", event)}
                            >
                              <td data-native-key="masters-1279">
                                <b data-native-key="masters-1280">
                                  {ui.text("masters-1281", "Auto components")}
                                </b>
                              </td>
                              <td data-native-key="masters-1282">
                                <div
                                  className={ui.className("masters-1283", "mchips pc")}
                                  data-native-key="masters-1283"
                                >
                                  <span
                                    className={ui.className("masters-1284", "chip on mchip")}
                                    data-eq={"Heat-treatment furnace"}
                                    data-native-key="masters-1284"
                                    onClick={(event) => ui.activate("masters-1284", event)}
                                  >
                                    {ui.text("masters-1285", "Heat-treatment furnace ")}
                                    <span
                                      className={ui.className("masters-1286", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-1286"
                                    >
                                      {ui.text("masters-1287", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-1288", "chip on mchip")}
                                    data-eq={"Washing machine heater"}
                                    data-native-key="masters-1288"
                                    onClick={(event) => ui.activate("masters-1288", event)}
                                  >
                                    {ui.text("masters-1289", "Washing machine heater ")}
                                    <span
                                      className={ui.className("masters-1290", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-1290"
                                    >
                                      {ui.text("masters-1291", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-1292", "chip on mchip")}
                                    data-eq={"Paint shop oven"}
                                    data-native-key="masters-1292"
                                    onClick={(event) => ui.activate("masters-1292", event)}
                                  >
                                    {ui.text("masters-1293", "Paint shop oven ")}
                                    <span
                                      className={ui.className("masters-1294", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-1294"
                                    >
                                      {ui.text("masters-1295", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-1296", "chip on mchip")}
                                    data-eq={"Forging furnace"}
                                    data-native-key="masters-1296"
                                    onClick={(event) => ui.activate("masters-1296", event)}
                                  >
                                    {ui.text("masters-1297", "Forging furnace ")}
                                    <span
                                      className={ui.className("masters-1298", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-1298"
                                    >
                                      {ui.text("masters-1299", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-1300", "chip on mchip")}
                                    data-eq={"Phosphating tank heater"}
                                    data-native-key="masters-1300"
                                    onClick={(event) => ui.activate("masters-1300", event)}
                                  >
                                    {ui.text("masters-1301", "Phosphating tank heater ")}
                                    <span
                                      className={ui.className("masters-1302", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-1302"
                                    >
                                      {ui.text("masters-1303", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-1304", "chip on mchip")}
                                    data-eq={"Curing oven"}
                                    data-native-key="masters-1304"
                                    onClick={(event) => ui.activate("masters-1304", event)}
                                  >
                                    {ui.text("masters-1305", "Curing oven ")}
                                    <span
                                      className={ui.className("masters-1306", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-1306"
                                    >
                                      {ui.text("masters-1307", "✕")}
                                    </span>
                                  </span>
                                </div>
                                <div
                                  className={ui.className("masters-1308", "addeq")}
                                  data-native-key="masters-1308"
                                >
                                  <input
                                    className={ui.className("masters-1309", "input")}
                                    placeholder={"Add equipment to Auto components"}
                                    data-native-key="masters-1309"
                                    value={ui.value("masters-1309", "")}
                                    onChange={(event) => ui.change("masters-1309", event.target.value, event)}
                                  />
                                  <button
                                    type={"button"}
                                    className={ui.className("masters-1310", "btn sm")}
                                    data-native-key="masters-1310"
                                    onClick={(event) => ui.activate("masters-1310", event)}
                                  >
                                    {ui.text("masters-1311", "+ Add")}
                                  </button>
                                </div>
                              </td>
                            </tr>
                          )}
                          {ui.visible("masters-1312") && (
                            <tr
                              className={ui.className("masters-1312", "prow")}
                              data-plant={"Electroplating / anodising"}
                              data-native-key="masters-1312"
                              onClick={(event) => ui.activate("masters-1312", event)}
                            >
                              <td data-native-key="masters-1313">
                                <b data-native-key="masters-1314">
                                  {ui.text("masters-1315", "Electroplating / anodising")}
                                </b>
                              </td>
                              <td data-native-key="masters-1316">
                                <div
                                  className={ui.className("masters-1317", "mchips pc")}
                                  data-native-key="masters-1317"
                                >
                                  <span
                                    className={ui.className("masters-1318", "chip on mchip")}
                                    data-eq={"Bath heater"}
                                    data-native-key="masters-1318"
                                    onClick={(event) => ui.activate("masters-1318", event)}
                                  >
                                    {ui.text("masters-1319", "Bath heater ")}
                                    <span
                                      className={ui.className("masters-1320", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-1320"
                                    >
                                      {ui.text("masters-1321", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-1322", "chip on mchip")}
                                    data-eq={"Sealing tank heater"}
                                    data-native-key="masters-1322"
                                    onClick={(event) => ui.activate("masters-1322", event)}
                                  >
                                    {ui.text("masters-1323", "Sealing tank heater ")}
                                    <span
                                      className={ui.className("masters-1324", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-1324"
                                    >
                                      {ui.text("masters-1325", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-1326", "chip on mchip")}
                                    data-eq={"Boiler (bath heating)"}
                                    data-native-key="masters-1326"
                                    onClick={(event) => ui.activate("masters-1326", event)}
                                  >
                                    {ui.text("masters-1327", "Boiler (bath heating) ")}
                                    <span
                                      className={ui.className("masters-1328", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-1328"
                                    >
                                      {ui.text("masters-1329", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-1330", "chip on mchip")}
                                    data-eq={"Hot-water tanks"}
                                    data-native-key="masters-1330"
                                    onClick={(event) => ui.activate("masters-1330", event)}
                                  >
                                    {ui.text("masters-1331", "Hot-water tanks ")}
                                    <span
                                      className={ui.className("masters-1332", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-1332"
                                    >
                                      {ui.text("masters-1333", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-1334", "chip on mchip")}
                                    data-eq={"Drying oven"}
                                    data-native-key="masters-1334"
                                    onClick={(event) => ui.activate("masters-1334", event)}
                                  >
                                    {ui.text("masters-1335", "Drying oven ")}
                                    <span
                                      className={ui.className("masters-1336", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-1336"
                                    >
                                      {ui.text("masters-1337", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-1338", "chip on mchip")}
                                    data-eq={"Degreasing bath heater"}
                                    data-native-key="masters-1338"
                                    onClick={(event) => ui.activate("masters-1338", event)}
                                  >
                                    {ui.text("masters-1339", "Degreasing bath heater ")}
                                    <span
                                      className={ui.className("masters-1340", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-1340"
                                    >
                                      {ui.text("masters-1341", "✕")}
                                    </span>
                                  </span>
                                </div>
                                <div
                                  className={ui.className("masters-1342", "addeq")}
                                  data-native-key="masters-1342"
                                >
                                  <input
                                    className={ui.className("masters-1343", "input")}
                                    placeholder={"Add equipment to Electroplating / anodising"}
                                    data-native-key="masters-1343"
                                    value={ui.value("masters-1343", "")}
                                    onChange={(event) => ui.change("masters-1343", event.target.value, event)}
                                  />
                                  <button
                                    type={"button"}
                                    className={ui.className("masters-1344", "btn sm")}
                                    data-native-key="masters-1344"
                                    onClick={(event) => ui.activate("masters-1344", event)}
                                  >
                                    {ui.text("masters-1345", "+ Add")}
                                  </button>
                                </div>
                              </td>
                            </tr>
                          )}
                          {ui.visible("masters-1346") && (
                            <tr
                              className={ui.className("masters-1346", "prow")}
                              data-plant={"Agrochemicals & fertilisers"}
                              data-native-key="masters-1346"
                              onClick={(event) => ui.activate("masters-1346", event)}
                            >
                              <td data-native-key="masters-1347">
                                <b data-native-key="masters-1348">
                                  {ui.text("masters-1349", "Agrochemicals & fertilisers")}
                                </b>
                              </td>
                              <td data-native-key="masters-1350">
                                <div
                                  className={ui.className("masters-1351", "mchips pc")}
                                  data-native-key="masters-1351"
                                >
                                  <span
                                    className={ui.className("masters-1352", "chip on mchip")}
                                    data-eq={"Boiler"}
                                    data-native-key="masters-1352"
                                    onClick={(event) => ui.activate("masters-1352", event)}
                                  >
                                    {ui.text("masters-1353", "Boiler ")}
                                    <span
                                      className={ui.className("masters-1354", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-1354"
                                    >
                                      {ui.text("masters-1355", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-1356", "chip on mchip")}
                                    data-eq={"Dryer"}
                                    data-native-key="masters-1356"
                                    onClick={(event) => ui.activate("masters-1356", event)}
                                  >
                                    {ui.text("masters-1357", "Dryer ")}
                                    <span
                                      className={ui.className("masters-1358", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-1358"
                                    >
                                      {ui.text("masters-1359", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-1360", "chip on mchip")}
                                    data-eq={"Furnace"}
                                    data-native-key="masters-1360"
                                    onClick={(event) => ui.activate("masters-1360", event)}
                                  >
                                    {ui.text("masters-1361", "Furnace ")}
                                    <span
                                      className={ui.className("masters-1362", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-1362"
                                    >
                                      {ui.text("masters-1363", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-1364", "chip on mchip")}
                                    data-eq={"Granulator dryer"}
                                    data-native-key="masters-1364"
                                    onClick={(event) => ui.activate("masters-1364", event)}
                                  >
                                    {ui.text("masters-1365", "Granulator dryer ")}
                                    <span
                                      className={ui.className("masters-1366", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-1366"
                                    >
                                      {ui.text("masters-1367", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-1368", "chip on mchip")}
                                    data-eq={"Hot-air generator"}
                                    data-native-key="masters-1368"
                                    onClick={(event) => ui.activate("masters-1368", event)}
                                  >
                                    {ui.text("masters-1369", "Hot-air generator ")}
                                    <span
                                      className={ui.className("masters-1370", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-1370"
                                    >
                                      {ui.text("masters-1371", "✕")}
                                    </span>
                                  </span>
                                </div>
                                <div
                                  className={ui.className("masters-1372", "addeq")}
                                  data-native-key="masters-1372"
                                >
                                  <input
                                    className={ui.className("masters-1373", "input")}
                                    placeholder={"Add equipment to Agrochemicals & fertilisers"}
                                    data-native-key="masters-1373"
                                    value={ui.value("masters-1373", "")}
                                    onChange={(event) => ui.change("masters-1373", event.target.value, event)}
                                  />
                                  <button
                                    type={"button"}
                                    className={ui.className("masters-1374", "btn sm")}
                                    data-native-key="masters-1374"
                                    onClick={(event) => ui.activate("masters-1374", event)}
                                  >
                                    {ui.text("masters-1375", "+ Add")}
                                  </button>
                                </div>
                              </td>
                            </tr>
                          )}
                          {ui.visible("masters-1376") && (
                            <tr
                              className={ui.className("masters-1376", "prow")}
                              data-plant={"Resins, adhesives & polymers"}
                              data-native-key="masters-1376"
                              onClick={(event) => ui.activate("masters-1376", event)}
                            >
                              <td data-native-key="masters-1377">
                                <b data-native-key="masters-1378">
                                  {ui.text("masters-1379", "Resins, adhesives & polymers")}
                                </b>
                              </td>
                              <td data-native-key="masters-1380">
                                <div
                                  className={ui.className("masters-1381", "mchips pc")}
                                  data-native-key="masters-1381"
                                >
                                  <span
                                    className={ui.className("masters-1382", "chip on mchip")}
                                    data-eq={"Thermic fluid heater (reactor)"}
                                    data-native-key="masters-1382"
                                    onClick={(event) => ui.activate("masters-1382", event)}
                                  >
                                    {ui.text("masters-1383", "Thermic fluid heater (reactor) ")}
                                    <span
                                      className={ui.className("masters-1384", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-1384"
                                    >
                                      {ui.text("masters-1385", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-1386", "chip on mchip")}
                                    data-eq={"Reactor jacket heating (steam)"}
                                    data-native-key="masters-1386"
                                    onClick={(event) => ui.activate("masters-1386", event)}
                                  >
                                    {ui.text("masters-1387", "Reactor jacket heating (steam) ")}
                                    <span
                                      className={ui.className("masters-1388", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-1388"
                                    >
                                      {ui.text("masters-1389", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-1390", "chip on mchip")}
                                    data-eq={"Resin cooker"}
                                    data-native-key="masters-1390"
                                    onClick={(event) => ui.activate("masters-1390", event)}
                                  >
                                    {ui.text("masters-1391", "Resin cooker ")}
                                    <span
                                      className={ui.className("masters-1392", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-1392"
                                    >
                                      {ui.text("masters-1393", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-1394", "chip on mchip")}
                                    data-eq={"Drying oven"}
                                    data-native-key="masters-1394"
                                    onClick={(event) => ui.activate("masters-1394", event)}
                                  >
                                    {ui.text("masters-1395", "Drying oven ")}
                                    <span
                                      className={ui.className("masters-1396", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-1396"
                                    >
                                      {ui.text("masters-1397", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-1398", "chip on mchip")}
                                    data-eq={"Hot-oil heater"}
                                    data-native-key="masters-1398"
                                    onClick={(event) => ui.activate("masters-1398", event)}
                                  >
                                    {ui.text("masters-1399", "Hot-oil heater ")}
                                    <span
                                      className={ui.className("masters-1400", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-1400"
                                    >
                                      {ui.text("masters-1401", "✕")}
                                    </span>
                                  </span>
                                </div>
                                <div
                                  className={ui.className("masters-1402", "addeq")}
                                  data-native-key="masters-1402"
                                >
                                  <input
                                    className={ui.className("masters-1403", "input")}
                                    placeholder={"Add equipment to Resins, adhesives & polymers"}
                                    data-native-key="masters-1403"
                                    value={ui.value("masters-1403", "")}
                                    onChange={(event) => ui.change("masters-1403", event.target.value, event)}
                                  />
                                  <button
                                    type={"button"}
                                    className={ui.className("masters-1404", "btn sm")}
                                    data-native-key="masters-1404"
                                    onClick={(event) => ui.activate("masters-1404", event)}
                                  >
                                    {ui.text("masters-1405", "+ Add")}
                                  </button>
                                </div>
                              </td>
                            </tr>
                          )}
                          {ui.visible("masters-1406") && (
                            <tr
                              className={ui.className("masters-1406", "prow")}
                              data-plant={"Soap, detergent & cosmetics"}
                              data-native-key="masters-1406"
                              onClick={(event) => ui.activate("masters-1406", event)}
                            >
                              <td data-native-key="masters-1407">
                                <b data-native-key="masters-1408">
                                  {ui.text("masters-1409", "Soap, detergent & cosmetics")}
                                </b>
                              </td>
                              <td data-native-key="masters-1410">
                                <div
                                  className={ui.className("masters-1411", "mchips pc")}
                                  data-native-key="masters-1411"
                                >
                                  <span
                                    className={ui.className("masters-1412", "chip on mchip")}
                                    data-eq={"Boiler"}
                                    data-native-key="masters-1412"
                                    onClick={(event) => ui.activate("masters-1412", event)}
                                  >
                                    {ui.text("masters-1413", "Boiler ")}
                                    <span
                                      className={ui.className("masters-1414", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-1414"
                                    >
                                      {ui.text("masters-1415", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-1416", "chip on mchip")}
                                    data-eq={"Spray dryer"}
                                    data-native-key="masters-1416"
                                    onClick={(event) => ui.activate("masters-1416", event)}
                                  >
                                    {ui.text("masters-1417", "Spray dryer ")}
                                    <span
                                      className={ui.className("masters-1418", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-1418"
                                    >
                                      {ui.text("masters-1419", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-1420", "chip on mchip")}
                                    data-eq={"Soap kettle / crutcher heating"}
                                    data-native-key="masters-1420"
                                    onClick={(event) => ui.activate("masters-1420", event)}
                                  >
                                    {ui.text("masters-1421", "Soap kettle / crutcher heating ")}
                                    <span
                                      className={ui.className("masters-1422", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-1422"
                                    >
                                      {ui.text("masters-1423", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-1424", "chip on mchip")}
                                    data-eq={"Steam boiler"}
                                    data-native-key="masters-1424"
                                    onClick={(event) => ui.activate("masters-1424", event)}
                                  >
                                    {ui.text("masters-1425", "Steam boiler ")}
                                    <span
                                      className={ui.className("masters-1426", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-1426"
                                    >
                                      {ui.text("masters-1427", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-1428", "chip on mchip")}
                                    data-eq={"Hot-oil heater"}
                                    data-native-key="masters-1428"
                                    onClick={(event) => ui.activate("masters-1428", event)}
                                  >
                                    {ui.text("masters-1429", "Hot-oil heater ")}
                                    <span
                                      className={ui.className("masters-1430", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-1430"
                                    >
                                      {ui.text("masters-1431", "✕")}
                                    </span>
                                  </span>
                                </div>
                                <div
                                  className={ui.className("masters-1432", "addeq")}
                                  data-native-key="masters-1432"
                                >
                                  <input
                                    className={ui.className("masters-1433", "input")}
                                    placeholder={"Add equipment to Soap, detergent & cosmetics"}
                                    data-native-key="masters-1433"
                                    value={ui.value("masters-1433", "")}
                                    onChange={(event) => ui.change("masters-1433", event.target.value, event)}
                                  />
                                  <button
                                    type={"button"}
                                    className={ui.className("masters-1434", "btn sm")}
                                    data-native-key="masters-1434"
                                    onClick={(event) => ui.activate("masters-1434", event)}
                                  >
                                    {ui.text("masters-1435", "+ Add")}
                                  </button>
                                </div>
                              </td>
                            </tr>
                          )}
                          {ui.visible("masters-1436") && (
                            <tr
                              className={ui.className("masters-1436", "prow")}
                              data-plant={"Lubricants & grease blending"}
                              data-native-key="masters-1436"
                              onClick={(event) => ui.activate("masters-1436", event)}
                            >
                              <td data-native-key="masters-1437">
                                <b data-native-key="masters-1438">
                                  {ui.text("masters-1439", "Lubricants & grease blending")}
                                </b>
                              </td>
                              <td data-native-key="masters-1440">
                                <div
                                  className={ui.className("masters-1441", "mchips pc")}
                                  data-native-key="masters-1441"
                                >
                                  <span
                                    className={ui.className("masters-1442", "chip on mchip")}
                                    data-eq={"Thermic fluid heater"}
                                    data-native-key="masters-1442"
                                    onClick={(event) => ui.activate("masters-1442", event)}
                                  >
                                    {ui.text("masters-1443", "Thermic fluid heater ")}
                                    <span
                                      className={ui.className("masters-1444", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-1444"
                                    >
                                      {ui.text("masters-1445", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-1446", "chip on mchip")}
                                    data-eq={"Kettle heater"}
                                    data-native-key="masters-1446"
                                    onClick={(event) => ui.activate("masters-1446", event)}
                                  >
                                    {ui.text("masters-1447", "Kettle heater ")}
                                    <span
                                      className={ui.className("masters-1448", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-1448"
                                    >
                                      {ui.text("masters-1449", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-1450", "chip on mchip")}
                                    data-eq={"Blending kettle heating"}
                                    data-native-key="masters-1450"
                                    onClick={(event) => ui.activate("masters-1450", event)}
                                  >
                                    {ui.text("masters-1451", "Blending kettle heating ")}
                                    <span
                                      className={ui.className("masters-1452", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-1452"
                                    >
                                      {ui.text("masters-1453", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-1454", "chip on mchip")}
                                    data-eq={"Hot-oil heater"}
                                    data-native-key="masters-1454"
                                    onClick={(event) => ui.activate("masters-1454", event)}
                                  >
                                    {ui.text("masters-1455", "Hot-oil heater ")}
                                    <span
                                      className={ui.className("masters-1456", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-1456"
                                    >
                                      {ui.text("masters-1457", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-1458", "chip on mchip")}
                                    data-eq={"Drum heater / melting chamber"}
                                    data-native-key="masters-1458"
                                    onClick={(event) => ui.activate("masters-1458", event)}
                                  >
                                    {ui.text("masters-1459", "Drum heater / melting chamber ")}
                                    <span
                                      className={ui.className("masters-1460", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-1460"
                                    >
                                      {ui.text("masters-1461", "✕")}
                                    </span>
                                  </span>
                                </div>
                                <div
                                  className={ui.className("masters-1462", "addeq")}
                                  data-native-key="masters-1462"
                                >
                                  <input
                                    className={ui.className("masters-1463", "input")}
                                    placeholder={"Add equipment to Lubricants & grease blending"}
                                    data-native-key="masters-1463"
                                    value={ui.value("masters-1463", "")}
                                    onChange={(event) => ui.change("masters-1463", event.target.value, event)}
                                  />
                                  <button
                                    type={"button"}
                                    className={ui.className("masters-1464", "btn sm")}
                                    data-native-key="masters-1464"
                                    onClick={(event) => ui.activate("masters-1464", event)}
                                  >
                                    {ui.text("masters-1465", "+ Add")}
                                  </button>
                                </div>
                              </td>
                            </tr>
                          )}
                          {ui.visible("masters-1466") && (
                            <tr
                              className={ui.className("masters-1466", "prow")}
                              data-plant={"Solvent recovery / incineration"}
                              data-native-key="masters-1466"
                              onClick={(event) => ui.activate("masters-1466", event)}
                            >
                              <td data-native-key="masters-1467">
                                <b data-native-key="masters-1468">
                                  {ui.text("masters-1469", "Solvent recovery / incineration")}
                                </b>
                              </td>
                              <td data-native-key="masters-1470">
                                <div
                                  className={ui.className("masters-1471", "mchips pc")}
                                  data-native-key="masters-1471"
                                >
                                  <span
                                    className={ui.className("masters-1472", "chip on mchip")}
                                    data-eq={"Thermal oxidiser (support burner)"}
                                    data-native-key="masters-1472"
                                    onClick={(event) => ui.activate("masters-1472", event)}
                                  >
                                    {ui.text("masters-1473", "Thermal oxidiser (support burner) ")}
                                    <span
                                      className={ui.className("masters-1474", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-1474"
                                    >
                                      {ui.text("masters-1475", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-1476", "chip on mchip")}
                                    data-eq={"Boiler"}
                                    data-native-key="masters-1476"
                                    onClick={(event) => ui.activate("masters-1476", event)}
                                  >
                                    {ui.text("masters-1477", "Boiler ")}
                                    <span
                                      className={ui.className("masters-1478", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-1478"
                                    >
                                      {ui.text("masters-1479", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-1480", "chip on mchip")}
                                    data-eq={"Steam boiler"}
                                    data-native-key="masters-1480"
                                    onClick={(event) => ui.activate("masters-1480", event)}
                                  >
                                    {ui.text("masters-1481", "Steam boiler ")}
                                    <span
                                      className={ui.className("masters-1482", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-1482"
                                    >
                                      {ui.text("masters-1483", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-1484", "chip on mchip")}
                                    data-eq={"Distillation reboiler"}
                                    data-native-key="masters-1484"
                                    onClick={(event) => ui.activate("masters-1484", event)}
                                  >
                                    {ui.text("masters-1485", "Distillation reboiler ")}
                                    <span
                                      className={ui.className("masters-1486", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-1486"
                                    >
                                      {ui.text("masters-1487", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-1488", "chip on mchip")}
                                    data-eq={"Incinerator"}
                                    data-native-key="masters-1488"
                                    onClick={(event) => ui.activate("masters-1488", event)}
                                  >
                                    {ui.text("masters-1489", "Incinerator ")}
                                    <span
                                      className={ui.className("masters-1490", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-1490"
                                    >
                                      {ui.text("masters-1491", "✕")}
                                    </span>
                                  </span>
                                </div>
                                <div
                                  className={ui.className("masters-1492", "addeq")}
                                  data-native-key="masters-1492"
                                >
                                  <input
                                    className={ui.className("masters-1493", "input")}
                                    placeholder={"Add equipment to Solvent recovery / inciner…"}
                                    data-native-key="masters-1493"
                                    value={ui.value("masters-1493", "")}
                                    onChange={(event) => ui.change("masters-1493", event.target.value, event)}
                                  />
                                  <button
                                    type={"button"}
                                    className={ui.className("masters-1494", "btn sm")}
                                    data-native-key="masters-1494"
                                    onClick={(event) => ui.activate("masters-1494", event)}
                                  >
                                    {ui.text("masters-1495", "+ Add")}
                                  </button>
                                </div>
                              </td>
                            </tr>
                          )}
                          {ui.visible("masters-1496") && (
                            <tr
                              className={ui.className("masters-1496", "prow")}
                              data-plant={"Snacks, namkeen & noodles"}
                              data-native-key="masters-1496"
                              onClick={(event) => ui.activate("masters-1496", event)}
                            >
                              <td data-native-key="masters-1497">
                                <b data-native-key="masters-1498">
                                  {ui.text("masters-1499", "Snacks, namkeen & noodles")}
                                </b>
                              </td>
                              <td data-native-key="masters-1500">
                                <div
                                  className={ui.className("masters-1501", "mchips pc")}
                                  data-native-key="masters-1501"
                                >
                                  <span
                                    className={ui.className("masters-1502", "chip on mchip")}
                                    data-eq={"Continuous fryer"}
                                    data-native-key="masters-1502"
                                    onClick={(event) => ui.activate("masters-1502", event)}
                                  >
                                    {ui.text("masters-1503", "Continuous fryer ")}
                                    <span
                                      className={ui.className("masters-1504", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-1504"
                                    >
                                      {ui.text("masters-1505", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-1506", "chip on mchip")}
                                    data-eq={"Boiler"}
                                    data-native-key="masters-1506"
                                    onClick={(event) => ui.activate("masters-1506", event)}
                                  >
                                    {ui.text("masters-1507", "Boiler ")}
                                    <span
                                      className={ui.className("masters-1508", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-1508"
                                    >
                                      {ui.text("masters-1509", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-1510", "chip on mchip")}
                                    data-eq={"Noodle steamer / dryer"}
                                    data-native-key="masters-1510"
                                    onClick={(event) => ui.activate("masters-1510", event)}
                                  >
                                    {ui.text("masters-1511", "Noodle steamer / dryer ")}
                                    <span
                                      className={ui.className("masters-1512", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-1512"
                                    >
                                      {ui.text("masters-1513", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-1514", "chip on mchip")}
                                    data-eq={"Thermic fluid heater (frying)"}
                                    data-native-key="masters-1514"
                                    onClick={(event) => ui.activate("masters-1514", event)}
                                  >
                                    {ui.text("masters-1515", "Thermic fluid heater (frying) ")}
                                    <span
                                      className={ui.className("masters-1516", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-1516"
                                    >
                                      {ui.text("masters-1517", "✕")}
                                    </span>
                                  </span>
                                </div>
                                <div
                                  className={ui.className("masters-1518", "addeq")}
                                  data-native-key="masters-1518"
                                >
                                  <input
                                    className={ui.className("masters-1519", "input")}
                                    placeholder={"Add equipment to Snacks, namkeen & noodles"}
                                    data-native-key="masters-1519"
                                    value={ui.value("masters-1519", "")}
                                    onChange={(event) => ui.change("masters-1519", event.target.value, event)}
                                  />
                                  <button
                                    type={"button"}
                                    className={ui.className("masters-1520", "btn sm")}
                                    data-native-key="masters-1520"
                                    onClick={(event) => ui.activate("masters-1520", event)}
                                  >
                                    {ui.text("masters-1521", "+ Add")}
                                  </button>
                                </div>
                              </td>
                            </tr>
                          )}
                          {ui.visible("masters-1522") && (
                            <tr
                              className={ui.className("masters-1522", "prow")}
                              data-plant={"Beverages & bottling"}
                              data-native-key="masters-1522"
                              onClick={(event) => ui.activate("masters-1522", event)}
                            >
                              <td data-native-key="masters-1523">
                                <b data-native-key="masters-1524">
                                  {ui.text("masters-1525", "Beverages & bottling")}
                                </b>
                              </td>
                              <td data-native-key="masters-1526">
                                <div
                                  className={ui.className("masters-1527", "mchips pc")}
                                  data-native-key="masters-1527"
                                >
                                  <span
                                    className={ui.className("masters-1528", "chip on mchip")}
                                    data-eq={"Boiler"}
                                    data-native-key="masters-1528"
                                    onClick={(event) => ui.activate("masters-1528", event)}
                                  >
                                    {ui.text("masters-1529", "Boiler ")}
                                    <span
                                      className={ui.className("masters-1530", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-1530"
                                    >
                                      {ui.text("masters-1531", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-1532", "chip on mchip")}
                                    data-eq={"Bottle washer heater"}
                                    data-native-key="masters-1532"
                                    onClick={(event) => ui.activate("masters-1532", event)}
                                  >
                                    {ui.text("masters-1533", "Bottle washer heater ")}
                                    <span
                                      className={ui.className("masters-1534", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-1534"
                                    >
                                      {ui.text("masters-1535", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-1536", "chip on mchip")}
                                    data-eq={"Pasteuriser tunnel (hot water)"}
                                    data-native-key="masters-1536"
                                    onClick={(event) => ui.activate("masters-1536", event)}
                                  >
                                    {ui.text("masters-1537", "Pasteuriser tunnel (hot water) ")}
                                    <span
                                      className={ui.className("masters-1538", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-1538"
                                    >
                                      {ui.text("masters-1539", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-1540", "chip on mchip")}
                                    data-eq={"Steam generator"}
                                    data-native-key="masters-1540"
                                    onClick={(event) => ui.activate("masters-1540", event)}
                                  >
                                    {ui.text("masters-1541", "Steam generator ")}
                                    <span
                                      className={ui.className("masters-1542", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-1542"
                                    >
                                      {ui.text("masters-1543", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-1544", "chip on mchip")}
                                    data-eq={"Hot-water generator (CIP)"}
                                    data-native-key="masters-1544"
                                    onClick={(event) => ui.activate("masters-1544", event)}
                                  >
                                    {ui.text("masters-1545", "Hot-water generator (CIP) ")}
                                    <span
                                      className={ui.className("masters-1546", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-1546"
                                    >
                                      {ui.text("masters-1547", "✕")}
                                    </span>
                                  </span>
                                </div>
                                <div
                                  className={ui.className("masters-1548", "addeq")}
                                  data-native-key="masters-1548"
                                >
                                  <input
                                    className={ui.className("masters-1549", "input")}
                                    placeholder={"Add equipment to Beverages & bottling"}
                                    data-native-key="masters-1549"
                                    value={ui.value("masters-1549", "")}
                                    onChange={(event) => ui.change("masters-1549", event.target.value, event)}
                                  />
                                  <button
                                    type={"button"}
                                    className={ui.className("masters-1550", "btn sm")}
                                    data-native-key="masters-1550"
                                    onClick={(event) => ui.activate("masters-1550", event)}
                                  >
                                    {ui.text("masters-1551", "+ Add")}
                                  </button>
                                </div>
                              </td>
                            </tr>
                          )}
                          {ui.visible("masters-1552") && (
                            <tr
                              className={ui.className("masters-1552", "prow")}
                              data-plant={"Sugar & jaggery"}
                              data-native-key="masters-1552"
                              onClick={(event) => ui.activate("masters-1552", event)}
                            >
                              <td data-native-key="masters-1553">
                                <b data-native-key="masters-1554">
                                  {ui.text("masters-1555", "Sugar & jaggery")}
                                </b>
                              </td>
                              <td data-native-key="masters-1556">
                                <div
                                  className={ui.className("masters-1557", "mchips pc")}
                                  data-native-key="masters-1557"
                                >
                                  <span
                                    className={ui.className("masters-1558", "chip on mchip")}
                                    data-eq={"Boiler"}
                                    data-native-key="masters-1558"
                                    onClick={(event) => ui.activate("masters-1558", event)}
                                  >
                                    {ui.text("masters-1559", "Boiler ")}
                                    <span
                                      className={ui.className("masters-1560", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-1560"
                                    >
                                      {ui.text("masters-1561", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-1562", "chip on mchip")}
                                    data-eq={"Pan heater"}
                                    data-native-key="masters-1562"
                                    onClick={(event) => ui.activate("masters-1562", event)}
                                  >
                                    {ui.text("masters-1563", "Pan heater ")}
                                    <span
                                      className={ui.className("masters-1564", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-1564"
                                    >
                                      {ui.text("masters-1565", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-1566", "chip on mchip")}
                                    data-eq={"Jaggery pan furnace"}
                                    data-native-key="masters-1566"
                                    onClick={(event) => ui.activate("masters-1566", event)}
                                  >
                                    {ui.text("masters-1567", "Jaggery pan furnace ")}
                                    <span
                                      className={ui.className("masters-1568", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-1568"
                                    >
                                      {ui.text("masters-1569", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-1570", "chip on mchip")}
                                    data-eq={"Evaporator steam boiler"}
                                    data-native-key="masters-1570"
                                    onClick={(event) => ui.activate("masters-1570", event)}
                                  >
                                    {ui.text("masters-1571", "Evaporator steam boiler ")}
                                    <span
                                      className={ui.className("masters-1572", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-1572"
                                    >
                                      {ui.text("masters-1573", "✕")}
                                    </span>
                                  </span>
                                </div>
                                <div
                                  className={ui.className("masters-1574", "addeq")}
                                  data-native-key="masters-1574"
                                >
                                  <input
                                    className={ui.className("masters-1575", "input")}
                                    placeholder={"Add equipment to Sugar & jaggery"}
                                    data-native-key="masters-1575"
                                    value={ui.value("masters-1575", "")}
                                    onChange={(event) => ui.change("masters-1575", event.target.value, event)}
                                  />
                                  <button
                                    type={"button"}
                                    className={ui.className("masters-1576", "btn sm")}
                                    data-native-key="masters-1576"
                                    onClick={(event) => ui.activate("masters-1576", event)}
                                  >
                                    {ui.text("masters-1577", "+ Add")}
                                  </button>
                                </div>
                              </td>
                            </tr>
                          )}
                          {ui.visible("masters-1578") && (
                            <tr
                              className={ui.className("masters-1578", "prow")}
                              data-plant={"Cashew & nut processing"}
                              data-native-key="masters-1578"
                              onClick={(event) => ui.activate("masters-1578", event)}
                            >
                              <td data-native-key="masters-1579">
                                <b data-native-key="masters-1580">
                                  {ui.text("masters-1581", "Cashew & nut processing")}
                                </b>
                              </td>
                              <td data-native-key="masters-1582">
                                <div
                                  className={ui.className("masters-1583", "mchips pc")}
                                  data-native-key="masters-1583"
                                >
                                  <span
                                    className={ui.className("masters-1584", "chip on mchip")}
                                    data-eq={"Roaster"}
                                    data-native-key="masters-1584"
                                    onClick={(event) => ui.activate("masters-1584", event)}
                                  >
                                    {ui.text("masters-1585", "Roaster ")}
                                    <span
                                      className={ui.className("masters-1586", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-1586"
                                    >
                                      {ui.text("masters-1587", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-1588", "chip on mchip")}
                                    data-eq={"Boiler"}
                                    data-native-key="masters-1588"
                                    onClick={(event) => ui.activate("masters-1588", event)}
                                  >
                                    {ui.text("masters-1589", "Boiler ")}
                                    <span
                                      className={ui.className("masters-1590", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-1590"
                                    >
                                      {ui.text("masters-1591", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-1592", "chip on mchip")}
                                    data-eq={"Dryer"}
                                    data-native-key="masters-1592"
                                    onClick={(event) => ui.activate("masters-1592", event)}
                                  >
                                    {ui.text("masters-1593", "Dryer ")}
                                    <span
                                      className={ui.className("masters-1594", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-1594"
                                    >
                                      {ui.text("masters-1595", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-1596", "chip on mchip")}
                                    data-eq={"Cashew roaster / drum roaster"}
                                    data-native-key="masters-1596"
                                    onClick={(event) => ui.activate("masters-1596", event)}
                                  >
                                    {ui.text("masters-1597", "Cashew roaster / drum roaster ")}
                                    <span
                                      className={ui.className("masters-1598", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-1598"
                                    >
                                      {ui.text("masters-1599", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-1600", "chip on mchip")}
                                    data-eq={"Steam boiler (cooking / steaming)"}
                                    data-native-key="masters-1600"
                                    onClick={(event) => ui.activate("masters-1600", event)}
                                  >
                                    {ui.text("masters-1601", "Steam boiler (cooking / steaming) ")}
                                    <span
                                      className={ui.className("masters-1602", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-1602"
                                    >
                                      {ui.text("masters-1603", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-1604", "chip on mchip")}
                                    data-eq={"Borma / tray dryer"}
                                    data-native-key="masters-1604"
                                    onClick={(event) => ui.activate("masters-1604", event)}
                                  >
                                    {ui.text("masters-1605", "Borma / tray dryer ")}
                                    <span
                                      className={ui.className("masters-1606", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-1606"
                                    >
                                      {ui.text("masters-1607", "✕")}
                                    </span>
                                  </span>
                                </div>
                                <div
                                  className={ui.className("masters-1608", "addeq")}
                                  data-native-key="masters-1608"
                                >
                                  <input
                                    className={ui.className("masters-1609", "input")}
                                    placeholder={"Add equipment to Cashew & nut processing"}
                                    data-native-key="masters-1609"
                                    value={ui.value("masters-1609", "")}
                                    onChange={(event) => ui.change("masters-1609", event.target.value, event)}
                                  />
                                  <button
                                    type={"button"}
                                    className={ui.className("masters-1610", "btn sm")}
                                    data-native-key="masters-1610"
                                    onClick={(event) => ui.activate("masters-1610", event)}
                                  >
                                    {ui.text("masters-1611", "+ Add")}
                                  </button>
                                </div>
                              </td>
                            </tr>
                          )}
                          {ui.visible("masters-1612") && (
                            <tr
                              className={ui.className("masters-1612", "prow")}
                              data-plant={"Feed mills (cattle / poultry / aqua)"}
                              data-native-key="masters-1612"
                              onClick={(event) => ui.activate("masters-1612", event)}
                            >
                              <td data-native-key="masters-1613">
                                <b data-native-key="masters-1614">
                                  {ui.text("masters-1615", "Feed mills (cattle / poultry / aqua)")}
                                </b>
                              </td>
                              <td data-native-key="masters-1616">
                                <div
                                  className={ui.className("masters-1617", "mchips pc")}
                                  data-native-key="masters-1617"
                                >
                                  <span
                                    className={ui.className("masters-1618", "chip on mchip")}
                                    data-eq={"Steam boiler (pelleting)"}
                                    data-native-key="masters-1618"
                                    onClick={(event) => ui.activate("masters-1618", event)}
                                  >
                                    {ui.text("masters-1619", "Steam boiler (pelleting) ")}
                                    <span
                                      className={ui.className("masters-1620", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-1620"
                                    >
                                      {ui.text("masters-1621", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-1622", "chip on mchip")}
                                    data-eq={"Pellet-mill conditioner (steam)"}
                                    data-native-key="masters-1622"
                                    onClick={(event) => ui.activate("masters-1622", event)}
                                  >
                                    {ui.text("masters-1623", "Pellet-mill conditioner (steam) ")}
                                    <span
                                      className={ui.className("masters-1624", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-1624"
                                    >
                                      {ui.text("masters-1625", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-1626", "chip on mchip")}
                                    data-eq={"Feed dryer / cooler-dryer"}
                                    data-native-key="masters-1626"
                                    onClick={(event) => ui.activate("masters-1626", event)}
                                  >
                                    {ui.text("masters-1627", "Feed dryer / cooler-dryer ")}
                                    <span
                                      className={ui.className("masters-1628", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-1628"
                                    >
                                      {ui.text("masters-1629", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-1630", "chip on mchip")}
                                    data-eq={"Hot-air generator"}
                                    data-native-key="masters-1630"
                                    onClick={(event) => ui.activate("masters-1630", event)}
                                  >
                                    {ui.text("masters-1631", "Hot-air generator ")}
                                    <span
                                      className={ui.className("masters-1632", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-1632"
                                    >
                                      {ui.text("masters-1633", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-1634", "chip on mchip")}
                                    data-eq={"Thermic fluid heater"}
                                    data-native-key="masters-1634"
                                    onClick={(event) => ui.activate("masters-1634", event)}
                                  >
                                    {ui.text("masters-1635", "Thermic fluid heater ")}
                                    <span
                                      className={ui.className("masters-1636", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-1636"
                                    >
                                      {ui.text("masters-1637", "✕")}
                                    </span>
                                  </span>
                                </div>
                                <div
                                  className={ui.className("masters-1638", "addeq")}
                                  data-native-key="masters-1638"
                                >
                                  <input
                                    className={ui.className("masters-1639", "input")}
                                    placeholder={"Add equipment to Feed mills (cattle / poult…"}
                                    data-native-key="masters-1639"
                                    value={ui.value("masters-1639", "")}
                                    onChange={(event) => ui.change("masters-1639", event.target.value, event)}
                                  />
                                  <button
                                    type={"button"}
                                    className={ui.className("masters-1640", "btn sm")}
                                    data-native-key="masters-1640"
                                    onClick={(event) => ui.activate("masters-1640", event)}
                                  >
                                    {ui.text("masters-1641", "+ Add")}
                                  </button>
                                </div>
                              </td>
                            </tr>
                          )}
                          {ui.visible("masters-1642") && (
                            <tr
                              className={ui.className("masters-1642", "prow")}
                              data-plant={"Seafood, meat & poultry processing"}
                              data-native-key="masters-1642"
                              onClick={(event) => ui.activate("masters-1642", event)}
                            >
                              <td data-native-key="masters-1643">
                                <b data-native-key="masters-1644">
                                  {ui.text("masters-1645", "Seafood, meat & poultry processing")}
                                </b>
                              </td>
                              <td data-native-key="masters-1646">
                                <div
                                  className={ui.className("masters-1647", "mchips pc")}
                                  data-native-key="masters-1647"
                                >
                                  <span
                                    className={ui.className("masters-1648", "chip on mchip")}
                                    data-eq={"Boiler"}
                                    data-native-key="masters-1648"
                                    onClick={(event) => ui.activate("masters-1648", event)}
                                  >
                                    {ui.text("masters-1649", "Boiler ")}
                                    <span
                                      className={ui.className("masters-1650", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-1650"
                                    >
                                      {ui.text("masters-1651", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-1652", "chip on mchip")}
                                    data-eq={"Rendering cooker"}
                                    data-native-key="masters-1652"
                                    onClick={(event) => ui.activate("masters-1652", event)}
                                  >
                                    {ui.text("masters-1653", "Rendering cooker ")}
                                    <span
                                      className={ui.className("masters-1654", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-1654"
                                    >
                                      {ui.text("masters-1655", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-1656", "chip on mchip")}
                                    data-eq={"Cooker / hot-water tanks"}
                                    data-native-key="masters-1656"
                                    onClick={(event) => ui.activate("masters-1656", event)}
                                  >
                                    {ui.text("masters-1657", "Cooker / hot-water tanks ")}
                                    <span
                                      className={ui.className("masters-1658", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-1658"
                                    >
                                      {ui.text("masters-1659", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-1660", "chip on mchip")}
                                    data-eq={"Steam boiler"}
                                    data-native-key="masters-1660"
                                    onClick={(event) => ui.activate("masters-1660", event)}
                                  >
                                    {ui.text("masters-1661", "Steam boiler ")}
                                    <span
                                      className={ui.className("masters-1662", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-1662"
                                    >
                                      {ui.text("masters-1663", "✕")}
                                    </span>
                                  </span>
                                </div>
                                <div
                                  className={ui.className("masters-1664", "addeq")}
                                  data-native-key="masters-1664"
                                >
                                  <input
                                    className={ui.className("masters-1665", "input")}
                                    placeholder={"Add equipment to Seafood, meat & poultry pr…"}
                                    data-native-key="masters-1665"
                                    value={ui.value("masters-1665", "")}
                                    onChange={(event) => ui.change("masters-1665", event.target.value, event)}
                                  />
                                  <button
                                    type={"button"}
                                    className={ui.className("masters-1666", "btn sm")}
                                    data-native-key="masters-1666"
                                    onClick={(event) => ui.activate("masters-1666", event)}
                                  >
                                    {ui.text("masters-1667", "+ Add")}
                                  </button>
                                </div>
                              </td>
                            </tr>
                          )}
                          {ui.visible("masters-1668") && (
                            <tr
                              className={ui.className("masters-1668", "prow")}
                              data-plant={"Tobacco curing"}
                              data-native-key="masters-1668"
                              onClick={(event) => ui.activate("masters-1668", event)}
                            >
                              <td data-native-key="masters-1669">
                                <b data-native-key="masters-1670">
                                  {ui.text("masters-1671", "Tobacco curing")}
                                </b>
                              </td>
                              <td data-native-key="masters-1672">
                                <div
                                  className={ui.className("masters-1673", "mchips pc")}
                                  data-native-key="masters-1673"
                                >
                                  <span
                                    className={ui.className("masters-1674", "chip on mchip")}
                                    data-eq={"Curing barn burner"}
                                    data-native-key="masters-1674"
                                    onClick={(event) => ui.activate("masters-1674", event)}
                                  >
                                    {ui.text("masters-1675", "Curing barn burner ")}
                                    <span
                                      className={ui.className("masters-1676", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-1676"
                                    >
                                      {ui.text("masters-1677", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-1678", "chip on mchip")}
                                    data-eq={"Flue-curing barn heat exchanger"}
                                    data-native-key="masters-1678"
                                    onClick={(event) => ui.activate("masters-1678", event)}
                                  >
                                    {ui.text("masters-1679", "Flue-curing barn heat exchanger ")}
                                    <span
                                      className={ui.className("masters-1680", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-1680"
                                    >
                                      {ui.text("masters-1681", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-1682", "chip on mchip")}
                                    data-eq={"Redrying machine"}
                                    data-native-key="masters-1682"
                                    onClick={(event) => ui.activate("masters-1682", event)}
                                  >
                                    {ui.text("masters-1683", "Redrying machine ")}
                                    <span
                                      className={ui.className("masters-1684", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-1684"
                                    >
                                      {ui.text("masters-1685", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-1686", "chip on mchip")}
                                    data-eq={"Hot-air generator"}
                                    data-native-key="masters-1686"
                                    onClick={(event) => ui.activate("masters-1686", event)}
                                  >
                                    {ui.text("masters-1687", "Hot-air generator ")}
                                    <span
                                      className={ui.className("masters-1688", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-1688"
                                    >
                                      {ui.text("masters-1689", "✕")}
                                    </span>
                                  </span>
                                </div>
                                <div
                                  className={ui.className("masters-1690", "addeq")}
                                  data-native-key="masters-1690"
                                >
                                  <input
                                    className={ui.className("masters-1691", "input")}
                                    placeholder={"Add equipment to Tobacco curing"}
                                    data-native-key="masters-1691"
                                    value={ui.value("masters-1691", "")}
                                    onChange={(event) => ui.change("masters-1691", event.target.value, event)}
                                  />
                                  <button
                                    type={"button"}
                                    className={ui.className("masters-1692", "btn sm")}
                                    data-native-key="masters-1692"
                                    onClick={(event) => ui.activate("masters-1692", event)}
                                  >
                                    {ui.text("masters-1693", "+ Add")}
                                  </button>
                                </div>
                              </td>
                            </tr>
                          )}
                          {ui.visible("masters-1694") && (
                            <tr
                              className={ui.className("masters-1694", "prow")}
                              data-plant={"Cold storage / ice plants (absorption)"}
                              data-native-key="masters-1694"
                              onClick={(event) => ui.activate("masters-1694", event)}
                            >
                              <td data-native-key="masters-1695">
                                <b data-native-key="masters-1696">
                                  {ui.text("masters-1697", "Cold storage / ice plants (absorption)")}
                                </b>
                              </td>
                              <td data-native-key="masters-1698">
                                <div
                                  className={ui.className("masters-1699", "mchips pc")}
                                  data-native-key="masters-1699"
                                >
                                  <span
                                    className={ui.className("masters-1700", "chip on mchip")}
                                    data-eq={"Direct-fired VAM"}
                                    data-native-key="masters-1700"
                                    onClick={(event) => ui.activate("masters-1700", event)}
                                  >
                                    {ui.text("masters-1701", "Direct-fired VAM ")}
                                    <span
                                      className={ui.className("masters-1702", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-1702"
                                    >
                                      {ui.text("masters-1703", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-1704", "chip on mchip")}
                                    data-eq={"Hot-water driven VAM (via boiler)"}
                                    data-native-key="masters-1704"
                                    onClick={(event) => ui.activate("masters-1704", event)}
                                  >
                                    {ui.text("masters-1705", "Hot-water driven VAM (via boiler) ")}
                                    <span
                                      className={ui.className("masters-1706", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-1706"
                                    >
                                      {ui.text("masters-1707", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-1708", "chip on mchip")}
                                    data-eq={"Steam boiler for VAM"}
                                    data-native-key="masters-1708"
                                    onClick={(event) => ui.activate("masters-1708", event)}
                                  >
                                    {ui.text("masters-1709", "Steam boiler for VAM ")}
                                    <span
                                      className={ui.className("masters-1710", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-1710"
                                    >
                                      {ui.text("masters-1711", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-1712", "chip on mchip")}
                                    data-eq={"Defrost hot-water heater"}
                                    data-native-key="masters-1712"
                                    onClick={(event) => ui.activate("masters-1712", event)}
                                  >
                                    {ui.text("masters-1713", "Defrost hot-water heater ")}
                                    <span
                                      className={ui.className("masters-1714", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-1714"
                                    >
                                      {ui.text("masters-1715", "✕")}
                                    </span>
                                  </span>
                                </div>
                                <div
                                  className={ui.className("masters-1716", "addeq")}
                                  data-native-key="masters-1716"
                                >
                                  <input
                                    className={ui.className("masters-1717", "input")}
                                    placeholder={"Add equipment to Cold storage / ice plants …"}
                                    data-native-key="masters-1717"
                                    value={ui.value("masters-1717", "")}
                                    onChange={(event) => ui.change("masters-1717", event.target.value, event)}
                                  />
                                  <button
                                    type={"button"}
                                    className={ui.className("masters-1718", "btn sm")}
                                    data-native-key="masters-1718"
                                    onClick={(event) => ui.activate("masters-1718", event)}
                                  >
                                    {ui.text("masters-1719", "+ Add")}
                                  </button>
                                </div>
                              </td>
                            </tr>
                          )}
                          {ui.visible("masters-1720") && (
                            <tr
                              className={ui.className("masters-1720", "prow")}
                              data-plant={"Spinning & weaving (sizing)"}
                              data-native-key="masters-1720"
                              onClick={(event) => ui.activate("masters-1720", event)}
                            >
                              <td data-native-key="masters-1721">
                                <b data-native-key="masters-1722">
                                  {ui.text("masters-1723", "Spinning & weaving (sizing)")}
                                </b>
                              </td>
                              <td data-native-key="masters-1724">
                                <div
                                  className={ui.className("masters-1725", "mchips pc")}
                                  data-native-key="masters-1725"
                                >
                                  <span
                                    className={ui.className("masters-1726", "chip on mchip")}
                                    data-eq={"Boiler"}
                                    data-native-key="masters-1726"
                                    onClick={(event) => ui.activate("masters-1726", event)}
                                  >
                                    {ui.text("masters-1727", "Boiler ")}
                                    <span
                                      className={ui.className("masters-1728", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-1728"
                                    >
                                      {ui.text("masters-1729", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-1730", "chip on mchip")}
                                    data-eq={"Sizing machine dryer cylinders (steam)"}
                                    data-native-key="masters-1730"
                                    onClick={(event) => ui.activate("masters-1730", event)}
                                  >
                                    {ui.text("masters-1731", "Sizing machine dryer cylinders (steam) ")}
                                    <span
                                      className={ui.className("masters-1732", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-1732"
                                    >
                                      {ui.text("masters-1733", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-1734", "chip on mchip")}
                                    data-eq={"Humidification boiler"}
                                    data-native-key="masters-1734"
                                    onClick={(event) => ui.activate("masters-1734", event)}
                                  >
                                    {ui.text("masters-1735", "Humidification boiler ")}
                                    <span
                                      className={ui.className("masters-1736", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-1736"
                                    >
                                      {ui.text("masters-1737", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-1738", "chip on mchip")}
                                    data-eq={"Thermic fluid heater"}
                                    data-native-key="masters-1738"
                                    onClick={(event) => ui.activate("masters-1738", event)}
                                  >
                                    {ui.text("masters-1739", "Thermic fluid heater ")}
                                    <span
                                      className={ui.className("masters-1740", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-1740"
                                    >
                                      {ui.text("masters-1741", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-1742", "chip on mchip")}
                                    data-eq={"Hot-air dryer"}
                                    data-native-key="masters-1742"
                                    onClick={(event) => ui.activate("masters-1742", event)}
                                  >
                                    {ui.text("masters-1743", "Hot-air dryer ")}
                                    <span
                                      className={ui.className("masters-1744", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-1744"
                                    >
                                      {ui.text("masters-1745", "✕")}
                                    </span>
                                  </span>
                                </div>
                                <div
                                  className={ui.className("masters-1746", "addeq")}
                                  data-native-key="masters-1746"
                                >
                                  <input
                                    className={ui.className("masters-1747", "input")}
                                    placeholder={"Add equipment to Spinning & weaving (sizing)"}
                                    data-native-key="masters-1747"
                                    value={ui.value("masters-1747", "")}
                                    onChange={(event) => ui.change("masters-1747", event.target.value, event)}
                                  />
                                  <button
                                    type={"button"}
                                    className={ui.className("masters-1748", "btn sm")}
                                    data-native-key="masters-1748"
                                    onClick={(event) => ui.activate("masters-1748", event)}
                                  >
                                    {ui.text("masters-1749", "+ Add")}
                                  </button>
                                </div>
                              </td>
                            </tr>
                          )}
                          {ui.visible("masters-1750") && (
                            <tr
                              className={ui.className("masters-1750", "prow")}
                              data-plant={"Garment laundry & finishing"}
                              data-native-key="masters-1750"
                              onClick={(event) => ui.activate("masters-1750", event)}
                            >
                              <td data-native-key="masters-1751">
                                <b data-native-key="masters-1752">
                                  {ui.text("masters-1753", "Garment laundry & finishing")}
                                </b>
                              </td>
                              <td data-native-key="masters-1754">
                                <div
                                  className={ui.className("masters-1755", "mchips pc")}
                                  data-native-key="masters-1755"
                                >
                                  <span
                                    className={ui.className("masters-1756", "chip on mchip")}
                                    data-eq={"Boiler"}
                                    data-native-key="masters-1756"
                                    onClick={(event) => ui.activate("masters-1756", event)}
                                  >
                                    {ui.text("masters-1757", "Boiler ")}
                                    <span
                                      className={ui.className("masters-1758", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-1758"
                                    >
                                      {ui.text("masters-1759", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-1760", "chip on mchip")}
                                    data-eq={"Dryer"}
                                    data-native-key="masters-1760"
                                    onClick={(event) => ui.activate("masters-1760", event)}
                                  >
                                    {ui.text("masters-1761", "Dryer ")}
                                    <span
                                      className={ui.className("masters-1762", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-1762"
                                    >
                                      {ui.text("masters-1763", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-1764", "chip on mchip")}
                                    data-eq={"Tunnel finisher / steam press"}
                                    data-native-key="masters-1764"
                                    onClick={(event) => ui.activate("masters-1764", event)}
                                  >
                                    {ui.text("masters-1765", "Tunnel finisher / steam press ")}
                                    <span
                                      className={ui.className("masters-1766", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-1766"
                                    >
                                      {ui.text("masters-1767", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-1768", "chip on mchip")}
                                    data-eq={"Tumble dryer"}
                                    data-native-key="masters-1768"
                                    onClick={(event) => ui.activate("masters-1768", event)}
                                  >
                                    {ui.text("masters-1769", "Tumble dryer ")}
                                    <span
                                      className={ui.className("masters-1770", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-1770"
                                    >
                                      {ui.text("masters-1771", "✕")}
                                    </span>
                                  </span>
                                </div>
                                <div
                                  className={ui.className("masters-1772", "addeq")}
                                  data-native-key="masters-1772"
                                >
                                  <input
                                    className={ui.className("masters-1773", "input")}
                                    placeholder={"Add equipment to Garment laundry & finishing"}
                                    data-native-key="masters-1773"
                                    value={ui.value("masters-1773", "")}
                                    onChange={(event) => ui.change("masters-1773", event.target.value, event)}
                                  />
                                  <button
                                    type={"button"}
                                    className={ui.className("masters-1774", "btn sm")}
                                    data-native-key="masters-1774"
                                    onClick={(event) => ui.activate("masters-1774", event)}
                                  >
                                    {ui.text("masters-1775", "+ Add")}
                                  </button>
                                </div>
                              </td>
                            </tr>
                          )}
                          {ui.visible("masters-1776") && (
                            <tr
                              className={ui.className("masters-1776", "prow")}
                              data-plant={"Leather tanning & finishing"}
                              data-native-key="masters-1776"
                              onClick={(event) => ui.activate("masters-1776", event)}
                            >
                              <td data-native-key="masters-1777">
                                <b data-native-key="masters-1778">
                                  {ui.text("masters-1779", "Leather tanning & finishing")}
                                </b>
                              </td>
                              <td data-native-key="masters-1780">
                                <div
                                  className={ui.className("masters-1781", "mchips pc")}
                                  data-native-key="masters-1781"
                                >
                                  <span
                                    className={ui.className("masters-1782", "chip on mchip")}
                                    data-eq={"Boiler"}
                                    data-native-key="masters-1782"
                                    onClick={(event) => ui.activate("masters-1782", event)}
                                  >
                                    {ui.text("masters-1783", "Boiler ")}
                                    <span
                                      className={ui.className("masters-1784", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-1784"
                                    >
                                      {ui.text("masters-1785", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-1786", "chip on mchip")}
                                    data-eq={"Dryer"}
                                    data-native-key="masters-1786"
                                    onClick={(event) => ui.activate("masters-1786", event)}
                                  >
                                    {ui.text("masters-1787", "Dryer ")}
                                    <span
                                      className={ui.className("masters-1788", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-1788"
                                    >
                                      {ui.text("masters-1789", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-1790", "chip on mchip")}
                                    data-eq={"Drum / paddle dryer"}
                                    data-native-key="masters-1790"
                                    onClick={(event) => ui.activate("masters-1790", event)}
                                  >
                                    {ui.text("masters-1791", "Drum / paddle dryer ")}
                                    <span
                                      className={ui.className("masters-1792", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-1792"
                                    >
                                      {ui.text("masters-1793", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-1794", "chip on mchip")}
                                    data-eq={"Finishing hot-air oven"}
                                    data-native-key="masters-1794"
                                    onClick={(event) => ui.activate("masters-1794", event)}
                                  >
                                    {ui.text("masters-1795", "Finishing hot-air oven ")}
                                    <span
                                      className={ui.className("masters-1796", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-1796"
                                    >
                                      {ui.text("masters-1797", "✕")}
                                    </span>
                                  </span>
                                </div>
                                <div
                                  className={ui.className("masters-1798", "addeq")}
                                  data-native-key="masters-1798"
                                >
                                  <input
                                    className={ui.className("masters-1799", "input")}
                                    placeholder={"Add equipment to Leather tanning & finishing"}
                                    data-native-key="masters-1799"
                                    value={ui.value("masters-1799", "")}
                                    onChange={(event) => ui.change("masters-1799", event.target.value, event)}
                                  />
                                  <button
                                    type={"button"}
                                    className={ui.className("masters-1800", "btn sm")}
                                    data-native-key="masters-1800"
                                    onClick={(event) => ui.activate("masters-1800", event)}
                                  >
                                    {ui.text("masters-1801", "+ Add")}
                                  </button>
                                </div>
                              </td>
                            </tr>
                          )}
                          {ui.visible("masters-1802") && (
                            <tr
                              className={ui.className("masters-1802", "prow")}
                              data-plant={"Printing & lamination"}
                              data-native-key="masters-1802"
                              onClick={(event) => ui.activate("masters-1802", event)}
                            >
                              <td data-native-key="masters-1803">
                                <b data-native-key="masters-1804">
                                  {ui.text("masters-1805", "Printing & lamination")}
                                </b>
                              </td>
                              <td data-native-key="masters-1806">
                                <div
                                  className={ui.className("masters-1807", "mchips pc")}
                                  data-native-key="masters-1807"
                                >
                                  <span
                                    className={ui.className("masters-1808", "chip on mchip")}
                                    data-eq={"Dryer"}
                                    data-native-key="masters-1808"
                                    onClick={(event) => ui.activate("masters-1808", event)}
                                  >
                                    {ui.text("masters-1809", "Dryer ")}
                                    <span
                                      className={ui.className("masters-1810", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-1810"
                                    >
                                      {ui.text("masters-1811", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-1812", "chip on mchip")}
                                    data-eq={"Hot air generator"}
                                    data-native-key="masters-1812"
                                    onClick={(event) => ui.activate("masters-1812", event)}
                                  >
                                    {ui.text("masters-1813", "Hot air generator ")}
                                    <span
                                      className={ui.className("masters-1814", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-1814"
                                    >
                                      {ui.text("masters-1815", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-1816", "chip on mchip")}
                                    data-eq={"Gravure / flexo dryer"}
                                    data-native-key="masters-1816"
                                    onClick={(event) => ui.activate("masters-1816", event)}
                                  >
                                    {ui.text("masters-1817", "Gravure / flexo dryer ")}
                                    <span
                                      className={ui.className("masters-1818", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-1818"
                                    >
                                      {ui.text("masters-1819", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-1820", "chip on mchip")}
                                    data-eq={"Lamination oven"}
                                    data-native-key="masters-1820"
                                    onClick={(event) => ui.activate("masters-1820", event)}
                                  >
                                    {ui.text("masters-1821", "Lamination oven ")}
                                    <span
                                      className={ui.className("masters-1822", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-1822"
                                    >
                                      {ui.text("masters-1823", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-1824", "chip on mchip")}
                                    data-eq={"Hot-air generator"}
                                    data-native-key="masters-1824"
                                    onClick={(event) => ui.activate("masters-1824", event)}
                                  >
                                    {ui.text("masters-1825", "Hot-air generator ")}
                                    <span
                                      className={ui.className("masters-1826", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-1826"
                                    >
                                      {ui.text("masters-1827", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-1828", "chip on mchip")}
                                    data-eq={"Thermic fluid heater (rollers)"}
                                    data-native-key="masters-1828"
                                    onClick={(event) => ui.activate("masters-1828", event)}
                                  >
                                    {ui.text("masters-1829", "Thermic fluid heater (rollers) ")}
                                    <span
                                      className={ui.className("masters-1830", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-1830"
                                    >
                                      {ui.text("masters-1831", "✕")}
                                    </span>
                                  </span>
                                </div>
                                <div
                                  className={ui.className("masters-1832", "addeq")}
                                  data-native-key="masters-1832"
                                >
                                  <input
                                    className={ui.className("masters-1833", "input")}
                                    placeholder={"Add equipment to Printing & lamination"}
                                    data-native-key="masters-1833"
                                    value={ui.value("masters-1833", "")}
                                    onChange={(event) => ui.change("masters-1833", event.target.value, event)}
                                  />
                                  <button
                                    type={"button"}
                                    className={ui.className("masters-1834", "btn sm")}
                                    data-native-key="masters-1834"
                                    onClick={(event) => ui.activate("masters-1834", event)}
                                  >
                                    {ui.text("masters-1835", "+ Add")}
                                  </button>
                                </div>
                              </td>
                            </tr>
                          )}
                          {ui.visible("masters-1836") && (
                            <tr
                              className={ui.className("masters-1836", "prow")}
                              data-plant={"Refractory & insulation"}
                              data-native-key="masters-1836"
                              onClick={(event) => ui.activate("masters-1836", event)}
                            >
                              <td data-native-key="masters-1837">
                                <b data-native-key="masters-1838">
                                  {ui.text("masters-1839", "Refractory & insulation")}
                                </b>
                              </td>
                              <td data-native-key="masters-1840">
                                <div
                                  className={ui.className("masters-1841", "mchips pc")}
                                  data-native-key="masters-1841"
                                >
                                  <span
                                    className={ui.className("masters-1842", "chip on mchip")}
                                    data-eq={"Kiln"}
                                    data-native-key="masters-1842"
                                    onClick={(event) => ui.activate("masters-1842", event)}
                                  >
                                    {ui.text("masters-1843", "Kiln ")}
                                    <span
                                      className={ui.className("masters-1844", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-1844"
                                    >
                                      {ui.text("masters-1845", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-1846", "chip on mchip")}
                                    data-eq={"Dryer"}
                                    data-native-key="masters-1846"
                                    onClick={(event) => ui.activate("masters-1846", event)}
                                  >
                                    {ui.text("masters-1847", "Dryer ")}
                                    <span
                                      className={ui.className("masters-1848", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-1848"
                                    >
                                      {ui.text("masters-1849", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-1850", "chip on mchip")}
                                    data-eq={"Tunnel kiln"}
                                    data-native-key="masters-1850"
                                    onClick={(event) => ui.activate("masters-1850", event)}
                                  >
                                    {ui.text("masters-1851", "Tunnel kiln ")}
                                    <span
                                      className={ui.className("masters-1852", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-1852"
                                    >
                                      {ui.text("masters-1853", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-1854", "chip on mchip")}
                                    data-eq={"Dryer tunnel"}
                                    data-native-key="masters-1854"
                                    onClick={(event) => ui.activate("masters-1854", event)}
                                  >
                                    {ui.text("masters-1855", "Dryer tunnel ")}
                                    <span
                                      className={ui.className("masters-1856", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-1856"
                                    >
                                      {ui.text("masters-1857", "✕")}
                                    </span>
                                  </span>
                                </div>
                                <div
                                  className={ui.className("masters-1858", "addeq")}
                                  data-native-key="masters-1858"
                                >
                                  <input
                                    className={ui.className("masters-1859", "input")}
                                    placeholder={"Add equipment to Refractory & insulation"}
                                    data-native-key="masters-1859"
                                    value={ui.value("masters-1859", "")}
                                    onChange={(event) => ui.change("masters-1859", event.target.value, event)}
                                  />
                                  <button
                                    type={"button"}
                                    className={ui.className("masters-1860", "btn sm")}
                                    data-native-key="masters-1860"
                                    onClick={(event) => ui.activate("masters-1860", event)}
                                  >
                                    {ui.text("masters-1861", "+ Add")}
                                  </button>
                                </div>
                              </td>
                            </tr>
                          )}
                          {ui.visible("masters-1862") && (
                            <tr
                              className={ui.className("masters-1862", "prow")}
                              data-plant={"Enamel, frit & glaze"}
                              data-native-key="masters-1862"
                              onClick={(event) => ui.activate("masters-1862", event)}
                            >
                              <td data-native-key="masters-1863">
                                <b data-native-key="masters-1864">
                                  {ui.text("masters-1865", "Enamel, frit & glaze")}
                                </b>
                              </td>
                              <td data-native-key="masters-1866">
                                <div
                                  className={ui.className("masters-1867", "mchips pc")}
                                  data-native-key="masters-1867"
                                >
                                  <span
                                    className={ui.className("masters-1868", "chip on mchip")}
                                    data-eq={"Smelter"}
                                    data-native-key="masters-1868"
                                    onClick={(event) => ui.activate("masters-1868", event)}
                                  >
                                    {ui.text("masters-1869", "Smelter ")}
                                    <span
                                      className={ui.className("masters-1870", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-1870"
                                    >
                                      {ui.text("masters-1871", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-1872", "chip on mchip")}
                                    data-eq={"Frit smelter"}
                                    data-native-key="masters-1872"
                                    onClick={(event) => ui.activate("masters-1872", event)}
                                  >
                                    {ui.text("masters-1873", "Frit smelter ")}
                                    <span
                                      className={ui.className("masters-1874", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-1874"
                                    >
                                      {ui.text("masters-1875", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-1876", "chip on mchip")}
                                    data-eq={"Enamelling furnace"}
                                    data-native-key="masters-1876"
                                    onClick={(event) => ui.activate("masters-1876", event)}
                                  >
                                    {ui.text("masters-1877", "Enamelling furnace ")}
                                    <span
                                      className={ui.className("masters-1878", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-1878"
                                    >
                                      {ui.text("masters-1879", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-1880", "chip on mchip")}
                                    data-eq={"Drying oven"}
                                    data-native-key="masters-1880"
                                    onClick={(event) => ui.activate("masters-1880", event)}
                                  >
                                    {ui.text("masters-1881", "Drying oven ")}
                                    <span
                                      className={ui.className("masters-1882", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-1882"
                                    >
                                      {ui.text("masters-1883", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-1884", "chip on mchip")}
                                    data-eq={"Kiln"}
                                    data-native-key="masters-1884"
                                    onClick={(event) => ui.activate("masters-1884", event)}
                                  >
                                    {ui.text("masters-1885", "Kiln ")}
                                    <span
                                      className={ui.className("masters-1886", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-1886"
                                    >
                                      {ui.text("masters-1887", "✕")}
                                    </span>
                                  </span>
                                </div>
                                <div
                                  className={ui.className("masters-1888", "addeq")}
                                  data-native-key="masters-1888"
                                >
                                  <input
                                    className={ui.className("masters-1889", "input")}
                                    placeholder={"Add equipment to Enamel, frit & glaze"}
                                    data-native-key="masters-1889"
                                    value={ui.value("masters-1889", "")}
                                    onChange={(event) => ui.change("masters-1889", event.target.value, event)}
                                  />
                                  <button
                                    type={"button"}
                                    className={ui.className("masters-1890", "btn sm")}
                                    data-native-key="masters-1890"
                                    onClick={(event) => ui.activate("masters-1890", event)}
                                  >
                                    {ui.text("masters-1891", "+ Add")}
                                  </button>
                                </div>
                              </td>
                            </tr>
                          )}
                          {ui.visible("masters-1892") && (
                            <tr
                              className={ui.className("masters-1892", "prow")}
                              data-plant={"FRP & composites"}
                              data-native-key="masters-1892"
                              onClick={(event) => ui.activate("masters-1892", event)}
                            >
                              <td data-native-key="masters-1893">
                                <b data-native-key="masters-1894">
                                  {ui.text("masters-1895", "FRP & composites")}
                                </b>
                              </td>
                              <td data-native-key="masters-1896">
                                <div
                                  className={ui.className("masters-1897", "mchips pc")}
                                  data-native-key="masters-1897"
                                >
                                  <span
                                    className={ui.className("masters-1898", "chip on mchip")}
                                    data-eq={"Curing oven"}
                                    data-native-key="masters-1898"
                                    onClick={(event) => ui.activate("masters-1898", event)}
                                  >
                                    {ui.text("masters-1899", "Curing oven ")}
                                    <span
                                      className={ui.className("masters-1900", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-1900"
                                    >
                                      {ui.text("masters-1901", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-1902", "chip on mchip")}
                                    data-eq={"Hot-water / steam boiler for moulds"}
                                    data-native-key="masters-1902"
                                    onClick={(event) => ui.activate("masters-1902", event)}
                                  >
                                    {ui.text("masters-1903", "Hot-water / steam boiler for moulds ")}
                                    <span
                                      className={ui.className("masters-1904", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-1904"
                                    >
                                      {ui.text("masters-1905", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-1906", "chip on mchip")}
                                    data-eq={"Thermic fluid heater"}
                                    data-native-key="masters-1906"
                                    onClick={(event) => ui.activate("masters-1906", event)}
                                  >
                                    {ui.text("masters-1907", "Thermic fluid heater ")}
                                    <span
                                      className={ui.className("masters-1908", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-1908"
                                    >
                                      {ui.text("masters-1909", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-1910", "chip on mchip")}
                                    data-eq={"Post-cure oven"}
                                    data-native-key="masters-1910"
                                    onClick={(event) => ui.activate("masters-1910", event)}
                                  >
                                    {ui.text("masters-1911", "Post-cure oven ")}
                                    <span
                                      className={ui.className("masters-1912", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-1912"
                                    >
                                      {ui.text("masters-1913", "✕")}
                                    </span>
                                  </span>
                                </div>
                                <div
                                  className={ui.className("masters-1914", "addeq")}
                                  data-native-key="masters-1914"
                                >
                                  <input
                                    className={ui.className("masters-1915", "input")}
                                    placeholder={"Add equipment to FRP & composites"}
                                    data-native-key="masters-1915"
                                    value={ui.value("masters-1915", "")}
                                    onChange={(event) => ui.change("masters-1915", event.target.value, event)}
                                  />
                                  <button
                                    type={"button"}
                                    className={ui.className("masters-1916", "btn sm")}
                                    data-native-key="masters-1916"
                                    onClick={(event) => ui.activate("masters-1916", event)}
                                  >
                                    {ui.text("masters-1917", "+ Add")}
                                  </button>
                                </div>
                              </td>
                            </tr>
                          )}
                          {ui.visible("masters-1918") && (
                            <tr
                              className={ui.className("masters-1918", "prow")}
                              data-plant={"Foam, mattress & coir"}
                              data-native-key="masters-1918"
                              onClick={(event) => ui.activate("masters-1918", event)}
                            >
                              <td data-native-key="masters-1919">
                                <b data-native-key="masters-1920">
                                  {ui.text("masters-1921", "Foam, mattress & coir")}
                                </b>
                              </td>
                              <td data-native-key="masters-1922">
                                <div
                                  className={ui.className("masters-1923", "mchips pc")}
                                  data-native-key="masters-1923"
                                >
                                  <span
                                    className={ui.className("masters-1924", "chip on mchip")}
                                    data-eq={"Boiler"}
                                    data-native-key="masters-1924"
                                    onClick={(event) => ui.activate("masters-1924", event)}
                                  >
                                    {ui.text("masters-1925", "Boiler ")}
                                    <span
                                      className={ui.className("masters-1926", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-1926"
                                    >
                                      {ui.text("masters-1927", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-1928", "chip on mchip")}
                                    data-eq={"Dryer"}
                                    data-native-key="masters-1928"
                                    onClick={(event) => ui.activate("masters-1928", event)}
                                  >
                                    {ui.text("masters-1929", "Dryer ")}
                                    <span
                                      className={ui.className("masters-1930", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-1930"
                                    >
                                      {ui.text("masters-1931", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-1932", "chip on mchip")}
                                    data-eq={"Foam curing oven"}
                                    data-native-key="masters-1932"
                                    onClick={(event) => ui.activate("masters-1932", event)}
                                  >
                                    {ui.text("masters-1933", "Foam curing oven ")}
                                    <span
                                      className={ui.className("masters-1934", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-1934"
                                    >
                                      {ui.text("masters-1935", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-1936", "chip on mchip")}
                                    data-eq={"Boiler (steam moulding)"}
                                    data-native-key="masters-1936"
                                    onClick={(event) => ui.activate("masters-1936", event)}
                                  >
                                    {ui.text("masters-1937", "Boiler (steam moulding) ")}
                                    <span
                                      className={ui.className("masters-1938", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-1938"
                                    >
                                      {ui.text("masters-1939", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-1940", "chip on mchip")}
                                    data-eq={"Coir dryer"}
                                    data-native-key="masters-1940"
                                    onClick={(event) => ui.activate("masters-1940", event)}
                                  >
                                    {ui.text("masters-1941", "Coir dryer ")}
                                    <span
                                      className={ui.className("masters-1942", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-1942"
                                    >
                                      {ui.text("masters-1943", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-1944", "chip on mchip")}
                                    data-eq={"Latex vulcanising oven"}
                                    data-native-key="masters-1944"
                                    onClick={(event) => ui.activate("masters-1944", event)}
                                  >
                                    {ui.text("masters-1945", "Latex vulcanising oven ")}
                                    <span
                                      className={ui.className("masters-1946", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-1946"
                                    >
                                      {ui.text("masters-1947", "✕")}
                                    </span>
                                  </span>
                                </div>
                                <div
                                  className={ui.className("masters-1948", "addeq")}
                                  data-native-key="masters-1948"
                                >
                                  <input
                                    className={ui.className("masters-1949", "input")}
                                    placeholder={"Add equipment to Foam, mattress & coir"}
                                    data-native-key="masters-1949"
                                    value={ui.value("masters-1949", "")}
                                    onChange={(event) => ui.change("masters-1949", event.target.value, event)}
                                  />
                                  <button
                                    type={"button"}
                                    className={ui.className("masters-1950", "btn sm")}
                                    data-native-key="masters-1950"
                                    onClick={(event) => ui.activate("masters-1950", event)}
                                  >
                                    {ui.text("masters-1951", "+ Add")}
                                  </button>
                                </div>
                              </td>
                            </tr>
                          )}
                          {ui.visible("masters-1952") && (
                            <tr
                              className={ui.className("masters-1952", "prow")}
                              data-plant={"Plywood, timber & MDF"}
                              data-native-key="masters-1952"
                              onClick={(event) => ui.activate("masters-1952", event)}
                            >
                              <td data-native-key="masters-1953">
                                <b data-native-key="masters-1954">
                                  {ui.text("masters-1955", "Plywood, timber & MDF")}
                                </b>
                              </td>
                              <td data-native-key="masters-1956">
                                <div
                                  className={ui.className("masters-1957", "mchips pc")}
                                  data-native-key="masters-1957"
                                >
                                  <span
                                    className={ui.className("masters-1958", "chip on mchip")}
                                    data-eq={"Kiln dryer"}
                                    data-native-key="masters-1958"
                                    onClick={(event) => ui.activate("masters-1958", event)}
                                  >
                                    {ui.text("masters-1959", "Kiln dryer ")}
                                    <span
                                      className={ui.className("masters-1960", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-1960"
                                    >
                                      {ui.text("masters-1961", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-1962", "chip on mchip")}
                                    data-eq={"Hot-press boiler / TFH"}
                                    data-native-key="masters-1962"
                                    onClick={(event) => ui.activate("masters-1962", event)}
                                  >
                                    {ui.text("masters-1963", "Hot-press boiler / TFH ")}
                                    <span
                                      className={ui.className("masters-1964", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-1964"
                                    >
                                      {ui.text("masters-1965", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-1966", "chip on mchip")}
                                    data-eq={"Veneer dryer"}
                                    data-native-key="masters-1966"
                                    onClick={(event) => ui.activate("masters-1966", event)}
                                  >
                                    {ui.text("masters-1967", "Veneer dryer ")}
                                    <span
                                      className={ui.className("masters-1968", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-1968"
                                    >
                                      {ui.text("masters-1969", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-1970", "chip on mchip")}
                                    data-eq={"Hot press (thermic fluid)"}
                                    data-native-key="masters-1970"
                                    onClick={(event) => ui.activate("masters-1970", event)}
                                  >
                                    {ui.text("masters-1971", "Hot press (thermic fluid) ")}
                                    <span
                                      className={ui.className("masters-1972", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-1972"
                                    >
                                      {ui.text("masters-1973", "✕")}
                                    </span>
                                  </span>
                                </div>
                                <div
                                  className={ui.className("masters-1974", "addeq")}
                                  data-native-key="masters-1974"
                                >
                                  <input
                                    className={ui.className("masters-1975", "input")}
                                    placeholder={"Add equipment to Plywood, timber & MDF"}
                                    data-native-key="masters-1975"
                                    value={ui.value("masters-1975", "")}
                                    onChange={(event) => ui.change("masters-1975", event.target.value, event)}
                                  />
                                  <button
                                    type={"button"}
                                    className={ui.className("masters-1976", "btn sm")}
                                    data-native-key="masters-1976"
                                    onClick={(event) => ui.activate("masters-1976", event)}
                                  >
                                    {ui.text("masters-1977", "+ Add")}
                                  </button>
                                </div>
                              </td>
                            </tr>
                          )}
                          {ui.visible("masters-1978") && (
                            <tr
                              className={ui.className("masters-1978", "prow")}
                              data-plant={"Match, agarbatti & candles"}
                              data-native-key="masters-1978"
                              onClick={(event) => ui.activate("masters-1978", event)}
                            >
                              <td data-native-key="masters-1979">
                                <b data-native-key="masters-1980">
                                  {ui.text("masters-1981", "Match, agarbatti & candles")}
                                </b>
                              </td>
                              <td data-native-key="masters-1982">
                                <div
                                  className={ui.className("masters-1983", "mchips pc")}
                                  data-native-key="masters-1983"
                                >
                                  <span
                                    className={ui.className("masters-1984", "chip on mchip")}
                                    data-eq={"Dryer"}
                                    data-native-key="masters-1984"
                                    onClick={(event) => ui.activate("masters-1984", event)}
                                  >
                                    {ui.text("masters-1985", "Dryer ")}
                                    <span
                                      className={ui.className("masters-1986", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-1986"
                                    >
                                      {ui.text("masters-1987", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-1988", "chip on mchip")}
                                    data-eq={"Wax melter"}
                                    data-native-key="masters-1988"
                                    onClick={(event) => ui.activate("masters-1988", event)}
                                  >
                                    {ui.text("masters-1989", "Wax melter ")}
                                    <span
                                      className={ui.className("masters-1990", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-1990"
                                    >
                                      {ui.text("masters-1991", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-1992", "chip on mchip")}
                                    data-eq={"Agarbatti dryer"}
                                    data-native-key="masters-1992"
                                    onClick={(event) => ui.activate("masters-1992", event)}
                                  >
                                    {ui.text("masters-1993", "Agarbatti dryer ")}
                                    <span
                                      className={ui.className("masters-1994", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-1994"
                                    >
                                      {ui.text("masters-1995", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-1996", "chip on mchip")}
                                    data-eq={"Wax melter / kettle"}
                                    data-native-key="masters-1996"
                                    onClick={(event) => ui.activate("masters-1996", event)}
                                  >
                                    {ui.text("masters-1997", "Wax melter / kettle ")}
                                    <span
                                      className={ui.className("masters-1998", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-1998"
                                    >
                                      {ui.text("masters-1999", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-2000", "chip on mchip")}
                                    data-eq={"Match splint dryer"}
                                    data-native-key="masters-2000"
                                    onClick={(event) => ui.activate("masters-2000", event)}
                                  >
                                    {ui.text("masters-2001", "Match splint dryer ")}
                                    <span
                                      className={ui.className("masters-2002", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-2002"
                                    >
                                      {ui.text("masters-2003", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-2004", "chip on mchip")}
                                    data-eq={"Hot-air generator"}
                                    data-native-key="masters-2004"
                                    onClick={(event) => ui.activate("masters-2004", event)}
                                  >
                                    {ui.text("masters-2005", "Hot-air generator ")}
                                    <span
                                      className={ui.className("masters-2006", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-2006"
                                    >
                                      {ui.text("masters-2007", "✕")}
                                    </span>
                                  </span>
                                </div>
                                <div
                                  className={ui.className("masters-2008", "addeq")}
                                  data-native-key="masters-2008"
                                >
                                  <input
                                    className={ui.className("masters-2009", "input")}
                                    placeholder={"Add equipment to Match, agarbatti & candles"}
                                    data-native-key="masters-2009"
                                    value={ui.value("masters-2009", "")}
                                    onChange={(event) => ui.change("masters-2009", event.target.value, event)}
                                  />
                                  <button
                                    type={"button"}
                                    className={ui.className("masters-2010", "btn sm")}
                                    data-native-key="masters-2010"
                                    onClick={(event) => ui.activate("masters-2010", event)}
                                  >
                                    {ui.text("masters-2011", "+ Add")}
                                  </button>
                                </div>
                              </td>
                            </tr>
                          )}
                          {ui.visible("masters-2012") && (
                            <tr
                              className={ui.className("masters-2012", "prow")}
                              data-plant={"Crematoria"}
                              data-native-key="masters-2012"
                              onClick={(event) => ui.activate("masters-2012", event)}
                            >
                              <td data-native-key="masters-2013">
                                <b data-native-key="masters-2014">{ui.text("masters-2015", "Crematoria")}</b>
                              </td>
                              <td data-native-key="masters-2016">
                                <div
                                  className={ui.className("masters-2017", "mchips pc")}
                                  data-native-key="masters-2017"
                                >
                                  <span
                                    className={ui.className("masters-2018", "chip on mchip")}
                                    data-eq={"Cremation furnace"}
                                    data-native-key="masters-2018"
                                    onClick={(event) => ui.activate("masters-2018", event)}
                                  >
                                    {ui.text("masters-2019", "Cremation furnace ")}
                                    <span
                                      className={ui.className("masters-2020", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-2020"
                                    >
                                      {ui.text("masters-2021", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-2022", "chip on mchip")}
                                    data-eq={"Afterburner / secondary chamber"}
                                    data-native-key="masters-2022"
                                    onClick={(event) => ui.activate("masters-2022", event)}
                                  >
                                    {ui.text("masters-2023", "Afterburner / secondary chamber ")}
                                    <span
                                      className={ui.className("masters-2024", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-2024"
                                    >
                                      {ui.text("masters-2025", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-2026", "chip on mchip")}
                                    data-eq={"Incinerator (animal / bio-waste)"}
                                    data-native-key="masters-2026"
                                    onClick={(event) => ui.activate("masters-2026", event)}
                                  >
                                    {ui.text("masters-2027", "Incinerator (animal / bio-waste) ")}
                                    <span
                                      className={ui.className("masters-2028", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-2028"
                                    >
                                      {ui.text("masters-2029", "✕")}
                                    </span>
                                  </span>
                                </div>
                                <div
                                  className={ui.className("masters-2030", "addeq")}
                                  data-native-key="masters-2030"
                                >
                                  <input
                                    className={ui.className("masters-2031", "input")}
                                    placeholder={"Add equipment to Crematoria"}
                                    data-native-key="masters-2031"
                                    value={ui.value("masters-2031", "")}
                                    onChange={(event) => ui.change("masters-2031", event.target.value, event)}
                                  />
                                  <button
                                    type={"button"}
                                    className={ui.className("masters-2032", "btn sm")}
                                    data-native-key="masters-2032"
                                    onClick={(event) => ui.activate("masters-2032", event)}
                                  >
                                    {ui.text("masters-2033", "+ Add")}
                                  </button>
                                </div>
                              </td>
                            </tr>
                          )}
                          {ui.visible("masters-2034") && (
                            <tr
                              className={ui.className("masters-2034", "prow")}
                              data-plant={"Laboratories & R&D"}
                              data-native-key="masters-2034"
                              onClick={(event) => ui.activate("masters-2034", event)}
                            >
                              <td data-native-key="masters-2035">
                                <b data-native-key="masters-2036">
                                  {ui.text("masters-2037", "Laboratories & R&D")}
                                </b>
                              </td>
                              <td data-native-key="masters-2038">
                                <div
                                  className={ui.className("masters-2039", "mchips pc")}
                                  data-native-key="masters-2039"
                                >
                                  <span
                                    className={ui.className("masters-2040", "chip on mchip")}
                                    data-eq={"Furnace"}
                                    data-native-key="masters-2040"
                                    onClick={(event) => ui.activate("masters-2040", event)}
                                  >
                                    {ui.text("masters-2041", "Furnace ")}
                                    <span
                                      className={ui.className("masters-2042", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-2042"
                                    >
                                      {ui.text("masters-2043", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-2044", "chip on mchip")}
                                    data-eq={"Oven"}
                                    data-native-key="masters-2044"
                                    onClick={(event) => ui.activate("masters-2044", event)}
                                  >
                                    {ui.text("masters-2045", "Oven ")}
                                    <span
                                      className={ui.className("masters-2046", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-2046"
                                    >
                                      {ui.text("masters-2047", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-2048", "chip on mchip")}
                                    data-eq={"Muffle furnace"}
                                    data-native-key="masters-2048"
                                    onClick={(event) => ui.activate("masters-2048", event)}
                                  >
                                    {ui.text("masters-2049", "Muffle furnace ")}
                                    <span
                                      className={ui.className("masters-2050", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-2050"
                                    >
                                      {ui.text("masters-2051", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-2052", "chip on mchip")}
                                    data-eq={"Hot-air oven"}
                                    data-native-key="masters-2052"
                                    onClick={(event) => ui.activate("masters-2052", event)}
                                  >
                                    {ui.text("masters-2053", "Hot-air oven ")}
                                    <span
                                      className={ui.className("masters-2054", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-2054"
                                    >
                                      {ui.text("masters-2055", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-2056", "chip on mchip")}
                                    data-eq={"Small boiler"}
                                    data-native-key="masters-2056"
                                    onClick={(event) => ui.activate("masters-2056", event)}
                                  >
                                    {ui.text("masters-2057", "Small boiler ")}
                                    <span
                                      className={ui.className("masters-2058", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-2058"
                                    >
                                      {ui.text("masters-2059", "✕")}
                                    </span>
                                  </span>
                                </div>
                                <div
                                  className={ui.className("masters-2060", "addeq")}
                                  data-native-key="masters-2060"
                                >
                                  <input
                                    className={ui.className("masters-2061", "input")}
                                    placeholder={"Add equipment to Laboratories & R&D"}
                                    data-native-key="masters-2061"
                                    value={ui.value("masters-2061", "")}
                                    onChange={(event) => ui.change("masters-2061", event.target.value, event)}
                                  />
                                  <button
                                    type={"button"}
                                    className={ui.className("masters-2062", "btn sm")}
                                    data-native-key="masters-2062"
                                    onClick={(event) => ui.activate("masters-2062", event)}
                                  >
                                    {ui.text("masters-2063", "+ Add")}
                                  </button>
                                </div>
                              </td>
                            </tr>
                          )}
                          {ui.visible("masters-2064") && (
                            <tr
                              className={ui.className("masters-2064", "prow")}
                              data-plant={"DG-set / captive power"}
                              data-native-key="masters-2064"
                              onClick={(event) => ui.activate("masters-2064", event)}
                            >
                              <td data-native-key="masters-2065">
                                <b data-native-key="masters-2066">
                                  {ui.text("masters-2067", "DG-set / captive power")}
                                </b>
                              </td>
                              <td data-native-key="masters-2068">
                                <div
                                  className={ui.className("masters-2069", "mchips pc")}
                                  data-native-key="masters-2069"
                                >
                                  <span
                                    className={ui.className("masters-2070", "chip on mchip")}
                                    data-eq={"DG set (dual-fuel or gas genset)"}
                                    data-native-key="masters-2070"
                                    onClick={(event) => ui.activate("masters-2070", event)}
                                  >
                                    {ui.text("masters-2071", "DG set (dual-fuel or gas genset) ")}
                                    <span
                                      className={ui.className("masters-2072", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-2072"
                                    >
                                      {ui.text("masters-2073", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-2074", "chip on mchip")}
                                    data-eq={"Gas genset"}
                                    data-native-key="masters-2074"
                                    onClick={(event) => ui.activate("masters-2074", event)}
                                  >
                                    {ui.text("masters-2075", "Gas genset ")}
                                    <span
                                      className={ui.className("masters-2076", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-2076"
                                    >
                                      {ui.text("masters-2077", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-2078", "chip on mchip")}
                                    data-eq={"CHP / heat-recovery boiler behind engine"}
                                    data-native-key="masters-2078"
                                    onClick={(event) => ui.activate("masters-2078", event)}
                                  >
                                    {ui.text("masters-2079", "CHP / heat-recovery boiler behind engine ")}
                                    <span
                                      className={ui.className("masters-2080", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-2080"
                                    >
                                      {ui.text("masters-2081", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-2082", "chip on mchip")}
                                    data-eq={"Standby generator"}
                                    data-native-key="masters-2082"
                                    onClick={(event) => ui.activate("masters-2082", event)}
                                  >
                                    {ui.text("masters-2083", "Standby generator ")}
                                    <span
                                      className={ui.className("masters-2084", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-2084"
                                    >
                                      {ui.text("masters-2085", "✕")}
                                    </span>
                                  </span>
                                </div>
                                <div
                                  className={ui.className("masters-2086", "addeq")}
                                  data-native-key="masters-2086"
                                >
                                  <input
                                    className={ui.className("masters-2087", "input")}
                                    placeholder={"Add equipment to DG-set / captive power"}
                                    data-native-key="masters-2087"
                                    value={ui.value("masters-2087", "")}
                                    onChange={(event) => ui.change("masters-2087", event.target.value, event)}
                                  />
                                  <button
                                    type={"button"}
                                    className={ui.className("masters-2088", "btn sm")}
                                    data-native-key="masters-2088"
                                    onClick={(event) => ui.activate("masters-2088", event)}
                                  >
                                    {ui.text("masters-2089", "+ Add")}
                                  </button>
                                </div>
                              </td>
                            </tr>
                          )}
                          {ui.visible("masters-2090") && (
                            <tr
                              className={ui.className("masters-2090", "prow")}
                              data-plant={"Captive steam / hot-water utility"}
                              data-native-key="masters-2090"
                              onClick={(event) => ui.activate("masters-2090", event)}
                            >
                              <td data-native-key="masters-2091">
                                <b data-native-key="masters-2092">
                                  {ui.text("masters-2093", "Captive steam / hot-water utility")}
                                </b>
                              </td>
                              <td data-native-key="masters-2094">
                                <div
                                  className={ui.className("masters-2095", "mchips pc")}
                                  data-native-key="masters-2095"
                                >
                                  <span
                                    className={ui.className("masters-2096", "chip on mchip")}
                                    data-eq={"Boiler"}
                                    data-native-key="masters-2096"
                                    onClick={(event) => ui.activate("masters-2096", event)}
                                  >
                                    {ui.text("masters-2097", "Boiler ")}
                                    <span
                                      className={ui.className("masters-2098", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-2098"
                                    >
                                      {ui.text("masters-2099", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-2100", "chip on mchip")}
                                    data-eq={"Hot water generator"}
                                    data-native-key="masters-2100"
                                    onClick={(event) => ui.activate("masters-2100", event)}
                                  >
                                    {ui.text("masters-2101", "Hot water generator ")}
                                    <span
                                      className={ui.className("masters-2102", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-2102"
                                    >
                                      {ui.text("masters-2103", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-2104", "chip on mchip")}
                                    data-eq={"Steam boiler (fire-tube)"}
                                    data-native-key="masters-2104"
                                    onClick={(event) => ui.activate("masters-2104", event)}
                                  >
                                    {ui.text("masters-2105", "Steam boiler (fire-tube) ")}
                                    <span
                                      className={ui.className("masters-2106", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-2106"
                                    >
                                      {ui.text("masters-2107", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-2108", "chip on mchip")}
                                    data-eq={"Water-tube boiler"}
                                    data-native-key="masters-2108"
                                    onClick={(event) => ui.activate("masters-2108", event)}
                                  >
                                    {ui.text("masters-2109", "Water-tube boiler ")}
                                    <span
                                      className={ui.className("masters-2110", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-2110"
                                    >
                                      {ui.text("masters-2111", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-2112", "chip on mchip")}
                                    data-eq={"Hot-water generator"}
                                    data-native-key="masters-2112"
                                    onClick={(event) => ui.activate("masters-2112", event)}
                                  >
                                    {ui.text("masters-2113", "Hot-water generator ")}
                                    <span
                                      className={ui.className("masters-2114", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-2114"
                                    >
                                      {ui.text("masters-2115", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-2116", "chip on mchip")}
                                    data-eq={"Thermic fluid heater"}
                                    data-native-key="masters-2116"
                                    onClick={(event) => ui.activate("masters-2116", event)}
                                  >
                                    {ui.text("masters-2117", "Thermic fluid heater ")}
                                    <span
                                      className={ui.className("masters-2118", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-2118"
                                    >
                                      {ui.text("masters-2119", "✕")}
                                    </span>
                                  </span>
                                </div>
                                <div
                                  className={ui.className("masters-2120", "addeq")}
                                  data-native-key="masters-2120"
                                >
                                  <input
                                    className={ui.className("masters-2121", "input")}
                                    placeholder={"Add equipment to Captive steam / hot-water …"}
                                    data-native-key="masters-2121"
                                    value={ui.value("masters-2121", "")}
                                    onChange={(event) => ui.change("masters-2121", event.target.value, event)}
                                  />
                                  <button
                                    type={"button"}
                                    className={ui.className("masters-2122", "btn sm")}
                                    data-native-key="masters-2122"
                                    onClick={(event) => ui.activate("masters-2122", event)}
                                  >
                                    {ui.text("masters-2123", "+ Add")}
                                  </button>
                                </div>
                              </td>
                            </tr>
                          )}
                          {ui.visible("masters-2124") && (
                            <tr
                              className={ui.className("masters-2124", "prow")}
                              data-plant={"Cooling via absorption chiller"}
                              data-native-key="masters-2124"
                              onClick={(event) => ui.activate("masters-2124", event)}
                            >
                              <td data-native-key="masters-2125">
                                <b data-native-key="masters-2126">
                                  {ui.text("masters-2127", "Cooling via absorption chiller")}
                                </b>
                              </td>
                              <td data-native-key="masters-2128">
                                <div
                                  className={ui.className("masters-2129", "mchips pc")}
                                  data-native-key="masters-2129"
                                >
                                  <span
                                    className={ui.className("masters-2130", "chip on mchip")}
                                    data-eq={"Direct-fired VAM"}
                                    data-native-key="masters-2130"
                                    onClick={(event) => ui.activate("masters-2130", event)}
                                  >
                                    {ui.text("masters-2131", "Direct-fired VAM ")}
                                    <span
                                      className={ui.className("masters-2132", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-2132"
                                    >
                                      {ui.text("masters-2133", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-2134", "chip on mchip")}
                                    data-eq={"Steam-fired VAM (via boiler)"}
                                    data-native-key="masters-2134"
                                    onClick={(event) => ui.activate("masters-2134", event)}
                                  >
                                    {ui.text("masters-2135", "Steam-fired VAM (via boiler) ")}
                                    <span
                                      className={ui.className("masters-2136", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-2136"
                                    >
                                      {ui.text("masters-2137", "✕")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("masters-2138", "chip on mchip")}
                                    data-eq={"Hot-water generator for VAM"}
                                    data-native-key="masters-2138"
                                    onClick={(event) => ui.activate("masters-2138", event)}
                                  >
                                    {ui.text("masters-2139", "Hot-water generator for VAM ")}
                                    <span
                                      className={ui.className("masters-2140", "x")}
                                      title={"Remove from this plant type"}
                                      data-native-key="masters-2140"
                                    >
                                      {ui.text("masters-2141", "✕")}
                                    </span>
                                  </span>
                                </div>
                                <div
                                  className={ui.className("masters-2142", "addeq")}
                                  data-native-key="masters-2142"
                                >
                                  <input
                                    className={ui.className("masters-2143", "input")}
                                    placeholder={"Add equipment to Cooling via absorption chi…"}
                                    data-native-key="masters-2143"
                                    value={ui.value("masters-2143", "")}
                                    onChange={(event) => ui.change("masters-2143", event.target.value, event)}
                                  />
                                  <button
                                    type={"button"}
                                    className={ui.className("masters-2144", "btn sm")}
                                    data-native-key="masters-2144"
                                    onClick={(event) => ui.activate("masters-2144", event)}
                                  >
                                    {ui.text("masters-2145", "+ Add")}
                                  </button>
                                </div>
                              </td>
                            </tr>
                          )}
                        </>,
                      )}
                    </tbody>
                  </table>
                </div>
                {ui.text("masters-2146", "\n  ")}
              </div>
              {ui.text("masters-2147", "\n  ")}
              <div className={ui.className("masters-2148", "card v11box")} data-native-key="masters-2148">
                <h3
                  className={ui.className("masters-2149", "v11h")}
                  aria-expanded={"true"}
                  tabIndex={"0"}
                  data-native-key="masters-2149"
                  onClick={(event) => ui.fold("masters-2149", event)}
                >
                  {ui.text(
                    "masters-2150",
                    "Equipment master — liquid-fuel-fired equipment converted to gas ",
                  )}
                  <small data-native-key="masters-2151">{ui.text("masters-2152", "39 items + Other")}</small>
                  <span className={ui.className("masters-2153", "mk")} data-native-key="masters-2153">
                    {ui.text("masters-2154", "4")}
                  </span>
                  <button
                    type={"button"}
                    className={ui.className("masters-2155", "v11chev")}
                    aria-label={"Fold or open this box"}
                    tabIndex={"-1"}
                    data-native-key="masters-2155"
                    onClick={(event) => ui.activate("masters-2155", event)}
                  ></button>
                </h3>
                {ui.text("masters-2156", "\n    ")}
                <div className={ui.className("masters-2157", "eqnew")} data-native-key="masters-2157">
                  <b data-native-key="masters-2158">{ui.text("masters-2159", "Add equipment")}</b>
                  <select
                    className={ui.className("masters-2160", "select")}
                    id={"mGrp"}
                    data-native-key="masters-2160"
                    value={ui.value("masters-2160", "Steam, hot water & thermal fluid")}
                    onChange={(event) => ui.change("masters-2160", event.target.value, event)}
                  >
                    <option data-native-key="masters-2161">
                      {ui.text("masters-2162", "Steam, hot water & thermal fluid")}
                    </option>
                    <option data-native-key="masters-2163">
                      {ui.text("masters-2164", "Dryers & ovens")}
                    </option>
                    <option data-native-key="masters-2165">
                      {ui.text("masters-2166", "Furnaces & melting")}
                    </option>
                    <option data-native-key="masters-2167">
                      {ui.text("masters-2168", "Process heat & utilities")}
                    </option>
                  </select>
                  <input
                    className={ui.className("masters-2169", "input")}
                    id={"mName"}
                    placeholder={"Equipment name, e.g. Rotary calciner"}
                    data-native-key="masters-2169"
                    value={ui.value("masters-2169", "")}
                    onChange={(event) => ui.change("masters-2169", event.target.value, event)}
                  />
                  <input
                    className={ui.className("masters-2170", "input")}
                    id={"mFuel"}
                    placeholder={"Today's fuel, e.g. FO · LDO"}
                    data-native-key="masters-2170"
                    value={ui.value("masters-2170", "")}
                    onChange={(event) => ui.change("masters-2170", event.target.value, event)}
                  />
                  <input
                    className={ui.className("masters-2171", "input")}
                    id={"mChg"}
                    placeholder={"Gas-side change, e.g. Gas burner + gas train"}
                    data-native-key="masters-2171"
                    value={ui.value("masters-2171", "")}
                    onChange={(event) => ui.change("masters-2171", event.target.value, event)}
                  />
                  <button
                    type={"button"}
                    className={ui.className("masters-2172", "btn primary sm")}
                    id={"mAddEq"}
                    data-native-key="masters-2172"
                    onClick={(event) => ui.activate("masters-2172", event)}
                  >
                    {ui.text("masters-2173", "+ Add equipment")}
                  </button>
                </div>
                <div
                  className={ui.className("masters-2174", "tablewrap")}
                  style={{ border: "0" }}
                  data-native-key="masters-2174"
                >
                  <table style={{ minWidth: "900px", fontSize: "12px" }} data-native-key="masters-2175">
                    <thead data-native-key="masters-2176">
                      <tr
                        data-native-key="masters-2177"
                        onClick={(event) => ui.activate("masters-2177", event)}
                      >
                        <th
                          style={{ width: "34%" }}
                          className={ui.className("masters-2178", "gs-h")}
                          tabIndex={"0"}
                          title={"Sort by Equipment"}
                          aria-sort={"none"}
                          data-native-key="masters-2178"
                          onClick={(event) => ui.activate("masters-2178", event)}
                        >
                          {ui.text("masters-2179", "Equipment")}
                        </th>
                        <th
                          className={ui.className("masters-2180", "gs-h")}
                          tabIndex={"0"}
                          title={"Sort by Today's fuel (typical)"}
                          aria-sort={"none"}
                          data-native-key="masters-2180"
                          onClick={(event) => ui.activate("masters-2180", event)}
                        >
                          {ui.text("masters-2181", "Today's fuel (typical)")}
                        </th>
                        <th
                          className={ui.className("masters-2182", "gs-h")}
                          tabIndex={"0"}
                          title={"Sort by Gas-side change Clear Energy installs"}
                          aria-sort={"none"}
                          data-native-key="masters-2182"
                          onClick={(event) => ui.activate("masters-2182", event)}
                        >
                          {ui.text("masters-2183", "Gas-side change Clear Energy installs")}
                        </th>
                        <th
                          style={{ width: "40px" }}
                          data-native-key="masters-2184"
                          onClick={(event) => ui.activate("masters-2184", event)}
                        ></th>
                      </tr>
                    </thead>
                    <tbody data-native-key="masters-2185">
                      {ui.rows(
                        "masters-2185",
                        <>
                          {ui.visible("masters-2186") && (
                            <tr
                              className={ui.className("masters-2186", "egrp")}
                              data-native-key="masters-2186"
                              onClick={(event) => ui.activate("masters-2186", event)}
                            >
                              <td
                                colSpan={"4"}
                                style={{
                                  background: "var(--cream)",
                                  fontSize: "10.5px",
                                  letterSpacing: ".08em",
                                  textTransform: "uppercase",
                                  color: "var(--primary)",
                                  fontWeight: "700",
                                }}
                                data-native-key="masters-2187"
                              >
                                {ui.text("masters-2188", "Steam, hot water & thermal fluid")}
                              </td>
                            </tr>
                          )}
                          {ui.visible("masters-2189") && (
                            <tr
                              className={ui.className("masters-2189", "erow")}
                              data-native-key="masters-2189"
                              onClick={(event) => ui.activate("masters-2189", event)}
                            >
                              <td data-native-key="masters-2190">
                                <b data-native-key="masters-2191">
                                  {ui.text(
                                    "masters-2192",
                                    "Steam boiler (fire-tube / smoke-tube / coil / IBR)",
                                  )}
                                </b>
                              </td>
                              <td
                                className={ui.className("masters-2193", "mono nowrap")}
                                data-native-key="masters-2193"
                              >
                                {ui.text("masters-2194", "FO · LDO · HSD")}
                              </td>
                              <td data-native-key="masters-2195">
                                {ui.text(
                                  "masters-2196",
                                  "Gas burner + gas train; pre-heater and oil pumping removed",
                                )}
                              </td>
                              <td
                                className={ui.className("masters-2197", "r")}
                                data-native-key="masters-2197"
                              >
                                <button
                                  type={"button"}
                                  className={ui.className("masters-2198", "rmx")}
                                  title={"Remove this equipment"}
                                  data-native-key="masters-2198"
                                  onClick={(event) => ui.activate("masters-2198", event)}
                                >
                                  {ui.text("masters-2199", "✕")}
                                </button>
                              </td>
                            </tr>
                          )}
                          {ui.visible("masters-2200") && (
                            <tr
                              className={ui.className("masters-2200", "erow")}
                              data-native-key="masters-2200"
                              onClick={(event) => ui.activate("masters-2200", event)}
                            >
                              <td data-native-key="masters-2201">
                                <b data-native-key="masters-2202">
                                  {ui.text("masters-2203", "Thermic fluid heater")}
                                </b>
                              </td>
                              <td
                                className={ui.className("masters-2204", "mono nowrap")}
                                data-native-key="masters-2204"
                              >
                                {ui.text("masters-2205", "FO · LDO")}
                              </td>
                              <td data-native-key="masters-2206">
                                {ui.text(
                                  "masters-2207",
                                  "Gas burner (mono / duo-block), flame safeguard, gas train",
                                )}
                              </td>
                              <td
                                className={ui.className("masters-2208", "r")}
                                data-native-key="masters-2208"
                              >
                                <button
                                  type={"button"}
                                  className={ui.className("masters-2209", "rmx")}
                                  title={"Remove this equipment"}
                                  data-native-key="masters-2209"
                                  onClick={(event) => ui.activate("masters-2209", event)}
                                >
                                  {ui.text("masters-2210", "✕")}
                                </button>
                              </td>
                            </tr>
                          )}
                          {ui.visible("masters-2211") && (
                            <tr
                              className={ui.className("masters-2211", "erow")}
                              data-native-key="masters-2211"
                              onClick={(event) => ui.activate("masters-2211", event)}
                            >
                              <td data-native-key="masters-2212">
                                <b data-native-key="masters-2213">
                                  {ui.text("masters-2214", "Hot water generator")}
                                </b>
                              </td>
                              <td
                                className={ui.className("masters-2215", "mono nowrap")}
                                data-native-key="masters-2215"
                              >
                                {ui.text("masters-2216", "HSD · LDO")}
                              </td>
                              <td data-native-key="masters-2217">
                                {ui.text("masters-2218", "Gas burner + gas train")}
                              </td>
                              <td
                                className={ui.className("masters-2219", "r")}
                                data-native-key="masters-2219"
                              >
                                <button
                                  type={"button"}
                                  className={ui.className("masters-2220", "rmx")}
                                  title={"Remove this equipment"}
                                  data-native-key="masters-2220"
                                  onClick={(event) => ui.activate("masters-2220", event)}
                                >
                                  {ui.text("masters-2221", "✕")}
                                </button>
                              </td>
                            </tr>
                          )}
                          {ui.visible("masters-2222") && (
                            <tr
                              className={ui.className("masters-2222", "erow")}
                              data-native-key="masters-2222"
                              onClick={(event) => ui.activate("masters-2222", event)}
                            >
                              <td data-native-key="masters-2223">
                                <b data-native-key="masters-2224">
                                  {ui.text("masters-2225", "Hot air generator (direct / indirect)")}
                                </b>
                              </td>
                              <td
                                className={ui.className("masters-2226", "mono nowrap")}
                                data-native-key="masters-2226"
                              >
                                {ui.text("masters-2227", "HSD · LDO")}
                              </td>
                              <td data-native-key="masters-2228">
                                {ui.text("masters-2229", "Gas burner or direct-fired duct burner")}
                              </td>
                              <td
                                className={ui.className("masters-2230", "r")}
                                data-native-key="masters-2230"
                              >
                                <button
                                  type={"button"}
                                  className={ui.className("masters-2231", "rmx")}
                                  title={"Remove this equipment"}
                                  data-native-key="masters-2231"
                                  onClick={(event) => ui.activate("masters-2231", event)}
                                >
                                  {ui.text("masters-2232", "✕")}
                                </button>
                              </td>
                            </tr>
                          )}
                          {ui.visible("masters-2233") && (
                            <tr
                              className={ui.className("masters-2233", "erow")}
                              data-native-key="masters-2233"
                              onClick={(event) => ui.activate("masters-2233", event)}
                            >
                              <td data-native-key="masters-2234">
                                <b data-native-key="masters-2235">
                                  {ui.text("masters-2236", "Parboiling boiler (rice)")}
                                </b>
                              </td>
                              <td
                                className={ui.className("masters-2237", "mono nowrap")}
                                data-native-key="masters-2237"
                              >
                                {ui.text("masters-2238", "FO · husk")}
                              </td>
                              <td data-native-key="masters-2239">
                                {ui.text("masters-2240", "Gas burner + gas train")}
                              </td>
                              <td
                                className={ui.className("masters-2241", "r")}
                                data-native-key="masters-2241"
                              >
                                <button
                                  type={"button"}
                                  className={ui.className("masters-2242", "rmx")}
                                  title={"Remove this equipment"}
                                  data-native-key="masters-2242"
                                  onClick={(event) => ui.activate("masters-2242", event)}
                                >
                                  {ui.text("masters-2243", "✕")}
                                </button>
                              </td>
                            </tr>
                          )}
                          {ui.visible("masters-2244") && (
                            <tr
                              className={ui.className("masters-2244", "erow")}
                              data-native-key="masters-2244"
                              onClick={(event) => ui.activate("masters-2244", event)}
                            >
                              <td data-native-key="masters-2245">
                                <b data-native-key="masters-2246">
                                  {ui.text("masters-2247", "Laundry boiler / ironer")}
                                </b>
                              </td>
                              <td
                                className={ui.className("masters-2248", "mono nowrap")}
                                data-native-key="masters-2248"
                              >
                                {ui.text("masters-2249", "HSD")}
                              </td>
                              <td data-native-key="masters-2250">{ui.text("masters-2251", "Gas burner")}</td>
                              <td
                                className={ui.className("masters-2252", "r")}
                                data-native-key="masters-2252"
                              >
                                <button
                                  type={"button"}
                                  className={ui.className("masters-2253", "rmx")}
                                  title={"Remove this equipment"}
                                  data-native-key="masters-2253"
                                  onClick={(event) => ui.activate("masters-2253", event)}
                                >
                                  {ui.text("masters-2254", "✕")}
                                </button>
                              </td>
                            </tr>
                          )}
                          {ui.visible("masters-2255") && (
                            <tr
                              className={ui.className("masters-2255", "egrp")}
                              data-native-key="masters-2255"
                              onClick={(event) => ui.activate("masters-2255", event)}
                            >
                              <td
                                colSpan={"4"}
                                style={{
                                  background: "var(--cream)",
                                  fontSize: "10.5px",
                                  letterSpacing: ".08em",
                                  textTransform: "uppercase",
                                  color: "var(--primary)",
                                  fontWeight: "700",
                                }}
                                data-native-key="masters-2256"
                              >
                                {ui.text("masters-2257", "Dryers & ovens")}
                              </td>
                            </tr>
                          )}
                          {ui.visible("masters-2258") && (
                            <tr
                              className={ui.className("masters-2258", "erow")}
                              data-native-key="masters-2258"
                              onClick={(event) => ui.activate("masters-2258", event)}
                            >
                              <td data-native-key="masters-2259">
                                <b data-native-key="masters-2260">
                                  {ui.text(
                                    "masters-2261",
                                    "Dryer drum burner (asphalt batch / drum / wet mix)",
                                  )}
                                </b>
                              </td>
                              <td
                                className={ui.className("masters-2262", "mono nowrap")}
                                data-native-key="masters-2262"
                              >
                                {ui.text("masters-2263", "FO · LDO · tyre oil")}
                              </td>
                              <td data-native-key="masters-2264">
                                {ui.text(
                                  "masters-2265",
                                  "LPG burner with FGR and 1:8 modulation, gas train, vaporiser bank — the SLMI / KNR / K2 case",
                                )}
                              </td>
                              <td
                                className={ui.className("masters-2266", "r")}
                                data-native-key="masters-2266"
                              >
                                <button
                                  type={"button"}
                                  className={ui.className("masters-2267", "rmx")}
                                  title={"Remove this equipment"}
                                  data-native-key="masters-2267"
                                  onClick={(event) => ui.activate("masters-2267", event)}
                                >
                                  {ui.text("masters-2268", "✕")}
                                </button>
                              </td>
                            </tr>
                          )}
                          {ui.visible("masters-2269") && (
                            <tr
                              className={ui.className("masters-2269", "erow")}
                              data-native-key="masters-2269"
                              onClick={(event) => ui.activate("masters-2269", event)}
                            >
                              <td data-native-key="masters-2270">
                                <b data-native-key="masters-2271">{ui.text("masters-2272", "Spray dryer")}</b>
                              </td>
                              <td
                                className={ui.className("masters-2273", "mono nowrap")}
                                data-native-key="masters-2273"
                              >
                                {ui.text("masters-2274", "HSD · LDO · FO")}
                              </td>
                              <td data-native-key="masters-2275">
                                {ui.text("masters-2276", "Direct-fired air-heater gas burner")}
                              </td>
                              <td
                                className={ui.className("masters-2277", "r")}
                                data-native-key="masters-2277"
                              >
                                <button
                                  type={"button"}
                                  className={ui.className("masters-2278", "rmx")}
                                  title={"Remove this equipment"}
                                  data-native-key="masters-2278"
                                  onClick={(event) => ui.activate("masters-2278", event)}
                                >
                                  {ui.text("masters-2279", "✕")}
                                </button>
                              </td>
                            </tr>
                          )}
                          {ui.visible("masters-2280") && (
                            <tr
                              className={ui.className("masters-2280", "erow")}
                              data-native-key="masters-2280"
                              onClick={(event) => ui.activate("masters-2280", event)}
                            >
                              <td data-native-key="masters-2281">
                                <b data-native-key="masters-2282">
                                  {ui.text("masters-2283", "Rotary / fluid-bed / tray / belt dryer")}
                                </b>
                              </td>
                              <td
                                className={ui.className("masters-2284", "mono nowrap")}
                                data-native-key="masters-2284"
                              >
                                {ui.text("masters-2285", "HSD · LDO")}
                              </td>
                              <td data-native-key="masters-2286">
                                {ui.text("masters-2287", "Gas-fired air heater or direct burner")}
                              </td>
                              <td
                                className={ui.className("masters-2288", "r")}
                                data-native-key="masters-2288"
                              >
                                <button
                                  type={"button"}
                                  className={ui.className("masters-2289", "rmx")}
                                  title={"Remove this equipment"}
                                  data-native-key="masters-2289"
                                  onClick={(event) => ui.activate("masters-2289", event)}
                                >
                                  {ui.text("masters-2290", "✕")}
                                </button>
                              </td>
                            </tr>
                          )}
                          {ui.visible("masters-2291") && (
                            <tr
                              className={ui.className("masters-2291", "erow")}
                              data-native-key="masters-2291"
                              onClick={(event) => ui.activate("masters-2291", event)}
                            >
                              <td data-native-key="masters-2292">
                                <b data-native-key="masters-2293">
                                  {ui.text("masters-2294", "Sand / aggregate dryer")}
                                </b>
                              </td>
                              <td
                                className={ui.className("masters-2295", "mono nowrap")}
                                data-native-key="masters-2295"
                              >
                                {ui.text("masters-2296", "HSD · LDO")}
                              </td>
                              <td data-native-key="masters-2297">{ui.text("masters-2298", "Gas burner")}</td>
                              <td
                                className={ui.className("masters-2299", "r")}
                                data-native-key="masters-2299"
                              >
                                <button
                                  type={"button"}
                                  className={ui.className("masters-2300", "rmx")}
                                  title={"Remove this equipment"}
                                  data-native-key="masters-2300"
                                  onClick={(event) => ui.activate("masters-2300", event)}
                                >
                                  {ui.text("masters-2301", "✕")}
                                </button>
                              </td>
                            </tr>
                          )}
                          {ui.visible("masters-2302") && (
                            <tr
                              className={ui.className("masters-2302", "erow")}
                              data-native-key="masters-2302"
                              onClick={(event) => ui.activate("masters-2302", event)}
                            >
                              <td data-native-key="masters-2303">
                                <b data-native-key="masters-2304">
                                  {ui.text("masters-2305", "Tunnel oven (bakery / biscuits)")}
                                </b>
                              </td>
                              <td
                                className={ui.className("masters-2306", "mono nowrap")}
                                data-native-key="masters-2306"
                              >
                                {ui.text("masters-2307", "HSD · LDO")}
                              </td>
                              <td data-native-key="masters-2308">
                                {ui.text("masters-2309", "Gas ribbon / line burners with zone control")}
                              </td>
                              <td
                                className={ui.className("masters-2310", "r")}
                                data-native-key="masters-2310"
                              >
                                <button
                                  type={"button"}
                                  className={ui.className("masters-2311", "rmx")}
                                  title={"Remove this equipment"}
                                  data-native-key="masters-2311"
                                  onClick={(event) => ui.activate("masters-2311", event)}
                                >
                                  {ui.text("masters-2312", "✕")}
                                </button>
                              </td>
                            </tr>
                          )}
                          {ui.visible("masters-2313") && (
                            <tr
                              className={ui.className("masters-2313", "erow")}
                              data-native-key="masters-2313"
                              onClick={(event) => ui.activate("masters-2313", event)}
                            >
                              <td data-native-key="masters-2314">
                                <b data-native-key="masters-2315">
                                  {ui.text("masters-2316", "Rotary rack / deck oven")}
                                </b>
                              </td>
                              <td
                                className={ui.className("masters-2317", "mono nowrap")}
                                data-native-key="masters-2317"
                              >
                                {ui.text("masters-2318", "HSD")}
                              </td>
                              <td data-native-key="masters-2319">{ui.text("masters-2320", "Gas burner")}</td>
                              <td
                                className={ui.className("masters-2321", "r")}
                                data-native-key="masters-2321"
                              >
                                <button
                                  type={"button"}
                                  className={ui.className("masters-2322", "rmx")}
                                  title={"Remove this equipment"}
                                  data-native-key="masters-2322"
                                  onClick={(event) => ui.activate("masters-2322", event)}
                                >
                                  {ui.text("masters-2323", "✕")}
                                </button>
                              </td>
                            </tr>
                          )}
                          {ui.visible("masters-2324") && (
                            <tr
                              className={ui.className("masters-2324", "erow")}
                              data-native-key="masters-2324"
                              onClick={(event) => ui.activate("masters-2324", event)}
                            >
                              <td data-native-key="masters-2325">
                                <b data-native-key="masters-2326">
                                  {ui.text("masters-2327", "Curing oven (powder coating / paint)")}
                                </b>
                              </td>
                              <td
                                className={ui.className("masters-2328", "mono nowrap")}
                                data-native-key="masters-2328"
                              >
                                {ui.text("masters-2329", "HSD · LDO")}
                              </td>
                              <td data-native-key="masters-2330">
                                {ui.text("masters-2331", "Direct-fired gas line burner")}
                              </td>
                              <td
                                className={ui.className("masters-2332", "r")}
                                data-native-key="masters-2332"
                              >
                                <button
                                  type={"button"}
                                  className={ui.className("masters-2333", "rmx")}
                                  title={"Remove this equipment"}
                                  data-native-key="masters-2333"
                                  onClick={(event) => ui.activate("masters-2333", event)}
                                >
                                  {ui.text("masters-2334", "✕")}
                                </button>
                              </td>
                            </tr>
                          )}
                          {ui.visible("masters-2335") && (
                            <tr
                              className={ui.className("masters-2335", "erow")}
                              data-native-key="masters-2335"
                              onClick={(event) => ui.activate("masters-2335", event)}
                            >
                              <td data-native-key="masters-2336">
                                <b data-native-key="masters-2337">
                                  {ui.text("masters-2338", "Drying oven (galvanizing / general)")}
                                </b>
                              </td>
                              <td
                                className={ui.className("masters-2339", "mono nowrap")}
                                data-native-key="masters-2339"
                              >
                                {ui.text("masters-2340", "HSD · LDO")}
                              </td>
                              <td data-native-key="masters-2341">{ui.text("masters-2342", "Gas burner")}</td>
                              <td
                                className={ui.className("masters-2343", "r")}
                                data-native-key="masters-2343"
                              >
                                <button
                                  type={"button"}
                                  className={ui.className("masters-2344", "rmx")}
                                  title={"Remove this equipment"}
                                  data-native-key="masters-2344"
                                  onClick={(event) => ui.activate("masters-2344", event)}
                                >
                                  {ui.text("masters-2345", "✕")}
                                </button>
                              </td>
                            </tr>
                          )}
                          {ui.visible("masters-2346") && (
                            <tr
                              className={ui.className("masters-2346", "erow")}
                              data-native-key="masters-2346"
                              onClick={(event) => ui.activate("masters-2346", event)}
                            >
                              <td data-native-key="masters-2347">
                                <b data-native-key="masters-2348">
                                  {ui.text("masters-2349", "Continuous fryer")}
                                </b>
                              </td>
                              <td
                                className={ui.className("masters-2350", "mono nowrap")}
                                data-native-key="masters-2350"
                              >
                                {ui.text("masters-2351", "HSD · TFH oil")}
                              </td>
                              <td data-native-key="masters-2352">
                                {ui.text("masters-2353", "Gas burner on TFH or direct-fired pan")}
                              </td>
                              <td
                                className={ui.className("masters-2354", "r")}
                                data-native-key="masters-2354"
                              >
                                <button
                                  type={"button"}
                                  className={ui.className("masters-2355", "rmx")}
                                  title={"Remove this equipment"}
                                  data-native-key="masters-2355"
                                  onClick={(event) => ui.activate("masters-2355", event)}
                                >
                                  {ui.text("masters-2356", "✕")}
                                </button>
                              </td>
                            </tr>
                          )}
                          {ui.visible("masters-2357") && (
                            <tr
                              className={ui.className("masters-2357", "erow")}
                              data-native-key="masters-2357"
                              onClick={(event) => ui.activate("masters-2357", event)}
                            >
                              <td data-native-key="masters-2358">
                                <b data-native-key="masters-2359">
                                  {ui.text("masters-2360", "Roaster (coffee / spice / nuts)")}
                                </b>
                              </td>
                              <td
                                className={ui.className("masters-2361", "mono nowrap")}
                                data-native-key="masters-2361"
                              >
                                {ui.text("masters-2362", "HSD · LDO")}
                              </td>
                              <td data-native-key="masters-2363">{ui.text("masters-2364", "Gas burner")}</td>
                              <td
                                className={ui.className("masters-2365", "r")}
                                data-native-key="masters-2365"
                              >
                                <button
                                  type={"button"}
                                  className={ui.className("masters-2366", "rmx")}
                                  title={"Remove this equipment"}
                                  data-native-key="masters-2366"
                                  onClick={(event) => ui.activate("masters-2366", event)}
                                >
                                  {ui.text("masters-2367", "✕")}
                                </button>
                              </td>
                            </tr>
                          )}
                          {ui.visible("masters-2368") && (
                            <tr
                              className={ui.className("masters-2368", "erow")}
                              data-native-key="masters-2368"
                              onClick={(event) => ui.activate("masters-2368", event)}
                            >
                              <td data-native-key="masters-2369">
                                <b data-native-key="masters-2370">
                                  {ui.text("masters-2371", "Stenter / drying range (textile)")}
                                </b>
                              </td>
                              <td
                                className={ui.className("masters-2372", "mono nowrap")}
                                data-native-key="masters-2372"
                              >
                                {ui.text("masters-2373", "HSD · LDO · TFH")}
                              </td>
                              <td data-native-key="masters-2374">
                                {ui.text("masters-2375", "Direct gas-fired chamber burners")}
                              </td>
                              <td
                                className={ui.className("masters-2376", "r")}
                                data-native-key="masters-2376"
                              >
                                <button
                                  type={"button"}
                                  className={ui.className("masters-2377", "rmx")}
                                  title={"Remove this equipment"}
                                  data-native-key="masters-2377"
                                  onClick={(event) => ui.activate("masters-2377", event)}
                                >
                                  {ui.text("masters-2378", "✕")}
                                </button>
                              </td>
                            </tr>
                          )}
                          {ui.visible("masters-2379") && (
                            <tr
                              className={ui.className("masters-2379", "erow")}
                              data-native-key="masters-2379"
                              onClick={(event) => ui.activate("masters-2379", event)}
                            >
                              <td data-native-key="masters-2380">
                                <b data-native-key="masters-2381">
                                  {ui.text("masters-2382", "Tobacco curing barn")}
                                </b>
                              </td>
                              <td
                                className={ui.className("masters-2383", "mono nowrap")}
                                data-native-key="masters-2383"
                              >
                                {ui.text("masters-2384", "HSD · wood")}
                              </td>
                              <td data-native-key="masters-2385">
                                {ui.text("masters-2386", "Gas burner with heat exchanger")}
                              </td>
                              <td
                                className={ui.className("masters-2387", "r")}
                                data-native-key="masters-2387"
                              >
                                <button
                                  type={"button"}
                                  className={ui.className("masters-2388", "rmx")}
                                  title={"Remove this equipment"}
                                  data-native-key="masters-2388"
                                  onClick={(event) => ui.activate("masters-2388", event)}
                                >
                                  {ui.text("masters-2389", "✕")}
                                </button>
                              </td>
                            </tr>
                          )}
                          {ui.visible("masters-2390") && (
                            <tr
                              className={ui.className("masters-2390", "egrp")}
                              data-native-key="masters-2390"
                              onClick={(event) => ui.activate("masters-2390", event)}
                            >
                              <td
                                colSpan={"4"}
                                style={{
                                  background: "var(--cream)",
                                  fontSize: "10.5px",
                                  letterSpacing: ".08em",
                                  textTransform: "uppercase",
                                  color: "var(--primary)",
                                  fontWeight: "700",
                                }}
                                data-native-key="masters-2391"
                              >
                                {ui.text("masters-2392", "Furnaces & melting")}
                              </td>
                            </tr>
                          )}
                          {ui.visible("masters-2393") && (
                            <tr
                              className={ui.className("masters-2393", "erow")}
                              data-native-key="masters-2393"
                              onClick={(event) => ui.activate("masters-2393", event)}
                            >
                              <td data-native-key="masters-2394">
                                <b data-native-key="masters-2395">
                                  {ui.text("masters-2396", "Zinc kettle furnace (galvanizing)")}
                                </b>
                              </td>
                              <td
                                className={ui.className("masters-2397", "mono nowrap")}
                                data-native-key="masters-2397"
                              >
                                {ui.text("masters-2398", "FO · LDO · HSD")}
                              </td>
                              <td data-native-key="masters-2399">
                                {ui.text(
                                  "masters-2400",
                                  "High-velocity gas burners around the kettle, zone control",
                                )}
                              </td>
                              <td
                                className={ui.className("masters-2401", "r")}
                                data-native-key="masters-2401"
                              >
                                <button
                                  type={"button"}
                                  className={ui.className("masters-2402", "rmx")}
                                  title={"Remove this equipment"}
                                  data-native-key="masters-2402"
                                  onClick={(event) => ui.activate("masters-2402", event)}
                                >
                                  {ui.text("masters-2403", "✕")}
                                </button>
                              </td>
                            </tr>
                          )}
                          {ui.visible("masters-2404") && (
                            <tr
                              className={ui.className("masters-2404", "erow")}
                              data-native-key="masters-2404"
                              onClick={(event) => ui.activate("masters-2404", event)}
                            >
                              <td data-native-key="masters-2405">
                                <b data-native-key="masters-2406">
                                  {ui.text(
                                    "masters-2407",
                                    "Pre-treatment tank heating (galvanizing / plating)",
                                  )}
                                </b>
                              </td>
                              <td
                                className={ui.className("masters-2408", "mono nowrap")}
                                data-native-key="masters-2408"
                              >
                                {ui.text("masters-2409", "HSD · LDO")}
                              </td>
                              <td data-native-key="masters-2410">
                                {ui.text("masters-2411", "Immersion-tube gas burners")}
                              </td>
                              <td
                                className={ui.className("masters-2412", "r")}
                                data-native-key="masters-2412"
                              >
                                <button
                                  type={"button"}
                                  className={ui.className("masters-2413", "rmx")}
                                  title={"Remove this equipment"}
                                  data-native-key="masters-2413"
                                  onClick={(event) => ui.activate("masters-2413", event)}
                                >
                                  {ui.text("masters-2414", "✕")}
                                </button>
                              </td>
                            </tr>
                          )}
                          {ui.visible("masters-2415") && (
                            <tr
                              className={ui.className("masters-2415", "erow")}
                              data-native-key="masters-2415"
                              onClick={(event) => ui.activate("masters-2415", event)}
                            >
                              <td data-native-key="masters-2416">
                                <b data-native-key="masters-2417">
                                  {ui.text("masters-2418", "Forging furnace / billet heater")}
                                </b>
                              </td>
                              <td
                                className={ui.className("masters-2419", "mono nowrap")}
                                data-native-key="masters-2419"
                              >
                                {ui.text("masters-2420", "FO · LDO")}
                              </td>
                              <td data-native-key="masters-2421">
                                {ui.text("masters-2422", "Gas burners with recuperator")}
                              </td>
                              <td
                                className={ui.className("masters-2423", "r")}
                                data-native-key="masters-2423"
                              >
                                <button
                                  type={"button"}
                                  className={ui.className("masters-2424", "rmx")}
                                  title={"Remove this equipment"}
                                  data-native-key="masters-2424"
                                  onClick={(event) => ui.activate("masters-2424", event)}
                                >
                                  {ui.text("masters-2425", "✕")}
                                </button>
                              </td>
                            </tr>
                          )}
                          {ui.visible("masters-2426") && (
                            <tr
                              className={ui.className("masters-2426", "erow")}
                              data-native-key="masters-2426"
                              onClick={(event) => ui.activate("masters-2426", event)}
                            >
                              <td data-native-key="masters-2427">
                                <b data-native-key="masters-2428">
                                  {ui.text(
                                    "masters-2429",
                                    "Hardening / annealing / tempering / normalising furnace",
                                  )}
                                </b>
                              </td>
                              <td
                                className={ui.className("masters-2430", "mono nowrap")}
                                data-native-key="masters-2430"
                              >
                                {ui.text("masters-2431", "LDO · HSD")}
                              </td>
                              <td data-native-key="masters-2432">
                                {ui.text(
                                  "masters-2433",
                                  "Gas burners; radiant tubes for atmosphere furnaces",
                                )}
                              </td>
                              <td
                                className={ui.className("masters-2434", "r")}
                                data-native-key="masters-2434"
                              >
                                <button
                                  type={"button"}
                                  className={ui.className("masters-2435", "rmx")}
                                  title={"Remove this equipment"}
                                  data-native-key="masters-2435"
                                  onClick={(event) => ui.activate("masters-2435", event)}
                                >
                                  {ui.text("masters-2436", "✕")}
                                </button>
                              </td>
                            </tr>
                          )}
                          {ui.visible("masters-2437") && (
                            <tr
                              className={ui.className("masters-2437", "erow")}
                              data-native-key="masters-2437"
                              onClick={(event) => ui.activate("masters-2437", event)}
                            >
                              <td data-native-key="masters-2438">
                                <b data-native-key="masters-2439">
                                  {ui.text("masters-2440", "Carburising / sealed-quench furnace")}
                                </b>
                              </td>
                              <td
                                className={ui.className("masters-2441", "mono nowrap")}
                                data-native-key="masters-2441"
                              >
                                {ui.text("masters-2442", "LDO · HSD")}
                              </td>
                              <td data-native-key="masters-2443">
                                {ui.text("masters-2444", "Radiant-tube gas burners")}
                              </td>
                              <td
                                className={ui.className("masters-2445", "r")}
                                data-native-key="masters-2445"
                              >
                                <button
                                  type={"button"}
                                  className={ui.className("masters-2446", "rmx")}
                                  title={"Remove this equipment"}
                                  data-native-key="masters-2446"
                                  onClick={(event) => ui.activate("masters-2446", event)}
                                >
                                  {ui.text("masters-2447", "✕")}
                                </button>
                              </td>
                            </tr>
                          )}
                          {ui.visible("masters-2448") && (
                            <tr
                              className={ui.className("masters-2448", "erow")}
                              data-native-key="masters-2448"
                              onClick={(event) => ui.activate("masters-2448", event)}
                            >
                              <td data-native-key="masters-2449">
                                <b data-native-key="masters-2450">
                                  {ui.text(
                                    "masters-2451",
                                    "Melting furnace (crucible / rotary / reverberatory / tilting)",
                                  )}
                                </b>
                              </td>
                              <td
                                className={ui.className("masters-2452", "mono nowrap")}
                                data-native-key="masters-2452"
                              >
                                {ui.text("masters-2453", "FO · LDO · HSD")}
                              </td>
                              <td data-native-key="masters-2454">
                                {ui.text("masters-2455", "Gas burners, flame safeguard")}
                              </td>
                              <td
                                className={ui.className("masters-2456", "r")}
                                data-native-key="masters-2456"
                              >
                                <button
                                  type={"button"}
                                  className={ui.className("masters-2457", "rmx")}
                                  title={"Remove this equipment"}
                                  data-native-key="masters-2457"
                                  onClick={(event) => ui.activate("masters-2457", event)}
                                >
                                  {ui.text("masters-2458", "✕")}
                                </button>
                              </td>
                            </tr>
                          )}
                          {ui.visible("masters-2459") && (
                            <tr
                              className={ui.className("masters-2459", "erow")}
                              data-native-key="masters-2459"
                              onClick={(event) => ui.activate("masters-2459", event)}
                            >
                              <td data-native-key="masters-2460">
                                <b data-native-key="masters-2461">
                                  {ui.text("masters-2462", "Holding / bale-out furnace")}
                                </b>
                              </td>
                              <td
                                className={ui.className("masters-2463", "mono nowrap")}
                                data-native-key="masters-2463"
                              >
                                {ui.text("masters-2464", "LDO")}
                              </td>
                              <td data-native-key="masters-2465">{ui.text("masters-2466", "Gas burner")}</td>
                              <td
                                className={ui.className("masters-2467", "r")}
                                data-native-key="masters-2467"
                              >
                                <button
                                  type={"button"}
                                  className={ui.className("masters-2468", "rmx")}
                                  title={"Remove this equipment"}
                                  data-native-key="masters-2468"
                                  onClick={(event) => ui.activate("masters-2468", event)}
                                >
                                  {ui.text("masters-2469", "✕")}
                                </button>
                              </td>
                            </tr>
                          )}
                          {ui.visible("masters-2470") && (
                            <tr
                              className={ui.className("masters-2470", "erow")}
                              data-native-key="masters-2470"
                              onClick={(event) => ui.activate("masters-2470", event)}
                            >
                              <td data-native-key="masters-2471">
                                <b data-native-key="masters-2472">
                                  {ui.text("masters-2473", "Ladle / tundish pre-heater")}
                                </b>
                              </td>
                              <td
                                className={ui.className("masters-2474", "mono nowrap")}
                                data-native-key="masters-2474"
                              >
                                {ui.text("masters-2475", "LDO · HSD")}
                              </td>
                              <td data-native-key="masters-2476">
                                {ui.text("masters-2477", "Gas pre-heater burner")}
                              </td>
                              <td
                                className={ui.className("masters-2478", "r")}
                                data-native-key="masters-2478"
                              >
                                <button
                                  type={"button"}
                                  className={ui.className("masters-2479", "rmx")}
                                  title={"Remove this equipment"}
                                  data-native-key="masters-2479"
                                  onClick={(event) => ui.activate("masters-2479", event)}
                                >
                                  {ui.text("masters-2480", "✕")}
                                </button>
                              </td>
                            </tr>
                          )}
                          {ui.visible("masters-2481") && (
                            <tr
                              className={ui.className("masters-2481", "erow")}
                              data-native-key="masters-2481"
                              onClick={(event) => ui.activate("masters-2481", event)}
                            >
                              <td data-native-key="masters-2482">
                                <b data-native-key="masters-2483">
                                  {ui.text("masters-2484", "Reheating furnace (re-rolling)")}
                                </b>
                              </td>
                              <td
                                className={ui.className("masters-2485", "mono nowrap")}
                                data-native-key="masters-2485"
                              >
                                {ui.text("masters-2486", "FO")}
                              </td>
                              <td data-native-key="masters-2487">
                                {ui.text("masters-2488", "Gas burners with recuperator")}
                              </td>
                              <td
                                className={ui.className("masters-2489", "r")}
                                data-native-key="masters-2489"
                              >
                                <button
                                  type={"button"}
                                  className={ui.className("masters-2490", "rmx")}
                                  title={"Remove this equipment"}
                                  data-native-key="masters-2490"
                                  onClick={(event) => ui.activate("masters-2490", event)}
                                >
                                  {ui.text("masters-2491", "✕")}
                                </button>
                              </td>
                            </tr>
                          )}
                          {ui.visible("masters-2492") && (
                            <tr
                              className={ui.className("masters-2492", "erow")}
                              data-native-key="masters-2492"
                              onClick={(event) => ui.activate("masters-2492", event)}
                            >
                              <td data-native-key="masters-2493">
                                <b data-native-key="masters-2494">
                                  {ui.text("masters-2495", "Aluminium melting / holding furnace")}
                                </b>
                              </td>
                              <td
                                className={ui.className("masters-2496", "mono nowrap")}
                                data-native-key="masters-2496"
                              >
                                {ui.text("masters-2497", "FO · LDO")}
                              </td>
                              <td data-native-key="masters-2498">{ui.text("masters-2499", "Gas burners")}</td>
                              <td
                                className={ui.className("masters-2500", "r")}
                                data-native-key="masters-2500"
                              >
                                <button
                                  type={"button"}
                                  className={ui.className("masters-2501", "rmx")}
                                  title={"Remove this equipment"}
                                  data-native-key="masters-2501"
                                  onClick={(event) => ui.activate("masters-2501", event)}
                                >
                                  {ui.text("masters-2502", "✕")}
                                </button>
                              </td>
                            </tr>
                          )}
                          {ui.visible("masters-2503") && (
                            <tr
                              className={ui.className("masters-2503", "erow")}
                              data-native-key="masters-2503"
                              onClick={(event) => ui.activate("masters-2503", event)}
                            >
                              <td data-native-key="masters-2504">
                                <b data-native-key="masters-2505">
                                  {ui.text("masters-2506", "Glass melting furnace")}
                                </b>
                              </td>
                              <td
                                className={ui.className("masters-2507", "mono nowrap")}
                                data-native-key="masters-2507"
                              >
                                {ui.text("masters-2508", "FO · LDO")}
                              </td>
                              <td data-native-key="masters-2509">
                                {ui.text("masters-2510", "Gas-fired conversion")}
                              </td>
                              <td
                                className={ui.className("masters-2511", "r")}
                                data-native-key="masters-2511"
                              >
                                <button
                                  type={"button"}
                                  className={ui.className("masters-2512", "rmx")}
                                  title={"Remove this equipment"}
                                  data-native-key="masters-2512"
                                  onClick={(event) => ui.activate("masters-2512", event)}
                                >
                                  {ui.text("masters-2513", "✕")}
                                </button>
                              </td>
                            </tr>
                          )}
                          {ui.visible("masters-2514") && (
                            <tr
                              className={ui.className("masters-2514", "erow")}
                              data-native-key="masters-2514"
                              onClick={(event) => ui.activate("masters-2514", event)}
                            >
                              <td data-native-key="masters-2515">
                                <b data-native-key="masters-2516">
                                  {ui.text("masters-2517", "Annealing lehr (glass)")}
                                </b>
                              </td>
                              <td
                                className={ui.className("masters-2518", "mono nowrap")}
                                data-native-key="masters-2518"
                              >
                                {ui.text("masters-2519", "LDO")}
                              </td>
                              <td data-native-key="masters-2520">{ui.text("masters-2521", "Gas burners")}</td>
                              <td
                                className={ui.className("masters-2522", "r")}
                                data-native-key="masters-2522"
                              >
                                <button
                                  type={"button"}
                                  className={ui.className("masters-2523", "rmx")}
                                  title={"Remove this equipment"}
                                  data-native-key="masters-2523"
                                  onClick={(event) => ui.activate("masters-2523", event)}
                                >
                                  {ui.text("masters-2524", "✕")}
                                </button>
                              </td>
                            </tr>
                          )}
                          {ui.visible("masters-2525") && (
                            <tr
                              className={ui.className("masters-2525", "erow")}
                              data-native-key="masters-2525"
                              onClick={(event) => ui.activate("masters-2525", event)}
                            >
                              <td data-native-key="masters-2526">
                                <b data-native-key="masters-2527">
                                  {ui.text(
                                    "masters-2528",
                                    "Kiln (tunnel / shuttle / roller — ceramics, refractory)",
                                  )}
                                </b>
                              </td>
                              <td
                                className={ui.className("masters-2529", "mono nowrap")}
                                data-native-key="masters-2529"
                              >
                                {ui.text("masters-2530", "SKO · LDO · HSD")}
                              </td>
                              <td data-native-key="masters-2531">
                                {ui.text("masters-2532", "High-velocity gas burners")}
                              </td>
                              <td
                                className={ui.className("masters-2533", "r")}
                                data-native-key="masters-2533"
                              >
                                <button
                                  type={"button"}
                                  className={ui.className("masters-2534", "rmx")}
                                  title={"Remove this equipment"}
                                  data-native-key="masters-2534"
                                  onClick={(event) => ui.activate("masters-2534", event)}
                                >
                                  {ui.text("masters-2535", "✕")}
                                </button>
                              </td>
                            </tr>
                          )}
                          {ui.visible("masters-2536") && (
                            <tr
                              className={ui.className("masters-2536", "erow")}
                              data-native-key="masters-2536"
                              onClick={(event) => ui.activate("masters-2536", event)}
                            >
                              <td data-native-key="masters-2537">
                                <b data-native-key="masters-2538">
                                  {ui.text("masters-2539", "Rotary / vertical kiln (lime, cement)")}
                                </b>
                              </td>
                              <td
                                className={ui.className("masters-2540", "mono nowrap")}
                                data-native-key="masters-2540"
                              >
                                {ui.text("masters-2541", "FO · pet coke")}
                              </td>
                              <td data-native-key="masters-2542">
                                {ui.text("masters-2543", "Gas kiln burner")}
                              </td>
                              <td
                                className={ui.className("masters-2544", "r")}
                                data-native-key="masters-2544"
                              >
                                <button
                                  type={"button"}
                                  className={ui.className("masters-2545", "rmx")}
                                  title={"Remove this equipment"}
                                  data-native-key="masters-2545"
                                  onClick={(event) => ui.activate("masters-2545", event)}
                                >
                                  {ui.text("masters-2546", "✕")}
                                </button>
                              </td>
                            </tr>
                          )}
                          {ui.visible("masters-2547") && (
                            <tr
                              className={ui.className("masters-2547", "erow")}
                              data-native-key="masters-2547"
                              onClick={(event) => ui.activate("masters-2547", event)}
                            >
                              <td data-native-key="masters-2548">
                                <b data-native-key="masters-2549">
                                  {ui.text("masters-2550", "Reactor heating (TFH loop)")}
                                </b>
                              </td>
                              <td
                                className={ui.className("masters-2551", "mono nowrap")}
                                data-native-key="masters-2551"
                              >
                                {ui.text("masters-2552", "FO · LDO")}
                              </td>
                              <td data-native-key="masters-2553">
                                {ui.text("masters-2554", "Gas burner on the TFH")}
                              </td>
                              <td
                                className={ui.className("masters-2555", "r")}
                                data-native-key="masters-2555"
                              >
                                <button
                                  type={"button"}
                                  className={ui.className("masters-2556", "rmx")}
                                  title={"Remove this equipment"}
                                  data-native-key="masters-2556"
                                  onClick={(event) => ui.activate("masters-2556", event)}
                                >
                                  {ui.text("masters-2557", "✕")}
                                </button>
                              </td>
                            </tr>
                          )}
                          {ui.visible("masters-2558") && (
                            <tr
                              className={ui.className("masters-2558", "erow")}
                              data-native-key="masters-2558"
                              onClick={(event) => ui.activate("masters-2558", event)}
                            >
                              <td data-native-key="masters-2559">
                                <b data-native-key="masters-2560">
                                  {ui.text("masters-2561", "Cremation furnace")}
                                </b>
                              </td>
                              <td
                                className={ui.className("masters-2562", "mono nowrap")}
                                data-native-key="masters-2562"
                              >
                                {ui.text("masters-2563", "HSD · LDO · wood")}
                              </td>
                              <td data-native-key="masters-2564">{ui.text("masters-2565", "Gas burners")}</td>
                              <td
                                className={ui.className("masters-2566", "r")}
                                data-native-key="masters-2566"
                              >
                                <button
                                  type={"button"}
                                  className={ui.className("masters-2567", "rmx")}
                                  title={"Remove this equipment"}
                                  data-native-key="masters-2567"
                                  onClick={(event) => ui.activate("masters-2567", event)}
                                >
                                  {ui.text("masters-2568", "✕")}
                                </button>
                              </td>
                            </tr>
                          )}
                          {ui.visible("masters-2569") && (
                            <tr
                              className={ui.className("masters-2569", "egrp")}
                              data-native-key="masters-2569"
                              onClick={(event) => ui.activate("masters-2569", event)}
                            >
                              <td
                                colSpan={"4"}
                                style={{
                                  background: "var(--cream)",
                                  fontSize: "10.5px",
                                  letterSpacing: ".08em",
                                  textTransform: "uppercase",
                                  color: "var(--primary)",
                                  fontWeight: "700",
                                }}
                                data-native-key="masters-2570"
                              >
                                {ui.text("masters-2571", "Process heat & utilities")}
                              </td>
                            </tr>
                          )}
                          {ui.visible("masters-2572") && (
                            <tr
                              className={ui.className("masters-2572", "erow")}
                              data-native-key="masters-2572"
                              onClick={(event) => ui.activate("masters-2572", event)}
                            >
                              <td data-native-key="masters-2573">
                                <b data-native-key="masters-2574">
                                  {ui.text("masters-2575", "Bitumen tank / storage heater")}
                                </b>
                              </td>
                              <td
                                className={ui.className("masters-2576", "mono nowrap")}
                                data-native-key="masters-2576"
                              >
                                {ui.text("masters-2577", "HSD · LDO")}
                              </td>
                              <td data-native-key="masters-2578">
                                {ui.text("masters-2579", "Gas-fired tank heater")}
                              </td>
                              <td
                                className={ui.className("masters-2580", "r")}
                                data-native-key="masters-2580"
                              >
                                <button
                                  type={"button"}
                                  className={ui.className("masters-2581", "rmx")}
                                  title={"Remove this equipment"}
                                  data-native-key="masters-2581"
                                  onClick={(event) => ui.activate("masters-2581", event)}
                                >
                                  {ui.text("masters-2582", "✕")}
                                </button>
                              </td>
                            </tr>
                          )}
                          {ui.visible("masters-2583") && (
                            <tr
                              className={ui.className("masters-2583", "erow")}
                              data-native-key="masters-2583"
                              onClick={(event) => ui.activate("masters-2583", event)}
                            >
                              <td data-native-key="masters-2584">
                                <b data-native-key="masters-2585">
                                  {ui.text("masters-2586", "Incinerator / thermal oxidiser (support fuel)")}
                                </b>
                              </td>
                              <td
                                className={ui.className("masters-2587", "mono nowrap")}
                                data-native-key="masters-2587"
                              >
                                {ui.text("masters-2588", "HSD · LDO")}
                              </td>
                              <td data-native-key="masters-2589">
                                {ui.text("masters-2590", "Gas support burner")}
                              </td>
                              <td
                                className={ui.className("masters-2591", "r")}
                                data-native-key="masters-2591"
                              >
                                <button
                                  type={"button"}
                                  className={ui.className("masters-2592", "rmx")}
                                  title={"Remove this equipment"}
                                  data-native-key="masters-2592"
                                  onClick={(event) => ui.activate("masters-2592", event)}
                                >
                                  {ui.text("masters-2593", "✕")}
                                </button>
                              </td>
                            </tr>
                          )}
                          {ui.visible("masters-2594") && (
                            <tr
                              className={ui.className("masters-2594", "erow")}
                              data-native-key="masters-2594"
                              onClick={(event) => ui.activate("masters-2594", event)}
                            >
                              <td data-native-key="masters-2595">
                                <b data-native-key="masters-2596">
                                  {ui.text("masters-2597", "Bulk cooking / kitchen ranges")}
                                </b>
                              </td>
                              <td
                                className={ui.className("masters-2598", "mono nowrap")}
                                data-native-key="masters-2598"
                              >
                                {ui.text("masters-2599", "HSD · kerosene")}
                              </td>
                              <td data-native-key="masters-2600">{ui.text("masters-2601", "LPG burners")}</td>
                              <td
                                className={ui.className("masters-2602", "r")}
                                data-native-key="masters-2602"
                              >
                                <button
                                  type={"button"}
                                  className={ui.className("masters-2603", "rmx")}
                                  title={"Remove this equipment"}
                                  data-native-key="masters-2603"
                                  onClick={(event) => ui.activate("masters-2603", event)}
                                >
                                  {ui.text("masters-2604", "✕")}
                                </button>
                              </td>
                            </tr>
                          )}
                          {ui.visible("masters-2605") && (
                            <tr
                              className={ui.className("masters-2605", "erow")}
                              data-native-key="masters-2605"
                              onClick={(event) => ui.activate("masters-2605", event)}
                            >
                              <td data-native-key="masters-2606">
                                <b data-native-key="masters-2607">{ui.text("masters-2608", "DG set")}</b>
                              </td>
                              <td
                                className={ui.className("masters-2609", "mono nowrap")}
                                data-native-key="masters-2609"
                              >
                                {ui.text("masters-2610", "HSD")}
                              </td>
                              <td data-native-key="masters-2611">
                                {ui.text("masters-2612", "Dual-fuel kit or gas genset")}
                              </td>
                              <td
                                className={ui.className("masters-2613", "r")}
                                data-native-key="masters-2613"
                              >
                                <button
                                  type={"button"}
                                  className={ui.className("masters-2614", "rmx")}
                                  title={"Remove this equipment"}
                                  data-native-key="masters-2614"
                                  onClick={(event) => ui.activate("masters-2614", event)}
                                >
                                  {ui.text("masters-2615", "✕")}
                                </button>
                              </td>
                            </tr>
                          )}
                          {ui.visible("masters-2616") && (
                            <tr
                              className={ui.className("masters-2616", "erow")}
                              data-native-key="masters-2616"
                              onClick={(event) => ui.activate("masters-2616", event)}
                            >
                              <td data-native-key="masters-2617">
                                <b data-native-key="masters-2618">
                                  {ui.text("masters-2619", "Direct-fired vapour absorption chiller (VAM)")}
                                </b>
                              </td>
                              <td
                                className={ui.className("masters-2620", "mono nowrap")}
                                data-native-key="masters-2620"
                              >
                                {ui.text("masters-2621", "HSD · LDO")}
                              </td>
                              <td data-native-key="masters-2622">{ui.text("masters-2623", "Gas burner")}</td>
                              <td
                                className={ui.className("masters-2624", "r")}
                                data-native-key="masters-2624"
                              >
                                <button
                                  type={"button"}
                                  className={ui.className("masters-2625", "rmx")}
                                  title={"Remove this equipment"}
                                  data-native-key="masters-2625"
                                  onClick={(event) => ui.activate("masters-2625", event)}
                                >
                                  {ui.text("masters-2626", "✕")}
                                </button>
                              </td>
                            </tr>
                          )}
                          {ui.visible("masters-2627") && (
                            <tr
                              className={ui.className("masters-2627", "erow")}
                              data-native-key="masters-2627"
                              onClick={(event) => ui.activate("masters-2627", event)}
                            >
                              <td data-native-key="masters-2628">
                                <b data-native-key="masters-2629">
                                  {ui.text("masters-2630", "Other (you type the equipment)")}
                                </b>
                              </td>
                              <td
                                className={ui.className("masters-2631", "mono nowrap")}
                                data-native-key="masters-2631"
                              >
                                {ui.text("masters-2632", "—")}
                              </td>
                              <td data-native-key="masters-2633">{ui.text("masters-2634", "—")}</td>
                              <td
                                className={ui.className("masters-2635", "r")}
                                data-native-key="masters-2635"
                              >
                                <button
                                  type={"button"}
                                  className={ui.className("masters-2636", "rmx")}
                                  title={"Remove this equipment"}
                                  data-native-key="masters-2636"
                                  onClick={(event) => ui.activate("masters-2636", event)}
                                >
                                  {ui.text("masters-2637", "✕")}
                                </button>
                              </td>
                            </tr>
                          )}
                        </>,
                      )}
                    </tbody>
                  </table>
                </div>
                {ui.text("masters-2638", "\n  ")}
              </div>
              {ui.text("masters-2639", "\n  ")}
              <div className={ui.className("masters-2640", "card v11box")} data-native-key="masters-2640">
                <h3
                  className={ui.className("masters-2641", "v11h")}
                  aria-expanded={"true"}
                  tabIndex={"0"}
                  data-native-key="masters-2641"
                  onClick={(event) => ui.fold("masters-2641", event)}
                >
                  {ui.text("masters-2642", "Fuel master ")}
                  <small data-native-key="masters-2643">
                    {ui.text("masters-2644", "32 fuels · 27 with an estimate")}
                  </small>
                  <span className={ui.className("masters-2645", "mk")} data-native-key="masters-2645">
                    {ui.text("masters-2646", "5")}
                  </span>
                  <button
                    type={"button"}
                    className={ui.className("masters-2647", "v11chev")}
                    aria-label={"Fold or open this box"}
                    tabIndex={"-1"}
                    data-native-key="masters-2647"
                    onClick={(event) => ui.activate("masters-2647", event)}
                  ></button>
                </h3>
                {ui.text("masters-2648", "\n    ")}
                <div
                  className={ui.className("masters-2649", "tablewrap")}
                  style={{ border: "0" }}
                  data-native-key="masters-2649"
                >
                  <table style={{ minWidth: "1100px", fontSize: "12px" }} data-native-key="masters-2650">
                    <thead data-native-key="masters-2651">
                      <tr
                        data-native-key="masters-2652"
                        onClick={(event) => ui.activate("masters-2652", event)}
                      >
                        <th
                          className={ui.className("masters-2653", "gs-h")}
                          tabIndex={"0"}
                          title={"Sort by Group"}
                          aria-sort={"none"}
                          data-native-key="masters-2653"
                          onClick={(event) => ui.activate("masters-2653", event)}
                        >
                          {ui.text("masters-2654", "Group")}
                        </th>
                        <th
                          className={ui.className("masters-2655", "gs-h")}
                          tabIndex={"0"}
                          title={"Sort by Fuel"}
                          aria-sort={"none"}
                          data-native-key="masters-2655"
                          onClick={(event) => ui.activate("masters-2655", event)}
                        >
                          {ui.text("masters-2656", "Fuel")}
                        </th>
                        <th
                          className={ui.className("masters-2657", "gs-h")}
                          tabIndex={"0"}
                          title={"Sort by Unit"}
                          aria-sort={"none"}
                          data-native-key="masters-2657"
                          onClick={(event) => ui.activate("masters-2657", event)}
                        >
                          {ui.text("masters-2658", "Unit")}
                        </th>
                        <th
                          className={ui.className("masters-2659", "r gs-h")}
                          tabIndex={"0"}
                          title={"Sort by NCV kcal/kg"}
                          aria-sort={"none"}
                          data-native-key="masters-2659"
                          onClick={(event) => ui.activate("masters-2659", event)}
                        >
                          {ui.text("masters-2660", "NCV kcal/kg")}
                        </th>
                        <th
                          className={ui.className("masters-2661", "r gs-h")}
                          tabIndex={"0"}
                          title={"Sort by Density"}
                          aria-sort={"none"}
                          data-native-key="masters-2661"
                          onClick={(event) => ui.activate("masters-2661", event)}
                        >
                          {ui.text("masters-2662", "Density")}
                        </th>
                        <th
                          className={ui.className("masters-2663", "r gs-h")}
                          tabIndex={"0"}
                          title={"Sort by Comb. eff."}
                          aria-sort={"none"}
                          data-native-key="masters-2663"
                          onClick={(event) => ui.activate("masters-2663", event)}
                        >
                          {ui.text("masters-2664", "Comb. eff.")}
                        </th>
                        <th
                          className={ui.className("masters-2665", "r gs-h")}
                          tabIndex={"0"}
                          title={"Sort by kg LPG / unit"}
                          aria-sort={"none"}
                          data-native-key="masters-2665"
                          onClick={(event) => ui.activate("masters-2665", event)}
                        >
                          {ui.text("masters-2666", "kg LPG / unit")}
                        </th>
                        <th
                          className={ui.className("masters-2667", "r gs-h")}
                          tabIndex={"0"}
                          title={"Sort by Benchmark ₹/unit"}
                          aria-sort={"none"}
                          data-native-key="masters-2667"
                          onClick={(event) => ui.activate("masters-2667", event)}
                        >
                          {ui.text("masters-2668", "Benchmark ₹/unit")}
                        </th>
                        <th
                          className={ui.className("masters-2669", "r gs-h")}
                          tabIndex={"0"}
                          title={"Sort by Adder ₹/unit"}
                          aria-sort={"none"}
                          data-native-key="masters-2669"
                          onClick={(event) => ui.activate("masters-2669", event)}
                        >
                          {ui.text("masters-2670", "Adder ₹/unit")}
                        </th>
                        <th
                          className={ui.className("masters-2671", "r gs-h")}
                          tabIndex={"0"}
                          title={"Sort by CO₂ kg/unit"}
                          aria-sort={"none"}
                          data-native-key="masters-2671"
                          onClick={(event) => ui.activate("masters-2671", event)}
                        >
                          {ui.text("masters-2672", "CO₂ kg/unit")}
                        </th>
                        <th
                          className={ui.className("masters-2673", "gs-h")}
                          tabIndex={"0"}
                          title={"Sort by Basis"}
                          aria-sort={"none"}
                          data-native-key="masters-2673"
                          onClick={(event) => ui.activate("masters-2673", event)}
                        >
                          {ui.text("masters-2674", "Basis")}
                        </th>
                      </tr>
                    </thead>
                    <tbody data-native-key="masters-2675">
                      {ui.rows(
                        "masters-2675",
                        <>
                          {ui.visible("masters-2676") && (
                            <tr
                              data-native-key="masters-2676"
                              onClick={(event) => ui.activate("masters-2676", event)}
                            >
                              {ui.text("masters-2677", "\n  ")}
                              <td
                                className={ui.className("masters-2678", "nowrap")}
                                data-native-key="masters-2678"
                              >
                                <span
                                  className={ui.className("masters-2679", "pill stage")}
                                  data-native-key="masters-2679"
                                >
                                  {ui.text("masters-2680", "Liquid")}
                                </span>
                              </td>
                              {ui.text("masters-2681", "\n  ")}
                              <td data-native-key="masters-2682">
                                <b data-native-key="masters-2683">
                                  {ui.text("masters-2684", "Furnace oil (FO)")}
                                </b>
                                <span
                                  className={ui.className("masters-2685", "sub")}
                                  data-native-key="masters-2685"
                                >
                                  {ui.text(
                                    "masters-2686",
                                    "Boilers, TFH, furnaces, asphalt dryers; needs pre-heating",
                                  )}
                                </span>
                              </td>
                              {ui.text("masters-2687", "\n  ")}
                              <td
                                className={ui.className("masters-2688", "mono")}
                                data-native-key="masters-2688"
                              >
                                {ui.text("masters-2689", "L")}
                              </td>
                              {ui.text("masters-2690", "\n  ")}
                              <td
                                className={ui.className("masters-2691", "r mono")}
                                data-native-key="masters-2691"
                              >
                                {ui.text("masters-2692", "9,000")}
                              </td>
                              {ui.text("masters-2693", "\n  ")}
                              <td
                                className={ui.className("masters-2694", "r mono")}
                                data-native-key="masters-2694"
                              >
                                {ui.text("masters-2695", "1.00")}
                              </td>
                              {ui.text("masters-2696", "\n  ")}
                              <td
                                className={ui.className("masters-2697", "r mono")}
                                data-native-key="masters-2697"
                              >
                                {ui.text("masters-2698", "78 %")}
                              </td>
                              {ui.text("masters-2699", "\n  ")}
                              <td
                                className={ui.className("masters-2700", "r mono")}
                                data-native-key="masters-2700"
                              >
                                <b data-native-key="masters-2701">{ui.text("masters-2702", "0.600")}</b>
                              </td>
                              {ui.text("masters-2703", "\n  ")}
                              <td
                                className={ui.className("masters-2704", "r mono")}
                                data-native-key="masters-2704"
                              >
                                {ui.text("masters-2705", "₹73.30")}
                              </td>
                              {ui.text("masters-2706", "\n  ")}
                              <td
                                className={ui.className("masters-2707", "r mono")}
                                data-native-key="masters-2707"
                              >
                                {ui.text("masters-2708", "₹2.00")}
                              </td>
                              {ui.text("masters-2709", "\n  ")}
                              <td
                                className={ui.className("masters-2710", "r mono")}
                                data-native-key="masters-2710"
                              >
                                {ui.text("masters-2711", "3.100")}
                              </td>
                              {ui.text("masters-2712", "\n  ")}
                              <td data-native-key="masters-2713">
                                <span
                                  className={ui.className("masters-2714", "pill active")}
                                  data-native-key="masters-2714"
                                >
                                  {ui.text("masters-2715", "proposal")}
                                </span>
                              </td>
                              {ui.text("masters-2716", "\n")}
                            </tr>
                          )}
                          {ui.visible("masters-2717") && (
                            <tr
                              data-native-key="masters-2717"
                              onClick={(event) => ui.activate("masters-2717", event)}
                            >
                              {ui.text("masters-2718", "\n  ")}
                              <td
                                className={ui.className("masters-2719", "nowrap")}
                                data-native-key="masters-2719"
                              >
                                <span
                                  className={ui.className("masters-2720", "pill stage")}
                                  data-native-key="masters-2720"
                                >
                                  {ui.text("masters-2721", "Liquid")}
                                </span>
                              </td>
                              {ui.text("masters-2722", "\n  ")}
                              <td data-native-key="masters-2723">
                                <b data-native-key="masters-2724">
                                  {ui.text("masters-2725", "LSHS (low-sulphur heavy stock)")}
                                </b>
                                <span
                                  className={ui.className("masters-2726", "sub")}
                                  data-native-key="masters-2726"
                                >
                                  {ui.text("masters-2727", "Refinery-adjacent boilers, TFH; pre-heated")}
                                </span>
                              </td>
                              {ui.text("masters-2728", "\n  ")}
                              <td
                                className={ui.className("masters-2729", "mono")}
                                data-native-key="masters-2729"
                              >
                                {ui.text("masters-2730", "L")}
                              </td>
                              {ui.text("masters-2731", "\n  ")}
                              <td
                                className={ui.className("masters-2732", "r mono")}
                                data-native-key="masters-2732"
                              >
                                {ui.text("masters-2733", "9,500")}
                              </td>
                              {ui.text("masters-2734", "\n  ")}
                              <td
                                className={ui.className("masters-2735", "r mono")}
                                data-native-key="masters-2735"
                              >
                                {ui.text("masters-2736", "0.93")}
                              </td>
                              {ui.text("masters-2737", "\n  ")}
                              <td
                                className={ui.className("masters-2738", "r mono")}
                                data-native-key="masters-2738"
                              >
                                {ui.text("masters-2739", "78 %")}
                              </td>
                              {ui.text("masters-2740", "\n  ")}
                              <td
                                className={ui.className("masters-2741", "r mono")}
                                data-native-key="masters-2741"
                              >
                                <b data-native-key="masters-2742">{ui.text("masters-2743", "0.642")}</b>
                              </td>
                              {ui.text("masters-2744", "\n  ")}
                              <td
                                className={ui.className("masters-2745", "r mono")}
                                data-native-key="masters-2745"
                              >
                                {ui.text("masters-2746", "₹70.00")}
                              </td>
                              {ui.text("masters-2747", "\n  ")}
                              <td
                                className={ui.className("masters-2748", "r mono")}
                                data-native-key="masters-2748"
                              >
                                {ui.text("masters-2749", "₹2.00")}
                              </td>
                              {ui.text("masters-2750", "\n  ")}
                              <td
                                className={ui.className("masters-2751", "r mono")}
                                data-native-key="masters-2751"
                              >
                                {ui.text("masters-2752", "3.000")}
                              </td>
                              {ui.text("masters-2753", "\n  ")}
                              <td data-native-key="masters-2754">
                                <span
                                  className={ui.className("masters-2755", "pill cold")}
                                  data-native-key="masters-2755"
                                >
                                  {ui.text("masters-2756", "derived")}
                                </span>
                              </td>
                              {ui.text("masters-2757", "\n")}
                            </tr>
                          )}
                          {ui.visible("masters-2758") && (
                            <tr
                              data-native-key="masters-2758"
                              onClick={(event) => ui.activate("masters-2758", event)}
                            >
                              {ui.text("masters-2759", "\n  ")}
                              <td
                                className={ui.className("masters-2760", "nowrap")}
                                data-native-key="masters-2760"
                              >
                                <span
                                  className={ui.className("masters-2761", "pill stage")}
                                  data-native-key="masters-2761"
                                >
                                  {ui.text("masters-2762", "Liquid")}
                                </span>
                              </td>
                              {ui.text("masters-2763", "\n  ")}
                              <td data-native-key="masters-2764">
                                <b data-native-key="masters-2765">
                                  {ui.text("masters-2766", "Light diesel oil (LDO)")}
                                </b>
                                <span
                                  className={ui.className("masters-2767", "sub")}
                                  data-native-key="masters-2767"
                                >
                                  {ui.text("masters-2768", "Asphalt plants, furnaces, dryers")}
                                </span>
                              </td>
                              {ui.text("masters-2769", "\n  ")}
                              <td
                                className={ui.className("masters-2770", "mono")}
                                data-native-key="masters-2770"
                              >
                                {ui.text("masters-2771", "L")}
                              </td>
                              {ui.text("masters-2772", "\n  ")}
                              <td
                                className={ui.className("masters-2773", "r mono")}
                                data-native-key="masters-2773"
                              >
                                {ui.text("masters-2774", "10,000")}
                              </td>
                              {ui.text("masters-2775", "\n  ")}
                              <td
                                className={ui.className("masters-2776", "r mono")}
                                data-native-key="masters-2776"
                              >
                                {ui.text("masters-2777", "0.87")}
                              </td>
                              {ui.text("masters-2778", "\n  ")}
                              <td
                                className={ui.className("masters-2779", "r mono")}
                                data-native-key="masters-2779"
                              >
                                {ui.text("masters-2780", "85 %")}
                              </td>
                              {ui.text("masters-2781", "\n  ")}
                              <td
                                className={ui.className("masters-2782", "r mono")}
                                data-native-key="masters-2782"
                              >
                                <b data-native-key="masters-2783">{ui.text("masters-2784", "0.680")}</b>
                              </td>
                              {ui.text("masters-2785", "\n  ")}
                              <td
                                className={ui.className("masters-2786", "r mono")}
                                data-native-key="masters-2786"
                              >
                                {ui.text("masters-2787", "₹107.00")}
                              </td>
                              {ui.text("masters-2788", "\n  ")}
                              <td
                                className={ui.className("masters-2789", "r mono")}
                                data-native-key="masters-2789"
                              >
                                {ui.text("masters-2790", "₹2.00")}
                              </td>
                              {ui.text("masters-2791", "\n  ")}
                              <td
                                className={ui.className("masters-2792", "r mono")}
                                data-native-key="masters-2792"
                              >
                                {ui.text("masters-2793", "2.676")}
                              </td>
                              {ui.text("masters-2794", "\n  ")}
                              <td data-native-key="masters-2795">
                                <span
                                  className={ui.className("masters-2796", "pill active")}
                                  data-native-key="masters-2796"
                                >
                                  {ui.text("masters-2797", "proposal")}
                                </span>
                              </td>
                              {ui.text("masters-2798", "\n")}
                            </tr>
                          )}
                          {ui.visible("masters-2799") && (
                            <tr
                              data-native-key="masters-2799"
                              onClick={(event) => ui.activate("masters-2799", event)}
                            >
                              {ui.text("masters-2800", "\n  ")}
                              <td
                                className={ui.className("masters-2801", "nowrap")}
                                data-native-key="masters-2801"
                              >
                                <span
                                  className={ui.className("masters-2802", "pill stage")}
                                  data-native-key="masters-2802"
                                >
                                  {ui.text("masters-2803", "Liquid")}
                                </span>
                              </td>
                              {ui.text("masters-2804", "\n  ")}
                              <td data-native-key="masters-2805">
                                <b data-native-key="masters-2806">
                                  {ui.text("masters-2807", "HSD / diesel")}
                                </b>
                                <span
                                  className={ui.className("masters-2808", "sub")}
                                  data-native-key="masters-2808"
                                >
                                  {ui.text("masters-2809", "Boilers, HAG, DG sets, small furnaces")}
                                </span>
                              </td>
                              {ui.text("masters-2810", "\n  ")}
                              <td
                                className={ui.className("masters-2811", "mono")}
                                data-native-key="masters-2811"
                              >
                                {ui.text("masters-2812", "L")}
                              </td>
                              {ui.text("masters-2813", "\n  ")}
                              <td
                                className={ui.className("masters-2814", "r mono")}
                                data-native-key="masters-2814"
                              >
                                {ui.text("masters-2815", "10,200")}
                              </td>
                              {ui.text("masters-2816", "\n  ")}
                              <td
                                className={ui.className("masters-2817", "r mono")}
                                data-native-key="masters-2817"
                              >
                                {ui.text("masters-2818", "0.82")}
                              </td>
                              {ui.text("masters-2819", "\n  ")}
                              <td
                                className={ui.className("masters-2820", "r mono")}
                                data-native-key="masters-2820"
                              >
                                {ui.text("masters-2821", "85 %")}
                              </td>
                              {ui.text("masters-2822", "\n  ")}
                              <td
                                className={ui.className("masters-2823", "r mono")}
                                data-native-key="masters-2823"
                              >
                                <b data-native-key="masters-2824">{ui.text("masters-2825", "0.650")}</b>
                              </td>
                              {ui.text("masters-2826", "\n  ")}
                              <td
                                className={ui.className("masters-2827", "r mono")}
                                data-native-key="masters-2827"
                              >
                                {ui.text("masters-2828", "₹95.65")}
                              </td>
                              {ui.text("masters-2829", "\n  ")}
                              <td
                                className={ui.className("masters-2830", "r mono")}
                                data-native-key="masters-2830"
                              >
                                {ui.text("masters-2831", "₹0.00")}
                              </td>
                              {ui.text("masters-2832", "\n  ")}
                              <td
                                className={ui.className("masters-2833", "r mono")}
                                data-native-key="masters-2833"
                              >
                                {ui.text("masters-2834", "2.676")}
                              </td>
                              {ui.text("masters-2835", "\n  ")}
                              <td data-native-key="masters-2836">
                                <span
                                  className={ui.className("masters-2837", "pill active")}
                                  data-native-key="masters-2837"
                                >
                                  {ui.text("masters-2838", "proposal")}
                                </span>
                              </td>
                              {ui.text("masters-2839", "\n")}
                            </tr>
                          )}
                          {ui.visible("masters-2840") && (
                            <tr
                              data-native-key="masters-2840"
                              onClick={(event) => ui.activate("masters-2840", event)}
                            >
                              {ui.text("masters-2841", "\n  ")}
                              <td
                                className={ui.className("masters-2842", "nowrap")}
                                data-native-key="masters-2842"
                              >
                                <span
                                  className={ui.className("masters-2843", "pill stage")}
                                  data-native-key="masters-2843"
                                >
                                  {ui.text("masters-2844", "Liquid")}
                                </span>
                              </td>
                              {ui.text("masters-2845", "\n  ")}
                              <td data-native-key="masters-2846">
                                <b data-native-key="masters-2847">
                                  {ui.text("masters-2848", "SKO / kerosene")}
                                </b>
                                <span
                                  className={ui.className("masters-2849", "sub")}
                                  data-native-key="masters-2849"
                                >
                                  {ui.text("masters-2850", "Small boilers, ovens, ceramic kilns")}
                                </span>
                              </td>
                              {ui.text("masters-2851", "\n  ")}
                              <td
                                className={ui.className("masters-2852", "mono")}
                                data-native-key="masters-2852"
                              >
                                {ui.text("masters-2853", "L")}
                              </td>
                              {ui.text("masters-2854", "\n  ")}
                              <td
                                className={ui.className("masters-2855", "r mono")}
                                data-native-key="masters-2855"
                              >
                                {ui.text("masters-2856", "10,100")}
                              </td>
                              {ui.text("masters-2857", "\n  ")}
                              <td
                                className={ui.className("masters-2858", "r mono")}
                                data-native-key="masters-2858"
                              >
                                {ui.text("masters-2859", "0.78")}
                              </td>
                              {ui.text("masters-2860", "\n  ")}
                              <td
                                className={ui.className("masters-2861", "r mono")}
                                data-native-key="masters-2861"
                              >
                                {ui.text("masters-2862", "85 %")}
                              </td>
                              {ui.text("masters-2863", "\n  ")}
                              <td
                                className={ui.className("masters-2864", "r mono")}
                                data-native-key="masters-2864"
                              >
                                <b data-native-key="masters-2865">{ui.text("masters-2866", "0.650")}</b>
                              </td>
                              {ui.text("masters-2867", "\n  ")}
                              <td
                                className={ui.className("masters-2868", "r mono")}
                                data-native-key="masters-2868"
                              >
                                {ui.text("masters-2869", "₹80.00")}
                              </td>
                              {ui.text("masters-2870", "\n  ")}
                              <td
                                className={ui.className("masters-2871", "r mono")}
                                data-native-key="masters-2871"
                              >
                                {ui.text("masters-2872", "₹0.00")}
                              </td>
                              {ui.text("masters-2873", "\n  ")}
                              <td
                                className={ui.className("masters-2874", "r mono")}
                                data-native-key="masters-2874"
                              >
                                {ui.text("masters-2875", "2.520")}
                              </td>
                              {ui.text("masters-2876", "\n  ")}
                              <td data-native-key="masters-2877">
                                <span
                                  className={ui.className("masters-2878", "pill active")}
                                  data-native-key="masters-2878"
                                >
                                  {ui.text("masters-2879", "proposal")}
                                </span>
                              </td>
                              {ui.text("masters-2880", "\n")}
                            </tr>
                          )}
                          {ui.visible("masters-2881") && (
                            <tr
                              data-native-key="masters-2881"
                              onClick={(event) => ui.activate("masters-2881", event)}
                            >
                              {ui.text("masters-2882", "\n  ")}
                              <td
                                className={ui.className("masters-2883", "nowrap")}
                                data-native-key="masters-2883"
                              >
                                <span
                                  className={ui.className("masters-2884", "pill stage")}
                                  data-native-key="masters-2884"
                                >
                                  {ui.text("masters-2885", "Liquid")}
                                </span>
                              </td>
                              {ui.text("masters-2886", "\n  ")}
                              <td data-native-key="masters-2887">
                                <b data-native-key="masters-2888">
                                  {ui.text("masters-2889", "Tyre pyrolysis oil (sold as LDO)")}
                                </b>
                                <span
                                  className={ui.className("masters-2890", "sub")}
                                  data-native-key="masters-2890"
                                >
                                  {ui.text(
                                    "masters-2891",
                                    "Asphalt plants, brick kilns, small boilers; variable quality, high sulphur",
                                  )}
                                </span>
                              </td>
                              {ui.text("masters-2892", "\n  ")}
                              <td
                                className={ui.className("masters-2893", "mono")}
                                data-native-key="masters-2893"
                              >
                                {ui.text("masters-2894", "L")}
                              </td>
                              {ui.text("masters-2895", "\n  ")}
                              <td
                                className={ui.className("masters-2896", "r mono")}
                                data-native-key="masters-2896"
                              >
                                {ui.text("masters-2897", "8,500")}
                              </td>
                              {ui.text("masters-2898", "\n  ")}
                              <td
                                className={ui.className("masters-2899", "r mono")}
                                data-native-key="masters-2899"
                              >
                                {ui.text("masters-2900", "0.92")}
                              </td>
                              {ui.text("masters-2901", "\n  ")}
                              <td
                                className={ui.className("masters-2902", "r mono")}
                                data-native-key="masters-2902"
                              >
                                {ui.text("masters-2903", "78 %")}
                              </td>
                              {ui.text("masters-2904", "\n  ")}
                              <td
                                className={ui.className("masters-2905", "r mono")}
                                data-native-key="masters-2905"
                              >
                                <b data-native-key="masters-2906">{ui.text("masters-2907", "0.500")}</b>
                              </td>
                              {ui.text("masters-2908", "\n  ")}
                              <td
                                className={ui.className("masters-2909", "r mono")}
                                data-native-key="masters-2909"
                              >
                                {ui.text("masters-2910", "₹58.00")}
                              </td>
                              {ui.text("masters-2911", "\n  ")}
                              <td
                                className={ui.className("masters-2912", "r mono")}
                                data-native-key="masters-2912"
                              >
                                {ui.text("masters-2913", "₹2.00")}
                              </td>
                              {ui.text("masters-2914", "\n  ")}
                              <td
                                className={ui.className("masters-2915", "r mono")}
                                data-native-key="masters-2915"
                              >
                                {ui.text("masters-2916", "2.676")}
                              </td>
                              {ui.text("masters-2917", "\n  ")}
                              <td data-native-key="masters-2918">
                                <span
                                  className={ui.className("masters-2919", "pill active")}
                                  data-native-key="masters-2919"
                                >
                                  {ui.text("masters-2920", "proposal")}
                                </span>
                              </td>
                              {ui.text("masters-2921", "\n")}
                            </tr>
                          )}
                          {ui.visible("masters-2922") && (
                            <tr
                              data-native-key="masters-2922"
                              onClick={(event) => ui.activate("masters-2922", event)}
                            >
                              {ui.text("masters-2923", "\n  ")}
                              <td
                                className={ui.className("masters-2924", "nowrap")}
                                data-native-key="masters-2924"
                              >
                                <span
                                  className={ui.className("masters-2925", "pill stage")}
                                  data-native-key="masters-2925"
                                >
                                  {ui.text("masters-2926", "Liquid")}
                                </span>
                              </td>
                              {ui.text("masters-2927", "\n  ")}
                              <td data-native-key="masters-2928">
                                <b data-native-key="masters-2929">
                                  {ui.text("masters-2930", "Plastic pyrolysis oil")}
                                </b>
                                <span
                                  className={ui.className("masters-2931", "sub")}
                                  data-native-key="masters-2931"
                                >
                                  {ui.text("masters-2932", "Same duties as tyre oil; chlorine risk")}
                                </span>
                              </td>
                              {ui.text("masters-2933", "\n  ")}
                              <td
                                className={ui.className("masters-2934", "mono")}
                                data-native-key="masters-2934"
                              >
                                {ui.text("masters-2935", "L")}
                              </td>
                              {ui.text("masters-2936", "\n  ")}
                              <td
                                className={ui.className("masters-2937", "r mono")}
                                data-native-key="masters-2937"
                              >
                                {ui.text("masters-2938", "9,500")}
                              </td>
                              {ui.text("masters-2939", "\n  ")}
                              <td
                                className={ui.className("masters-2940", "r mono")}
                                data-native-key="masters-2940"
                              >
                                {ui.text("masters-2941", "0.85")}
                              </td>
                              {ui.text("masters-2942", "\n  ")}
                              <td
                                className={ui.className("masters-2943", "r mono")}
                                data-native-key="masters-2943"
                              >
                                {ui.text("masters-2944", "78 %")}
                              </td>
                              {ui.text("masters-2945", "\n  ")}
                              <td
                                className={ui.className("masters-2946", "r mono")}
                                data-native-key="masters-2946"
                              >
                                <b data-native-key="masters-2947">{ui.text("masters-2948", "0.587")}</b>
                              </td>
                              {ui.text("masters-2949", "\n  ")}
                              <td
                                className={ui.className("masters-2950", "r mono")}
                                data-native-key="masters-2950"
                              >
                                {ui.text("masters-2951", "₹50.00")}
                              </td>
                              {ui.text("masters-2952", "\n  ")}
                              <td
                                className={ui.className("masters-2953", "r mono")}
                                data-native-key="masters-2953"
                              >
                                {ui.text("masters-2954", "₹2.00")}
                              </td>
                              {ui.text("masters-2955", "\n  ")}
                              <td
                                className={ui.className("masters-2956", "r mono")}
                                data-native-key="masters-2956"
                              >
                                {ui.text("masters-2957", "2.700")}
                              </td>
                              {ui.text("masters-2958", "\n  ")}
                              <td data-native-key="masters-2959">
                                <span
                                  className={ui.className("masters-2960", "pill cold")}
                                  data-native-key="masters-2960"
                                >
                                  {ui.text("masters-2961", "derived")}
                                </span>
                              </td>
                              {ui.text("masters-2962", "\n")}
                            </tr>
                          )}
                          {ui.visible("masters-2963") && (
                            <tr
                              data-native-key="masters-2963"
                              onClick={(event) => ui.activate("masters-2963", event)}
                            >
                              {ui.text("masters-2964", "\n  ")}
                              <td
                                className={ui.className("masters-2965", "nowrap")}
                                data-native-key="masters-2965"
                              >
                                <span
                                  className={ui.className("masters-2966", "pill stage")}
                                  data-native-key="masters-2966"
                                >
                                  {ui.text("masters-2967", "Liquid")}
                                </span>
                              </td>
                              {ui.text("masters-2968", "\n  ")}
                              <td data-native-key="masters-2969">
                                <b data-native-key="masters-2970">
                                  {ui.text("masters-2971", "Used / waste lube oil")}
                                </b>
                                <span
                                  className={ui.className("masters-2972", "sub")}
                                  data-native-key="masters-2972"
                                >
                                  {ui.text(
                                    "masters-2973",
                                    "Brick kilns, foundries, small boilers (often unauthorised)",
                                  )}
                                </span>
                              </td>
                              {ui.text("masters-2974", "\n  ")}
                              <td
                                className={ui.className("masters-2975", "mono")}
                                data-native-key="masters-2975"
                              >
                                {ui.text("masters-2976", "L")}
                              </td>
                              {ui.text("masters-2977", "\n  ")}
                              <td
                                className={ui.className("masters-2978", "r mono")}
                                data-native-key="masters-2978"
                              >
                                {ui.text("masters-2979", "9,800")}
                              </td>
                              {ui.text("masters-2980", "\n  ")}
                              <td
                                className={ui.className("masters-2981", "r mono")}
                                data-native-key="masters-2981"
                              >
                                {ui.text("masters-2982", "0.88")}
                              </td>
                              {ui.text("masters-2983", "\n  ")}
                              <td
                                className={ui.className("masters-2984", "r mono")}
                                data-native-key="masters-2984"
                              >
                                {ui.text("masters-2985", "75 %")}
                              </td>
                              {ui.text("masters-2986", "\n  ")}
                              <td
                                className={ui.className("masters-2987", "r mono")}
                                data-native-key="masters-2987"
                              >
                                <b data-native-key="masters-2988">{ui.text("masters-2989", "0.603")}</b>
                              </td>
                              {ui.text("masters-2990", "\n  ")}
                              <td
                                className={ui.className("masters-2991", "r mono")}
                                data-native-key="masters-2991"
                              >
                                {ui.text("masters-2992", "₹40.00")}
                              </td>
                              {ui.text("masters-2993", "\n  ")}
                              <td
                                className={ui.className("masters-2994", "r mono")}
                                data-native-key="masters-2994"
                              >
                                {ui.text("masters-2995", "₹2.00")}
                              </td>
                              {ui.text("masters-2996", "\n  ")}
                              <td
                                className={ui.className("masters-2997", "r mono")}
                                data-native-key="masters-2997"
                              >
                                {ui.text("masters-2998", "2.900")}
                              </td>
                              {ui.text("masters-2999", "\n  ")}
                              <td data-native-key="masters-3000">
                                <span
                                  className={ui.className("masters-3001", "pill cold")}
                                  data-native-key="masters-3001"
                                >
                                  {ui.text("masters-3002", "derived")}
                                </span>
                              </td>
                              {ui.text("masters-3003", "\n")}
                            </tr>
                          )}
                          {ui.visible("masters-3004") && (
                            <tr
                              data-native-key="masters-3004"
                              onClick={(event) => ui.activate("masters-3004", event)}
                            >
                              {ui.text("masters-3005", "\n  ")}
                              <td
                                className={ui.className("masters-3006", "nowrap")}
                                data-native-key="masters-3006"
                              >
                                <span
                                  className={ui.className("masters-3007", "pill stage")}
                                  data-native-key="masters-3007"
                                >
                                  {ui.text("masters-3008", "Liquid")}
                                </span>
                              </td>
                              {ui.text("masters-3009", "\n  ")}
                              <td data-native-key="masters-3010">
                                <b data-native-key="masters-3011">
                                  {ui.text("masters-3012", "Biodiesel (B100)")}
                                </b>
                                <span
                                  className={ui.className("masters-3013", "sub")}
                                  data-native-key="masters-3013"
                                >
                                  {ui.text("masters-3014", "Drop-in for HSD duties")}
                                </span>
                              </td>
                              {ui.text("masters-3015", "\n  ")}
                              <td
                                className={ui.className("masters-3016", "mono")}
                                data-native-key="masters-3016"
                              >
                                {ui.text("masters-3017", "L")}
                              </td>
                              {ui.text("masters-3018", "\n  ")}
                              <td
                                className={ui.className("masters-3019", "r mono")}
                                data-native-key="masters-3019"
                              >
                                {ui.text("masters-3020", "8,900")}
                              </td>
                              {ui.text("masters-3021", "\n  ")}
                              <td
                                className={ui.className("masters-3022", "r mono")}
                                data-native-key="masters-3022"
                              >
                                {ui.text("masters-3023", "0.88")}
                              </td>
                              {ui.text("masters-3024", "\n  ")}
                              <td
                                className={ui.className("masters-3025", "r mono")}
                                data-native-key="masters-3025"
                              >
                                {ui.text("masters-3026", "85 %")}
                              </td>
                              {ui.text("masters-3027", "\n  ")}
                              <td
                                className={ui.className("masters-3028", "r mono")}
                                data-native-key="masters-3028"
                              >
                                <b data-native-key="masters-3029">{ui.text("masters-3030", "0.620")}</b>
                              </td>
                              {ui.text("masters-3031", "\n  ")}
                              <td
                                className={ui.className("masters-3032", "r mono")}
                                data-native-key="masters-3032"
                              >
                                {ui.text("masters-3033", "₹90.00")}
                              </td>
                              {ui.text("masters-3034", "\n  ")}
                              <td
                                className={ui.className("masters-3035", "r mono")}
                                data-native-key="masters-3035"
                              >
                                {ui.text("masters-3036", "₹0.00")}
                              </td>
                              {ui.text("masters-3037", "\n  ")}
                              <td
                                className={ui.className("masters-3038", "r mono")}
                                data-native-key="masters-3038"
                              >
                                <span
                                  className={ui.className("masters-3039", "muted")}
                                  data-native-key="masters-3039"
                                >
                                  {ui.text("masters-3040", "biogenic")}
                                </span>
                              </td>
                              {ui.text("masters-3041", "\n  ")}
                              <td data-native-key="masters-3042">
                                <span
                                  className={ui.className("masters-3043", "pill cold")}
                                  data-native-key="masters-3043"
                                >
                                  {ui.text("masters-3044", "derived")}
                                </span>
                              </td>
                              {ui.text("masters-3045", "\n")}
                            </tr>
                          )}
                          {ui.visible("masters-3046") && (
                            <tr
                              data-native-key="masters-3046"
                              onClick={(event) => ui.activate("masters-3046", event)}
                            >
                              {ui.text("masters-3047", "\n  ")}
                              <td
                                className={ui.className("masters-3048", "nowrap")}
                                data-native-key="masters-3048"
                              >
                                <span
                                  className={ui.className("masters-3049", "pill stage")}
                                  data-native-key="masters-3049"
                                >
                                  {ui.text("masters-3050", "Liquid")}
                                </span>
                              </td>
                              {ui.text("masters-3051", "\n  ")}
                              <td data-native-key="masters-3052">
                                <b data-native-key="masters-3053">{ui.text("masters-3054", "Naphtha")}</b>
                                <span
                                  className={ui.className("masters-3055", "sub")}
                                  data-native-key="masters-3055"
                                >
                                  {ui.text("masters-3056", "Fertiliser / petrochemical furnaces")}
                                </span>
                              </td>
                              {ui.text("masters-3057", "\n  ")}
                              <td
                                className={ui.className("masters-3058", "mono")}
                                data-native-key="masters-3058"
                              >
                                {ui.text("masters-3059", "L")}
                              </td>
                              {ui.text("masters-3060", "\n  ")}
                              <td
                                className={ui.className("masters-3061", "r mono")}
                                data-native-key="masters-3061"
                              >
                                {ui.text("masters-3062", "10,500")}
                              </td>
                              {ui.text("masters-3063", "\n  ")}
                              <td
                                className={ui.className("masters-3064", "r mono")}
                                data-native-key="masters-3064"
                              >
                                {ui.text("masters-3065", "0.70")}
                              </td>
                              {ui.text("masters-3066", "\n  ")}
                              <td
                                className={ui.className("masters-3067", "r mono")}
                                data-native-key="masters-3067"
                              >
                                {ui.text("masters-3068", "85 %")}
                              </td>
                              {ui.text("masters-3069", "\n  ")}
                              <td
                                className={ui.className("masters-3070", "r mono")}
                                data-native-key="masters-3070"
                              >
                                <b data-native-key="masters-3071">{ui.text("masters-3072", "0.582")}</b>
                              </td>
                              {ui.text("masters-3073", "\n  ")}
                              <td
                                className={ui.className("masters-3074", "r mono")}
                                data-native-key="masters-3074"
                              >
                                {ui.text("masters-3075", "₹75.00")}
                              </td>
                              {ui.text("masters-3076", "\n  ")}
                              <td
                                className={ui.className("masters-3077", "r mono")}
                                data-native-key="masters-3077"
                              >
                                {ui.text("masters-3078", "₹0.00")}
                              </td>
                              {ui.text("masters-3079", "\n  ")}
                              <td
                                className={ui.className("masters-3080", "r mono")}
                                data-native-key="masters-3080"
                              >
                                {ui.text("masters-3081", "2.300")}
                              </td>
                              {ui.text("masters-3082", "\n  ")}
                              <td data-native-key="masters-3083">
                                <span
                                  className={ui.className("masters-3084", "pill cold")}
                                  data-native-key="masters-3084"
                                >
                                  {ui.text("masters-3085", "derived")}
                                </span>
                              </td>
                              {ui.text("masters-3086", "\n")}
                            </tr>
                          )}
                          {ui.visible("masters-3087") && (
                            <tr
                              data-native-key="masters-3087"
                              onClick={(event) => ui.activate("masters-3087", event)}
                            >
                              {ui.text("masters-3088", "\n  ")}
                              <td
                                className={ui.className("masters-3089", "nowrap")}
                                data-native-key="masters-3089"
                              >
                                <span
                                  className={ui.className("masters-3090", "pill stage")}
                                  data-native-key="masters-3090"
                                >
                                  {ui.text("masters-3091", "Liquid")}
                                </span>
                              </td>
                              {ui.text("masters-3092", "\n  ")}
                              <td data-native-key="masters-3093">
                                <b data-native-key="masters-3094">
                                  {ui.text("masters-3095", "Spent solvent (co-fired)")}
                                </b>
                                <span
                                  className={ui.className("masters-3096", "sub")}
                                  data-native-key="masters-3096"
                                >
                                  {ui.text("masters-3097", "Pharma / chemical incinerators and TFH")}
                                </span>
                              </td>
                              {ui.text("masters-3098", "\n  ")}
                              <td
                                className={ui.className("masters-3099", "mono")}
                                data-native-key="masters-3099"
                              >
                                {ui.text("masters-3100", "L")}
                              </td>
                              {ui.text("masters-3101", "\n  ")}
                              <td
                                className={ui.className("masters-3102", "r mono")}
                                data-native-key="masters-3102"
                              >
                                {ui.text("masters-3103", "7,000")}
                              </td>
                              {ui.text("masters-3104", "\n  ")}
                              <td
                                className={ui.className("masters-3105", "r mono")}
                                data-native-key="masters-3105"
                              >
                                {ui.text("masters-3106", "0.85")}
                              </td>
                              {ui.text("masters-3107", "\n  ")}
                              <td
                                className={ui.className("masters-3108", "r mono")}
                                data-native-key="masters-3108"
                              >
                                {ui.text("masters-3109", "85 %")}
                              </td>
                              {ui.text("masters-3110", "\n  ")}
                              <td
                                className={ui.className("masters-3111", "r mono")}
                                data-native-key="masters-3111"
                              >
                                <b data-native-key="masters-3112">{ui.text("masters-3113", "0.471")}</b>
                              </td>
                              {ui.text("masters-3114", "\n  ")}
                              <td
                                className={ui.className("masters-3115", "r mono")}
                                data-native-key="masters-3115"
                              >
                                {ui.text("masters-3116", "₹10.00")}
                              </td>
                              {ui.text("masters-3117", "\n  ")}
                              <td
                                className={ui.className("masters-3118", "r mono")}
                                data-native-key="masters-3118"
                              >
                                {ui.text("masters-3119", "₹0.00")}
                              </td>
                              {ui.text("masters-3120", "\n  ")}
                              <td
                                className={ui.className("masters-3121", "r mono")}
                                data-native-key="masters-3121"
                              >
                                {ui.text("masters-3122", "2.000")}
                              </td>
                              {ui.text("masters-3123", "\n  ")}
                              <td data-native-key="masters-3124">
                                <span
                                  className={ui.className("masters-3125", "pill cold")}
                                  data-native-key="masters-3125"
                                >
                                  {ui.text("masters-3126", "derived")}
                                </span>
                              </td>
                              {ui.text("masters-3127", "\n")}
                            </tr>
                          )}
                          {ui.visible("masters-3128") && (
                            <tr
                              data-native-key="masters-3128"
                              onClick={(event) => ui.activate("masters-3128", event)}
                            >
                              {ui.text("masters-3129", "\n  ")}
                              <td
                                className={ui.className("masters-3130", "nowrap")}
                                data-native-key="masters-3130"
                              >
                                <span
                                  className={ui.className("masters-3131", "pill warm")}
                                  data-native-key="masters-3131"
                                >
                                  {ui.text("masters-3132", "Solid")}
                                </span>
                              </td>
                              {ui.text("masters-3133", "\n  ")}
                              <td data-native-key="masters-3134">
                                <b data-native-key="masters-3135">
                                  {ui.text("masters-3136", "Indian coal (G-grade)")}
                                </b>
                                <span
                                  className={ui.className("masters-3137", "sub")}
                                  data-native-key="masters-3137"
                                >
                                  {ui.text(
                                    "masters-3138",
                                    "Stoker / grate boilers, TFH, kilns; ash handling",
                                  )}
                                </span>
                              </td>
                              {ui.text("masters-3139", "\n  ")}
                              <td
                                className={ui.className("masters-3140", "mono")}
                                data-native-key="masters-3140"
                              >
                                {ui.text("masters-3141", "kg")}
                              </td>
                              {ui.text("masters-3142", "\n  ")}
                              <td
                                className={ui.className("masters-3143", "r mono")}
                                data-native-key="masters-3143"
                              >
                                {ui.text("masters-3144", "4,000")}
                              </td>
                              {ui.text("masters-3145", "\n  ")}
                              <td
                                className={ui.className("masters-3146", "r mono")}
                                data-native-key="masters-3146"
                              >
                                {ui.text("masters-3147", "—")}
                              </td>
                              {ui.text("masters-3148", "\n  ")}
                              <td
                                className={ui.className("masters-3149", "r mono")}
                                data-native-key="masters-3149"
                              >
                                {ui.text("masters-3150", "65 %")}
                              </td>
                              {ui.text("masters-3151", "\n  ")}
                              <td
                                className={ui.className("masters-3152", "r mono")}
                                data-native-key="masters-3152"
                              >
                                <b data-native-key="masters-3153">{ui.text("masters-3154", "0.242")}</b>
                              </td>
                              {ui.text("masters-3155", "\n  ")}
                              <td
                                className={ui.className("masters-3156", "r mono")}
                                data-native-key="masters-3156"
                              >
                                {ui.text("masters-3157", "₹9.00")}
                              </td>
                              {ui.text("masters-3158", "\n  ")}
                              <td
                                className={ui.className("masters-3159", "r mono")}
                                data-native-key="masters-3159"
                              >
                                {ui.text("masters-3160", "₹1.00")}
                              </td>
                              {ui.text("masters-3161", "\n  ")}
                              <td
                                className={ui.className("masters-3162", "r mono")}
                                data-native-key="masters-3162"
                              >
                                {ui.text("masters-3163", "1.610")}
                              </td>
                              {ui.text("masters-3164", "\n  ")}
                              <td data-native-key="masters-3165">
                                <span
                                  className={ui.className("masters-3166", "pill cold")}
                                  data-native-key="masters-3166"
                                >
                                  {ui.text("masters-3167", "derived")}
                                </span>
                              </td>
                              {ui.text("masters-3168", "\n")}
                            </tr>
                          )}
                          {ui.visible("masters-3169") && (
                            <tr
                              data-native-key="masters-3169"
                              onClick={(event) => ui.activate("masters-3169", event)}
                            >
                              {ui.text("masters-3170", "\n  ")}
                              <td
                                className={ui.className("masters-3171", "nowrap")}
                                data-native-key="masters-3171"
                              >
                                <span
                                  className={ui.className("masters-3172", "pill warm")}
                                  data-native-key="masters-3172"
                                >
                                  {ui.text("masters-3173", "Solid")}
                                </span>
                              </td>
                              {ui.text("masters-3174", "\n  ")}
                              <td data-native-key="masters-3175">
                                <b data-native-key="masters-3176">
                                  {ui.text("masters-3177", "Imported coal")}
                                </b>
                                <span
                                  className={ui.className("masters-3178", "sub")}
                                  data-native-key="masters-3178"
                                >
                                  {ui.text("masters-3179", "Boilers, TFH, cement/lime kilns")}
                                </span>
                              </td>
                              {ui.text("masters-3180", "\n  ")}
                              <td
                                className={ui.className("masters-3181", "mono")}
                                data-native-key="masters-3181"
                              >
                                {ui.text("masters-3182", "kg")}
                              </td>
                              {ui.text("masters-3183", "\n  ")}
                              <td
                                className={ui.className("masters-3184", "r mono")}
                                data-native-key="masters-3184"
                              >
                                {ui.text("masters-3185", "6,000")}
                              </td>
                              {ui.text("masters-3186", "\n  ")}
                              <td
                                className={ui.className("masters-3187", "r mono")}
                                data-native-key="masters-3187"
                              >
                                {ui.text("masters-3188", "—")}
                              </td>
                              {ui.text("masters-3189", "\n  ")}
                              <td
                                className={ui.className("masters-3190", "r mono")}
                                data-native-key="masters-3190"
                              >
                                {ui.text("masters-3191", "65 %")}
                              </td>
                              {ui.text("masters-3192", "\n  ")}
                              <td
                                className={ui.className("masters-3193", "r mono")}
                                data-native-key="masters-3193"
                              >
                                <b data-native-key="masters-3194">{ui.text("masters-3195", "0.363")}</b>
                              </td>
                              {ui.text("masters-3196", "\n  ")}
                              <td
                                className={ui.className("masters-3197", "r mono")}
                                data-native-key="masters-3197"
                              >
                                {ui.text("masters-3198", "₹13.00")}
                              </td>
                              {ui.text("masters-3199", "\n  ")}
                              <td
                                className={ui.className("masters-3200", "r mono")}
                                data-native-key="masters-3200"
                              >
                                {ui.text("masters-3201", "₹1.00")}
                              </td>
                              {ui.text("masters-3202", "\n  ")}
                              <td
                                className={ui.className("masters-3203", "r mono")}
                                data-native-key="masters-3203"
                              >
                                {ui.text("masters-3204", "2.370")}
                              </td>
                              {ui.text("masters-3205", "\n  ")}
                              <td data-native-key="masters-3206">
                                <span
                                  className={ui.className("masters-3207", "pill cold")}
                                  data-native-key="masters-3207"
                                >
                                  {ui.text("masters-3208", "derived")}
                                </span>
                              </td>
                              {ui.text("masters-3209", "\n")}
                            </tr>
                          )}
                          {ui.visible("masters-3210") && (
                            <tr
                              data-native-key="masters-3210"
                              onClick={(event) => ui.activate("masters-3210", event)}
                            >
                              {ui.text("masters-3211", "\n  ")}
                              <td
                                className={ui.className("masters-3212", "nowrap")}
                                data-native-key="masters-3212"
                              >
                                <span
                                  className={ui.className("masters-3213", "pill warm")}
                                  data-native-key="masters-3213"
                                >
                                  {ui.text("masters-3214", "Solid")}
                                </span>
                              </td>
                              {ui.text("masters-3215", "\n  ")}
                              <td data-native-key="masters-3216">
                                <b data-native-key="masters-3217">{ui.text("masters-3218", "Lignite")}</b>
                                <span
                                  className={ui.className("masters-3219", "sub")}
                                  data-native-key="masters-3219"
                                >
                                  {ui.text("masters-3220", "FBC boilers near lignite belts")}
                                </span>
                              </td>
                              {ui.text("masters-3221", "\n  ")}
                              <td
                                className={ui.className("masters-3222", "mono")}
                                data-native-key="masters-3222"
                              >
                                {ui.text("masters-3223", "kg")}
                              </td>
                              {ui.text("masters-3224", "\n  ")}
                              <td
                                className={ui.className("masters-3225", "r mono")}
                                data-native-key="masters-3225"
                              >
                                {ui.text("masters-3226", "3,000")}
                              </td>
                              {ui.text("masters-3227", "\n  ")}
                              <td
                                className={ui.className("masters-3228", "r mono")}
                                data-native-key="masters-3228"
                              >
                                {ui.text("masters-3229", "—")}
                              </td>
                              {ui.text("masters-3230", "\n  ")}
                              <td
                                className={ui.className("masters-3231", "r mono")}
                                data-native-key="masters-3231"
                              >
                                {ui.text("masters-3232", "60 %")}
                              </td>
                              {ui.text("masters-3233", "\n  ")}
                              <td
                                className={ui.className("masters-3234", "r mono")}
                                data-native-key="masters-3234"
                              >
                                <b data-native-key="masters-3235">{ui.text("masters-3236", "0.168")}</b>
                              </td>
                              {ui.text("masters-3237", "\n  ")}
                              <td
                                className={ui.className("masters-3238", "r mono")}
                                data-native-key="masters-3238"
                              >
                                {ui.text("masters-3239", "₹4.00")}
                              </td>
                              {ui.text("masters-3240", "\n  ")}
                              <td
                                className={ui.className("masters-3241", "r mono")}
                                data-native-key="masters-3241"
                              >
                                {ui.text("masters-3242", "₹1.00")}
                              </td>
                              {ui.text("masters-3243", "\n  ")}
                              <td
                                className={ui.className("masters-3244", "r mono")}
                                data-native-key="masters-3244"
                              >
                                {ui.text("masters-3245", "1.270")}
                              </td>
                              {ui.text("masters-3246", "\n  ")}
                              <td data-native-key="masters-3247">
                                <span
                                  className={ui.className("masters-3248", "pill cold")}
                                  data-native-key="masters-3248"
                                >
                                  {ui.text("masters-3249", "derived")}
                                </span>
                              </td>
                              {ui.text("masters-3250", "\n")}
                            </tr>
                          )}
                          {ui.visible("masters-3251") && (
                            <tr
                              data-native-key="masters-3251"
                              onClick={(event) => ui.activate("masters-3251", event)}
                            >
                              {ui.text("masters-3252", "\n  ")}
                              <td
                                className={ui.className("masters-3253", "nowrap")}
                                data-native-key="masters-3253"
                              >
                                <span
                                  className={ui.className("masters-3254", "pill warm")}
                                  data-native-key="masters-3254"
                                >
                                  {ui.text("masters-3255", "Solid")}
                                </span>
                              </td>
                              {ui.text("masters-3256", "\n  ")}
                              <td data-native-key="masters-3257">
                                <b data-native-key="masters-3258">{ui.text("masters-3259", "Pet coke")}</b>
                                <span
                                  className={ui.className("masters-3260", "sub")}
                                  data-native-key="masters-3260"
                                >
                                  {ui.text(
                                    "masters-3261",
                                    "Kilns, boilers (restricted in NCR); very high sulphur",
                                  )}
                                </span>
                              </td>
                              {ui.text("masters-3262", "\n  ")}
                              <td
                                className={ui.className("masters-3263", "mono")}
                                data-native-key="masters-3263"
                              >
                                {ui.text("masters-3264", "kg")}
                              </td>
                              {ui.text("masters-3265", "\n  ")}
                              <td
                                className={ui.className("masters-3266", "r mono")}
                                data-native-key="masters-3266"
                              >
                                {ui.text("masters-3267", "8,000")}
                              </td>
                              {ui.text("masters-3268", "\n  ")}
                              <td
                                className={ui.className("masters-3269", "r mono")}
                                data-native-key="masters-3269"
                              >
                                {ui.text("masters-3270", "—")}
                              </td>
                              {ui.text("masters-3271", "\n  ")}
                              <td
                                className={ui.className("masters-3272", "r mono")}
                                data-native-key="masters-3272"
                              >
                                {ui.text("masters-3273", "70 %")}
                              </td>
                              {ui.text("masters-3274", "\n  ")}
                              <td
                                className={ui.className("masters-3275", "r mono")}
                                data-native-key="masters-3275"
                              >
                                <b data-native-key="masters-3276">{ui.text("masters-3277", "0.522")}</b>
                              </td>
                              {ui.text("masters-3278", "\n  ")}
                              <td
                                className={ui.className("masters-3279", "r mono")}
                                data-native-key="masters-3279"
                              >
                                {ui.text("masters-3280", "₹14.00")}
                              </td>
                              {ui.text("masters-3281", "\n  ")}
                              <td
                                className={ui.className("masters-3282", "r mono")}
                                data-native-key="masters-3282"
                              >
                                {ui.text("masters-3283", "₹1.00")}
                              </td>
                              {ui.text("masters-3284", "\n  ")}
                              <td
                                className={ui.className("masters-3285", "r mono")}
                                data-native-key="masters-3285"
                              >
                                {ui.text("masters-3286", "3.270")}
                              </td>
                              {ui.text("masters-3287", "\n  ")}
                              <td data-native-key="masters-3288">
                                <span
                                  className={ui.className("masters-3289", "pill cold")}
                                  data-native-key="masters-3289"
                                >
                                  {ui.text("masters-3290", "derived")}
                                </span>
                              </td>
                              {ui.text("masters-3291", "\n")}
                            </tr>
                          )}
                          {ui.visible("masters-3292") && (
                            <tr
                              data-native-key="masters-3292"
                              onClick={(event) => ui.activate("masters-3292", event)}
                            >
                              {ui.text("masters-3293", "\n  ")}
                              <td
                                className={ui.className("masters-3294", "nowrap")}
                                data-native-key="masters-3294"
                              >
                                <span
                                  className={ui.className("masters-3295", "pill warm")}
                                  data-native-key="masters-3295"
                                >
                                  {ui.text("masters-3296", "Solid")}
                                </span>
                              </td>
                              {ui.text("masters-3297", "\n  ")}
                              <td data-native-key="masters-3298">
                                <b data-native-key="masters-3299">
                                  {ui.text("masters-3300", "Met / foundry coke")}
                                </b>
                                <span
                                  className={ui.className("masters-3301", "sub")}
                                  data-native-key="masters-3301"
                                >
                                  {ui.text(
                                    "masters-3302",
                                    "Cupola melting → gas-fired crucible / rotary furnace",
                                  )}
                                </span>
                              </td>
                              {ui.text("masters-3303", "\n  ")}
                              <td
                                className={ui.className("masters-3304", "mono")}
                                data-native-key="masters-3304"
                              >
                                {ui.text("masters-3305", "kg")}
                              </td>
                              {ui.text("masters-3306", "\n  ")}
                              <td
                                className={ui.className("masters-3307", "r mono")}
                                data-native-key="masters-3307"
                              >
                                {ui.text("masters-3308", "6,500")}
                              </td>
                              {ui.text("masters-3309", "\n  ")}
                              <td
                                className={ui.className("masters-3310", "r mono")}
                                data-native-key="masters-3310"
                              >
                                {ui.text("masters-3311", "—")}
                              </td>
                              {ui.text("masters-3312", "\n  ")}
                              <td
                                className={ui.className("masters-3313", "r mono")}
                                data-native-key="masters-3313"
                              >
                                {ui.text("masters-3314", "60 %")}
                              </td>
                              {ui.text("masters-3315", "\n  ")}
                              <td
                                className={ui.className("masters-3316", "r mono")}
                                data-native-key="masters-3316"
                              >
                                <b data-native-key="masters-3317">{ui.text("masters-3318", "0.363")}</b>
                              </td>
                              {ui.text("masters-3319", "\n  ")}
                              <td
                                className={ui.className("masters-3320", "r mono")}
                                data-native-key="masters-3320"
                              >
                                {ui.text("masters-3321", "₹35.00")}
                              </td>
                              {ui.text("masters-3322", "\n  ")}
                              <td
                                className={ui.className("masters-3323", "r mono")}
                                data-native-key="masters-3323"
                              >
                                {ui.text("masters-3324", "₹0.50")}
                              </td>
                              {ui.text("masters-3325", "\n  ")}
                              <td
                                className={ui.className("masters-3326", "r mono")}
                                data-native-key="masters-3326"
                              >
                                {ui.text("masters-3327", "2.910")}
                              </td>
                              {ui.text("masters-3328", "\n  ")}
                              <td data-native-key="masters-3329">
                                <span
                                  className={ui.className("masters-3330", "pill cold")}
                                  data-native-key="masters-3330"
                                >
                                  {ui.text("masters-3331", "derived")}
                                </span>
                              </td>
                              {ui.text("masters-3332", "\n")}
                            </tr>
                          )}
                          {ui.visible("masters-3333") && (
                            <tr
                              data-native-key="masters-3333"
                              onClick={(event) => ui.activate("masters-3333", event)}
                            >
                              {ui.text("masters-3334", "\n  ")}
                              <td
                                className={ui.className("masters-3335", "nowrap")}
                                data-native-key="masters-3335"
                              >
                                <span
                                  className={ui.className("masters-3336", "pill warm")}
                                  data-native-key="masters-3336"
                                >
                                  {ui.text("masters-3337", "Solid")}
                                </span>
                              </td>
                              {ui.text("masters-3338", "\n  ")}
                              <td data-native-key="masters-3339">
                                <b data-native-key="masters-3340">{ui.text("masters-3341", "Firewood")}</b>
                                <span
                                  className={ui.className("masters-3342", "sub")}
                                  data-native-key="masters-3342"
                                >
                                  {ui.text(
                                    "masters-3343",
                                    "Small boilers, bakeries, brick kilns, crematoria, hotels",
                                  )}
                                </span>
                              </td>
                              {ui.text("masters-3344", "\n  ")}
                              <td
                                className={ui.className("masters-3345", "mono")}
                                data-native-key="masters-3345"
                              >
                                {ui.text("masters-3346", "kg")}
                              </td>
                              {ui.text("masters-3347", "\n  ")}
                              <td
                                className={ui.className("masters-3348", "r mono")}
                                data-native-key="masters-3348"
                              >
                                {ui.text("masters-3349", "3,000")}
                              </td>
                              {ui.text("masters-3350", "\n  ")}
                              <td
                                className={ui.className("masters-3351", "r mono")}
                                data-native-key="masters-3351"
                              >
                                {ui.text("masters-3352", "—")}
                              </td>
                              {ui.text("masters-3353", "\n  ")}
                              <td
                                className={ui.className("masters-3354", "r mono")}
                                data-native-key="masters-3354"
                              >
                                {ui.text("masters-3355", "55 %")}
                              </td>
                              {ui.text("masters-3356", "\n  ")}
                              <td
                                className={ui.className("masters-3357", "r mono")}
                                data-native-key="masters-3357"
                              >
                                <b data-native-key="masters-3358">{ui.text("masters-3359", "0.154")}</b>
                              </td>
                              {ui.text("masters-3360", "\n  ")}
                              <td
                                className={ui.className("masters-3361", "r mono")}
                                data-native-key="masters-3361"
                              >
                                {ui.text("masters-3362", "₹6.00")}
                              </td>
                              {ui.text("masters-3363", "\n  ")}
                              <td
                                className={ui.className("masters-3364", "r mono")}
                                data-native-key="masters-3364"
                              >
                                {ui.text("masters-3365", "₹0.50")}
                              </td>
                              {ui.text("masters-3366", "\n  ")}
                              <td
                                className={ui.className("masters-3367", "r mono")}
                                data-native-key="masters-3367"
                              >
                                <span
                                  className={ui.className("masters-3368", "muted")}
                                  data-native-key="masters-3368"
                                >
                                  {ui.text("masters-3369", "biogenic")}
                                </span>
                              </td>
                              {ui.text("masters-3370", "\n  ")}
                              <td data-native-key="masters-3371">
                                <span
                                  className={ui.className("masters-3372", "pill cold")}
                                  data-native-key="masters-3372"
                                >
                                  {ui.text("masters-3373", "derived")}
                                </span>
                              </td>
                              {ui.text("masters-3374", "\n")}
                            </tr>
                          )}
                          {ui.visible("masters-3375") && (
                            <tr
                              data-native-key="masters-3375"
                              onClick={(event) => ui.activate("masters-3375", event)}
                            >
                              {ui.text("masters-3376", "\n  ")}
                              <td
                                className={ui.className("masters-3377", "nowrap")}
                                data-native-key="masters-3377"
                              >
                                <span
                                  className={ui.className("masters-3378", "pill warm")}
                                  data-native-key="masters-3378"
                                >
                                  {ui.text("masters-3379", "Solid")}
                                </span>
                              </td>
                              {ui.text("masters-3380", "\n  ")}
                              <td data-native-key="masters-3381">
                                <b data-native-key="masters-3382">
                                  {ui.text("masters-3383", "Biomass briquettes / pellets")}
                                </b>
                                <span
                                  className={ui.className("masters-3384", "sub")}
                                  data-native-key="masters-3384"
                                >
                                  {ui.text("masters-3385", "Boilers, TFH, dryers")}
                                </span>
                              </td>
                              {ui.text("masters-3386", "\n  ")}
                              <td
                                className={ui.className("masters-3387", "mono")}
                                data-native-key="masters-3387"
                              >
                                {ui.text("masters-3388", "kg")}
                              </td>
                              {ui.text("masters-3389", "\n  ")}
                              <td
                                className={ui.className("masters-3390", "r mono")}
                                data-native-key="masters-3390"
                              >
                                {ui.text("masters-3391", "3,800")}
                              </td>
                              {ui.text("masters-3392", "\n  ")}
                              <td
                                className={ui.className("masters-3393", "r mono")}
                                data-native-key="masters-3393"
                              >
                                {ui.text("masters-3394", "—")}
                              </td>
                              {ui.text("masters-3395", "\n  ")}
                              <td
                                className={ui.className("masters-3396", "r mono")}
                                data-native-key="masters-3396"
                              >
                                {ui.text("masters-3397", "65 %")}
                              </td>
                              {ui.text("masters-3398", "\n  ")}
                              <td
                                className={ui.className("masters-3399", "r mono")}
                                data-native-key="masters-3399"
                              >
                                <b data-native-key="masters-3400">{ui.text("masters-3401", "0.230")}</b>
                              </td>
                              {ui.text("masters-3402", "\n  ")}
                              <td
                                className={ui.className("masters-3403", "r mono")}
                                data-native-key="masters-3403"
                              >
                                {ui.text("masters-3404", "₹8.00")}
                              </td>
                              {ui.text("masters-3405", "\n  ")}
                              <td
                                className={ui.className("masters-3406", "r mono")}
                                data-native-key="masters-3406"
                              >
                                {ui.text("masters-3407", "₹0.50")}
                              </td>
                              {ui.text("masters-3408", "\n  ")}
                              <td
                                className={ui.className("masters-3409", "r mono")}
                                data-native-key="masters-3409"
                              >
                                <span
                                  className={ui.className("masters-3410", "muted")}
                                  data-native-key="masters-3410"
                                >
                                  {ui.text("masters-3411", "biogenic")}
                                </span>
                              </td>
                              {ui.text("masters-3412", "\n  ")}
                              <td data-native-key="masters-3413">
                                <span
                                  className={ui.className("masters-3414", "pill cold")}
                                  data-native-key="masters-3414"
                                >
                                  {ui.text("masters-3415", "derived")}
                                </span>
                              </td>
                              {ui.text("masters-3416", "\n")}
                            </tr>
                          )}
                          {ui.visible("masters-3417") && (
                            <tr
                              data-native-key="masters-3417"
                              onClick={(event) => ui.activate("masters-3417", event)}
                            >
                              {ui.text("masters-3418", "\n  ")}
                              <td
                                className={ui.className("masters-3419", "nowrap")}
                                data-native-key="masters-3419"
                              >
                                <span
                                  className={ui.className("masters-3420", "pill warm")}
                                  data-native-key="masters-3420"
                                >
                                  {ui.text("masters-3421", "Solid")}
                                </span>
                              </td>
                              {ui.text("masters-3422", "\n  ")}
                              <td data-native-key="masters-3423">
                                <b data-native-key="masters-3424">{ui.text("masters-3425", "Rice husk")}</b>
                                <span
                                  className={ui.className("masters-3426", "sub")}
                                  data-native-key="masters-3426"
                                >
                                  {ui.text("masters-3427", "Rice-mill parboiling boilers, dryers")}
                                </span>
                              </td>
                              {ui.text("masters-3428", "\n  ")}
                              <td
                                className={ui.className("masters-3429", "mono")}
                                data-native-key="masters-3429"
                              >
                                {ui.text("masters-3430", "kg")}
                              </td>
                              {ui.text("masters-3431", "\n  ")}
                              <td
                                className={ui.className("masters-3432", "r mono")}
                                data-native-key="masters-3432"
                              >
                                {ui.text("masters-3433", "3,200")}
                              </td>
                              {ui.text("masters-3434", "\n  ")}
                              <td
                                className={ui.className("masters-3435", "r mono")}
                                data-native-key="masters-3435"
                              >
                                {ui.text("masters-3436", "—")}
                              </td>
                              {ui.text("masters-3437", "\n  ")}
                              <td
                                className={ui.className("masters-3438", "r mono")}
                                data-native-key="masters-3438"
                              >
                                {ui.text("masters-3439", "60 %")}
                              </td>
                              {ui.text("masters-3440", "\n  ")}
                              <td
                                className={ui.className("masters-3441", "r mono")}
                                data-native-key="masters-3441"
                              >
                                <b data-native-key="masters-3442">{ui.text("masters-3443", "0.179")}</b>
                              </td>
                              {ui.text("masters-3444", "\n  ")}
                              <td
                                className={ui.className("masters-3445", "r mono")}
                                data-native-key="masters-3445"
                              >
                                {ui.text("masters-3446", "₹4.00")}
                              </td>
                              {ui.text("masters-3447", "\n  ")}
                              <td
                                className={ui.className("masters-3448", "r mono")}
                                data-native-key="masters-3448"
                              >
                                {ui.text("masters-3449", "₹0.50")}
                              </td>
                              {ui.text("masters-3450", "\n  ")}
                              <td
                                className={ui.className("masters-3451", "r mono")}
                                data-native-key="masters-3451"
                              >
                                <span
                                  className={ui.className("masters-3452", "muted")}
                                  data-native-key="masters-3452"
                                >
                                  {ui.text("masters-3453", "biogenic")}
                                </span>
                              </td>
                              {ui.text("masters-3454", "\n  ")}
                              <td data-native-key="masters-3455">
                                <span
                                  className={ui.className("masters-3456", "pill cold")}
                                  data-native-key="masters-3456"
                                >
                                  {ui.text("masters-3457", "derived")}
                                </span>
                              </td>
                              {ui.text("masters-3458", "\n")}
                            </tr>
                          )}
                          {ui.visible("masters-3459") && (
                            <tr
                              data-native-key="masters-3459"
                              onClick={(event) => ui.activate("masters-3459", event)}
                            >
                              {ui.text("masters-3460", "\n  ")}
                              <td
                                className={ui.className("masters-3461", "nowrap")}
                                data-native-key="masters-3461"
                              >
                                <span
                                  className={ui.className("masters-3462", "pill warm")}
                                  data-native-key="masters-3462"
                                >
                                  {ui.text("masters-3463", "Solid")}
                                </span>
                              </td>
                              {ui.text("masters-3464", "\n  ")}
                              <td data-native-key="masters-3465">
                                <b data-native-key="masters-3466">{ui.text("masters-3467", "Bagasse")}</b>
                                <span
                                  className={ui.className("masters-3468", "sub")}
                                  data-native-key="masters-3468"
                                >
                                  {ui.text("masters-3469", "Sugar / jaggery boilers")}
                                </span>
                              </td>
                              {ui.text("masters-3470", "\n  ")}
                              <td
                                className={ui.className("masters-3471", "mono")}
                                data-native-key="masters-3471"
                              >
                                {ui.text("masters-3472", "kg")}
                              </td>
                              {ui.text("masters-3473", "\n  ")}
                              <td
                                className={ui.className("masters-3474", "r mono")}
                                data-native-key="masters-3474"
                              >
                                {ui.text("masters-3475", "2,200")}
                              </td>
                              {ui.text("masters-3476", "\n  ")}
                              <td
                                className={ui.className("masters-3477", "r mono")}
                                data-native-key="masters-3477"
                              >
                                {ui.text("masters-3478", "—")}
                              </td>
                              {ui.text("masters-3479", "\n  ")}
                              <td
                                className={ui.className("masters-3480", "r mono")}
                                data-native-key="masters-3480"
                              >
                                {ui.text("masters-3481", "60 %")}
                              </td>
                              {ui.text("masters-3482", "\n  ")}
                              <td
                                className={ui.className("masters-3483", "r mono")}
                                data-native-key="masters-3483"
                              >
                                <b data-native-key="masters-3484">{ui.text("masters-3485", "0.123")}</b>
                              </td>
                              {ui.text("masters-3486", "\n  ")}
                              <td
                                className={ui.className("masters-3487", "r mono")}
                                data-native-key="masters-3487"
                              >
                                {ui.text("masters-3488", "₹2.50")}
                              </td>
                              {ui.text("masters-3489", "\n  ")}
                              <td
                                className={ui.className("masters-3490", "r mono")}
                                data-native-key="masters-3490"
                              >
                                {ui.text("masters-3491", "₹0.50")}
                              </td>
                              {ui.text("masters-3492", "\n  ")}
                              <td
                                className={ui.className("masters-3493", "r mono")}
                                data-native-key="masters-3493"
                              >
                                <span
                                  className={ui.className("masters-3494", "muted")}
                                  data-native-key="masters-3494"
                                >
                                  {ui.text("masters-3495", "biogenic")}
                                </span>
                              </td>
                              {ui.text("masters-3496", "\n  ")}
                              <td data-native-key="masters-3497">
                                <span
                                  className={ui.className("masters-3498", "pill cold")}
                                  data-native-key="masters-3498"
                                >
                                  {ui.text("masters-3499", "derived")}
                                </span>
                              </td>
                              {ui.text("masters-3500", "\n")}
                            </tr>
                          )}
                          {ui.visible("masters-3501") && (
                            <tr
                              data-native-key="masters-3501"
                              onClick={(event) => ui.activate("masters-3501", event)}
                            >
                              {ui.text("masters-3502", "\n  ")}
                              <td
                                className={ui.className("masters-3503", "nowrap")}
                                data-native-key="masters-3503"
                              >
                                <span
                                  className={ui.className("masters-3504", "pill warm")}
                                  data-native-key="masters-3504"
                                >
                                  {ui.text("masters-3505", "Solid")}
                                </span>
                              </td>
                              {ui.text("masters-3506", "\n  ")}
                              <td data-native-key="masters-3507">
                                <b data-native-key="masters-3508">
                                  {ui.text("masters-3509", "Saw dust / wood chips")}
                                </b>
                                <span
                                  className={ui.className("masters-3510", "sub")}
                                  data-native-key="masters-3510"
                                >
                                  {ui.text("masters-3511", "Plywood / timber kilns, boilers")}
                                </span>
                              </td>
                              {ui.text("masters-3512", "\n  ")}
                              <td
                                className={ui.className("masters-3513", "mono")}
                                data-native-key="masters-3513"
                              >
                                {ui.text("masters-3514", "kg")}
                              </td>
                              {ui.text("masters-3515", "\n  ")}
                              <td
                                className={ui.className("masters-3516", "r mono")}
                                data-native-key="masters-3516"
                              >
                                {ui.text("masters-3517", "3,000")}
                              </td>
                              {ui.text("masters-3518", "\n  ")}
                              <td
                                className={ui.className("masters-3519", "r mono")}
                                data-native-key="masters-3519"
                              >
                                {ui.text("masters-3520", "—")}
                              </td>
                              {ui.text("masters-3521", "\n  ")}
                              <td
                                className={ui.className("masters-3522", "r mono")}
                                data-native-key="masters-3522"
                              >
                                {ui.text("masters-3523", "60 %")}
                              </td>
                              {ui.text("masters-3524", "\n  ")}
                              <td
                                className={ui.className("masters-3525", "r mono")}
                                data-native-key="masters-3525"
                              >
                                <b data-native-key="masters-3526">{ui.text("masters-3527", "0.168")}</b>
                              </td>
                              {ui.text("masters-3528", "\n  ")}
                              <td
                                className={ui.className("masters-3529", "r mono")}
                                data-native-key="masters-3529"
                              >
                                {ui.text("masters-3530", "₹4.00")}
                              </td>
                              {ui.text("masters-3531", "\n  ")}
                              <td
                                className={ui.className("masters-3532", "r mono")}
                                data-native-key="masters-3532"
                              >
                                {ui.text("masters-3533", "₹0.50")}
                              </td>
                              {ui.text("masters-3534", "\n  ")}
                              <td
                                className={ui.className("masters-3535", "r mono")}
                                data-native-key="masters-3535"
                              >
                                <span
                                  className={ui.className("masters-3536", "muted")}
                                  data-native-key="masters-3536"
                                >
                                  {ui.text("masters-3537", "biogenic")}
                                </span>
                              </td>
                              {ui.text("masters-3538", "\n  ")}
                              <td data-native-key="masters-3539">
                                <span
                                  className={ui.className("masters-3540", "pill cold")}
                                  data-native-key="masters-3540"
                                >
                                  {ui.text("masters-3541", "derived")}
                                </span>
                              </td>
                              {ui.text("masters-3542", "\n")}
                            </tr>
                          )}
                          {ui.visible("masters-3543") && (
                            <tr
                              data-native-key="masters-3543"
                              onClick={(event) => ui.activate("masters-3543", event)}
                            >
                              {ui.text("masters-3544", "\n  ")}
                              <td
                                className={ui.className("masters-3545", "nowrap")}
                                data-native-key="masters-3545"
                              >
                                <span
                                  className={ui.className("masters-3546", "pill warm")}
                                  data-native-key="masters-3546"
                                >
                                  {ui.text("masters-3547", "Solid")}
                                </span>
                              </td>
                              {ui.text("masters-3548", "\n  ")}
                              <td data-native-key="masters-3549">
                                <b data-native-key="masters-3550">
                                  {ui.text("masters-3551", "Groundnut / coconut shell")}
                                </b>
                                <span
                                  className={ui.className("masters-3552", "sub")}
                                  data-native-key="masters-3552"
                                >
                                  {ui.text("masters-3553", "Boilers, dryers in agro belts")}
                                </span>
                              </td>
                              {ui.text("masters-3554", "\n  ")}
                              <td
                                className={ui.className("masters-3555", "mono")}
                                data-native-key="masters-3555"
                              >
                                {ui.text("masters-3556", "kg")}
                              </td>
                              {ui.text("masters-3557", "\n  ")}
                              <td
                                className={ui.className("masters-3558", "r mono")}
                                data-native-key="masters-3558"
                              >
                                {ui.text("masters-3559", "4,000")}
                              </td>
                              {ui.text("masters-3560", "\n  ")}
                              <td
                                className={ui.className("masters-3561", "r mono")}
                                data-native-key="masters-3561"
                              >
                                {ui.text("masters-3562", "—")}
                              </td>
                              {ui.text("masters-3563", "\n  ")}
                              <td
                                className={ui.className("masters-3564", "r mono")}
                                data-native-key="masters-3564"
                              >
                                {ui.text("masters-3565", "60 %")}
                              </td>
                              {ui.text("masters-3566", "\n  ")}
                              <td
                                className={ui.className("masters-3567", "r mono")}
                                data-native-key="masters-3567"
                              >
                                <b data-native-key="masters-3568">{ui.text("masters-3569", "0.224")}</b>
                              </td>
                              {ui.text("masters-3570", "\n  ")}
                              <td
                                className={ui.className("masters-3571", "r mono")}
                                data-native-key="masters-3571"
                              >
                                {ui.text("masters-3572", "₹6.00")}
                              </td>
                              {ui.text("masters-3573", "\n  ")}
                              <td
                                className={ui.className("masters-3574", "r mono")}
                                data-native-key="masters-3574"
                              >
                                {ui.text("masters-3575", "₹0.50")}
                              </td>
                              {ui.text("masters-3576", "\n  ")}
                              <td
                                className={ui.className("masters-3577", "r mono")}
                                data-native-key="masters-3577"
                              >
                                <span
                                  className={ui.className("masters-3578", "muted")}
                                  data-native-key="masters-3578"
                                >
                                  {ui.text("masters-3579", "biogenic")}
                                </span>
                              </td>
                              {ui.text("masters-3580", "\n  ")}
                              <td data-native-key="masters-3581">
                                <span
                                  className={ui.className("masters-3582", "pill cold")}
                                  data-native-key="masters-3582"
                                >
                                  {ui.text("masters-3583", "derived")}
                                </span>
                              </td>
                              {ui.text("masters-3584", "\n")}
                            </tr>
                          )}
                          {ui.visible("masters-3585") && (
                            <tr
                              data-native-key="masters-3585"
                              onClick={(event) => ui.activate("masters-3585", event)}
                            >
                              {ui.text("masters-3586", "\n  ")}
                              <td
                                className={ui.className("masters-3587", "nowrap")}
                                data-native-key="masters-3587"
                              >
                                <span
                                  className={ui.className("masters-3588", "pill warm")}
                                  data-native-key="masters-3588"
                                >
                                  {ui.text("masters-3589", "Solid")}
                                </span>
                              </td>
                              {ui.text("masters-3590", "\n  ")}
                              <td data-native-key="masters-3591">
                                <b data-native-key="masters-3592">
                                  {ui.text("masters-3593", "Agro-waste (mustard husk, cotton stalk)")}
                                </b>
                                <span
                                  className={ui.className("masters-3594", "sub")}
                                  data-native-key="masters-3594"
                                >
                                  {ui.text("masters-3595", "Seasonal supply; boilers, brick kilns")}
                                </span>
                              </td>
                              {ui.text("masters-3596", "\n  ")}
                              <td
                                className={ui.className("masters-3597", "mono")}
                                data-native-key="masters-3597"
                              >
                                {ui.text("masters-3598", "kg")}
                              </td>
                              {ui.text("masters-3599", "\n  ")}
                              <td
                                className={ui.className("masters-3600", "r mono")}
                                data-native-key="masters-3600"
                              >
                                {ui.text("masters-3601", "3,500")}
                              </td>
                              {ui.text("masters-3602", "\n  ")}
                              <td
                                className={ui.className("masters-3603", "r mono")}
                                data-native-key="masters-3603"
                              >
                                {ui.text("masters-3604", "—")}
                              </td>
                              {ui.text("masters-3605", "\n  ")}
                              <td
                                className={ui.className("masters-3606", "r mono")}
                                data-native-key="masters-3606"
                              >
                                {ui.text("masters-3607", "60 %")}
                              </td>
                              {ui.text("masters-3608", "\n  ")}
                              <td
                                className={ui.className("masters-3609", "r mono")}
                                data-native-key="masters-3609"
                              >
                                <b data-native-key="masters-3610">{ui.text("masters-3611", "0.196")}</b>
                              </td>
                              {ui.text("masters-3612", "\n  ")}
                              <td
                                className={ui.className("masters-3613", "r mono")}
                                data-native-key="masters-3613"
                              >
                                {ui.text("masters-3614", "₹3.50")}
                              </td>
                              {ui.text("masters-3615", "\n  ")}
                              <td
                                className={ui.className("masters-3616", "r mono")}
                                data-native-key="masters-3616"
                              >
                                {ui.text("masters-3617", "₹0.50")}
                              </td>
                              {ui.text("masters-3618", "\n  ")}
                              <td
                                className={ui.className("masters-3619", "r mono")}
                                data-native-key="masters-3619"
                              >
                                <span
                                  className={ui.className("masters-3620", "muted")}
                                  data-native-key="masters-3620"
                                >
                                  {ui.text("masters-3621", "biogenic")}
                                </span>
                              </td>
                              {ui.text("masters-3622", "\n  ")}
                              <td data-native-key="masters-3623">
                                <span
                                  className={ui.className("masters-3624", "pill cold")}
                                  data-native-key="masters-3624"
                                >
                                  {ui.text("masters-3625", "derived")}
                                </span>
                              </td>
                              {ui.text("masters-3626", "\n")}
                            </tr>
                          )}
                          {ui.visible("masters-3627") && (
                            <tr
                              data-native-key="masters-3627"
                              onClick={(event) => ui.activate("masters-3627", event)}
                            >
                              {ui.text("masters-3628", "\n  ")}
                              <td
                                className={ui.className("masters-3629", "nowrap")}
                                data-native-key="masters-3629"
                              >
                                <span
                                  className={ui.className("masters-3630", "pill warm")}
                                  data-native-key="masters-3630"
                                >
                                  {ui.text("masters-3631", "Solid")}
                                </span>
                              </td>
                              {ui.text("masters-3632", "\n  ")}
                              <td data-native-key="masters-3633">
                                <b data-native-key="masters-3634">{ui.text("masters-3635", "Charcoal")}</b>
                                <span
                                  className={ui.className("masters-3636", "sub")}
                                  data-native-key="masters-3636"
                                >
                                  {ui.text("masters-3637", "Forging, tandoors, small foundries")}
                                </span>
                              </td>
                              {ui.text("masters-3638", "\n  ")}
                              <td
                                className={ui.className("masters-3639", "mono")}
                                data-native-key="masters-3639"
                              >
                                {ui.text("masters-3640", "kg")}
                              </td>
                              {ui.text("masters-3641", "\n  ")}
                              <td
                                className={ui.className("masters-3642", "r mono")}
                                data-native-key="masters-3642"
                              >
                                {ui.text("masters-3643", "6,500")}
                              </td>
                              {ui.text("masters-3644", "\n  ")}
                              <td
                                className={ui.className("masters-3645", "r mono")}
                                data-native-key="masters-3645"
                              >
                                {ui.text("masters-3646", "—")}
                              </td>
                              {ui.text("masters-3647", "\n  ")}
                              <td
                                className={ui.className("masters-3648", "r mono")}
                                data-native-key="masters-3648"
                              >
                                {ui.text("masters-3649", "60 %")}
                              </td>
                              {ui.text("masters-3650", "\n  ")}
                              <td
                                className={ui.className("masters-3651", "r mono")}
                                data-native-key="masters-3651"
                              >
                                <b data-native-key="masters-3652">{ui.text("masters-3653", "0.363")}</b>
                              </td>
                              {ui.text("masters-3654", "\n  ")}
                              <td
                                className={ui.className("masters-3655", "r mono")}
                                data-native-key="masters-3655"
                              >
                                {ui.text("masters-3656", "₹30.00")}
                              </td>
                              {ui.text("masters-3657", "\n  ")}
                              <td
                                className={ui.className("masters-3658", "r mono")}
                                data-native-key="masters-3658"
                              >
                                {ui.text("masters-3659", "₹0.50")}
                              </td>
                              {ui.text("masters-3660", "\n  ")}
                              <td
                                className={ui.className("masters-3661", "r mono")}
                                data-native-key="masters-3661"
                              >
                                <span
                                  className={ui.className("masters-3662", "muted")}
                                  data-native-key="masters-3662"
                                >
                                  {ui.text("masters-3663", "biogenic")}
                                </span>
                              </td>
                              {ui.text("masters-3664", "\n  ")}
                              <td data-native-key="masters-3665">
                                <span
                                  className={ui.className("masters-3666", "pill cold")}
                                  data-native-key="masters-3666"
                                >
                                  {ui.text("masters-3667", "derived")}
                                </span>
                              </td>
                              {ui.text("masters-3668", "\n")}
                            </tr>
                          )}
                          {ui.visible("masters-3669") && (
                            <tr
                              data-native-key="masters-3669"
                              onClick={(event) => ui.activate("masters-3669", event)}
                            >
                              {ui.text("masters-3670", "\n  ")}
                              <td
                                className={ui.className("masters-3671", "nowrap")}
                                data-native-key="masters-3671"
                              >
                                <span
                                  className={ui.className("masters-3672", "pill warm")}
                                  data-native-key="masters-3672"
                                >
                                  {ui.text("masters-3673", "Solid")}
                                </span>
                              </td>
                              {ui.text("masters-3674", "\n  ")}
                              <td data-native-key="masters-3675">
                                <b data-native-key="masters-3676">
                                  {ui.text("masters-3677", "Cow-dung cake")}
                                </b>
                                <span
                                  className={ui.className("masters-3678", "sub")}
                                  data-native-key="masters-3678"
                                >
                                  {ui.text("masters-3679", "Rural kilns, crematoria")}
                                </span>
                              </td>
                              {ui.text("masters-3680", "\n  ")}
                              <td
                                className={ui.className("masters-3681", "mono")}
                                data-native-key="masters-3681"
                              >
                                {ui.text("masters-3682", "kg")}
                              </td>
                              {ui.text("masters-3683", "\n  ")}
                              <td
                                className={ui.className("masters-3684", "r mono")}
                                data-native-key="masters-3684"
                              >
                                {ui.text("masters-3685", "2,000")}
                              </td>
                              {ui.text("masters-3686", "\n  ")}
                              <td
                                className={ui.className("masters-3687", "r mono")}
                                data-native-key="masters-3687"
                              >
                                {ui.text("masters-3688", "—")}
                              </td>
                              {ui.text("masters-3689", "\n  ")}
                              <td
                                className={ui.className("masters-3690", "r mono")}
                                data-native-key="masters-3690"
                              >
                                {ui.text("masters-3691", "50 %")}
                              </td>
                              {ui.text("masters-3692", "\n  ")}
                              <td
                                className={ui.className("masters-3693", "r mono")}
                                data-native-key="masters-3693"
                              >
                                <b data-native-key="masters-3694">{ui.text("masters-3695", "0.093")}</b>
                              </td>
                              {ui.text("masters-3696", "\n  ")}
                              <td
                                className={ui.className("masters-3697", "r mono")}
                                data-native-key="masters-3697"
                              >
                                {ui.text("masters-3698", "₹3.00")}
                              </td>
                              {ui.text("masters-3699", "\n  ")}
                              <td
                                className={ui.className("masters-3700", "r mono")}
                                data-native-key="masters-3700"
                              >
                                {ui.text("masters-3701", "₹0.50")}
                              </td>
                              {ui.text("masters-3702", "\n  ")}
                              <td
                                className={ui.className("masters-3703", "r mono")}
                                data-native-key="masters-3703"
                              >
                                <span
                                  className={ui.className("masters-3704", "muted")}
                                  data-native-key="masters-3704"
                                >
                                  {ui.text("masters-3705", "biogenic")}
                                </span>
                              </td>
                              {ui.text("masters-3706", "\n  ")}
                              <td data-native-key="masters-3707">
                                <span
                                  className={ui.className("masters-3708", "pill cold")}
                                  data-native-key="masters-3708"
                                >
                                  {ui.text("masters-3709", "derived")}
                                </span>
                              </td>
                              {ui.text("masters-3710", "\n")}
                            </tr>
                          )}
                          {ui.visible("masters-3711") && (
                            <tr
                              data-native-key="masters-3711"
                              onClick={(event) => ui.activate("masters-3711", event)}
                            >
                              {ui.text("masters-3712", "\n  ")}
                              <td
                                className={ui.className("masters-3713", "nowrap")}
                                data-native-key="masters-3713"
                              >
                                <span
                                  className={ui.className("masters-3714", "pill warm")}
                                  data-native-key="masters-3714"
                                >
                                  {ui.text("masters-3715", "Solid")}
                                </span>
                              </td>
                              {ui.text("masters-3716", "\n  ")}
                              <td data-native-key="masters-3717">
                                <b data-native-key="masters-3718">
                                  {ui.text("masters-3719", "RDF / MSW pellets")}
                                </b>
                                <span
                                  className={ui.className("masters-3720", "sub")}
                                  data-native-key="masters-3720"
                                >
                                  {ui.text("masters-3721", "Cement kilns, incinerators")}
                                </span>
                              </td>
                              {ui.text("masters-3722", "\n  ")}
                              <td
                                className={ui.className("masters-3723", "mono")}
                                data-native-key="masters-3723"
                              >
                                {ui.text("masters-3724", "kg")}
                              </td>
                              {ui.text("masters-3725", "\n  ")}
                              <td
                                className={ui.className("masters-3726", "r mono")}
                                data-native-key="masters-3726"
                              >
                                {ui.text("masters-3727", "3,000")}
                              </td>
                              {ui.text("masters-3728", "\n  ")}
                              <td
                                className={ui.className("masters-3729", "r mono")}
                                data-native-key="masters-3729"
                              >
                                {ui.text("masters-3730", "—")}
                              </td>
                              {ui.text("masters-3731", "\n  ")}
                              <td
                                className={ui.className("masters-3732", "r mono")}
                                data-native-key="masters-3732"
                              >
                                {ui.text("masters-3733", "60 %")}
                              </td>
                              {ui.text("masters-3734", "\n  ")}
                              <td
                                className={ui.className("masters-3735", "r mono")}
                                data-native-key="masters-3735"
                              >
                                <b data-native-key="masters-3736">{ui.text("masters-3737", "0.168")}</b>
                              </td>
                              {ui.text("masters-3738", "\n  ")}
                              <td
                                className={ui.className("masters-3739", "r mono")}
                                data-native-key="masters-3739"
                              >
                                {ui.text("masters-3740", "₹2.00")}
                              </td>
                              {ui.text("masters-3741", "\n  ")}
                              <td
                                className={ui.className("masters-3742", "r mono")}
                                data-native-key="masters-3742"
                              >
                                {ui.text("masters-3743", "₹1.00")}
                              </td>
                              {ui.text("masters-3744", "\n  ")}
                              <td
                                className={ui.className("masters-3745", "r mono")}
                                data-native-key="masters-3745"
                              >
                                {ui.text("masters-3746", "0.900")}
                              </td>
                              {ui.text("masters-3747", "\n  ")}
                              <td data-native-key="masters-3748">
                                <span
                                  className={ui.className("masters-3749", "pill cold")}
                                  data-native-key="masters-3749"
                                >
                                  {ui.text("masters-3750", "derived")}
                                </span>
                              </td>
                              {ui.text("masters-3751", "\n")}
                            </tr>
                          )}
                          {ui.visible("masters-3752") && (
                            <tr
                              data-native-key="masters-3752"
                              onClick={(event) => ui.activate("masters-3752", event)}
                            >
                              {ui.text("masters-3753", "\n  ")}
                              <td
                                className={ui.className("masters-3754", "nowrap")}
                                data-native-key="masters-3754"
                              >
                                <span
                                  className={ui.className("masters-3755", "pill hot")}
                                  data-native-key="masters-3755"
                                >
                                  {ui.text("masters-3756", "Electric")}
                                </span>
                              </td>
                              {ui.text("masters-3757", "\n  ")}
                              <td data-native-key="masters-3758">
                                <b data-native-key="masters-3759">
                                  {ui.text("masters-3760", "Electricity (resistance / induction heating)")}
                                </b>
                                <span
                                  className={ui.className("masters-3761", "sub")}
                                  data-native-key="masters-3761"
                                >
                                  {ui.text(
                                    "masters-3762",
                                    "Electric ovens, dryers, boilers, holding furnaces → gas burners where tariff is high",
                                  )}
                                </span>
                              </td>
                              {ui.text("masters-3763", "\n  ")}
                              <td
                                className={ui.className("masters-3764", "mono")}
                                data-native-key="masters-3764"
                              >
                                {ui.text("masters-3765", "kWh")}
                              </td>
                              {ui.text("masters-3766", "\n  ")}
                              <td
                                className={ui.className("masters-3767", "r mono")}
                                data-native-key="masters-3767"
                              >
                                {ui.text("masters-3768", "860")}
                              </td>
                              {ui.text("masters-3769", "\n  ")}
                              <td
                                className={ui.className("masters-3770", "r mono")}
                                data-native-key="masters-3770"
                              >
                                {ui.text("masters-3771", "—")}
                              </td>
                              {ui.text("masters-3772", "\n  ")}
                              <td
                                className={ui.className("masters-3773", "r mono")}
                                data-native-key="masters-3773"
                              >
                                {ui.text("masters-3774", "95 %")}
                              </td>
                              {ui.text("masters-3775", "\n  ")}
                              <td
                                className={ui.className("masters-3776", "r mono")}
                                data-native-key="masters-3776"
                              >
                                <b data-native-key="masters-3777">{ui.text("masters-3778", "0.076")}</b>
                              </td>
                              {ui.text("masters-3779", "\n  ")}
                              <td
                                className={ui.className("masters-3780", "r mono")}
                                data-native-key="masters-3780"
                              >
                                {ui.text("masters-3781", "₹8.50")}
                              </td>
                              {ui.text("masters-3782", "\n  ")}
                              <td
                                className={ui.className("masters-3783", "r mono")}
                                data-native-key="masters-3783"
                              >
                                {ui.text("masters-3784", "₹0.00")}
                              </td>
                              {ui.text("masters-3785", "\n  ")}
                              <td
                                className={ui.className("masters-3786", "r mono")}
                                data-native-key="masters-3786"
                              >
                                {ui.text("masters-3787", "0.716")}
                              </td>
                              {ui.text("masters-3788", "\n  ")}
                              <td data-native-key="masters-3789">
                                <span
                                  className={ui.className("masters-3790", "pill cold")}
                                  data-native-key="masters-3790"
                                >
                                  {ui.text("masters-3791", "derived")}
                                </span>
                              </td>
                              {ui.text("masters-3792", "\n")}
                            </tr>
                          )}
                          {ui.visible("masters-3793") && (
                            <tr
                              data-native-key="masters-3793"
                              onClick={(event) => ui.activate("masters-3793", event)}
                            >
                              {ui.text("masters-3794", "\n  ")}
                              <td
                                className={ui.className("masters-3795", "nowrap")}
                                data-native-key="masters-3795"
                              >
                                <span
                                  className={ui.className("masters-3796", "pill cold")}
                                  data-native-key="masters-3796"
                                >
                                  {ui.text("masters-3797", "Gaseous")}
                                </span>
                              </td>
                              {ui.text("masters-3798", "\n  ")}
                              <td data-native-key="masters-3799">
                                <b data-native-key="masters-3800">
                                  {ui.text("masters-3801", "LPG (cylinder / bulk)")}
                                </b>
                                <span
                                  className={ui.className("masters-3802", "sub")}
                                  data-native-key="masters-3802"
                                >
                                  {ui.text(
                                    "masters-3803",
                                    "Already on LPG — supply-switch lead, not conversion",
                                  )}
                                </span>
                              </td>
                              {ui.text("masters-3804", "\n  ")}
                              <td
                                className={ui.className("masters-3805", "mono")}
                                data-native-key="masters-3805"
                              >
                                {ui.text("masters-3806", "kg")}
                              </td>
                              {ui.text("masters-3807", "\n  ")}
                              <td
                                className={ui.className("masters-3808", "r mono")}
                                data-native-key="masters-3808"
                              >
                                {ui.text("masters-3809", "11,300")}
                              </td>
                              {ui.text("masters-3810", "\n  ")}
                              <td
                                className={ui.className("masters-3811", "r mono")}
                                data-native-key="masters-3811"
                              >
                                {ui.text("masters-3812", "0.52")}
                              </td>
                              {ui.text("masters-3813", "\n  ")}
                              <td
                                className={ui.className("masters-3814", "r mono")}
                                data-native-key="masters-3814"
                              >
                                {ui.text("masters-3815", "95 %")}
                              </td>
                              {ui.text("masters-3816", "\n  ")}
                              <td
                                className={ui.className("masters-3817", "r mono")}
                                data-native-key="masters-3817"
                              >
                                <b data-native-key="masters-3818">{ui.text("masters-3819", "—")}</b>
                              </td>
                              {ui.text("masters-3820", "\n  ")}
                              <td
                                className={ui.className("masters-3821", "r mono")}
                                data-native-key="masters-3821"
                              >
                                {ui.text("masters-3822", "—")}
                              </td>
                              {ui.text("masters-3823", "\n  ")}
                              <td
                                className={ui.className("masters-3824", "r mono")}
                                data-native-key="masters-3824"
                              >
                                {ui.text("masters-3825", "—")}
                              </td>
                              {ui.text("masters-3826", "\n  ")}
                              <td
                                className={ui.className("masters-3827", "r mono")}
                                data-native-key="masters-3827"
                              >
                                {ui.text("masters-3828", "2.982")}
                              </td>
                              {ui.text("masters-3829", "\n  ")}
                              <td data-native-key="masters-3830">
                                <span
                                  className={ui.className("masters-3831", "pill active")}
                                  data-native-key="masters-3831"
                                >
                                  {ui.text("masters-3832", "proposal")}
                                </span>
                              </td>
                              {ui.text("masters-3833", "\n")}
                            </tr>
                          )}
                          {ui.visible("masters-3834") && (
                            <tr
                              data-native-key="masters-3834"
                              onClick={(event) => ui.activate("masters-3834", event)}
                            >
                              {ui.text("masters-3835", "\n  ")}
                              <td
                                className={ui.className("masters-3836", "nowrap")}
                                data-native-key="masters-3836"
                              >
                                <span
                                  className={ui.className("masters-3837", "pill cold")}
                                  data-native-key="masters-3837"
                                >
                                  {ui.text("masters-3838", "Gaseous")}
                                </span>
                              </td>
                              {ui.text("masters-3839", "\n  ")}
                              <td data-native-key="masters-3840">
                                <b data-native-key="masters-3841">
                                  {ui.text("masters-3842", "PNG / natural gas")}
                                </b>
                                <span
                                  className={ui.className("masters-3843", "sub")}
                                  data-native-key="masters-3843"
                                >
                                  {ui.text("masters-3844", "Grid gas; compare on ₹ per useful kcal")}
                                </span>
                              </td>
                              {ui.text("masters-3845", "\n  ")}
                              <td
                                className={ui.className("masters-3846", "mono")}
                                data-native-key="masters-3846"
                              >
                                {ui.text("masters-3847", "SCM")}
                              </td>
                              {ui.text("masters-3848", "\n  ")}
                              <td
                                className={ui.className("masters-3849", "r mono")}
                                data-native-key="masters-3849"
                              >
                                {ui.text("masters-3850", "8,500")}
                              </td>
                              {ui.text("masters-3851", "\n  ")}
                              <td
                                className={ui.className("masters-3852", "r mono")}
                                data-native-key="masters-3852"
                              >
                                {ui.text("masters-3853", "—")}
                              </td>
                              {ui.text("masters-3854", "\n  ")}
                              <td
                                className={ui.className("masters-3855", "r mono")}
                                data-native-key="masters-3855"
                              >
                                {ui.text("masters-3856", "95 %")}
                              </td>
                              {ui.text("masters-3857", "\n  ")}
                              <td
                                className={ui.className("masters-3858", "r mono")}
                                data-native-key="masters-3858"
                              >
                                <b data-native-key="masters-3859">{ui.text("masters-3860", "—")}</b>
                              </td>
                              {ui.text("masters-3861", "\n  ")}
                              <td
                                className={ui.className("masters-3862", "r mono")}
                                data-native-key="masters-3862"
                              >
                                {ui.text("masters-3863", "—")}
                              </td>
                              {ui.text("masters-3864", "\n  ")}
                              <td
                                className={ui.className("masters-3865", "r mono")}
                                data-native-key="masters-3865"
                              >
                                {ui.text("masters-3866", "—")}
                              </td>
                              {ui.text("masters-3867", "\n  ")}
                              <td
                                className={ui.className("masters-3868", "r mono")}
                                data-native-key="masters-3868"
                              >
                                {ui.text("masters-3869", "1.900")}
                              </td>
                              {ui.text("masters-3870", "\n  ")}
                              <td data-native-key="masters-3871">
                                <span
                                  className={ui.className("masters-3872", "pill cold")}
                                  data-native-key="masters-3872"
                                >
                                  {ui.text("masters-3873", "derived")}
                                </span>
                              </td>
                              {ui.text("masters-3874", "\n")}
                            </tr>
                          )}
                          {ui.visible("masters-3875") && (
                            <tr
                              data-native-key="masters-3875"
                              onClick={(event) => ui.activate("masters-3875", event)}
                            >
                              {ui.text("masters-3876", "\n  ")}
                              <td
                                className={ui.className("masters-3877", "nowrap")}
                                data-native-key="masters-3877"
                              >
                                <span
                                  className={ui.className("masters-3878", "pill cold")}
                                  data-native-key="masters-3878"
                                >
                                  {ui.text("masters-3879", "Gaseous")}
                                </span>
                              </td>
                              {ui.text("masters-3880", "\n  ")}
                              <td data-native-key="masters-3881">
                                <b data-native-key="masters-3882">
                                  {ui.text("masters-3883", "CNG (cascade)")}
                                </b>
                                <span
                                  className={ui.className("masters-3884", "sub")}
                                  data-native-key="masters-3884"
                                >
                                  {ui.text("masters-3885", "Off-grid gas via cascades")}
                                </span>
                              </td>
                              {ui.text("masters-3886", "\n  ")}
                              <td
                                className={ui.className("masters-3887", "mono")}
                                data-native-key="masters-3887"
                              >
                                {ui.text("masters-3888", "kg")}
                              </td>
                              {ui.text("masters-3889", "\n  ")}
                              <td
                                className={ui.className("masters-3890", "r mono")}
                                data-native-key="masters-3890"
                              >
                                {ui.text("masters-3891", "11,900")}
                              </td>
                              {ui.text("masters-3892", "\n  ")}
                              <td
                                className={ui.className("masters-3893", "r mono")}
                                data-native-key="masters-3893"
                              >
                                {ui.text("masters-3894", "—")}
                              </td>
                              {ui.text("masters-3895", "\n  ")}
                              <td
                                className={ui.className("masters-3896", "r mono")}
                                data-native-key="masters-3896"
                              >
                                {ui.text("masters-3897", "95 %")}
                              </td>
                              {ui.text("masters-3898", "\n  ")}
                              <td
                                className={ui.className("masters-3899", "r mono")}
                                data-native-key="masters-3899"
                              >
                                <b data-native-key="masters-3900">{ui.text("masters-3901", "—")}</b>
                              </td>
                              {ui.text("masters-3902", "\n  ")}
                              <td
                                className={ui.className("masters-3903", "r mono")}
                                data-native-key="masters-3903"
                              >
                                {ui.text("masters-3904", "—")}
                              </td>
                              {ui.text("masters-3905", "\n  ")}
                              <td
                                className={ui.className("masters-3906", "r mono")}
                                data-native-key="masters-3906"
                              >
                                {ui.text("masters-3907", "—")}
                              </td>
                              {ui.text("masters-3908", "\n  ")}
                              <td
                                className={ui.className("masters-3909", "r mono")}
                                data-native-key="masters-3909"
                              >
                                {ui.text("masters-3910", "2.750")}
                              </td>
                              {ui.text("masters-3911", "\n  ")}
                              <td data-native-key="masters-3912">
                                <span
                                  className={ui.className("masters-3913", "pill cold")}
                                  data-native-key="masters-3913"
                                >
                                  {ui.text("masters-3914", "derived")}
                                </span>
                              </td>
                              {ui.text("masters-3915", "\n")}
                            </tr>
                          )}
                          {ui.visible("masters-3916") && (
                            <tr
                              data-native-key="masters-3916"
                              onClick={(event) => ui.activate("masters-3916", event)}
                            >
                              {ui.text("masters-3917", "\n  ")}
                              <td
                                className={ui.className("masters-3918", "nowrap")}
                                data-native-key="masters-3918"
                              >
                                <span
                                  className={ui.className("masters-3919", "pill cold")}
                                  data-native-key="masters-3919"
                                >
                                  {ui.text("masters-3920", "Gaseous")}
                                </span>
                              </td>
                              {ui.text("masters-3921", "\n  ")}
                              <td data-native-key="masters-3922">
                                <b data-native-key="masters-3923">
                                  {ui.text("masters-3924", "Propane (industrial)")}
                                </b>
                                <span
                                  className={ui.className("masters-3925", "sub")}
                                  data-native-key="masters-3925"
                                >
                                  {ui.text("masters-3926", "Metal cutting / bulk propane users")}
                                </span>
                              </td>
                              {ui.text("masters-3927", "\n  ")}
                              <td
                                className={ui.className("masters-3928", "mono")}
                                data-native-key="masters-3928"
                              >
                                {ui.text("masters-3929", "kg")}
                              </td>
                              {ui.text("masters-3930", "\n  ")}
                              <td
                                className={ui.className("masters-3931", "r mono")}
                                data-native-key="masters-3931"
                              >
                                {ui.text("masters-3932", "11,000")}
                              </td>
                              {ui.text("masters-3933", "\n  ")}
                              <td
                                className={ui.className("masters-3934", "r mono")}
                                data-native-key="masters-3934"
                              >
                                {ui.text("masters-3935", "—")}
                              </td>
                              {ui.text("masters-3936", "\n  ")}
                              <td
                                className={ui.className("masters-3937", "r mono")}
                                data-native-key="masters-3937"
                              >
                                {ui.text("masters-3938", "95 %")}
                              </td>
                              {ui.text("masters-3939", "\n  ")}
                              <td
                                className={ui.className("masters-3940", "r mono")}
                                data-native-key="masters-3940"
                              >
                                <b data-native-key="masters-3941">{ui.text("masters-3942", "—")}</b>
                              </td>
                              {ui.text("masters-3943", "\n  ")}
                              <td
                                className={ui.className("masters-3944", "r mono")}
                                data-native-key="masters-3944"
                              >
                                {ui.text("masters-3945", "—")}
                              </td>
                              {ui.text("masters-3946", "\n  ")}
                              <td
                                className={ui.className("masters-3947", "r mono")}
                                data-native-key="masters-3947"
                              >
                                {ui.text("masters-3948", "—")}
                              </td>
                              {ui.text("masters-3949", "\n  ")}
                              <td
                                className={ui.className("masters-3950", "r mono")}
                                data-native-key="masters-3950"
                              >
                                {ui.text("masters-3951", "2.990")}
                              </td>
                              {ui.text("masters-3952", "\n  ")}
                              <td data-native-key="masters-3953">
                                <span
                                  className={ui.className("masters-3954", "pill cold")}
                                  data-native-key="masters-3954"
                                >
                                  {ui.text("masters-3955", "derived")}
                                </span>
                              </td>
                              {ui.text("masters-3956", "\n")}
                            </tr>
                          )}
                          {ui.visible("masters-3957") && (
                            <tr
                              data-native-key="masters-3957"
                              onClick={(event) => ui.activate("masters-3957", event)}
                            >
                              {ui.text("masters-3958", "\n  ")}
                              <td
                                className={ui.className("masters-3959", "nowrap")}
                                data-native-key="masters-3959"
                              >
                                <span
                                  className={ui.className("masters-3960", "pill cold")}
                                  data-native-key="masters-3960"
                                >
                                  {ui.text("masters-3961", "Gaseous")}
                                </span>
                              </td>
                              {ui.text("masters-3962", "\n  ")}
                              <td data-native-key="masters-3963">
                                <b data-native-key="masters-3964">
                                  {ui.text("masters-3965", "Biogas / producer gas")}
                                </b>
                                <span
                                  className={ui.className("masters-3966", "sub")}
                                  data-native-key="masters-3966"
                                >
                                  {ui.text("masters-3967", "Captive; LPG as back-up / top-up")}
                                </span>
                              </td>
                              {ui.text("masters-3968", "\n  ")}
                              <td
                                className={ui.className("masters-3969", "mono")}
                                data-native-key="masters-3969"
                              >
                                {ui.text("masters-3970", "SCM")}
                              </td>
                              {ui.text("masters-3971", "\n  ")}
                              <td
                                className={ui.className("masters-3972", "r mono")}
                                data-native-key="masters-3972"
                              >
                                {ui.text("masters-3973", "5,000")}
                              </td>
                              {ui.text("masters-3974", "\n  ")}
                              <td
                                className={ui.className("masters-3975", "r mono")}
                                data-native-key="masters-3975"
                              >
                                {ui.text("masters-3976", "—")}
                              </td>
                              {ui.text("masters-3977", "\n  ")}
                              <td
                                className={ui.className("masters-3978", "r mono")}
                                data-native-key="masters-3978"
                              >
                                {ui.text("masters-3979", "90 %")}
                              </td>
                              {ui.text("masters-3980", "\n  ")}
                              <td
                                className={ui.className("masters-3981", "r mono")}
                                data-native-key="masters-3981"
                              >
                                <b data-native-key="masters-3982">{ui.text("masters-3983", "—")}</b>
                              </td>
                              {ui.text("masters-3984", "\n  ")}
                              <td
                                className={ui.className("masters-3985", "r mono")}
                                data-native-key="masters-3985"
                              >
                                {ui.text("masters-3986", "—")}
                              </td>
                              {ui.text("masters-3987", "\n  ")}
                              <td
                                className={ui.className("masters-3988", "r mono")}
                                data-native-key="masters-3988"
                              >
                                {ui.text("masters-3989", "—")}
                              </td>
                              {ui.text("masters-3990", "\n  ")}
                              <td
                                className={ui.className("masters-3991", "r mono")}
                                data-native-key="masters-3991"
                              >
                                <span
                                  className={ui.className("masters-3992", "muted")}
                                  data-native-key="masters-3992"
                                >
                                  {ui.text("masters-3993", "biogenic")}
                                </span>
                              </td>
                              {ui.text("masters-3994", "\n  ")}
                              <td data-native-key="masters-3995">
                                <span
                                  className={ui.className("masters-3996", "pill cold")}
                                  data-native-key="masters-3996"
                                >
                                  {ui.text("masters-3997", "derived")}
                                </span>
                              </td>
                              {ui.text("masters-3998", "\n")}
                            </tr>
                          )}
                        </>,
                      )}
                    </tbody>
                  </table>
                </div>
                {ui.text("masters-3999", "\n    ")}
                <div
                  className={ui.className("masters-4000", "note")}
                  style={{ marginTop: "8px" }}
                  data-native-key="masters-4000"
                >
                  {ui.text(
                    "masters-4001",
                    "kg LPG per unit = (NCV per unit × combustion efficiency) ÷ (11,300 kcal/kg × 95 %). Proposal fuels keep the factors already in customer proposals; derived rows are indicative until an Admin confirms NCV and price. Adder = pre-heating for heavy liquids, handling & ash disposal for solids. Biogenic fuels show no CO₂ reduction claim.",
                  )}
                </div>
                {ui.text("masters-4002", "\n  ")}
              </div>
              {ui.text("masters-4003", "\n")}
              <div
                className={ui.className("masters-4004", "card v11box")}
                style={{ marginTop: "16px" }}
                data-native-key="masters-4004"
              >
                <h3
                  className={ui.className("masters-4005", "v11h")}
                  aria-expanded={"true"}
                  tabIndex={"0"}
                  data-native-key="masters-4005"
                  onClick={(event) => ui.fold("masters-4005", event)}
                >
                  {ui.text("masters-4006", "SAAS / TEaaS — industry → equipment ")}
                  <small data-native-key="masters-4007">
                    {ui.text("masters-4008", "59 industries · 5 equipment types")}
                  </small>
                  <button
                    type={"button"}
                    className={ui.className("masters-4009", "v11chev")}
                    aria-label={"Fold or open this box"}
                    tabIndex={"-1"}
                    data-native-key="masters-4009"
                    onClick={(event) => ui.activate("masters-4009", event)}
                  ></button>
                </h3>
                <div
                  className={ui.className("masters-4010", "tablewrap")}
                  style={{ border: "0" }}
                  data-native-key="masters-4010"
                >
                  <table
                    className={ui.className("masters-4011", "v12grpt")}
                    style={{ minWidth: "0", fontSize: "12.5px" }}
                    data-native-key="masters-4011"
                  >
                    <thead data-native-key="masters-4012">
                      <tr
                        data-native-key="masters-4013"
                        onClick={(event) => ui.activate("masters-4013", event)}
                      >
                        <th
                          style={{ width: "34%" }}
                          className={ui.className("masters-4014", "gs-h")}
                          tabIndex={"0"}
                          title={"Sort by Equipment offered on a TEaaS lead"}
                          aria-sort={"none"}
                          data-native-key="masters-4014"
                          onClick={(event) => ui.activate("masters-4014", event)}
                        >
                          {ui.text("masters-4015", "Equipment offered on a TEaaS lead")}
                        </th>
                        <th
                          className={ui.className("masters-4016", "gs-h")}
                          tabIndex={"0"}
                          title={"Sort by Industries"}
                          aria-sort={"none"}
                          data-native-key="masters-4016"
                          onClick={(event) => ui.activate("masters-4016", event)}
                        >
                          {ui.text("masters-4017", "Industries")}
                        </th>
                      </tr>
                    </thead>
                    <tbody data-native-key="masters-4018">
                      {ui.rows(
                        "masters-4018",
                        <>
                          {ui.visible("masters-4019") && (
                            <tr
                              data-native-key="masters-4019"
                              onClick={(event) => ui.activate("masters-4019", event)}
                            >
                              <td data-native-key="masters-4020">
                                <div
                                  className={ui.className("masters-4021", "mchips")}
                                  data-native-key="masters-4021"
                                >
                                  <span
                                    className={ui.className("masters-4022", "chip on")}
                                    data-native-key="masters-4022"
                                  >
                                    {ui.text("masters-4023", "Boiler")}
                                  </span>
                                  <span
                                    className={ui.className("masters-4024", "chip on")}
                                    data-native-key="masters-4024"
                                  >
                                    {ui.text("masters-4025", "Thermic fluid heater")}
                                  </span>
                                  <span
                                    className={ui.className("masters-4026", "chip on")}
                                    data-native-key="masters-4026"
                                  >
                                    {ui.text("masters-4027", "Hot water generator")}
                                  </span>
                                  <span
                                    className={ui.className("masters-4028", "chip")}
                                    data-native-key="masters-4028"
                                  >
                                    {ui.text("masters-4029", "Others")}
                                  </span>
                                </div>
                              </td>
                              <td data-native-key="masters-4030">
                                {ui.text(
                                  "masters-4031",
                                  "Pharma & bulk drugs · Chemicals, dyes & paints · Agrochemicals & fertilisers · Resins, adhesives & polymers · Soap, detergent & cosmetics · Lubricants & grease blending · Rubber & tyre · Plastics & PVC · Paper & corrugated packaging · Plywood, timber & MDF · Textiles, dyeing & processing · Spinning & weaving (sizing) · Garment laundry & finishing · Leather tanning & finishing · Printing & lamination · Edible oil refinery / solvent extraction · Bitumen emulsion / modified bitumen · Foam, mattress & coir · Snacks, namkeen & noodles",
                                )}
                              </td>
                            </tr>
                          )}
                          {ui.visible("masters-4032") && (
                            <tr
                              data-native-key="masters-4032"
                              onClick={(event) => ui.activate("masters-4032", event)}
                            >
                              <td data-native-key="masters-4033">
                                <div
                                  className={ui.className("masters-4034", "mchips")}
                                  data-native-key="masters-4034"
                                >
                                  <span
                                    className={ui.className("masters-4035", "chip on")}
                                    data-native-key="masters-4035"
                                  >
                                    {ui.text("masters-4036", "Boiler")}
                                  </span>
                                  <span
                                    className={ui.className("masters-4037", "chip on")}
                                    data-native-key="masters-4037"
                                  >
                                    {ui.text("masters-4038", "Hot water generator")}
                                  </span>
                                  <span
                                    className={ui.className("masters-4039", "chip")}
                                    data-native-key="masters-4039"
                                  >
                                    {ui.text("masters-4040", "Others")}
                                  </span>
                                </div>
                              </td>
                              <td data-native-key="masters-4041">
                                {ui.text(
                                  "masters-4042",
                                  "Food processing · Dairy · Beverages & bottling · Distillery & brewery · Sugar & jaggery · Seafood, meat & poultry processing · Hotels, hospitals & laundries · Feed mills (cattle / poultry / aqua) · Cold storage / ice plants (absorption) · Laboratories & R&D · Captive steam / hot-water utility · Cooling via absorption chiller",
                                )}
                              </td>
                            </tr>
                          )}
                          {ui.visible("masters-4043") && (
                            <tr
                              data-native-key="masters-4043"
                              onClick={(event) => ui.activate("masters-4043", event)}
                            >
                              <td data-native-key="masters-4044">
                                <div
                                  className={ui.className("masters-4045", "mchips")}
                                  data-native-key="masters-4045"
                                >
                                  <span
                                    className={ui.className("masters-4046", "chip on")}
                                    data-native-key="masters-4046"
                                  >
                                    {ui.text("masters-4047", "Hot air generator")}
                                  </span>
                                  <span
                                    className={ui.className("masters-4048", "chip on")}
                                    data-native-key="masters-4048"
                                  >
                                    {ui.text("masters-4049", "Boiler")}
                                  </span>
                                  <span
                                    className={ui.className("masters-4050", "chip on")}
                                    data-native-key="masters-4050"
                                  >
                                    {ui.text("masters-4051", "Thermic fluid heater")}
                                  </span>
                                  <span
                                    className={ui.className("masters-4052", "chip")}
                                    data-native-key="masters-4052"
                                  >
                                    {ui.text("masters-4053", "Others")}
                                  </span>
                                </div>
                              </td>
                              <td data-native-key="masters-4054">
                                {ui.text("masters-4055", "Bakery & biscuits")}
                              </td>
                            </tr>
                          )}
                          {ui.visible("masters-4056") && (
                            <tr
                              data-native-key="masters-4056"
                              onClick={(event) => ui.activate("masters-4056", event)}
                            >
                              <td data-native-key="masters-4057">
                                <div
                                  className={ui.className("masters-4058", "mchips")}
                                  data-native-key="masters-4058"
                                >
                                  <span
                                    className={ui.className("masters-4059", "chip on")}
                                    data-native-key="masters-4059"
                                  >
                                    {ui.text("masters-4060", "Hot air generator")}
                                  </span>
                                  <span
                                    className={ui.className("masters-4061", "chip on")}
                                    data-native-key="masters-4061"
                                  >
                                    {ui.text("masters-4062", "Boiler")}
                                  </span>
                                  <span
                                    className={ui.className("masters-4063", "chip")}
                                    data-native-key="masters-4063"
                                  >
                                    {ui.text("masters-4064", "Others")}
                                  </span>
                                </div>
                              </td>
                              <td data-native-key="masters-4065">
                                {ui.text(
                                  "masters-4066",
                                  "Agro processing (rice, spices, tea, seeds) · Cashew & nut processing · Tobacco curing · Ceramics, tiles & sanitaryware · Ready-mix concrete / aggregate & sand drying · Precast concrete / AAC blocks · Match, agarbatti & candles",
                                )}
                              </td>
                            </tr>
                          )}
                          {ui.visible("masters-4067") && (
                            <tr
                              data-native-key="masters-4067"
                              onClick={(event) => ui.activate("masters-4067", event)}
                            >
                              <td data-native-key="masters-4068">
                                <div
                                  className={ui.className("masters-4069", "mchips")}
                                  data-native-key="masters-4069"
                                >
                                  <span
                                    className={ui.className("masters-4070", "chip on")}
                                    data-native-key="masters-4070"
                                  >
                                    {ui.text("masters-4071", "Hot air generator")}
                                  </span>
                                  <span
                                    className={ui.className("masters-4072", "chip on")}
                                    data-native-key="masters-4072"
                                  >
                                    {ui.text("masters-4073", "Thermic fluid heater")}
                                  </span>
                                  <span
                                    className={ui.className("masters-4074", "chip")}
                                    data-native-key="masters-4074"
                                  >
                                    {ui.text("masters-4075", "Others")}
                                  </span>
                                </div>
                              </td>
                              <td data-native-key="masters-4076">
                                {ui.text("masters-4077", "Powder coating & paint shops · FRP & composites")}
                              </td>
                            </tr>
                          )}
                          {ui.visible("masters-4078") && (
                            <tr
                              data-native-key="masters-4078"
                              onClick={(event) => ui.activate("masters-4078", event)}
                            >
                              <td data-native-key="masters-4079">
                                <div
                                  className={ui.className("masters-4080", "mchips")}
                                  data-native-key="masters-4080"
                                >
                                  <span
                                    className={ui.className("masters-4081", "chip on")}
                                    data-native-key="masters-4081"
                                  >
                                    {ui.text("masters-4082", "Hot water generator")}
                                  </span>
                                  <span
                                    className={ui.className("masters-4083", "chip")}
                                    data-native-key="masters-4083"
                                  >
                                    {ui.text("masters-4084", "Others")}
                                  </span>
                                </div>
                              </td>
                              <td data-native-key="masters-4085">
                                {ui.text(
                                  "masters-4086",
                                  "Hot-dip galvanizing · Electroplating / anodising · Auto components",
                                )}
                              </td>
                            </tr>
                          )}
                          {ui.visible("masters-4087") && (
                            <tr
                              data-native-key="masters-4087"
                              onClick={(event) => ui.activate("masters-4087", event)}
                            >
                              <td data-native-key="masters-4088">
                                <div
                                  className={ui.className("masters-4089", "mchips")}
                                  data-native-key="masters-4089"
                                >
                                  <span
                                    className={ui.className("masters-4090", "muted")}
                                    data-native-key="masters-4090"
                                  >
                                    {ui.text("masters-4091", "Direct-fired — LPG conversion, not TEaaS")}
                                  </span>
                                  <span
                                    className={ui.className("masters-4092", "chip")}
                                    data-native-key="masters-4092"
                                  >
                                    {ui.text("masters-4093", "Others")}
                                  </span>
                                </div>
                              </td>
                              <td data-native-key="masters-4094">
                                {ui.text(
                                  "masters-4095",
                                  "Asphalt / hot mix plants · Forging & heat treatment · Foundry · Steel re-rolling mills · Aluminium & non-ferrous · Glass · Cement & lime (mini kilns) · Wire drawing & annealing · Steel pipe & tube · Lead / zinc / battery recycling · Refractory & insulation · Enamel, frit & glaze · Crematoria · Solvent recovery / incineration · DG-set / captive power",
                                )}
                              </td>
                            </tr>
                          )}
                          {ui.visible("masters-4096") && (
                            <tr
                              data-native-key="masters-4096"
                              onClick={(event) => ui.activate("masters-4096", event)}
                            >
                              <td data-native-key="masters-4097">
                                <div
                                  className={ui.className("masters-4098", "mchips")}
                                  data-native-key="masters-4098"
                                >
                                  <span
                                    className={ui.className("masters-4099", "chip on")}
                                    data-native-key="masters-4099"
                                  >
                                    {ui.text("masters-4100", "Boiler")}
                                  </span>
                                  <span
                                    className={ui.className("masters-4101", "chip on")}
                                    data-native-key="masters-4101"
                                  >
                                    {ui.text("masters-4102", "Thermic fluid heater")}
                                  </span>
                                  <span
                                    className={ui.className("masters-4103", "chip on")}
                                    data-native-key="masters-4103"
                                  >
                                    {ui.text("masters-4104", "Hot water generator")}
                                  </span>
                                  <span
                                    className={ui.className("masters-4105", "chip on")}
                                    data-native-key="masters-4105"
                                  >
                                    {ui.text("masters-4106", "Hot air generator")}
                                  </span>
                                  <span
                                    className={ui.className("masters-4107", "chip")}
                                    data-native-key="masters-4107"
                                  >
                                    {ui.text("masters-4108", "Others")}
                                  </span>
                                </div>
                              </td>
                              <td data-native-key="masters-4109">
                                {ui.text("masters-4110", "Any plant type not listed, and ")}
                                <b data-native-key="masters-4111">{ui.text("masters-4112", "Other")}</b>
                              </td>
                            </tr>
                          )}
                        </>,
                      )}
                    </tbody>
                  </table>
                </div>
                <div
                  className={ui.className("masters-4113", "note")}
                  style={{ marginTop: "8px" }}
                  data-native-key="masters-4113"
                >
                  {ui.text(
                    "masters-4114",
                    "The TEaaS lead form offers only the equipment for the lead’s industry, plus ",
                  )}
                  <b data-native-key="masters-4115">{ui.text("masters-4116", "Others")}</b>
                  {ui.text("masters-4117", " (write the name). Direct-fired industries show ")}
                  <b data-native-key="masters-4118">{ui.text("masters-4119", "Others")}</b>
                  {ui.text(
                    "masters-4120",
                    " only. Specs collected — boiler: steam kg/hr, peak, pressure, feed-water temp, condensate return; thermic fluid heater: kcal/hr, max and return oil temp; hot water / hot air generator: kcal/hr (air temp for HAG); all: hours/day, days/month, days/year.",
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
        {ui.text("masters-4122", "\n")}
      </section>
    </div>
  );
}
