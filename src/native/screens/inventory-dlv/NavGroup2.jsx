export default function NavGroup2({ ui }) {
  return (
    <div className={ui.className("inventory-dlv-89", "nav-group")} data-native-key="inventory-dlv-89">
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
          <ellipse cx={"12"} cy={"5"} rx={"8"} ry={"3"} data-native-key="inventory-dlv-98"></ellipse>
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
          <path d={"M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"} data-native-key="inventory-dlv-105"></path>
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
            d={"M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1 7 17M17 7l2.1-2.1"}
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
          <path d={"M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14M10 11v6M14 11v6"} data-native-key="inventory-dlv-132"></path>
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
  )
}
