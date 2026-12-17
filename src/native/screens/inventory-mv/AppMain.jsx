import Content from "./Content"

export default function AppMain({ ui }) {
  return (
    <main className={ui.className("inventory-mv-147", "app-main")} data-native-key="inventory-mv-147">
      <div className={ui.className("inventory-mv-148", "topbar")} data-native-key="inventory-mv-148">
        <div data-native-key="inventory-mv-149">
          <div className={ui.className("inventory-mv-150", "crumb")} data-native-key="inventory-mv-150">
            <a
              href={"#today"}
              className={ui.className("inventory-mv-151", "v7cl")}
              data-native-key="inventory-mv-151"
              onClick={(event) => ui.activate("inventory-mv-151", event)}
            >
              {ui.text("inventory-mv-152", "Workspace")}
            </a>
            {ui.text("inventory-mv-153", " ")}
            <i className={ui.className("inventory-mv-154", "v7cs")} data-native-key="inventory-mv-154">
              {ui.text("inventory-mv-155", "›")}
            </i>
            {ui.text("inventory-mv-156", " ")}
            <b data-native-key="inventory-mv-157">{ui.text("inventory-mv-158", "Inventory")}</b>
          </div>
          <h1 data-native-key="inventory-mv-159">{ui.heading("inventory-mv-160", "Inventory")}</h1>
        </div>
        <div
          className={ui.className("inventory-mv-161", "cmdk")}
          role={"button"}
          tabIndex={"0"}
          title={"Search · ⌘K"}
          data-native-key="inventory-mv-161"
          onClick={(event) => ui.activate("inventory-mv-161", event)}
        >
          <svg
            width={"16"}
            height={"16"}
            viewBox={"0 0 24 24"}
            fill={"none"}
            stroke={"currentColor"}
            strokeWidth={"1.8"}
            strokeLinecap={"round"}
            strokeLinejoin={"round"}
            data-native-key="inventory-mv-162"
          >
            <circle cx={"11"} cy={"11"} r={"7"} data-native-key="inventory-mv-163"></circle>
            <path d={"M20 20l-3.5-3.5"} data-native-key="inventory-mv-164"></path>
          </svg>
          {ui.text("inventory-mv-165", " Search leads, tasks, vendors… ")}
          <kbd data-native-key="inventory-mv-166">{ui.text("inventory-mv-167", "⌘K")}</kbd>
        </div>
      </div>
      <Content ui={ui} />
    </main>
  )
}
