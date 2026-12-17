import { renderLineItem44, renderLineItem45, renderGItem46, renderLineItem47 } from "./rows"
import data from "./data.json"

export default function RvBd({ ui }) {
  return (
    <div className={ui.className("report-14-2696", "rv-bd")} data-native-key="report-14-2696">
      <div
        className={ui.className("report-14-2697", "rv-card")}
        style={{ "--a": "#1B5E3F" }}
        data-native-key="report-14-2697"
      >
        <h4 data-native-key="report-14-2698" onClick={(event) => ui.fold("report-14-2698", event)}>
          {ui.text("report-14-2699", "kg delivered per month")}
        </h4>
        <div className={ui.className("report-14-2700", "sub")} data-native-key="report-14-2700">
          {ui.text("report-14-2701", "Total kg delivered")}
        </div>
        <svg
          viewBox={"0 0 560 230"}
          width={"100%"}
          role={"img"}
          style={{ display: "block", fontFamily: "inherit", overflow: "visible" }}
          data-native-key="report-14-2702"
          onClick={(event) => ui.activate("report-14-2702", event)}
        >
          {data.lineItem44.map((row) => renderLineItem44[row[0]](ui, row))}
        </svg>
      </div>
      <div
        className={ui.className("report-14-2772", "rv-card")}
        style={{ "--a": "#C08A1E" }}
        data-native-key="report-14-2772"
      >
        <h4 data-native-key="report-14-2773" onClick={(event) => ui.fold("report-14-2773", event)}>
          {ui.text("report-14-2774", "Average selling price per month")}
        </h4>
        <div className={ui.className("report-14-2775", "sub")} data-native-key="report-14-2775">
          {ui.text("report-14-2776", "₹/kg — moves with the LPG price basis")}
        </div>
        <svg
          viewBox={"0 0 560 230"}
          width={"100%"}
          role={"img"}
          style={{ display: "block", fontFamily: "inherit", overflow: "visible" }}
          data-native-key="report-14-2777"
          onClick={(event) => ui.activate("report-14-2777", event)}
        >
          {data.lineItem45.map((row) => renderLineItem45[row[0]](ui, row))}
        </svg>
      </div>
      <div
        className={ui.className("report-14-2847", "rv-card")}
        style={{ "--a": "#B5462B" }}
        data-native-key="report-14-2847"
      >
        <h4 data-native-key="report-14-2848" onClick={(event) => ui.fold("report-14-2848", event)}>
          {ui.text("report-14-2849", "kg by customer")}
        </h4>
        <div className={ui.className("report-14-2850", "sub")} data-native-key="report-14-2850">
          {ui.text("report-14-2851", "Total kg delivered")}
        </div>
        <svg
          viewBox={"0 0 560 212"}
          width={"100%"}
          role={"img"}
          style={{ display: "block", fontFamily: "inherit", overflow: "visible" }}
          data-native-key="report-14-2852"
          onClick={(event) => ui.activate("report-14-2852", event)}
        >
          {data.gItem46.map((row) => renderGItem46[row[0]](ui, row))}
        </svg>
      </div>
      <div
        className={ui.className("report-14-2925", "rv-card")}
        style={{ "--a": "#2F5D8A" }}
        data-native-key="report-14-2925"
      >
        <h4 data-native-key="report-14-2926" onClick={(event) => ui.fold("report-14-2926", event)}>
          {ui.text("report-14-2927", "Revenue by cylinder size")}
        </h4>
        <div className={ui.className("report-14-2928", "sub")} data-native-key="report-14-2928">
          {ui.text("report-14-2929", "Total invoice ₹ (ex gst)")}
        </div>
        <div className={ui.className("report-14-2930", "rvc-leg")} data-native-key="report-14-2930">
          <span data-native-key="report-14-2931">
            <i style={{ background: "#1B5E3F" }} data-native-key="report-14-2932"></i>
            {ui.text("report-14-2933", "19 kg")}
          </span>
          <span data-native-key="report-14-2934">
            <i style={{ background: "#C08A1E" }} data-native-key="report-14-2935"></i>
            {ui.text("report-14-2936", "47.5 kg")}
          </span>
        </div>
        <svg
          viewBox={"0 0 560 230"}
          width={"100%"}
          role={"img"}
          style={{ display: "block", fontFamily: "inherit", overflow: "visible" }}
          data-native-key="report-14-2937"
          onClick={(event) => ui.activate("report-14-2937", event)}
        >
          {data.lineItem47.map((row) => renderLineItem47[row[0]](ui, row))}
        </svg>
      </div>
    </div>
  )
}
