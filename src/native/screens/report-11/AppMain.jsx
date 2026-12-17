import ContentRpt from "./ContentRpt"

export default function AppMain({ ui }) {
  return (
    <div className={ui.className("report-11-146", "app-main")} data-native-key="report-11-146">
      <div className={ui.className("report-11-147", "topbar")} data-native-key="report-11-147">
        <div data-native-key="report-11-148">
          <div className={ui.className("report-11-149", "crumb")} data-native-key="report-11-149">
            <a
              href={"#"}
              className={ui.className("report-11-150", "rv-crumb")}
              data-native-key="report-11-150"
              onClick={(event) => ui.activate("report-11-150", event)}
            >
              {ui.text("report-11-151", "Reports")}
            </a>
            {ui.text("report-11-152", " › ")}
            <b data-native-key="report-11-153">{ui.text("report-11-154", "Report 11 · Proposals")}</b>
          </div>
          <h1 data-native-key="report-11-155">{ui.heading("report-11-156", "Reports & analytics")}</h1>
        </div>
        <span
          className={ui.className("report-11-157", "badge cr")}
          style={{ marginLeft: "12px" }}
          data-native-key="report-11-157"
        >
          {ui.text("report-11-158", "Sample data")}
        </span>
        <div
          className={ui.className("report-11-159", "cmdk")}
          role={"button"}
          tabIndex={"0"}
          title={"Search · ⌘K"}
          data-native-key="report-11-159"
          onClick={(event) => ui.activate("report-11-159", event)}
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
            data-native-key="report-11-160"
          >
            <circle cx={"11"} cy={"11"} r={"7"} data-native-key="report-11-161"></circle>
            <path d={"M20 20l-3.5-3.5"} data-native-key="report-11-162"></path>
          </svg>
          {ui.text("report-11-163", " Search leads, tasks, vendors… ")}
          <kbd data-native-key="report-11-164">{ui.text("report-11-165", "⌘K")}</kbd>
        </div>
      </div>
      {ui.text("report-11-166", "\n")}
      <ContentRpt ui={ui} />
    </div>
  )
}
