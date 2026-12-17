import ContentRpt from "./ContentRpt"

export default function AppMain({ ui }) {
  return (
    <div className={ui.className("report-6-146", "app-main")} data-native-key="report-6-146">
      <div className={ui.className("report-6-147", "topbar")} data-native-key="report-6-147">
        <div data-native-key="report-6-148">
          <div className={ui.className("report-6-149", "crumb")} data-native-key="report-6-149">
            <a
              href={"#"}
              className={ui.className("report-6-150", "rv-crumb")}
              data-native-key="report-6-150"
              onClick={(event) => ui.activate("report-6-150", event)}
            >
              {ui.text("report-6-151", "Reports")}
            </a>
            {ui.text("report-6-152", " › ")}
            <b data-native-key="report-6-153">{ui.text("report-6-154", "Report 06 · Site check-ins")}</b>
          </div>
          <h1 data-native-key="report-6-155">{ui.heading("report-6-156", "Reports & analytics")}</h1>
        </div>
        <span
          className={ui.className("report-6-157", "badge cr")}
          style={{ marginLeft: "12px" }}
          data-native-key="report-6-157"
        >
          {ui.text("report-6-158", "Sample data")}
        </span>
        <div
          className={ui.className("report-6-159", "cmdk")}
          role={"button"}
          tabIndex={"0"}
          title={"Search · ⌘K"}
          data-native-key="report-6-159"
          onClick={(event) => ui.activate("report-6-159", event)}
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
            data-native-key="report-6-160"
          >
            <circle cx={"11"} cy={"11"} r={"7"} data-native-key="report-6-161"></circle>
            <path d={"M20 20l-3.5-3.5"} data-native-key="report-6-162"></path>
          </svg>
          {ui.text("report-6-163", " Search leads, tasks, vendors… ")}
          <kbd data-native-key="report-6-164">{ui.text("report-6-165", "⌘K")}</kbd>
        </div>
      </div>
      {ui.text("report-6-166", "\n")}
      <ContentRpt ui={ui} />
    </div>
  )
}
