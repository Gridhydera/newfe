import AppNav from "./AppNav"

export default function AppSide({ ui }) {
  return (
    <aside className={ui.className("inventory-4", "app-side")} data-native-key="inventory-4">
      {ui.text("inventory-5", "\n  ")}
      <a
        className={ui.className("inventory-6", "brand")}
        href={"#overview"}
        title={"Back to the overview"}
        data-native-key="inventory-6"
        onClick={(event) => ui.activate("inventory-6", event)}
      >
        <span
          className={ui.className("inventory-7", "brand-logo")}
          role={"img"}
          aria-label={"Clear Energy"}
          data-native-key="inventory-7"
          onClick={(event) => ui.activate("inventory-7", event)}
        ></span>
      </a>
      {ui.text("inventory-8", "\n  ")}
      <AppNav ui={ui} />
      {ui.text("inventory-137", "\n  ")}
      <div
        className={ui.className("inventory-138", "side-foot v5me")}
        role={"button"}
        tabIndex={"0"}
        aria-haspopup={"menu"}
        title={"Account · profile, help, sign out"}
        data-native-key="inventory-138"
        onClick={(event) => ui.account(event)}
      >
        <div className={ui.className("inventory-139", "avatar")} data-native-key="inventory-139">
          {ui.identity("initials")}
        </div>
        <div data-native-key="inventory-141">
          <div className={ui.className("inventory-142", "ws-name")} data-native-key="inventory-142">
            {ui.identity("name")}
          </div>
          <div className={ui.className("inventory-144", "ws-meta")} data-native-key="inventory-144">
            {ui.identity("meta")}
          </div>
        </div>
      </div>
      {ui.text("inventory-146", "\n")}
    </aside>
  )
}
