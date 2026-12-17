import Tw from "./Tw"
export default function PeopleAttendanceContent({ ui }) { return (
<div id={"ppbody"} data-native-key="people-att-244">
<div className="people-background-status" role="status">{ui.peopleAttendanceUpdating() ? "Updating attendance…" : ""}</div>
            <div className={ui.className("people-att-245", "fbar v4fb")} data-native-key="people-att-245">
              <button
                className={ui.className("people-att-246", "btn sm")}
                id={"ppprev"}
                aria-label={"Previous day"}
                type={"button"}
                data-native-key="people-att-246"
                onClick={(event) => ui.activate("people-att-246", event)}
              >
                {ui.text("people-att-247", "‹")}
              </button>
              <input
                type={"date"}
                className={ui.className("people-att-248", "inp")}
                id={"ppday"}
                max={ui.peopleTodayDate ? ui.peopleTodayDate() : undefined}
                min={"2020-01-01"}
                data-native-key="people-att-248"
                value={ui.peopleAttendanceDate ? ui.peopleAttendanceDate() : ui.value("people-att-248", "")}
                onChange={(event) => ui.change("people-att-248", event.target.value, event)}
              />
              <button
                className={ui.className("people-att-249", "btn sm")}
                id={"ppnext"}
                aria-label={"Next day"}
                disabled={ui.peopleNextDayDisabled ? ui.peopleNextDayDisabled() : ui.disabled("people-att-249", true)}
                type={"button"}
                data-native-key="people-att-249"
                onClick={(event) => ui.activate("people-att-249", event)}
              >
                {ui.text("people-att-250", "›")}
              </button>
              <b style={{ marginLeft: "6px" }} data-native-key="people-att-251">
                {ui.text("people-att-252", "Thu 03 Dec 2026")}
              </b>
              <span className={ui.className("people-att-253", "note")} data-native-key="people-att-253">
                {ui.text("people-att-254", "as of 08:05 pm")}
              </span>
              <span
                className={ui.className("people-att-255", "note")}
                style={{ marginLeft: "auto" }}
                data-native-key="people-att-255"
              >
                {ui.text("people-att-256", "Present 8 · Late 2 · On leave 1 · Absent 1")}
              </span>
              <button
                className={ui.className("people-att-257", "btn sm")}
                id={"ppattcsv"}
                type={"button"}
                data-native-key="people-att-257"
                onClick={(event) => ui.activate("people-att-257", event)}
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
                  data-native-key="people-att-258"
                >
                  <path d={"M12 3v12M7 10l5 5 5-5M4 21h16"} data-native-key="people-att-259"></path>
                </svg>
                {ui.text("people-att-260", "Download")}
              </button>
            </div>
            <Tw ui={ui} />
</div>
) }
