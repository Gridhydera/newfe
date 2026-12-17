export default function AppSide({ ui }) {
  return (
    <aside
      className={ui.className("proposal-prices-3", "app-side")}
      aria-label={"Grid"}
      data-native-key="proposal-prices-3"
    >
      {ui.text("proposal-prices-4", "\n    ")}
      <span className={ui.className("proposal-prices-5", "brand")} data-native-key="proposal-prices-5">
        <span
          className={ui.className("proposal-prices-6", "brand-logo")}
          role={"img"}
          aria-label={"Clear Energy"}
          data-native-key="proposal-prices-6"
          onClick={(event) => ui.activate("proposal-prices-6", event)}
        ></span>
      </span>
      {ui.text("proposal-prices-7", "\n    ")}
      <nav
        className={ui.className("proposal-prices-8", "app-nav")}
        aria-label={"Proposal builder"}
        data-native-key="proposal-prices-8"
      >
        {ui.text("proposal-prices-9", "\n      ")}
        <div className={ui.className("proposal-prices-10", "nav-group")} data-native-key="proposal-prices-10">
          <h6 data-native-key="proposal-prices-11">{ui.text("proposal-prices-12", "Proposals")}</h6>
          {ui.text("proposal-prices-13", "\n        ")}
          <button
            className={ui.className("proposal-prices-14", "nav-item")}
            type={"button"}
            data-tab={"new"}
            aria-selected={"false"}
            data-native-key="proposal-prices-14"
            onClick={(event) => ui.activate("proposal-prices-14", event)}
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
              data-native-key="proposal-prices-15"
            >
              <path d={"M6 2h8l6 6v14H6z"} data-native-key="proposal-prices-16"></path>
              <path d={"M14 2v6h6M9 13h6M9 17h6"} data-native-key="proposal-prices-17"></path>
            </svg>
            {ui.text("proposal-prices-18", "New proposal")}
          </button>
          {ui.text("proposal-prices-19", "\n        ")}
          <button
            className={ui.className("proposal-prices-20", "nav-item")}
            type={"button"}
            data-tab={"saved"}
            aria-selected={"false"}
            data-native-key="proposal-prices-20"
            onClick={(event) => ui.activate("proposal-prices-20", event)}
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
              data-native-key="proposal-prices-21"
            >
              <path d={"M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"} data-native-key="proposal-prices-22"></path>
            </svg>
            {ui.text("proposal-prices-23", "Saved proposals")}
            <span
              className={ui.className("proposal-prices-24", "cnt")}
              data-saved-count={""}
              data-native-key="proposal-prices-24"
              onClick={(event) => ui.activate("proposal-prices-24", event)}
            >
              {ui.text("proposal-prices-25", "0")}
            </span>
          </button>
          {ui.text("proposal-prices-26", "\n      ")}
        </div>
        {ui.text("proposal-prices-27", "\n      ")}
        <div className={ui.className("proposal-prices-28", "nav-group")} data-native-key="proposal-prices-28">
          <h6 data-native-key="proposal-prices-29">{ui.text("proposal-prices-30", "Admin")}</h6>
          {ui.text("proposal-prices-31", "\n        ")}
          <button
            className={ui.className("proposal-prices-32", "nav-item")}
            type={"button"}
            data-tab={"prices"}
            aria-selected={"true"}
            data-native-key="proposal-prices-32"
            onClick={(event) => ui.activate("proposal-prices-32", event)}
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
              data-native-key="proposal-prices-33"
            >
              <path d={"M3 3v18h18M7 14l4-4 4 4 5-5"} data-native-key="proposal-prices-34"></path>
            </svg>
            {ui.text("proposal-prices-35", "Monthly prices")}
          </button>
          {ui.text("proposal-prices-36", "\n      ")}
        </div>
        {ui.text("proposal-prices-37", "\n    ")}
      </nav>
      {ui.text("proposal-prices-38", "\n    ")}
      <div className={ui.className("proposal-prices-39", "side-foot")} data-native-key="proposal-prices-39">
        {ui.text("proposal-prices-40", "Clear Energy · Proposal builder")}
      </div>
      {ui.text("proposal-prices-41", "\n  ")}
    </aside>
  )
}
