import AppNav from "./AppNav"

export default function AppSide({ ui }) {
  return (
    <aside className={ui.className("inventory-mv-4", "app-side")} data-native-key="inventory-mv-4">
      {ui.text("inventory-mv-5", "\n  ")}
      <a
        className={ui.className("inventory-mv-6", "brand")}
        href={"#overview"}
        title={"Back to the overview"}
        data-native-key="inventory-mv-6"
        onClick={(event) => ui.activate("inventory-mv-6", event)}
      >
        <span
          className={ui.className("inventory-mv-7", "brand-logo")}
          role={"img"}
          aria-label={"Clear Energy"}
          data-native-key="inventory-mv-7"
          onClick={(event) => ui.activate("inventory-mv-7", event)}
        ></span>
      </a>
      {ui.text("inventory-mv-8", "\n  ")}
      <AppNav ui={ui} />
      {ui.text("inventory-mv-137", "\n  ")}
      <div
        className={ui.className("inventory-mv-138", "side-foot v5me")}
        role={"button"}
        tabIndex={"0"}
        aria-haspopup={"menu"}
        title={"Account · profile, help, sign out"}
        data-native-key="inventory-mv-138"
        onClick={(event) => ui.account(event)}
      >
        <div className={ui.className("inventory-mv-139", "avatar")} data-native-key="inventory-mv-139">
          {ui.identity("initials")}
        </div>
        <div data-native-key="inventory-mv-141">
          <div className={ui.className("inventory-mv-142", "ws-name")} data-native-key="inventory-mv-142">
            {ui.identity("name")}
          </div>
          <div className={ui.className("inventory-mv-144", "ws-meta")} data-native-key="inventory-mv-144">
            {ui.identity("meta")}
          </div>
        </div>
      </div>
      {ui.text("inventory-mv-146", "\n")}
    </aside>
  )
}
