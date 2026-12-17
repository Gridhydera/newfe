import Side from "./tasks-trash/Side"
import Tw from "./tasks-trash/Tw"
import { renderDivItem3, renderButtonItem4 } from "./tasks-trash/rows"
import data from "./tasks-trash/data.json"
// Native JSX migrated from the supplied Grid design. No HTML parser or runtime scripts.
export default function TasksTrashScreen({ ui, shell = false }) {
  if (shell) return <TasksTrashContent ui={ui} />
  return (
    <div className="native-document native-shared" data-native-screen="tasks-trash">
      <Side ui={ui} />
      {ui.text("tasks-trash-137", "\n")}
      <div className={ui.className("tasks-trash-138", "main")} data-native-key="tasks-trash-138">
        {ui.text("tasks-trash-139", "\n  ")}
        <header className={ui.className("tasks-trash-140", "top")} data-native-key="tasks-trash-140">
          {ui.text("tasks-trash-141", "\n    ")}
          <div className={ui.className("tasks-trash-142", "crumb")} id={"crumb"} data-native-key="tasks-trash-142">
            {ui.text("tasks-trash-143", "Workspace › ")}
            <b data-native-key="tasks-trash-144">{ui.text("tasks-trash-145", "Trash")}</b>
          </div>
          {ui.text("tasks-trash-146", "\n    ")}
          <div
            className={ui.className("tasks-trash-147", "gsearch")}
            role={"button"}
            tabIndex={"0"}
            title={"Search · ⌘K"}
            data-native-key="tasks-trash-147"
            onClick={(event) => ui.activate("tasks-trash-147", event)}
          >
            <svg
              width={"14"}
              height={"14"}
              viewBox={"0 0 24 24"}
              fill={"none"}
              stroke={"currentColor"}
              strokeWidth={"2"}
              data-native-key="tasks-trash-148"
            >
              <circle cx={"11"} cy={"11"} r={"7"} data-native-key="tasks-trash-149"></circle>
              <path d={"m20 20-3.5-3.5"} data-native-key="tasks-trash-150"></path>
            </svg>
            {ui.text("tasks-trash-151", "Search tasks, leads, people…")}
          </div>
          {ui.text("tasks-trash-152", "\n    ")}
          {ui.text("tasks-trash-153", "\n    ")}
          <div
            className={ui.className("tasks-trash-154", "me")}
            id={"me"}
            role={"button"}
            tabIndex={"0"}
            title={"Account · profile, help, sign out"}
            data-native-key="tasks-trash-154"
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
              data-native-key="tasks-trash-155"
            >
              <path
                d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                data-native-key="tasks-trash-156"
              ></path>
            </svg>
            <span
              className={ui.className("tasks-trash-157", "avt")}
              title={"Rajender Reddy"}
              style={{ background: "#F29D1B", width: "26px", height: "26px", fontSize: "10px" }}
              data-native-key="tasks-trash-157"
            >
              {ui.identity("initials")}
            </span>
            <div data-native-key="tasks-trash-159">
              <b data-native-key="tasks-trash-160">{ui.identity("name")}</b>
              <small data-native-key="tasks-trash-162">{ui.identity("role")}</small>
            </div>
          </div>
          {ui.text("tasks-trash-164", "\n  ")}
        </header>
        {ui.text("tasks-trash-165", "\n  ")}
        <TasksTrashContent ui={ui} />
        {ui.text("tasks-trash-463", "\n")}
      </div>
      {ui.text("tasks-trash-464", "\n")}
      <div className={ui.className("tasks-trash-465", "toast")} id={"toast"} data-native-key="tasks-trash-465"></div>
      {ui.text("tasks-trash-466", "\n\n\n\n")}
    </div>
  )
}
function TasksTrashContent({ ui }) {
  return (
    <div className={ui.className("tasks-trash-166", "wrap")} id={"view"} data-native-key="tasks-trash-166">
      <div className={ui.className("tasks-trash-167", "hd")} data-native-key="tasks-trash-167">
        <div data-native-key="tasks-trash-168">
          <h1 data-native-key="tasks-trash-169">
            {ui.heading("tasks-trash-170", "Trash ")}
            <em data-native-key="tasks-trash-171">{ui.text("tasks-trash-172", "· 30 days.")}</em>
          </h1>
          <div className={ui.className("tasks-trash-173", "sub")} data-native-key="tasks-trash-173">
            {ui.text(
              "tasks-trash-174",
              "Everything deleted in Grid lands here — leads, tasks, vendors, quotes, items and announcements. Restore puts it back where it was; after 30 days it is deleted for good. Admins see everything and can delete for good.",
            )}
          </div>
        </div>
      </div>
      <div className={ui.className("tasks-trash-175", "kpis dk")} data-native-key="tasks-trash-175">
        {data.divItem3.map((row) => renderDivItem3[row[0]](ui, row))}
      </div>
      <div className={ui.className("tasks-trash-204", "fbar")} data-native-key="tasks-trash-204">
        <div className={ui.className("tasks-trash-205", "fl")} data-native-key="tasks-trash-205">
          <label data-native-key="tasks-trash-206">{ui.text("tasks-trash-207", "Search")}</label>
          <label
            className={ui.className("tasks-trash-208", "pill")}
            style={{ padding: "6px 12px" }}
            data-native-key="tasks-trash-208"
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
              data-native-key="tasks-trash-209"
            >
              <circle cx={"11"} cy={"11"} r={"7"} data-native-key="tasks-trash-210"></circle>
              <path d={"m20 20-3.5-3.5"} data-native-key="tasks-trash-211"></path>
            </svg>
            <input
              id={"trq"}
              placeholder={"Name, person…"}
              style={{ width: "170px" }}
              data-native-key="tasks-trash-212"
              value={ui.value("tasks-trash-212", "")}
              onChange={(event) => ui.change("tasks-trash-212", event.target.value, event)}
            />
          </label>
        </div>
        <div className={ui.className("tasks-trash-213", "fl")} data-native-key="tasks-trash-213">
          <label data-native-key="tasks-trash-214">{ui.text("tasks-trash-215", "Type")}</label>
          <div className={ui.className("tasks-trash-216", "grp")} data-native-key="tasks-trash-216">
            {data.buttonItem4.map((row) => renderButtonItem4[row[0]](ui, row))}
          </div>
        </div>
      </div>
      <Tw ui={ui} />
    </div>
  )
}
