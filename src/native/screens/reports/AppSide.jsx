import AppNav from "./AppNav"

export default function AppSide({ ui }) {
  return (
    <aside className={ui.className("reports-3", "app-side")} data-native-key="reports-3">
      {ui.text("reports-4", "\n  ")}
      <a
        className={ui.className("reports-5", "brand")}
        href={"#overview"}
        title={"Back to the overview"}
        data-native-key="reports-5"
        onClick={(event) => ui.activate("reports-5", event)}
      >
        <span
          className={ui.className("reports-6", "brand-logo")}
          role={"img"}
          aria-label={"Clear Energy"}
          data-native-key="reports-6"
          onClick={(event) => ui.activate("reports-6", event)}
        ></span>
      </a>
      {ui.text("reports-7", "\n  ")}
      <AppNav ui={ui} />
      {ui.text("reports-136", "\n  ")}
      <div
        className={ui.className("reports-137", "side-foot v5me")}
        role={"button"}
        tabIndex={"0"}
        aria-haspopup={"menu"}
        title={"Account · profile, help, sign out"}
        data-native-key="reports-137"
        onClick={(event) => ui.account(event)}
      >
        <div className={ui.className("reports-138", "avatar")} data-native-key="reports-138">
          {ui.identity("initials")}
        </div>
        <div data-native-key="reports-140">
          <div className={ui.className("reports-141", "ws-name")} data-native-key="reports-141">
            {ui.identity("name")}
          </div>
          <div className={ui.className("reports-143", "ws-meta")} data-native-key="reports-143">
            {ui.identity("meta")}
          </div>
        </div>
      </div>
      {ui.text("reports-145", "\n")}
    </aside>
  )
}
