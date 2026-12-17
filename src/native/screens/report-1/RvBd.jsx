import {
  renderLineItem45,
  renderGItem46,
  renderGItem47,
  renderLineItem48,
  renderGItem49,
  renderGItem50,
  renderPathItem51,
  renderPathItem52,
} from "./rows"
import data from "./data.json"

export default function RvBd({ ui }) {
  return (
    <div className={ui.className("report-1-2709", "rv-bd")} data-native-key="report-1-2709">
      <div
        className={ui.className("report-1-2710", "rv-card")}
        style={{ "--a": "#1B5E3F" }}
        data-native-key="report-1-2710"
      >
        <h4 data-native-key="report-1-2711" onClick={(event) => ui.fold("report-1-2711", event)}>
          {ui.text("report-1-2712", "Leads by stage")}
        </h4>
        <div className={ui.className("report-1-2713", "sub")} data-native-key="report-1-2713">
          {ui.text("report-1-2714", "Where the leads sit today")}
        </div>
        <svg
          viewBox={"0 0 560 230"}
          width={"100%"}
          role={"img"}
          style={{ display: "block", fontFamily: "inherit", overflow: "visible" }}
          data-native-key="report-1-2715"
          onClick={(event) => ui.activate("report-1-2715", event)}
        >
          {data.lineItem45.map((row) => renderLineItem45[row[0]](ui, row))}
        </svg>
      </div>
      <div
        className={ui.className("report-1-2803", "rv-card")}
        style={{ "--a": "#C08A1E" }}
        data-native-key="report-1-2803"
      >
        <h4 data-native-key="report-1-2804" onClick={(event) => ui.fold("report-1-2804", event)}>
          {ui.text("report-1-2805", "Leads by lead type")}
        </h4>
        <div className={ui.className("report-1-2806", "sub")} data-native-key="report-1-2806">
          {ui.text("report-1-2807", "Open, won and on-hold leads of each type")}
        </div>
        <div className={ui.className("report-1-2808", "rvc-leg")} data-native-key="report-1-2808">
          <span data-native-key="report-1-2809">
            <i style={{ background: "#2F5D8A" }} data-native-key="report-1-2810"></i>
            {ui.text("report-1-2811", "Open")}
          </span>
          <span data-native-key="report-1-2812">
            <i style={{ background: "#2E8B57" }} data-native-key="report-1-2813"></i>
            {ui.text("report-1-2814", "Won")}
          </span>
          <span data-native-key="report-1-2815">
            <i style={{ background: "#D4A017" }} data-native-key="report-1-2816"></i>
            {ui.text("report-1-2817", "On Hold")}
          </span>
        </div>
        <svg
          viewBox={"0 0 560 82"}
          width={"100%"}
          role={"img"}
          style={{ display: "block", fontFamily: "inherit", overflow: "visible" }}
          data-native-key="report-1-2818"
          onClick={(event) => ui.activate("report-1-2818", event)}
        >
          {data.gItem46.map((row) => renderGItem46[row[0]](ui, row))}
        </svg>
      </div>
      <div
        className={ui.className("report-1-2852", "rv-card")}
        style={{ "--a": "#B5462B" }}
        data-native-key="report-1-2852"
      >
        <h4 data-native-key="report-1-2853" onClick={(event) => ui.fold("report-1-2853", event)}>
          {ui.text("report-1-2854", "Leads by owner")}
        </h4>
        <div className={ui.className("report-1-2855", "sub")} data-native-key="report-1-2855">
          {ui.text("report-1-2856", "Open, won and on-hold leads per owner")}
        </div>
        <div className={ui.className("report-1-2857", "rvc-leg")} data-native-key="report-1-2857">
          <span data-native-key="report-1-2858">
            <i style={{ background: "#2F5D8A" }} data-native-key="report-1-2859"></i>
            {ui.text("report-1-2860", "Open")}
          </span>
          <span data-native-key="report-1-2861">
            <i style={{ background: "#2E8B57" }} data-native-key="report-1-2862"></i>
            {ui.text("report-1-2863", "Won")}
          </span>
          <span data-native-key="report-1-2864">
            <i style={{ background: "#D4A017" }} data-native-key="report-1-2865"></i>
            {ui.text("report-1-2866", "On Hold")}
          </span>
        </div>
        <svg
          viewBox={"0 0 560 264"}
          width={"100%"}
          role={"img"}
          style={{ display: "block", fontFamily: "inherit", overflow: "visible" }}
          data-native-key="report-1-2867"
          onClick={(event) => ui.activate("report-1-2867", event)}
        >
          {data.gItem47.map((row) => renderGItem47[row[0]](ui, row))}
        </svg>
      </div>
      <div
        className={ui.className("report-1-2968", "rv-card")}
        style={{ "--a": "#2F5D8A" }}
        data-native-key="report-1-2968"
      >
        <h4 data-native-key="report-1-2969" onClick={(event) => ui.fold("report-1-2969", event)}>
          {ui.text("report-1-2970", "Leads created per month")}
        </h4>
        <div className={ui.className("report-1-2971", "sub")} data-native-key="report-1-2971">
          {ui.text("report-1-2972", "New enquiries entered in Grid")}
        </div>
        <svg
          viewBox={"0 0 560 230"}
          width={"100%"}
          role={"img"}
          style={{ display: "block", fontFamily: "inherit", overflow: "visible" }}
          data-native-key="report-1-2973"
          onClick={(event) => ui.activate("report-1-2973", event)}
        >
          {data.lineItem48.map((row) => renderLineItem48[row[0]](ui, row))}
        </svg>
      </div>
      <div
        className={ui.className("report-1-3043", "rv-card")}
        style={{ "--a": "#6B4E8C" }}
        data-native-key="report-1-3043"
      >
        <h4 data-native-key="report-1-3044" onClick={(event) => ui.fold("report-1-3044", event)}>
          {ui.text("report-1-3045", "LPG volume by stage")}
        </h4>
        <div className={ui.className("report-1-3046", "sub")} data-native-key="report-1-3046">
          {ui.text("report-1-3047", "kg of LPG per month the customer would buy")}
        </div>
        <svg
          viewBox={"0 0 560 186"}
          width={"100%"}
          role={"img"}
          style={{ display: "block", fontFamily: "inherit", overflow: "visible" }}
          data-native-key="report-1-3048"
          onClick={(event) => ui.activate("report-1-3048", event)}
        >
          {data.gItem49.map((row) => renderGItem49[row[0]](ui, row))}
        </svg>
      </div>
      <div
        className={ui.className("report-1-3112", "rv-card")}
        style={{ "--a": "#2E7D74" }}
        data-native-key="report-1-3112"
      >
        <h4 data-native-key="report-1-3113" onClick={(event) => ui.fold("report-1-3113", event)}>
          {ui.text("report-1-3114", "Leads by current fuel")}
        </h4>
        <div className={ui.className("report-1-3115", "sub")} data-native-key="report-1-3115">
          {ui.text("report-1-3116", "Which fuel switch is most common")}
        </div>
        <svg
          viewBox={"0 0 560 186"}
          width={"100%"}
          role={"img"}
          style={{ display: "block", fontFamily: "inherit", overflow: "visible" }}
          data-native-key="report-1-3117"
          onClick={(event) => ui.activate("report-1-3117", event)}
        >
          {data.gItem50.map((row) => renderGItem50[row[0]](ui, row))}
        </svg>
      </div>
      <div
        className={ui.className("report-1-3181", "rv-card")}
        style={{ "--a": "#1B5E3F" }}
        data-native-key="report-1-3181"
      >
        <h4 data-native-key="report-1-3182" onClick={(event) => ui.fold("report-1-3182", event)}>
          {ui.text("report-1-3183", "Leads by source")}
        </h4>
        <div className={ui.className("report-1-3184", "sub")} data-native-key="report-1-3184">
          {ui.text("report-1-3185", "Where each lead came from (Lead source on the lead form)")}
        </div>
        <svg
          viewBox={"0 0 540 190"}
          width={"100%"}
          role={"img"}
          style={{ display: "block", fontFamily: "inherit", overflow: "visible" }}
          data-native-key="report-1-3186"
          onClick={(event) => ui.activate("report-1-3186", event)}
        >
          {data.pathItem51.map((row) => renderPathItem51[row[0]](ui, row))}
        </svg>
      </div>
      <div
        className={ui.className("report-1-3236", "rv-card")}
        style={{ "--a": "#C08A1E" }}
        data-native-key="report-1-3236"
      >
        <h4 data-native-key="report-1-3237" onClick={(event) => ui.fold("report-1-3237", event)}>
          {ui.text("report-1-3238", "Leads by state")}
        </h4>
        <div className={ui.className("report-1-3239", "sub")} data-native-key="report-1-3239">
          {ui.text("report-1-3240", "Count of rows")}
        </div>
        <svg
          viewBox={"0 0 540 190"}
          width={"100%"}
          role={"img"}
          style={{ display: "block", fontFamily: "inherit", overflow: "visible" }}
          data-native-key="report-1-3241"
          onClick={(event) => ui.activate("report-1-3241", event)}
        >
          {data.pathItem52.map((row) => renderPathItem52[row[0]](ui, row))}
        </svg>
      </div>
    </div>
  )
}
