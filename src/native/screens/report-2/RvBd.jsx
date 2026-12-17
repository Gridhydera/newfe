import {
  renderSpanItem44,
  renderGItem45,
  renderSpanItem46,
  renderLineItem47,
  renderPathItem48,
  renderGItem49,
} from "./rows"
import data from "./data.json"

export default function RvBd({ ui }) {
  return (
    <div className={ui.className("report-2-2697", "rv-bd")} data-native-key="report-2-2697">
      <div
        className={ui.className("report-2-2698", "rv-card")}
        style={{ "--a": "#1B5E3F" }}
        data-native-key="report-2-2698"
      >
        <h4 data-native-key="report-2-2699" onClick={(event) => ui.fold("report-2-2699", event)}>
          {ui.text("report-2-2700", "Result by owner")}
        </h4>
        <div className={ui.className("report-2-2701", "sub")} data-native-key="report-2-2701">
          {ui.text("report-2-2702", "Count of rows")}
        </div>
        <div className={ui.className("report-2-2703", "rvc-leg")} data-native-key="report-2-2703">
          {data.spanItem44.map((row) => renderSpanItem44[row[0]](ui, row))}
        </div>
        <svg
          viewBox={"0 0 560 264"}
          width={"100%"}
          role={"img"}
          style={{ display: "block", fontFamily: "inherit", overflow: "visible" }}
          data-native-key="report-2-2719"
          onClick={(event) => ui.activate("report-2-2719", event)}
        >
          {data.gItem45.map((row) => renderGItem45[row[0]](ui, row))}
        </svg>
      </div>
      <div
        className={ui.className("report-2-2868", "rv-card")}
        style={{ "--a": "#C08A1E" }}
        data-native-key="report-2-2868"
      >
        <h4 data-native-key="report-2-2869" onClick={(event) => ui.fold("report-2-2869", event)}>
          {ui.text("report-2-2870", "Follow-ups by month due")}
        </h4>
        <div className={ui.className("report-2-2871", "sub")} data-native-key="report-2-2871">
          {ui.text("report-2-2872", "Count of rows")}
        </div>
        <div className={ui.className("report-2-2873", "rvc-leg")} data-native-key="report-2-2873">
          {data.spanItem46.map((row) => renderSpanItem46[row[0]](ui, row))}
        </div>
        <svg
          viewBox={"0 0 560 230"}
          width={"100%"}
          role={"img"}
          style={{ display: "block", fontFamily: "inherit", overflow: "visible" }}
          data-native-key="report-2-2886"
          onClick={(event) => ui.activate("report-2-2886", event)}
        >
          {data.lineItem47.map((row) => renderLineItem47[row[0]](ui, row))}
        </svg>
      </div>
      <div
        className={ui.className("report-2-2950", "rv-card")}
        style={{ "--a": "#B5462B" }}
        data-native-key="report-2-2950"
      >
        <h4 data-native-key="report-2-2951" onClick={(event) => ui.fold("report-2-2951", event)}>
          {ui.text("report-2-2952", "Channel used")}
        </h4>
        <div className={ui.className("report-2-2953", "sub")} data-native-key="report-2-2953">
          {ui.text("report-2-2954", "Follow-ups done, by how the customer was reached")}
        </div>
        <svg
          viewBox={"0 0 540 190"}
          width={"100%"}
          role={"img"}
          style={{ display: "block", fontFamily: "inherit", overflow: "visible" }}
          data-native-key="report-2-2955"
          onClick={(event) => ui.activate("report-2-2955", event)}
        >
          {data.pathItem48.map((row) => renderPathItem48[row[0]](ui, row))}
        </svg>
      </div>
      <div
        className={ui.className("report-2-2996", "rv-card")}
        style={{ "--a": "#2F5D8A" }}
        data-native-key="report-2-2996"
      >
        <h4 data-native-key="report-2-2997" onClick={(event) => ui.fold("report-2-2997", event)}>
          {ui.text("report-2-2998", "Average days late, by owner")}
        </h4>
        <div className={ui.className("report-2-2999", "sub")} data-native-key="report-2-2999">
          {ui.text("report-2-3000", "Average days late")}
        </div>
        <svg
          viewBox={"0 0 560 264"}
          width={"100%"}
          role={"img"}
          style={{ display: "block", fontFamily: "inherit", overflow: "visible" }}
          data-native-key="report-2-3001"
          onClick={(event) => ui.activate("report-2-3001", event)}
        >
          {data.gItem49.map((row) => renderGItem49[row[0]](ui, row))}
        </svg>
      </div>
    </div>
  )
}
