// Native JSX migrated from the supplied Grid design. No HTML parser or runtime scripts.
export default function InventoryMvScreen({ ui }) {
  return (
    <div className="native-document native-outer" data-native-screen="inventory-mv">
      <section
        className={ui.className("inventory-mv-1", "mockup-section active")}
        id={"inventory"}
        data-native-key="inventory-mv-1"
      >
        {ui.text("inventory-mv-2", "\n\n")}
        <div className={ui.className("inventory-mv-3", "app-shell")} data-native-key="inventory-mv-3">
          <aside className={ui.className("inventory-mv-4", "app-side")} data-native-key="inventory-mv-4">
            {ui.text("inventory-mv-5", "\n  ")}
            <a
              className={ui.className("inventory-mv-6", "brand")}
              href={"#overview"}
              title={"Back to the overview"}
              data-native-key="inventory-mv-6"
              onClick={(event) => ui.activate("inventory-mv-6", event)}
            >
              <span
                className={ui.className("inventory-mv-7", "brand-logo")}
                role={"img"}
                aria-label={"Clear Energy"}
                data-native-key="inventory-mv-7"
                onClick={(event) => ui.activate("inventory-mv-7", event)}
              ></span>
            </a>
            {ui.text("inventory-mv-8", "\n  ")}
            <nav className={ui.className("inventory-mv-9", "app-nav")} data-native-key="inventory-mv-9">
              {ui.text("inventory-mv-10", "\n    ")}
              <div className={ui.className("inventory-mv-11", "nav-group")} data-native-key="inventory-mv-11">
                <a
                  className={ui.className("inventory-mv-12", "nav-item")}
                  href={"#today"}
                  data-v4tab={"today"}
                  title={"Opens web tab 21 · Today"}
                  data-native-key="inventory-mv-12"
                  onClick={(event) => ui.activate("inventory-mv-12", event)}
                >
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
                    data-native-key="inventory-mv-13"
                  >
                    <circle cx={"12"} cy={"12"} r={"10"} data-native-key="inventory-mv-14"></circle>
                    <path d={"M12 6v6l4 2"} data-native-key="inventory-mv-15"></path>
                  </svg>
                  {ui.text("inventory-mv-16", "Today ")}
                  <span
                    className={ui.className("inventory-mv-17", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="inventory-mv-17"
                  >
                    {ui.text("inventory-mv-18", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("inventory-mv-19", "nav-item")}
                  href={"#dashboard"}
                  data-v4tab={"dashboard"}
                  title={"Opens web tab 22 · Dashboard"}
                  data-native-key="inventory-mv-19"
                  onClick={(event) => ui.activate("inventory-mv-19", event)}
                >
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
                    data-native-key="inventory-mv-20"
                  >
                    <rect x={"3"} y={"3"} width={"7"} height={"7"} data-native-key="inventory-mv-21"></rect>
                    <rect x={"14"} y={"3"} width={"7"} height={"7"} data-native-key="inventory-mv-22"></rect>
                    <rect x={"3"} y={"14"} width={"7"} height={"7"} data-native-key="inventory-mv-23"></rect>
                    <rect x={"14"} y={"14"} width={"7"} height={"7"} data-native-key="inventory-mv-24"></rect>
                  </svg>
                  {ui.text("inventory-mv-25", "Dashboard ")}
                  <span
                    className={ui.className("inventory-mv-26", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="inventory-mv-26"
                  >
                    {ui.text("inventory-mv-27", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("inventory-mv-28", "nav-item")}
                  href={"#task-filters"}
                  data-v4tab={"task-filters"}
                  title={"Opens web tab 15 · Task filters"}
                  data-native-key="inventory-mv-28"
                  onClick={(event) => ui.activate("inventory-mv-28", event)}
                >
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
                    data-native-key="inventory-mv-29"
                  >
                    <rect
                      x={"3"}
                      y={"3"}
                      width={"18"}
                      height={"18"}
                      rx={"2"}
                      data-native-key="inventory-mv-30"
                    ></rect>
                    <path d={"M9 11l2 2 4-4"} data-native-key="inventory-mv-31"></path>
                  </svg>
                  {ui.text("inventory-mv-32", "Tasks")}
                  <span
                    className={ui.className("inventory-mv-33", "cnt")}
                    data-v6cnt={"task-filters"}
                    data-native-key="inventory-mv-33"
                    onClick={(event) => ui.activate("inventory-mv-33", event)}
                  >
                    {ui.text("inventory-mv-34", "11")}
                  </span>
                </a>
                <a
                  className={ui.className("inventory-mv-35", "nav-item")}
                  href={"#leads"}
                  data-v4tab={"leads"}
                  title={"Opens web tab 1 · Leads grid"}
                  data-native-key="inventory-mv-35"
                  onClick={(event) => ui.activate("inventory-mv-35", event)}
                >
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
                    data-native-key="inventory-mv-36"
                  >
                    <path d={"M3 3v18h18M7 14l4-4 4 4 5-5"} data-native-key="inventory-mv-37"></path>
                  </svg>
                  {ui.text("inventory-mv-38", "Leads")}
                  <span
                    className={ui.className("inventory-mv-39", "cnt")}
                    data-v6cnt={"leads"}
                    data-native-key="inventory-mv-39"
                    onClick={(event) => ui.activate("inventory-mv-39", event)}
                  >
                    {ui.text("inventory-mv-40", "26")}
                  </span>
                </a>
                <a
                  className={ui.className("inventory-mv-41", "nav-item")}
                  href={"#vendors"}
                  data-v4tab={"vendors"}
                  title={"Opens web tab 4 · Vendors"}
                  data-native-key="inventory-mv-41"
                  onClick={(event) => ui.activate("inventory-mv-41", event)}
                >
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
                    data-native-key="inventory-mv-42"
                  >
                    <path d={"M3 7h11v8H3zM14 10h4l3 3v2h-7z"} data-native-key="inventory-mv-43"></path>
                    <circle cx={"7"} cy={"17"} r={"2"} data-native-key="inventory-mv-44"></circle>
                    <circle cx={"17"} cy={"17"} r={"2"} data-native-key="inventory-mv-45"></circle>
                  </svg>
                  {ui.text("inventory-mv-46", "Vendors")}
                  <span
                    className={ui.className("inventory-mv-47", "cnt")}
                    data-v6cnt={"vendors"}
                    data-native-key="inventory-mv-47"
                    onClick={(event) => ui.activate("inventory-mv-47", event)}
                  >
                    {ui.text("inventory-mv-48", "11")}
                  </span>
                </a>
                <a
                  className={ui.className("inventory-mv-49", "nav-item active")}
                  href={"#inventory"}
                  data-v4tab={"inventory"}
                  title={"Opens web tab 24 · Inventory"}
                  data-native-key="inventory-mv-49"
                  onClick={(event) => ui.activate("inventory-mv-49", event)}
                >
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
                    data-native-key="inventory-mv-50"
                  >
                    <path d={"M21 8l-9-5-9 5v8l9 5 9-5z"} data-native-key="inventory-mv-51"></path>
                    <path d={"M3 8l9 5 9-5M12 13v8"} data-native-key="inventory-mv-52"></path>
                  </svg>
                  {ui.text("inventory-mv-53", "Inventory ")}
                  <span
                    className={ui.className("inventory-mv-54", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="inventory-mv-54"
                  >
                    {ui.text("inventory-mv-55", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("inventory-mv-56", "nav-item")}
                  href={"#people"}
                  data-v4tab={"people"}
                  title={"Opens web tab 23 · People"}
                  data-native-key="inventory-mv-56"
                  onClick={(event) => ui.activate("inventory-mv-56", event)}
                >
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
                    data-native-key="inventory-mv-57"
                  >
                    <circle cx={"9"} cy={"7"} r={"4"} data-native-key="inventory-mv-58"></circle>
                    <path
                      d={"M2 21v-2a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v2"}
                      data-native-key="inventory-mv-59"
                    ></path>
                  </svg>
                  {ui.text("inventory-mv-60", "People ")}
                  <span
                    className={ui.className("inventory-mv-61", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="inventory-mv-61"
                  >
                    {ui.text("inventory-mv-62", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("inventory-mv-63", "nav-item")}
                  href={"#leave-appeals"}
                  data-v4tab={"leave-appeals"}
                  title={"Opens web tab 18 · Leave appeals"}
                  data-native-key="inventory-mv-63"
                  onClick={(event) => ui.activate("inventory-mv-63", event)}
                >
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
                    data-native-key="inventory-mv-64"
                  >
                    <rect
                      x={"3"}
                      y={"5"}
                      width={"18"}
                      height={"16"}
                      rx={"2"}
                      data-native-key="inventory-mv-65"
                    ></rect>
                    <path d={"M3 10h18M8 3v4M16 3v4M9 15l2 2 4-4"} data-native-key="inventory-mv-66"></path>
                  </svg>
                  {ui.text("inventory-mv-67", "Leave ")}
                  <span
                    className={ui.className("inventory-mv-68", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="inventory-mv-68"
                  >
                    {ui.text("inventory-mv-69", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("inventory-mv-70", "nav-item")}
                  href={"#field-activity"}
                  data-v4tab={"field-activity"}
                  title={"Opens tab 13 · Field Activity"}
                  data-native-key="inventory-mv-70"
                  onClick={(event) => ui.activate("inventory-mv-70", event)}
                >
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
                    data-native-key="inventory-mv-71"
                  >
                    <circle cx={"12"} cy={"10"} r={"3"} data-native-key="inventory-mv-72"></circle>
                    <path
                      d={"M12 2a8 8 0 0 0-8 8c0 6 8 12 8 12s8-6 8-12a8 8 0 0 0-8-8z"}
                      data-native-key="inventory-mv-73"
                    ></path>
                  </svg>
                  {ui.text("inventory-mv-74", "Field Activity")}
                </a>
                <a
                  className={ui.className("inventory-mv-75", "nav-item")}
                  href={"#announcements"}
                  data-v4tab={"announcements"}
                  title={"Opens web tab 19 · Announcements"}
                  data-native-key="inventory-mv-75"
                  onClick={(event) => ui.activate("inventory-mv-75", event)}
                >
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
                    data-native-key="inventory-mv-76"
                  >
                    <path
                      d={
                        "M3 11v2a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1zM15 8.5a5 5 0 0 1 0 7M18 6a8.5 8.5 0 0 1 0 12"
                      }
                      data-native-key="inventory-mv-77"
                    ></path>
                  </svg>
                  {ui.text("inventory-mv-78", "Announcements ")}
                  <span
                    className={ui.className("inventory-mv-79", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="inventory-mv-79"
                  >
                    {ui.text("inventory-mv-80", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("inventory-mv-81", "nav-item")}
                  href={"#reports"}
                  data-v4tab={"reports"}
                  title={"Opens web tab 10 · Reports & analytics"}
                  data-native-key="inventory-mv-81"
                  onClick={(event) => ui.activate("inventory-mv-81", event)}
                >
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
                    data-native-key="inventory-mv-82"
                  >
                    <path d={"M3 3v18h18"} data-native-key="inventory-mv-83"></path>
                    <rect x={"7"} y={"13"} width={"3"} height={"5"} data-native-key="inventory-mv-84"></rect>
                    <rect x={"12"} y={"9"} width={"3"} height={"9"} data-native-key="inventory-mv-85"></rect>
                    <rect x={"17"} y={"6"} width={"3"} height={"12"} data-native-key="inventory-mv-86"></rect>
                  </svg>
                  {ui.text("inventory-mv-87", "Reports")}
                </a>
              </div>
              {ui.text("inventory-mv-88", "\n    ")}
              <div className={ui.className("inventory-mv-89", "nav-group")} data-native-key="inventory-mv-89">
                <h6 data-native-key="inventory-mv-90">{ui.text("inventory-mv-91", "Admin")}</h6>
                <a
                  className={ui.className("inventory-mv-92", "nav-item")}
                  href={"#priority"}
                  data-v4tab={"priority"}
                  title={"Opens web tab 9 · Priority parameters"}
                  data-native-key="inventory-mv-92"
                  onClick={(event) => ui.activate("inventory-mv-92", event)}
                >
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
                    data-native-key="inventory-mv-93"
                  >
                    <path
                      d={"M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"}
                      data-native-key="inventory-mv-94"
                    ></path>
                  </svg>
                  {ui.text("inventory-mv-95", "Priority parameters")}
                </a>
                <a
                  className={ui.className("inventory-mv-96", "nav-item")}
                  href={"#masters"}
                  data-v4tab={"masters"}
                  title={"Opens web tab 11 · Masters"}
                  data-native-key="inventory-mv-96"
                  onClick={(event) => ui.activate("inventory-mv-96", event)}
                >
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
                    data-native-key="inventory-mv-97"
                  >
                    <ellipse cx={"12"} cy={"5"} rx={"8"} ry={"3"} data-native-key="inventory-mv-98"></ellipse>
                    <path
                      d={"M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"}
                      data-native-key="inventory-mv-99"
                    ></path>
                  </svg>
                  {ui.text("inventory-mv-100", "Masters")}
                  <span
                    className={ui.className("inventory-mv-101", "cnt v10cnt")}
                    title={"2 new items waiting for approval"}
                    data-native-key="inventory-mv-101"
                  >
                    {ui.text("inventory-mv-102", "2")}
                  </span>
                </a>
                <a
                  className={ui.className("inventory-mv-103", "nav-item")}
                  href={"#reporting-timings"}
                  data-v4tab={"reporting-timings:roles"}
                  title={"Opens web tab 20 · Settings › Roles & permissions"}
                  data-native-key="inventory-mv-103"
                  onClick={(event) => ui.activate("inventory-mv-103", event)}
                >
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
                    data-native-key="inventory-mv-104"
                  >
                    <path
                      d={"M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"}
                      data-native-key="inventory-mv-105"
                    ></path>
                    <path d={"M9 12l2 2 4-4"} data-native-key="inventory-mv-106"></path>
                  </svg>
                  {ui.text("inventory-mv-107", "Users & permissions")}
                </a>
                <a
                  className={ui.className("inventory-mv-108", "nav-item")}
                  href={"#reporting-timings"}
                  data-v4tab={"reporting-timings:offices"}
                  title={"Opens web tab 20 · Settings › Offices"}
                  data-native-key="inventory-mv-108"
                  onClick={(event) => ui.activate("inventory-mv-108", event)}
                >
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
                    data-native-key="inventory-mv-109"
                  >
                    <path
                      d={"M4 21V5l8-3v19M12 8h8v13M2 21h20M8 9h.01M8 13h.01M8 17h.01M16 12h.01M16 16h.01"}
                      data-native-key="inventory-mv-110"
                    ></path>
                  </svg>
                  {ui.text("inventory-mv-111", "Offices")}
                </a>
                <a
                  className={ui.className("inventory-mv-112", "nav-item")}
                  href={"#system-activity"}
                  data-v4tab={"system-activity"}
                  title={"Opens web tab 14 · System Activity"}
                  data-native-key="inventory-mv-112"
                  onClick={(event) => ui.activate("inventory-mv-112", event)}
                >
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
                    data-native-key="inventory-mv-113"
                  >
                    <path d={"M3 12h4l3-8 4 16 3-8h4"} data-native-key="inventory-mv-114"></path>
                  </svg>
                  {ui.text("inventory-mv-115", "System activity ")}
                  <span
                    className={ui.className("inventory-mv-116", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="inventory-mv-116"
                  >
                    {ui.text("inventory-mv-117", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("inventory-mv-118", "nav-item")}
                  href={"#reporting-timings"}
                  data-v4tab={"reporting-timings:timings"}
                  title={"Opens web tab 20 · Settings › Reporting timings"}
                  data-native-key="inventory-mv-118"
                  onClick={(event) => ui.activate("inventory-mv-118", event)}
                >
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
                    data-native-key="inventory-mv-119"
                  >
                    <circle cx={"12"} cy={"13"} r={"8"} data-native-key="inventory-mv-120"></circle>
                    <path d={"M12 9v4l2 2M10 2h4"} data-native-key="inventory-mv-121"></path>
                  </svg>
                  {ui.text("inventory-mv-122", "Reporting timings ")}
                  <span
                    className={ui.className("inventory-mv-123", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="inventory-mv-123"
                  >
                    {ui.text("inventory-mv-124", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("inventory-mv-125", "nav-item")}
                  href={"#reporting-timings"}
                  data-v4tab={"reporting-timings:general"}
                  title={"Opens web tab 20 · Settings › General"}
                  data-native-key="inventory-mv-125"
                  onClick={(event) => ui.activate("inventory-mv-125", event)}
                >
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
                    data-native-key="inventory-mv-126"
                  >
                    <circle cx={"12"} cy={"12"} r={"3"} data-native-key="inventory-mv-127"></circle>
                    <path
                      d={
                        "M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1 7 17M17 7l2.1-2.1"
                      }
                      data-native-key="inventory-mv-128"
                    ></path>
                  </svg>
                  {ui.text("inventory-mv-129", "Settings")}
                </a>
                <a
                  className={ui.className("inventory-mv-130", "nav-item")}
                  href={"#task-filters"}
                  data-v4tab={"task-filters:trash"}
                  title={"Opens web tab 15 · Admin › Trash"}
                  data-native-key="inventory-mv-130"
                  onClick={(event) => ui.activate("inventory-mv-130", event)}
                >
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
                    data-native-key="inventory-mv-131"
                  >
                    <path
                      d={"M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14M10 11v6M14 11v6"}
                      data-native-key="inventory-mv-132"
                    ></path>
                  </svg>
                  {ui.text("inventory-mv-133", "Trash ")}
                  <span
                    className={ui.className("inventory-mv-134", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="inventory-mv-134"
                  >
                    {ui.text("inventory-mv-135", "new")}
                  </span>
                </a>
              </div>
              {ui.text("inventory-mv-136", "\n  ")}
            </nav>
            {ui.text("inventory-mv-137", "\n  ")}
            <div
              className={ui.className("inventory-mv-138", "side-foot v5me")}
              role={"button"}
              tabIndex={"0"}
              aria-haspopup={"menu"}
              title={"Account · profile, help, sign out"}
              data-native-key="inventory-mv-138"
              onClick={(event) => ui.account(event)}
            >
              <div className={ui.className("inventory-mv-139", "avatar")} data-native-key="inventory-mv-139">
                {ui.identity("initials")}
              </div>
              <div data-native-key="inventory-mv-141">
                <div
                  className={ui.className("inventory-mv-142", "ws-name")}
                  data-native-key="inventory-mv-142"
                >
                  {ui.identity("name")}
                </div>
                <div
                  className={ui.className("inventory-mv-144", "ws-meta")}
                  data-native-key="inventory-mv-144"
                >
                  {ui.identity("meta")}
                </div>
              </div>
            </div>
            {ui.text("inventory-mv-146", "\n")}
          </aside>
          <main className={ui.className("inventory-mv-147", "app-main")} data-native-key="inventory-mv-147">
            <div className={ui.className("inventory-mv-148", "topbar")} data-native-key="inventory-mv-148">
              <div data-native-key="inventory-mv-149">
                <div className={ui.className("inventory-mv-150", "crumb")} data-native-key="inventory-mv-150">
                  <a
                    href={"#today"}
                    className={ui.className("inventory-mv-151", "v7cl")}
                    data-native-key="inventory-mv-151"
                    onClick={(event) => ui.activate("inventory-mv-151", event)}
                  >
                    {ui.text("inventory-mv-152", "Workspace")}
                  </a>
                  {ui.text("inventory-mv-153", " ")}
                  <i className={ui.className("inventory-mv-154", "v7cs")} data-native-key="inventory-mv-154">
                    {ui.text("inventory-mv-155", "›")}
                  </i>
                  {ui.text("inventory-mv-156", " ")}
                  <b data-native-key="inventory-mv-157">{ui.text("inventory-mv-158", "Inventory")}</b>
                </div>
                <h1 data-native-key="inventory-mv-159">{ui.heading("inventory-mv-160", "Inventory")}</h1>
              </div>
              <div
                className={ui.className("inventory-mv-161", "cmdk")}
                role={"button"}
                tabIndex={"0"}
                title={"Search · ⌘K"}
                data-native-key="inventory-mv-161"
                onClick={(event) => ui.activate("inventory-mv-161", event)}
              >
                <svg
                  width={"16"}
                  height={"16"}
                  viewBox={"0 0 24 24"}
                  fill={"none"}
                  stroke={"currentColor"}
                  strokeWidth={"1.8"}
                  strokeLinecap={"round"}
                  strokeLinejoin={"round"}
                  data-native-key="inventory-mv-162"
                >
                  <circle cx={"11"} cy={"11"} r={"7"} data-native-key="inventory-mv-163"></circle>
                  <path d={"M20 20l-3.5-3.5"} data-native-key="inventory-mv-164"></path>
                </svg>
                {ui.text("inventory-mv-165", " Search leads, tasks, vendors… ")}
                <kbd data-native-key="inventory-mv-166">{ui.text("inventory-mv-167", "⌘K")}</kbd>
              </div>
            </div>
            <div
              className={ui.className("inventory-mv-168", "content")}
              id={"invRoot"}
              data-native-key="inventory-mv-168"
            >
              <div className={ui.className("inventory-mv-169", "v101who")} data-native-key="inventory-mv-169">
                <span data-native-key="inventory-mv-170">{ui.text("inventory-mv-171", "Viewing as")}</span>
                <select
                  className={ui.className("inventory-mv-172", "select v101me")}
                  data-native-key="inventory-mv-172"
                  value={ui.value("inventory-mv-172", "Dhiraj")}
                  onChange={(event) => ui.change("inventory-mv-172", event.target.value, event)}
                >
                  <option data-native-key="inventory-mv-173">
                    {ui.text("inventory-mv-174", "Dhiraj · Manager")}
                  </option>
                  <option data-native-key="inventory-mv-175">
                    {ui.text("inventory-mv-176", "Rajender Reddy · Admin")}
                  </option>
                  <option data-native-key="inventory-mv-177">
                    {ui.text("inventory-mv-178", "Sneha Verma · Member")}
                  </option>
                  <option data-native-key="inventory-mv-179">
                    {ui.text("inventory-mv-180", "Ravi Kumar · Member")}
                  </option>
                </select>
                <span
                  className={ui.className("inventory-mv-181", "muted")}
                  data-native-key="inventory-mv-181"
                >
                  {ui.text(
                    "inventory-mv-182",
                    "Can approve, receive, transfer, adjust and dispatch · sees stock value",
                  )}
                </span>
              </div>
              <div
                className={ui.className("inventory-mv-183", "kpis v101kpis")}
                data-native-key="inventory-mv-183"
              >
                <div
                  className={ui.className("inventory-mv-184", "kpi v101kpi")}
                  data-v101kp={"stock"}
                  role={"button"}
                  tabIndex={"0"}
                  data-native-key="inventory-mv-184"
                  onClick={(event) => ui.activate("inventory-mv-184", event)}
                >
                  <div className={ui.className("inventory-mv-185", "v")} data-native-key="inventory-mv-185">
                    {ui.text("inventory-mv-186", "15")}
                  </div>
                  <div className={ui.className("inventory-mv-187", "l")} data-native-key="inventory-mv-187">
                    {ui.text("inventory-mv-188", "Items stocked")}
                  </div>
                  <div className={ui.className("inventory-mv-189", "s")} data-native-key="inventory-mv-189">
                    {ui.text("inventory-mv-190", "LB Nagar · Dulapally")}
                  </div>
                </div>
                <div
                  className={ui.className("inventory-mv-191", "kpi v101kpi")}
                  data-v101kp={"stock"}
                  role={"button"}
                  tabIndex={"0"}
                  data-native-key="inventory-mv-191"
                  onClick={(event) => ui.activate("inventory-mv-191", event)}
                >
                  <div className={ui.className("inventory-mv-192", "v")} data-native-key="inventory-mv-192">
                    {ui.text("inventory-mv-193", "₹20.41 L")}
                  </div>
                  <div className={ui.className("inventory-mv-194", "l")} data-native-key="inventory-mv-194">
                    {ui.text("inventory-mv-195", "Stock value")}
                  </div>
                  <div className={ui.className("inventory-mv-196", "s")} data-native-key="inventory-mv-196">
                    {ui.text("inventory-mv-197", "weighted average cost")}
                  </div>
                </div>
                <div
                  className={ui.className("inventory-mv-198", "kpi v101kpi")}
                  data-v101kp={"low"}
                  role={"button"}
                  tabIndex={"0"}
                  data-native-key="inventory-mv-198"
                  onClick={(event) => ui.activate("inventory-mv-198", event)}
                >
                  <div className={ui.className("inventory-mv-199", "v")} data-native-key="inventory-mv-199">
                    {ui.text("inventory-mv-200", "0")}
                  </div>
                  <div className={ui.className("inventory-mv-201", "l")} data-native-key="inventory-mv-201">
                    {ui.text("inventory-mv-202", "Below reorder level")}
                  </div>
                  <div className={ui.className("inventory-mv-203", "s")} data-native-key="inventory-mv-203">
                    {ui.text("inventory-mv-204", "all above")}
                  </div>
                </div>
                <div
                  className={ui.className("inventory-mv-205", "kpi v101kpi")}
                  data-v101kp={"wait"}
                  role={"button"}
                  tabIndex={"0"}
                  data-native-key="inventory-mv-205"
                  onClick={(event) => ui.activate("inventory-mv-205", event)}
                >
                  <div className={ui.className("inventory-mv-206", "v")} data-native-key="inventory-mv-206">
                    {ui.text("inventory-mv-207", "2")}
                  </div>
                  <div className={ui.className("inventory-mv-208", "l")} data-native-key="inventory-mv-208">
                    {ui.text("inventory-mv-209", "Awaiting approval")}
                  </div>
                  <div className={ui.className("inventory-mv-210", "s")} data-native-key="inventory-mv-210">
                    {ui.text("inventory-mv-211", "requests, receipts, adjustments")}
                  </div>
                </div>
                <div
                  className={ui.className("inventory-mv-212", "kpi v101kpi")}
                  data-v101kp={"dlv"}
                  role={"button"}
                  tabIndex={"0"}
                  data-native-key="inventory-mv-212"
                  onClick={(event) => ui.activate("inventory-mv-212", event)}
                >
                  <div className={ui.className("inventory-mv-213", "v")} data-native-key="inventory-mv-213">
                    {ui.text("inventory-mv-214", "1")}
                  </div>
                  <div className={ui.className("inventory-mv-215", "l")} data-native-key="inventory-mv-215">
                    {ui.text("inventory-mv-216", "In transit")}
                  </div>
                  <div className={ui.className("inventory-mv-217", "s")} data-native-key="inventory-mv-217">
                    {ui.text("inventory-mv-218", "dispatched, not yet delivered")}
                  </div>
                </div>
                <div
                  className={ui.className("inventory-mv-219", "kpi v101kpi")}
                  data-v101kp={"dlv"}
                  role={"button"}
                  tabIndex={"0"}
                  data-native-key="inventory-mv-219"
                  onClick={(event) => ui.activate("inventory-mv-219", event)}
                >
                  <div className={ui.className("inventory-mv-220", "v")} data-native-key="inventory-mv-220">
                    {ui.text("inventory-mv-221", "0")}
                  </div>
                  <div className={ui.className("inventory-mv-222", "l")} data-native-key="inventory-mv-222">
                    {ui.text("inventory-mv-223", "Delivered this month")}
                  </div>
                </div>
              </div>
              <div className={ui.className("inventory-mv-224", "v101bar")} data-native-key="inventory-mv-224">
                <div
                  className={ui.className("inventory-mv-225", "v101tabs")}
                  role={"tablist"}
                  data-native-key="inventory-mv-225"
                  onClick={(event) => ui.activate("inventory-mv-225", event)}
                >
                  <button
                    type={"button"}
                    role={"tab"}
                    data-v101tab={"stock"}
                    className={ui.className("inventory-mv-226", "")}
                    data-native-key="inventory-mv-226"
                    onClick={(event) => ui.activate("inventory-mv-226", event)}
                  >
                    {ui.text("inventory-mv-227", "Stock")}
                  </button>
                  <button
                    type={"button"}
                    role={"tab"}
                    data-v101tab={"mv"}
                    className={ui.className("inventory-mv-228", "on")}
                    data-native-key="inventory-mv-228"
                    onClick={(event) => ui.activate("inventory-mv-228", event)}
                  >
                    {ui.text("inventory-mv-229", "Movements")}
                  </button>
                  <button
                    type={"button"}
                    role={"tab"}
                    data-v101tab={"dlv"}
                    className={ui.className("inventory-mv-230", "")}
                    data-native-key="inventory-mv-230"
                    onClick={(event) => ui.activate("inventory-mv-230", event)}
                  >
                    {ui.text("inventory-mv-231", "Deliveries")}
                  </button>
                  <button
                    type={"button"}
                    role={"tab"}
                    data-v101tab={"sn"}
                    className={ui.className("inventory-mv-232", "")}
                    data-native-key="inventory-mv-232"
                    onClick={(event) => ui.activate("inventory-mv-232", event)}
                  >
                    {ui.text("inventory-mv-233", "Serial numbers")}
                  </button>
                </div>
                <div
                  className={ui.className("inventory-mv-234", "v101acts")}
                  data-native-key="inventory-mv-234"
                >
                  <button
                    type={"button"}
                    className={ui.className("inventory-mv-235", "btn sm")}
                    data-v101new={"issue"}
                    data-native-key="inventory-mv-235"
                    onClick={(event) => ui.activate("inventory-mv-235", event)}
                  >
                    {ui.text("inventory-mv-236", "+ Request material")}
                  </button>
                  <button
                    type={"button"}
                    className={ui.className("inventory-mv-237", "btn sm")}
                    data-v101new={"grn"}
                    data-native-key="inventory-mv-237"
                    onClick={(event) => ui.activate("inventory-mv-237", event)}
                  >
                    {ui.text("inventory-mv-238", "+ Receive goods")}
                  </button>
                  <button
                    type={"button"}
                    className={ui.className("inventory-mv-239", "btn sm")}
                    data-v101new={"xfer"}
                    data-native-key="inventory-mv-239"
                    onClick={(event) => ui.activate("inventory-mv-239", event)}
                  >
                    {ui.text("inventory-mv-240", "+ Transfer")}
                  </button>
                  <button
                    type={"button"}
                    className={ui.className("inventory-mv-241", "btn sm")}
                    data-v101new={"adj"}
                    data-native-key="inventory-mv-241"
                    onClick={(event) => ui.activate("inventory-mv-241", event)}
                  >
                    {ui.text("inventory-mv-242", "+ Adjust stock")}
                  </button>
                </div>
              </div>
              <div
                className={ui.className("inventory-mv-243", "v101body")}
                data-native-key="inventory-mv-243"
              >
                <div className={ui.className("inventory-mv-244", "v101f")} data-native-key="inventory-mv-244">
                  <input
                    className={ui.className("inventory-mv-245", "input v101mq")}
                    placeholder={"Search document, customer, vendor, item or serial…"}
                    data-native-key="inventory-mv-245"
                    value={ui.value("inventory-mv-245", "")}
                    onChange={(event) => ui.change("inventory-mv-245", event.target.value, event)}
                  />
                  <select
                    className={ui.className("inventory-mv-246", "select v101mt")}
                    data-native-key="inventory-mv-246"
                    value={ui.value("inventory-mv-246", "")}
                    onChange={(event) => ui.change("inventory-mv-246", event.target.value, event)}
                  >
                    <option data-native-key="inventory-mv-247">
                      {ui.text("inventory-mv-248", "All movements")}
                    </option>
                    <option data-native-key="inventory-mv-249">
                      {ui.text("inventory-mv-250", "Opening stock")}
                    </option>
                    <option data-native-key="inventory-mv-251">
                      {ui.text("inventory-mv-252", "Goods received")}
                    </option>
                    <option data-native-key="inventory-mv-253">
                      {ui.text("inventory-mv-254", "Issue / delivery")}
                    </option>
                    <option data-native-key="inventory-mv-255">
                      {ui.text("inventory-mv-256", "Customer return")}
                    </option>
                    <option data-native-key="inventory-mv-257">
                      {ui.text("inventory-mv-258", "Transfer")}
                    </option>
                    <option data-native-key="inventory-mv-259">
                      {ui.text("inventory-mv-260", "Adjustment")}
                    </option>
                  </select>
                  <select
                    className={ui.className("inventory-mv-261", "select v101ms")}
                    data-native-key="inventory-mv-261"
                    value={ui.value("inventory-mv-261", "")}
                    onChange={(event) => ui.change("inventory-mv-261", event.target.value, event)}
                  >
                    <option data-native-key="inventory-mv-262">
                      {ui.text("inventory-mv-263", "Any status")}
                    </option>
                    <option data-native-key="inventory-mv-264">
                      {ui.text("inventory-mv-265", "Awaiting approval")}
                    </option>
                  </select>
                  <span
                    className={ui.className("inventory-mv-266", "muted v101cnt")}
                    data-native-key="inventory-mv-266"
                  >
                    {ui.text("inventory-mv-267", "12 documents · every in and out, newest first")}
                  </span>
                </div>
                <div
                  className={ui.className("inventory-mv-268", "tablewrap")}
                  data-native-key="inventory-mv-268"
                >
                  <table
                    className={ui.className("inventory-mv-269", "v101tbl")}
                    data-native-key="inventory-mv-269"
                  >
                    <thead data-native-key="inventory-mv-270">
                      <tr
                        data-native-key="inventory-mv-271"
                        onClick={(event) => ui.activate("inventory-mv-271", event)}
                      >
                        <th
                          className={ui.className("inventory-mv-272", "gs-h")}
                          tabIndex={"0"}
                          title={"Sort by Document"}
                          aria-sort={"none"}
                          data-native-key="inventory-mv-272"
                          onClick={(event) => ui.activate("inventory-mv-272", event)}
                        >
                          {ui.text("inventory-mv-273", "Document")}
                        </th>
                        <th
                          className={ui.className("inventory-mv-274", "gs-h")}
                          tabIndex={"0"}
                          title={"Sort by Type"}
                          aria-sort={"none"}
                          data-native-key="inventory-mv-274"
                          onClick={(event) => ui.activate("inventory-mv-274", event)}
                        >
                          {ui.text("inventory-mv-275", "Type")}
                        </th>
                        <th
                          className={ui.className("inventory-mv-276", "gs-h")}
                          tabIndex={"0"}
                          title={"Sort by Warehouse"}
                          aria-sort={"none"}
                          data-native-key="inventory-mv-276"
                          onClick={(event) => ui.activate("inventory-mv-276", event)}
                        >
                          {ui.text("inventory-mv-277", "Warehouse")}
                        </th>
                        <th
                          className={ui.className("inventory-mv-278", "gs-h")}
                          tabIndex={"0"}
                          title={"Sort by Customer / vendor"}
                          aria-sort={"none"}
                          data-native-key="inventory-mv-278"
                          onClick={(event) => ui.activate("inventory-mv-278", event)}
                        >
                          {ui.text("inventory-mv-279", "Customer / vendor")}
                        </th>
                        <th
                          className={ui.className("inventory-mv-280", "gs-h")}
                          tabIndex={"0"}
                          title={"Sort by Items"}
                          aria-sort={"none"}
                          data-native-key="inventory-mv-280"
                          onClick={(event) => ui.activate("inventory-mv-280", event)}
                        >
                          {ui.text("inventory-mv-281", "Items")}
                        </th>
                        <th
                          className={ui.className("inventory-mv-282", "r gs-h")}
                          tabIndex={"0"}
                          title={"Sort by Qty"}
                          aria-sort={"none"}
                          data-native-key="inventory-mv-282"
                          onClick={(event) => ui.activate("inventory-mv-282", event)}
                        >
                          {ui.text("inventory-mv-283", "Qty")}
                        </th>
                        <th
                          className={ui.className("inventory-mv-284", "gs-h")}
                          tabIndex={"0"}
                          title={"Sort by Status"}
                          aria-sort={"none"}
                          data-native-key="inventory-mv-284"
                          onClick={(event) => ui.activate("inventory-mv-284", event)}
                        >
                          {ui.text("inventory-mv-285", "Status")}
                        </th>
                        <th
                          className={ui.className("inventory-mv-286", "gs-h")}
                          tabIndex={"0"}
                          title={"Sort by By · approved"}
                          aria-sort={"none"}
                          data-native-key="inventory-mv-286"
                          onClick={(event) => ui.activate("inventory-mv-286", event)}
                        >
                          {ui.text("inventory-mv-287", "By · approved")}
                        </th>
                      </tr>
                    </thead>
                    <tbody data-native-key="inventory-mv-288">
                      {ui.rows(
                        "inventory-mv-288",
                        <>
                          {ui.visible("inventory-mv-289") && (
                            <tr
                              className={ui.className("inventory-mv-289", "v101row")}
                              data-v101doc={"OPN-0001"}
                              data-native-key="inventory-mv-289"
                              onClick={(event) => ui.activate("inventory-mv-289", event)}
                            >
                              <td data-native-key="inventory-mv-290">
                                <b
                                  className={ui.className("inventory-mv-291", "mono")}
                                  data-native-key="inventory-mv-291"
                                >
                                  {ui.text("inventory-mv-292", "OPN-0001")}
                                </b>
                                <span
                                  className={ui.className("inventory-mv-293", "sub")}
                                  data-native-key="inventory-mv-293"
                                >
                                  {ui.text("inventory-mv-294", "01 Nov, 10:00")}
                                </span>
                              </td>
                              <td data-native-key="inventory-mv-295">
                                <span
                                  className={ui.className("inventory-mv-296", "v101t v101t-open")}
                                  data-native-key="inventory-mv-296"
                                >
                                  {ui.text("inventory-mv-297", "Opening stock")}
                                </span>
                              </td>
                              <td data-native-key="inventory-mv-298">
                                {ui.text("inventory-mv-299", "LB Nagar")}
                              </td>
                              <td data-native-key="inventory-mv-300">{ui.text("inventory-mv-301", "—")}</td>
                              <td data-native-key="inventory-mv-302">
                                {ui.text("inventory-mv-303", "Riello Gas Burner FS20")}
                                <span
                                  className={ui.className("inventory-mv-304", "sub")}
                                  data-native-key="inventory-mv-304"
                                >
                                  {ui.text("inventory-mv-305", "+ 10 more")}
                                </span>
                              </td>
                              <td
                                className={ui.className("inventory-mv-306", "r mono v101in")}
                                data-native-key="inventory-mv-306"
                              >
                                {ui.text("inventory-mv-307", "+77")}
                              </td>
                              <td data-native-key="inventory-mv-308">
                                <span
                                  className={ui.className("inventory-mv-309", "pill active")}
                                  data-native-key="inventory-mv-309"
                                >
                                  {ui.text("inventory-mv-310", "Posted")}
                                </span>
                              </td>
                              <td data-native-key="inventory-mv-311">
                                {ui.text("inventory-mv-312", "Rajender Reddy")}
                                <span
                                  className={ui.className("inventory-mv-313", "sub")}
                                  data-native-key="inventory-mv-313"
                                >
                                  {ui.text("inventory-mv-314", "approved by Rajender Reddy")}
                                </span>
                              </td>
                            </tr>
                          )}
                          {ui.visible("inventory-mv-315") && (
                            <tr
                              className={ui.className("inventory-mv-315", "v101row")}
                              data-v101doc={"OPN-0002"}
                              data-native-key="inventory-mv-315"
                              onClick={(event) => ui.activate("inventory-mv-315", event)}
                            >
                              <td data-native-key="inventory-mv-316">
                                <b
                                  className={ui.className("inventory-mv-317", "mono")}
                                  data-native-key="inventory-mv-317"
                                >
                                  {ui.text("inventory-mv-318", "OPN-0002")}
                                </b>
                                <span
                                  className={ui.className("inventory-mv-319", "sub")}
                                  data-native-key="inventory-mv-319"
                                >
                                  {ui.text("inventory-mv-320", "01 Nov, 11:30")}
                                </span>
                              </td>
                              <td data-native-key="inventory-mv-321">
                                <span
                                  className={ui.className("inventory-mv-322", "v101t v101t-open")}
                                  data-native-key="inventory-mv-322"
                                >
                                  {ui.text("inventory-mv-323", "Opening stock")}
                                </span>
                              </td>
                              <td data-native-key="inventory-mv-324">
                                {ui.text("inventory-mv-325", "Dulapally")}
                              </td>
                              <td data-native-key="inventory-mv-326">{ui.text("inventory-mv-327", "—")}</td>
                              <td data-native-key="inventory-mv-328">
                                {ui.text(
                                  "inventory-mv-329",
                                  "Vapo Right Heaterless Type LPG Vaporiser 150 K",
                                )}
                                <span
                                  className={ui.className("inventory-mv-330", "sub")}
                                  data-native-key="inventory-mv-330"
                                >
                                  {ui.text("inventory-mv-331", "+ 7 more")}
                                </span>
                              </td>
                              <td
                                className={ui.className("inventory-mv-332", "r mono v101in")}
                                data-native-key="inventory-mv-332"
                              >
                                {ui.text("inventory-mv-333", "+34")}
                              </td>
                              <td data-native-key="inventory-mv-334">
                                <span
                                  className={ui.className("inventory-mv-335", "pill active")}
                                  data-native-key="inventory-mv-335"
                                >
                                  {ui.text("inventory-mv-336", "Posted")}
                                </span>
                              </td>
                              <td data-native-key="inventory-mv-337">
                                {ui.text("inventory-mv-338", "Rajender Reddy")}
                                <span
                                  className={ui.className("inventory-mv-339", "sub")}
                                  data-native-key="inventory-mv-339"
                                >
                                  {ui.text("inventory-mv-340", "approved by Rajender Reddy")}
                                </span>
                              </td>
                            </tr>
                          )}
                          {ui.visible("inventory-mv-341") && (
                            <tr
                              className={ui.className("inventory-mv-341", "v101row")}
                              data-v101doc={"GRN-0031"}
                              data-native-key="inventory-mv-341"
                              onClick={(event) => ui.activate("inventory-mv-341", event)}
                            >
                              <td data-native-key="inventory-mv-342">
                                <b
                                  className={ui.className("inventory-mv-343", "mono")}
                                  data-native-key="inventory-mv-343"
                                >
                                  {ui.text("inventory-mv-344", "GRN-0031")}
                                </b>
                                <span
                                  className={ui.className("inventory-mv-345", "sub")}
                                  data-native-key="inventory-mv-345"
                                >
                                  {ui.text("inventory-mv-346", "12 Nov, 15:10")}
                                </span>
                              </td>
                              <td data-native-key="inventory-mv-347">
                                <span
                                  className={ui.className("inventory-mv-348", "v101t v101t-grn")}
                                  data-native-key="inventory-mv-348"
                                >
                                  {ui.text("inventory-mv-349", "Goods received")}
                                </span>
                              </td>
                              <td data-native-key="inventory-mv-350">
                                {ui.text("inventory-mv-351", "Dulapally")}
                              </td>
                              <td data-native-key="inventory-mv-352">
                                {ui.text("inventory-mv-353", "Gas-train dealer – Madas (Mumbai)")}
                                <span
                                  className={ui.className("inventory-mv-354", "sub")}
                                  data-native-key="inventory-mv-354"
                                >
                                  {ui.text("inventory-mv-355", "Q-2026-118 · invoice MGT/2611/0412")}
                                </span>
                              </td>
                              <td data-native-key="inventory-mv-356">
                                {ui.text("inventory-mv-357", "FM060000-D20 Madas Make, Gas Filter")}
                              </td>
                              <td
                                className={ui.className("inventory-mv-358", "r mono v101in")}
                                data-native-key="inventory-mv-358"
                              >
                                {ui.text("inventory-mv-359", "+20")}
                              </td>
                              <td data-native-key="inventory-mv-360">
                                <span
                                  className={ui.className("inventory-mv-361", "pill active")}
                                  data-native-key="inventory-mv-361"
                                >
                                  {ui.text("inventory-mv-362", "Posted")}
                                </span>
                              </td>
                              <td data-native-key="inventory-mv-363">
                                {ui.text("inventory-mv-364", "Dhiraj")}
                                <span
                                  className={ui.className("inventory-mv-365", "sub")}
                                  data-native-key="inventory-mv-365"
                                >
                                  {ui.text("inventory-mv-366", "approved by Dhiraj")}
                                </span>
                              </td>
                            </tr>
                          )}
                          {ui.visible("inventory-mv-367") && (
                            <tr
                              className={ui.className("inventory-mv-367", "v101row")}
                              data-v101doc={"GRN-0032"}
                              data-native-key="inventory-mv-367"
                              onClick={(event) => ui.activate("inventory-mv-367", event)}
                            >
                              <td data-native-key="inventory-mv-368">
                                <b
                                  className={ui.className("inventory-mv-369", "mono")}
                                  data-native-key="inventory-mv-369"
                                >
                                  {ui.text("inventory-mv-370", "GRN-0032")}
                                </b>
                                <span
                                  className={ui.className("inventory-mv-371", "sub")}
                                  data-native-key="inventory-mv-371"
                                >
                                  {ui.text("inventory-mv-372", "18 Nov, 12:40")}
                                </span>
                              </td>
                              <td data-native-key="inventory-mv-373">
                                <span
                                  className={ui.className("inventory-mv-374", "v101t v101t-grn")}
                                  data-native-key="inventory-mv-374"
                                >
                                  {ui.text("inventory-mv-375", "Goods received")}
                                </span>
                              </td>
                              <td data-native-key="inventory-mv-376">
                                {ui.text("inventory-mv-377", "LB Nagar")}
                              </td>
                              <td data-native-key="inventory-mv-378">
                                {ui.text(
                                  "inventory-mv-379",
                                  "Valves & instrumentation stockist (Secunderabad)",
                                )}
                                <span
                                  className={ui.className("inventory-mv-380", "sub")}
                                  data-native-key="inventory-mv-380"
                                >
                                  {ui.text("inventory-mv-381", "Invoice VIS/1124")}
                                </span>
                              </td>
                              <td data-native-key="inventory-mv-382">
                                {ui.text(
                                  "inventory-mv-383",
                                  "Regu Right Pressure Reducing Station - 16ERG1E",
                                )}
                              </td>
                              <td
                                className={ui.className("inventory-mv-384", "r mono v101in")}
                                data-native-key="inventory-mv-384"
                              >
                                {ui.text("inventory-mv-385", "+3")}
                              </td>
                              <td data-native-key="inventory-mv-386">
                                <span
                                  className={ui.className("inventory-mv-387", "pill active")}
                                  data-native-key="inventory-mv-387"
                                >
                                  {ui.text("inventory-mv-388", "Posted")}
                                </span>
                              </td>
                              <td data-native-key="inventory-mv-389">
                                {ui.text("inventory-mv-390", "Dhiraj")}
                                <span
                                  className={ui.className("inventory-mv-391", "sub")}
                                  data-native-key="inventory-mv-391"
                                >
                                  {ui.text("inventory-mv-392", "approved by Dhiraj")}
                                </span>
                              </td>
                            </tr>
                          )}
                          {ui.visible("inventory-mv-393") && (
                            <tr
                              className={ui.className("inventory-mv-393", "v101row")}
                              data-v101doc={"XFR-0007"}
                              data-native-key="inventory-mv-393"
                              onClick={(event) => ui.activate("inventory-mv-393", event)}
                            >
                              <td data-native-key="inventory-mv-394">
                                <b
                                  className={ui.className("inventory-mv-395", "mono")}
                                  data-native-key="inventory-mv-395"
                                >
                                  {ui.text("inventory-mv-396", "XFR-0007")}
                                </b>
                                <span
                                  className={ui.className("inventory-mv-397", "sub")}
                                  data-native-key="inventory-mv-397"
                                >
                                  {ui.text("inventory-mv-398", "25 Nov, 09:30")}
                                </span>
                              </td>
                              <td data-native-key="inventory-mv-399">
                                <span
                                  className={ui.className("inventory-mv-400", "v101t v101t-xfer")}
                                  data-native-key="inventory-mv-400"
                                >
                                  {ui.text("inventory-mv-401", "Transfer")}
                                </span>
                              </td>
                              <td data-native-key="inventory-mv-402">
                                {ui.text("inventory-mv-403", "LB Nagar → Dulapally")}
                              </td>
                              <td data-native-key="inventory-mv-404">
                                {ui.text("inventory-mv-405", "LB Nagar → Dulapally")}
                              </td>
                              <td data-native-key="inventory-mv-406">
                                {ui.text("inventory-mv-407", "Riello Gas Burner FS20")}
                                <span
                                  className={ui.className("inventory-mv-408", "sub")}
                                  data-native-key="inventory-mv-408"
                                >
                                  {ui.text("inventory-mv-409", "+ 1 more")}
                                </span>
                              </td>
                              <td
                                className={ui.className("inventory-mv-410", "r mono ")}
                                data-native-key="inventory-mv-410"
                              >
                                {ui.text("inventory-mv-411", "8")}
                              </td>
                              <td data-native-key="inventory-mv-412">
                                <span
                                  className={ui.className("inventory-mv-413", "pill active")}
                                  data-native-key="inventory-mv-413"
                                >
                                  {ui.text("inventory-mv-414", "Posted")}
                                </span>
                              </td>
                              <td data-native-key="inventory-mv-415">
                                {ui.text("inventory-mv-416", "Dhiraj")}
                                <span
                                  className={ui.className("inventory-mv-417", "sub")}
                                  data-native-key="inventory-mv-417"
                                >
                                  {ui.text("inventory-mv-418", "approved by Dhiraj")}
                                </span>
                              </td>
                            </tr>
                          )}
                          {ui.visible("inventory-mv-419") && (
                            <tr
                              className={ui.className("inventory-mv-419", "v101row")}
                              data-v101doc={"ISS-0041"}
                              data-native-key="inventory-mv-419"
                              onClick={(event) => ui.activate("inventory-mv-419", event)}
                            >
                              <td data-native-key="inventory-mv-420">
                                <b
                                  className={ui.className("inventory-mv-421", "mono")}
                                  data-native-key="inventory-mv-421"
                                >
                                  {ui.text("inventory-mv-422", "ISS-0041")}
                                </b>
                                <span
                                  className={ui.className("inventory-mv-423", "sub mono")}
                                  data-native-key="inventory-mv-423"
                                >
                                  {ui.text("inventory-mv-424", "DC-0041")}
                                </span>
                                <span
                                  className={ui.className("inventory-mv-425", "sub")}
                                  data-native-key="inventory-mv-425"
                                >
                                  {ui.text("inventory-mv-426", "18 Nov, 11:05")}
                                </span>
                              </td>
                              <td data-native-key="inventory-mv-427">
                                <span
                                  className={ui.className("inventory-mv-428", "v101t v101t-issue")}
                                  data-native-key="inventory-mv-428"
                                >
                                  {ui.text("inventory-mv-429", "Issue / delivery")}
                                </span>
                              </td>
                              <td data-native-key="inventory-mv-430">
                                {ui.text("inventory-mv-431", "LB Nagar")}
                              </td>
                              <td data-native-key="inventory-mv-432">
                                {ui.text("inventory-mv-433", "KNR Constructions Ltd")}
                                <span
                                  className={ui.className("inventory-mv-434", "sub mono")}
                                  data-native-key="inventory-mv-434"
                                >
                                  {ui.text("inventory-mv-435", "L-0398")}
                                </span>
                              </td>
                              <td data-native-key="inventory-mv-436">
                                {ui.text("inventory-mv-437", "Tecflame burner 439Kw")}
                                <span
                                  className={ui.className("inventory-mv-438", "sub")}
                                  data-native-key="inventory-mv-438"
                                >
                                  {ui.text("inventory-mv-439", "+ 3 more")}
                                </span>
                              </td>
                              <td
                                className={ui.className("inventory-mv-440", "r mono v101out")}
                                data-native-key="inventory-mv-440"
                              >
                                {ui.text("inventory-mv-441", "−6")}
                              </td>
                              <td data-native-key="inventory-mv-442">
                                <span
                                  className={ui.className("inventory-mv-443", "pill active")}
                                  data-native-key="inventory-mv-443"
                                >
                                  {ui.text("inventory-mv-444", "Delivered")}
                                </span>
                              </td>
                              <td data-native-key="inventory-mv-445">
                                {ui.text("inventory-mv-446", "Sneha Verma")}
                                <span
                                  className={ui.className("inventory-mv-447", "sub")}
                                  data-native-key="inventory-mv-447"
                                >
                                  {ui.text("inventory-mv-448", "approved by Dhiraj")}
                                </span>
                              </td>
                            </tr>
                          )}
                          {ui.visible("inventory-mv-449") && (
                            <tr
                              className={ui.className("inventory-mv-449", "v101row")}
                              data-v101doc={"RET-0003"}
                              data-native-key="inventory-mv-449"
                              onClick={(event) => ui.activate("inventory-mv-449", event)}
                            >
                              <td data-native-key="inventory-mv-450">
                                <b
                                  className={ui.className("inventory-mv-451", "mono")}
                                  data-native-key="inventory-mv-451"
                                >
                                  {ui.text("inventory-mv-452", "RET-0003")}
                                </b>
                                <span
                                  className={ui.className("inventory-mv-453", "sub")}
                                  data-native-key="inventory-mv-453"
                                >
                                  {ui.text("inventory-mv-454", "28 Nov, 16:00")}
                                </span>
                              </td>
                              <td data-native-key="inventory-mv-455">
                                <span
                                  className={ui.className("inventory-mv-456", "v101t v101t-ret")}
                                  data-native-key="inventory-mv-456"
                                >
                                  {ui.text("inventory-mv-457", "Customer return")}
                                </span>
                              </td>
                              <td data-native-key="inventory-mv-458">
                                {ui.text("inventory-mv-459", "LB Nagar")}
                              </td>
                              <td data-native-key="inventory-mv-460">
                                {ui.text("inventory-mv-461", "KNR Constructions Ltd")}
                                <span
                                  className={ui.className("inventory-mv-462", "sub mono")}
                                  data-native-key="inventory-mv-462"
                                >
                                  {ui.text("inventory-mv-463", "L-0398")}
                                </span>
                              </td>
                              <td data-native-key="inventory-mv-464">
                                {ui.text(
                                  "inventory-mv-465",
                                  "Regu Right Pressure Reducing Station - 16ERG1E",
                                )}
                              </td>
                              <td
                                className={ui.className("inventory-mv-466", "r mono v101in")}
                                data-native-key="inventory-mv-466"
                              >
                                {ui.text("inventory-mv-467", "+1")}
                              </td>
                              <td data-native-key="inventory-mv-468">
                                <span
                                  className={ui.className("inventory-mv-469", "pill active")}
                                  data-native-key="inventory-mv-469"
                                >
                                  {ui.text("inventory-mv-470", "Posted")}
                                </span>
                              </td>
                              <td data-native-key="inventory-mv-471">
                                {ui.text("inventory-mv-472", "Ravi Kumar")}
                                <span
                                  className={ui.className("inventory-mv-473", "sub")}
                                  data-native-key="inventory-mv-473"
                                >
                                  {ui.text("inventory-mv-474", "approved by Dhiraj")}
                                </span>
                              </td>
                            </tr>
                          )}
                          {ui.visible("inventory-mv-475") && (
                            <tr
                              className={ui.className("inventory-mv-475", "v101row")}
                              data-v101doc={"ADJ-0005"}
                              data-native-key="inventory-mv-475"
                              onClick={(event) => ui.activate("inventory-mv-475", event)}
                            >
                              <td data-native-key="inventory-mv-476">
                                <b
                                  className={ui.className("inventory-mv-477", "mono")}
                                  data-native-key="inventory-mv-477"
                                >
                                  {ui.text("inventory-mv-478", "ADJ-0005")}
                                </b>
                                <span
                                  className={ui.className("inventory-mv-479", "sub")}
                                  data-native-key="inventory-mv-479"
                                >
                                  {ui.text("inventory-mv-480", "29 Nov, 10:10")}
                                </span>
                              </td>
                              <td data-native-key="inventory-mv-481">
                                <span
                                  className={ui.className("inventory-mv-482", "v101t v101t-adj")}
                                  data-native-key="inventory-mv-482"
                                >
                                  {ui.text("inventory-mv-483", "Adjustment")}
                                </span>
                              </td>
                              <td data-native-key="inventory-mv-484">
                                {ui.text("inventory-mv-485", "Dulapally")}
                              </td>
                              <td data-native-key="inventory-mv-486">{ui.text("inventory-mv-487", "—")}</td>
                              <td data-native-key="inventory-mv-488">
                                {ui.text("inventory-mv-489", "Pressure Gauge 0 - 400 m Bar")}
                              </td>
                              <td
                                className={ui.className("inventory-mv-490", "r mono ")}
                                data-native-key="inventory-mv-490"
                              >
                                {ui.text("inventory-mv-491", "1")}
                              </td>
                              <td data-native-key="inventory-mv-492">
                                <span
                                  className={ui.className("inventory-mv-493", "pill active")}
                                  data-native-key="inventory-mv-493"
                                >
                                  {ui.text("inventory-mv-494", "Posted")}
                                </span>
                              </td>
                              <td data-native-key="inventory-mv-495">
                                {ui.text("inventory-mv-496", "Ravi Kumar")}
                                <span
                                  className={ui.className("inventory-mv-497", "sub")}
                                  data-native-key="inventory-mv-497"
                                >
                                  {ui.text("inventory-mv-498", "approved by Rajender Reddy")}
                                </span>
                              </td>
                            </tr>
                          )}
                          {ui.visible("inventory-mv-499") && (
                            <tr
                              className={ui.className("inventory-mv-499", "v101row")}
                              data-v101doc={"ISS-0042"}
                              data-native-key="inventory-mv-499"
                              onClick={(event) => ui.activate("inventory-mv-499", event)}
                            >
                              <td data-native-key="inventory-mv-500">
                                <b
                                  className={ui.className("inventory-mv-501", "mono")}
                                  data-native-key="inventory-mv-501"
                                >
                                  {ui.text("inventory-mv-502", "ISS-0042")}
                                </b>
                                <span
                                  className={ui.className("inventory-mv-503", "sub mono")}
                                  data-native-key="inventory-mv-503"
                                >
                                  {ui.text("inventory-mv-504", "DC-0042")}
                                </span>
                                <span
                                  className={ui.className("inventory-mv-505", "sub")}
                                  data-native-key="inventory-mv-505"
                                >
                                  {ui.text("inventory-mv-506", "01 Dec, 17:20")}
                                </span>
                              </td>
                              <td data-native-key="inventory-mv-507">
                                <span
                                  className={ui.className("inventory-mv-508", "v101t v101t-issue")}
                                  data-native-key="inventory-mv-508"
                                >
                                  {ui.text("inventory-mv-509", "Issue / delivery")}
                                </span>
                              </td>
                              <td data-native-key="inventory-mv-510">
                                {ui.text("inventory-mv-511", "Dulapally")}
                              </td>
                              <td data-native-key="inventory-mv-512">
                                {ui.text("inventory-mv-513", "SLMI Infra Projects Pvt Ltd")}
                                <span
                                  className={ui.className("inventory-mv-514", "sub mono")}
                                  data-native-key="inventory-mv-514"
                                >
                                  {ui.text("inventory-mv-515", "L-0421")}
                                </span>
                              </td>
                              <td data-native-key="inventory-mv-516">
                                {ui.text(
                                  "inventory-mv-517",
                                  "Vapo Right Heaterless Type LPG Vaporiser 150 K",
                                )}
                                <span
                                  className={ui.className("inventory-mv-518", "sub")}
                                  data-native-key="inventory-mv-518"
                                >
                                  {ui.text("inventory-mv-519", "+ 2 more")}
                                </span>
                              </td>
                              <td
                                className={ui.className("inventory-mv-520", "r mono v101out")}
                                data-native-key="inventory-mv-520"
                              >
                                {ui.text("inventory-mv-521", "−5")}
                              </td>
                              <td data-native-key="inventory-mv-522">
                                <span
                                  className={ui.className("inventory-mv-523", "pill v101blue")}
                                  data-native-key="inventory-mv-523"
                                >
                                  {ui.text("inventory-mv-524", "In transit")}
                                </span>
                              </td>
                              <td data-native-key="inventory-mv-525">
                                {ui.text("inventory-mv-526", "Sneha Verma")}
                                <span
                                  className={ui.className("inventory-mv-527", "sub")}
                                  data-native-key="inventory-mv-527"
                                >
                                  {ui.text("inventory-mv-528", "approved by Dhiraj")}
                                </span>
                              </td>
                            </tr>
                          )}
                          {ui.visible("inventory-mv-529") && (
                            <tr
                              className={ui.className("inventory-mv-529", "v101row")}
                              data-v101doc={"ISS-0043"}
                              data-native-key="inventory-mv-529"
                              onClick={(event) => ui.activate("inventory-mv-529", event)}
                            >
                              <td data-native-key="inventory-mv-530">
                                <b
                                  className={ui.className("inventory-mv-531", "mono")}
                                  data-native-key="inventory-mv-531"
                                >
                                  {ui.text("inventory-mv-532", "ISS-0043")}
                                </b>
                                <span
                                  className={ui.className("inventory-mv-533", "sub")}
                                  data-native-key="inventory-mv-533"
                                >
                                  {ui.text("inventory-mv-534", "02 Dec, 16:45")}
                                </span>
                              </td>
                              <td data-native-key="inventory-mv-535">
                                <span
                                  className={ui.className("inventory-mv-536", "v101t v101t-issue")}
                                  data-native-key="inventory-mv-536"
                                >
                                  {ui.text("inventory-mv-537", "Issue / delivery")}
                                </span>
                              </td>
                              <td data-native-key="inventory-mv-538">
                                {ui.text("inventory-mv-539", "LB Nagar")}
                              </td>
                              <td data-native-key="inventory-mv-540">
                                {ui.text("inventory-mv-541", "K2 Infragen Ltd")}
                                <span
                                  className={ui.className("inventory-mv-542", "sub mono")}
                                  data-native-key="inventory-mv-542"
                                >
                                  {ui.text("inventory-mv-543", "L-0412")}
                                </span>
                              </td>
                              <td data-native-key="inventory-mv-544">
                                {ui.text("inventory-mv-545", "Riello Gas Burner FS20")}
                                <span
                                  className={ui.className("inventory-mv-546", "sub")}
                                  data-native-key="inventory-mv-546"
                                >
                                  {ui.text("inventory-mv-547", "+ 2 more")}
                                </span>
                              </td>
                              <td
                                className={ui.className("inventory-mv-548", "r mono v101out")}
                                data-native-key="inventory-mv-548"
                              >
                                {ui.text("inventory-mv-549", "−6")}
                              </td>
                              <td data-native-key="inventory-mv-550">
                                <span
                                  className={ui.className("inventory-mv-551", "pill v101blue")}
                                  data-native-key="inventory-mv-551"
                                >
                                  {ui.text("inventory-mv-552", "Approved · to dispatch")}
                                </span>
                              </td>
                              <td data-native-key="inventory-mv-553">
                                {ui.text("inventory-mv-554", "Sneha Verma")}
                                <span
                                  className={ui.className("inventory-mv-555", "sub")}
                                  data-native-key="inventory-mv-555"
                                >
                                  {ui.text("inventory-mv-556", "approved by Dhiraj")}
                                </span>
                              </td>
                            </tr>
                          )}
                          {ui.visible("inventory-mv-557") && (
                            <tr
                              className={ui.className("inventory-mv-557", "v101row")}
                              data-v101doc={"ISS-0044"}
                              data-native-key="inventory-mv-557"
                              onClick={(event) => ui.activate("inventory-mv-557", event)}
                            >
                              <td data-native-key="inventory-mv-558">
                                <b
                                  className={ui.className("inventory-mv-559", "mono")}
                                  data-native-key="inventory-mv-559"
                                >
                                  {ui.text("inventory-mv-560", "ISS-0044")}
                                </b>
                                <span
                                  className={ui.className("inventory-mv-561", "sub")}
                                  data-native-key="inventory-mv-561"
                                >
                                  {ui.text("inventory-mv-562", "03 Dec, 16:20")}
                                </span>
                              </td>
                              <td data-native-key="inventory-mv-563">
                                <span
                                  className={ui.className("inventory-mv-564", "v101t v101t-issue")}
                                  data-native-key="inventory-mv-564"
                                >
                                  {ui.text("inventory-mv-565", "Issue / delivery")}
                                </span>
                              </td>
                              <td data-native-key="inventory-mv-566">
                                {ui.text("inventory-mv-567", "Dulapally")}
                              </td>
                              <td data-native-key="inventory-mv-568">
                                {ui.text("inventory-mv-569", "Bharat Polymers")}
                                <span
                                  className={ui.className("inventory-mv-570", "sub mono")}
                                  data-native-key="inventory-mv-570"
                                >
                                  {ui.text("inventory-mv-571", "L-0176")}
                                </span>
                              </td>
                              <td data-native-key="inventory-mv-572">
                                {ui.text(
                                  "inventory-mv-573",
                                  "Glycerin Filled Bourdon Tube Pressure Gauge 0 ",
                                )}
                                <span
                                  className={ui.className("inventory-mv-574", "sub")}
                                  data-native-key="inventory-mv-574"
                                >
                                  {ui.text("inventory-mv-575", "+ 1 more")}
                                </span>
                              </td>
                              <td
                                className={ui.className("inventory-mv-576", "r mono v101out")}
                                data-native-key="inventory-mv-576"
                              >
                                {ui.text("inventory-mv-577", "−3")}
                              </td>
                              <td data-native-key="inventory-mv-578">
                                <span
                                  className={ui.className("inventory-mv-579", "pill hold")}
                                  data-native-key="inventory-mv-579"
                                >
                                  {ui.text("inventory-mv-580", "Awaiting approval")}
                                </span>
                              </td>
                              <td data-native-key="inventory-mv-581">
                                {ui.text("inventory-mv-582", "Ravi Kumar")}
                                <span
                                  className={ui.className("inventory-mv-583", "sub")}
                                  data-native-key="inventory-mv-583"
                                >
                                  {ui.text("inventory-mv-584", "waiting")}
                                </span>
                              </td>
                            </tr>
                          )}
                          {ui.visible("inventory-mv-585") && (
                            <tr
                              className={ui.className("inventory-mv-585", "v101row")}
                              data-v101doc={"GRN-0033"}
                              data-native-key="inventory-mv-585"
                              onClick={(event) => ui.activate("inventory-mv-585", event)}
                            >
                              <td data-native-key="inventory-mv-586">
                                <b
                                  className={ui.className("inventory-mv-587", "mono")}
                                  data-native-key="inventory-mv-587"
                                >
                                  {ui.text("inventory-mv-588", "GRN-0033")}
                                </b>
                                <span
                                  className={ui.className("inventory-mv-589", "sub")}
                                  data-native-key="inventory-mv-589"
                                >
                                  {ui.text("inventory-mv-590", "03 Dec, 17:05")}
                                </span>
                              </td>
                              <td data-native-key="inventory-mv-591">
                                <span
                                  className={ui.className("inventory-mv-592", "v101t v101t-grn")}
                                  data-native-key="inventory-mv-592"
                                >
                                  {ui.text("inventory-mv-593", "Goods received")}
                                </span>
                              </td>
                              <td data-native-key="inventory-mv-594">
                                {ui.text("inventory-mv-595", "Dulapally")}
                              </td>
                              <td data-native-key="inventory-mv-596">
                                {ui.text("inventory-mv-597", "Pipeline & fittings dealer (Hyderabad)")}
                                <span
                                  className={ui.className("inventory-mv-598", "sub")}
                                  data-native-key="inventory-mv-598"
                                >
                                  {ui.text("inventory-mv-599", "Invoice PFD/7781")}
                                </span>
                              </td>
                              <td data-native-key="inventory-mv-600">
                                {ui.text("inventory-mv-601", '3/8" Omega Enolgas ball valve M x F')}
                              </td>
                              <td
                                className={ui.className("inventory-mv-602", "r mono v101in")}
                                data-native-key="inventory-mv-602"
                              >
                                {ui.text("inventory-mv-603", "+10")}
                              </td>
                              <td data-native-key="inventory-mv-604">
                                <span
                                  className={ui.className("inventory-mv-605", "pill hold")}
                                  data-native-key="inventory-mv-605"
                                >
                                  {ui.text("inventory-mv-606", "Awaiting approval")}
                                </span>
                              </td>
                              <td data-native-key="inventory-mv-607">
                                {ui.text("inventory-mv-608", "Ravi Kumar")}
                                <span
                                  className={ui.className("inventory-mv-609", "sub")}
                                  data-native-key="inventory-mv-609"
                                >
                                  {ui.text("inventory-mv-610", "waiting")}
                                </span>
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
        {ui.text("inventory-mv-611", "\n")}
      </section>
    </div>
  );
}
