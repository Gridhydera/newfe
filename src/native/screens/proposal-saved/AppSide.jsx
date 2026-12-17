export default function AppSide({ ui }) {
  return (
    <aside
      className={ui.className("proposal-saved-3", "app-side")}
      aria-label={"Grid"}
      data-native-key="proposal-saved-3"
    >
      {ui.text("proposal-saved-4", "\n    ")}
      <span className={ui.className("proposal-saved-5", "brand")} data-native-key="proposal-saved-5">
        <span
          className={ui.className("proposal-saved-6", "brand-logo")}
          role={"img"}
          aria-label={"Clear Energy"}
          data-native-key="proposal-saved-6"
          onClick={(event) => ui.activate("proposal-saved-6", event)}
        ></span>
      </span>
      {ui.text("proposal-saved-7", "\n    ")}
      <nav
        className={ui.className("proposal-saved-8", "app-nav")}
        aria-label={"Proposal builder"}
        data-native-key="proposal-saved-8"
      >
        {ui.text("proposal-saved-9", "\n      ")}
        <div className={ui.className("proposal-saved-10", "nav-group")} data-native-key="proposal-saved-10">
          <h6 data-native-key="proposal-saved-11">{ui.text("proposal-saved-12", "Proposals")}</h6>
          {ui.text("proposal-saved-13", "\n        ")}
          <button
            className={ui.className("proposal-saved-14", "nav-item")}
            type={"button"}
            data-tab={"new"}
            aria-selected={"false"}
            data-native-key="proposal-saved-14"
            onClick={(event) => ui.activate("proposal-saved-14", event)}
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
              data-native-key="proposal-saved-15"
            >
              <path d={"M6 2h8l6 6v14H6z"} data-native-key="proposal-saved-16"></path>
              <path d={"M14 2v6h6M9 13h6M9 17h6"} data-native-key="proposal-saved-17"></path>
            </svg>
            {ui.text("proposal-saved-18", "New proposal")}
          </button>
          {ui.text("proposal-saved-19", "\n        ")}
          <button
            className={ui.className("proposal-saved-20", "nav-item")}
            type={"button"}
            data-tab={"saved"}
            aria-selected={"true"}
            data-native-key="proposal-saved-20"
            onClick={(event) => ui.activate("proposal-saved-20", event)}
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
              data-native-key="proposal-saved-21"
            >
              <path d={"M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"} data-native-key="proposal-saved-22"></path>
            </svg>
            {ui.text("proposal-saved-23", "Saved proposals")}
            <span
              className={ui.className("proposal-saved-24", "cnt")}
              data-saved-count={""}
              data-native-key="proposal-saved-24"
              onClick={(event) => ui.activate("proposal-saved-24", event)}
            >
              {ui.text("proposal-saved-25", "0")}
            </span>
          </button>
          {ui.text("proposal-saved-26", "\n      ")}
        </div>
        {ui.text("proposal-saved-27", "\n      ")}
        <div className={ui.className("proposal-saved-28", "nav-group")} data-native-key="proposal-saved-28">
          <h6 data-native-key="proposal-saved-29">{ui.text("proposal-saved-30", "Admin")}</h6>
          {ui.text("proposal-saved-31", "\n        ")}
          <button
            className={ui.className("proposal-saved-32", "nav-item")}
            type={"button"}
            data-tab={"prices"}
            aria-selected={"false"}
            data-native-key="proposal-saved-32"
            onClick={(event) => ui.activate("proposal-saved-32", event)}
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
              data-native-key="proposal-saved-33"
            >
              <path d={"M3 3v18h18M7 14l4-4 4 4 5-5"} data-native-key="proposal-saved-34"></path>
            </svg>
            {ui.text("proposal-saved-35", "Monthly prices")}
          </button>
          {ui.text("proposal-saved-36", "\n      ")}
        </div>
        {ui.text("proposal-saved-37", "\n    ")}
      </nav>
      {ui.text("proposal-saved-38", "\n    ")}
      <div className={ui.className("proposal-saved-39", "side-foot")} data-native-key="proposal-saved-39">
        {ui.text("proposal-saved-40", "Clear Energy · Proposal builder")}
      </div>
      {ui.text("proposal-saved-41", "\n  ")}
    </aside>
  )
}
