import Content from "./Content"

export default function AppMain({ ui }) {
  return (
    <div className={ui.className("items-146", "app-main")} data-native-key="items-146">
      <div className={ui.className("items-147", "topbar")} data-native-key="items-147">
        <div data-native-key="items-148">
          <div className={ui.className("items-149", "crumb")} data-native-key="items-149">
            <a
              href={"#today"}
              className={ui.className("items-150", "v7cl")}
              data-native-key="items-150"
              onClick={(event) => ui.activate("items-150", event)}
            >
              {ui.text("items-151", "Workspace")}
            </a>
            {ui.text("items-152", " ")}
            <i className={ui.className("items-153", "v7cs")} data-native-key="items-153">
              {ui.text("items-154", "›")}
            </i>
            {ui.text("items-155", " ")}
            <a
              href={"#vendors"}
              className={ui.className("items-156", "v7cl")}
              data-native-key="items-156"
              onClick={(event) => ui.activate("items-156", event)}
            >
              {ui.text("items-157", "Vendors")}
            </a>
            {ui.text("items-158", " ")}
            <i className={ui.className("items-159", "v7cs")} data-native-key="items-159">
              {ui.text("items-160", "›")}
            </i>
            {ui.text("items-161", " ")}
            <b data-native-key="items-162">{ui.text("items-163", "Items")}</b>
          </div>
          <h1 data-native-key="items-164">{ui.heading("items-165", "Items")}</h1>
        </div>
        <span
          className={ui.className("items-166", "badge cr")}
          style={{ marginLeft: "12px" }}
          data-native-key="items-166"
        >
          {ui.text("items-167", "Synced from Zoho Books")}
        </span>
        <div
          className={ui.className("items-168", "cmdk")}
          role={"button"}
          tabIndex={"0"}
          title={"Search · ⌘K"}
          data-native-key="items-168"
          onClick={(event) => ui.activate("items-168", event)}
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
            data-native-key="items-169"
          >
            <circle cx={"11"} cy={"11"} r={"7"} data-native-key="items-170"></circle>
            <path d={"M20 20l-3.5-3.5"} data-native-key="items-171"></path>
          </svg>
          {ui.text("items-172", " Search leads, tasks, vendors… ")}
          <kbd data-native-key="items-173">{ui.text("items-174", "⌘K")}</kbd>
        </div>
      </div>
      {ui.text("items-175", "\n")}
      <Content ui={ui} />
    </div>
  )
}
