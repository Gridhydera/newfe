import Kpis from "./Kpis"
import Split from "./Split"
import { renderSpanItem3, renderButtonItem4 } from "./rows"
import data from "./data.json"

export default function Content({ ui }) {
  return (
    <div
      className={ui.className("field-activity-checkins-221", "content")}
      data-native-key="field-activity-checkins-221"
    >
      {ui.text("field-activity-checkins-222", "\n        ")}
      <Kpis ui={ui} />
      {ui.text("field-activity-checkins-283", "\n        ")}
      <section
        className={ui.className("field-activity-checkins-284", "alerts")}
        aria-label={"Alerts"}
        data-native-key="field-activity-checkins-284"
      >
        <span
          className={ui.className("field-activity-checkins-285", "mk abs")}
          data-native-key="field-activity-checkins-285"
        >
          {ui.text("field-activity-checkins-286", "3")}
        </span>
        {ui.text("field-activity-checkins-287", "\n          ")}
        <span
          className={ui.className("field-activity-checkins-288", "ttl")}
          data-native-key="field-activity-checkins-288"
        >
          <svg
            width={"16"}
            height={"16"}
            viewBox={"0 0 24 24"}
            fill={"none"}
            stroke={"currentColor"}
            strokeWidth={"2"}
            strokeLinecap={"round"}
            strokeLinejoin={"round"}
            data-native-key="field-activity-checkins-289"
          >
            <path
              d={
                "M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0zM12 9v4M12 17h.01"
              }
              data-native-key="field-activity-checkins-290"
            ></path>
          </svg>
          {ui.text("field-activity-checkins-291", "2 need attention")}
        </span>
        {ui.text("field-activity-checkins-292", "\n          ")}
        <button
          className={ui.className("field-activity-checkins-293", "ab")}
          data-id={"kiran"}
          data-scroll={"map"}
          type={"button"}
          data-native-key="field-activity-checkins-293"
          onClick={(event) => ui.activate("field-activity-checkins-293", event)}
        >
          {ui.text("field-activity-checkins-294", "Anil · stopped 22 min at B.N. Reddy Nagar, no customer nearby")}
        </button>
        {ui.text("field-activity-checkins-295", "\n          ")}
        <button
          className={ui.className("field-activity-checkins-296", "ab")}
          data-id={"suresh"}
          data-scroll={"map"}
          type={"button"}
          data-native-key="field-activity-checkins-296"
          onClick={(event) => ui.activate("field-activity-checkins-296", event)}
        >
          {ui.text("field-activity-checkins-297", "Priya · no location since 11:48")}
        </button>
        {ui.text("field-activity-checkins-298", "\n        ")}
      </section>
      {ui.text("field-activity-checkins-299", "\n        ")}
      <div
        className={ui.className("field-activity-checkins-300", "filters")}
        id={"filters"}
        aria-label={"Filter the team"}
        data-native-key="field-activity-checkins-300"
      >
        {data.spanItem3.map((row) => renderSpanItem3[row[0]](ui, row))}
      </div>
      {ui.text("field-activity-checkins-321", "\n        ")}
      <section
        className={ui.className("field-activity-checkins-322", "cards")}
        id={"cards"}
        aria-label={"Field team"}
        data-native-key="field-activity-checkins-322"
      >
        {data.buttonItem4.map((row) => renderButtonItem4[row[0]](ui, row))}
      </section>
      {ui.text("field-activity-checkins-438", "\n        ")}
      <Split ui={ui} />
      {ui.text("field-activity-checkins-835", "\n      ")}
    </div>
  )
}
