import V4prof from "./V4prof"
import { renderDivItem2, renderDivItem3, renderDivItem4 } from "./rows"
import data from "./data.json"

export default function V4pg({ ui }) {
  return (
    <div className={ui.className("people-detail-170", "v4pg")} data-native-key="people-detail-170">
      <button
        className={ui.className("people-detail-171", "back")}
        data-back={"1"}
        type={"button"}
        data-native-key="people-detail-171"
        onClick={(event) => ui.activate("people-detail-171", event)}
      >
        <svg
          width={"14"}
          height={"14"}
          viewBox={"0 0 24 24"}
          fill={"none"}
          stroke={"currentColor"}
          strokeWidth={"1.8"}
          strokeLinecap={"round"}
          strokeLinejoin={"round"}
          data-native-key="people-detail-172"
        >
          <path d={"M19 12H5M11 18l-6-6 6-6"} data-native-key="people-detail-173"></path>
        </svg>
        {ui.text("people-detail-174", " ← Back to People")}
      </button>
      <V4prof ui={ui} />
      <div className={ui.className("people-detail-231", "v4pb")} data-native-key="people-detail-231">
        <div className={ui.className("people-detail-232", "v4kp4")} data-native-key="people-detail-232">
          {data.divItem2.map((row) => renderDivItem2[row[0]](ui, row))}
        </div>
        <section
          className={ui.className("people-detail-261", "v4card")}
          id={"pf-sales"}
          data-native-key="people-detail-261"
        >
          <div className={ui.className("people-detail-262", "v4ch")} data-native-key="people-detail-262">
            <h3 data-native-key="people-detail-263" onClick={(event) => ui.fold("people-detail-263", event)}>
              {ui.text("people-detail-264", "Sales · last 6 months")}
            </h3>
            <a
              href={"#"}
              className={ui.className("people-detail-265", "v4l")}
              data-pfopen={"reports"}
              data-native-key="people-detail-265"
              onClick={(event) => ui.activate("people-detail-265", event)}
            >
              {ui.text("people-detail-266", "Reports →")}
            </a>
          </div>
          <div className={ui.className("people-detail-267", "v4kp4")} data-native-key="people-detail-267">
            {data.divItem3.map((row) => renderDivItem3[row[0]](ui, row))}
          </div>
        </section>
        <section
          className={ui.className("people-detail-288", "v4card")}
          id={"pf-leads"}
          data-native-key="people-detail-288"
        >
          {data.divItem4.map((row) => renderDivItem4[row[0]](ui, row))}
        </section>
      </div>
    </div>
  )
}
