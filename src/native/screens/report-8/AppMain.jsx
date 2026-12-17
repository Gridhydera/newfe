import ContentRpt from "./ContentRpt"

export default function AppMain({ ui }) {
  return (
    <div className={ui.className("report-8-146", "app-main")} data-native-key="report-8-146">
      <div className={ui.className("report-8-147", "topbar")} data-native-key="report-8-147">
        <div data-native-key="report-8-148">
          <div className={ui.className("report-8-149", "crumb")} data-native-key="report-8-149">
            <a
              href={"#"}
              className={ui.className("report-8-150", "rv-crumb")}
              data-native-key="report-8-150"
              onClick={(event) => ui.activate("report-8-150", event)}
            >
              {ui.text("report-8-151", "Reports")}
            </a>
            {ui.text("report-8-152", " › ")}
            <b data-native-key="report-8-153">{ui.text("report-8-154", "Report 08 · Leave & comp-off")}</b>
          </div>
          <h1 data-native-key="report-8-155">{ui.heading("report-8-156", "Reports & analytics")}</h1>
        </div>
        <span
          className={ui.className("report-8-157", "badge cr")}
          style={{ marginLeft: "12px" }}
          data-native-key="report-8-157"
        >
          {ui.text("report-8-158", "Sample data")}
        </span>
        <div
          className={ui.className("report-8-159", "cmdk")}
          role={"button"}
          tabIndex={"0"}
          title={"Search · ⌘K"}
          data-native-key="report-8-159"
          onClick={(event) => ui.activate("report-8-159", event)}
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
            data-native-key="report-8-160"
          >
            <circle cx={"11"} cy={"11"} r={"7"} data-native-key="report-8-161"></circle>
            <path d={"M20 20l-3.5-3.5"} data-native-key="report-8-162"></path>
          </svg>
          {ui.text("report-8-163", " Search leads, tasks, vendors… ")}
          <kbd data-native-key="report-8-164">{ui.text("report-8-165", "⌘K")}</kbd>
        </div>
      </div>
      {ui.text("report-8-166", "\n")}
      <ContentRpt ui={ui} />
    </div>
  )
}
