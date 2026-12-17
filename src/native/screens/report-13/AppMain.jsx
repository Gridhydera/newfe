import ContentRpt from "./ContentRpt"

export default function AppMain({ ui }) {
  return (
    <div className={ui.className("report-13-146", "app-main")} data-native-key="report-13-146">
      <div className={ui.className("report-13-147", "topbar")} data-native-key="report-13-147">
        <div data-native-key="report-13-148">
          <div className={ui.className("report-13-149", "crumb")} data-native-key="report-13-149">
            <a
              href={"#"}
              className={ui.className("report-13-150", "rv-crumb")}
              data-native-key="report-13-150"
              onClick={(event) => ui.activate("report-13-150", event)}
            >
              {ui.text("report-13-151", "Reports")}
            </a>
            {ui.text("report-13-152", " › ")}
            <b data-native-key="report-13-153">{ui.text("report-13-154", "Report 13 · Price basis history")}</b>
          </div>
          <h1 data-native-key="report-13-155">{ui.heading("report-13-156", "Reports & analytics")}</h1>
        </div>
        <span
          className={ui.className("report-13-157", "badge cr")}
          style={{ marginLeft: "12px" }}
          data-native-key="report-13-157"
        >
          {ui.text("report-13-158", "Sample data")}
        </span>
        <div
          className={ui.className("report-13-159", "cmdk")}
          role={"button"}
          tabIndex={"0"}
          title={"Search · ⌘K"}
          data-native-key="report-13-159"
          onClick={(event) => ui.activate("report-13-159", event)}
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
            data-native-key="report-13-160"
          >
            <circle cx={"11"} cy={"11"} r={"7"} data-native-key="report-13-161"></circle>
            <path d={"M20 20l-3.5-3.5"} data-native-key="report-13-162"></path>
          </svg>
          {ui.text("report-13-163", " Search leads, tasks, vendors… ")}
          <kbd data-native-key="report-13-164">{ui.text("report-13-165", "⌘K")}</kbd>
        </div>
      </div>
      {ui.text("report-13-166", "\n")}
      <ContentRpt ui={ui} />
    </div>
  )
}
