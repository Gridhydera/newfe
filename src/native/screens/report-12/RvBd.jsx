import { renderLineItem45, renderGItem46, renderGItem47, renderGItem48 } from "./rows"
import data from "./data.json"

export default function RvBd({ ui }) {
  return (
    <div className={ui.className("report-12-2735", "rv-bd")} data-native-key="report-12-2735">
      <div
        className={ui.className("report-12-2736", "rv-card")}
        style={{ "--a": "#1B5E3F" }}
        data-native-key="report-12-2736"
      >
        <h4 data-native-key="report-12-2737" onClick={(event) => ui.fold("report-12-2737", event)}>
          {ui.text("report-12-2738", "Events per day")}
        </h4>
        <div className={ui.className("report-12-2739", "sub")} data-native-key="report-12-2739">
          {ui.text("report-12-2740", "Count of rows")}
        </div>
        <svg
          viewBox={"0 0 560 230"}
          width={"100%"}
          role={"img"}
          style={{ display: "block", fontFamily: "inherit", overflow: "visible" }}
          data-native-key="report-12-2741"
          onClick={(event) => ui.activate("report-12-2741", event)}
        >
          {data.lineItem45.map((row) => renderLineItem45[row[0]](ui, row))}
        </svg>
      </div>
      <div
        className={ui.className("report-12-2980", "rv-card")}
        style={{ "--a": "#C08A1E" }}
        data-native-key="report-12-2980"
      >
        <h4 data-native-key="report-12-2981" onClick={(event) => ui.fold("report-12-2981", event)}>
          {ui.text("report-12-2982", "Events by module")}
        </h4>
        <div className={ui.className("report-12-2983", "sub")} data-native-key="report-12-2983">
          {ui.text("report-12-2984", "Count of rows")}
        </div>
        <svg
          viewBox={"0 0 560 238"}
          width={"100%"}
          role={"img"}
          style={{ display: "block", fontFamily: "inherit", overflow: "visible" }}
          data-native-key="report-12-2985"
          onClick={(event) => ui.activate("report-12-2985", event)}
        >
          {data.gItem46.map((row) => renderGItem46[row[0]](ui, row))}
        </svg>
      </div>
      <div
        className={ui.className("report-12-3067", "rv-card")}
        style={{ "--a": "#B5462B" }}
        data-native-key="report-12-3067"
      >
        <h4 data-native-key="report-12-3068" onClick={(event) => ui.fold("report-12-3068", event)}>
          {ui.text("report-12-3069", "Events by user")}
        </h4>
        <div className={ui.className("report-12-3070", "sub")} data-native-key="report-12-3070">
          {ui.text("report-12-3071", "Count of rows")}
        </div>
        <div className={ui.className("report-12-3072", "rvc-leg")} data-native-key="report-12-3072">
          <span data-native-key="report-12-3073">
            <i style={{ background: "#1B5E3F" }} data-native-key="report-12-3074"></i>
            {ui.text("report-12-3075", "Web")}
          </span>
          <span data-native-key="report-12-3076">
            <i style={{ background: "#C08A1E" }} data-native-key="report-12-3077"></i>
            {ui.text("report-12-3078", "Android")}
          </span>
          <span data-native-key="report-12-3079">
            <i style={{ background: "#2F5D8A" }} data-native-key="report-12-3080"></i>
            {ui.text("report-12-3081", "iOS")}
          </span>
        </div>
        <svg
          viewBox={"0 0 560 316"}
          width={"100%"}
          role={"img"}
          style={{ display: "block", fontFamily: "inherit", overflow: "visible" }}
          data-native-key="report-12-3082"
          onClick={(event) => ui.activate("report-12-3082", event)}
        >
          {data.gItem47.map((row) => renderGItem47[row[0]](ui, row))}
        </svg>
      </div>
      <div
        className={ui.className("report-12-3239", "rv-card")}
        style={{ "--a": "#2F5D8A" }}
        data-native-key="report-12-3239"
      >
        <h4 data-native-key="report-12-3240" onClick={(event) => ui.fold("report-12-3240", event)}>
          {ui.text("report-12-3241", "Action mix")}
        </h4>
        <div className={ui.className("report-12-3242", "sub")} data-native-key="report-12-3242">
          {ui.text("report-12-3243", "Count of rows")}
        </div>
        <svg
          viewBox={"0 0 560 316"}
          width={"100%"}
          role={"img"}
          style={{ display: "block", fontFamily: "inherit", overflow: "visible" }}
          data-native-key="report-12-3244"
          onClick={(event) => ui.activate("report-12-3244", event)}
        >
          {data.gItem48.map((row) => renderGItem48[row[0]](ui, row))}
        </svg>
      </div>
    </div>
  )
}
