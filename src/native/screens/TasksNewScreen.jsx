import Side from "./tasks-new/Side"
import V4pg from "./tasks-new/V4pg"
// Native JSX migrated from the supplied Grid design. No HTML parser or runtime scripts.
export default function TasksNewScreen({ ui, shell = false }) {
  if (shell) return <TasksNewContent ui={ui} />
  return (
    <div className="native-document native-shared" data-native-screen="tasks-new">
      <Side ui={ui} />
      {ui.text("tasks-new-137", "\n")}
      <div className={ui.className("tasks-new-138", "main")} data-native-key="tasks-new-138">
        {ui.text("tasks-new-139", "\n  ")}
        <header className={ui.className("tasks-new-140", "top")} data-native-key="tasks-new-140">
          {ui.text("tasks-new-141", "\n    ")}
          <div className={ui.className("tasks-new-142", "crumb")} id={"crumb"} data-native-key="tasks-new-142">
            {ui.text("tasks-new-143", "Workspace › ")}
            <a
              href={"#"}
              data-lv={"0"}
              data-native-key="tasks-new-144"
              onClick={(event) => ui.activate("tasks-new-144", event)}
            >
              {ui.text("tasks-new-145", "Tasks")}
            </a>
            {ui.text("tasks-new-146", " › ")}
            <b data-native-key="tasks-new-147">{ui.text("tasks-new-148", "New task")}</b>
          </div>
          {ui.text("tasks-new-149", "\n    ")}
          <div
            className={ui.className("tasks-new-150", "gsearch")}
            role={"button"}
            tabIndex={"0"}
            title={"Search · ⌘K"}
            data-native-key="tasks-new-150"
            onClick={(event) => ui.activate("tasks-new-150", event)}
          >
            <svg
              width={"14"}
              height={"14"}
              viewBox={"0 0 24 24"}
              fill={"none"}
              stroke={"currentColor"}
              strokeWidth={"2"}
              data-native-key="tasks-new-151"
            >
              <circle cx={"11"} cy={"11"} r={"7"} data-native-key="tasks-new-152"></circle>
              <path d={"m20 20-3.5-3.5"} data-native-key="tasks-new-153"></path>
            </svg>
            {ui.text("tasks-new-154", "Search tasks, leads, people…")}
          </div>
          {ui.text("tasks-new-155", "\n    ")}
          {ui.text("tasks-new-156", "\n    ")}
          <div
            className={ui.className("tasks-new-157", "me")}
            id={"me"}
            role={"button"}
            tabIndex={"0"}
            title={"Account · profile, help, sign out"}
            data-native-key="tasks-new-157"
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
              data-native-key="tasks-new-158"
            >
              <path
                d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                data-native-key="tasks-new-159"
              ></path>
            </svg>
            <span
              className={ui.className("tasks-new-160", "avt")}
              title={"Rajender Reddy"}
              style={{ background: "#F29D1B", width: "26px", height: "26px", fontSize: "10px" }}
              data-native-key="tasks-new-160"
            >
              {ui.identity("initials")}
            </span>
            <div data-native-key="tasks-new-162">
              <b data-native-key="tasks-new-163">{ui.identity("name")}</b>
              <small data-native-key="tasks-new-165">{ui.identity("role")}</small>
            </div>
          </div>
          {ui.text("tasks-new-167", "\n  ")}
        </header>
        {ui.text("tasks-new-168", "\n  ")}
        <TasksNewContent ui={ui} />
        {ui.text("tasks-new-369", "\n")}
      </div>
      {ui.text("tasks-new-370", "\n")}
      <div className={ui.className("tasks-new-371", "toast")} id={"toast"} data-native-key="tasks-new-371"></div>
      {ui.text("tasks-new-372", "\n\n\n\n")}
    </div>
  )
}
function TasksNewContent({ ui }) {
  return (
    <div className={ui.className("tasks-new-169", "wrap")} id={"view"} data-native-key="tasks-new-169">
      <V4pg ui={ui} />
    </div>
  )
}
