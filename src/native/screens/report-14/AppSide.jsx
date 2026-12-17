import AppNav from "./AppNav"

export default function AppSide({ ui }) {
  return (
    <aside className={ui.className("report-14-3", "app-side")} data-native-key="report-14-3">
      {ui.text("report-14-4", "\n  ")}
      <a
        className={ui.className("report-14-5", "brand")}
        href={"#overview"}
        title={"Back to the overview"}
        data-native-key="report-14-5"
        onClick={(event) => ui.activate("report-14-5", event)}
      >
        <span
          className={ui.className("report-14-6", "brand-logo")}
          role={"img"}
          aria-label={"Clear Energy"}
          data-native-key="report-14-6"
          onClick={(event) => ui.activate("report-14-6", event)}
        ></span>
      </a>
      {ui.text("report-14-7", "\n  ")}
      <AppNav ui={ui} />
      {ui.text("report-14-136", "\n  ")}
      <div
        className={ui.className("report-14-137", "side-foot v5me")}
        role={"button"}
        tabIndex={"0"}
        aria-haspopup={"menu"}
        title={"Account · profile, help, sign out"}
        data-native-key="report-14-137"
        onClick={(event) => ui.account(event)}
      >
        <div className={ui.className("report-14-138", "avatar")} data-native-key="report-14-138">
          {ui.identity("initials")}
        </div>
        <div data-native-key="report-14-140">
          <div className={ui.className("report-14-141", "ws-name")} data-native-key="report-14-141">
            {ui.identity("name")}
          </div>
          <div className={ui.className("report-14-143", "ws-meta")} data-native-key="report-14-143">
            {ui.identity("meta")}
          </div>
        </div>
      </div>
      {ui.text("report-14-145", "\n")}
    </aside>
  )
}
