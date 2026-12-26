import ContentRpt from "./ContentRpt"

export default function AppMain({ ui }) {
  return (
    <div className={ui.className("reports-146", "app-main")} data-native-key="reports-146">
      <div className={ui.className("reports-147", "topbar")} data-native-key="reports-147">
        <div data-native-key="reports-148">
          <div className={ui.className("reports-149", "crumb")} data-native-key="reports-149">
            <a
              href={"#today"}
              className={ui.className("reports-150", "v7cl")}
              data-native-key="reports-150"
              onClick={(event) => ui.activate("reports-150", event)}
            >
              {ui.text("reports-151", "Workspace")}
            </a>
            {ui.text("reports-152", " ")}
            <i className={ui.className("reports-153", "v7cs")} data-native-key="reports-153">
              {ui.text("reports-154", "›")}
            </i>
            {ui.text("reports-155", " ")}
            <b data-native-key="reports-156">
              {ui.reportViewer?.open
                ? `Reports › Report ${String(ui.reportViewer.id || "").padStart(2, "0")} · ${ui.reportViewer.title || ""}`
                : ui.text("reports-157", "Reports")}
            </b>
          </div>
          <h1 data-native-key="reports-158">{ui.heading("reports-159", "Reports & analytics")}</h1>
        </div>
        <span
          className={ui.className("reports-160", "badge cr")}
          style={{ marginLeft: "12px" }}
          data-native-key="reports-160"
        >
          {ui.text("reports-161", "Sample data")}
        </span>
        <div
          className={ui.className("reports-162", "cmdk")}
          role={"button"}
          tabIndex={"0"}
          title={"Search · ⌘K"}
          data-native-key="reports-162"
          onClick={(event) => ui.activate("reports-162", event)}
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
            data-native-key="reports-163"
          >
            <circle cx={"11"} cy={"11"} r={"7"} data-native-key="reports-164"></circle>
            <path d={"M20 20l-3.5-3.5"} data-native-key="reports-165"></path>
          </svg>
          {ui.text("reports-166", " Search leads, tasks, vendors… ")}
          <kbd data-native-key="reports-167">{ui.text("reports-168", "⌘K")}</kbd>
        </div>
      </div>
      {ui.text("reports-169", "\n")}
      <ContentRpt ui={ui} />
    </div>
  )
}
