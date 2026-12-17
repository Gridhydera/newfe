import Snav2 from "./Snav2"
import Ppbody2 from "./Ppbody2"
import { renderAItem7 } from "./rows"
import data from "./data.json"

export default function V4pg2({ ui }) {
  return (
    <div className={ui.className("people-leave-167", "v4pg")} data-native-key="people-leave-167">
      <div className={ui.className("people-leave-168", "hd")} data-native-key="people-leave-168">
        <div data-native-key="people-leave-169">
          <h1 data-native-key="people-leave-170">
            {ui.heading("people-leave-171", "Pe")}
            <em data-native-key="people-leave-172">{ui.text("people-leave-173", "ople.")}</em>
          </h1>
          <div className={ui.className("people-leave-174", "sub")} data-native-key="people-leave-174">
            {ui.text("people-leave-175", "12 people · 3 offices and the field team in 4 states · 03 Dec 2026")}
          </div>
        </div>
        <div className={ui.className("people-leave-176", "r")} data-native-key="people-leave-176">
          <button
            className={ui.className("people-leave-177", "btn")}
            id={"ppcsv"}
            type={"button"}
            data-native-key="people-leave-177"
            onClick={(event) => ui.activate("people-leave-177", event)}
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
              data-native-key="people-leave-178"
            >
              <path d={"M12 3v12M7 10l5 5 5-5M4 21h16"} data-native-key="people-leave-179"></path>
            </svg>
            {ui.text("people-leave-180", "Download")}
          </button>
          <button
            className={ui.className("people-leave-181", "btn pri")}
            id={"ppadd"}
            type={"button"}
            data-native-key="people-leave-181"
            onClick={(event) => ui.activate("people-leave-181", event)}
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
              data-native-key="people-leave-182"
            >
              <path d={"M12 5v14M5 12h14"} data-native-key="people-leave-183"></path>
            </svg>
            {ui.text("people-leave-184", "Add member")}
          </button>
        </div>
      </div>
      <div className={ui.className("people-leave-185", "v4kp6")} data-native-key="people-leave-185">
        {data.aItem7.map((row) => renderAItem7[row[0]](ui, row))}
      </div>
      <Snav2 ui={ui} />
      <Ppbody2 ui={ui} />
    </div>
  )
}
