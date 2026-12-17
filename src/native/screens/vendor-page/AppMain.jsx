import Content from "./Content"

export default function AppMain({ ui }) {
  return (
    <div className={ui.className("vendor-page-146", "app-main")} data-native-key="vendor-page-146">
      <div className={ui.className("vendor-page-147", "topbar")} data-native-key="vendor-page-147">
        <div data-native-key="vendor-page-148">
          <div className={ui.className("vendor-page-149", "crumb")} data-native-key="vendor-page-149">
            <a
              href={"#today"}
              className={ui.className("vendor-page-150", "v7cl")}
              data-native-key="vendor-page-150"
              onClick={(event) => ui.activate("vendor-page-150", event)}
            >
              {ui.text("vendor-page-151", "Workspace")}
            </a>
            {ui.text("vendor-page-152", " ")}
            <i className={ui.className("vendor-page-153", "v7cs")} data-native-key="vendor-page-153">
              {ui.text("vendor-page-154", "›")}
            </i>
            {ui.text("vendor-page-155", " ")}
            <a
              href={"#vendors"}
              className={ui.className("vendor-page-156", "v7cl")}
              data-native-key="vendor-page-156"
              onClick={(event) => ui.activate("vendor-page-156", event)}
            >
              {ui.text("vendor-page-157", "Vendors")}
            </a>
            {ui.text("vendor-page-158", " ")}
            <i className={ui.className("vendor-page-159", "v7cs")} data-native-key="vendor-page-159">
              {ui.text("vendor-page-160", "›")}
            </i>
            {ui.text("vendor-page-161", " ")}
            <b data-native-key="vendor-page-162">{ui.text("vendor-page-163", "V-0031")}</b>
          </div>
          <h1 data-native-key="vendor-page-164">
            {ui.heading("vendor-page-165", "Gas-train dealer – Madas (Mumbai)")}
          </h1>
        </div>
        <span
          className={ui.className("vendor-page-166", "pill active")}
          style={{ marginLeft: "12px" }}
          data-native-key="vendor-page-166"
        >
          {ui.text("vendor-page-167", "Active")}
        </span>
        <span className={ui.className("vendor-page-168", "pill stage")} data-native-key="vendor-page-168">
          {ui.text("vendor-page-169", "Gas trains & controls · Filters")}
        </span>
        <span className={ui.className("vendor-page-170", "badge cr")} data-native-key="vendor-page-170">
          {ui.text("vendor-page-171", "Authorised dealer")}
        </span>
        <div
          className={ui.className("vendor-page-172", "cmdk")}
          role={"button"}
          tabIndex={"0"}
          title={"Search · ⌘K"}
          data-native-key="vendor-page-172"
          onClick={(event) => ui.activate("vendor-page-172", event)}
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
            data-native-key="vendor-page-173"
          >
            <circle cx={"11"} cy={"11"} r={"7"} data-native-key="vendor-page-174"></circle>
            <path d={"M20 20l-3.5-3.5"} data-native-key="vendor-page-175"></path>
          </svg>
          {ui.text("vendor-page-176", " Search leads, tasks, vendors… ")}
          <kbd data-native-key="vendor-page-177">{ui.text("vendor-page-178", "⌘K")}</kbd>
        </div>
      </div>
      {ui.text("vendor-page-179", "\n")}
      <Content ui={ui} />
    </div>
  )
}
