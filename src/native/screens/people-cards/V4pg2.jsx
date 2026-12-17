import Snav2 from "./Snav2"
import { renderAItem7, renderButtonItem9, renderAItem10 } from "./rows"
import data from "./data.json"

export default function V4pg2({ ui }) {
  return (
    <div className={ui.className("people-cards-167", "v4pg")} data-native-key="people-cards-167">
      <div className={ui.className("people-cards-168", "hd")} data-native-key="people-cards-168">
        <div data-native-key="people-cards-169">
          <h1 data-native-key="people-cards-170">
            {ui.heading("people-cards-171", "Pe")}
            <em data-native-key="people-cards-172">{ui.text("people-cards-173", "ople.")}</em>
          </h1>
          <div className={ui.className("people-cards-174", "sub")} data-native-key="people-cards-174">
            {ui.text("people-cards-175", "12 people · 3 offices and the field team in 4 states · 03 Dec 2026")}
          </div>
        </div>
        <div className={ui.className("people-cards-176", "r")} data-native-key="people-cards-176">
          <button
            className={ui.className("people-cards-177", "btn")}
            id={"ppcsv"}
            type={"button"}
            data-native-key="people-cards-177"
            onClick={(event) => ui.activate("people-cards-177", event)}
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
              data-native-key="people-cards-178"
            >
              <path d={"M12 3v12M7 10l5 5 5-5M4 21h16"} data-native-key="people-cards-179"></path>
            </svg>
            {ui.text("people-cards-180", "Download")}
          </button>
          <button
            className={ui.className("people-cards-181", "btn pri")}
            id={"ppadd"}
            type={"button"}
            data-native-key="people-cards-181"
            onClick={(event) => ui.activate("people-cards-181", event)}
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
              data-native-key="people-cards-182"
            >
              <path d={"M12 5v14M5 12h14"} data-native-key="people-cards-183"></path>
            </svg>
            {ui.text("people-cards-184", "Add member")}
          </button>
        </div>
      </div>
      <div className={ui.className("people-cards-185", "v4kp6")} data-native-key="people-cards-185">
        {data.aItem7.map((row) => renderAItem7[row[0]](ui, row))}
      </div>
      <Snav2 ui={ui} />
      <div id={"ppbody"} data-native-key="people-cards-244">
        <div className={ui.className("people-cards-245", "fbar v4fb")} data-native-key="people-cards-245">
          <label
            className={ui.className("people-cards-246", "pill")}
            style={{ padding: "6px 12px" }}
            data-native-key="people-cards-246"
          >
            <svg
              width={"13"}
              height={"13"}
              viewBox={"0 0 24 24"}
              fill={"none"}
              stroke={"currentColor"}
              strokeWidth={"1.8"}
              strokeLinecap={"round"}
              strokeLinejoin={"round"}
              data-native-key="people-cards-247"
            >
              <circle cx={"11"} cy={"11"} r={"7"} data-native-key="people-cards-248"></circle>
              <path d={"m20 20-3.5-3.5"} data-native-key="people-cards-249"></path>
            </svg>
            <input
              id={"ppq"}
              placeholder={"Name, title or city"}
              data-native-key="people-cards-250"
              value={ui.peopleSearch ? ui.peopleSearch() : ui.value("people-cards-250", "")}
              onChange={(event) => ui.change("people-cards-250", event.target.value, event)}
            />
          </label>
          {data.buttonItem9.map((row) => renderButtonItem9[row[0]](ui, row))}
          {ui.peopleActiveKpiChip ? ui.peopleActiveKpiChip() : null}
        </div>
        <div className={ui.className("people-cards-280", "v4cards")} data-native-key="people-cards-280">
          {ui.rows("people-cards-280", <>{data.aItem10.map((row) => renderAItem10[row[0]](ui, row))}</>)}
        </div>
      </div>
    </div>
  )
}
