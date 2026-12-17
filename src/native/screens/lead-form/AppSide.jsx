import AppNav from "./AppNav"

export default function AppSide({ ui }) {
  return (
    <aside className={ui.className("lead-form-4", "app-side")} data-native-key="lead-form-4">
      {ui.text("lead-form-5", "\n  ")}
      <a
        className={ui.className("lead-form-6", "brand")}
        href={"#overview"}
        title={"Back to the overview"}
        data-native-key="lead-form-6"
        onClick={(event) => ui.activate("lead-form-6", event)}
      >
        <span
          className={ui.className("lead-form-7", "brand-logo")}
          role={"img"}
          aria-label={"Clear Energy"}
          data-native-key="lead-form-7"
          onClick={(event) => ui.activate("lead-form-7", event)}
        ></span>
      </a>
      {ui.text("lead-form-8", "\n  ")}
      <AppNav ui={ui} />
      {ui.text("lead-form-137", "\n  ")}
      <div
        className={ui.className("lead-form-138", "side-foot v5me")}
        role={"button"}
        tabIndex={"0"}
        aria-haspopup={"menu"}
        title={"Account · profile, help, sign out"}
        data-native-key="lead-form-138"
        onClick={(event) => ui.account(event)}
      >
        <div className={ui.className("lead-form-139", "avatar")} data-native-key="lead-form-139">
          {ui.identity("initials")}
        </div>
        <div data-native-key="lead-form-141">
          <div className={ui.className("lead-form-142", "ws-name")} data-native-key="lead-form-142">
            {ui.identity("name")}
          </div>
          <div className={ui.className("lead-form-144", "ws-meta")} data-native-key="lead-form-144">
            {ui.identity("meta")}
          </div>
        </div>
      </div>
      {ui.text("lead-form-146", "\n")}
    </aside>
  )
}
