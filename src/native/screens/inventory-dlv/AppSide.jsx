import AppNav from "./AppNav"

export default function AppSide({ ui }) {
  return (
    <aside className={ui.className("inventory-dlv-4", "app-side")} data-native-key="inventory-dlv-4">
      {ui.text("inventory-dlv-5", "\n  ")}
      <a
        className={ui.className("inventory-dlv-6", "brand")}
        href={"#overview"}
        title={"Back to the overview"}
        data-native-key="inventory-dlv-6"
        onClick={(event) => ui.activate("inventory-dlv-6", event)}
      >
        <span
          className={ui.className("inventory-dlv-7", "brand-logo")}
          role={"img"}
          aria-label={"Clear Energy"}
          data-native-key="inventory-dlv-7"
          onClick={(event) => ui.activate("inventory-dlv-7", event)}
        ></span>
      </a>
      {ui.text("inventory-dlv-8", "\n  ")}
      <AppNav ui={ui} />
      {ui.text("inventory-dlv-137", "\n  ")}
      <div
        className={ui.className("inventory-dlv-138", "side-foot v5me")}
        role={"button"}
        tabIndex={"0"}
        aria-haspopup={"menu"}
        title={"Account · profile, help, sign out"}
        data-native-key="inventory-dlv-138"
        onClick={(event) => ui.account(event)}
      >
        <div className={ui.className("inventory-dlv-139", "avatar")} data-native-key="inventory-dlv-139">
          {ui.identity("initials")}
        </div>
        <div data-native-key="inventory-dlv-141">
          <div className={ui.className("inventory-dlv-142", "ws-name")} data-native-key="inventory-dlv-142">
            {ui.identity("name")}
          </div>
          <div className={ui.className("inventory-dlv-144", "ws-meta")} data-native-key="inventory-dlv-144">
            {ui.identity("meta")}
          </div>
        </div>
      </div>
      {ui.text("inventory-dlv-146", "\n")}
    </aside>
  )
}
