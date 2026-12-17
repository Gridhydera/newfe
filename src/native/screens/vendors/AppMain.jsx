import Content from "./Content"

export default function AppMain({ ui }) {
  return (
    <div className={ui.className("vendors-146", "app-main")} data-native-key="vendors-146">
      <div className={ui.className("vendors-147", "topbar")} data-native-key="vendors-147">
        <div data-native-key="vendors-148">
          <div className={ui.className("vendors-149", "crumb")} data-native-key="vendors-149">
            <a
              href={"#today"}
              className={ui.className("vendors-150", "v7cl")}
              data-native-key="vendors-150"
              onClick={(event) => ui.activate("vendors-150", event)}
            >
              {ui.text("vendors-151", "Workspace")}
            </a>
            {ui.text("vendors-152", " ")}
            <i className={ui.className("vendors-153", "v7cs")} data-native-key="vendors-153">
              {ui.text("vendors-154", "›")}
            </i>
            {ui.text("vendors-155", " ")}
            <b data-native-key="vendors-156">{ui.text("vendors-157", "Vendors")}</b>
          </div>
          <h1 data-native-key="vendors-158">{ui.heading("vendors-159", "Vendors")}</h1>
        </div>
        <span
          className={ui.className("vendors-160", "badge new")}
          style={{ marginLeft: "12px" }}
          data-native-key="vendors-160"
        >
          {ui.text("vendors-161", "New module · CR-14")}
        </span>
        <div
          className={ui.className("vendors-162", "cmdk")}
          role={"button"}
          tabIndex={"0"}
          title={"Search · ⌘K"}
          data-native-key="vendors-162"
          onClick={(event) => ui.activate("vendors-162", event)}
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
            data-native-key="vendors-163"
          >
            <circle cx={"11"} cy={"11"} r={"7"} data-native-key="vendors-164"></circle>
            <path d={"M20 20l-3.5-3.5"} data-native-key="vendors-165"></path>
          </svg>
          {ui.text("vendors-166", " Search leads, tasks, vendors… ")}
          <kbd data-native-key="vendors-167">{ui.text("vendors-168", "⌘K")}</kbd>
        </div>
      </div>
      {ui.text("vendors-169", "\n")}
      <Content ui={ui} />
    </div>
  )
}
