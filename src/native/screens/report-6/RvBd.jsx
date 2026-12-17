import { renderLineItem44, renderGItem45, renderGItem46, renderGItem47 } from "./rows"
import data from "./data.json"

export default function RvBd({ ui }) {
  return (
    <div className={ui.className("report-6-2688", "rv-bd")} data-native-key="report-6-2688">
      <div
        className={ui.className("report-6-2689", "rv-card")}
        style={{ "--a": "#1B5E3F" }}
        data-native-key="report-6-2689"
      >
        <h4 data-native-key="report-6-2690" onClick={(event) => ui.fold("report-6-2690", event)}>
          {ui.text("report-6-2691", "Check-ins per week")}
        </h4>
        <div className={ui.className("report-6-2692", "sub")} data-native-key="report-6-2692">
          {ui.text("report-6-2693", "Inside vs outside the m site radius")}
        </div>
        <div className={ui.className("report-6-2694", "rvc-leg")} data-native-key="report-6-2694">
          <span data-native-key="report-6-2695">
            <i style={{ background: "#2E8B57" }} data-native-key="report-6-2696"></i>
            {ui.text("report-6-2697", "Yes")}
          </span>
          <span data-native-key="report-6-2698">
            <i style={{ background: "#C0392B" }} data-native-key="report-6-2699"></i>
            {ui.text("report-6-2700", "No")}
          </span>
        </div>
        <svg
          viewBox={"0 0 560 230"}
          width={"100%"}
          role={"img"}
          style={{ display: "block", fontFamily: "inherit", overflow: "visible" }}
          data-native-key="report-6-2701"
          onClick={(event) => ui.activate("report-6-2701", event)}
        >
          {data.lineItem44.map((row) => renderLineItem44[row[0]](ui, row))}
        </svg>
      </div>
      <div
        className={ui.className("report-6-2772", "rv-card")}
        style={{ "--a": "#C08A1E" }}
        data-native-key="report-6-2772"
      >
        <h4 data-native-key="report-6-2773" onClick={(event) => ui.fold("report-6-2773", event)}>
          {ui.text("report-6-2774", "Check-ins by member")}
        </h4>
        <div className={ui.className("report-6-2775", "sub")} data-native-key="report-6-2775">
          {ui.text("report-6-2776", "Count of rows")}
        </div>
        <div className={ui.className("report-6-2777", "rvc-leg")} data-native-key="report-6-2777">
          <span data-native-key="report-6-2778">
            <i style={{ background: "#2E8B57" }} data-native-key="report-6-2779"></i>
            {ui.text("report-6-2780", "Met")}
          </span>
          <span data-native-key="report-6-2781">
            <i style={{ background: "#D4A017" }} data-native-key="report-6-2782"></i>
            {ui.text("report-6-2783", "Partly met")}
          </span>
          <span data-native-key="report-6-2784">
            <i style={{ background: "#C0392B" }} data-native-key="report-6-2785"></i>
            {ui.text("report-6-2786", "Not met")}
          </span>
        </div>
        <svg
          viewBox={"0 0 560 186"}
          width={"100%"}
          role={"img"}
          style={{ display: "block", fontFamily: "inherit", overflow: "visible" }}
          data-native-key="report-6-2787"
          onClick={(event) => ui.activate("report-6-2787", event)}
        >
          {data.gItem45.map((row) => renderGItem45[row[0]](ui, row))}
        </svg>
      </div>
      <div
        className={ui.className("report-6-2879", "rv-card")}
        style={{ "--a": "#B5462B" }}
        data-native-key="report-6-2879"
      >
        <h4 data-native-key="report-6-2880" onClick={(event) => ui.fold("report-6-2880", event)}>
          {ui.text("report-6-2881", "Average minutes on site")}
        </h4>
        <div className={ui.className("report-6-2882", "sub")} data-native-key="report-6-2882">
          {ui.text("report-6-2883", "Average minutes on site")}
        </div>
        <svg
          viewBox={"0 0 560 186"}
          width={"100%"}
          role={"img"}
          style={{ display: "block", fontFamily: "inherit", overflow: "visible" }}
          data-native-key="report-6-2884"
          onClick={(event) => ui.activate("report-6-2884", event)}
        >
          {data.gItem46.map((row) => renderGItem46[row[0]](ui, row))}
        </svg>
      </div>
      <div
        className={ui.className("report-6-2948", "rv-card")}
        style={{ "--a": "#2F5D8A" }}
        data-native-key="report-6-2948"
      >
        <h4 data-native-key="report-6-2949" onClick={(event) => ui.fold("report-6-2949", event)}>
          {ui.text("report-6-2950", "Next step agreed")}
        </h4>
        <div className={ui.className("report-6-2951", "sub")} data-native-key="report-6-2951">
          {ui.text("report-6-2952", "Count of rows")}
        </div>
        <svg
          viewBox={"0 0 560 186"}
          width={"100%"}
          role={"img"}
          style={{ display: "block", fontFamily: "inherit", overflow: "visible" }}
          data-native-key="report-6-2953"
          onClick={(event) => ui.activate("report-6-2953", event)}
        >
          {data.gItem47.map((row) => renderGItem47[row[0]](ui, row))}
        </svg>
      </div>
    </div>
  )
}
