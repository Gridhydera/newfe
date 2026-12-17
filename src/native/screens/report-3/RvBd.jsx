import RvCard from "./RvCard"
import { renderLineItem44, renderSpanItem45, renderGItem46, renderLineItem47 } from "./rows"
import data from "./data.json"

export default function RvBd({ ui }) {
  return (
    <div className={ui.className("report-3-2703", "rv-bd")} data-native-key="report-3-2703">
      <div
        className={ui.className("report-3-2704", "rv-card")}
        style={{ "--a": "#1B5E3F" }}
        data-native-key="report-3-2704"
      >
        <h4 data-native-key="report-3-2705" onClick={(event) => ui.fold("report-3-2705", event)}>
          {ui.text("report-3-2706", "Tasks by status")}
        </h4>
        <div className={ui.className("report-3-2707", "sub")} data-native-key="report-3-2707">
          {ui.text("report-3-2708", "Count of rows")}
        </div>
        <svg
          viewBox={"0 0 560 230"}
          width={"100%"}
          role={"img"}
          style={{ display: "block", fontFamily: "inherit", overflow: "visible" }}
          data-native-key="report-3-2709"
          onClick={(event) => ui.activate("report-3-2709", event)}
        >
          {data.lineItem44.map((row) => renderLineItem44[row[0]](ui, row))}
        </svg>
      </div>
      <div
        className={ui.className("report-3-2761", "rv-card")}
        style={{ "--a": "#C08A1E" }}
        data-native-key="report-3-2761"
      >
        <h4 data-native-key="report-3-2762" onClick={(event) => ui.fold("report-3-2762", event)}>
          {ui.text("report-3-2763", "Open work by assignee")}
        </h4>
        <div className={ui.className("report-3-2764", "sub")} data-native-key="report-3-2764">
          {ui.text("report-3-2765", "Count of rows")}
        </div>
        <div className={ui.className("report-3-2766", "rvc-leg")} data-native-key="report-3-2766">
          {data.spanItem45.map((row) => renderSpanItem45[row[0]](ui, row))}
        </div>
        <svg
          viewBox={"0 0 560 264"}
          width={"100%"}
          role={"img"}
          style={{ display: "block", fontFamily: "inherit", overflow: "visible" }}
          data-native-key="report-3-2779"
          onClick={(event) => ui.activate("report-3-2779", event)}
        >
          {data.gItem46.map((row) => renderGItem46[row[0]](ui, row))}
        </svg>
      </div>
      <div
        className={ui.className("report-3-2890", "rv-card")}
        style={{ "--a": "#B5462B" }}
        data-native-key="report-3-2890"
      >
        <h4 data-native-key="report-3-2891" onClick={(event) => ui.fold("report-3-2891", event)}>
          {ui.text("report-3-2892", "Tasks by priority")}
        </h4>
        <div className={ui.className("report-3-2893", "sub")} data-native-key="report-3-2893">
          {ui.text("report-3-2894", "Count of rows")}
        </div>
        <svg
          viewBox={"0 0 560 230"}
          width={"100%"}
          role={"img"}
          style={{ display: "block", fontFamily: "inherit", overflow: "visible" }}
          data-native-key="report-3-2895"
          onClick={(event) => ui.activate("report-3-2895", event)}
        >
          {data.lineItem47.map((row) => renderLineItem47[row[0]](ui, row))}
        </svg>
      </div>
      <RvCard ui={ui} />
    </div>
  )
}
