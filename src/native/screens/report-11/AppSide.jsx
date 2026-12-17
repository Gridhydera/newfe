import AppNav from "./AppNav"

export default function AppSide({ ui }) {
  return (
    <aside className={ui.className("report-11-3", "app-side")} data-native-key="report-11-3">
      {ui.text("report-11-4", "\n  ")}
      <a
        className={ui.className("report-11-5", "brand")}
        href={"#overview"}
        title={"Back to the overview"}
        data-native-key="report-11-5"
        onClick={(event) => ui.activate("report-11-5", event)}
      >
        <span
          className={ui.className("report-11-6", "brand-logo")}
          role={"img"}
          aria-label={"Clear Energy"}
          data-native-key="report-11-6"
          onClick={(event) => ui.activate("report-11-6", event)}
        ></span>
      </a>
      {ui.text("report-11-7", "\n  ")}
      <AppNav ui={ui} />
      {ui.text("report-11-136", "\n  ")}
      <div
        className={ui.className("report-11-137", "side-foot v5me")}
        role={"button"}
        tabIndex={"0"}
        aria-haspopup={"menu"}
        title={"Account · profile, help, sign out"}
        data-native-key="report-11-137"
        onClick={(event) => ui.account(event)}
      >
        <div className={ui.className("report-11-138", "avatar")} data-native-key="report-11-138">
          {ui.identity("initials")}
        </div>
        <div data-native-key="report-11-140">
          <div className={ui.className("report-11-141", "ws-name")} data-native-key="report-11-141">
            {ui.identity("name")}
          </div>
          <div className={ui.className("report-11-143", "ws-meta")} data-native-key="report-11-143">
            {ui.identity("meta")}
          </div>
        </div>
      </div>
      {ui.text("report-11-145", "\n")}
    </aside>
  )
}
