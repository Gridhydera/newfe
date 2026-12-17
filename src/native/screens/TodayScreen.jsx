import Side from "./today/Side"
import V4pg from "./today/V4pg"
// Native JSX migrated from the supplied Grid design. No HTML parser or runtime scripts.
export default function TodayScreen({ ui, shell = false }) {
  if (shell) return <TodayContent ui={ui} />
  return (
    <div className="native-document native-shared" data-native-screen="today">
      <Side ui={ui} />
      {ui.text("today-137", "\n")}
      <div className={ui.className("today-138", "main")} data-native-key="today-138">
        {ui.text("today-139", "\n  ")}
        <header className={ui.className("today-140", "top")} data-native-key="today-140">
          {ui.text("today-141", "\n    ")}
          <div className={ui.className("today-142", "crumb")} id={"crumb"} data-native-key="today-142">
            {ui.text("today-143", "Workspace › ")}
            <b data-native-key="today-144">{ui.text("today-145", "Today")}</b>
          </div>
          {ui.text("today-146", "\n    ")}
          <div
            className={ui.className("today-147", "gsearch")}
            role={"button"}
            tabIndex={"0"}
            title={"Search · ⌘K"}
            data-native-key="today-147"
            onClick={(event) => ui.activate("today-147", event)}
          >
            <svg
              width={"14"}
              height={"14"}
              viewBox={"0 0 24 24"}
              fill={"none"}
              stroke={"currentColor"}
              strokeWidth={"2"}
              data-native-key="today-148"
            >
              <circle cx={"11"} cy={"11"} r={"7"} data-native-key="today-149"></circle>
              <path d={"m20 20-3.5-3.5"} data-native-key="today-150"></path>
            </svg>
            {ui.text("today-151", "Search tasks, leads, people…")}
          </div>
          {ui.text("today-152", "\n    ")}
          {ui.text("today-153", "\n    ")}
          <div
            className={ui.className("today-154", "me")}
            id={"me"}
            role={"button"}
            tabIndex={"0"}
            title={"Account · profile, help, sign out"}
            data-native-key="today-154"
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
              data-native-key="today-155"
            >
              <path
                d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                data-native-key="today-156"
              ></path>
            </svg>
            <span
              className={ui.className("today-157", "avt")}
              title={"Rajender Reddy"}
              style={{ background: "#F29D1B", width: "26px", height: "26px", fontSize: "10px" }}
              data-native-key="today-157"
            >
              {ui.identity("initials")}
            </span>
            <div data-native-key="today-159">
              <b data-native-key="today-160">{ui.identity("name")}</b>
              <small data-native-key="today-162">{ui.identity("role")}</small>
            </div>
          </div>
          {ui.text("today-164", "\n  ")}
        </header>
        {ui.text("today-165", "\n  ")}
        <TodayContent ui={ui} />
        {ui.text("today-786", "\n")}
      </div>
      {ui.text("today-787", "\n")}
      <div className={ui.className("today-788", "toast")} id={"toast"} data-native-key="today-788"></div>
      {ui.text("today-789", "\n\n\n\n")}
    </div>
  )
}
function TodayContent({ ui }) {
  return (
    <div className={ui.className("today-166", "wrap")} id={"view"} data-native-key="today-166">
      <V4pg ui={ui} />
    </div>
  )
}
