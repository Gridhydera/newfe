import Content from "./Content"

export default function AppMain({ ui }) {
  return (
    <div className={ui.className("leads-teaas-147", "app-main")} data-native-key="leads-teaas-147">
      <div className={ui.className("leads-teaas-148", "topbar")} data-native-key="leads-teaas-148">
        <div data-native-key="leads-teaas-149">
          <div className={ui.className("leads-teaas-150", "crumb")} data-native-key="leads-teaas-150">
            <a
              href={"#today"}
              className={ui.className("leads-teaas-151", "v7cl")}
              data-native-key="leads-teaas-151"
              onClick={(event) => ui.activate("leads-teaas-151", event)}
            >
              {ui.text("leads-teaas-152", "Workspace")}
            </a>
            {ui.text("leads-teaas-153", " ")}
            <i className={ui.className("leads-teaas-154", "v7cs")} data-native-key="leads-teaas-154">
              {ui.text("leads-teaas-155", "›")}
            </i>
            {ui.text("leads-teaas-156", " ")}
            <a
              href={"#leads"}
              className={ui.className("leads-teaas-157", "v7cl")}
              data-native-key="leads-teaas-157"
              onClick={(event) => ui.activate("leads-teaas-157", event)}
            >
              {ui.text("leads-teaas-158", "Leads")}
            </a>
            {ui.text("leads-teaas-159", " ")}
            <i className={ui.className("leads-teaas-160", "v7cs")} data-native-key="leads-teaas-160">
              {ui.text("leads-teaas-161", "›")}
            </i>
            {ui.text("leads-teaas-162", " ")}
            <b data-native-key="leads-teaas-163">{ui.text("leads-teaas-164", "SAAS / TEaaS")}</b>
          </div>
          <h1 data-native-key="leads-teaas-165">{ui.heading("leads-teaas-166", "Leads")}</h1>
        </div>
        <div
          className={ui.className("leads-teaas-167", "seg v12tabs")}
          style={{ marginLeft: "14px" }}
          data-native-key="leads-teaas-167"
        >
          <button
            type={"button"}
            data-seg={"ind"}
            className={ui.className("leads-teaas-168", "")}
            aria-pressed={"false"}
            data-native-key="leads-teaas-168"
            onClick={(event) => ui.activate("leads-teaas-168", event)}
          >
            {ui.text("leads-teaas-169", "Industrial")}
          </button>
          <button
            type={"button"}
            data-seg={"retail"}
            className={ui.className("leads-teaas-170", "")}
            aria-pressed={"false"}
            data-native-key="leads-teaas-170"
            onClick={(event) => ui.activate("leads-teaas-170", event)}
          >
            {ui.text("leads-teaas-171", "Retail Business")}
          </button>
          <button
            type={"button"}
            data-seg={"teaas"}
            aria-pressed={"true"}
            className={ui.className("leads-teaas-172", "on")}
            data-native-key="leads-teaas-172"
            onClick={(event) => ui.activate("leads-teaas-172", event)}
          >
            {ui.text("leads-teaas-173", "SAAS / TEaaS")}
          </button>
        </div>
        <span className={ui.className("leads-teaas-174", "mk")} data-native-key="leads-teaas-174">
          {ui.text("leads-teaas-175", "1")}
        </span>
        <div
          className={ui.className("leads-teaas-176", "cmdk")}
          role={"button"}
          tabIndex={"0"}
          title={"Search · ⌘K"}
          data-native-key="leads-teaas-176"
          onClick={(event) => ui.activate("leads-teaas-176", event)}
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
            data-native-key="leads-teaas-177"
          >
            <circle cx={"11"} cy={"11"} r={"7"} data-native-key="leads-teaas-178"></circle>
            <path d={"M20 20l-3.5-3.5"} data-native-key="leads-teaas-179"></path>
          </svg>
          {ui.text("leads-teaas-180", " Search leads, tasks, vendors… ")}
          <kbd data-native-key="leads-teaas-181">{ui.text("leads-teaas-182", "⌘K")}</kbd>
        </div>
      </div>
      {ui.text("leads-teaas-183", "\n")}
      <Content ui={ui} />
    </div>
  )
}
