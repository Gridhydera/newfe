import AppNav from "./AppNav"

export default function AppSide({ ui }) {
  return (
    <aside className={ui.className("vendor-form-3", "app-side")} data-native-key="vendor-form-3">
      {ui.text("vendor-form-4", "\n  ")}
      <a
        className={ui.className("vendor-form-5", "brand")}
        href={"#overview"}
        title={"Back to the overview"}
        data-native-key="vendor-form-5"
        onClick={(event) => ui.activate("vendor-form-5", event)}
      >
        <span
          className={ui.className("vendor-form-6", "brand-logo")}
          role={"img"}
          aria-label={"Clear Energy"}
          data-native-key="vendor-form-6"
          onClick={(event) => ui.activate("vendor-form-6", event)}
        ></span>
      </a>
      {ui.text("vendor-form-7", "\n  ")}
      <AppNav ui={ui} />
      {ui.text("vendor-form-136", "\n  ")}
      <div
        className={ui.className("vendor-form-137", "side-foot v5me")}
        role={"button"}
        tabIndex={"0"}
        aria-haspopup={"menu"}
        title={"Account · profile, help, sign out"}
        data-native-key="vendor-form-137"
        onClick={(event) => ui.account(event)}
      >
        <div className={ui.className("vendor-form-138", "avatar")} data-native-key="vendor-form-138">
          {ui.identity("initials")}
        </div>
        <div data-native-key="vendor-form-140">
          <div className={ui.className("vendor-form-141", "ws-name")} data-native-key="vendor-form-141">
            {ui.identity("name")}
          </div>
          <div className={ui.className("vendor-form-143", "ws-meta")} data-native-key="vendor-form-143">
            {ui.identity("meta")}
          </div>
        </div>
      </div>
      {ui.text("vendor-form-145", "\n")}
    </aside>
  )
}
