import Content from "./Content"

export default function AppMain({ ui }) {
  return (
    <main className={ui.className("inventory-147", "app-main")} data-native-key="inventory-147">
      <div className={ui.className("inventory-148", "topbar")} data-native-key="inventory-148">
        <div data-native-key="inventory-149">
          <div className={ui.className("inventory-150", "crumb")} data-native-key="inventory-150">
            <a
              href={"#today"}
              className={ui.className("inventory-151", "v7cl")}
              data-native-key="inventory-151"
              onClick={(event) => ui.activate("inventory-151", event)}
            >
              {ui.text("inventory-152", "Workspace")}
            </a>
            {ui.text("inventory-153", " ")}
            <i className={ui.className("inventory-154", "v7cs")} data-native-key="inventory-154">
              {ui.text("inventory-155", "›")}
            </i>
            {ui.text("inventory-156", " ")}
            <b data-native-key="inventory-157">{ui.text("inventory-158", "Inventory")}</b>
          </div>
          <h1 data-native-key="inventory-159">{ui.heading("inventory-160", "Inventory")}</h1>
        </div>
        <div
          className={ui.className("inventory-161", "cmdk")}
          role={"button"}
          tabIndex={"0"}
          title={"Search · ⌘K"}
          data-native-key="inventory-161"
          onClick={(event) => ui.activate("inventory-161", event)}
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
            data-native-key="inventory-162"
          >
            <circle cx={"11"} cy={"11"} r={"7"} data-native-key="inventory-163"></circle>
            <path d={"M20 20l-3.5-3.5"} data-native-key="inventory-164"></path>
          </svg>
          {ui.text("inventory-165", " Search leads, tasks, vendors… ")}
          <kbd data-native-key="inventory-166">{ui.text("inventory-167", "⌘K")}</kbd>
        </div>
      </div>
      <Content ui={ui} />
    </main>
  )
}
