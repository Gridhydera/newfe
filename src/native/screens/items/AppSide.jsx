import AppNav from "./AppNav"

export default function AppSide({ ui }) {
  return (
    <aside className={ui.className("items-3", "app-side")} data-native-key="items-3">
      {ui.text("items-4", "\n  ")}
      <a
        className={ui.className("items-5", "brand")}
        href={"#overview"}
        title={"Back to the overview"}
        data-native-key="items-5"
        onClick={(event) => ui.activate("items-5", event)}
      >
        <span
          className={ui.className("items-6", "brand-logo")}
          role={"img"}
          aria-label={"Clear Energy"}
          data-native-key="items-6"
          onClick={(event) => ui.activate("items-6", event)}
        ></span>
      </a>
      {ui.text("items-7", "\n  ")}
      <AppNav ui={ui} />
      {ui.text("items-136", "\n  ")}
      <div
        className={ui.className("items-137", "side-foot v5me")}
        role={"button"}
        tabIndex={"0"}
        aria-haspopup={"menu"}
        title={"Account · profile, help, sign out"}
        data-native-key="items-137"
        onClick={(event) => ui.account(event)}
      >
        <div className={ui.className("items-138", "avatar")} data-native-key="items-138">
          {ui.identity("initials")}
        </div>
        <div data-native-key="items-140">
          <div className={ui.className("items-141", "ws-name")} data-native-key="items-141">
            {ui.identity("name")}
          </div>
          <div className={ui.className("items-143", "ws-meta")} data-native-key="items-143">
            {ui.identity("meta")}
          </div>
        </div>
      </div>
      {ui.text("items-145", "\n")}
    </aside>
  )
}
