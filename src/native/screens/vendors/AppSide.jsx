import AppNav from "./AppNav"

export default function AppSide({ ui }) {
  return (
    <aside className={ui.className("vendors-3", "app-side")} data-native-key="vendors-3">
      {ui.text("vendors-4", "\n  ")}
      <a
        className={ui.className("vendors-5", "brand")}
        href={"#overview"}
        title={"Back to the overview"}
        data-native-key="vendors-5"
        onClick={(event) => ui.activate("vendors-5", event)}
      >
        <span
          className={ui.className("vendors-6", "brand-logo")}
          role={"img"}
          aria-label={"Clear Energy"}
          data-native-key="vendors-6"
          onClick={(event) => ui.activate("vendors-6", event)}
        ></span>
      </a>
      {ui.text("vendors-7", "\n  ")}
      <AppNav ui={ui} />
      {ui.text("vendors-136", "\n  ")}
      <div
        className={ui.className("vendors-137", "side-foot v5me")}
        role={"button"}
        tabIndex={"0"}
        aria-haspopup={"menu"}
        title={"Account · profile, help, sign out"}
        data-native-key="vendors-137"
        onClick={(event) => ui.account(event)}
      >
        <div className={ui.className("vendors-138", "avatar")} data-native-key="vendors-138">
          {ui.identity("initials")}
        </div>
        <div data-native-key="vendors-140">
          <div className={ui.className("vendors-141", "ws-name")} data-native-key="vendors-141">
            {ui.identity("name")}
          </div>
          <div className={ui.className("vendors-143", "ws-meta")} data-native-key="vendors-143">
            {ui.identity("meta")}
          </div>
        </div>
      </div>
      {ui.text("vendors-145", "\n")}
    </aside>
  )
}
