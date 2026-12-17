import { renderAItem1, renderButtonItem3, renderAItem4 } from "./rows"
import data from "./data.json"

export default function PeopleCardsContent({ ui }) {
 return (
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
          {data.buttonItem3.map((row) => renderButtonItem3[row[0]](ui, row))}
          {ui.peopleActiveKpiChip ? ui.peopleActiveKpiChip() : null}
        </div>
        <div className={ui.className("people-cards-280", "v4cards")} data-native-key="people-cards-280">
          {ui.rows("people-cards-280", <>{data.aItem4.map((row) => renderAItem4[row[0]](ui, row))}</>)}
        </div>
 </div>
 )
}
