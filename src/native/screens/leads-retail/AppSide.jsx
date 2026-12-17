import AppNav from "./AppNav"

export default function AppSide({ ui }) {
  return (
    <aside className={ui.className("leads-retail-4", "app-side")} data-native-key="leads-retail-4">
      {ui.text("leads-retail-5", "\n  ")}
      <a
        className={ui.className("leads-retail-6", "brand")}
        href={"#overview"}
        title={"Back to the overview"}
        data-native-key="leads-retail-6"
        onClick={(event) => ui.activate("leads-retail-6", event)}
      >
        <span
          className={ui.className("leads-retail-7", "brand-logo")}
          role={"img"}
          aria-label={"Clear Energy"}
          data-native-key="leads-retail-7"
          onClick={(event) => ui.activate("leads-retail-7", event)}
        ></span>
      </a>
      {ui.text("leads-retail-8", "\n  ")}
      <AppNav ui={ui} />
      {ui.text("leads-retail-137", "\n  ")}
      <div
        className={ui.className("leads-retail-138", "side-foot v5me")}
        role={"button"}
        tabIndex={"0"}
        aria-haspopup={"menu"}
        title={"Account · profile, help, sign out"}
        data-native-key="leads-retail-138"
        onClick={(event) => ui.account(event)}
      >
        <div className={ui.className("leads-retail-139", "avatar")} data-native-key="leads-retail-139">
          {ui.identity("initials")}
        </div>
        <div data-native-key="leads-retail-141">
          <div className={ui.className("leads-retail-142", "ws-name")} data-native-key="leads-retail-142">
            {ui.identity("name")}
          </div>
          <div className={ui.className("leads-retail-144", "ws-meta")} data-native-key="leads-retail-144">
            {ui.identity("meta")}
          </div>
        </div>
      </div>
      {ui.text("leads-retail-146", "\n")}
    </aside>
  )
}
