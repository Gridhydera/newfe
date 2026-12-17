import { renderLineItem43, renderPathItem44, renderPathItem45, renderPathItem46 } from "./rows"
import data from "./data.json"

export default function RvBd({ ui }) {
  return (
    <div className={ui.className("report-17-2671", "rv-bd")} data-native-key="report-17-2671">
      <div
        className={ui.className("report-17-2672", "rv-card")}
        style={{ "--a": "#1B5E3F" }}
        data-native-key="report-17-2672"
      >
        <h4 data-native-key="report-17-2673" onClick={(event) => ui.fold("report-17-2673", event)}>
          {ui.text("report-17-2674", "TEaaS billing a month by stage")}
        </h4>
        <div className={ui.className("report-17-2675", "sub")} data-native-key="report-17-2675">
          {ui.text("report-17-2676", "At the tariff quoted on each lead")}
        </div>
        <svg
          viewBox={"0 0 560 230"}
          width={"100%"}
          role={"img"}
          style={{ display: "block", fontFamily: "inherit", overflow: "visible" }}
          data-native-key="report-17-2677"
          onClick={(event) => ui.activate("report-17-2677", event)}
        >
          {data.lineItem43.map((row) => renderLineItem43[row[0]](ui, row))}
        </svg>
      </div>
      <div
        className={ui.className("report-17-2747", "rv-card")}
        style={{ "--a": "#C08A1E" }}
        data-native-key="report-17-2747"
      >
        <h4 data-native-key="report-17-2748" onClick={(event) => ui.fold("report-17-2748", event)}>
          {ui.text("report-17-2749", "Heat load by industry")}
        </h4>
        <div className={ui.className("report-17-2750", "sub")} data-native-key="report-17-2750">
          {ui.text("report-17-2751", "lakh kcal per hour")}
        </div>
        <svg
          viewBox={"0 0 540 190"}
          width={"100%"}
          role={"img"}
          style={{ display: "block", fontFamily: "inherit", overflow: "visible" }}
          data-native-key="report-17-2752"
          onClick={(event) => ui.activate("report-17-2752", event)}
        >
          {data.pathItem44.map((row) => renderPathItem44[row[0]](ui, row))}
        </svg>
      </div>
      <div
        className={ui.className("report-17-2811", "rv-card")}
        style={{ "--a": "#B5462B" }}
        data-native-key="report-17-2811"
      >
        <h4 data-native-key="report-17-2812" onClick={(event) => ui.fold("report-17-2812", event)}>
          {ui.text("report-17-2813", "Fuel bill today by company")}
        </h4>
        <div className={ui.className("report-17-2814", "sub")} data-native-key="report-17-2814">
          {ui.text("report-17-2815", "₹ per month the customer pays now")}
        </div>
        <svg
          viewBox={"0 0 540 190"}
          width={"100%"}
          role={"img"}
          style={{ display: "block", fontFamily: "inherit", overflow: "visible" }}
          data-native-key="report-17-2816"
          onClick={(event) => ui.activate("report-17-2816", event)}
        >
          {data.pathItem45.map((row) => renderPathItem45[row[0]](ui, row))}
        </svg>
      </div>
      <div
        className={ui.className("report-17-2875", "rv-card")}
        style={{ "--a": "#2F5D8A" }}
        data-native-key="report-17-2875"
      >
        <h4 data-native-key="report-17-2876" onClick={(event) => ui.fold("report-17-2876", event)}>
          {ui.text("report-17-2877", "Leads by current fuel")}
        </h4>
        <div className={ui.className("report-17-2878", "sub")} data-native-key="report-17-2878">
          {ui.text("report-17-2879", "Count of rows")}
        </div>
        <svg
          viewBox={"0 0 540 190"}
          width={"100%"}
          role={"img"}
          style={{ display: "block", fontFamily: "inherit", overflow: "visible" }}
          data-native-key="report-17-2880"
          onClick={(event) => ui.activate("report-17-2880", event)}
        >
          {data.pathItem46.map((row) => renderPathItem46[row[0]](ui, row))}
        </svg>
      </div>
    </div>
  )
}
