import AppNav from "./AppNav"

export default function AppSide({ ui }) {
  return (
    <aside className={ui.className("vendor-page-3", "app-side")} data-native-key="vendor-page-3">
      {ui.text("vendor-page-4", "\n  ")}
      <a
        className={ui.className("vendor-page-5", "brand")}
        href={"#overview"}
        title={"Back to the overview"}
        data-native-key="vendor-page-5"
        onClick={(event) => ui.activate("vendor-page-5", event)}
      >
        <span
          className={ui.className("vendor-page-6", "brand-logo")}
          role={"img"}
          aria-label={"Clear Energy"}
          data-native-key="vendor-page-6"
          onClick={(event) => ui.activate("vendor-page-6", event)}
        ></span>
      </a>
      {ui.text("vendor-page-7", "\n  ")}
      <AppNav ui={ui} />
      {ui.text("vendor-page-136", "\n  ")}
      <div
        className={ui.className("vendor-page-137", "side-foot v5me")}
        role={"button"}
        tabIndex={"0"}
        aria-haspopup={"menu"}
        title={"Account · profile, help, sign out"}
        data-native-key="vendor-page-137"
        onClick={(event) => ui.account(event)}
      >
        <div className={ui.className("vendor-page-138", "avatar")} data-native-key="vendor-page-138">
          {ui.identity("initials")}
        </div>
        <div data-native-key="vendor-page-140">
          <div className={ui.className("vendor-page-141", "ws-name")} data-native-key="vendor-page-141">
            {ui.identity("name")}
          </div>
          <div className={ui.className("vendor-page-143", "ws-meta")} data-native-key="vendor-page-143">
            {ui.identity("meta")}
          </div>
        </div>
      </div>
      {ui.text("vendor-page-145", "\n")}
    </aside>
  )
}
