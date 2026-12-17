import AppNav from "./AppNav"

export default function AppSide({ ui }) {
  return (
    <aside className={ui.className("report-15-3", "app-side")} data-native-key="report-15-3">
      {ui.text("report-15-4", "\n  ")}
      <a
        className={ui.className("report-15-5", "brand")}
        href={"#overview"}
        title={"Back to the overview"}
        data-native-key="report-15-5"
        onClick={(event) => ui.activate("report-15-5", event)}
      >
        <span
          className={ui.className("report-15-6", "brand-logo")}
          role={"img"}
          aria-label={"Clear Energy"}
          data-native-key="report-15-6"
          onClick={(event) => ui.activate("report-15-6", event)}
        ></span>
      </a>
      {ui.text("report-15-7", "\n  ")}
      <AppNav ui={ui} />
      {ui.text("report-15-136", "\n  ")}
      <div
        className={ui.className("report-15-137", "side-foot v5me")}
        role={"button"}
        tabIndex={"0"}
        aria-haspopup={"menu"}
        title={"Account · profile, help, sign out"}
        data-native-key="report-15-137"
        onClick={(event) => ui.account(event)}
      >
        <div className={ui.className("report-15-138", "avatar")} data-native-key="report-15-138">
          {ui.identity("initials")}
        </div>
        <div data-native-key="report-15-140">
          <div className={ui.className("report-15-141", "ws-name")} data-native-key="report-15-141">
            {ui.identity("name")}
          </div>
          <div className={ui.className("report-15-143", "ws-meta")} data-native-key="report-15-143">
            {ui.identity("meta")}
          </div>
        </div>
      </div>
      {ui.text("report-15-145", "\n")}
    </aside>
  )
}
