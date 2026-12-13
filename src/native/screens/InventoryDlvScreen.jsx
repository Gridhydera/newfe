// Native JSX migrated from the supplied Grid design. No HTML parser or runtime scripts.
export default function InventoryDlvScreen({ ui }) {
  return (
    <div className="native-document native-outer" data-native-screen="inventory-dlv">
      <section
        className={ui.className("inventory-dlv-1", "mockup-section active")}
        id={"inventory"}
        data-native-key="inventory-dlv-1"
      >
        {ui.text("inventory-dlv-2", "\n\n")}
        <div className={ui.className("inventory-dlv-3", "app-shell")} data-native-key="inventory-dlv-3">
          <aside className={ui.className("inventory-dlv-4", "app-side")} data-native-key="inventory-dlv-4">
            {ui.text("inventory-dlv-5", "\n  ")}
            <a
              className={ui.className("inventory-dlv-6", "brand")}
              href={"#overview"}
              title={"Back to the overview"}
              data-native-key="inventory-dlv-6"
              onClick={(event) => ui.activate("inventory-dlv-6", event)}
            >
              <span
                className={ui.className("inventory-dlv-7", "brand-logo")}
                role={"img"}
                aria-label={"Clear Energy"}
                data-native-key="inventory-dlv-7"
                onClick={(event) => ui.activate("inventory-dlv-7", event)}
              ></span>
            </a>
            {ui.text("inventory-dlv-8", "\n  ")}
            <nav className={ui.className("inventory-dlv-9", "app-nav")} data-native-key="inventory-dlv-9">
              {ui.text("inventory-dlv-10", "\n    ")}
              <div
                className={ui.className("inventory-dlv-11", "nav-group")}
                data-native-key="inventory-dlv-11"
              >
                <a
                  className={ui.className("inventory-dlv-12", "nav-item")}
                  href={"#today"}
                  data-v4tab={"today"}
                  title={"Opens web tab 21 · Today"}
                  data-native-key="inventory-dlv-12"
                  onClick={(event) => ui.activate("inventory-dlv-12", event)}
                >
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
                    data-native-key="inventory-dlv-13"
                  >
                    <circle cx={"12"} cy={"12"} r={"10"} data-native-key="inventory-dlv-14"></circle>
                    <path d={"M12 6v6l4 2"} data-native-key="inventory-dlv-15"></path>
                  </svg>
                  {ui.text("inventory-dlv-16", "Today ")}
                  <span
                    className={ui.className("inventory-dlv-17", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="inventory-dlv-17"
                  >
                    {ui.text("inventory-dlv-18", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("inventory-dlv-19", "nav-item")}
                  href={"#dashboard"}
                  data-v4tab={"dashboard"}
                  title={"Opens web tab 22 · Dashboard"}
                  data-native-key="inventory-dlv-19"
                  onClick={(event) => ui.activate("inventory-dlv-19", event)}
                >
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
                    data-native-key="inventory-dlv-20"
                  >
                    <rect x={"3"} y={"3"} width={"7"} height={"7"} data-native-key="inventory-dlv-21"></rect>
                    <rect x={"14"} y={"3"} width={"7"} height={"7"} data-native-key="inventory-dlv-22"></rect>
                    <rect x={"3"} y={"14"} width={"7"} height={"7"} data-native-key="inventory-dlv-23"></rect>
                    <rect
                      x={"14"}
                      y={"14"}
                      width={"7"}
                      height={"7"}
                      data-native-key="inventory-dlv-24"
                    ></rect>
                  </svg>
                  {ui.text("inventory-dlv-25", "Dashboard ")}
                  <span
                    className={ui.className("inventory-dlv-26", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="inventory-dlv-26"
                  >
                    {ui.text("inventory-dlv-27", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("inventory-dlv-28", "nav-item")}
                  href={"#task-filters"}
                  data-v4tab={"task-filters"}
                  title={"Opens web tab 15 · Task filters"}
                  data-native-key="inventory-dlv-28"
                  onClick={(event) => ui.activate("inventory-dlv-28", event)}
                >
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
                    data-native-key="inventory-dlv-29"
                  >
                    <rect
                      x={"3"}
                      y={"3"}
                      width={"18"}
                      height={"18"}
                      rx={"2"}
                      data-native-key="inventory-dlv-30"
                    ></rect>
                    <path d={"M9 11l2 2 4-4"} data-native-key="inventory-dlv-31"></path>
                  </svg>
                  {ui.text("inventory-dlv-32", "Tasks")}
                  <span
                    className={ui.className("inventory-dlv-33", "cnt")}
                    data-v6cnt={"task-filters"}
                    data-native-key="inventory-dlv-33"
                    onClick={(event) => ui.activate("inventory-dlv-33", event)}
                  >
                    {ui.text("inventory-dlv-34", "11")}
                  </span>
                </a>
                <a
                  className={ui.className("inventory-dlv-35", "nav-item")}
                  href={"#leads"}
                  data-v4tab={"leads"}
                  title={"Opens web tab 1 · Leads grid"}
                  data-native-key="inventory-dlv-35"
                  onClick={(event) => ui.activate("inventory-dlv-35", event)}
                >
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
                    data-native-key="inventory-dlv-36"
                  >
                    <path d={"M3 3v18h18M7 14l4-4 4 4 5-5"} data-native-key="inventory-dlv-37"></path>
                  </svg>
                  {ui.text("inventory-dlv-38", "Leads")}
                  <span
                    className={ui.className("inventory-dlv-39", "cnt")}
                    data-v6cnt={"leads"}
                    data-native-key="inventory-dlv-39"
                    onClick={(event) => ui.activate("inventory-dlv-39", event)}
                  >
                    {ui.text("inventory-dlv-40", "26")}
                  </span>
                </a>
                <a
                  className={ui.className("inventory-dlv-41", "nav-item")}
                  href={"#vendors"}
                  data-v4tab={"vendors"}
                  title={"Opens web tab 4 · Vendors"}
                  data-native-key="inventory-dlv-41"
                  onClick={(event) => ui.activate("inventory-dlv-41", event)}
                >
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
                    data-native-key="inventory-dlv-42"
                  >
                    <path d={"M3 7h11v8H3zM14 10h4l3 3v2h-7z"} data-native-key="inventory-dlv-43"></path>
                    <circle cx={"7"} cy={"17"} r={"2"} data-native-key="inventory-dlv-44"></circle>
                    <circle cx={"17"} cy={"17"} r={"2"} data-native-key="inventory-dlv-45"></circle>
                  </svg>
                  {ui.text("inventory-dlv-46", "Vendors")}
                  <span
                    className={ui.className("inventory-dlv-47", "cnt")}
                    data-v6cnt={"vendors"}
                    data-native-key="inventory-dlv-47"
                    onClick={(event) => ui.activate("inventory-dlv-47", event)}
                  >
                    {ui.text("inventory-dlv-48", "11")}
                  </span>
                </a>
                <a
                  className={ui.className("inventory-dlv-49", "nav-item active")}
                  href={"#inventory"}
                  data-v4tab={"inventory"}
                  title={"Opens web tab 24 · Inventory"}
                  data-native-key="inventory-dlv-49"
                  onClick={(event) => ui.activate("inventory-dlv-49", event)}
                >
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
                    data-native-key="inventory-dlv-50"
                  >
                    <path d={"M21 8l-9-5-9 5v8l9 5 9-5z"} data-native-key="inventory-dlv-51"></path>
                    <path d={"M3 8l9 5 9-5M12 13v8"} data-native-key="inventory-dlv-52"></path>
                  </svg>
                  {ui.text("inventory-dlv-53", "Inventory ")}
                  <span
                    className={ui.className("inventory-dlv-54", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="inventory-dlv-54"
                  >
                    {ui.text("inventory-dlv-55", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("inventory-dlv-56", "nav-item")}
                  href={"#people"}
                  data-v4tab={"people"}
                  title={"Opens web tab 23 · People"}
                  data-native-key="inventory-dlv-56"
                  onClick={(event) => ui.activate("inventory-dlv-56", event)}
                >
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
                    data-native-key="inventory-dlv-57"
                  >
                    <circle cx={"9"} cy={"7"} r={"4"} data-native-key="inventory-dlv-58"></circle>
                    <path
                      d={"M2 21v-2a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v2"}
                      data-native-key="inventory-dlv-59"
                    ></path>
                  </svg>
                  {ui.text("inventory-dlv-60", "People ")}
                  <span
                    className={ui.className("inventory-dlv-61", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="inventory-dlv-61"
                  >
                    {ui.text("inventory-dlv-62", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("inventory-dlv-63", "nav-item")}
                  href={"#leave-appeals"}
                  data-v4tab={"leave-appeals"}
                  title={"Opens web tab 18 · Leave appeals"}
                  data-native-key="inventory-dlv-63"
                  onClick={(event) => ui.activate("inventory-dlv-63", event)}
                >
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
                    data-native-key="inventory-dlv-64"
                  >
                    <rect
                      x={"3"}
                      y={"5"}
                      width={"18"}
                      height={"16"}
                      rx={"2"}
                      data-native-key="inventory-dlv-65"
                    ></rect>
                    <path d={"M3 10h18M8 3v4M16 3v4M9 15l2 2 4-4"} data-native-key="inventory-dlv-66"></path>
                  </svg>
                  {ui.text("inventory-dlv-67", "Leave ")}
                  <span
                    className={ui.className("inventory-dlv-68", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="inventory-dlv-68"
                  >
                    {ui.text("inventory-dlv-69", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("inventory-dlv-70", "nav-item")}
                  href={"#field-activity"}
                  data-v4tab={"field-activity"}
                  title={"Opens tab 13 · Field Activity"}
                  data-native-key="inventory-dlv-70"
                  onClick={(event) => ui.activate("inventory-dlv-70", event)}
                >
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
                    data-native-key="inventory-dlv-71"
                  >
                    <circle cx={"12"} cy={"10"} r={"3"} data-native-key="inventory-dlv-72"></circle>
                    <path
                      d={"M12 2a8 8 0 0 0-8 8c0 6 8 12 8 12s8-6 8-12a8 8 0 0 0-8-8z"}
                      data-native-key="inventory-dlv-73"
                    ></path>
                  </svg>
                  {ui.text("inventory-dlv-74", "Field Activity")}
                </a>
                <a
                  className={ui.className("inventory-dlv-75", "nav-item")}
                  href={"#announcements"}
                  data-v4tab={"announcements"}
                  title={"Opens web tab 19 · Announcements"}
                  data-native-key="inventory-dlv-75"
                  onClick={(event) => ui.activate("inventory-dlv-75", event)}
                >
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
                    data-native-key="inventory-dlv-76"
                  >
                    <path
                      d={
                        "M3 11v2a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1zM15 8.5a5 5 0 0 1 0 7M18 6a8.5 8.5 0 0 1 0 12"
                      }
                      data-native-key="inventory-dlv-77"
                    ></path>
                  </svg>
                  {ui.text("inventory-dlv-78", "Announcements ")}
                  <span
                    className={ui.className("inventory-dlv-79", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="inventory-dlv-79"
                  >
                    {ui.text("inventory-dlv-80", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("inventory-dlv-81", "nav-item")}
                  href={"#reports"}
                  data-v4tab={"reports"}
                  title={"Opens web tab 10 · Reports & analytics"}
                  data-native-key="inventory-dlv-81"
                  onClick={(event) => ui.activate("inventory-dlv-81", event)}
                >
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
                    data-native-key="inventory-dlv-82"
                  >
                    <path d={"M3 3v18h18"} data-native-key="inventory-dlv-83"></path>
                    <rect x={"7"} y={"13"} width={"3"} height={"5"} data-native-key="inventory-dlv-84"></rect>
                    <rect x={"12"} y={"9"} width={"3"} height={"9"} data-native-key="inventory-dlv-85"></rect>
                    <rect
                      x={"17"}
                      y={"6"}
                      width={"3"}
                      height={"12"}
                      data-native-key="inventory-dlv-86"
                    ></rect>
                  </svg>
                  {ui.text("inventory-dlv-87", "Reports")}
                </a>
              </div>
              {ui.text("inventory-dlv-88", "\n    ")}
              <div
                className={ui.className("inventory-dlv-89", "nav-group")}
                data-native-key="inventory-dlv-89"
              >
                <h6 data-native-key="inventory-dlv-90">{ui.text("inventory-dlv-91", "Admin")}</h6>
                <a
                  className={ui.className("inventory-dlv-92", "nav-item")}
                  href={"#priority"}
                  data-v4tab={"priority"}
                  title={"Opens web tab 9 · Priority parameters"}
                  data-native-key="inventory-dlv-92"
                  onClick={(event) => ui.activate("inventory-dlv-92", event)}
                >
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
                    data-native-key="inventory-dlv-93"
                  >
                    <path
                      d={"M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"}
                      data-native-key="inventory-dlv-94"
                    ></path>
                  </svg>
                  {ui.text("inventory-dlv-95", "Priority parameters")}
                </a>
                <a
                  className={ui.className("inventory-dlv-96", "nav-item")}
                  href={"#masters"}
                  data-v4tab={"masters"}
                  title={"Opens web tab 11 · Masters"}
                  data-native-key="inventory-dlv-96"
                  onClick={(event) => ui.activate("inventory-dlv-96", event)}
                >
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
                    data-native-key="inventory-dlv-97"
                  >
                    <ellipse
                      cx={"12"}
                      cy={"5"}
                      rx={"8"}
                      ry={"3"}
                      data-native-key="inventory-dlv-98"
                    ></ellipse>
                    <path
                      d={"M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"}
                      data-native-key="inventory-dlv-99"
                    ></path>
                  </svg>
                  {ui.text("inventory-dlv-100", "Masters")}
                  <span
                    className={ui.className("inventory-dlv-101", "cnt v10cnt")}
                    title={"2 new items waiting for approval"}
                    data-native-key="inventory-dlv-101"
                  >
                    {ui.text("inventory-dlv-102", "2")}
                  </span>
                </a>
                <a
                  className={ui.className("inventory-dlv-103", "nav-item")}
                  href={"#reporting-timings"}
                  data-v4tab={"reporting-timings:roles"}
                  title={"Opens web tab 20 · Settings › Roles & permissions"}
                  data-native-key="inventory-dlv-103"
                  onClick={(event) => ui.activate("inventory-dlv-103", event)}
                >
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
                    data-native-key="inventory-dlv-104"
                  >
                    <path
                      d={"M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"}
                      data-native-key="inventory-dlv-105"
                    ></path>
                    <path d={"M9 12l2 2 4-4"} data-native-key="inventory-dlv-106"></path>
                  </svg>
                  {ui.text("inventory-dlv-107", "Users & permissions")}
                </a>
                <a
                  className={ui.className("inventory-dlv-108", "nav-item")}
                  href={"#reporting-timings"}
                  data-v4tab={"reporting-timings:offices"}
                  title={"Opens web tab 20 · Settings › Offices"}
                  data-native-key="inventory-dlv-108"
                  onClick={(event) => ui.activate("inventory-dlv-108", event)}
                >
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
                    data-native-key="inventory-dlv-109"
                  >
                    <path
                      d={"M4 21V5l8-3v19M12 8h8v13M2 21h20M8 9h.01M8 13h.01M8 17h.01M16 12h.01M16 16h.01"}
                      data-native-key="inventory-dlv-110"
                    ></path>
                  </svg>
                  {ui.text("inventory-dlv-111", "Offices")}
                </a>
                <a
                  className={ui.className("inventory-dlv-112", "nav-item")}
                  href={"#system-activity"}
                  data-v4tab={"system-activity"}
                  title={"Opens web tab 14 · System Activity"}
                  data-native-key="inventory-dlv-112"
                  onClick={(event) => ui.activate("inventory-dlv-112", event)}
                >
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
                    data-native-key="inventory-dlv-113"
                  >
                    <path d={"M3 12h4l3-8 4 16 3-8h4"} data-native-key="inventory-dlv-114"></path>
                  </svg>
                  {ui.text("inventory-dlv-115", "System activity ")}
                  <span
                    className={ui.className("inventory-dlv-116", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="inventory-dlv-116"
                  >
                    {ui.text("inventory-dlv-117", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("inventory-dlv-118", "nav-item")}
                  href={"#reporting-timings"}
                  data-v4tab={"reporting-timings:timings"}
                  title={"Opens web tab 20 · Settings › Reporting timings"}
                  data-native-key="inventory-dlv-118"
                  onClick={(event) => ui.activate("inventory-dlv-118", event)}
                >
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
                    data-native-key="inventory-dlv-119"
                  >
                    <circle cx={"12"} cy={"13"} r={"8"} data-native-key="inventory-dlv-120"></circle>
                    <path d={"M12 9v4l2 2M10 2h4"} data-native-key="inventory-dlv-121"></path>
                  </svg>
                  {ui.text("inventory-dlv-122", "Reporting timings ")}
                  <span
                    className={ui.className("inventory-dlv-123", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="inventory-dlv-123"
                  >
                    {ui.text("inventory-dlv-124", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("inventory-dlv-125", "nav-item")}
                  href={"#reporting-timings"}
                  data-v4tab={"reporting-timings:general"}
                  title={"Opens web tab 20 · Settings › General"}
                  data-native-key="inventory-dlv-125"
                  onClick={(event) => ui.activate("inventory-dlv-125", event)}
                >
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
                    data-native-key="inventory-dlv-126"
                  >
                    <circle cx={"12"} cy={"12"} r={"3"} data-native-key="inventory-dlv-127"></circle>
                    <path
                      d={
                        "M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1 7 17M17 7l2.1-2.1"
                      }
                      data-native-key="inventory-dlv-128"
                    ></path>
                  </svg>
                  {ui.text("inventory-dlv-129", "Settings")}
                </a>
                <a
                  className={ui.className("inventory-dlv-130", "nav-item")}
                  href={"#task-filters"}
                  data-v4tab={"task-filters:trash"}
                  title={"Opens web tab 15 · Admin › Trash"}
                  data-native-key="inventory-dlv-130"
                  onClick={(event) => ui.activate("inventory-dlv-130", event)}
                >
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
                    data-native-key="inventory-dlv-131"
                  >
                    <path
                      d={"M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14M10 11v6M14 11v6"}
                      data-native-key="inventory-dlv-132"
                    ></path>
                  </svg>
                  {ui.text("inventory-dlv-133", "Trash ")}
                  <span
                    className={ui.className("inventory-dlv-134", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="inventory-dlv-134"
                  >
                    {ui.text("inventory-dlv-135", "new")}
                  </span>
                </a>
              </div>
              {ui.text("inventory-dlv-136", "\n  ")}
            </nav>
            {ui.text("inventory-dlv-137", "\n  ")}
            <div
              className={ui.className("inventory-dlv-138", "side-foot v5me")}
              role={"button"}
              tabIndex={"0"}
              aria-haspopup={"menu"}
              title={"Account · profile, help, sign out"}
              data-native-key="inventory-dlv-138"
              onClick={(event) => ui.account(event)}
            >
              <div
                className={ui.className("inventory-dlv-139", "avatar")}
                data-native-key="inventory-dlv-139"
              >
                {ui.identity("initials")}
              </div>
              <div data-native-key="inventory-dlv-141">
                <div
                  className={ui.className("inventory-dlv-142", "ws-name")}
                  data-native-key="inventory-dlv-142"
                >
                  {ui.identity("name")}
                </div>
                <div
                  className={ui.className("inventory-dlv-144", "ws-meta")}
                  data-native-key="inventory-dlv-144"
                >
                  {ui.identity("meta")}
                </div>
              </div>
            </div>
            {ui.text("inventory-dlv-146", "\n")}
          </aside>
          <main className={ui.className("inventory-dlv-147", "app-main")} data-native-key="inventory-dlv-147">
            <div className={ui.className("inventory-dlv-148", "topbar")} data-native-key="inventory-dlv-148">
              <div data-native-key="inventory-dlv-149">
                <div
                  className={ui.className("inventory-dlv-150", "crumb")}
                  data-native-key="inventory-dlv-150"
                >
                  <a
                    href={"#today"}
                    className={ui.className("inventory-dlv-151", "v7cl")}
                    data-native-key="inventory-dlv-151"
                    onClick={(event) => ui.activate("inventory-dlv-151", event)}
                  >
                    {ui.text("inventory-dlv-152", "Workspace")}
                  </a>
                  {ui.text("inventory-dlv-153", " ")}
                  <i
                    className={ui.className("inventory-dlv-154", "v7cs")}
                    data-native-key="inventory-dlv-154"
                  >
                    {ui.text("inventory-dlv-155", "›")}
                  </i>
                  {ui.text("inventory-dlv-156", " ")}
                  <b data-native-key="inventory-dlv-157">{ui.text("inventory-dlv-158", "Inventory")}</b>
                </div>
                <h1 data-native-key="inventory-dlv-159">{ui.heading("inventory-dlv-160", "Inventory")}</h1>
              </div>
              <div
                className={ui.className("inventory-dlv-161", "cmdk")}
                role={"button"}
                tabIndex={"0"}
                title={"Search · ⌘K"}
                data-native-key="inventory-dlv-161"
                onClick={(event) => ui.activate("inventory-dlv-161", event)}
              >
                <svg
                  width={"16"}
                  height={"16"}
                  viewBox={"0 0 24 24"}
                  fill={"none"}
                  stroke={"currentColor"}
                  strokeWidth={"1.8"}
                  strokeLinecap={"round"}
                  strokeLinejoin={"round"}
                  data-native-key="inventory-dlv-162"
                >
                  <circle cx={"11"} cy={"11"} r={"7"} data-native-key="inventory-dlv-163"></circle>
                  <path d={"M20 20l-3.5-3.5"} data-native-key="inventory-dlv-164"></path>
                </svg>
                {ui.text("inventory-dlv-165", " Search leads, tasks, vendors… ")}
                <kbd data-native-key="inventory-dlv-166">{ui.text("inventory-dlv-167", "⌘K")}</kbd>
              </div>
            </div>
            <div
              className={ui.className("inventory-dlv-168", "content")}
              id={"invRoot"}
              data-native-key="inventory-dlv-168"
            >
              <div
                className={ui.className("inventory-dlv-169", "v101who")}
                data-native-key="inventory-dlv-169"
              >
                <span data-native-key="inventory-dlv-170">{ui.text("inventory-dlv-171", "Viewing as")}</span>
                <select
                  className={ui.className("inventory-dlv-172", "select v101me")}
                  data-native-key="inventory-dlv-172"
                  value={ui.value("inventory-dlv-172", "Dhiraj")}
                  onChange={(event) => ui.change("inventory-dlv-172", event.target.value, event)}
                >
                  <option data-native-key="inventory-dlv-173">
                    {ui.text("inventory-dlv-174", "Dhiraj · Manager")}
                  </option>
                  <option data-native-key="inventory-dlv-175">
                    {ui.text("inventory-dlv-176", "Rajender Reddy · Admin")}
                  </option>
                  <option data-native-key="inventory-dlv-177">
                    {ui.text("inventory-dlv-178", "Sneha Verma · Member")}
                  </option>
                  <option data-native-key="inventory-dlv-179">
                    {ui.text("inventory-dlv-180", "Ravi Kumar · Member")}
                  </option>
                </select>
                <span
                  className={ui.className("inventory-dlv-181", "muted")}
                  data-native-key="inventory-dlv-181"
                >
                  {ui.text(
                    "inventory-dlv-182",
                    "Can approve, receive, transfer, adjust and dispatch · sees stock value",
                  )}
                </span>
              </div>
              <div
                className={ui.className("inventory-dlv-183", "kpis v101kpis")}
                data-native-key="inventory-dlv-183"
              >
                <div
                  className={ui.className("inventory-dlv-184", "kpi v101kpi")}
                  data-v101kp={"stock"}
                  role={"button"}
                  tabIndex={"0"}
                  data-native-key="inventory-dlv-184"
                  onClick={(event) => ui.activate("inventory-dlv-184", event)}
                >
                  <div className={ui.className("inventory-dlv-185", "v")} data-native-key="inventory-dlv-185">
                    {ui.text("inventory-dlv-186", "15")}
                  </div>
                  <div className={ui.className("inventory-dlv-187", "l")} data-native-key="inventory-dlv-187">
                    {ui.text("inventory-dlv-188", "Items stocked")}
                  </div>
                  <div className={ui.className("inventory-dlv-189", "s")} data-native-key="inventory-dlv-189">
                    {ui.text("inventory-dlv-190", "LB Nagar · Dulapally")}
                  </div>
                </div>
                <div
                  className={ui.className("inventory-dlv-191", "kpi v101kpi")}
                  data-v101kp={"stock"}
                  role={"button"}
                  tabIndex={"0"}
                  data-native-key="inventory-dlv-191"
                  onClick={(event) => ui.activate("inventory-dlv-191", event)}
                >
                  <div className={ui.className("inventory-dlv-192", "v")} data-native-key="inventory-dlv-192">
                    {ui.text("inventory-dlv-193", "₹20.41 L")}
                  </div>
                  <div className={ui.className("inventory-dlv-194", "l")} data-native-key="inventory-dlv-194">
                    {ui.text("inventory-dlv-195", "Stock value")}
                  </div>
                  <div className={ui.className("inventory-dlv-196", "s")} data-native-key="inventory-dlv-196">
                    {ui.text("inventory-dlv-197", "weighted average cost")}
                  </div>
                </div>
                <div
                  className={ui.className("inventory-dlv-198", "kpi v101kpi")}
                  data-v101kp={"low"}
                  role={"button"}
                  tabIndex={"0"}
                  data-native-key="inventory-dlv-198"
                  onClick={(event) => ui.activate("inventory-dlv-198", event)}
                >
                  <div className={ui.className("inventory-dlv-199", "v")} data-native-key="inventory-dlv-199">
                    {ui.text("inventory-dlv-200", "0")}
                  </div>
                  <div className={ui.className("inventory-dlv-201", "l")} data-native-key="inventory-dlv-201">
                    {ui.text("inventory-dlv-202", "Below reorder level")}
                  </div>
                  <div className={ui.className("inventory-dlv-203", "s")} data-native-key="inventory-dlv-203">
                    {ui.text("inventory-dlv-204", "all above")}
                  </div>
                </div>
                <div
                  className={ui.className("inventory-dlv-205", "kpi v101kpi")}
                  data-v101kp={"wait"}
                  role={"button"}
                  tabIndex={"0"}
                  data-native-key="inventory-dlv-205"
                  onClick={(event) => ui.activate("inventory-dlv-205", event)}
                >
                  <div className={ui.className("inventory-dlv-206", "v")} data-native-key="inventory-dlv-206">
                    {ui.text("inventory-dlv-207", "2")}
                  </div>
                  <div className={ui.className("inventory-dlv-208", "l")} data-native-key="inventory-dlv-208">
                    {ui.text("inventory-dlv-209", "Awaiting approval")}
                  </div>
                  <div className={ui.className("inventory-dlv-210", "s")} data-native-key="inventory-dlv-210">
                    {ui.text("inventory-dlv-211", "requests, receipts, adjustments")}
                  </div>
                </div>
                <div
                  className={ui.className("inventory-dlv-212", "kpi v101kpi")}
                  data-v101kp={"dlv"}
                  role={"button"}
                  tabIndex={"0"}
                  data-native-key="inventory-dlv-212"
                  onClick={(event) => ui.activate("inventory-dlv-212", event)}
                >
                  <div className={ui.className("inventory-dlv-213", "v")} data-native-key="inventory-dlv-213">
                    {ui.text("inventory-dlv-214", "1")}
                  </div>
                  <div className={ui.className("inventory-dlv-215", "l")} data-native-key="inventory-dlv-215">
                    {ui.text("inventory-dlv-216", "In transit")}
                  </div>
                  <div className={ui.className("inventory-dlv-217", "s")} data-native-key="inventory-dlv-217">
                    {ui.text("inventory-dlv-218", "dispatched, not yet delivered")}
                  </div>
                </div>
                <div
                  className={ui.className("inventory-dlv-219", "kpi v101kpi")}
                  data-v101kp={"dlv"}
                  role={"button"}
                  tabIndex={"0"}
                  data-native-key="inventory-dlv-219"
                  onClick={(event) => ui.activate("inventory-dlv-219", event)}
                >
                  <div className={ui.className("inventory-dlv-220", "v")} data-native-key="inventory-dlv-220">
                    {ui.text("inventory-dlv-221", "0")}
                  </div>
                  <div className={ui.className("inventory-dlv-222", "l")} data-native-key="inventory-dlv-222">
                    {ui.text("inventory-dlv-223", "Delivered this month")}
                  </div>
                </div>
              </div>
              <div
                className={ui.className("inventory-dlv-224", "v101bar")}
                data-native-key="inventory-dlv-224"
              >
                <div
                  className={ui.className("inventory-dlv-225", "v101tabs")}
                  role={"tablist"}
                  data-native-key="inventory-dlv-225"
                  onClick={(event) => ui.activate("inventory-dlv-225", event)}
                >
                  <button
                    type={"button"}
                    role={"tab"}
                    data-v101tab={"stock"}
                    className={ui.className("inventory-dlv-226", "")}
                    data-native-key="inventory-dlv-226"
                    onClick={(event) => ui.activate("inventory-dlv-226", event)}
                  >
                    {ui.text("inventory-dlv-227", "Stock")}
                  </button>
                  <button
                    type={"button"}
                    role={"tab"}
                    data-v101tab={"mv"}
                    className={ui.className("inventory-dlv-228", "")}
                    data-native-key="inventory-dlv-228"
                    onClick={(event) => ui.activate("inventory-dlv-228", event)}
                  >
                    {ui.text("inventory-dlv-229", "Movements")}
                  </button>
                  <button
                    type={"button"}
                    role={"tab"}
                    data-v101tab={"dlv"}
                    className={ui.className("inventory-dlv-230", "on")}
                    data-native-key="inventory-dlv-230"
                    onClick={(event) => ui.activate("inventory-dlv-230", event)}
                  >
                    {ui.text("inventory-dlv-231", "Deliveries")}
                  </button>
                  <button
                    type={"button"}
                    role={"tab"}
                    data-v101tab={"sn"}
                    className={ui.className("inventory-dlv-232", "")}
                    data-native-key="inventory-dlv-232"
                    onClick={(event) => ui.activate("inventory-dlv-232", event)}
                  >
                    {ui.text("inventory-dlv-233", "Serial numbers")}
                  </button>
                </div>
                <div
                  className={ui.className("inventory-dlv-234", "v101acts")}
                  data-native-key="inventory-dlv-234"
                >
                  <button
                    type={"button"}
                    className={ui.className("inventory-dlv-235", "btn sm")}
                    data-v101new={"issue"}
                    data-native-key="inventory-dlv-235"
                    onClick={(event) => ui.activate("inventory-dlv-235", event)}
                  >
                    {ui.text("inventory-dlv-236", "+ Request material")}
                  </button>
                  <button
                    type={"button"}
                    className={ui.className("inventory-dlv-237", "btn sm")}
                    data-v101new={"grn"}
                    data-native-key="inventory-dlv-237"
                    onClick={(event) => ui.activate("inventory-dlv-237", event)}
                  >
                    {ui.text("inventory-dlv-238", "+ Receive goods")}
                  </button>
                  <button
                    type={"button"}
                    className={ui.className("inventory-dlv-239", "btn sm")}
                    data-v101new={"xfer"}
                    data-native-key="inventory-dlv-239"
                    onClick={(event) => ui.activate("inventory-dlv-239", event)}
                  >
                    {ui.text("inventory-dlv-240", "+ Transfer")}
                  </button>
                  <button
                    type={"button"}
                    className={ui.className("inventory-dlv-241", "btn sm")}
                    data-v101new={"adj"}
                    data-native-key="inventory-dlv-241"
                    onClick={(event) => ui.activate("inventory-dlv-241", event)}
                  >
                    {ui.text("inventory-dlv-242", "+ Adjust stock")}
                  </button>
                </div>
              </div>
              <div
                className={ui.className("inventory-dlv-243", "v101body")}
                data-native-key="inventory-dlv-243"
              >
                <div
                  className={ui.className("inventory-dlv-244", "v101cols")}
                  data-native-key="inventory-dlv-244"
                >
                  <div
                    className={ui.className("inventory-dlv-245", "v101col")}
                    data-native-key="inventory-dlv-245"
                  >
                    <h4
                      data-native-key="inventory-dlv-246"
                      onClick={(event) => ui.fold("inventory-dlv-246", event)}
                    >
                      {ui.text("inventory-dlv-247", "Awaiting approval ")}
                      <small data-native-key="inventory-dlv-248">{ui.text("inventory-dlv-249", "1")}</small>
                    </h4>
                    <p
                      className={ui.className("inventory-dlv-250", "muted")}
                      data-native-key="inventory-dlv-250"
                    >
                      {ui.text("inventory-dlv-251", "A Manager or Admin approves; stock is then reserved.")}
                    </p>
                    <div
                      className={ui.className("inventory-dlv-252", "v101card")}
                      data-v101doc={"ISS-0044"}
                      role={"button"}
                      tabIndex={"0"}
                      data-native-key="inventory-dlv-252"
                      onClick={(event) => ui.activate("inventory-dlv-252", event)}
                    >
                      <div
                        className={ui.className("inventory-dlv-253", "h")}
                        data-native-key="inventory-dlv-253"
                      >
                        <b
                          className={ui.className("inventory-dlv-254", "mono")}
                          data-native-key="inventory-dlv-254"
                        >
                          {ui.text("inventory-dlv-255", "ISS-0044")}
                        </b>
                        <span
                          className={ui.className("inventory-dlv-256", "pill hold")}
                          data-native-key="inventory-dlv-256"
                        >
                          {ui.text("inventory-dlv-257", "Awaiting approval")}
                        </span>
                      </div>
                      <b data-native-key="inventory-dlv-258">
                        {ui.text("inventory-dlv-259", "Bharat Polymers")}
                      </b>
                      <small data-native-key="inventory-dlv-260">
                        {ui.text(
                          "inventory-dlv-261",
                          "Dulapally · 2 items · Installation at site · ₹5,240.00",
                        )}
                      </small>
                      <small data-native-key="inventory-dlv-262">
                        {ui.text("inventory-dlv-263", "Requested by Ravi Kumar · 03 Dec, 16:20")}
                      </small>
                    </div>
                  </div>
                  <div
                    className={ui.className("inventory-dlv-264", "v101col")}
                    data-native-key="inventory-dlv-264"
                  >
                    <h4
                      data-native-key="inventory-dlv-265"
                      onClick={(event) => ui.fold("inventory-dlv-265", event)}
                    >
                      {ui.text("inventory-dlv-266", "Approved · to dispatch ")}
                      <small data-native-key="inventory-dlv-267">{ui.text("inventory-dlv-268", "1")}</small>
                    </h4>
                    <p
                      className={ui.className("inventory-dlv-269", "muted")}
                      data-native-key="inventory-dlv-269"
                    >
                      {ui.text(
                        "inventory-dlv-270",
                        "Pick, pack, pick serial numbers, add vehicle and e-way bill.",
                      )}
                    </p>
                    <div
                      className={ui.className("inventory-dlv-271", "v101card")}
                      data-v101doc={"ISS-0043"}
                      role={"button"}
                      tabIndex={"0"}
                      data-native-key="inventory-dlv-271"
                      onClick={(event) => ui.activate("inventory-dlv-271", event)}
                    >
                      <div
                        className={ui.className("inventory-dlv-272", "h")}
                        data-native-key="inventory-dlv-272"
                      >
                        <b
                          className={ui.className("inventory-dlv-273", "mono")}
                          data-native-key="inventory-dlv-273"
                        >
                          {ui.text("inventory-dlv-274", "ISS-0043")}
                        </b>
                        <span
                          className={ui.className("inventory-dlv-275", "pill v101blue")}
                          data-native-key="inventory-dlv-275"
                        >
                          {ui.text("inventory-dlv-276", "Approved · to dispatch")}
                        </span>
                      </div>
                      <b data-native-key="inventory-dlv-277">
                        {ui.text("inventory-dlv-278", "K2 Infragen Ltd")}
                      </b>
                      <small data-native-key="inventory-dlv-279">
                        {ui.text(
                          "inventory-dlv-280",
                          "LB Nagar · 3 items · Trial / on approval · ₹1,16,390.00",
                        )}
                      </small>
                      <small data-native-key="inventory-dlv-281">
                        {ui.text("inventory-dlv-282", "Requested by Sneha Verma · 02 Dec, 16:45")}
                      </small>
                    </div>
                  </div>
                  <div
                    className={ui.className("inventory-dlv-283", "v101col")}
                    data-native-key="inventory-dlv-283"
                  >
                    <h4
                      data-native-key="inventory-dlv-284"
                      onClick={(event) => ui.fold("inventory-dlv-284", event)}
                    >
                      {ui.text("inventory-dlv-285", "In transit ")}
                      <small data-native-key="inventory-dlv-286">{ui.text("inventory-dlv-287", "1")}</small>
                    </h4>
                    <p
                      className={ui.className("inventory-dlv-288", "muted")}
                      data-native-key="inventory-dlv-288"
                    >
                      {ui.text(
                        "inventory-dlv-289",
                        "Delivery Challan issued; proof of delivery is taken on the app.",
                      )}
                    </p>
                    <div
                      className={ui.className("inventory-dlv-290", "v101card")}
                      data-v101doc={"ISS-0042"}
                      role={"button"}
                      tabIndex={"0"}
                      data-native-key="inventory-dlv-290"
                      onClick={(event) => ui.activate("inventory-dlv-290", event)}
                    >
                      <div
                        className={ui.className("inventory-dlv-291", "h")}
                        data-native-key="inventory-dlv-291"
                      >
                        <b
                          className={ui.className("inventory-dlv-292", "mono")}
                          data-native-key="inventory-dlv-292"
                        >
                          {ui.text("inventory-dlv-293", "DC-0042")}
                        </b>
                        <span
                          className={ui.className("inventory-dlv-294", "pill v101blue")}
                          data-native-key="inventory-dlv-294"
                        >
                          {ui.text("inventory-dlv-295", "In transit")}
                        </span>
                      </div>
                      <b data-native-key="inventory-dlv-296">
                        {ui.text("inventory-dlv-297", "SLMI Infra Projects Pvt Ltd")}
                      </b>
                      <small data-native-key="inventory-dlv-298">
                        {ui.text(
                          "inventory-dlv-299",
                          "Dulapally · 3 items · Installation at site · ₹5,34,699.30",
                        )}
                      </small>
                      <small data-native-key="inventory-dlv-300">
                        {ui.text("inventory-dlv-301", "TS07 UH 2208 · Srinivas · left 03 Dec, 10:15")}
                      </small>
                    </div>
                  </div>
                  <div
                    className={ui.className("inventory-dlv-302", "v101col")}
                    data-native-key="inventory-dlv-302"
                  >
                    <h4
                      data-native-key="inventory-dlv-303"
                      onClick={(event) => ui.fold("inventory-dlv-303", event)}
                    >
                      {ui.text("inventory-dlv-304", "Delivered ")}
                      <small data-native-key="inventory-dlv-305">{ui.text("inventory-dlv-306", "1")}</small>
                    </h4>
                    <p
                      className={ui.className("inventory-dlv-307", "muted")}
                      data-native-key="inventory-dlv-307"
                    >
                      {ui.text(
                        "inventory-dlv-308",
                        "Signed for at site — the stock now sits with the customer.",
                      )}
                    </p>
                    <div
                      className={ui.className("inventory-dlv-309", "v101card")}
                      data-v101doc={"ISS-0041"}
                      role={"button"}
                      tabIndex={"0"}
                      data-native-key="inventory-dlv-309"
                      onClick={(event) => ui.activate("inventory-dlv-309", event)}
                    >
                      <div
                        className={ui.className("inventory-dlv-310", "h")}
                        data-native-key="inventory-dlv-310"
                      >
                        <b
                          className={ui.className("inventory-dlv-311", "mono")}
                          data-native-key="inventory-dlv-311"
                        >
                          {ui.text("inventory-dlv-312", "DC-0041")}
                        </b>
                        <span
                          className={ui.className("inventory-dlv-313", "pill active")}
                          data-native-key="inventory-dlv-313"
                        >
                          {ui.text("inventory-dlv-314", "Delivered")}
                        </span>
                      </div>
                      <b data-native-key="inventory-dlv-315">
                        {ui.text("inventory-dlv-316", "KNR Constructions Ltd")}
                      </b>
                      <small data-native-key="inventory-dlv-317">
                        {ui.text(
                          "inventory-dlv-318",
                          "LB Nagar · 4 items · Trial / on approval · ₹4,55,680.00",
                        )}
                      </small>
                      <small data-native-key="inventory-dlv-319">
                        {ui.text("inventory-dlv-320", "Received by A. Sridhar Reddy · 20 Nov, 12:15")}
                      </small>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </main>
        </div>
        {ui.text("inventory-dlv-321", "\n")}
      </section>
    </div>
  );
}
