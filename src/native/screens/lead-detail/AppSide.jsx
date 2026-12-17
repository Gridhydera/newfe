import AppNav from "./AppNav"

export default function AppSide({ ui }) {
  return (
    <aside className={ui.className("lead-detail-4", "app-side")} data-native-key="lead-detail-4">
      {ui.text("lead-detail-5", "\n  ")}
      <a
        className={ui.className("lead-detail-6", "brand")}
        href={"#overview"}
        title={"Back to the overview"}
        data-native-key="lead-detail-6"
        onClick={(event) => ui.activate("lead-detail-6", event)}
      >
        <span
          className={ui.className("lead-detail-7", "brand-logo")}
          role={"img"}
          aria-label={"Clear Energy"}
          data-native-key="lead-detail-7"
          onClick={(event) => ui.activate("lead-detail-7", event)}
        ></span>
      </a>
      {ui.text("lead-detail-8", "\n  ")}
      <AppNav ui={ui} />
      {ui.text("lead-detail-137", "\n  ")}
      <div
        className={ui.className("lead-detail-138", "side-foot v5me")}
        role={"button"}
        tabIndex={"0"}
        aria-haspopup={"menu"}
        title={"Account · profile, help, sign out"}
        data-native-key="lead-detail-138"
        onClick={(event) => ui.account(event)}
      >
        <div className={ui.className("lead-detail-139", "avatar")} data-native-key="lead-detail-139">
          {ui.identity("initials")}
        </div>
        <div data-native-key="lead-detail-141">
          <div className={ui.className("lead-detail-142", "ws-name")} data-native-key="lead-detail-142">
            {ui.identity("name")}
          </div>
          <div className={ui.className("lead-detail-144", "ws-meta")} data-native-key="lead-detail-144">
            {ui.identity("meta")}
          </div>
        </div>
      </div>
      {ui.text("lead-detail-146", "\n")}
    </aside>
  )
}
