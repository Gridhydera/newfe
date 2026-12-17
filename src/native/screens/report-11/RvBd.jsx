import {
  renderSpanItem45,
  renderLineItem46,
  renderLineItem47,
  renderSpanItem48,
  renderGItem49,
  renderPathItem50,
} from "./rows"
import data from "./data.json"

export default function RvBd({ ui }) {
  return (
    <div className={ui.className("report-11-2702", "rv-bd")} data-native-key="report-11-2702">
      <div
        className={ui.className("report-11-2703", "rv-card")}
        style={{ "--a": "#1B5E3F" }}
        data-native-key="report-11-2703"
      >
        <h4 data-native-key="report-11-2704" onClick={(event) => ui.fold("report-11-2704", event)}>
          {ui.text("report-11-2705", "Proposals per month, by status")}
        </h4>
        <div className={ui.className("report-11-2706", "sub")} data-native-key="report-11-2706">
          {ui.text("report-11-2707", "Count of rows")}
        </div>
        <div className={ui.className("report-11-2708", "rvc-leg")} data-native-key="report-11-2708">
          {data.spanItem45.map((row) => renderSpanItem45[row[0]](ui, row))}
        </div>
        <svg
          viewBox={"0 0 560 230"}
          width={"100%"}
          role={"img"}
          style={{ display: "block", fontFamily: "inherit", overflow: "visible" }}
          data-native-key="report-11-2721"
          onClick={(event) => ui.activate("report-11-2721", event)}
        >
          {data.lineItem46.map((row) => renderLineItem46[row[0]](ui, row))}
        </svg>
      </div>
      <div
        className={ui.className("report-11-2794", "rv-card")}
        style={{ "--a": "#C08A1E" }}
        data-native-key="report-11-2794"
      >
        <h4 data-native-key="report-11-2795" onClick={(event) => ui.fold("report-11-2795", event)}>
          {ui.text("report-11-2796", "LPG price used in proposals")}
        </h4>
        <div className={ui.className("report-11-2797", "sub")} data-native-key="report-11-2797">
          {ui.text("report-11-2798", "₹/kg — follows the price basis in force when each was sent")}
        </div>
        <svg
          viewBox={"0 0 560 230"}
          width={"100%"}
          role={"img"}
          style={{ display: "block", fontFamily: "inherit", overflow: "visible" }}
          data-native-key="report-11-2799"
          onClick={(event) => ui.activate("report-11-2799", event)}
        >
          {data.lineItem47.map((row) => renderLineItem47[row[0]](ui, row))}
        </svg>
      </div>
      <div
        className={ui.className("report-11-2860", "rv-card")}
        style={{ "--a": "#B5462B" }}
        data-native-key="report-11-2860"
      >
        <h4 data-native-key="report-11-2861" onClick={(event) => ui.fold("report-11-2861", event)}>
          {ui.text("report-11-2862", "Proposals by owner")}
        </h4>
        <div className={ui.className("report-11-2863", "sub")} data-native-key="report-11-2863">
          {ui.text("report-11-2864", "Count of rows")}
        </div>
        <div className={ui.className("report-11-2865", "rvc-leg")} data-native-key="report-11-2865">
          {data.spanItem48.map((row) => renderSpanItem48[row[0]](ui, row))}
        </div>
        <svg
          viewBox={"0 0 560 160"}
          width={"100%"}
          role={"img"}
          style={{ display: "block", fontFamily: "inherit", overflow: "visible" }}
          data-native-key="report-11-2878"
          onClick={(event) => ui.activate("report-11-2878", event)}
        >
          {data.gItem49.map((row) => renderGItem49[row[0]](ui, row))}
        </svg>
      </div>
      <div
        className={ui.className("report-11-2949", "rv-card")}
        style={{ "--a": "#2F5D8A" }}
        data-native-key="report-11-2949"
      >
        <h4 data-native-key="report-11-2950" onClick={(event) => ui.fold("report-11-2950", event)}>
          {ui.text("report-11-2951", "Saving offered by fuel replaced")}
        </h4>
        <div className={ui.className("report-11-2952", "sub")} data-native-key="report-11-2952">
          {ui.text("report-11-2953", "Total saving ₹/month")}
        </div>
        <svg
          viewBox={"0 0 540 190"}
          width={"100%"}
          role={"img"}
          style={{ display: "block", fontFamily: "inherit", overflow: "visible" }}
          data-native-key="report-11-2954"
          onClick={(event) => ui.activate("report-11-2954", event)}
        >
          {data.pathItem50.map((row) => renderPathItem50[row[0]](ui, row))}
        </svg>
      </div>
    </div>
  )
}
