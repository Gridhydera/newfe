import AppSide from "./leads/AppSide"
import Content from "./leads/Content"
// Native JSX migrated from the supplied Grid design. No HTML parser or runtime scripts.
export default function LeadsScreen({ ui, shell = false }) {
  if (shell) return <LeadsContent ui={ui} />
  return (
    <div className="native-document native-outer" data-native-screen="leads">
      <section className={ui.className("leads-1", "mockup-section active")} id={"leads"} data-native-key="leads-1">
        {ui.text("leads-2", "\n  \n  ")}
        <div className={ui.className("leads-3", "app-shell")} data-native-key="leads-3">
          <AppSide ui={ui} />
          <LeadsContent ui={ui} />
        </div>
        {ui.text("leads-2912", "\n  \n\n")}
        {ui.text("leads-2914", "\n\n  \n")}
      </section>
    </div>
  )
}
function LeadsContent({ ui }) {
  return (
    <div className="native-outer native-leads-content">
      <div className={ui.className("leads-147", "app-main")} data-native-key="leads-147">
        <div className={ui.className("leads-148", "topbar")} data-native-key="leads-148">
          <div data-native-key="leads-149">
            <div className={ui.className("leads-150", "crumb")} data-native-key="leads-150">
              <a
                href={"#today"}
                className={ui.className("leads-151", "v7cl")}
                data-native-key="leads-151"
                onClick={(event) => ui.activate("leads-151", event)}
              >
                {ui.text("leads-152", "Workspace")}
              </a>
              {ui.text("leads-153", " ")}
              <i className={ui.className("leads-154", "v7cs")} data-native-key="leads-154">
                {ui.text("leads-155", "›")}
              </i>
              {ui.text("leads-156", " ")}
              <a
                href={"#leads"}
                className={ui.className("leads-157", "v7cl")}
                data-native-key="leads-157"
                onClick={(event) => ui.activate("leads-157", event)}
              >
                {ui.text("leads-158", "Leads")}
              </a>
              {ui.text("leads-159", " ")}
              <i className={ui.className("leads-160", "v7cs")} data-native-key="leads-160">
                {ui.text("leads-161", "›")}
              </i>
              {ui.text("leads-162", " ")}
              <b data-native-key="leads-163">{ui.text("leads-164", "Industrial")}</b>
            </div>
            <h1 data-native-key="leads-165">{ui.heading("leads-166", "Leads")}</h1>
          </div>
          <div
            className={ui.className("leads-167", "seg v12tabs")}
            style={{ marginLeft: "14px" }}
            data-native-key="leads-167"
          >
            <button
              type={"button"}
              data-seg={"ind"}
              className={ui.className("leads-168", "on")}
              data-native-key="leads-168"
              onClick={(event) => ui.activate("leads-168", event)}
            >
              {ui.text("leads-169", "Industrial")}
            </button>
            <button
              type={"button"}
              data-seg={"retail"}
              data-native-key="leads-170"
              onClick={(event) => ui.activate("leads-170", event)}
            >
              {ui.text("leads-171", "Retail Business")}
            </button>
            <button
              type={"button"}
              data-seg={"teaas"}
              data-native-key="leads-172"
              onClick={(event) => ui.activate("leads-172", event)}
            >
              {ui.text("leads-173", "SAAS / TEaaS")}
            </button>
          </div>
          <span className={ui.className("leads-174", "mk")} data-native-key="leads-174">
            {ui.text("leads-175", "1")}
          </span>
          <div
            className={ui.className("leads-176", "cmdk")}
            role={"button"}
            tabIndex={"0"}
            title={"Search · ⌘K"}
            data-native-key="leads-176"
            onClick={(event) => ui.activate("leads-176", event)}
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
              data-native-key="leads-177"
            >
              <circle cx={"11"} cy={"11"} r={"7"} data-native-key="leads-178"></circle>
              <path d={"M20 20l-3.5-3.5"} data-native-key="leads-179"></path>
            </svg>
            {ui.text("leads-180", " Search leads, tasks, vendors… ")}
            <kbd data-native-key="leads-181">{ui.text("leads-182", "⌘K")}</kbd>
          </div>
        </div>
        {ui.text("leads-183", "\n")}
        <Content ui={ui} />
      </div>
    </div>
  )
}
