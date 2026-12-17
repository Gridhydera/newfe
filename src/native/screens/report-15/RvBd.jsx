import { renderGItem43, renderLineItem44, renderLineItem45, renderGItem46, renderPathItem47 } from "./rows"
import data from "./data.json"

export default function RvBd({ ui }) {
  return (
    <div className={ui.className("report-15-2678", "rv-bd")} data-native-key="report-15-2678">
      <div
        className={ui.className("report-15-2679", "rv-card")}
        style={{ "--a": "#1B5E3F" }}
        data-native-key="report-15-2679"
      >
        <h4 data-native-key="report-15-2680" onClick={(event) => ui.fold("report-15-2680", event)}>
          {ui.text("report-15-2681", "Cylinders a month by existing brand")}
        </h4>
        <div className={ui.className("report-15-2682", "sub")} data-native-key="report-15-2682">
          {ui.text("report-15-2683", "Whose customers we are winning")}
        </div>
        <svg
          viewBox={"0 0 560 212"}
          width={"100%"}
          role={"img"}
          style={{ display: "block", fontFamily: "inherit", overflow: "visible" }}
          data-native-key="report-15-2684"
          onClick={(event) => ui.activate("report-15-2684", event)}
        >
          {data.gItem43.map((row) => renderGItem43[row[0]](ui, row))}
        </svg>
      </div>
      <div
        className={ui.className("report-15-2757", "rv-card")}
        style={{ "--a": "#C08A1E" }}
        data-native-key="report-15-2757"
      >
        <h4 data-native-key="report-15-2758" onClick={(event) => ui.fold("report-15-2758", event)}>
          {ui.text("report-15-2759", "Cylinders a month by type")}
        </h4>
        <div className={ui.className("report-15-2760", "sub")} data-native-key="report-15-2760">
          {ui.text("report-15-2761", "Total cylinders / month")}
        </div>
        <svg
          viewBox={"0 0 560 230"}
          width={"100%"}
          role={"img"}
          style={{ display: "block", fontFamily: "inherit", overflow: "visible" }}
          data-native-key="report-15-2762"
          onClick={(event) => ui.activate("report-15-2762", event)}
        >
          {data.lineItem44.map((row) => renderLineItem44[row[0]](ui, row))}
        </svg>
      </div>
      <div
        className={ui.className("report-15-2796", "rv-card")}
        style={{ "--a": "#B5462B" }}
        data-native-key="report-15-2796"
      >
        <h4 data-native-key="report-15-2797" onClick={(event) => ui.fold("report-15-2797", event)}>
          {ui.text("report-15-2798", "Deal value a year by stage")}
        </h4>
        <div className={ui.className("report-15-2799", "sub")} data-native-key="report-15-2799">
          {ui.text("report-15-2800", "Cylinders × our price × 12")}
        </div>
        <svg
          viewBox={"0 0 560 230"}
          width={"100%"}
          role={"img"}
          style={{ display: "block", fontFamily: "inherit", overflow: "visible" }}
          data-native-key="report-15-2801"
          onClick={(event) => ui.activate("report-15-2801", event)}
        >
          {data.lineItem45.map((row) => renderLineItem45[row[0]](ui, row))}
        </svg>
      </div>
      <div
        className={ui.className("report-15-2880", "rv-card")}
        style={{ "--a": "#2F5D8A" }}
        data-native-key="report-15-2880"
      >
        <h4 data-native-key="report-15-2881" onClick={(event) => ui.fold("report-15-2881", event)}>
          {ui.text("report-15-2882", "Leads by business type")}
        </h4>
        <div className={ui.className("report-15-2883", "sub")} data-native-key="report-15-2883">
          {ui.text("report-15-2884", "Retail leads per business type")}
        </div>
        <svg
          viewBox={"0 0 560 238"}
          width={"100%"}
          role={"img"}
          style={{ display: "block", fontFamily: "inherit", overflow: "visible" }}
          data-native-key="report-15-2885"
          onClick={(event) => ui.activate("report-15-2885", event)}
        >
          {data.gItem46.map((row) => renderGItem46[row[0]](ui, row))}
        </svg>
      </div>
      <div
        className={ui.className("report-15-2967", "rv-card")}
        style={{ "--a": "#6B4E8C" }}
        data-native-key="report-15-2967"
      >
        <h4 data-native-key="report-15-2968" onClick={(event) => ui.fold("report-15-2968", event)}>
          {ui.text("report-15-2969", "Deal value a year by owner")}
        </h4>
        <div className={ui.className("report-15-2970", "sub")} data-native-key="report-15-2970">
          {ui.text("report-15-2971", "Total deal value ₹ / year")}
        </div>
        <svg
          viewBox={"0 0 540 190"}
          width={"100%"}
          role={"img"}
          style={{ display: "block", fontFamily: "inherit", overflow: "visible" }}
          data-native-key="report-15-2972"
          onClick={(event) => ui.activate("report-15-2972", event)}
        >
          {data.pathItem47.map((row) => renderPathItem47[row[0]](ui, row))}
        </svg>
      </div>
    </div>
  )
}
