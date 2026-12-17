import AppNav from "./AppNav"

export default function AppSide({ ui }) {
  return (
    <aside className={ui.className("priority-3", "app-side")} data-native-key="priority-3">
      {ui.text("priority-4", "\n  ")}
      <a
        className={ui.className("priority-5", "brand")}
        href={"#overview"}
        title={"Back to the overview"}
        data-native-key="priority-5"
        onClick={(event) => ui.activate("priority-5", event)}
      >
        <span
          className={ui.className("priority-6", "brand-logo")}
          role={"img"}
          aria-label={"Clear Energy"}
          data-native-key="priority-6"
          onClick={(event) => ui.activate("priority-6", event)}
        ></span>
      </a>
      {ui.text("priority-7", "\n  ")}
      <AppNav ui={ui} />
      {ui.text("priority-136", "\n  ")}
      <div
        className={ui.className("priority-137", "side-foot v5me")}
        role={"button"}
        tabIndex={"0"}
        aria-haspopup={"menu"}
        title={"Account · profile, help, sign out"}
        data-native-key="priority-137"
        onClick={(event) => ui.account(event)}
      >
        <div className={ui.className("priority-138", "avatar")} data-native-key="priority-138">
          {ui.identity("initials")}
        </div>
        <div data-native-key="priority-140">
          <div className={ui.className("priority-141", "ws-name")} data-native-key="priority-141">
            {ui.identity("name")}
          </div>
          <div className={ui.className("priority-143", "ws-meta")} data-native-key="priority-143">
            {ui.identity("meta")}
          </div>
        </div>
      </div>
      {ui.text("priority-145", "\n")}
    </aside>
  )
}
