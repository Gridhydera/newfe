import AppNav from "./AppNav"

export default function AppSide({ ui }) {
  return (
    <aside className={ui.className("compare-3", "app-side")} data-native-key="compare-3">
      {ui.text("compare-4", "\n  ")}
      <a
        className={ui.className("compare-5", "brand")}
        href={"#overview"}
        title={"Back to the overview"}
        data-native-key="compare-5"
        onClick={(event) => ui.activate("compare-5", event)}
      >
        <span
          className={ui.className("compare-6", "brand-logo")}
          role={"img"}
          aria-label={"Clear Energy"}
          data-native-key="compare-6"
          onClick={(event) => ui.activate("compare-6", event)}
        ></span>
      </a>
      {ui.text("compare-7", "\n  ")}
      <AppNav ui={ui} />
      {ui.text("compare-136", "\n  ")}
      <div
        className={ui.className("compare-137", "side-foot v5me")}
        role={"button"}
        tabIndex={"0"}
        aria-haspopup={"menu"}
        title={"Account · profile, help, sign out"}
        data-native-key="compare-137"
        onClick={(event) => ui.account(event)}
      >
        <div className={ui.className("compare-138", "avatar")} data-native-key="compare-138">
          {ui.identity("initials")}
        </div>
        <div data-native-key="compare-140">
          <div className={ui.className("compare-141", "ws-name")} data-native-key="compare-141">
            {ui.identity("name")}
          </div>
          <div className={ui.className("compare-143", "ws-meta")} data-native-key="compare-143">
            {ui.identity("meta")}
          </div>
        </div>
      </div>
      {ui.text("compare-145", "\n")}
    </aside>
  )
}
