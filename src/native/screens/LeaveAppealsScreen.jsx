import Bal from "./leave-appeals/Bal"
import Side from "./leave-appeals/Side"
import Main from "./leave-appeals/Main"
import { renderOption1, renderDivItem2 } from "./leave-appeals/rows"
import data from "./leave-appeals/data.json"
// Native JSX migrated from the supplied Grid design. No HTML parser or runtime scripts.
export default function LeaveAppealsScreen({ ui, shell = false }) {
  if (shell)
    return (
      <div className={ui.className("leave-appeals-166", "wrap")} id={"view"} data-native-key="leave-appeals-166">
        <div className={ui.className("leave-appeals-167", "hd")} data-native-key="leave-appeals-167">
          <div data-native-key="leave-appeals-168">
            <h1 data-native-key="leave-appeals-169">
              {ui.heading("leave-appeals-170", "People ")}
              <em data-native-key="leave-appeals-171">{ui.text("leave-appeals-172", "leaves.")}</em>
            </h1>
            <div className={ui.className("leave-appeals-173", "sub")} data-native-key="leave-appeals-173">
              {ui.text("leave-appeals-174", "Manage holidays and track upcoming team absences")}
            </div>
          </div>
          <div className={ui.className("leave-appeals-175", "r")} data-native-key="leave-appeals-175">
            <button
              className={ui.className("leave-appeals-176", "btn")}
              id={"lvhol"}
              type={"button"}
              data-native-key="leave-appeals-176"
              onClick={(event) => ui.activate("leave-appeals-176", event)}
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
                data-native-key="leave-appeals-177"
              >
                <rect x={"4"} y={"5"} width={"16"} height={"16"} rx={"2"} data-native-key="leave-appeals-178"></rect>
                <path d={"M4 10h16M9 3v4M15 3v4"} data-native-key="leave-appeals-179"></path>
              </svg>
              {ui.text("leave-appeals-180", "Manage holidays")}
            </button>
            <button
              className={ui.className("leave-appeals-181", "btn pri")}
              id={"lvapply"}
              type={"button"}
              data-native-key="leave-appeals-181"
              onClick={(event) => ui.activate("leave-appeals-181", event)}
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
                data-native-key="leave-appeals-182"
              >
                <path d={"M12 5v14M5 12h14"} data-native-key="leave-appeals-183"></path>
              </svg>
              {ui.text("leave-appeals-184", "Apply leave")}
            </button>
          </div>
        </div>
        <div
          style={{ display: "flex", gap: "10px", alignItems: "center", marginBottom: "14px" }}
          data-native-key="leave-appeals-185"
        >
          <b style={{ fontSize: "13px" }} data-native-key="leave-appeals-186">
            {ui.text("leave-appeals-187", "Viewing Balance For:")}
          </b>
          <select
            className={ui.className("leave-appeals-188", "sel")}
            id={"lvwho"}
            data-native-key="leave-appeals-188"
            value={ui.value("leave-appeals-188", "Rajender Reddy")}
            onChange={(event) => ui.change("leave-appeals-188", event.target.value, event)}
          >
            {data.option1.map((row) => renderOption1[row[0]](ui, row))}
          </select>
        </div>
        <Bal ui={ui} />
        {data.divItem2.map((row) => renderDivItem2[row[0]](ui, row))}
      </div>
    )
  return (
    <div className="native-document native-shared" data-native-screen="leave-appeals">
      <Side ui={ui} />
      {ui.text("leave-appeals-137", "\n")}
      <Main ui={ui} />
      {ui.text("leave-appeals-565", "\n")}
      <div
        className={ui.className("leave-appeals-566", "toast")}
        id={"toast"}
        data-native-key="leave-appeals-566"
      ></div>
      {ui.text("leave-appeals-567", "\n\n\n\n")}
    </div>
  )
}
