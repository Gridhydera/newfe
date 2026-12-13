// Native JSX migrated from the supplied Grid design. No HTML parser or runtime scripts.
export default function InventoryScreen({ ui }) {
  return (
    <div className="native-document native-outer" data-native-screen="inventory">
      <section
        className={ui.className("inventory-1", "mockup-section active")}
        id={"inventory"}
        data-native-key="inventory-1"
      >
        {ui.text("inventory-2", "\n\n")}
        <div className={ui.className("inventory-3", "app-shell")} data-native-key="inventory-3">
          <aside className={ui.className("inventory-4", "app-side")} data-native-key="inventory-4">
            {ui.text("inventory-5", "\n  ")}
            <a
              className={ui.className("inventory-6", "brand")}
              href={"#overview"}
              title={"Back to the overview"}
              data-native-key="inventory-6"
              onClick={(event) => ui.activate("inventory-6", event)}
            >
              <span
                className={ui.className("inventory-7", "brand-logo")}
                role={"img"}
                aria-label={"Clear Energy"}
                data-native-key="inventory-7"
                onClick={(event) => ui.activate("inventory-7", event)}
              ></span>
            </a>
            {ui.text("inventory-8", "\n  ")}
            <nav className={ui.className("inventory-9", "app-nav")} data-native-key="inventory-9">
              {ui.text("inventory-10", "\n    ")}
              <div className={ui.className("inventory-11", "nav-group")} data-native-key="inventory-11">
                <a
                  className={ui.className("inventory-12", "nav-item")}
                  href={"#today"}
                  data-v4tab={"today"}
                  title={"Opens web tab 21 · Today"}
                  data-native-key="inventory-12"
                  onClick={(event) => ui.activate("inventory-12", event)}
                >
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
                    data-native-key="inventory-13"
                  >
                    <circle cx={"12"} cy={"12"} r={"10"} data-native-key="inventory-14"></circle>
                    <path d={"M12 6v6l4 2"} data-native-key="inventory-15"></path>
                  </svg>
                  {ui.text("inventory-16", "Today ")}
                  <span
                    className={ui.className("inventory-17", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="inventory-17"
                  >
                    {ui.text("inventory-18", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("inventory-19", "nav-item")}
                  href={"#dashboard"}
                  data-v4tab={"dashboard"}
                  title={"Opens web tab 22 · Dashboard"}
                  data-native-key="inventory-19"
                  onClick={(event) => ui.activate("inventory-19", event)}
                >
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
                    data-native-key="inventory-20"
                  >
                    <rect x={"3"} y={"3"} width={"7"} height={"7"} data-native-key="inventory-21"></rect>
                    <rect x={"14"} y={"3"} width={"7"} height={"7"} data-native-key="inventory-22"></rect>
                    <rect x={"3"} y={"14"} width={"7"} height={"7"} data-native-key="inventory-23"></rect>
                    <rect x={"14"} y={"14"} width={"7"} height={"7"} data-native-key="inventory-24"></rect>
                  </svg>
                  {ui.text("inventory-25", "Dashboard ")}
                  <span
                    className={ui.className("inventory-26", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="inventory-26"
                  >
                    {ui.text("inventory-27", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("inventory-28", "nav-item")}
                  href={"#task-filters"}
                  data-v4tab={"task-filters"}
                  title={"Opens web tab 15 · Task filters"}
                  data-native-key="inventory-28"
                  onClick={(event) => ui.activate("inventory-28", event)}
                >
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
                    data-native-key="inventory-29"
                  >
                    <rect
                      x={"3"}
                      y={"3"}
                      width={"18"}
                      height={"18"}
                      rx={"2"}
                      data-native-key="inventory-30"
                    ></rect>
                    <path d={"M9 11l2 2 4-4"} data-native-key="inventory-31"></path>
                  </svg>
                  {ui.text("inventory-32", "Tasks")}
                  <span
                    className={ui.className("inventory-33", "cnt")}
                    data-v6cnt={"task-filters"}
                    data-native-key="inventory-33"
                    onClick={(event) => ui.activate("inventory-33", event)}
                  >
                    {ui.text("inventory-34", "11")}
                  </span>
                </a>
                <a
                  className={ui.className("inventory-35", "nav-item")}
                  href={"#leads"}
                  data-v4tab={"leads"}
                  title={"Opens web tab 1 · Leads grid"}
                  data-native-key="inventory-35"
                  onClick={(event) => ui.activate("inventory-35", event)}
                >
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
                    data-native-key="inventory-36"
                  >
                    <path d={"M3 3v18h18M7 14l4-4 4 4 5-5"} data-native-key="inventory-37"></path>
                  </svg>
                  {ui.text("inventory-38", "Leads")}
                  <span
                    className={ui.className("inventory-39", "cnt")}
                    data-v6cnt={"leads"}
                    data-native-key="inventory-39"
                    onClick={(event) => ui.activate("inventory-39", event)}
                  >
                    {ui.text("inventory-40", "26")}
                  </span>
                </a>
                <a
                  className={ui.className("inventory-41", "nav-item")}
                  href={"#vendors"}
                  data-v4tab={"vendors"}
                  title={"Opens web tab 4 · Vendors"}
                  data-native-key="inventory-41"
                  onClick={(event) => ui.activate("inventory-41", event)}
                >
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
                    data-native-key="inventory-42"
                  >
                    <path d={"M3 7h11v8H3zM14 10h4l3 3v2h-7z"} data-native-key="inventory-43"></path>
                    <circle cx={"7"} cy={"17"} r={"2"} data-native-key="inventory-44"></circle>
                    <circle cx={"17"} cy={"17"} r={"2"} data-native-key="inventory-45"></circle>
                  </svg>
                  {ui.text("inventory-46", "Vendors")}
                  <span
                    className={ui.className("inventory-47", "cnt")}
                    data-v6cnt={"vendors"}
                    data-native-key="inventory-47"
                    onClick={(event) => ui.activate("inventory-47", event)}
                  >
                    {ui.text("inventory-48", "11")}
                  </span>
                </a>
                <a
                  className={ui.className("inventory-49", "nav-item active")}
                  href={"#inventory"}
                  data-v4tab={"inventory"}
                  title={"Opens web tab 24 · Inventory"}
                  data-native-key="inventory-49"
                  onClick={(event) => ui.activate("inventory-49", event)}
                >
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
                    data-native-key="inventory-50"
                  >
                    <path d={"M21 8l-9-5-9 5v8l9 5 9-5z"} data-native-key="inventory-51"></path>
                    <path d={"M3 8l9 5 9-5M12 13v8"} data-native-key="inventory-52"></path>
                  </svg>
                  {ui.text("inventory-53", "Inventory ")}
                  <span
                    className={ui.className("inventory-54", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="inventory-54"
                  >
                    {ui.text("inventory-55", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("inventory-56", "nav-item")}
                  href={"#people"}
                  data-v4tab={"people"}
                  title={"Opens web tab 23 · People"}
                  data-native-key="inventory-56"
                  onClick={(event) => ui.activate("inventory-56", event)}
                >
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
                    data-native-key="inventory-57"
                  >
                    <circle cx={"9"} cy={"7"} r={"4"} data-native-key="inventory-58"></circle>
                    <path
                      d={"M2 21v-2a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v2"}
                      data-native-key="inventory-59"
                    ></path>
                  </svg>
                  {ui.text("inventory-60", "People ")}
                  <span
                    className={ui.className("inventory-61", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="inventory-61"
                  >
                    {ui.text("inventory-62", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("inventory-63", "nav-item")}
                  href={"#leave-appeals"}
                  data-v4tab={"leave-appeals"}
                  title={"Opens web tab 18 · Leave appeals"}
                  data-native-key="inventory-63"
                  onClick={(event) => ui.activate("inventory-63", event)}
                >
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
                    data-native-key="inventory-64"
                  >
                    <rect
                      x={"3"}
                      y={"5"}
                      width={"18"}
                      height={"16"}
                      rx={"2"}
                      data-native-key="inventory-65"
                    ></rect>
                    <path d={"M3 10h18M8 3v4M16 3v4M9 15l2 2 4-4"} data-native-key="inventory-66"></path>
                  </svg>
                  {ui.text("inventory-67", "Leave ")}
                  <span
                    className={ui.className("inventory-68", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="inventory-68"
                  >
                    {ui.text("inventory-69", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("inventory-70", "nav-item")}
                  href={"#field-activity"}
                  data-v4tab={"field-activity"}
                  title={"Opens tab 13 · Field Activity"}
                  data-native-key="inventory-70"
                  onClick={(event) => ui.activate("inventory-70", event)}
                >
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
                    data-native-key="inventory-71"
                  >
                    <circle cx={"12"} cy={"10"} r={"3"} data-native-key="inventory-72"></circle>
                    <path
                      d={"M12 2a8 8 0 0 0-8 8c0 6 8 12 8 12s8-6 8-12a8 8 0 0 0-8-8z"}
                      data-native-key="inventory-73"
                    ></path>
                  </svg>
                  {ui.text("inventory-74", "Field Activity")}
                </a>
                <a
                  className={ui.className("inventory-75", "nav-item")}
                  href={"#announcements"}
                  data-v4tab={"announcements"}
                  title={"Opens web tab 19 · Announcements"}
                  data-native-key="inventory-75"
                  onClick={(event) => ui.activate("inventory-75", event)}
                >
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
                    data-native-key="inventory-76"
                  >
                    <path
                      d={
                        "M3 11v2a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1zM15 8.5a5 5 0 0 1 0 7M18 6a8.5 8.5 0 0 1 0 12"
                      }
                      data-native-key="inventory-77"
                    ></path>
                  </svg>
                  {ui.text("inventory-78", "Announcements ")}
                  <span
                    className={ui.className("inventory-79", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="inventory-79"
                  >
                    {ui.text("inventory-80", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("inventory-81", "nav-item")}
                  href={"#reports"}
                  data-v4tab={"reports"}
                  title={"Opens web tab 10 · Reports & analytics"}
                  data-native-key="inventory-81"
                  onClick={(event) => ui.activate("inventory-81", event)}
                >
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
                    data-native-key="inventory-82"
                  >
                    <path d={"M3 3v18h18"} data-native-key="inventory-83"></path>
                    <rect x={"7"} y={"13"} width={"3"} height={"5"} data-native-key="inventory-84"></rect>
                    <rect x={"12"} y={"9"} width={"3"} height={"9"} data-native-key="inventory-85"></rect>
                    <rect x={"17"} y={"6"} width={"3"} height={"12"} data-native-key="inventory-86"></rect>
                  </svg>
                  {ui.text("inventory-87", "Reports")}
                </a>
              </div>
              {ui.text("inventory-88", "\n    ")}
              <div className={ui.className("inventory-89", "nav-group")} data-native-key="inventory-89">
                <h6 data-native-key="inventory-90">{ui.text("inventory-91", "Admin")}</h6>
                <a
                  className={ui.className("inventory-92", "nav-item")}
                  href={"#priority"}
                  data-v4tab={"priority"}
                  title={"Opens web tab 9 · Priority parameters"}
                  data-native-key="inventory-92"
                  onClick={(event) => ui.activate("inventory-92", event)}
                >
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
                    data-native-key="inventory-93"
                  >
                    <path
                      d={"M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"}
                      data-native-key="inventory-94"
                    ></path>
                  </svg>
                  {ui.text("inventory-95", "Priority parameters")}
                </a>
                <a
                  className={ui.className("inventory-96", "nav-item")}
                  href={"#masters"}
                  data-v4tab={"masters"}
                  title={"Opens web tab 11 · Masters"}
                  data-native-key="inventory-96"
                  onClick={(event) => ui.activate("inventory-96", event)}
                >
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
                    data-native-key="inventory-97"
                  >
                    <ellipse cx={"12"} cy={"5"} rx={"8"} ry={"3"} data-native-key="inventory-98"></ellipse>
                    <path
                      d={"M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"}
                      data-native-key="inventory-99"
                    ></path>
                  </svg>
                  {ui.text("inventory-100", "Masters")}
                  <span
                    className={ui.className("inventory-101", "cnt v10cnt")}
                    title={"2 new items waiting for approval"}
                    data-native-key="inventory-101"
                  >
                    {ui.text("inventory-102", "2")}
                  </span>
                </a>
                <a
                  className={ui.className("inventory-103", "nav-item")}
                  href={"#reporting-timings"}
                  data-v4tab={"reporting-timings:roles"}
                  title={"Opens web tab 20 · Settings › Roles & permissions"}
                  data-native-key="inventory-103"
                  onClick={(event) => ui.activate("inventory-103", event)}
                >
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
                    data-native-key="inventory-104"
                  >
                    <path
                      d={"M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"}
                      data-native-key="inventory-105"
                    ></path>
                    <path d={"M9 12l2 2 4-4"} data-native-key="inventory-106"></path>
                  </svg>
                  {ui.text("inventory-107", "Users & permissions")}
                </a>
                <a
                  className={ui.className("inventory-108", "nav-item")}
                  href={"#reporting-timings"}
                  data-v4tab={"reporting-timings:offices"}
                  title={"Opens web tab 20 · Settings › Offices"}
                  data-native-key="inventory-108"
                  onClick={(event) => ui.activate("inventory-108", event)}
                >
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
                    data-native-key="inventory-109"
                  >
                    <path
                      d={"M4 21V5l8-3v19M12 8h8v13M2 21h20M8 9h.01M8 13h.01M8 17h.01M16 12h.01M16 16h.01"}
                      data-native-key="inventory-110"
                    ></path>
                  </svg>
                  {ui.text("inventory-111", "Offices")}
                </a>
                <a
                  className={ui.className("inventory-112", "nav-item")}
                  href={"#system-activity"}
                  data-v4tab={"system-activity"}
                  title={"Opens web tab 14 · System Activity"}
                  data-native-key="inventory-112"
                  onClick={(event) => ui.activate("inventory-112", event)}
                >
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
                    data-native-key="inventory-113"
                  >
                    <path d={"M3 12h4l3-8 4 16 3-8h4"} data-native-key="inventory-114"></path>
                  </svg>
                  {ui.text("inventory-115", "System activity ")}
                  <span
                    className={ui.className("inventory-116", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="inventory-116"
                  >
                    {ui.text("inventory-117", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("inventory-118", "nav-item")}
                  href={"#reporting-timings"}
                  data-v4tab={"reporting-timings:timings"}
                  title={"Opens web tab 20 · Settings › Reporting timings"}
                  data-native-key="inventory-118"
                  onClick={(event) => ui.activate("inventory-118", event)}
                >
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
                    data-native-key="inventory-119"
                  >
                    <circle cx={"12"} cy={"13"} r={"8"} data-native-key="inventory-120"></circle>
                    <path d={"M12 9v4l2 2M10 2h4"} data-native-key="inventory-121"></path>
                  </svg>
                  {ui.text("inventory-122", "Reporting timings ")}
                  <span
                    className={ui.className("inventory-123", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="inventory-123"
                  >
                    {ui.text("inventory-124", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("inventory-125", "nav-item")}
                  href={"#reporting-timings"}
                  data-v4tab={"reporting-timings:general"}
                  title={"Opens web tab 20 · Settings › General"}
                  data-native-key="inventory-125"
                  onClick={(event) => ui.activate("inventory-125", event)}
                >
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
                    data-native-key="inventory-126"
                  >
                    <circle cx={"12"} cy={"12"} r={"3"} data-native-key="inventory-127"></circle>
                    <path
                      d={
                        "M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1 7 17M17 7l2.1-2.1"
                      }
                      data-native-key="inventory-128"
                    ></path>
                  </svg>
                  {ui.text("inventory-129", "Settings")}
                </a>
                <a
                  className={ui.className("inventory-130", "nav-item")}
                  href={"#task-filters"}
                  data-v4tab={"task-filters:trash"}
                  title={"Opens web tab 15 · Admin › Trash"}
                  data-native-key="inventory-130"
                  onClick={(event) => ui.activate("inventory-130", event)}
                >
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
                    data-native-key="inventory-131"
                  >
                    <path
                      d={"M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14M10 11v6M14 11v6"}
                      data-native-key="inventory-132"
                    ></path>
                  </svg>
                  {ui.text("inventory-133", "Trash ")}
                  <span
                    className={ui.className("inventory-134", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="inventory-134"
                  >
                    {ui.text("inventory-135", "new")}
                  </span>
                </a>
              </div>
              {ui.text("inventory-136", "\n  ")}
            </nav>
            {ui.text("inventory-137", "\n  ")}
            <div
              className={ui.className("inventory-138", "side-foot v5me")}
              role={"button"}
              tabIndex={"0"}
              aria-haspopup={"menu"}
              title={"Account · profile, help, sign out"}
              data-native-key="inventory-138"
              onClick={(event) => ui.account(event)}
            >
              <div className={ui.className("inventory-139", "avatar")} data-native-key="inventory-139">
                {ui.identity("initials")}
              </div>
              <div data-native-key="inventory-141">
                <div className={ui.className("inventory-142", "ws-name")} data-native-key="inventory-142">
                  {ui.identity("name")}
                </div>
                <div className={ui.className("inventory-144", "ws-meta")} data-native-key="inventory-144">
                  {ui.identity("meta")}
                </div>
              </div>
            </div>
            {ui.text("inventory-146", "\n")}
          </aside>
          <main className={ui.className("inventory-147", "app-main")} data-native-key="inventory-147">
            <div className={ui.className("inventory-148", "topbar")} data-native-key="inventory-148">
              <div data-native-key="inventory-149">
                <div className={ui.className("inventory-150", "crumb")} data-native-key="inventory-150">
                  <a
                    href={"#today"}
                    className={ui.className("inventory-151", "v7cl")}
                    data-native-key="inventory-151"
                    onClick={(event) => ui.activate("inventory-151", event)}
                  >
                    {ui.text("inventory-152", "Workspace")}
                  </a>
                  {ui.text("inventory-153", " ")}
                  <i className={ui.className("inventory-154", "v7cs")} data-native-key="inventory-154">
                    {ui.text("inventory-155", "›")}
                  </i>
                  {ui.text("inventory-156", " ")}
                  <b data-native-key="inventory-157">{ui.text("inventory-158", "Inventory")}</b>
                </div>
                <h1 data-native-key="inventory-159">{ui.heading("inventory-160", "Inventory")}</h1>
              </div>
              <div
                className={ui.className("inventory-161", "cmdk")}
                role={"button"}
                tabIndex={"0"}
                title={"Search · ⌘K"}
                data-native-key="inventory-161"
                onClick={(event) => ui.activate("inventory-161", event)}
              >
                <svg
                  width={"16"}
                  height={"16"}
                  viewBox={"0 0 24 24"}
                  fill={"none"}
                  stroke={"currentColor"}
                  strokeWidth={"1.8"}
                  strokeLinecap={"round"}
                  strokeLinejoin={"round"}
                  data-native-key="inventory-162"
                >
                  <circle cx={"11"} cy={"11"} r={"7"} data-native-key="inventory-163"></circle>
                  <path d={"M20 20l-3.5-3.5"} data-native-key="inventory-164"></path>
                </svg>
                {ui.text("inventory-165", " Search leads, tasks, vendors… ")}
                <kbd data-native-key="inventory-166">{ui.text("inventory-167", "⌘K")}</kbd>
              </div>
            </div>
            <div
              className={ui.className("inventory-168", "content")}
              id={"invRoot"}
              data-native-key="inventory-168"
            >
              <div className={ui.className("inventory-169", "v101who")} data-native-key="inventory-169">
                <span data-native-key="inventory-170">{ui.text("inventory-171", "Viewing as")}</span>
                <select
                  className={ui.className("inventory-172", "select v101me")}
                  data-native-key="inventory-172"
                  value={ui.value("inventory-172", "Dhiraj")}
                  onChange={(event) => ui.change("inventory-172", event.target.value, event)}
                >
                  <option data-native-key="inventory-173">
                    {ui.text("inventory-174", "Dhiraj · Manager")}
                  </option>
                  <option data-native-key="inventory-175">
                    {ui.text("inventory-176", "Rajender Reddy · Admin")}
                  </option>
                  <option data-native-key="inventory-177">
                    {ui.text("inventory-178", "Sneha Verma · Member")}
                  </option>
                  <option data-native-key="inventory-179">
                    {ui.text("inventory-180", "Ravi Kumar · Member")}
                  </option>
                </select>
                <span className={ui.className("inventory-181", "muted")} data-native-key="inventory-181">
                  {ui.text(
                    "inventory-182",
                    "Can approve, receive, transfer, adjust and dispatch · sees stock value",
                  )}
                </span>
              </div>
              <div className={ui.className("inventory-183", "kpis v101kpis")} data-native-key="inventory-183">
                <div
                  className={ui.className("inventory-184", "kpi v101kpi")}
                  data-v101kp={"stock"}
                  role={"button"}
                  tabIndex={"0"}
                  data-native-key="inventory-184"
                  onClick={(event) => ui.activate("inventory-184", event)}
                >
                  <div className={ui.className("inventory-185", "v")} data-native-key="inventory-185">
                    {ui.text("inventory-186", "15")}
                  </div>
                  <div className={ui.className("inventory-187", "l")} data-native-key="inventory-187">
                    {ui.text("inventory-188", "Items stocked")}
                  </div>
                  <div className={ui.className("inventory-189", "s")} data-native-key="inventory-189">
                    {ui.text("inventory-190", "LB Nagar · Dulapally")}
                  </div>
                </div>
                <div
                  className={ui.className("inventory-191", "kpi v101kpi")}
                  data-v101kp={"stock"}
                  role={"button"}
                  tabIndex={"0"}
                  data-native-key="inventory-191"
                  onClick={(event) => ui.activate("inventory-191", event)}
                >
                  <div className={ui.className("inventory-192", "v")} data-native-key="inventory-192">
                    {ui.text("inventory-193", "₹20.41 L")}
                  </div>
                  <div className={ui.className("inventory-194", "l")} data-native-key="inventory-194">
                    {ui.text("inventory-195", "Stock value")}
                  </div>
                  <div className={ui.className("inventory-196", "s")} data-native-key="inventory-196">
                    {ui.text("inventory-197", "weighted average cost")}
                  </div>
                </div>
                <div
                  className={ui.className("inventory-198", "kpi v101kpi")}
                  data-v101kp={"low"}
                  role={"button"}
                  tabIndex={"0"}
                  data-native-key="inventory-198"
                  onClick={(event) => ui.activate("inventory-198", event)}
                >
                  <div className={ui.className("inventory-199", "v")} data-native-key="inventory-199">
                    {ui.text("inventory-200", "0")}
                  </div>
                  <div className={ui.className("inventory-201", "l")} data-native-key="inventory-201">
                    {ui.text("inventory-202", "Below reorder level")}
                  </div>
                  <div className={ui.className("inventory-203", "s")} data-native-key="inventory-203">
                    {ui.text("inventory-204", "all above")}
                  </div>
                </div>
                <div
                  className={ui.className("inventory-205", "kpi v101kpi")}
                  data-v101kp={"wait"}
                  role={"button"}
                  tabIndex={"0"}
                  data-native-key="inventory-205"
                  onClick={(event) => ui.activate("inventory-205", event)}
                >
                  <div className={ui.className("inventory-206", "v")} data-native-key="inventory-206">
                    {ui.text("inventory-207", "2")}
                  </div>
                  <div className={ui.className("inventory-208", "l")} data-native-key="inventory-208">
                    {ui.text("inventory-209", "Awaiting approval")}
                  </div>
                  <div className={ui.className("inventory-210", "s")} data-native-key="inventory-210">
                    {ui.text("inventory-211", "requests, receipts, adjustments")}
                  </div>
                </div>
                <div
                  className={ui.className("inventory-212", "kpi v101kpi")}
                  data-v101kp={"dlv"}
                  role={"button"}
                  tabIndex={"0"}
                  data-native-key="inventory-212"
                  onClick={(event) => ui.activate("inventory-212", event)}
                >
                  <div className={ui.className("inventory-213", "v")} data-native-key="inventory-213">
                    {ui.text("inventory-214", "1")}
                  </div>
                  <div className={ui.className("inventory-215", "l")} data-native-key="inventory-215">
                    {ui.text("inventory-216", "In transit")}
                  </div>
                  <div className={ui.className("inventory-217", "s")} data-native-key="inventory-217">
                    {ui.text("inventory-218", "dispatched, not yet delivered")}
                  </div>
                </div>
                <div
                  className={ui.className("inventory-219", "kpi v101kpi")}
                  data-v101kp={"dlv"}
                  role={"button"}
                  tabIndex={"0"}
                  data-native-key="inventory-219"
                  onClick={(event) => ui.activate("inventory-219", event)}
                >
                  <div className={ui.className("inventory-220", "v")} data-native-key="inventory-220">
                    {ui.text("inventory-221", "0")}
                  </div>
                  <div className={ui.className("inventory-222", "l")} data-native-key="inventory-222">
                    {ui.text("inventory-223", "Delivered this month")}
                  </div>
                </div>
              </div>
              <div className={ui.className("inventory-224", "v101bar")} data-native-key="inventory-224">
                <div
                  className={ui.className("inventory-225", "v101tabs")}
                  role={"tablist"}
                  data-native-key="inventory-225"
                  onClick={(event) => ui.activate("inventory-225", event)}
                >
                  <button
                    type={"button"}
                    role={"tab"}
                    data-v101tab={"stock"}
                    className={ui.className("inventory-226", "on")}
                    data-native-key="inventory-226"
                    onClick={(event) => ui.activate("inventory-226", event)}
                  >
                    {ui.text("inventory-227", "Stock")}
                  </button>
                  <button
                    type={"button"}
                    role={"tab"}
                    data-v101tab={"mv"}
                    className={ui.className("inventory-228", "")}
                    data-native-key="inventory-228"
                    onClick={(event) => ui.activate("inventory-228", event)}
                  >
                    {ui.text("inventory-229", "Movements")}
                  </button>
                  <button
                    type={"button"}
                    role={"tab"}
                    data-v101tab={"dlv"}
                    className={ui.className("inventory-230", "")}
                    data-native-key="inventory-230"
                    onClick={(event) => ui.activate("inventory-230", event)}
                  >
                    {ui.text("inventory-231", "Deliveries")}
                  </button>
                  <button
                    type={"button"}
                    role={"tab"}
                    data-v101tab={"sn"}
                    className={ui.className("inventory-232", "")}
                    data-native-key="inventory-232"
                    onClick={(event) => ui.activate("inventory-232", event)}
                  >
                    {ui.text("inventory-233", "Serial numbers")}
                  </button>
                </div>
                <div className={ui.className("inventory-234", "v101acts")} data-native-key="inventory-234">
                  <button
                    type={"button"}
                    className={ui.className("inventory-235", "btn sm")}
                    data-v101new={"issue"}
                    data-native-key="inventory-235"
                    onClick={(event) => ui.activate("inventory-235", event)}
                  >
                    {ui.text("inventory-236", "+ Request material")}
                  </button>
                  <button
                    type={"button"}
                    className={ui.className("inventory-237", "btn sm")}
                    data-v101new={"grn"}
                    data-native-key="inventory-237"
                    onClick={(event) => ui.activate("inventory-237", event)}
                  >
                    {ui.text("inventory-238", "+ Receive goods")}
                  </button>
                  <button
                    type={"button"}
                    className={ui.className("inventory-239", "btn sm")}
                    data-v101new={"xfer"}
                    data-native-key="inventory-239"
                    onClick={(event) => ui.activate("inventory-239", event)}
                  >
                    {ui.text("inventory-240", "+ Transfer")}
                  </button>
                  <button
                    type={"button"}
                    className={ui.className("inventory-241", "btn sm")}
                    data-v101new={"adj"}
                    data-native-key="inventory-241"
                    onClick={(event) => ui.activate("inventory-241", event)}
                  >
                    {ui.text("inventory-242", "+ Adjust stock")}
                  </button>
                </div>
              </div>
              <div className={ui.className("inventory-243", "v101body")} data-native-key="inventory-243">
                <div className={ui.className("inventory-244", "v101f")} data-native-key="inventory-244">
                  <input
                    className={ui.className("inventory-245", "input v101q")}
                    placeholder={"Search items or SKU…"}
                    data-native-key="inventory-245"
                    value={ui.value("inventory-245", "")}
                    onChange={(event) => ui.change("inventory-245", event.target.value, event)}
                  />
                  <select
                    className={ui.className("inventory-246", "select v101wh")}
                    data-native-key="inventory-246"
                    value={ui.value("inventory-246", "")}
                    onChange={(event) => ui.change("inventory-246", event.target.value, event)}
                  >
                    <option data-native-key="inventory-247">
                      {ui.text("inventory-248", "Both warehouses")}
                    </option>
                    <option data-native-key="inventory-249">
                      {ui.text("inventory-250", "LB Nagar warehouse")}
                    </option>
                    <option data-native-key="inventory-251">
                      {ui.text("inventory-252", "Dulapally warehouse")}
                    </option>
                  </select>
                  <select
                    className={ui.className("inventory-253", "select v101cat")}
                    data-native-key="inventory-253"
                    value={ui.value("inventory-253", "")}
                    onChange={(event) => ui.change("inventory-253", event.target.value, event)}
                  >
                    <option data-native-key="inventory-254">
                      {ui.text("inventory-255", "All categories")}
                    </option>
                    <option data-native-key="inventory-256">{ui.text("inventory-257", "Burners")}</option>
                    <option data-native-key="inventory-258">
                      {ui.text("inventory-259", "Detection & safety")}
                    </option>
                    <option data-native-key="inventory-260">
                      {ui.text("inventory-261", "Filters & strainers")}
                    </option>
                    <option data-native-key="inventory-262">
                      {ui.text("inventory-263", "Gas trains & controls")}
                    </option>
                    <option data-native-key="inventory-264">
                      {ui.text("inventory-265", "Gauges & instruments")}
                    </option>
                    <option data-native-key="inventory-266">
                      {ui.text("inventory-267", "Manifolds & LOT")}
                    </option>
                    <option data-native-key="inventory-268">{ui.text("inventory-269", "Regulators")}</option>
                    <option data-native-key="inventory-270">{ui.text("inventory-271", "Valves")}</option>
                    <option data-native-key="inventory-272">{ui.text("inventory-273", "Vaporisers")}</option>
                  </select>
                  <label className={ui.className("inventory-274", "v101chk")} data-native-key="inventory-274">
                    <input
                      type={"checkbox"}
                      className={ui.className("inventory-275", "v101low")}
                      data-native-key="inventory-275"
                      checked={ui.checked("inventory-275", false)}
                      onChange={(event) => ui.change("inventory-275", event.target.checked, event)}
                    />
                    {ui.text("inventory-276", " Below reorder level")}
                  </label>
                  <label className={ui.className("inventory-277", "v101chk")} data-native-key="inventory-277">
                    <input
                      type={"checkbox"}
                      className={ui.className("inventory-278", "v101all")}
                      data-native-key="inventory-278"
                      checked={ui.checked("inventory-278", false)}
                      onChange={(event) => ui.change("inventory-278", event.target.checked, event)}
                    />
                    {ui.text("inventory-279", " Show all 928 master items")}
                  </label>
                  <span
                    className={ui.className("inventory-280", "muted v101cnt")}
                    data-native-key="inventory-280"
                  >
                    {ui.text("inventory-281", "15 items")}
                  </span>
                </div>
                <div className={ui.className("inventory-282", "tablewrap")} data-native-key="inventory-282">
                  <table className={ui.className("inventory-283", "v101tbl")} data-native-key="inventory-283">
                    <thead data-native-key="inventory-284">
                      <tr
                        data-native-key="inventory-285"
                        onClick={(event) => ui.activate("inventory-285", event)}
                      >
                        <th
                          className={ui.className("inventory-286", "gs-h")}
                          tabIndex={"0"}
                          title={"Sort by Item"}
                          aria-sort={"none"}
                          data-native-key="inventory-286"
                          onClick={(event) => ui.activate("inventory-286", event)}
                        >
                          {ui.text("inventory-287", "Item")}
                        </th>
                        <th
                          className={ui.className("inventory-288", "gs-h")}
                          tabIndex={"0"}
                          title={"Sort by Category"}
                          aria-sort={"none"}
                          data-native-key="inventory-288"
                          onClick={(event) => ui.activate("inventory-288", event)}
                        >
                          {ui.text("inventory-289", "Category")}
                        </th>
                        <th
                          className={ui.className("inventory-290", "r gs-h")}
                          tabIndex={"0"}
                          title={"Sort by LB Nagar"}
                          aria-sort={"none"}
                          data-native-key="inventory-290"
                          onClick={(event) => ui.activate("inventory-290", event)}
                        >
                          {ui.text("inventory-291", "LB Nagar")}
                        </th>
                        <th
                          className={ui.className("inventory-292", "r gs-h")}
                          tabIndex={"0"}
                          title={"Sort by Dulapally"}
                          aria-sort={"none"}
                          data-native-key="inventory-292"
                          onClick={(event) => ui.activate("inventory-292", event)}
                        >
                          {ui.text("inventory-293", "Dulapally")}
                        </th>
                        <th
                          className={ui.className("inventory-294", "r gs-h")}
                          tabIndex={"0"}
                          title={"Sort by In transit"}
                          aria-sort={"none"}
                          data-native-key="inventory-294"
                          onClick={(event) => ui.activate("inventory-294", event)}
                        >
                          {ui.text("inventory-295", "In transit")}
                        </th>
                        <th
                          className={ui.className("inventory-296", "r gs-h")}
                          tabIndex={"0"}
                          title={"Sort by Available"}
                          aria-sort={"none"}
                          data-native-key="inventory-296"
                          onClick={(event) => ui.activate("inventory-296", event)}
                        >
                          {ui.text("inventory-297", "Available")}
                        </th>
                        <th
                          className={ui.className("inventory-298", "r gs-h")}
                          tabIndex={"0"}
                          title={"Sort by Reorder at"}
                          aria-sort={"none"}
                          data-native-key="inventory-298"
                          onClick={(event) => ui.activate("inventory-298", event)}
                        >
                          {ui.text("inventory-299", "Reorder at")}
                        </th>
                        <th
                          className={ui.className("inventory-300", "r gs-h")}
                          tabIndex={"0"}
                          title={"Sort by Avg cost"}
                          aria-sort={"none"}
                          data-native-key="inventory-300"
                          onClick={(event) => ui.activate("inventory-300", event)}
                        >
                          {ui.text("inventory-301", "Avg cost")}
                        </th>
                        <th
                          className={ui.className("inventory-302", "r gs-h")}
                          tabIndex={"0"}
                          title={"Sort by Value"}
                          aria-sort={"none"}
                          data-native-key="inventory-302"
                          onClick={(event) => ui.activate("inventory-302", event)}
                        >
                          {ui.text("inventory-303", "Value")}
                        </th>
                      </tr>
                    </thead>
                    <tbody data-native-key="inventory-304">
                      {ui.rows(
                        "inventory-304",
                        <>
                          {ui.visible("inventory-305") && (
                            <tr
                              className={ui.className("inventory-305", "v101row")}
                              data-v101item={'1/2" Omega M x F T Handle Ball valve'}
                              data-native-key="inventory-305"
                              onClick={(event) => ui.activate("inventory-305", event)}
                            >
                              <td data-native-key="inventory-306">
                                <b
                                  className={ui.className("inventory-307", "co")}
                                  data-native-key="inventory-307"
                                >
                                  {ui.text("inventory-308", '1/2" Omega M x F T Handle Ball valve')}
                                </b>
                                <span
                                  className={ui.className("inventory-309", "sub mono")}
                                  data-native-key="inventory-309"
                                >
                                  {ui.text("inventory-310", "no SKU · HSN 8481 · No.")}
                                </span>
                              </td>
                              <td data-native-key="inventory-311">
                                {ui.text("inventory-312", "Valves")}
                                <span
                                  className={ui.className("inventory-313", "sub")}
                                  data-native-key="inventory-313"
                                >
                                  {ui.text(
                                    "inventory-314",
                                    "Ball valves – stainless & brass (Omega, threaded)",
                                  )}
                                </span>
                              </td>
                              <td
                                className={ui.className("inventory-315", "r mono")}
                                data-native-key="inventory-315"
                              >
                                {ui.text("inventory-316", "30")}
                                <span
                                  className={ui.className("inventory-317", "sub")}
                                  data-native-key="inventory-317"
                                >
                                  {ui.text("inventory-318", "4 reserved")}
                                </span>
                              </td>
                              <td
                                className={ui.className("inventory-319", "r mono")}
                                data-native-key="inventory-319"
                              >
                                <span
                                  className={ui.className("inventory-320", "muted")}
                                  data-native-key="inventory-320"
                                >
                                  {ui.text("inventory-321", "0")}
                                </span>
                              </td>
                              <td
                                className={ui.className("inventory-322", "r mono")}
                                data-native-key="inventory-322"
                              >
                                <span
                                  className={ui.className("inventory-323", "muted")}
                                  data-native-key="inventory-323"
                                >
                                  {ui.text("inventory-324", "—")}
                                </span>
                              </td>
                              <td
                                className={ui.className("inventory-325", "r mono")}
                                data-native-key="inventory-325"
                              >
                                <b data-native-key="inventory-326">{ui.text("inventory-327", "26")}</b>
                              </td>
                              <td
                                className={ui.className("inventory-328", "r mono")}
                                data-native-key="inventory-328"
                              >
                                {ui.text("inventory-329", "10")}
                              </td>
                              <td
                                className={ui.className("inventory-330", "r mono")}
                                data-native-key="inventory-330"
                              >
                                {ui.text("inventory-331", "₹1,275.00")}
                              </td>
                              <td
                                className={ui.className("inventory-332", "r mono")}
                                data-native-key="inventory-332"
                              >
                                {ui.text("inventory-333", "₹38,250.00")}
                              </td>
                            </tr>
                          )}
                          {ui.visible("inventory-334") && (
                            <tr
                              className={ui.className("inventory-334", "v101row")}
                              data-v101item={"10 Point VOT Manifold"}
                              data-native-key="inventory-334"
                              onClick={(event) => ui.activate("inventory-334", event)}
                            >
                              <td data-native-key="inventory-335">
                                <b
                                  className={ui.className("inventory-336", "co")}
                                  data-native-key="inventory-336"
                                >
                                  {ui.text("inventory-337", "10 Point VOT Manifold")}
                                </b>
                                <span
                                  className={ui.className("inventory-338", "sub mono")}
                                  data-native-key="inventory-338"
                                >
                                  {ui.text("inventory-339", "no SKU · HSN 73041190 · No.")}
                                </span>
                              </td>
                              <td data-native-key="inventory-340">
                                {ui.text("inventory-341", "Manifolds & LOT")}
                                <span
                                  className={ui.className("inventory-342", "sub")}
                                  data-native-key="inventory-342"
                                >
                                  {ui.text("inventory-343", "VOT manifolds")}
                                </span>
                              </td>
                              <td
                                className={ui.className("inventory-344", "r mono")}
                                data-native-key="inventory-344"
                              >
                                <span
                                  className={ui.className("inventory-345", "muted")}
                                  data-native-key="inventory-345"
                                >
                                  {ui.text("inventory-346", "0")}
                                </span>
                              </td>
                              <td
                                className={ui.className("inventory-347", "r mono")}
                                data-native-key="inventory-347"
                              >
                                {ui.text("inventory-348", "4")}
                              </td>
                              <td
                                className={ui.className("inventory-349", "r mono")}
                                data-native-key="inventory-349"
                              >
                                <span
                                  className={ui.className("inventory-350", "muted")}
                                  data-native-key="inventory-350"
                                >
                                  {ui.text("inventory-351", "—")}
                                </span>
                              </td>
                              <td
                                className={ui.className("inventory-352", "r mono")}
                                data-native-key="inventory-352"
                              >
                                <b data-native-key="inventory-353">{ui.text("inventory-354", "4")}</b>
                              </td>
                              <td
                                className={ui.className("inventory-355", "r mono")}
                                data-native-key="inventory-355"
                              >
                                {ui.text("inventory-356", "2")}
                              </td>
                              <td
                                className={ui.className("inventory-357", "r mono")}
                                data-native-key="inventory-357"
                              >
                                {ui.text("inventory-358", "₹2,000.00")}
                              </td>
                              <td
                                className={ui.className("inventory-359", "r mono")}
                                data-native-key="inventory-359"
                              >
                                {ui.text("inventory-360", "₹8,000.00")}
                              </td>
                            </tr>
                          )}
                          {ui.visible("inventory-361") && (
                            <tr
                              className={ui.className("inventory-361", "v101row")}
                              data-v101item={
                                "2+2 Cyl Manifold with Ambient Air Vaporizer 15Kg/hr with Stand by regulation"
                              }
                              data-native-key="inventory-361"
                              onClick={(event) => ui.activate("inventory-361", event)}
                            >
                              <td data-native-key="inventory-362">
                                <b
                                  className={ui.className("inventory-363", "co")}
                                  data-native-key="inventory-363"
                                >
                                  {ui.text(
                                    "inventory-364",
                                    "2+2 Cyl Manifold with Ambient Air Vaporizer 15Kg/hr with Stand by regulation",
                                  )}
                                </b>
                                <span
                                  className={ui.className("inventory-365", "sub mono")}
                                  data-native-key="inventory-365"
                                >
                                  {ui.text("inventory-366", "no SKU · HSN 841950 · No. · ")}
                                  <span
                                    className={ui.className("inventory-367", "v101sn")}
                                    data-native-key="inventory-367"
                                  >
                                    {ui.text("inventory-368", "serial nos.")}
                                  </span>
                                </span>
                              </td>
                              <td data-native-key="inventory-369">
                                {ui.text("inventory-370", "Vaporisers")}
                                <span
                                  className={ui.className("inventory-371", "sub")}
                                  data-native-key="inventory-371"
                                >
                                  {ui.text("inventory-372", "Manifold + vaporiser packages")}
                                </span>
                              </td>
                              <td
                                className={ui.className("inventory-373", "r mono")}
                                data-native-key="inventory-373"
                              >
                                <span
                                  className={ui.className("inventory-374", "muted")}
                                  data-native-key="inventory-374"
                                >
                                  {ui.text("inventory-375", "0")}
                                </span>
                              </td>
                              <td
                                className={ui.className("inventory-376", "r mono")}
                                data-native-key="inventory-376"
                              >
                                {ui.text("inventory-377", "1")}
                              </td>
                              <td
                                className={ui.className("inventory-378", "r mono")}
                                data-native-key="inventory-378"
                              >
                                <span
                                  className={ui.className("inventory-379", "muted")}
                                  data-native-key="inventory-379"
                                >
                                  {ui.text("inventory-380", "—")}
                                </span>
                              </td>
                              <td
                                className={ui.className("inventory-381", "r mono")}
                                data-native-key="inventory-381"
                              >
                                <b data-native-key="inventory-382">{ui.text("inventory-383", "1")}</b>
                              </td>
                              <td
                                className={ui.className("inventory-384", "r mono")}
                                data-native-key="inventory-384"
                              >
                                {ui.text("inventory-385", "1")}
                              </td>
                              <td
                                className={ui.className("inventory-386", "r mono")}
                                data-native-key="inventory-386"
                              >
                                {ui.text("inventory-387", "₹1,87,544.00")}
                              </td>
                              <td
                                className={ui.className("inventory-388", "r mono")}
                                data-native-key="inventory-388"
                              >
                                {ui.text("inventory-389", "₹1,87,544.00")}
                              </td>
                            </tr>
                          )}
                          {ui.visible("inventory-390") && (
                            <tr
                              className={ui.className("inventory-390", "v101row")}
                              data-v101item={'3/8" Omega Enolgas ball valve M x F'}
                              data-native-key="inventory-390"
                              onClick={(event) => ui.activate("inventory-390", event)}
                            >
                              <td data-native-key="inventory-391">
                                <b
                                  className={ui.className("inventory-392", "co")}
                                  data-native-key="inventory-392"
                                >
                                  {ui.text("inventory-393", '3/8" Omega Enolgas ball valve M x F')}
                                </b>
                                <span
                                  className={ui.className("inventory-394", "sub mono")}
                                  data-native-key="inventory-394"
                                >
                                  {ui.text("inventory-395", "no SKU · HSN 8481 · No.")}
                                </span>
                              </td>
                              <td data-native-key="inventory-396">
                                {ui.text("inventory-397", "Valves")}
                                <span
                                  className={ui.className("inventory-398", "sub")}
                                  data-native-key="inventory-398"
                                >
                                  {ui.text(
                                    "inventory-399",
                                    "Ball valves – stainless & brass (Omega, threaded)",
                                  )}
                                </span>
                              </td>
                              <td
                                className={ui.className("inventory-400", "r mono")}
                                data-native-key="inventory-400"
                              >
                                <span
                                  className={ui.className("inventory-401", "muted")}
                                  data-native-key="inventory-401"
                                >
                                  {ui.text("inventory-402", "0")}
                                </span>
                              </td>
                              <td
                                className={ui.className("inventory-403", "r mono")}
                                data-native-key="inventory-403"
                              >
                                {ui.text("inventory-404", "12")}
                              </td>
                              <td
                                className={ui.className("inventory-405", "r mono")}
                                data-native-key="inventory-405"
                              >
                                <span
                                  className={ui.className("inventory-406", "muted")}
                                  data-native-key="inventory-406"
                                >
                                  {ui.text("inventory-407", "—")}
                                </span>
                              </td>
                              <td
                                className={ui.className("inventory-408", "r mono")}
                                data-native-key="inventory-408"
                              >
                                <b data-native-key="inventory-409">{ui.text("inventory-410", "12")}</b>
                              </td>
                              <td
                                className={ui.className("inventory-411", "r mono")}
                                data-native-key="inventory-411"
                              >
                                {ui.text("inventory-412", "10")}
                              </td>
                              <td
                                className={ui.className("inventory-413", "r mono")}
                                data-native-key="inventory-413"
                              >
                                {ui.text("inventory-414", "₹820.00")}
                              </td>
                              <td
                                className={ui.className("inventory-415", "r mono")}
                                data-native-key="inventory-415"
                              >
                                {ui.text("inventory-416", "₹9,840.00")}
                              </td>
                            </tr>
                          )}
                          {ui.visible("inventory-417") && (
                            <tr
                              className={ui.className("inventory-417", "v101row")}
                              data-v101item={
                                "Class 300 Fire Safe ball Valve,Y Strainer, Sight Glass Indicator for LPG Liquid Line 25MM"
                              }
                              data-native-key="inventory-417"
                              onClick={(event) => ui.activate("inventory-417", event)}
                            >
                              <td data-native-key="inventory-418">
                                <b
                                  className={ui.className("inventory-419", "co")}
                                  data-native-key="inventory-419"
                                >
                                  {ui.text(
                                    "inventory-420",
                                    "Class 300 Fire Safe ball Valve,Y Strainer, Sight Glass Indicator for LPG Liquid Line 25MM",
                                  )}
                                </b>
                                <span
                                  className={ui.className("inventory-421", "sub mono")}
                                  data-native-key="inventory-421"
                                >
                                  {ui.text("inventory-422", "AVIN-0005 · HSN 848100 · No.")}
                                </span>
                              </td>
                              <td data-native-key="inventory-423">
                                {ui.text("inventory-424", "Filters & strainers")}
                                <span
                                  className={ui.className("inventory-425", "sub")}
                                  data-native-key="inventory-425"
                                >
                                  {ui.text(
                                    "inventory-426",
                                    "Liquid-line filter skids (valve + strainer + sight glass)",
                                  )}
                                </span>
                              </td>
                              <td
                                className={ui.className("inventory-427", "r mono")}
                                data-native-key="inventory-427"
                              >
                                {ui.text("inventory-428", "2")}
                              </td>
                              <td
                                className={ui.className("inventory-429", "r mono")}
                                data-native-key="inventory-429"
                              >
                                <span
                                  className={ui.className("inventory-430", "muted")}
                                  data-native-key="inventory-430"
                                >
                                  {ui.text("inventory-431", "0")}
                                </span>
                              </td>
                              <td
                                className={ui.className("inventory-432", "r mono")}
                                data-native-key="inventory-432"
                              >
                                <span
                                  className={ui.className("inventory-433", "muted")}
                                  data-native-key="inventory-433"
                                >
                                  {ui.text("inventory-434", "—")}
                                </span>
                              </td>
                              <td
                                className={ui.className("inventory-435", "r mono")}
                                data-native-key="inventory-435"
                              >
                                <b data-native-key="inventory-436">{ui.text("inventory-437", "2")}</b>
                              </td>
                              <td
                                className={ui.className("inventory-438", "r mono")}
                                data-native-key="inventory-438"
                              >
                                {ui.text("inventory-439", "1")}
                              </td>
                              <td
                                className={ui.className("inventory-440", "r mono")}
                                data-native-key="inventory-440"
                              >
                                {ui.text("inventory-441", "₹23,506.00")}
                              </td>
                              <td
                                className={ui.className("inventory-442", "r mono")}
                                data-native-key="inventory-442"
                              >
                                {ui.text("inventory-443", "₹47,012.00")}
                              </td>
                            </tr>
                          )}
                          {ui.visible("inventory-444") && (
                            <tr
                              className={ui.className("inventory-444", "v101row")}
                              data-v101item={"FM060000-D20 Madas Make, Gas Filter"}
                              data-native-key="inventory-444"
                              onClick={(event) => ui.activate("inventory-444", event)}
                            >
                              <td data-native-key="inventory-445">
                                <b
                                  className={ui.className("inventory-446", "co")}
                                  data-native-key="inventory-446"
                                >
                                  {ui.text("inventory-447", "FM060000-D20 Madas Make, Gas Filter")}
                                </b>
                                <span
                                  className={ui.className("inventory-448", "sub mono")}
                                  data-native-key="inventory-448"
                                >
                                  {ui.text("inventory-449", "no SKU · HSN 84169000 · No.")}
                                </span>
                              </td>
                              <td data-native-key="inventory-450">
                                {ui.text("inventory-451", "Filters & strainers")}
                                <span
                                  className={ui.className("inventory-452", "sub")}
                                  data-native-key="inventory-452"
                                >
                                  {ui.text("inventory-453", "Gas filters & filter elements")}
                                </span>
                              </td>
                              <td
                                className={ui.className("inventory-454", "r mono")}
                                data-native-key="inventory-454"
                              >
                                <span
                                  className={ui.className("inventory-455", "muted")}
                                  data-native-key="inventory-455"
                                >
                                  {ui.text("inventory-456", "0")}
                                </span>
                              </td>
                              <td
                                className={ui.className("inventory-457", "r mono")}
                                data-native-key="inventory-457"
                              >
                                {ui.text("inventory-458", "24")}
                              </td>
                              <td
                                className={ui.className("inventory-459", "r mono")}
                                data-native-key="inventory-459"
                              >
                                {ui.text("inventory-460", "2")}
                              </td>
                              <td
                                className={ui.className("inventory-461", "r mono")}
                                data-native-key="inventory-461"
                              >
                                <b data-native-key="inventory-462">{ui.text("inventory-463", "24")}</b>
                              </td>
                              <td
                                className={ui.className("inventory-464", "r mono")}
                                data-native-key="inventory-464"
                              >
                                {ui.text("inventory-465", "10")}
                              </td>
                              <td
                                className={ui.className("inventory-466", "r mono")}
                                data-native-key="inventory-466"
                              >
                                {ui.text("inventory-467", "₹3,049.65")}
                              </td>
                              <td
                                className={ui.className("inventory-468", "r mono")}
                                data-native-key="inventory-468"
                              >
                                {ui.text("inventory-469", "₹73,191.60")}
                              </td>
                            </tr>
                          )}
                          {ui.visible("inventory-470") && (
                            <tr
                              className={ui.className("inventory-470", "v101row")}
                              data-v101item={"GAS MULTI BLOCK"}
                              data-native-key="inventory-470"
                              onClick={(event) => ui.activate("inventory-470", event)}
                            >
                              <td data-native-key="inventory-471">
                                <b
                                  className={ui.className("inventory-472", "co")}
                                  data-native-key="inventory-472"
                                >
                                  {ui.text("inventory-473", "GAS MULTI BLOCK")}
                                </b>
                                <span
                                  className={ui.className("inventory-474", "sub mono")}
                                  data-native-key="inventory-474"
                                >
                                  {ui.text("inventory-475", "no SKU · HSN 996812 · No.")}
                                </span>
                              </td>
                              <td data-native-key="inventory-476">
                                {ui.text("inventory-477", "Gas trains & controls")}
                                <span
                                  className={ui.className("inventory-478", "sub")}
                                  data-native-key="inventory-478"
                                >
                                  {ui.text("inventory-479", "Gas trains & multiblocks")}
                                </span>
                              </td>
                              <td
                                className={ui.className("inventory-480", "r mono")}
                                data-native-key="inventory-480"
                              >
                                {ui.text("inventory-481", "2")}
                              </td>
                              <td
                                className={ui.className("inventory-482", "r mono")}
                                data-native-key="inventory-482"
                              >
                                <span
                                  className={ui.className("inventory-483", "muted")}
                                  data-native-key="inventory-483"
                                >
                                  {ui.text("inventory-484", "0")}
                                </span>
                              </td>
                              <td
                                className={ui.className("inventory-485", "r mono")}
                                data-native-key="inventory-485"
                              >
                                <span
                                  className={ui.className("inventory-486", "muted")}
                                  data-native-key="inventory-486"
                                >
                                  {ui.text("inventory-487", "—")}
                                </span>
                              </td>
                              <td
                                className={ui.className("inventory-488", "r mono")}
                                data-native-key="inventory-488"
                              >
                                <b data-native-key="inventory-489">{ui.text("inventory-490", "2")}</b>
                              </td>
                              <td
                                className={ui.className("inventory-491", "r mono")}
                                data-native-key="inventory-491"
                              >
                                {ui.text("inventory-492", "2")}
                              </td>
                              <td
                                className={ui.className("inventory-493", "r mono")}
                                data-native-key="inventory-493"
                              >
                                {ui.text("inventory-494", "₹29,500.00")}
                              </td>
                              <td
                                className={ui.className("inventory-495", "r mono")}
                                data-native-key="inventory-495"
                              >
                                {ui.text("inventory-496", "₹59,000.00")}
                              </td>
                            </tr>
                          )}
                          {ui.visible("inventory-497") && (
                            <tr
                              className={ui.className("inventory-497", "v101row")}
                              data-v101item={"Glycerin Filled Bourdon Tube Pressure Gauge 0 to 21 Kg/cm2"}
                              data-native-key="inventory-497"
                              onClick={(event) => ui.activate("inventory-497", event)}
                            >
                              <td data-native-key="inventory-498">
                                <b
                                  className={ui.className("inventory-499", "co")}
                                  data-native-key="inventory-499"
                                >
                                  {ui.text(
                                    "inventory-500",
                                    "Glycerin Filled Bourdon Tube Pressure Gauge 0 to 21 Kg/cm2",
                                  )}
                                </b>
                                <span
                                  className={ui.className("inventory-501", "sub mono")}
                                  data-native-key="inventory-501"
                                >
                                  {ui.text("inventory-502", "LOTMF-PG21IPN40-2210 · HSN 90262000 · No.")}
                                </span>
                              </td>
                              <td data-native-key="inventory-503">
                                {ui.text("inventory-504", "Gauges & instruments")}
                                <span
                                  className={ui.className("inventory-505", "sub")}
                                  data-native-key="inventory-505"
                                >
                                  {ui.text("inventory-506", "Pressure gauges")}
                                </span>
                              </td>
                              <td
                                className={ui.className("inventory-507", "r mono")}
                                data-native-key="inventory-507"
                              >
                                {ui.text("inventory-508", "6")}
                              </td>
                              <td
                                className={ui.className("inventory-509", "r mono")}
                                data-native-key="inventory-509"
                              >
                                {ui.text("inventory-510", "6")}
                              </td>
                              <td
                                className={ui.className("inventory-511", "r mono")}
                                data-native-key="inventory-511"
                              >
                                <span
                                  className={ui.className("inventory-512", "muted")}
                                  data-native-key="inventory-512"
                                >
                                  {ui.text("inventory-513", "—")}
                                </span>
                              </td>
                              <td
                                className={ui.className("inventory-514", "r mono")}
                                data-native-key="inventory-514"
                              >
                                <b data-native-key="inventory-515">{ui.text("inventory-516", "12")}</b>
                              </td>
                              <td
                                className={ui.className("inventory-517", "r mono")}
                                data-native-key="inventory-517"
                              >
                                {ui.text("inventory-518", "6")}
                              </td>
                              <td
                                className={ui.className("inventory-519", "r mono")}
                                data-native-key="inventory-519"
                              >
                                {ui.text("inventory-520", "₹1,620.00")}
                              </td>
                              <td
                                className={ui.className("inventory-521", "r mono")}
                                data-native-key="inventory-521"
                              >
                                {ui.text("inventory-522", "₹19,440.00")}
                              </td>
                            </tr>
                          )}
                          {ui.visible("inventory-523") && (
                            <tr
                              className={ui.className("inventory-523", "v101row")}
                              data-v101item={
                                "Pop Action Type Safety Relief Valve 16 Bar with Isolation Valve"
                              }
                              data-native-key="inventory-523"
                              onClick={(event) => ui.activate("inventory-523", event)}
                            >
                              <td data-native-key="inventory-524">
                                <b
                                  className={ui.className("inventory-525", "co")}
                                  data-native-key="inventory-525"
                                >
                                  {ui.text(
                                    "inventory-526",
                                    "Pop Action Type Safety Relief Valve 16 Bar with Isolation Valve",
                                  )}
                                </b>
                                <span
                                  className={ui.className("inventory-527", "sub mono")}
                                  data-native-key="inventory-527"
                                >
                                  {ui.text("inventory-528", "LOTMF-PSRV1516-2210 · HSN 848140 · No.")}
                                </span>
                              </td>
                              <td data-native-key="inventory-529">
                                {ui.text("inventory-530", "Detection & safety")}
                                <span
                                  className={ui.className("inventory-531", "sub")}
                                  data-native-key="inventory-531"
                                >
                                  {ui.text("inventory-532", "Safety relief & pop-action valves")}
                                </span>
                              </td>
                              <td
                                className={ui.className("inventory-533", "r mono")}
                                data-native-key="inventory-533"
                              >
                                {ui.text("inventory-534", "6")}
                              </td>
                              <td
                                className={ui.className("inventory-535", "r mono")}
                                data-native-key="inventory-535"
                              >
                                {ui.text("inventory-536", "2")}
                              </td>
                              <td
                                className={ui.className("inventory-537", "r mono")}
                                data-native-key="inventory-537"
                              >
                                {ui.text("inventory-538", "2")}
                              </td>
                              <td
                                className={ui.className("inventory-539", "r mono")}
                                data-native-key="inventory-539"
                              >
                                <b data-native-key="inventory-540">{ui.text("inventory-541", "8")}</b>
                              </td>
                              <td
                                className={ui.className("inventory-542", "r mono")}
                                data-native-key="inventory-542"
                              >
                                {ui.text("inventory-543", "4")}
                              </td>
                              <td
                                className={ui.className("inventory-544", "r mono")}
                                data-native-key="inventory-544"
                              >
                                {ui.text("inventory-545", "₹4,700.00")}
                              </td>
                              <td
                                className={ui.className("inventory-546", "r mono")}
                                data-native-key="inventory-546"
                              >
                                {ui.text("inventory-547", "₹37,600.00")}
                              </td>
                            </tr>
                          )}
                          {ui.visible("inventory-548") && (
                            <tr
                              className={ui.className("inventory-548", "v101row")}
                              data-v101item={"Pressure Gauge 0 - 400 m Bar"}
                              data-native-key="inventory-548"
                              onClick={(event) => ui.activate("inventory-548", event)}
                            >
                              <td data-native-key="inventory-549">
                                <b
                                  className={ui.className("inventory-550", "co")}
                                  data-native-key="inventory-550"
                                >
                                  {ui.text("inventory-551", "Pressure Gauge 0 - 400 m Bar")}
                                </b>
                                <span
                                  className={ui.className("inventory-552", "sub mono")}
                                  data-native-key="inventory-552"
                                >
                                  {ui.text("inventory-553", "VSSPG-400LP · HSN 90262000 · No.")}
                                </span>
                              </td>
                              <td data-native-key="inventory-554">
                                {ui.text("inventory-555", "Gauges & instruments")}
                                <span
                                  className={ui.className("inventory-556", "sub")}
                                  data-native-key="inventory-556"
                                >
                                  {ui.text("inventory-557", "Pressure gauges")}
                                </span>
                              </td>
                              <td
                                className={ui.className("inventory-558", "r mono")}
                                data-native-key="inventory-558"
                              >
                                {ui.text("inventory-559", "8")}
                              </td>
                              <td
                                className={ui.className("inventory-560", "r mono")}
                                data-native-key="inventory-560"
                              >
                                {ui.text("inventory-561", "4")}
                              </td>
                              <td
                                className={ui.className("inventory-562", "r mono")}
                                data-native-key="inventory-562"
                              >
                                <span
                                  className={ui.className("inventory-563", "muted")}
                                  data-native-key="inventory-563"
                                >
                                  {ui.text("inventory-564", "—")}
                                </span>
                              </td>
                              <td
                                className={ui.className("inventory-565", "r mono")}
                                data-native-key="inventory-565"
                              >
                                <b data-native-key="inventory-566">{ui.text("inventory-567", "12")}</b>
                              </td>
                              <td
                                className={ui.className("inventory-568", "r mono")}
                                data-native-key="inventory-568"
                              >
                                {ui.text("inventory-569", "6")}
                              </td>
                              <td
                                className={ui.className("inventory-570", "r mono")}
                                data-native-key="inventory-570"
                              >
                                {ui.text("inventory-571", "₹1,740.00")}
                              </td>
                              <td
                                className={ui.className("inventory-572", "r mono")}
                                data-native-key="inventory-572"
                              >
                                {ui.text("inventory-573", "₹20,880.00")}
                              </td>
                            </tr>
                          )}
                          {ui.visible("inventory-574") && (
                            <tr
                              className={ui.className("inventory-574", "v101row")}
                              data-v101item={
                                "Pressure Reducing Station from 6 Bar to 30 mBar for flow up to 60 kg/hr"
                              }
                              data-native-key="inventory-574"
                              onClick={(event) => ui.activate("inventory-574", event)}
                            >
                              <td data-native-key="inventory-575">
                                <b
                                  className={ui.className("inventory-576", "co")}
                                  data-native-key="inventory-576"
                                >
                                  {ui.text(
                                    "inventory-577",
                                    "Pressure Reducing Station from 6 Bar to 30 mBar for flow up to 60 kg/hr",
                                  )}
                                </b>
                                <span
                                  className={ui.className("inventory-578", "sub mono")}
                                  data-native-key="inventory-578"
                                >
                                  {ui.text("inventory-579", "no SKU · HSN 90321090 · No. · ")}
                                  <span
                                    className={ui.className("inventory-580", "v101sn")}
                                    data-native-key="inventory-580"
                                  >
                                    {ui.text("inventory-581", "serial nos.")}
                                  </span>
                                </span>
                              </td>
                              <td data-native-key="inventory-582">
                                {ui.text("inventory-583", "Regulators")}
                                <span
                                  className={ui.className("inventory-584", "sub")}
                                  data-native-key="inventory-584"
                                >
                                  {ui.text("inventory-585", "Pressure reducing stations (Regu Right)")}
                                </span>
                              </td>
                              <td
                                className={ui.className("inventory-586", "r mono")}
                                data-native-key="inventory-586"
                              >
                                {ui.text("inventory-587", "2")}
                                <span
                                  className={ui.className("inventory-588", "sub")}
                                  data-native-key="inventory-588"
                                >
                                  {ui.text("inventory-589", "1 reserved")}
                                </span>
                              </td>
                              <td
                                className={ui.className("inventory-590", "r mono")}
                                data-native-key="inventory-590"
                              >
                                {ui.text("inventory-591", "1")}
                              </td>
                              <td
                                className={ui.className("inventory-592", "r mono")}
                                data-native-key="inventory-592"
                              >
                                <span
                                  className={ui.className("inventory-593", "muted")}
                                  data-native-key="inventory-593"
                                >
                                  {ui.text("inventory-594", "—")}
                                </span>
                              </td>
                              <td
                                className={ui.className("inventory-595", "r mono")}
                                data-native-key="inventory-595"
                              >
                                <b data-native-key="inventory-596">{ui.text("inventory-597", "2")}</b>
                              </td>
                              <td
                                className={ui.className("inventory-598", "r mono")}
                                data-native-key="inventory-598"
                              >
                                {ui.text("inventory-599", "2")}
                              </td>
                              <td
                                className={ui.className("inventory-600", "r mono")}
                                data-native-key="inventory-600"
                              >
                                {ui.text("inventory-601", "₹29,290.00")}
                              </td>
                              <td
                                className={ui.className("inventory-602", "r mono")}
                                data-native-key="inventory-602"
                              >
                                {ui.text("inventory-603", "₹87,870.00")}
                              </td>
                            </tr>
                          )}
                          {ui.visible("inventory-604") && (
                            <tr
                              className={ui.className("inventory-604", "v101row")}
                              data-v101item={"Regu Right Pressure Reducing Station - 16ERG1EGF15025"}
                              data-native-key="inventory-604"
                              onClick={(event) => ui.activate("inventory-604", event)}
                            >
                              <td data-native-key="inventory-605">
                                <b
                                  className={ui.className("inventory-606", "co")}
                                  data-native-key="inventory-606"
                                >
                                  {ui.text(
                                    "inventory-607",
                                    "Regu Right Pressure Reducing Station - 16ERG1EGF15025",
                                  )}
                                </b>
                                <span
                                  className={ui.className("inventory-608", "sub mono")}
                                  data-native-key="inventory-608"
                                >
                                  {ui.text("inventory-609", "APR2-16ERG1EGF15025 · HSN 903210 · No. · ")}
                                  <span
                                    className={ui.className("inventory-610", "v101sn")}
                                    data-native-key="inventory-610"
                                  >
                                    {ui.text("inventory-611", "serial nos.")}
                                  </span>
                                </span>
                              </td>
                              <td data-native-key="inventory-612">
                                {ui.text("inventory-613", "Regulators")}
                                <span
                                  className={ui.className("inventory-614", "sub")}
                                  data-native-key="inventory-614"
                                >
                                  {ui.text("inventory-615", "Pressure reducing stations (Regu Right)")}
                                </span>
                              </td>
                              <td
                                className={ui.className("inventory-616", "r mono")}
                                data-native-key="inventory-616"
                              >
                                {ui.text("inventory-617", "7")}
                              </td>
                              <td
                                className={ui.className("inventory-618", "r mono")}
                                data-native-key="inventory-618"
                              >
                                <span
                                  className={ui.className("inventory-619", "muted")}
                                  data-native-key="inventory-619"
                                >
                                  {ui.text("inventory-620", "0")}
                                </span>
                              </td>
                              <td
                                className={ui.className("inventory-621", "r mono")}
                                data-native-key="inventory-621"
                              >
                                <span
                                  className={ui.className("inventory-622", "muted")}
                                  data-native-key="inventory-622"
                                >
                                  {ui.text("inventory-623", "—")}
                                </span>
                              </td>
                              <td
                                className={ui.className("inventory-624", "r mono")}
                                data-native-key="inventory-624"
                              >
                                <b data-native-key="inventory-625">{ui.text("inventory-626", "7")}</b>
                              </td>
                              <td
                                className={ui.className("inventory-627", "r mono")}
                                data-native-key="inventory-627"
                              >
                                {ui.text("inventory-628", "3")}
                              </td>
                              <td
                                className={ui.className("inventory-629", "r mono")}
                                data-native-key="inventory-629"
                              >
                                {ui.text("inventory-630", "₹36,470.00")}
                              </td>
                              <td
                                className={ui.className("inventory-631", "r mono")}
                                data-native-key="inventory-631"
                              >
                                {ui.text("inventory-632", "₹2,55,290.00")}
                              </td>
                            </tr>
                          )}
                          {ui.visible("inventory-633") && (
                            <tr
                              className={ui.className("inventory-633", "v101row")}
                              data-v101item={"Riello Gas Burner FS20"}
                              data-native-key="inventory-633"
                              onClick={(event) => ui.activate("inventory-633", event)}
                            >
                              <td data-native-key="inventory-634">
                                <b
                                  className={ui.className("inventory-635", "co")}
                                  data-native-key="inventory-635"
                                >
                                  {ui.text("inventory-636", "Riello Gas Burner FS20")}
                                </b>
                                <span
                                  className={ui.className("inventory-637", "sub mono")}
                                  data-native-key="inventory-637"
                                >
                                  {ui.text("inventory-638", "no SKU · HSN 84162000 · No. · ")}
                                  <span
                                    className={ui.className("inventory-639", "v101sn")}
                                    data-native-key="inventory-639"
                                  >
                                    {ui.text("inventory-640", "serial nos.")}
                                  </span>
                                </span>
                              </td>
                              <td data-native-key="inventory-641">
                                {ui.text("inventory-642", "Burners")}
                                <span
                                  className={ui.className("inventory-643", "sub")}
                                  data-native-key="inventory-643"
                                >
                                  {ui.text("inventory-644", "Riello burners")}
                                </span>
                              </td>
                              <td
                                className={ui.className("inventory-645", "r mono")}
                                data-native-key="inventory-645"
                              >
                                {ui.text("inventory-646", "2")}
                                <span
                                  className={ui.className("inventory-647", "sub")}
                                  data-native-key="inventory-647"
                                >
                                  {ui.text("inventory-648", "1 reserved")}
                                </span>
                              </td>
                              <td
                                className={ui.className("inventory-649", "r mono")}
                                data-native-key="inventory-649"
                              >
                                {ui.text("inventory-650", "2")}
                              </td>
                              <td
                                className={ui.className("inventory-651", "r mono")}
                                data-native-key="inventory-651"
                              >
                                <span
                                  className={ui.className("inventory-652", "muted")}
                                  data-native-key="inventory-652"
                                >
                                  {ui.text("inventory-653", "—")}
                                </span>
                              </td>
                              <td
                                className={ui.className("inventory-654", "r mono")}
                                data-native-key="inventory-654"
                              >
                                <b data-native-key="inventory-655">{ui.text("inventory-656", "3")}</b>
                              </td>
                              <td
                                className={ui.className("inventory-657", "r mono")}
                                data-native-key="inventory-657"
                              >
                                {ui.text("inventory-658", "2")}
                              </td>
                              <td
                                className={ui.className("inventory-659", "r mono")}
                                data-native-key="inventory-659"
                              >
                                {ui.text("inventory-660", "₹82,000.00")}
                              </td>
                              <td
                                className={ui.className("inventory-661", "r mono")}
                                data-native-key="inventory-661"
                              >
                                {ui.text("inventory-662", "₹3,28,000.00")}
                              </td>
                            </tr>
                          )}
                          {ui.visible("inventory-663") && (
                            <tr
                              className={ui.className("inventory-663", "v101row")}
                              data-v101item={"Tecflame burner 439Kw"}
                              data-native-key="inventory-663"
                              onClick={(event) => ui.activate("inventory-663", event)}
                            >
                              <td data-native-key="inventory-664">
                                <b
                                  className={ui.className("inventory-665", "co")}
                                  data-native-key="inventory-665"
                                >
                                  {ui.text("inventory-666", "Tecflame burner 439Kw")}
                                </b>
                                <span
                                  className={ui.className("inventory-667", "sub mono")}
                                  data-native-key="inventory-667"
                                >
                                  {ui.text("inventory-668", "DYDT-TF040HBS · HSN 84162000 · No. · ")}
                                  <span
                                    className={ui.className("inventory-669", "v101sn")}
                                    data-native-key="inventory-669"
                                  >
                                    {ui.text("inventory-670", "serial nos.")}
                                  </span>
                                </span>
                              </td>
                              <td data-native-key="inventory-671">
                                {ui.text("inventory-672", "Burners")}
                                <span
                                  className={ui.className("inventory-673", "sub")}
                                  data-native-key="inventory-673"
                                >
                                  {ui.text("inventory-674", "Tecflame burners")}
                                </span>
                              </td>
                              <td
                                className={ui.className("inventory-675", "r mono")}
                                data-native-key="inventory-675"
                              >
                                {ui.text("inventory-676", "1")}
                              </td>
                              <td
                                className={ui.className("inventory-677", "r mono")}
                                data-native-key="inventory-677"
                              >
                                <span
                                  className={ui.className("inventory-678", "muted")}
                                  data-native-key="inventory-678"
                                >
                                  {ui.text("inventory-679", "0")}
                                </span>
                              </td>
                              <td
                                className={ui.className("inventory-680", "r mono")}
                                data-native-key="inventory-680"
                              >
                                <span
                                  className={ui.className("inventory-681", "muted")}
                                  data-native-key="inventory-681"
                                >
                                  {ui.text("inventory-682", "—")}
                                </span>
                              </td>
                              <td
                                className={ui.className("inventory-683", "r mono")}
                                data-native-key="inventory-683"
                              >
                                <b data-native-key="inventory-684">{ui.text("inventory-685", "1")}</b>
                              </td>
                              <td
                                className={ui.className("inventory-686", "r mono")}
                                data-native-key="inventory-686"
                              >
                                {ui.text("inventory-687", "1")}
                              </td>
                              <td
                                className={ui.className("inventory-688", "r mono")}
                                data-native-key="inventory-688"
                              >
                                {ui.text("inventory-689", "₹3,50,000.00")}
                              </td>
                              <td
                                className={ui.className("inventory-690", "r mono")}
                                data-native-key="inventory-690"
                              >
                                {ui.text("inventory-691", "₹3,50,000.00")}
                              </td>
                            </tr>
                          )}
                          {ui.visible("inventory-692") && (
                            <tr
                              className={ui.className("inventory-692", "v101row")}
                              data-v101item={"Vapo Right Heaterless Type LPG Vaporiser 150 Kg/hr"}
                              data-native-key="inventory-692"
                              onClick={(event) => ui.activate("inventory-692", event)}
                            >
                              <td data-native-key="inventory-693">
                                <b
                                  className={ui.className("inventory-694", "co")}
                                  data-native-key="inventory-694"
                                >
                                  {ui.text(
                                    "inventory-695",
                                    "Vapo Right Heaterless Type LPG Vaporiser 150 Kg/hr",
                                  )}
                                </b>
                                <span
                                  className={ui.className("inventory-696", "sub mono")}
                                  data-native-key="inventory-696"
                                >
                                  {ui.text("inventory-697", "VRCLHL-150-2211 · HSN 841950 · No. · ")}
                                  <span
                                    className={ui.className("inventory-698", "v101sn")}
                                    data-native-key="inventory-698"
                                  >
                                    {ui.text("inventory-699", "serial nos.")}
                                  </span>
                                </span>
                              </td>
                              <td data-native-key="inventory-700">
                                {ui.text("inventory-701", "Vaporisers")}
                                <span
                                  className={ui.className("inventory-702", "sub")}
                                  data-native-key="inventory-702"
                                >
                                  {ui.text("inventory-703", "Heaterless / indirect-heated")}
                                </span>
                              </td>
                              <td
                                className={ui.className("inventory-704", "r mono")}
                                data-native-key="inventory-704"
                              >
                                {ui.text("inventory-705", "1")}
                              </td>
                              <td
                                className={ui.className("inventory-706", "r mono")}
                                data-native-key="inventory-706"
                              >
                                <span
                                  className={ui.className("inventory-707", "muted")}
                                  data-native-key="inventory-707"
                                >
                                  {ui.text("inventory-708", "0")}
                                </span>
                              </td>
                              <td
                                className={ui.className("inventory-709", "r mono")}
                                data-native-key="inventory-709"
                              >
                                {ui.text("inventory-710", "1")}
                              </td>
                              <td
                                className={ui.className("inventory-711", "r mono")}
                                data-native-key="inventory-711"
                              >
                                <b data-native-key="inventory-712">{ui.text("inventory-713", "1")}</b>
                              </td>
                              <td
                                className={ui.className("inventory-714", "r mono")}
                                data-native-key="inventory-714"
                              >
                                {ui.text("inventory-715", "1")}
                              </td>
                              <td
                                className={ui.className("inventory-716", "r mono")}
                                data-native-key="inventory-716"
                              >
                                {ui.text("inventory-717", "₹5,19,200.00")}
                              </td>
                              <td
                                className={ui.className("inventory-718", "r mono")}
                                data-native-key="inventory-718"
                              >
                                {ui.text("inventory-719", "₹5,19,200.00")}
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
          </main>
        </div>
        {ui.text("inventory-720", "\n")}
      </section>
    </div>
  );
}
