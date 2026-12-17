export default function AppSide({ ui }) {
  return (
    <aside className={ui.className("proposal-3", "app-side")} aria-label={"Grid"} data-native-key="proposal-3">
      {ui.text("proposal-4", "\n    ")}
      <span className={ui.className("proposal-5", "brand")} data-native-key="proposal-5">
        <span
          className={ui.className("proposal-6", "brand-logo")}
          role={"img"}
          aria-label={"Clear Energy"}
          data-native-key="proposal-6"
          onClick={(event) => ui.activate("proposal-6", event)}
        ></span>
      </span>
      {ui.text("proposal-7", "\n    ")}
      <nav
        className={ui.className("proposal-8", "app-nav")}
        aria-label={"Proposal builder"}
        data-native-key="proposal-8"
      >
        {ui.text("proposal-9", "\n      ")}
        <div className={ui.className("proposal-10", "nav-group")} data-native-key="proposal-10">
          <h6 data-native-key="proposal-11">{ui.text("proposal-12", "Proposals")}</h6>
          {ui.text("proposal-13", "\n        ")}
          <button
            className={ui.className("proposal-14", "nav-item")}
            type={"button"}
            data-tab={"new"}
            aria-selected={"true"}
            data-native-key="proposal-14"
            onClick={(event) => ui.activate("proposal-14", event)}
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
              data-native-key="proposal-15"
            >
              <path d={"M6 2h8l6 6v14H6z"} data-native-key="proposal-16"></path>
              <path d={"M14 2v6h6M9 13h6M9 17h6"} data-native-key="proposal-17"></path>
            </svg>
            {ui.text("proposal-18", "New proposal")}
          </button>
          {ui.text("proposal-19", "\n        ")}
          <button
            className={ui.className("proposal-20", "nav-item")}
            type={"button"}
            data-tab={"saved"}
            aria-selected={"false"}
            data-native-key="proposal-20"
            onClick={(event) => ui.activate("proposal-20", event)}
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
              data-native-key="proposal-21"
            >
              <path d={"M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"} data-native-key="proposal-22"></path>
            </svg>
            {ui.text("proposal-23", "Saved proposals")}
            <span
              className={ui.className("proposal-24", "cnt")}
              data-saved-count={""}
              data-native-key="proposal-24"
              onClick={(event) => ui.activate("proposal-24", event)}
            >
              {ui.text("proposal-25", "0")}
            </span>
          </button>
          {ui.text("proposal-26", "\n      ")}
        </div>
        {ui.text("proposal-27", "\n      ")}
        <div className={ui.className("proposal-28", "nav-group")} data-native-key="proposal-28">
          <h6 data-native-key="proposal-29">{ui.text("proposal-30", "Admin")}</h6>
          {ui.text("proposal-31", "\n        ")}
          <button
            className={ui.className("proposal-32", "nav-item")}
            type={"button"}
            data-tab={"prices"}
            aria-selected={"false"}
            data-native-key="proposal-32"
            onClick={(event) => ui.activate("proposal-32", event)}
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
              data-native-key="proposal-33"
            >
              <path d={"M3 3v18h18M7 14l4-4 4 4 5-5"} data-native-key="proposal-34"></path>
            </svg>
            {ui.text("proposal-35", "Monthly prices")}
          </button>
          {ui.text("proposal-36", "\n      ")}
        </div>
        {ui.text("proposal-37", "\n    ")}
      </nav>
      {ui.text("proposal-38", "\n    ")}
      <div className={ui.className("proposal-39", "side-foot")} data-native-key="proposal-39">
        {ui.text("proposal-40", "Clear Energy · Proposal builder")}
      </div>
      {ui.text("proposal-41", "\n  ")}
    </aside>
  )
}
