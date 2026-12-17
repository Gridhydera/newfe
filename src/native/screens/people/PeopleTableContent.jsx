import { renderAItem1, renderButtonItem2, renderTableRow3 } from "./rows"
import data from "./data.json"

export default function PeopleTableContent({ ui }) {
 return (
<div id={"ppbody"} data-native-key="people-244">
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
          {data.buttonItem2.map((row) => renderButtonItem2[row[0]](ui, row))}
          {ui.peopleActiveKpiChip ? ui.peopleActiveKpiChip() : null}
        </div>
        <div className={ui.className("people-280", "tw")} data-native-key="people-280">
          <table className={ui.className("people-281", "at v4tbl")} data-native-key="people-281">
            <tbody data-native-key="people-282">
              {ui.rows("people-282", <>{data.tableRow3.map((row) => renderTableRow3[row[0]](ui, row))}</>)}
            </tbody>
          </table>
        </div>
 </div>
 )
}
