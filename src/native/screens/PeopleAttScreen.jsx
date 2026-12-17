import Snav from "./people-att/Snav"
import Tw from "./people-att/Tw"
import Side from "./people-att/Side"
import Snav2 from "./people-att/Snav2"
import Tw2 from "./people-att/Tw2"
import { renderAItem1, renderAItem7 } from "./people-att/rows"
import data from "./people-att/data.json"
// Native JSX migrated from the supplied Grid design. No HTML parser or runtime scripts.
export default function PeopleAttScreen({ ui, shell = false }) {
  if (shell)
    return (
      <div className={ui.className("people-att-166", "wrap")} id={"view"} data-native-key="people-att-166">
        <div className={ui.className("people-att-167", "v4pg")} data-native-key="people-att-167">
          <div className={ui.className("people-att-168", "hd")} data-native-key="people-att-168">
            <div data-native-key="people-att-169">
              <h1 data-native-key="people-att-170">
                {ui.heading("people-att-171", "Pe")}
                <em data-native-key="people-att-172">{ui.text("people-att-173", "ople.")}</em>
              </h1>
              <div className={ui.className("people-att-174", "sub")} data-native-key="people-att-174">
                {ui.text("people-att-175", "12 people · 3 offices and the field team in 4 states · 03 Dec 2026")}
              </div>
            </div>
            <div className={ui.className("people-att-176", "r")} data-native-key="people-att-176">
              <button
                className={ui.className("people-att-177", "btn")}
                id={"ppcsv"}
                type={"button"}
                data-native-key="people-att-177"
                onClick={(event) => ui.activate("people-att-177", event)}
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
                  data-native-key="people-att-178"
                >
                  <path d={"M12 3v12M7 10l5 5 5-5M4 21h16"} data-native-key="people-att-179"></path>
                </svg>
                {ui.text("people-att-180", "Download")}
              </button>
              <button
                className={ui.className("people-att-181", "btn pri")}
                id={"ppadd"}
                type={"button"}
                data-native-key="people-att-181"
                onClick={(event) => ui.activate("people-att-181", event)}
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
                  data-native-key="people-att-182"
                >
                  <path d={"M12 5v14M5 12h14"} data-native-key="people-att-183"></path>
                </svg>
                {ui.text("people-att-184", "Add member")}
              </button>
            </div>
          </div>
          <div className={ui.className("people-att-185", "v4kp6")} data-native-key="people-att-185">
            {data.aItem1.map((row) => renderAItem1[row[0]](ui, row))}
          </div>
          <Snav ui={ui} />
          <div id={"ppbody"} data-native-key="people-att-244">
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
        </div>
      </div>
    )
  return (
    <div className="native-document native-shared" data-native-screen="people-att">
      <Side ui={ui} />
      {ui.text("people-att-137", "\n")}
      <div className={ui.className("people-att-138", "main")} data-native-key="people-att-138">
        {ui.text("people-att-139", "\n  ")}
        <header className={ui.className("people-att-140", "top")} data-native-key="people-att-140">
          {ui.text("people-att-141", "\n    ")}
          <div className={ui.className("people-att-142", "crumb")} id={"crumb"} data-native-key="people-att-142">
            {ui.text("people-att-143", "Workspace › ")}
            <b data-native-key="people-att-144">{ui.text("people-att-145", "People")}</b>
          </div>
          {ui.text("people-att-146", "\n    ")}
          <div
            className={ui.className("people-att-147", "gsearch")}
            role={"button"}
            tabIndex={"0"}
            title={"Search · ⌘K"}
            data-native-key="people-att-147"
            onClick={(event) => ui.activate("people-att-147", event)}
          >
            <svg
              width={"14"}
              height={"14"}
              viewBox={"0 0 24 24"}
              fill={"none"}
              stroke={"currentColor"}
              strokeWidth={"2"}
              data-native-key="people-att-148"
            >
              <circle cx={"11"} cy={"11"} r={"7"} data-native-key="people-att-149"></circle>
              <path d={"m20 20-3.5-3.5"} data-native-key="people-att-150"></path>
            </svg>
            {ui.text("people-att-151", "Search tasks, leads, people…")}
          </div>
          {ui.text("people-att-152", "\n    ")}
          {ui.text("people-att-153", "\n    ")}
          <div
            className={ui.className("people-att-154", "me")}
            id={"me"}
            role={"button"}
            tabIndex={"0"}
            title={"Account · profile, help, sign out"}
            data-native-key="people-att-154"
            onClick={(event) => ui.account(event)}
          >
            <svg
              width={"18"}
              height={"18"}
              viewBox={"0 0 24 24"}
              fill={"none"}
              stroke={"#B5472B"}
              strokeWidth={"1.8"}
              strokeLinecap={"round"}
              strokeLinejoin={"round"}
              data-native-key="people-att-155"
            >
              <path
                d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                data-native-key="people-att-156"
              ></path>
            </svg>
            <span
              className={ui.className("people-att-157", "avt")}
              title={"Rajender Reddy"}
              style={{ background: "#F29D1B", width: "26px", height: "26px", fontSize: "10px" }}
              data-native-key="people-att-157"
            >
              {ui.identity("initials")}
            </span>
            <div data-native-key="people-att-159">
              <b data-native-key="people-att-160">{ui.identity("name")}</b>
              <small data-native-key="people-att-162">{ui.identity("role")}</small>
            </div>
          </div>
          {ui.text("people-att-164", "\n  ")}
        </header>
        {ui.text("people-att-165", "\n  ")}
        <div className={ui.className("people-att-166", "wrap")} id={"view"} data-native-key="people-att-166">
          <div className={ui.className("people-att-167", "v4pg")} data-native-key="people-att-167">
            <div className={ui.className("people-att-168", "hd")} data-native-key="people-att-168">
              <div data-native-key="people-att-169">
                <h1 data-native-key="people-att-170">
                  {ui.heading("people-att-171", "Pe")}
                  <em data-native-key="people-att-172">{ui.text("people-att-173", "ople.")}</em>
                </h1>
                <div className={ui.className("people-att-174", "sub")} data-native-key="people-att-174">
                  {ui.text("people-att-175", "12 people · 3 offices and the field team in 4 states · 03 Dec 2026")}
                </div>
              </div>
              <div className={ui.className("people-att-176", "r")} data-native-key="people-att-176">
                <button
                  className={ui.className("people-att-177", "btn")}
                  id={"ppcsv"}
                  type={"button"}
                  data-native-key="people-att-177"
                  onClick={(event) => ui.activate("people-att-177", event)}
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
                    data-native-key="people-att-178"
                  >
                    <path d={"M12 3v12M7 10l5 5 5-5M4 21h16"} data-native-key="people-att-179"></path>
                  </svg>
                  {ui.text("people-att-180", "Download")}
                </button>
                <button
                  className={ui.className("people-att-181", "btn pri")}
                  id={"ppadd"}
                  type={"button"}
                  data-native-key="people-att-181"
                  onClick={(event) => ui.activate("people-att-181", event)}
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
                    data-native-key="people-att-182"
                  >
                    <path d={"M12 5v14M5 12h14"} data-native-key="people-att-183"></path>
                  </svg>
                  {ui.text("people-att-184", "Add member")}
                </button>
              </div>
            </div>
            <div className={ui.className("people-att-185", "v4kp6")} data-native-key="people-att-185">
              {data.aItem7.map((row) => renderAItem7[row[0]](ui, row))}
            </div>
            <Snav2 ui={ui} />
            <div id={"ppbody"} data-native-key="people-att-244">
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
                  max={ui.peopleToday()}

                  data-native-key="people-att-248"
                  value={ui.value("people-att-248", "")}
                  onChange={(event) => ui.change("people-att-248", event.target.value, event)}
                />
                <button
                  className={ui.className("people-att-249", "btn sm")}
                  id={"ppnext"}
                  aria-label={"Next day"}
                  disabled={ui.disabled("people-att-249", true)}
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
              <Tw2 ui={ui} />
            </div>
          </div>
        </div>
        {ui.text("people-att-517", "\n")}
      </div>
      {ui.text("people-att-518", "\n")}
      <div className={ui.className("people-att-519", "toast")} id={"toast"} data-native-key="people-att-519"></div>
      {ui.text("people-att-520", "\n\n\n\n")}
    </div>
  )
}
