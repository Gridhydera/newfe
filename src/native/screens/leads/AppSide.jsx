import AppNav from "./AppNav"

export default function AppSide({ ui }) {
  return (
    <aside className={ui.className("leads-4", "app-side")} data-native-key="leads-4">
      {ui.text("leads-5", "\n  ")}
      <a
        className={ui.className("leads-6", "brand")}
        href={"#overview"}
        title={"Back to the overview"}
        data-native-key="leads-6"
        onClick={(event) => ui.activate("leads-6", event)}
      >
        <span
          className={ui.className("leads-7", "brand-logo")}
          role={"img"}
          aria-label={"Clear Energy"}
          data-native-key="leads-7"
          onClick={(event) => ui.activate("leads-7", event)}
        ></span>
      </a>
      {ui.text("leads-8", "\n  ")}
      <AppNav ui={ui} />
      {ui.text("leads-137", "\n  ")}
      <div
        className={ui.className("leads-138", "side-foot v5me")}
        role={"button"}
        tabIndex={"0"}
        aria-haspopup={"menu"}
        title={"Account · profile, help, sign out"}
        data-native-key="leads-138"
        onClick={(event) => ui.account(event)}
      >
        <div className={ui.className("leads-139", "avatar")} data-native-key="leads-139">
          {ui.identity("initials")}
        </div>
        <div data-native-key="leads-141">
          <div className={ui.className("leads-142", "ws-name")} data-native-key="leads-142">
            {ui.identity("name")}
          </div>
          <div className={ui.className("leads-144", "ws-meta")} data-native-key="leads-144">
            {ui.identity("meta")}
          </div>
        </div>
      </div>
      {ui.text("leads-146", "\n")}
    </aside>
  )
}
