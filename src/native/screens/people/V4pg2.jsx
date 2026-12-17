import Snav from "./Snav"
import { renderAItem6, renderButtonItem7, renderTableRow8 } from "./rows"
import data from "./data.json"

export default function V4pg2({ ui }) {
  return (
    <div className={ui.className("people-167", "v4pg")} data-native-key="people-167">
      <div className={ui.className("people-168", "hd")} data-native-key="people-168">
        <div data-native-key="people-169">
          <h1 data-native-key="people-170">
            {ui.heading("people-171", "Pe")}
            <em data-native-key="people-172">{ui.text("people-173", "ople.")}</em>
          </h1>
          <div className={ui.className("people-174", "sub")} data-native-key="people-174">
            {ui.text("people-175", "12 people · 3 offices and the field team in 4 states · 03 Dec 2026")}
          </div>
        </div>
        <div className={ui.className("people-176", "r")} data-native-key="people-176">
          <button
            className={ui.className("people-177", "btn")}
            id={"ppcsv"}
            type={"button"}
            data-native-key="people-177"
            onClick={(event) => ui.activate("people-177", event)}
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
              data-native-key="people-178"
            >
              <path d={"M12 3v12M7 10l5 5 5-5M4 21h16"} data-native-key="people-179"></path>
            </svg>
            {ui.text("people-180", "Download")}
          </button>
          <button
            className={ui.className("people-181", "btn pri")}
            id={"ppadd"}
            type={"button"}
            data-native-key="people-181"
            onClick={(event) => ui.activate("people-181", event)}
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
              data-native-key="people-182"
            >
              <path d={"M12 5v14M5 12h14"} data-native-key="people-183"></path>
            </svg>
            {ui.text("people-184", "Add member")}
          </button>
        </div>
      </div>
      <div className={ui.className("people-185", "v4kp6")} data-native-key="people-185">
        {data.aItem6.map((row) => renderAItem6[row[0]](ui, row))}
      </div>
      <Snav ui={ui} />
      {ui.peopleWorkspaceContent ? ui.peopleWorkspaceContent() : ui.isPeopleCalendar ? ui.peopleCalendar() : <div id={"ppbody"} data-native-key="people-244">
        <div className={ui.className("people-245", "fbar v4fb")} data-native-key="people-245">
          <label
            className={ui.className("people-246", "pill")}
            style={{ padding: "6px 12px" }}
            data-native-key="people-246"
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
              data-native-key="people-247"
            >
              <circle cx={"11"} cy={"11"} r={"7"} data-native-key="people-248"></circle>
              <path d={"m20 20-3.5-3.5"} data-native-key="people-249"></path>
            </svg>
            <input
              id={"ppq"}
              placeholder={"Name, title or city"}
              data-native-key="people-250"
              value={ui.peopleSearch ? ui.peopleSearch() : ui.value("people-250", "")}
              onChange={(event) => ui.change("people-250", event.target.value, event)}
            />
          </label>
          {data.buttonItem7.map((row) => renderButtonItem7[row[0]](ui, row))}
          {ui.peopleActiveKpiChip ? ui.peopleActiveKpiChip() : null}
        </div>
        <div className={ui.className("people-280", "tw")} data-native-key="people-280">
          <table className={ui.className("people-281", "at v4tbl")} data-native-key="people-281">
            <tbody data-native-key="people-282">
              {ui.rows("people-282", <>{data.tableRow8.map((row) => renderTableRow8[row[0]](ui, row))}</>)}
            </tbody>
          </table>
        </div>
      </div>}
    </div>
  )
}
