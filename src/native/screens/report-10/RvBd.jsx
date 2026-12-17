import { renderLineItem45, renderGItem46, renderGItem47, renderLineItem48 } from "./rows"
import data from "./data.json"

export default function RvBd({ ui }) {
  return (
    <div className={ui.className("report-10-2712", "rv-bd")} data-native-key="report-10-2712">
      <div
        className={ui.className("report-10-2713", "rv-card")}
        style={{ "--a": "#1B5E3F" }}
        data-native-key="report-10-2713"
      >
        <h4 data-native-key="report-10-2714" onClick={(event) => ui.fold("report-10-2714", event)}>
          {ui.text("report-10-2715", "PO value per month")}
        </h4>
        <div className={ui.className("report-10-2716", "sub")} data-native-key="report-10-2716">
          {ui.text("report-10-2717", "Total value ₹ (ex gst)")}
        </div>
        <svg
          viewBox={"0 0 560 230"}
          width={"100%"}
          role={"img"}
          style={{ display: "block", fontFamily: "inherit", overflow: "visible" }}
          data-native-key="report-10-2718"
          onClick={(event) => ui.activate("report-10-2718", event)}
        >
          {data.lineItem45.map((row) => renderLineItem45[row[0]](ui, row))}
        </svg>
      </div>
      <div
        className={ui.className("report-10-2788", "rv-card")}
        style={{ "--a": "#C08A1E" }}
        data-native-key="report-10-2788"
      >
        <h4 data-native-key="report-10-2789" onClick={(event) => ui.fold("report-10-2789", event)}>
          {ui.text("report-10-2790", "PO value by category")}
        </h4>
        <div className={ui.className("report-10-2791", "sub")} data-native-key="report-10-2791">
          {ui.text("report-10-2792", "Total value ₹ (ex gst)")}
        </div>
        <svg
          viewBox={"0 0 560 316"}
          width={"100%"}
          role={"img"}
          style={{ display: "block", fontFamily: "inherit", overflow: "visible" }}
          data-native-key="report-10-2793"
          onClick={(event) => ui.activate("report-10-2793", event)}
        >
          {data.gItem46.map((row) => renderGItem46[row[0]](ui, row))}
        </svg>
      </div>
      <div
        className={ui.className("report-10-2902", "rv-card")}
        style={{ "--a": "#B5462B" }}
        data-native-key="report-10-2902"
      >
        <h4 data-native-key="report-10-2903" onClick={(event) => ui.fold("report-10-2903", event)}>
          {ui.text("report-10-2904", "Top 10 vendors by value")}
        </h4>
        <div className={ui.className("report-10-2905", "sub")} data-native-key="report-10-2905">
          {ui.text("report-10-2906", "Total value ₹ (ex gst)")}
        </div>
        <svg
          viewBox={"0 0 560 264"}
          width={"100%"}
          role={"img"}
          style={{ display: "block", fontFamily: "inherit", overflow: "visible" }}
          data-native-key="report-10-2907"
          onClick={(event) => ui.activate("report-10-2907", event)}
        >
          {data.gItem47.map((row) => renderGItem47[row[0]](ui, row))}
        </svg>
      </div>
      <div
        className={ui.className("report-10-2998", "rv-card")}
        style={{ "--a": "#2F5D8A" }}
        data-native-key="report-10-2998"
      >
        <h4 data-native-key="report-10-2999" onClick={(event) => ui.fold("report-10-2999", event)}>
          {ui.text("report-10-3000", "POs by status")}
        </h4>
        <div className={ui.className("report-10-3001", "sub")} data-native-key="report-10-3001">
          {ui.text("report-10-3002", "Count of rows")}
        </div>
        <svg
          viewBox={"0 0 560 230"}
          width={"100%"}
          role={"img"}
          style={{ display: "block", fontFamily: "inherit", overflow: "visible" }}
          data-native-key="report-10-3003"
          onClick={(event) => ui.activate("report-10-3003", event)}
        >
          {data.lineItem48.map((row) => renderLineItem48[row[0]](ui, row))}
        </svg>
      </div>
    </div>
  )
}
