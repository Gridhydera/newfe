import Content from "./Content"

export default function AppMain({ ui }) {
  return (
    <div className={ui.className("compare-146", "app-main")} data-native-key="compare-146">
      <div className={ui.className("compare-147", "topbar")} data-native-key="compare-147">
        <div data-native-key="compare-148">
          <div className={ui.className("compare-149", "crumb")} data-native-key="compare-149">
            <a
              href={"#today"}
              className={ui.className("compare-150", "v7cl")}
              data-native-key="compare-150"
              onClick={(event) => ui.activate("compare-150", event)}
            >
              {ui.text("compare-151", "Workspace")}
            </a>
            {ui.text("compare-152", " ")}
            <i className={ui.className("compare-153", "v7cs")} data-native-key="compare-153">
              {ui.text("compare-154", "›")}
            </i>
            {ui.text("compare-155", " ")}
            <a
              href={"#vendors"}
              className={ui.className("compare-156", "v7cl")}
              data-native-key="compare-156"
              onClick={(event) => ui.activate("compare-156", event)}
            >
              {ui.text("compare-157", "Vendors")}
            </a>
            {ui.text("compare-158", " ")}
            <i className={ui.className("compare-159", "v7cs")} data-native-key="compare-159">
              {ui.text("compare-160", "›")}
            </i>
            {ui.text("compare-161", " ")}
            <a
              href={"#items"}
              className={ui.className("compare-162", "v7cl")}
              data-native-key="compare-162"
              onClick={(event) => ui.activate("compare-162", event)}
            >
              {ui.text("compare-163", "Items")}
            </a>
            {ui.text("compare-164", " ")}
            <i className={ui.className("compare-165", "v7cs")} data-native-key="compare-165">
              {ui.text("compare-166", "›")}
            </i>
            {ui.text("compare-167", " ")}
            <b data-native-key="compare-168">{ui.text("compare-169", "FM060000-D20")}</b>
          </div>
          <h1 data-native-key="compare-170">
            {ui.heading("compare-171", "Gas filter Madas FM060000-D20 (DN20, 6 bar)")}
          </h1>
        </div>
        <span
          className={ui.className("compare-172", "pill stage")}
          style={{ marginLeft: "12px" }}
          data-native-key="compare-172"
        >
          {ui.text("compare-173", "Filters & strainers")}
        </span>
        <span className={ui.className("compare-174", "badge cr")} data-native-key="compare-174">
          {ui.text("compare-175", "3 vendor quotes")}
        </span>
        <div
          className={ui.className("compare-176", "cmdk")}
          role={"button"}
          tabIndex={"0"}
          title={"Search · ⌘K"}
          data-native-key="compare-176"
          onClick={(event) => ui.activate("compare-176", event)}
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
            data-native-key="compare-177"
          >
            <circle cx={"11"} cy={"11"} r={"7"} data-native-key="compare-178"></circle>
            <path d={"M20 20l-3.5-3.5"} data-native-key="compare-179"></path>
          </svg>
          {ui.text("compare-180", " Search leads, tasks, vendors… ")}
          <kbd data-native-key="compare-181">{ui.text("compare-182", "⌘K")}</kbd>
        </div>
      </div>
      {ui.text("compare-183", "\n")}
      <Content ui={ui} />
    </div>
  )
}
