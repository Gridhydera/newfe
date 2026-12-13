// Native JSX migrated from the supplied Grid design. No HTML parser or runtime scripts.
export default function InventorySnScreen({ ui }) {
  return (
    <div className="native-document native-outer" data-native-screen="inventory-sn">
      <section
        className={ui.className("inventory-sn-1", "mockup-section active")}
        id={"inventory"}
        data-native-key="inventory-sn-1"
      >
        {ui.text("inventory-sn-2", "\n\n")}
        <div className={ui.className("inventory-sn-3", "app-shell")} data-native-key="inventory-sn-3">
          <aside className={ui.className("inventory-sn-4", "app-side")} data-native-key="inventory-sn-4">
            {ui.text("inventory-sn-5", "\n  ")}
            <a
              className={ui.className("inventory-sn-6", "brand")}
              href={"#overview"}
              title={"Back to the overview"}
              data-native-key="inventory-sn-6"
              onClick={(event) => ui.activate("inventory-sn-6", event)}
            >
              <span
                className={ui.className("inventory-sn-7", "brand-logo")}
                role={"img"}
                aria-label={"Clear Energy"}
                data-native-key="inventory-sn-7"
                onClick={(event) => ui.activate("inventory-sn-7", event)}
              ></span>
            </a>
            {ui.text("inventory-sn-8", "\n  ")}
            <nav className={ui.className("inventory-sn-9", "app-nav")} data-native-key="inventory-sn-9">
              {ui.text("inventory-sn-10", "\n    ")}
              <div className={ui.className("inventory-sn-11", "nav-group")} data-native-key="inventory-sn-11">
                <a
                  className={ui.className("inventory-sn-12", "nav-item")}
                  href={"#today"}
                  data-v4tab={"today"}
                  title={"Opens web tab 21 · Today"}
                  data-native-key="inventory-sn-12"
                  onClick={(event) => ui.activate("inventory-sn-12", event)}
                >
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
                    data-native-key="inventory-sn-13"
                  >
                    <circle cx={"12"} cy={"12"} r={"10"} data-native-key="inventory-sn-14"></circle>
                    <path d={"M12 6v6l4 2"} data-native-key="inventory-sn-15"></path>
                  </svg>
                  {ui.text("inventory-sn-16", "Today ")}
                  <span
                    className={ui.className("inventory-sn-17", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="inventory-sn-17"
                  >
                    {ui.text("inventory-sn-18", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("inventory-sn-19", "nav-item")}
                  href={"#dashboard"}
                  data-v4tab={"dashboard"}
                  title={"Opens web tab 22 · Dashboard"}
                  data-native-key="inventory-sn-19"
                  onClick={(event) => ui.activate("inventory-sn-19", event)}
                >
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
                    data-native-key="inventory-sn-20"
                  >
                    <rect x={"3"} y={"3"} width={"7"} height={"7"} data-native-key="inventory-sn-21"></rect>
                    <rect x={"14"} y={"3"} width={"7"} height={"7"} data-native-key="inventory-sn-22"></rect>
                    <rect x={"3"} y={"14"} width={"7"} height={"7"} data-native-key="inventory-sn-23"></rect>
                    <rect x={"14"} y={"14"} width={"7"} height={"7"} data-native-key="inventory-sn-24"></rect>
                  </svg>
                  {ui.text("inventory-sn-25", "Dashboard ")}
                  <span
                    className={ui.className("inventory-sn-26", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="inventory-sn-26"
                  >
                    {ui.text("inventory-sn-27", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("inventory-sn-28", "nav-item")}
                  href={"#task-filters"}
                  data-v4tab={"task-filters"}
                  title={"Opens web tab 15 · Task filters"}
                  data-native-key="inventory-sn-28"
                  onClick={(event) => ui.activate("inventory-sn-28", event)}
                >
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
                    data-native-key="inventory-sn-29"
                  >
                    <rect
                      x={"3"}
                      y={"3"}
                      width={"18"}
                      height={"18"}
                      rx={"2"}
                      data-native-key="inventory-sn-30"
                    ></rect>
                    <path d={"M9 11l2 2 4-4"} data-native-key="inventory-sn-31"></path>
                  </svg>
                  {ui.text("inventory-sn-32", "Tasks")}
                  <span
                    className={ui.className("inventory-sn-33", "cnt")}
                    data-v6cnt={"task-filters"}
                    data-native-key="inventory-sn-33"
                    onClick={(event) => ui.activate("inventory-sn-33", event)}
                  >
                    {ui.text("inventory-sn-34", "11")}
                  </span>
                </a>
                <a
                  className={ui.className("inventory-sn-35", "nav-item")}
                  href={"#leads"}
                  data-v4tab={"leads"}
                  title={"Opens web tab 1 · Leads grid"}
                  data-native-key="inventory-sn-35"
                  onClick={(event) => ui.activate("inventory-sn-35", event)}
                >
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
                    data-native-key="inventory-sn-36"
                  >
                    <path d={"M3 3v18h18M7 14l4-4 4 4 5-5"} data-native-key="inventory-sn-37"></path>
                  </svg>
                  {ui.text("inventory-sn-38", "Leads")}
                  <span
                    className={ui.className("inventory-sn-39", "cnt")}
                    data-v6cnt={"leads"}
                    data-native-key="inventory-sn-39"
                    onClick={(event) => ui.activate("inventory-sn-39", event)}
                  >
                    {ui.text("inventory-sn-40", "26")}
                  </span>
                </a>
                <a
                  className={ui.className("inventory-sn-41", "nav-item")}
                  href={"#vendors"}
                  data-v4tab={"vendors"}
                  title={"Opens web tab 4 · Vendors"}
                  data-native-key="inventory-sn-41"
                  onClick={(event) => ui.activate("inventory-sn-41", event)}
                >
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
                    data-native-key="inventory-sn-42"
                  >
                    <path d={"M3 7h11v8H3zM14 10h4l3 3v2h-7z"} data-native-key="inventory-sn-43"></path>
                    <circle cx={"7"} cy={"17"} r={"2"} data-native-key="inventory-sn-44"></circle>
                    <circle cx={"17"} cy={"17"} r={"2"} data-native-key="inventory-sn-45"></circle>
                  </svg>
                  {ui.text("inventory-sn-46", "Vendors")}
                  <span
                    className={ui.className("inventory-sn-47", "cnt")}
                    data-v6cnt={"vendors"}
                    data-native-key="inventory-sn-47"
                    onClick={(event) => ui.activate("inventory-sn-47", event)}
                  >
                    {ui.text("inventory-sn-48", "11")}
                  </span>
                </a>
                <a
                  className={ui.className("inventory-sn-49", "nav-item active")}
                  href={"#inventory"}
                  data-v4tab={"inventory"}
                  title={"Opens web tab 24 · Inventory"}
                  data-native-key="inventory-sn-49"
                  onClick={(event) => ui.activate("inventory-sn-49", event)}
                >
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
                    data-native-key="inventory-sn-50"
                  >
                    <path d={"M21 8l-9-5-9 5v8l9 5 9-5z"} data-native-key="inventory-sn-51"></path>
                    <path d={"M3 8l9 5 9-5M12 13v8"} data-native-key="inventory-sn-52"></path>
                  </svg>
                  {ui.text("inventory-sn-53", "Inventory ")}
                  <span
                    className={ui.className("inventory-sn-54", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="inventory-sn-54"
                  >
                    {ui.text("inventory-sn-55", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("inventory-sn-56", "nav-item")}
                  href={"#people"}
                  data-v4tab={"people"}
                  title={"Opens web tab 23 · People"}
                  data-native-key="inventory-sn-56"
                  onClick={(event) => ui.activate("inventory-sn-56", event)}
                >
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
                    data-native-key="inventory-sn-57"
                  >
                    <circle cx={"9"} cy={"7"} r={"4"} data-native-key="inventory-sn-58"></circle>
                    <path
                      d={"M2 21v-2a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v2"}
                      data-native-key="inventory-sn-59"
                    ></path>
                  </svg>
                  {ui.text("inventory-sn-60", "People ")}
                  <span
                    className={ui.className("inventory-sn-61", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="inventory-sn-61"
                  >
                    {ui.text("inventory-sn-62", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("inventory-sn-63", "nav-item")}
                  href={"#leave-appeals"}
                  data-v4tab={"leave-appeals"}
                  title={"Opens web tab 18 · Leave appeals"}
                  data-native-key="inventory-sn-63"
                  onClick={(event) => ui.activate("inventory-sn-63", event)}
                >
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
                    data-native-key="inventory-sn-64"
                  >
                    <rect
                      x={"3"}
                      y={"5"}
                      width={"18"}
                      height={"16"}
                      rx={"2"}
                      data-native-key="inventory-sn-65"
                    ></rect>
                    <path d={"M3 10h18M8 3v4M16 3v4M9 15l2 2 4-4"} data-native-key="inventory-sn-66"></path>
                  </svg>
                  {ui.text("inventory-sn-67", "Leave ")}
                  <span
                    className={ui.className("inventory-sn-68", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="inventory-sn-68"
                  >
                    {ui.text("inventory-sn-69", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("inventory-sn-70", "nav-item")}
                  href={"#field-activity"}
                  data-v4tab={"field-activity"}
                  title={"Opens tab 13 · Field Activity"}
                  data-native-key="inventory-sn-70"
                  onClick={(event) => ui.activate("inventory-sn-70", event)}
                >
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
                    data-native-key="inventory-sn-71"
                  >
                    <circle cx={"12"} cy={"10"} r={"3"} data-native-key="inventory-sn-72"></circle>
                    <path
                      d={"M12 2a8 8 0 0 0-8 8c0 6 8 12 8 12s8-6 8-12a8 8 0 0 0-8-8z"}
                      data-native-key="inventory-sn-73"
                    ></path>
                  </svg>
                  {ui.text("inventory-sn-74", "Field Activity")}
                </a>
                <a
                  className={ui.className("inventory-sn-75", "nav-item")}
                  href={"#announcements"}
                  data-v4tab={"announcements"}
                  title={"Opens web tab 19 · Announcements"}
                  data-native-key="inventory-sn-75"
                  onClick={(event) => ui.activate("inventory-sn-75", event)}
                >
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
                    data-native-key="inventory-sn-76"
                  >
                    <path
                      d={
                        "M3 11v2a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1zM15 8.5a5 5 0 0 1 0 7M18 6a8.5 8.5 0 0 1 0 12"
                      }
                      data-native-key="inventory-sn-77"
                    ></path>
                  </svg>
                  {ui.text("inventory-sn-78", "Announcements ")}
                  <span
                    className={ui.className("inventory-sn-79", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="inventory-sn-79"
                  >
                    {ui.text("inventory-sn-80", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("inventory-sn-81", "nav-item")}
                  href={"#reports"}
                  data-v4tab={"reports"}
                  title={"Opens web tab 10 · Reports & analytics"}
                  data-native-key="inventory-sn-81"
                  onClick={(event) => ui.activate("inventory-sn-81", event)}
                >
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
                    data-native-key="inventory-sn-82"
                  >
                    <path d={"M3 3v18h18"} data-native-key="inventory-sn-83"></path>
                    <rect x={"7"} y={"13"} width={"3"} height={"5"} data-native-key="inventory-sn-84"></rect>
                    <rect x={"12"} y={"9"} width={"3"} height={"9"} data-native-key="inventory-sn-85"></rect>
                    <rect x={"17"} y={"6"} width={"3"} height={"12"} data-native-key="inventory-sn-86"></rect>
                  </svg>
                  {ui.text("inventory-sn-87", "Reports")}
                </a>
              </div>
              {ui.text("inventory-sn-88", "\n    ")}
              <div className={ui.className("inventory-sn-89", "nav-group")} data-native-key="inventory-sn-89">
                <h6 data-native-key="inventory-sn-90">{ui.text("inventory-sn-91", "Admin")}</h6>
                <a
                  className={ui.className("inventory-sn-92", "nav-item")}
                  href={"#priority"}
                  data-v4tab={"priority"}
                  title={"Opens web tab 9 · Priority parameters"}
                  data-native-key="inventory-sn-92"
                  onClick={(event) => ui.activate("inventory-sn-92", event)}
                >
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
                    data-native-key="inventory-sn-93"
                  >
                    <path
                      d={"M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"}
                      data-native-key="inventory-sn-94"
                    ></path>
                  </svg>
                  {ui.text("inventory-sn-95", "Priority parameters")}
                </a>
                <a
                  className={ui.className("inventory-sn-96", "nav-item")}
                  href={"#masters"}
                  data-v4tab={"masters"}
                  title={"Opens web tab 11 · Masters"}
                  data-native-key="inventory-sn-96"
                  onClick={(event) => ui.activate("inventory-sn-96", event)}
                >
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
                    data-native-key="inventory-sn-97"
                  >
                    <ellipse cx={"12"} cy={"5"} rx={"8"} ry={"3"} data-native-key="inventory-sn-98"></ellipse>
                    <path
                      d={"M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"}
                      data-native-key="inventory-sn-99"
                    ></path>
                  </svg>
                  {ui.text("inventory-sn-100", "Masters")}
                  <span
                    className={ui.className("inventory-sn-101", "cnt v10cnt")}
                    title={"2 new items waiting for approval"}
                    data-native-key="inventory-sn-101"
                  >
                    {ui.text("inventory-sn-102", "2")}
                  </span>
                </a>
                <a
                  className={ui.className("inventory-sn-103", "nav-item")}
                  href={"#reporting-timings"}
                  data-v4tab={"reporting-timings:roles"}
                  title={"Opens web tab 20 · Settings › Roles & permissions"}
                  data-native-key="inventory-sn-103"
                  onClick={(event) => ui.activate("inventory-sn-103", event)}
                >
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
                    data-native-key="inventory-sn-104"
                  >
                    <path
                      d={"M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"}
                      data-native-key="inventory-sn-105"
                    ></path>
                    <path d={"M9 12l2 2 4-4"} data-native-key="inventory-sn-106"></path>
                  </svg>
                  {ui.text("inventory-sn-107", "Users & permissions")}
                </a>
                <a
                  className={ui.className("inventory-sn-108", "nav-item")}
                  href={"#reporting-timings"}
                  data-v4tab={"reporting-timings:offices"}
                  title={"Opens web tab 20 · Settings › Offices"}
                  data-native-key="inventory-sn-108"
                  onClick={(event) => ui.activate("inventory-sn-108", event)}
                >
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
                    data-native-key="inventory-sn-109"
                  >
                    <path
                      d={"M4 21V5l8-3v19M12 8h8v13M2 21h20M8 9h.01M8 13h.01M8 17h.01M16 12h.01M16 16h.01"}
                      data-native-key="inventory-sn-110"
                    ></path>
                  </svg>
                  {ui.text("inventory-sn-111", "Offices")}
                </a>
                <a
                  className={ui.className("inventory-sn-112", "nav-item")}
                  href={"#system-activity"}
                  data-v4tab={"system-activity"}
                  title={"Opens web tab 14 · System Activity"}
                  data-native-key="inventory-sn-112"
                  onClick={(event) => ui.activate("inventory-sn-112", event)}
                >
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
                    data-native-key="inventory-sn-113"
                  >
                    <path d={"M3 12h4l3-8 4 16 3-8h4"} data-native-key="inventory-sn-114"></path>
                  </svg>
                  {ui.text("inventory-sn-115", "System activity ")}
                  <span
                    className={ui.className("inventory-sn-116", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="inventory-sn-116"
                  >
                    {ui.text("inventory-sn-117", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("inventory-sn-118", "nav-item")}
                  href={"#reporting-timings"}
                  data-v4tab={"reporting-timings:timings"}
                  title={"Opens web tab 20 · Settings › Reporting timings"}
                  data-native-key="inventory-sn-118"
                  onClick={(event) => ui.activate("inventory-sn-118", event)}
                >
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
                    data-native-key="inventory-sn-119"
                  >
                    <circle cx={"12"} cy={"13"} r={"8"} data-native-key="inventory-sn-120"></circle>
                    <path d={"M12 9v4l2 2M10 2h4"} data-native-key="inventory-sn-121"></path>
                  </svg>
                  {ui.text("inventory-sn-122", "Reporting timings ")}
                  <span
                    className={ui.className("inventory-sn-123", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="inventory-sn-123"
                  >
                    {ui.text("inventory-sn-124", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("inventory-sn-125", "nav-item")}
                  href={"#reporting-timings"}
                  data-v4tab={"reporting-timings:general"}
                  title={"Opens web tab 20 · Settings › General"}
                  data-native-key="inventory-sn-125"
                  onClick={(event) => ui.activate("inventory-sn-125", event)}
                >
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
                    data-native-key="inventory-sn-126"
                  >
                    <circle cx={"12"} cy={"12"} r={"3"} data-native-key="inventory-sn-127"></circle>
                    <path
                      d={
                        "M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1 7 17M17 7l2.1-2.1"
                      }
                      data-native-key="inventory-sn-128"
                    ></path>
                  </svg>
                  {ui.text("inventory-sn-129", "Settings")}
                </a>
                <a
                  className={ui.className("inventory-sn-130", "nav-item")}
                  href={"#task-filters"}
                  data-v4tab={"task-filters:trash"}
                  title={"Opens web tab 15 · Admin › Trash"}
                  data-native-key="inventory-sn-130"
                  onClick={(event) => ui.activate("inventory-sn-130", event)}
                >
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
                    data-native-key="inventory-sn-131"
                  >
                    <path
                      d={"M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14M10 11v6M14 11v6"}
                      data-native-key="inventory-sn-132"
                    ></path>
                  </svg>
                  {ui.text("inventory-sn-133", "Trash ")}
                  <span
                    className={ui.className("inventory-sn-134", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="inventory-sn-134"
                  >
                    {ui.text("inventory-sn-135", "new")}
                  </span>
                </a>
              </div>
              {ui.text("inventory-sn-136", "\n  ")}
            </nav>
            {ui.text("inventory-sn-137", "\n  ")}
            <div
              className={ui.className("inventory-sn-138", "side-foot v5me")}
              role={"button"}
              tabIndex={"0"}
              aria-haspopup={"menu"}
              title={"Account · profile, help, sign out"}
              data-native-key="inventory-sn-138"
              onClick={(event) => ui.account(event)}
            >
              <div className={ui.className("inventory-sn-139", "avatar")} data-native-key="inventory-sn-139">
                {ui.identity("initials")}
              </div>
              <div data-native-key="inventory-sn-141">
                <div
                  className={ui.className("inventory-sn-142", "ws-name")}
                  data-native-key="inventory-sn-142"
                >
                  {ui.identity("name")}
                </div>
                <div
                  className={ui.className("inventory-sn-144", "ws-meta")}
                  data-native-key="inventory-sn-144"
                >
                  {ui.identity("meta")}
                </div>
              </div>
            </div>
            {ui.text("inventory-sn-146", "\n")}
          </aside>
          <main className={ui.className("inventory-sn-147", "app-main")} data-native-key="inventory-sn-147">
            <div className={ui.className("inventory-sn-148", "topbar")} data-native-key="inventory-sn-148">
              <div data-native-key="inventory-sn-149">
                <div className={ui.className("inventory-sn-150", "crumb")} data-native-key="inventory-sn-150">
                  <a
                    href={"#today"}
                    className={ui.className("inventory-sn-151", "v7cl")}
                    data-native-key="inventory-sn-151"
                    onClick={(event) => ui.activate("inventory-sn-151", event)}
                  >
                    {ui.text("inventory-sn-152", "Workspace")}
                  </a>
                  {ui.text("inventory-sn-153", " ")}
                  <i className={ui.className("inventory-sn-154", "v7cs")} data-native-key="inventory-sn-154">
                    {ui.text("inventory-sn-155", "›")}
                  </i>
                  {ui.text("inventory-sn-156", " ")}
                  <b data-native-key="inventory-sn-157">{ui.text("inventory-sn-158", "Inventory")}</b>
                </div>
                <h1 data-native-key="inventory-sn-159">{ui.heading("inventory-sn-160", "Inventory")}</h1>
              </div>
              <div
                className={ui.className("inventory-sn-161", "cmdk")}
                role={"button"}
                tabIndex={"0"}
                title={"Search · ⌘K"}
                data-native-key="inventory-sn-161"
                onClick={(event) => ui.activate("inventory-sn-161", event)}
              >
                <svg
                  width={"16"}
                  height={"16"}
                  viewBox={"0 0 24 24"}
                  fill={"none"}
                  stroke={"currentColor"}
                  strokeWidth={"1.8"}
                  strokeLinecap={"round"}
                  strokeLinejoin={"round"}
                  data-native-key="inventory-sn-162"
                >
                  <circle cx={"11"} cy={"11"} r={"7"} data-native-key="inventory-sn-163"></circle>
                  <path d={"M20 20l-3.5-3.5"} data-native-key="inventory-sn-164"></path>
                </svg>
                {ui.text("inventory-sn-165", " Search leads, tasks, vendors… ")}
                <kbd data-native-key="inventory-sn-166">{ui.text("inventory-sn-167", "⌘K")}</kbd>
              </div>
            </div>
            <div
              className={ui.className("inventory-sn-168", "content")}
              id={"invRoot"}
              data-native-key="inventory-sn-168"
            >
              <div className={ui.className("inventory-sn-169", "v101who")} data-native-key="inventory-sn-169">
                <span data-native-key="inventory-sn-170">{ui.text("inventory-sn-171", "Viewing as")}</span>
                <select
                  className={ui.className("inventory-sn-172", "select v101me")}
                  data-native-key="inventory-sn-172"
                  value={ui.value("inventory-sn-172", "Dhiraj")}
                  onChange={(event) => ui.change("inventory-sn-172", event.target.value, event)}
                >
                  <option data-native-key="inventory-sn-173">
                    {ui.text("inventory-sn-174", "Dhiraj · Manager")}
                  </option>
                  <option data-native-key="inventory-sn-175">
                    {ui.text("inventory-sn-176", "Rajender Reddy · Admin")}
                  </option>
                  <option data-native-key="inventory-sn-177">
                    {ui.text("inventory-sn-178", "Sneha Verma · Member")}
                  </option>
                  <option data-native-key="inventory-sn-179">
                    {ui.text("inventory-sn-180", "Ravi Kumar · Member")}
                  </option>
                </select>
                <span
                  className={ui.className("inventory-sn-181", "muted")}
                  data-native-key="inventory-sn-181"
                >
                  {ui.text(
                    "inventory-sn-182",
                    "Can approve, receive, transfer, adjust and dispatch · sees stock value",
                  )}
                </span>
              </div>
              <div
                className={ui.className("inventory-sn-183", "kpis v101kpis")}
                data-native-key="inventory-sn-183"
              >
                <div
                  className={ui.className("inventory-sn-184", "kpi v101kpi")}
                  data-v101kp={"stock"}
                  role={"button"}
                  tabIndex={"0"}
                  data-native-key="inventory-sn-184"
                  onClick={(event) => ui.activate("inventory-sn-184", event)}
                >
                  <div className={ui.className("inventory-sn-185", "v")} data-native-key="inventory-sn-185">
                    {ui.text("inventory-sn-186", "15")}
                  </div>
                  <div className={ui.className("inventory-sn-187", "l")} data-native-key="inventory-sn-187">
                    {ui.text("inventory-sn-188", "Items stocked")}
                  </div>
                  <div className={ui.className("inventory-sn-189", "s")} data-native-key="inventory-sn-189">
                    {ui.text("inventory-sn-190", "LB Nagar · Dulapally")}
                  </div>
                </div>
                <div
                  className={ui.className("inventory-sn-191", "kpi v101kpi")}
                  data-v101kp={"stock"}
                  role={"button"}
                  tabIndex={"0"}
                  data-native-key="inventory-sn-191"
                  onClick={(event) => ui.activate("inventory-sn-191", event)}
                >
                  <div className={ui.className("inventory-sn-192", "v")} data-native-key="inventory-sn-192">
                    {ui.text("inventory-sn-193", "₹20.41 L")}
                  </div>
                  <div className={ui.className("inventory-sn-194", "l")} data-native-key="inventory-sn-194">
                    {ui.text("inventory-sn-195", "Stock value")}
                  </div>
                  <div className={ui.className("inventory-sn-196", "s")} data-native-key="inventory-sn-196">
                    {ui.text("inventory-sn-197", "weighted average cost")}
                  </div>
                </div>
                <div
                  className={ui.className("inventory-sn-198", "kpi v101kpi")}
                  data-v101kp={"low"}
                  role={"button"}
                  tabIndex={"0"}
                  data-native-key="inventory-sn-198"
                  onClick={(event) => ui.activate("inventory-sn-198", event)}
                >
                  <div className={ui.className("inventory-sn-199", "v")} data-native-key="inventory-sn-199">
                    {ui.text("inventory-sn-200", "0")}
                  </div>
                  <div className={ui.className("inventory-sn-201", "l")} data-native-key="inventory-sn-201">
                    {ui.text("inventory-sn-202", "Below reorder level")}
                  </div>
                  <div className={ui.className("inventory-sn-203", "s")} data-native-key="inventory-sn-203">
                    {ui.text("inventory-sn-204", "all above")}
                  </div>
                </div>
                <div
                  className={ui.className("inventory-sn-205", "kpi v101kpi")}
                  data-v101kp={"wait"}
                  role={"button"}
                  tabIndex={"0"}
                  data-native-key="inventory-sn-205"
                  onClick={(event) => ui.activate("inventory-sn-205", event)}
                >
                  <div className={ui.className("inventory-sn-206", "v")} data-native-key="inventory-sn-206">
                    {ui.text("inventory-sn-207", "2")}
                  </div>
                  <div className={ui.className("inventory-sn-208", "l")} data-native-key="inventory-sn-208">
                    {ui.text("inventory-sn-209", "Awaiting approval")}
                  </div>
                  <div className={ui.className("inventory-sn-210", "s")} data-native-key="inventory-sn-210">
                    {ui.text("inventory-sn-211", "requests, receipts, adjustments")}
                  </div>
                </div>
                <div
                  className={ui.className("inventory-sn-212", "kpi v101kpi")}
                  data-v101kp={"dlv"}
                  role={"button"}
                  tabIndex={"0"}
                  data-native-key="inventory-sn-212"
                  onClick={(event) => ui.activate("inventory-sn-212", event)}
                >
                  <div className={ui.className("inventory-sn-213", "v")} data-native-key="inventory-sn-213">
                    {ui.text("inventory-sn-214", "1")}
                  </div>
                  <div className={ui.className("inventory-sn-215", "l")} data-native-key="inventory-sn-215">
                    {ui.text("inventory-sn-216", "In transit")}
                  </div>
                  <div className={ui.className("inventory-sn-217", "s")} data-native-key="inventory-sn-217">
                    {ui.text("inventory-sn-218", "dispatched, not yet delivered")}
                  </div>
                </div>
                <div
                  className={ui.className("inventory-sn-219", "kpi v101kpi")}
                  data-v101kp={"dlv"}
                  role={"button"}
                  tabIndex={"0"}
                  data-native-key="inventory-sn-219"
                  onClick={(event) => ui.activate("inventory-sn-219", event)}
                >
                  <div className={ui.className("inventory-sn-220", "v")} data-native-key="inventory-sn-220">
                    {ui.text("inventory-sn-221", "0")}
                  </div>
                  <div className={ui.className("inventory-sn-222", "l")} data-native-key="inventory-sn-222">
                    {ui.text("inventory-sn-223", "Delivered this month")}
                  </div>
                </div>
              </div>
              <div className={ui.className("inventory-sn-224", "v101bar")} data-native-key="inventory-sn-224">
                <div
                  className={ui.className("inventory-sn-225", "v101tabs")}
                  role={"tablist"}
                  data-native-key="inventory-sn-225"
                  onClick={(event) => ui.activate("inventory-sn-225", event)}
                >
                  <button
                    type={"button"}
                    role={"tab"}
                    data-v101tab={"stock"}
                    className={ui.className("inventory-sn-226", "")}
                    data-native-key="inventory-sn-226"
                    onClick={(event) => ui.activate("inventory-sn-226", event)}
                  >
                    {ui.text("inventory-sn-227", "Stock")}
                  </button>
                  <button
                    type={"button"}
                    role={"tab"}
                    data-v101tab={"mv"}
                    className={ui.className("inventory-sn-228", "")}
                    data-native-key="inventory-sn-228"
                    onClick={(event) => ui.activate("inventory-sn-228", event)}
                  >
                    {ui.text("inventory-sn-229", "Movements")}
                  </button>
                  <button
                    type={"button"}
                    role={"tab"}
                    data-v101tab={"dlv"}
                    className={ui.className("inventory-sn-230", "")}
                    data-native-key="inventory-sn-230"
                    onClick={(event) => ui.activate("inventory-sn-230", event)}
                  >
                    {ui.text("inventory-sn-231", "Deliveries")}
                  </button>
                  <button
                    type={"button"}
                    role={"tab"}
                    data-v101tab={"sn"}
                    className={ui.className("inventory-sn-232", "on")}
                    data-native-key="inventory-sn-232"
                    onClick={(event) => ui.activate("inventory-sn-232", event)}
                  >
                    {ui.text("inventory-sn-233", "Serial numbers")}
                  </button>
                </div>
                <div
                  className={ui.className("inventory-sn-234", "v101acts")}
                  data-native-key="inventory-sn-234"
                >
                  <button
                    type={"button"}
                    className={ui.className("inventory-sn-235", "btn sm")}
                    data-v101new={"issue"}
                    data-native-key="inventory-sn-235"
                    onClick={(event) => ui.activate("inventory-sn-235", event)}
                  >
                    {ui.text("inventory-sn-236", "+ Request material")}
                  </button>
                  <button
                    type={"button"}
                    className={ui.className("inventory-sn-237", "btn sm")}
                    data-v101new={"grn"}
                    data-native-key="inventory-sn-237"
                    onClick={(event) => ui.activate("inventory-sn-237", event)}
                  >
                    {ui.text("inventory-sn-238", "+ Receive goods")}
                  </button>
                  <button
                    type={"button"}
                    className={ui.className("inventory-sn-239", "btn sm")}
                    data-v101new={"xfer"}
                    data-native-key="inventory-sn-239"
                    onClick={(event) => ui.activate("inventory-sn-239", event)}
                  >
                    {ui.text("inventory-sn-240", "+ Transfer")}
                  </button>
                  <button
                    type={"button"}
                    className={ui.className("inventory-sn-241", "btn sm")}
                    data-v101new={"adj"}
                    data-native-key="inventory-sn-241"
                    onClick={(event) => ui.activate("inventory-sn-241", event)}
                  >
                    {ui.text("inventory-sn-242", "+ Adjust stock")}
                  </button>
                </div>
              </div>
              <div
                className={ui.className("inventory-sn-243", "v101body")}
                data-native-key="inventory-sn-243"
              >
                <div className={ui.className("inventory-sn-244", "v101f")} data-native-key="inventory-sn-244">
                  <input
                    className={ui.className("inventory-sn-245", "input v101sq")}
                    placeholder={"Search a serial number or item…"}
                    data-native-key="inventory-sn-245"
                    value={ui.value("inventory-sn-245", "")}
                    onChange={(event) => ui.change("inventory-sn-245", event.target.value, event)}
                  />
                  <span
                    className={ui.className("inventory-sn-246", "muted v101cnt")}
                    data-native-key="inventory-sn-246"
                  >
                    {ui.text(
                      "inventory-sn-247",
                      "20 units · burners, vaporisers and regulators carry serial numbers, so you always know which unit went to which customer",
                    )}
                  </span>
                </div>
                <div
                  className={ui.className("inventory-sn-248", "tablewrap")}
                  data-native-key="inventory-sn-248"
                >
                  <table
                    className={ui.className("inventory-sn-249", "v101tbl")}
                    data-native-key="inventory-sn-249"
                  >
                    <thead data-native-key="inventory-sn-250">
                      <tr
                        data-native-key="inventory-sn-251"
                        onClick={(event) => ui.activate("inventory-sn-251", event)}
                      >
                        <th
                          data-native-key="inventory-sn-252"
                          onClick={(event) => ui.activate("inventory-sn-252", event)}
                        >
                          {ui.text("inventory-sn-253", "Serial number")}
                        </th>
                        <th
                          data-native-key="inventory-sn-254"
                          onClick={(event) => ui.activate("inventory-sn-254", event)}
                        >
                          {ui.text("inventory-sn-255", "Item")}
                        </th>
                        <th
                          data-native-key="inventory-sn-256"
                          onClick={(event) => ui.activate("inventory-sn-256", event)}
                        >
                          {ui.text("inventory-sn-257", "Where now")}
                        </th>
                        <th
                          data-native-key="inventory-sn-258"
                          onClick={(event) => ui.activate("inventory-sn-258", event)}
                        >
                          {ui.text("inventory-sn-259", "Customer")}
                        </th>
                        <th
                          data-native-key="inventory-sn-260"
                          onClick={(event) => ui.activate("inventory-sn-260", event)}
                        >
                          {ui.text("inventory-sn-261", "Delivered · warranty from")}
                        </th>
                        <th
                          data-native-key="inventory-sn-262"
                          onClick={(event) => ui.activate("inventory-sn-262", event)}
                        >
                          {ui.text("inventory-sn-263", "History")}
                        </th>
                      </tr>
                    </thead>
                    <tbody data-native-key="inventory-sn-264">
                      {ui.rows(
                        "inventory-sn-264",
                        <>
                          {ui.visible("inventory-sn-265") && (
                            <tr
                              data-native-key="inventory-sn-265"
                              onClick={(event) => ui.activate("inventory-sn-265", event)}
                            >
                              <td data-native-key="inventory-sn-266">
                                <b
                                  className={ui.className("inventory-sn-267", "mono")}
                                  data-native-key="inventory-sn-267"
                                >
                                  {ui.text("inventory-sn-268", "AAV15-2402-008")}
                                </b>
                              </td>
                              <td data-native-key="inventory-sn-269">
                                {ui.text(
                                  "inventory-sn-270",
                                  "2+2 Cyl Manifold with Ambient Air Vaporizer 15Kg/hr with Sta",
                                )}
                              </td>
                              <td data-native-key="inventory-sn-271">
                                <span
                                  className={ui.className("inventory-sn-272", "pill")}
                                  data-native-key="inventory-sn-272"
                                >
                                  {ui.text("inventory-sn-273", "Dulapally")}
                                </span>
                              </td>
                              <td data-native-key="inventory-sn-274">
                                <span
                                  className={ui.className("inventory-sn-275", "muted")}
                                  data-native-key="inventory-sn-275"
                                >
                                  {ui.text("inventory-sn-276", "—")}
                                </span>
                              </td>
                              <td data-native-key="inventory-sn-277">
                                <span
                                  className={ui.className("inventory-sn-278", "muted")}
                                  data-native-key="inventory-sn-278"
                                >
                                  {ui.text("inventory-sn-279", "—")}
                                </span>
                              </td>
                              <td
                                className={ui.className("inventory-sn-280", "v101hist")}
                                data-native-key="inventory-sn-280"
                              >
                                <a
                                  href={"#"}
                                  data-v101doc={"OPN-0002"}
                                  className={ui.className("inventory-sn-281", "mono")}
                                  data-native-key="inventory-sn-281"
                                  onClick={(event) => ui.activate("inventory-sn-281", event)}
                                >
                                  {ui.text("inventory-sn-282", "OPN-0002")}
                                </a>
                              </td>
                            </tr>
                          )}
                          {ui.visible("inventory-sn-283") && (
                            <tr
                              data-native-key="inventory-sn-283"
                              onClick={(event) => ui.activate("inventory-sn-283", event)}
                            >
                              <td data-native-key="inventory-sn-284">
                                <b
                                  className={ui.className("inventory-sn-285", "mono")}
                                  data-native-key="inventory-sn-285"
                                >
                                  {ui.text("inventory-sn-286", "PRS60-2407-0451")}
                                </b>
                              </td>
                              <td data-native-key="inventory-sn-287">
                                {ui.text(
                                  "inventory-sn-288",
                                  "Pressure Reducing Station from 6 Bar to 30 mBar for flow up ",
                                )}
                              </td>
                              <td data-native-key="inventory-sn-289">
                                <span
                                  className={ui.className("inventory-sn-290", "pill")}
                                  data-native-key="inventory-sn-290"
                                >
                                  {ui.text("inventory-sn-291", "LB Nagar")}
                                </span>
                              </td>
                              <td data-native-key="inventory-sn-292">
                                <span
                                  className={ui.className("inventory-sn-293", "muted")}
                                  data-native-key="inventory-sn-293"
                                >
                                  {ui.text("inventory-sn-294", "—")}
                                </span>
                              </td>
                              <td data-native-key="inventory-sn-295">
                                <span
                                  className={ui.className("inventory-sn-296", "muted")}
                                  data-native-key="inventory-sn-296"
                                >
                                  {ui.text("inventory-sn-297", "—")}
                                </span>
                              </td>
                              <td
                                className={ui.className("inventory-sn-298", "v101hist")}
                                data-native-key="inventory-sn-298"
                              >
                                <a
                                  href={"#"}
                                  data-v101doc={"OPN-0001"}
                                  className={ui.className("inventory-sn-299", "mono")}
                                  data-native-key="inventory-sn-299"
                                  onClick={(event) => ui.activate("inventory-sn-299", event)}
                                >
                                  {ui.text("inventory-sn-300", "OPN-0001")}
                                </a>
                              </td>
                            </tr>
                          )}
                          {ui.visible("inventory-sn-301") && (
                            <tr
                              data-native-key="inventory-sn-301"
                              onClick={(event) => ui.activate("inventory-sn-301", event)}
                            >
                              <td data-native-key="inventory-sn-302">
                                <b
                                  className={ui.className("inventory-sn-303", "mono")}
                                  data-native-key="inventory-sn-303"
                                >
                                  {ui.text("inventory-sn-304", "PRS60-2407-0452")}
                                </b>
                              </td>
                              <td data-native-key="inventory-sn-305">
                                {ui.text(
                                  "inventory-sn-306",
                                  "Pressure Reducing Station from 6 Bar to 30 mBar for flow up ",
                                )}
                              </td>
                              <td data-native-key="inventory-sn-307">
                                <span
                                  className={ui.className("inventory-sn-308", "pill")}
                                  data-native-key="inventory-sn-308"
                                >
                                  {ui.text("inventory-sn-309", "LB Nagar")}
                                </span>
                              </td>
                              <td data-native-key="inventory-sn-310">
                                <span
                                  className={ui.className("inventory-sn-311", "muted")}
                                  data-native-key="inventory-sn-311"
                                >
                                  {ui.text("inventory-sn-312", "—")}
                                </span>
                              </td>
                              <td data-native-key="inventory-sn-313">
                                <span
                                  className={ui.className("inventory-sn-314", "muted")}
                                  data-native-key="inventory-sn-314"
                                >
                                  {ui.text("inventory-sn-315", "—")}
                                </span>
                              </td>
                              <td
                                className={ui.className("inventory-sn-316", "v101hist")}
                                data-native-key="inventory-sn-316"
                              >
                                <a
                                  href={"#"}
                                  data-v101doc={"OPN-0001"}
                                  className={ui.className("inventory-sn-317", "mono")}
                                  data-native-key="inventory-sn-317"
                                  onClick={(event) => ui.activate("inventory-sn-317", event)}
                                >
                                  {ui.text("inventory-sn-318", "OPN-0001")}
                                </a>
                              </td>
                            </tr>
                          )}
                          {ui.visible("inventory-sn-319") && (
                            <tr
                              data-native-key="inventory-sn-319"
                              onClick={(event) => ui.activate("inventory-sn-319", event)}
                            >
                              <td data-native-key="inventory-sn-320">
                                <b
                                  className={ui.className("inventory-sn-321", "mono")}
                                  data-native-key="inventory-sn-321"
                                >
                                  {ui.text("inventory-sn-322", "PRS60-2410-0517")}
                                </b>
                              </td>
                              <td data-native-key="inventory-sn-323">
                                {ui.text(
                                  "inventory-sn-324",
                                  "Pressure Reducing Station from 6 Bar to 30 mBar for flow up ",
                                )}
                              </td>
                              <td data-native-key="inventory-sn-325">
                                <span
                                  className={ui.className("inventory-sn-326", "pill")}
                                  data-native-key="inventory-sn-326"
                                >
                                  {ui.text("inventory-sn-327", "Dulapally")}
                                </span>
                              </td>
                              <td data-native-key="inventory-sn-328">
                                <span
                                  className={ui.className("inventory-sn-329", "muted")}
                                  data-native-key="inventory-sn-329"
                                >
                                  {ui.text("inventory-sn-330", "—")}
                                </span>
                              </td>
                              <td data-native-key="inventory-sn-331">
                                <span
                                  className={ui.className("inventory-sn-332", "muted")}
                                  data-native-key="inventory-sn-332"
                                >
                                  {ui.text("inventory-sn-333", "—")}
                                </span>
                              </td>
                              <td
                                className={ui.className("inventory-sn-334", "v101hist")}
                                data-native-key="inventory-sn-334"
                              >
                                <a
                                  href={"#"}
                                  data-v101doc={"OPN-0002"}
                                  className={ui.className("inventory-sn-335", "mono")}
                                  data-native-key="inventory-sn-335"
                                  onClick={(event) => ui.activate("inventory-sn-335", event)}
                                >
                                  {ui.text("inventory-sn-336", "OPN-0002")}
                                </a>
                              </td>
                            </tr>
                          )}
                          {ui.visible("inventory-sn-337") && (
                            <tr
                              data-native-key="inventory-sn-337"
                              onClick={(event) => ui.activate("inventory-sn-337", event)}
                            >
                              <td data-native-key="inventory-sn-338">
                                <b
                                  className={ui.className("inventory-sn-339", "mono")}
                                  data-native-key="inventory-sn-339"
                                >
                                  {ui.text("inventory-sn-340", "RLO-FS20-2406-0187")}
                                </b>
                              </td>
                              <td data-native-key="inventory-sn-341">
                                {ui.text("inventory-sn-342", "Riello Gas Burner FS20")}
                              </td>
                              <td data-native-key="inventory-sn-343">
                                <span
                                  className={ui.className("inventory-sn-344", "pill")}
                                  data-native-key="inventory-sn-344"
                                >
                                  {ui.text("inventory-sn-345", "LB Nagar")}
                                </span>
                              </td>
                              <td data-native-key="inventory-sn-346">
                                <span
                                  className={ui.className("inventory-sn-347", "muted")}
                                  data-native-key="inventory-sn-347"
                                >
                                  {ui.text("inventory-sn-348", "—")}
                                </span>
                              </td>
                              <td data-native-key="inventory-sn-349">
                                <span
                                  className={ui.className("inventory-sn-350", "muted")}
                                  data-native-key="inventory-sn-350"
                                >
                                  {ui.text("inventory-sn-351", "—")}
                                </span>
                              </td>
                              <td
                                className={ui.className("inventory-sn-352", "v101hist")}
                                data-native-key="inventory-sn-352"
                              >
                                <a
                                  href={"#"}
                                  data-v101doc={"OPN-0001"}
                                  className={ui.className("inventory-sn-353", "mono")}
                                  data-native-key="inventory-sn-353"
                                  onClick={(event) => ui.activate("inventory-sn-353", event)}
                                >
                                  {ui.text("inventory-sn-354", "OPN-0001")}
                                </a>
                              </td>
                            </tr>
                          )}
                          {ui.visible("inventory-sn-355") && (
                            <tr
                              data-native-key="inventory-sn-355"
                              onClick={(event) => ui.activate("inventory-sn-355", event)}
                            >
                              <td data-native-key="inventory-sn-356">
                                <b
                                  className={ui.className("inventory-sn-357", "mono")}
                                  data-native-key="inventory-sn-357"
                                >
                                  {ui.text("inventory-sn-358", "RLO-FS20-2406-0188")}
                                </b>
                              </td>
                              <td data-native-key="inventory-sn-359">
                                {ui.text("inventory-sn-360", "Riello Gas Burner FS20")}
                              </td>
                              <td data-native-key="inventory-sn-361">
                                <span
                                  className={ui.className("inventory-sn-362", "pill")}
                                  data-native-key="inventory-sn-362"
                                >
                                  {ui.text("inventory-sn-363", "LB Nagar")}
                                </span>
                              </td>
                              <td data-native-key="inventory-sn-364">
                                <span
                                  className={ui.className("inventory-sn-365", "muted")}
                                  data-native-key="inventory-sn-365"
                                >
                                  {ui.text("inventory-sn-366", "—")}
                                </span>
                              </td>
                              <td data-native-key="inventory-sn-367">
                                <span
                                  className={ui.className("inventory-sn-368", "muted")}
                                  data-native-key="inventory-sn-368"
                                >
                                  {ui.text("inventory-sn-369", "—")}
                                </span>
                              </td>
                              <td
                                className={ui.className("inventory-sn-370", "v101hist")}
                                data-native-key="inventory-sn-370"
                              >
                                <a
                                  href={"#"}
                                  data-v101doc={"OPN-0001"}
                                  className={ui.className("inventory-sn-371", "mono")}
                                  data-native-key="inventory-sn-371"
                                  onClick={(event) => ui.activate("inventory-sn-371", event)}
                                >
                                  {ui.text("inventory-sn-372", "OPN-0001")}
                                </a>
                              </td>
                            </tr>
                          )}
                          {ui.visible("inventory-sn-373") && (
                            <tr
                              data-native-key="inventory-sn-373"
                              onClick={(event) => ui.activate("inventory-sn-373", event)}
                            >
                              <td data-native-key="inventory-sn-374">
                                <b
                                  className={ui.className("inventory-sn-375", "mono")}
                                  data-native-key="inventory-sn-375"
                                >
                                  {ui.text("inventory-sn-376", "RLO-FS20-2409-0231")}
                                </b>
                              </td>
                              <td data-native-key="inventory-sn-377">
                                {ui.text("inventory-sn-378", "Riello Gas Burner FS20")}
                              </td>
                              <td data-native-key="inventory-sn-379">
                                <span
                                  className={ui.className("inventory-sn-380", "pill")}
                                  data-native-key="inventory-sn-380"
                                >
                                  {ui.text("inventory-sn-381", "Dulapally")}
                                </span>
                              </td>
                              <td data-native-key="inventory-sn-382">
                                <span
                                  className={ui.className("inventory-sn-383", "muted")}
                                  data-native-key="inventory-sn-383"
                                >
                                  {ui.text("inventory-sn-384", "—")}
                                </span>
                              </td>
                              <td data-native-key="inventory-sn-385">
                                <span
                                  className={ui.className("inventory-sn-386", "muted")}
                                  data-native-key="inventory-sn-386"
                                >
                                  {ui.text("inventory-sn-387", "—")}
                                </span>
                              </td>
                              <td
                                className={ui.className("inventory-sn-388", "v101hist")}
                                data-native-key="inventory-sn-388"
                              >
                                <a
                                  href={"#"}
                                  data-v101doc={"OPN-0001"}
                                  className={ui.className("inventory-sn-389", "mono")}
                                  data-native-key="inventory-sn-389"
                                  onClick={(event) => ui.activate("inventory-sn-389", event)}
                                >
                                  {ui.text("inventory-sn-390", "OPN-0001")}
                                </a>
                                {ui.text("inventory-sn-391", " → ")}
                                <a
                                  href={"#"}
                                  data-v101doc={"XFR-0007"}
                                  className={ui.className("inventory-sn-392", "mono")}
                                  data-native-key="inventory-sn-392"
                                  onClick={(event) => ui.activate("inventory-sn-392", event)}
                                >
                                  {ui.text("inventory-sn-393", "XFR-0007")}
                                </a>
                              </td>
                            </tr>
                          )}
                          {ui.visible("inventory-sn-394") && (
                            <tr
                              data-native-key="inventory-sn-394"
                              onClick={(event) => ui.activate("inventory-sn-394", event)}
                            >
                              <td data-native-key="inventory-sn-395">
                                <b
                                  className={ui.className("inventory-sn-396", "mono")}
                                  data-native-key="inventory-sn-396"
                                >
                                  {ui.text("inventory-sn-397", "RLO-FS20-2409-0232")}
                                </b>
                              </td>
                              <td data-native-key="inventory-sn-398">
                                {ui.text("inventory-sn-399", "Riello Gas Burner FS20")}
                              </td>
                              <td data-native-key="inventory-sn-400">
                                <span
                                  className={ui.className("inventory-sn-401", "pill")}
                                  data-native-key="inventory-sn-401"
                                >
                                  {ui.text("inventory-sn-402", "Dulapally")}
                                </span>
                              </td>
                              <td data-native-key="inventory-sn-403">
                                <span
                                  className={ui.className("inventory-sn-404", "muted")}
                                  data-native-key="inventory-sn-404"
                                >
                                  {ui.text("inventory-sn-405", "—")}
                                </span>
                              </td>
                              <td data-native-key="inventory-sn-406">
                                <span
                                  className={ui.className("inventory-sn-407", "muted")}
                                  data-native-key="inventory-sn-407"
                                >
                                  {ui.text("inventory-sn-408", "—")}
                                </span>
                              </td>
                              <td
                                className={ui.className("inventory-sn-409", "v101hist")}
                                data-native-key="inventory-sn-409"
                              >
                                <a
                                  href={"#"}
                                  data-v101doc={"OPN-0001"}
                                  className={ui.className("inventory-sn-410", "mono")}
                                  data-native-key="inventory-sn-410"
                                  onClick={(event) => ui.activate("inventory-sn-410", event)}
                                >
                                  {ui.text("inventory-sn-411", "OPN-0001")}
                                </a>
                                {ui.text("inventory-sn-412", " → ")}
                                <a
                                  href={"#"}
                                  data-v101doc={"XFR-0007"}
                                  className={ui.className("inventory-sn-413", "mono")}
                                  data-native-key="inventory-sn-413"
                                  onClick={(event) => ui.activate("inventory-sn-413", event)}
                                >
                                  {ui.text("inventory-sn-414", "XFR-0007")}
                                </a>
                              </td>
                            </tr>
                          )}
                          {ui.visible("inventory-sn-415") && (
                            <tr
                              data-native-key="inventory-sn-415"
                              onClick={(event) => ui.activate("inventory-sn-415", event)}
                            >
                              <td data-native-key="inventory-sn-416">
                                <b
                                  className={ui.className("inventory-sn-417", "mono")}
                                  data-native-key="inventory-sn-417"
                                >
                                  {ui.text("inventory-sn-418", "RR16E-2405-1121")}
                                </b>
                              </td>
                              <td data-native-key="inventory-sn-419">
                                {ui.text(
                                  "inventory-sn-420",
                                  "Regu Right Pressure Reducing Station - 16ERG1EGF15025",
                                )}
                              </td>
                              <td data-native-key="inventory-sn-421">
                                <span
                                  className={ui.className("inventory-sn-422", "pill active")}
                                  data-native-key="inventory-sn-422"
                                >
                                  {ui.text("inventory-sn-423", "At customer")}
                                </span>
                              </td>
                              <td data-native-key="inventory-sn-424">
                                {ui.text("inventory-sn-425", "KNR Constructions Ltd")}
                                <span
                                  className={ui.className("inventory-sn-426", "sub mono")}
                                  data-native-key="inventory-sn-426"
                                >
                                  {ui.text("inventory-sn-427", "L-0398 · DC-0041")}
                                </span>
                              </td>
                              <td data-native-key="inventory-sn-428">
                                {ui.text("inventory-sn-429", "20-Nov-2026")}
                              </td>
                              <td
                                className={ui.className("inventory-sn-430", "v101hist")}
                                data-native-key="inventory-sn-430"
                              >
                                <a
                                  href={"#"}
                                  data-v101doc={"OPN-0001"}
                                  className={ui.className("inventory-sn-431", "mono")}
                                  data-native-key="inventory-sn-431"
                                  onClick={(event) => ui.activate("inventory-sn-431", event)}
                                >
                                  {ui.text("inventory-sn-432", "OPN-0001")}
                                </a>
                                {ui.text("inventory-sn-433", " → ")}
                                <a
                                  href={"#"}
                                  data-v101doc={"ISS-0041"}
                                  className={ui.className("inventory-sn-434", "mono")}
                                  data-native-key="inventory-sn-434"
                                  onClick={(event) => ui.activate("inventory-sn-434", event)}
                                >
                                  {ui.text("inventory-sn-435", "DC-0041")}
                                </a>
                                {ui.text("inventory-sn-436", " → ")}
                                <a
                                  href={"#"}
                                  data-v101doc={"ISS-0041"}
                                  className={ui.className("inventory-sn-437", "mono")}
                                  data-native-key="inventory-sn-437"
                                  onClick={(event) => ui.activate("inventory-sn-437", event)}
                                >
                                  {ui.text("inventory-sn-438", "DC-0041")}
                                </a>
                              </td>
                            </tr>
                          )}
                          {ui.visible("inventory-sn-439") && (
                            <tr
                              data-native-key="inventory-sn-439"
                              onClick={(event) => ui.activate("inventory-sn-439", event)}
                            >
                              <td data-native-key="inventory-sn-440">
                                <b
                                  className={ui.className("inventory-sn-441", "mono")}
                                  data-native-key="inventory-sn-441"
                                >
                                  {ui.text("inventory-sn-442", "RR16E-2405-1122")}
                                </b>
                              </td>
                              <td data-native-key="inventory-sn-443">
                                {ui.text(
                                  "inventory-sn-444",
                                  "Regu Right Pressure Reducing Station - 16ERG1EGF15025",
                                )}
                              </td>
                              <td data-native-key="inventory-sn-445">
                                <span
                                  className={ui.className("inventory-sn-446", "pill")}
                                  data-native-key="inventory-sn-446"
                                >
                                  {ui.text("inventory-sn-447", "LB Nagar")}
                                </span>
                              </td>
                              <td data-native-key="inventory-sn-448">
                                <span
                                  className={ui.className("inventory-sn-449", "muted")}
                                  data-native-key="inventory-sn-449"
                                >
                                  {ui.text("inventory-sn-450", "—")}
                                </span>
                              </td>
                              <td data-native-key="inventory-sn-451">
                                {ui.text("inventory-sn-452", "20-Nov-2026")}
                              </td>
                              <td
                                className={ui.className("inventory-sn-453", "v101hist")}
                                data-native-key="inventory-sn-453"
                              >
                                <a
                                  href={"#"}
                                  data-v101doc={"OPN-0001"}
                                  className={ui.className("inventory-sn-454", "mono")}
                                  data-native-key="inventory-sn-454"
                                  onClick={(event) => ui.activate("inventory-sn-454", event)}
                                >
                                  {ui.text("inventory-sn-455", "OPN-0001")}
                                </a>
                                {ui.text("inventory-sn-456", " → ")}
                                <a
                                  href={"#"}
                                  data-v101doc={"ISS-0041"}
                                  className={ui.className("inventory-sn-457", "mono")}
                                  data-native-key="inventory-sn-457"
                                  onClick={(event) => ui.activate("inventory-sn-457", event)}
                                >
                                  {ui.text("inventory-sn-458", "DC-0041")}
                                </a>
                                {ui.text("inventory-sn-459", " → ")}
                                <a
                                  href={"#"}
                                  data-v101doc={"ISS-0041"}
                                  className={ui.className("inventory-sn-460", "mono")}
                                  data-native-key="inventory-sn-460"
                                  onClick={(event) => ui.activate("inventory-sn-460", event)}
                                >
                                  {ui.text("inventory-sn-461", "DC-0041")}
                                </a>
                                {ui.text("inventory-sn-462", " → ")}
                                <a
                                  href={"#"}
                                  data-v101doc={"RET-0003"}
                                  className={ui.className("inventory-sn-463", "mono")}
                                  data-native-key="inventory-sn-463"
                                  onClick={(event) => ui.activate("inventory-sn-463", event)}
                                >
                                  {ui.text("inventory-sn-464", "RET-0003")}
                                </a>
                              </td>
                            </tr>
                          )}
                          {ui.visible("inventory-sn-465") && (
                            <tr
                              data-native-key="inventory-sn-465"
                              onClick={(event) => ui.activate("inventory-sn-465", event)}
                            >
                              <td data-native-key="inventory-sn-466">
                                <b
                                  className={ui.className("inventory-sn-467", "mono")}
                                  data-native-key="inventory-sn-467"
                                >
                                  {ui.text("inventory-sn-468", "RR16E-2405-1123")}
                                </b>
                              </td>
                              <td data-native-key="inventory-sn-469">
                                {ui.text(
                                  "inventory-sn-470",
                                  "Regu Right Pressure Reducing Station - 16ERG1EGF15025",
                                )}
                              </td>
                              <td data-native-key="inventory-sn-471">
                                <span
                                  className={ui.className("inventory-sn-472", "pill")}
                                  data-native-key="inventory-sn-472"
                                >
                                  {ui.text("inventory-sn-473", "LB Nagar")}
                                </span>
                              </td>
                              <td data-native-key="inventory-sn-474">
                                <span
                                  className={ui.className("inventory-sn-475", "muted")}
                                  data-native-key="inventory-sn-475"
                                >
                                  {ui.text("inventory-sn-476", "—")}
                                </span>
                              </td>
                              <td data-native-key="inventory-sn-477">
                                <span
                                  className={ui.className("inventory-sn-478", "muted")}
                                  data-native-key="inventory-sn-478"
                                >
                                  {ui.text("inventory-sn-479", "—")}
                                </span>
                              </td>
                              <td
                                className={ui.className("inventory-sn-480", "v101hist")}
                                data-native-key="inventory-sn-480"
                              >
                                <a
                                  href={"#"}
                                  data-v101doc={"OPN-0001"}
                                  className={ui.className("inventory-sn-481", "mono")}
                                  data-native-key="inventory-sn-481"
                                  onClick={(event) => ui.activate("inventory-sn-481", event)}
                                >
                                  {ui.text("inventory-sn-482", "OPN-0001")}
                                </a>
                              </td>
                            </tr>
                          )}
                          {ui.visible("inventory-sn-483") && (
                            <tr
                              data-native-key="inventory-sn-483"
                              onClick={(event) => ui.activate("inventory-sn-483", event)}
                            >
                              <td data-native-key="inventory-sn-484">
                                <b
                                  className={ui.className("inventory-sn-485", "mono")}
                                  data-native-key="inventory-sn-485"
                                >
                                  {ui.text("inventory-sn-486", "RR16E-2408-1209")}
                                </b>
                              </td>
                              <td data-native-key="inventory-sn-487">
                                {ui.text(
                                  "inventory-sn-488",
                                  "Regu Right Pressure Reducing Station - 16ERG1EGF15025",
                                )}
                              </td>
                              <td data-native-key="inventory-sn-489">
                                <span
                                  className={ui.className("inventory-sn-490", "pill")}
                                  data-native-key="inventory-sn-490"
                                >
                                  {ui.text("inventory-sn-491", "LB Nagar")}
                                </span>
                              </td>
                              <td data-native-key="inventory-sn-492">
                                <span
                                  className={ui.className("inventory-sn-493", "muted")}
                                  data-native-key="inventory-sn-493"
                                >
                                  {ui.text("inventory-sn-494", "—")}
                                </span>
                              </td>
                              <td data-native-key="inventory-sn-495">
                                <span
                                  className={ui.className("inventory-sn-496", "muted")}
                                  data-native-key="inventory-sn-496"
                                >
                                  {ui.text("inventory-sn-497", "—")}
                                </span>
                              </td>
                              <td
                                className={ui.className("inventory-sn-498", "v101hist")}
                                data-native-key="inventory-sn-498"
                              >
                                <a
                                  href={"#"}
                                  data-v101doc={"OPN-0001"}
                                  className={ui.className("inventory-sn-499", "mono")}
                                  data-native-key="inventory-sn-499"
                                  onClick={(event) => ui.activate("inventory-sn-499", event)}
                                >
                                  {ui.text("inventory-sn-500", "OPN-0001")}
                                </a>
                              </td>
                            </tr>
                          )}
                          {ui.visible("inventory-sn-501") && (
                            <tr
                              data-native-key="inventory-sn-501"
                              onClick={(event) => ui.activate("inventory-sn-501", event)}
                            >
                              <td data-native-key="inventory-sn-502">
                                <b
                                  className={ui.className("inventory-sn-503", "mono")}
                                  data-native-key="inventory-sn-503"
                                >
                                  {ui.text("inventory-sn-504", "RR16E-2408-1210")}
                                </b>
                              </td>
                              <td data-native-key="inventory-sn-505">
                                {ui.text(
                                  "inventory-sn-506",
                                  "Regu Right Pressure Reducing Station - 16ERG1EGF15025",
                                )}
                              </td>
                              <td data-native-key="inventory-sn-507">
                                <span
                                  className={ui.className("inventory-sn-508", "pill")}
                                  data-native-key="inventory-sn-508"
                                >
                                  {ui.text("inventory-sn-509", "LB Nagar")}
                                </span>
                              </td>
                              <td data-native-key="inventory-sn-510">
                                <span
                                  className={ui.className("inventory-sn-511", "muted")}
                                  data-native-key="inventory-sn-511"
                                >
                                  {ui.text("inventory-sn-512", "—")}
                                </span>
                              </td>
                              <td data-native-key="inventory-sn-513">
                                <span
                                  className={ui.className("inventory-sn-514", "muted")}
                                  data-native-key="inventory-sn-514"
                                >
                                  {ui.text("inventory-sn-515", "—")}
                                </span>
                              </td>
                              <td
                                className={ui.className("inventory-sn-516", "v101hist")}
                                data-native-key="inventory-sn-516"
                              >
                                <a
                                  href={"#"}
                                  data-v101doc={"OPN-0001"}
                                  className={ui.className("inventory-sn-517", "mono")}
                                  data-native-key="inventory-sn-517"
                                  onClick={(event) => ui.activate("inventory-sn-517", event)}
                                >
                                  {ui.text("inventory-sn-518", "OPN-0001")}
                                </a>
                              </td>
                            </tr>
                          )}
                          {ui.visible("inventory-sn-519") && (
                            <tr
                              data-native-key="inventory-sn-519"
                              onClick={(event) => ui.activate("inventory-sn-519", event)}
                            >
                              <td data-native-key="inventory-sn-520">
                                <b
                                  className={ui.className("inventory-sn-521", "mono")}
                                  data-native-key="inventory-sn-521"
                                >
                                  {ui.text("inventory-sn-522", "RR16E-2411-1288")}
                                </b>
                              </td>
                              <td data-native-key="inventory-sn-523">
                                {ui.text(
                                  "inventory-sn-524",
                                  "Regu Right Pressure Reducing Station - 16ERG1EGF15025",
                                )}
                              </td>
                              <td data-native-key="inventory-sn-525">
                                <span
                                  className={ui.className("inventory-sn-526", "pill")}
                                  data-native-key="inventory-sn-526"
                                >
                                  {ui.text("inventory-sn-527", "LB Nagar")}
                                </span>
                              </td>
                              <td data-native-key="inventory-sn-528">
                                <span
                                  className={ui.className("inventory-sn-529", "muted")}
                                  data-native-key="inventory-sn-529"
                                >
                                  {ui.text("inventory-sn-530", "—")}
                                </span>
                              </td>
                              <td data-native-key="inventory-sn-531">
                                <span
                                  className={ui.className("inventory-sn-532", "muted")}
                                  data-native-key="inventory-sn-532"
                                >
                                  {ui.text("inventory-sn-533", "—")}
                                </span>
                              </td>
                              <td
                                className={ui.className("inventory-sn-534", "v101hist")}
                                data-native-key="inventory-sn-534"
                              >
                                <a
                                  href={"#"}
                                  data-v101doc={"GRN-0032"}
                                  className={ui.className("inventory-sn-535", "mono")}
                                  data-native-key="inventory-sn-535"
                                  onClick={(event) => ui.activate("inventory-sn-535", event)}
                                >
                                  {ui.text("inventory-sn-536", "GRN-0032")}
                                </a>
                              </td>
                            </tr>
                          )}
                          {ui.visible("inventory-sn-537") && (
                            <tr
                              data-native-key="inventory-sn-537"
                              onClick={(event) => ui.activate("inventory-sn-537", event)}
                            >
                              <td data-native-key="inventory-sn-538">
                                <b
                                  className={ui.className("inventory-sn-539", "mono")}
                                  data-native-key="inventory-sn-539"
                                >
                                  {ui.text("inventory-sn-540", "RR16E-2411-1289")}
                                </b>
                              </td>
                              <td data-native-key="inventory-sn-541">
                                {ui.text(
                                  "inventory-sn-542",
                                  "Regu Right Pressure Reducing Station - 16ERG1EGF15025",
                                )}
                              </td>
                              <td data-native-key="inventory-sn-543">
                                <span
                                  className={ui.className("inventory-sn-544", "pill")}
                                  data-native-key="inventory-sn-544"
                                >
                                  {ui.text("inventory-sn-545", "LB Nagar")}
                                </span>
                              </td>
                              <td data-native-key="inventory-sn-546">
                                <span
                                  className={ui.className("inventory-sn-547", "muted")}
                                  data-native-key="inventory-sn-547"
                                >
                                  {ui.text("inventory-sn-548", "—")}
                                </span>
                              </td>
                              <td data-native-key="inventory-sn-549">
                                <span
                                  className={ui.className("inventory-sn-550", "muted")}
                                  data-native-key="inventory-sn-550"
                                >
                                  {ui.text("inventory-sn-551", "—")}
                                </span>
                              </td>
                              <td
                                className={ui.className("inventory-sn-552", "v101hist")}
                                data-native-key="inventory-sn-552"
                              >
                                <a
                                  href={"#"}
                                  data-v101doc={"GRN-0032"}
                                  className={ui.className("inventory-sn-553", "mono")}
                                  data-native-key="inventory-sn-553"
                                  onClick={(event) => ui.activate("inventory-sn-553", event)}
                                >
                                  {ui.text("inventory-sn-554", "GRN-0032")}
                                </a>
                              </td>
                            </tr>
                          )}
                          {ui.visible("inventory-sn-555") && (
                            <tr
                              data-native-key="inventory-sn-555"
                              onClick={(event) => ui.activate("inventory-sn-555", event)}
                            >
                              <td data-native-key="inventory-sn-556">
                                <b
                                  className={ui.className("inventory-sn-557", "mono")}
                                  data-native-key="inventory-sn-557"
                                >
                                  {ui.text("inventory-sn-558", "RR16E-2411-1290")}
                                </b>
                              </td>
                              <td data-native-key="inventory-sn-559">
                                {ui.text(
                                  "inventory-sn-560",
                                  "Regu Right Pressure Reducing Station - 16ERG1EGF15025",
                                )}
                              </td>
                              <td data-native-key="inventory-sn-561">
                                <span
                                  className={ui.className("inventory-sn-562", "pill")}
                                  data-native-key="inventory-sn-562"
                                >
                                  {ui.text("inventory-sn-563", "LB Nagar")}
                                </span>
                              </td>
                              <td data-native-key="inventory-sn-564">
                                <span
                                  className={ui.className("inventory-sn-565", "muted")}
                                  data-native-key="inventory-sn-565"
                                >
                                  {ui.text("inventory-sn-566", "—")}
                                </span>
                              </td>
                              <td data-native-key="inventory-sn-567">
                                <span
                                  className={ui.className("inventory-sn-568", "muted")}
                                  data-native-key="inventory-sn-568"
                                >
                                  {ui.text("inventory-sn-569", "—")}
                                </span>
                              </td>
                              <td
                                className={ui.className("inventory-sn-570", "v101hist")}
                                data-native-key="inventory-sn-570"
                              >
                                <a
                                  href={"#"}
                                  data-v101doc={"GRN-0032"}
                                  className={ui.className("inventory-sn-571", "mono")}
                                  data-native-key="inventory-sn-571"
                                  onClick={(event) => ui.activate("inventory-sn-571", event)}
                                >
                                  {ui.text("inventory-sn-572", "GRN-0032")}
                                </a>
                              </td>
                            </tr>
                          )}
                          {ui.visible("inventory-sn-573") && (
                            <tr
                              data-native-key="inventory-sn-573"
                              onClick={(event) => ui.activate("inventory-sn-573", event)}
                            >
                              <td data-native-key="inventory-sn-574">
                                <b
                                  className={ui.className("inventory-sn-575", "mono")}
                                  data-native-key="inventory-sn-575"
                                >
                                  {ui.text("inventory-sn-576", "TF439-2409-031")}
                                </b>
                              </td>
                              <td data-native-key="inventory-sn-577">
                                {ui.text("inventory-sn-578", "Tecflame burner 439Kw")}
                              </td>
                              <td data-native-key="inventory-sn-579">
                                <span
                                  className={ui.className("inventory-sn-580", "pill active")}
                                  data-native-key="inventory-sn-580"
                                >
                                  {ui.text("inventory-sn-581", "At customer")}
                                </span>
                              </td>
                              <td data-native-key="inventory-sn-582">
                                {ui.text("inventory-sn-583", "KNR Constructions Ltd")}
                                <span
                                  className={ui.className("inventory-sn-584", "sub mono")}
                                  data-native-key="inventory-sn-584"
                                >
                                  {ui.text("inventory-sn-585", "L-0398 · DC-0041")}
                                </span>
                              </td>
                              <td data-native-key="inventory-sn-586">
                                {ui.text("inventory-sn-587", "20-Nov-2026")}
                              </td>
                              <td
                                className={ui.className("inventory-sn-588", "v101hist")}
                                data-native-key="inventory-sn-588"
                              >
                                <a
                                  href={"#"}
                                  data-v101doc={"OPN-0001"}
                                  className={ui.className("inventory-sn-589", "mono")}
                                  data-native-key="inventory-sn-589"
                                  onClick={(event) => ui.activate("inventory-sn-589", event)}
                                >
                                  {ui.text("inventory-sn-590", "OPN-0001")}
                                </a>
                                {ui.text("inventory-sn-591", " → ")}
                                <a
                                  href={"#"}
                                  data-v101doc={"ISS-0041"}
                                  className={ui.className("inventory-sn-592", "mono")}
                                  data-native-key="inventory-sn-592"
                                  onClick={(event) => ui.activate("inventory-sn-592", event)}
                                >
                                  {ui.text("inventory-sn-593", "DC-0041")}
                                </a>
                                {ui.text("inventory-sn-594", " → ")}
                                <a
                                  href={"#"}
                                  data-v101doc={"ISS-0041"}
                                  className={ui.className("inventory-sn-595", "mono")}
                                  data-native-key="inventory-sn-595"
                                  onClick={(event) => ui.activate("inventory-sn-595", event)}
                                >
                                  {ui.text("inventory-sn-596", "DC-0041")}
                                </a>
                              </td>
                            </tr>
                          )}
                          {ui.visible("inventory-sn-597") && (
                            <tr
                              data-native-key="inventory-sn-597"
                              onClick={(event) => ui.activate("inventory-sn-597", event)}
                            >
                              <td data-native-key="inventory-sn-598">
                                <b
                                  className={ui.className("inventory-sn-599", "mono")}
                                  data-native-key="inventory-sn-599"
                                >
                                  {ui.text("inventory-sn-600", "TF439-2409-032")}
                                </b>
                              </td>
                              <td data-native-key="inventory-sn-601">
                                {ui.text("inventory-sn-602", "Tecflame burner 439Kw")}
                              </td>
                              <td data-native-key="inventory-sn-603">
                                <span
                                  className={ui.className("inventory-sn-604", "pill")}
                                  data-native-key="inventory-sn-604"
                                >
                                  {ui.text("inventory-sn-605", "LB Nagar")}
                                </span>
                              </td>
                              <td data-native-key="inventory-sn-606">
                                <span
                                  className={ui.className("inventory-sn-607", "muted")}
                                  data-native-key="inventory-sn-607"
                                >
                                  {ui.text("inventory-sn-608", "—")}
                                </span>
                              </td>
                              <td data-native-key="inventory-sn-609">
                                <span
                                  className={ui.className("inventory-sn-610", "muted")}
                                  data-native-key="inventory-sn-610"
                                >
                                  {ui.text("inventory-sn-611", "—")}
                                </span>
                              </td>
                              <td
                                className={ui.className("inventory-sn-612", "v101hist")}
                                data-native-key="inventory-sn-612"
                              >
                                <a
                                  href={"#"}
                                  data-v101doc={"OPN-0001"}
                                  className={ui.className("inventory-sn-613", "mono")}
                                  data-native-key="inventory-sn-613"
                                  onClick={(event) => ui.activate("inventory-sn-613", event)}
                                >
                                  {ui.text("inventory-sn-614", "OPN-0001")}
                                </a>
                              </td>
                            </tr>
                          )}
                          {ui.visible("inventory-sn-615") && (
                            <tr
                              data-native-key="inventory-sn-615"
                              onClick={(event) => ui.activate("inventory-sn-615", event)}
                            >
                              <td data-native-key="inventory-sn-616">
                                <b
                                  className={ui.className("inventory-sn-617", "mono")}
                                  data-native-key="inventory-sn-617"
                                >
                                  {ui.text("inventory-sn-618", "VR150-2311-014")}
                                </b>
                              </td>
                              <td data-native-key="inventory-sn-619">
                                {ui.text(
                                  "inventory-sn-620",
                                  "Vapo Right Heaterless Type LPG Vaporiser 150 Kg/hr",
                                )}
                              </td>
                              <td data-native-key="inventory-sn-621">
                                <span
                                  className={ui.className("inventory-sn-622", "pill")}
                                  data-native-key="inventory-sn-622"
                                >
                                  {ui.text("inventory-sn-623", "LB Nagar")}
                                </span>
                              </td>
                              <td data-native-key="inventory-sn-624">
                                <span
                                  className={ui.className("inventory-sn-625", "muted")}
                                  data-native-key="inventory-sn-625"
                                >
                                  {ui.text("inventory-sn-626", "—")}
                                </span>
                              </td>
                              <td data-native-key="inventory-sn-627">
                                <span
                                  className={ui.className("inventory-sn-628", "muted")}
                                  data-native-key="inventory-sn-628"
                                >
                                  {ui.text("inventory-sn-629", "—")}
                                </span>
                              </td>
                              <td
                                className={ui.className("inventory-sn-630", "v101hist")}
                                data-native-key="inventory-sn-630"
                              >
                                <a
                                  href={"#"}
                                  data-v101doc={"OPN-0001"}
                                  className={ui.className("inventory-sn-631", "mono")}
                                  data-native-key="inventory-sn-631"
                                  onClick={(event) => ui.activate("inventory-sn-631", event)}
                                >
                                  {ui.text("inventory-sn-632", "OPN-0001")}
                                </a>
                              </td>
                            </tr>
                          )}
                          {ui.visible("inventory-sn-633") && (
                            <tr
                              data-native-key="inventory-sn-633"
                              onClick={(event) => ui.activate("inventory-sn-633", event)}
                            >
                              <td data-native-key="inventory-sn-634">
                                <b
                                  className={ui.className("inventory-sn-635", "mono")}
                                  data-native-key="inventory-sn-635"
                                >
                                  {ui.text("inventory-sn-636", "VR150-2405-022")}
                                </b>
                              </td>
                              <td data-native-key="inventory-sn-637">
                                {ui.text(
                                  "inventory-sn-638",
                                  "Vapo Right Heaterless Type LPG Vaporiser 150 Kg/hr",
                                )}
                              </td>
                              <td data-native-key="inventory-sn-639">
                                <span
                                  className={ui.className("inventory-sn-640", "pill v101blue")}
                                  data-native-key="inventory-sn-640"
                                >
                                  {ui.text("inventory-sn-641", "In transit")}
                                </span>
                              </td>
                              <td data-native-key="inventory-sn-642">
                                <span
                                  className={ui.className("inventory-sn-643", "muted")}
                                  data-native-key="inventory-sn-643"
                                >
                                  {ui.text("inventory-sn-644", "—")}
                                </span>
                              </td>
                              <td data-native-key="inventory-sn-645">
                                <span
                                  className={ui.className("inventory-sn-646", "muted")}
                                  data-native-key="inventory-sn-646"
                                >
                                  {ui.text("inventory-sn-647", "—")}
                                </span>
                              </td>
                              <td
                                className={ui.className("inventory-sn-648", "v101hist")}
                                data-native-key="inventory-sn-648"
                              >
                                <a
                                  href={"#"}
                                  data-v101doc={"OPN-0002"}
                                  className={ui.className("inventory-sn-649", "mono")}
                                  data-native-key="inventory-sn-649"
                                  onClick={(event) => ui.activate("inventory-sn-649", event)}
                                >
                                  {ui.text("inventory-sn-650", "OPN-0002")}
                                </a>
                                {ui.text("inventory-sn-651", " → ")}
                                <a
                                  href={"#"}
                                  data-v101doc={"ISS-0042"}
                                  className={ui.className("inventory-sn-652", "mono")}
                                  data-native-key="inventory-sn-652"
                                  onClick={(event) => ui.activate("inventory-sn-652", event)}
                                >
                                  {ui.text("inventory-sn-653", "DC-0042")}
                                </a>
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
        {ui.text("inventory-sn-654", "\n")}
      </section>
    </div>
  );
}
