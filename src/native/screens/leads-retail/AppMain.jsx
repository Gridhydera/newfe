import Content from "./Content"

export default function AppMain({ ui }) {
  return (
    <div className={ui.className("leads-retail-147", "app-main")} data-native-key="leads-retail-147">
      <div className={ui.className("leads-retail-148", "topbar")} data-native-key="leads-retail-148">
        <div data-native-key="leads-retail-149">
          <div className={ui.className("leads-retail-150", "crumb")} data-native-key="leads-retail-150">
            <a
              href={"#today"}
              className={ui.className("leads-retail-151", "v7cl")}
              data-native-key="leads-retail-151"
              onClick={(event) => ui.activate("leads-retail-151", event)}
            >
              {ui.text("leads-retail-152", "Workspace")}
            </a>
            {ui.text("leads-retail-153", " ")}
            <i className={ui.className("leads-retail-154", "v7cs")} data-native-key="leads-retail-154">
              {ui.text("leads-retail-155", "›")}
            </i>
            {ui.text("leads-retail-156", " ")}
            <a
              href={"#leads"}
              className={ui.className("leads-retail-157", "v7cl")}
              data-native-key="leads-retail-157"
              onClick={(event) => ui.activate("leads-retail-157", event)}
            >
              {ui.text("leads-retail-158", "Leads")}
            </a>
            {ui.text("leads-retail-159", " ")}
            <i className={ui.className("leads-retail-160", "v7cs")} data-native-key="leads-retail-160">
              {ui.text("leads-retail-161", "›")}
            </i>
            {ui.text("leads-retail-162", " ")}
            <b data-native-key="leads-retail-163">{ui.text("leads-retail-164", "Retail Business")}</b>
          </div>
          <h1 data-native-key="leads-retail-165">{ui.heading("leads-retail-166", "Leads")}</h1>
        </div>
        <div
          className={ui.className("leads-retail-167", "seg v12tabs")}
          style={{ marginLeft: "14px" }}
          data-native-key="leads-retail-167"
        >
          <button
            type={"button"}
            data-seg={"ind"}
            className={ui.className("leads-retail-168", "")}
            aria-pressed={"false"}
            data-native-key="leads-retail-168"
            onClick={(event) => ui.activate("leads-retail-168", event)}
          >
            {ui.text("leads-retail-169", "Industrial")}
          </button>
          <button
            type={"button"}
            data-seg={"retail"}
            className={ui.className("leads-retail-170", "on")}
            aria-pressed={"true"}
            data-native-key="leads-retail-170"
            onClick={(event) => ui.activate("leads-retail-170", event)}
          >
            {ui.text("leads-retail-171", "Retail Business")}
          </button>
          <button
            type={"button"}
            data-seg={"teaas"}
            aria-pressed={"false"}
            data-native-key="leads-retail-172"
            onClick={(event) => ui.activate("leads-retail-172", event)}
          >
            {ui.text("leads-retail-173", "SAAS / TEaaS")}
          </button>
        </div>
        <span className={ui.className("leads-retail-174", "mk")} data-native-key="leads-retail-174">
          {ui.text("leads-retail-175", "1")}
        </span>
        <div
          className={ui.className("leads-retail-176", "cmdk")}
          role={"button"}
          tabIndex={"0"}
          title={"Search · ⌘K"}
          data-native-key="leads-retail-176"
          onClick={(event) => ui.activate("leads-retail-176", event)}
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
            data-native-key="leads-retail-177"
          >
            <circle cx={"11"} cy={"11"} r={"7"} data-native-key="leads-retail-178"></circle>
            <path d={"M20 20l-3.5-3.5"} data-native-key="leads-retail-179"></path>
          </svg>
          {ui.text("leads-retail-180", " Search leads, tasks, vendors… ")}
          <kbd data-native-key="leads-retail-181">{ui.text("leads-retail-182", "⌘K")}</kbd>
        </div>
      </div>
      {ui.text("leads-retail-183", "\n")}
      <Content ui={ui} />
    </div>
  )
}
