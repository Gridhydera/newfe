import Content from "./Content"

export default function AppMain({ ui }) {
  return (
    <div className={ui.className("vendor-form-146", "app-main")} data-native-key="vendor-form-146">
      <div className={ui.className("vendor-form-147", "topbar")} data-native-key="vendor-form-147">
        <div data-native-key="vendor-form-148">
          <div className={ui.className("vendor-form-149", "crumb")} data-native-key="vendor-form-149">
            <a
              href={"#today"}
              className={ui.className("vendor-form-150", "v7cl")}
              data-native-key="vendor-form-150"
              onClick={(event) => ui.activate("vendor-form-150", event)}
            >
              {ui.text("vendor-form-151", "Workspace")}
            </a>
            {ui.text("vendor-form-152", " ")}
            <i className={ui.className("vendor-form-153", "v7cs")} data-native-key="vendor-form-153">
              {ui.text("vendor-form-154", "›")}
            </i>
            {ui.text("vendor-form-155", " ")}
            <a
              href={"#vendors"}
              className={ui.className("vendor-form-156", "v7cl")}
              data-native-key="vendor-form-156"
              onClick={(event) => ui.activate("vendor-form-156", event)}
            >
              {ui.text("vendor-form-157", "Vendors")}
            </a>
            {ui.text("vendor-form-158", " ")}
            <i className={ui.className("vendor-form-159", "v7cs")} data-native-key="vendor-form-159">
              {ui.text("vendor-form-160", "›")}
            </i>
            {ui.text("vendor-form-161", " ")}
            <b data-native-key="vendor-form-162">{ui.text("vendor-form-163", "New")}</b>
          </div>
          <h1 data-native-key="vendor-form-164">{ui.heading("vendor-form-165", "New vendor")}</h1>
        </div>
        <div
          className={ui.className("vendor-form-166", "cmdk")}
          role={"button"}
          tabIndex={"0"}
          title={"Search · ⌘K"}
          data-native-key="vendor-form-166"
          onClick={(event) => ui.activate("vendor-form-166", event)}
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
            data-native-key="vendor-form-167"
          >
            <circle cx={"11"} cy={"11"} r={"7"} data-native-key="vendor-form-168"></circle>
            <path d={"M20 20l-3.5-3.5"} data-native-key="vendor-form-169"></path>
          </svg>
          {ui.text("vendor-form-170", " Search leads, tasks, vendors… ")}
          <kbd data-native-key="vendor-form-171">{ui.text("vendor-form-172", "⌘K")}</kbd>
        </div>
      </div>
      {ui.text("vendor-form-173", "\n")}
      <Content ui={ui} />
      {ui.text("vendor-form-786", "\n")}
      <div className={ui.className("vendor-form-787", "form-foot")} data-native-key="vendor-form-787">
        <div className={ui.className("vendor-form-788", "spacer")} data-native-key="vendor-form-788"></div>
        <button
          className={ui.className("vendor-form-789", "btn ghost")}
          type={"button"}
          data-native-key="vendor-form-789"
          onClick={(event) => ui.activate("vendor-form-789", event)}
        >
          {ui.text("vendor-form-790", "Cancel")}
        </button>
        <button
          className={ui.className("vendor-form-791", "btn primary")}
          type={"button"}
          data-native-key="vendor-form-791"
          onClick={(event) => ui.activate("vendor-form-791", event)}
        >
          {ui.text("vendor-form-792", "Save vendor")}
        </button>
      </div>
    </div>
  )
}
