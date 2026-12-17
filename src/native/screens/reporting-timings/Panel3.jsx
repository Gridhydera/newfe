import { renderOption10 } from "./rows"
import data from "./data.json"

export default function Panel3({ ui }) {
  return (
    <div
      className={ui.className("reporting-timings-933", "panel")}
      style={{ padding: "16px 18px" }}
      data-native-key="reporting-timings-933"
    >
      <h3 data-native-key="reporting-timings-934" onClick={(event) => ui.fold("reporting-timings-934", event)}>
        {ui.text("reporting-timings-935", "Check how a day will be marked")}
      </h3>
      <div
        style={{ display: "grid", gridTemplateColumns: "1.3fr 1fr 1fr", gap: "8px" }}
        data-native-key="reporting-timings-936"
      >
        <div className={ui.className("reporting-timings-937", "fl")} data-native-key="reporting-timings-937">
          <label data-native-key="reporting-timings-938">{ui.text("reporting-timings-939", "Person")}</label>
          <select
            className={ui.className("reporting-timings-940", "sel")}
            id={"ckr"}
            data-native-key="reporting-timings-940"
            value={ui.value("reporting-timings-940", "Sneha Verma")}
            onChange={(event) => ui.change("reporting-timings-940", event.target.value, event)}
          >
            {data.option10.map((row) => renderOption10[row[0]](ui, row))}
          </select>
        </div>
        <div className={ui.className("reporting-timings-965", "fl")} data-native-key="reporting-timings-965">
          <label data-native-key="reporting-timings-966">{ui.text("reporting-timings-967", "Check-in")}</label>
          <input
            type={"time"}
            className={ui.className("reporting-timings-968", "inp")}
            id={"cki"}
            data-native-key="reporting-timings-968"
            value={ui.value("reporting-timings-968", "09:14")}
            onChange={(event) => ui.change("reporting-timings-968", event.target.value, event)}
          />
        </div>
        <div className={ui.className("reporting-timings-969", "fl")} data-native-key="reporting-timings-969">
          <label data-native-key="reporting-timings-970">{ui.text("reporting-timings-971", "Check-out")}</label>
          <input
            type={"time"}
            className={ui.className("reporting-timings-972", "inp")}
            id={"cko"}
            data-native-key="reporting-timings-972"
            value={ui.value("reporting-timings-972", "17:40")}
            onChange={(event) => ui.change("reporting-timings-972", event.target.value, event)}
          />
        </div>
      </div>
      <div
        className={ui.className("reporting-timings-973", "note")}
        style={{ marginTop: "8px" }}
        data-native-key="reporting-timings-973"
      >
        {ui.text("reporting-timings-974", "Sneha Verma · 09:00 am – 06:00 pm · 10 min grace")}
      </div>
      <div className={ui.className("reporting-timings-975", "res late")} data-native-key="reporting-timings-975">
        <svg
          width={"14"}
          height={"14"}
          viewBox={"0 0 24 24"}
          fill={"none"}
          stroke={"currentColor"}
          strokeWidth={"1.8"}
          strokeLinecap={"round"}
          strokeLinejoin={"round"}
          data-native-key="reporting-timings-976"
        >
          <path d={"M12 3 2 21h20zM12 10v5M12 18v.5"} data-native-key="reporting-timings-977"></path>
        </svg>
        {ui.text("reporting-timings-978", "Late by 14 min — Sneha’s grace ended at 09:10 am")}
      </div>
      <div className={ui.className("reporting-timings-979", "res late")} data-native-key="reporting-timings-979">
        <svg
          width={"14"}
          height={"14"}
          viewBox={"0 0 24 24"}
          fill={"none"}
          stroke={"currentColor"}
          strokeWidth={"1.8"}
          strokeLinecap={"round"}
          strokeLinejoin={"round"}
          data-native-key="reporting-timings-980"
        >
          <path d={"M12 3 2 21h20zM12 10v5M12 18v.5"} data-native-key="reporting-timings-981"></path>
        </svg>
        {ui.text("reporting-timings-982", "Early leave by 20 min — Sneha’s shift ends 06:00 pm")}
      </div>
    </div>
  )
}
