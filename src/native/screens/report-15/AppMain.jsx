import ContentRpt from "./ContentRpt"

export default function AppMain({ ui }) {
  return (
    <div className={ui.className("report-15-146", "app-main")} data-native-key="report-15-146">
      <div className={ui.className("report-15-147", "topbar")} data-native-key="report-15-147">
        <div data-native-key="report-15-148">
          <div className={ui.className("report-15-149", "crumb")} data-native-key="report-15-149">
            <a
              href={"#"}
              className={ui.className("report-15-150", "rv-crumb")}
              data-native-key="report-15-150"
              onClick={(event) => ui.activate("report-15-150", event)}
            >
              {ui.text("report-15-151", "Reports")}
            </a>
            {ui.text("report-15-152", " › ")}
            <b data-native-key="report-15-153">{ui.text("report-15-154", "Report 15 · Retail Business leads")}</b>
          </div>
          <h1 data-native-key="report-15-155">{ui.heading("report-15-156", "Reports & analytics")}</h1>
        </div>
        <span
          className={ui.className("report-15-157", "badge cr")}
          style={{ marginLeft: "12px" }}
          data-native-key="report-15-157"
        >
          {ui.text("report-15-158", "Sample data")}
        </span>
        <div
          className={ui.className("report-15-159", "cmdk")}
          role={"button"}
          tabIndex={"0"}
          title={"Search · ⌘K"}
          data-native-key="report-15-159"
          onClick={(event) => ui.activate("report-15-159", event)}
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
            data-native-key="report-15-160"
          >
            <circle cx={"11"} cy={"11"} r={"7"} data-native-key="report-15-161"></circle>
            <path d={"M20 20l-3.5-3.5"} data-native-key="report-15-162"></path>
          </svg>
          {ui.text("report-15-163", " Search leads, tasks, vendors… ")}
          <kbd data-native-key="report-15-164">{ui.text("report-15-165", "⌘K")}</kbd>
        </div>
      </div>
      {ui.text("report-15-166", "\n")}
      <ContentRpt ui={ui} />
    </div>
  )
}
