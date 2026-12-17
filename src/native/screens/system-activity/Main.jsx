import Wrap from "./Wrap"

export default function Main({ ui }) {
  return (
    <div className={ui.className("system-activity-138", "main")} data-native-key="system-activity-138">
      {ui.text("system-activity-139", "\n  ")}
      <header className={ui.className("system-activity-140", "top")} data-native-key="system-activity-140">
        {ui.text("system-activity-141", "\n    ")}
        <div
          className={ui.className("system-activity-142", "crumb")}
          id={"crumb"}
          data-native-key="system-activity-142"
        >
          {ui.text("system-activity-143", "Workspace › ")}
          <b data-native-key="system-activity-144">{ui.text("system-activity-145", "Activities")}</b>
        </div>
        {ui.text("system-activity-146", "\n    ")}
        <div
          className={ui.className("system-activity-147", "gsearch")}
          role={"button"}
          tabIndex={"0"}
          title={"Search · ⌘K"}
          data-native-key="system-activity-147"
          onClick={(event) => ui.activate("system-activity-147", event)}
        >
          <svg
            width={"14"}
            height={"14"}
            viewBox={"0 0 24 24"}
            fill={"none"}
            stroke={"currentColor"}
            strokeWidth={"2"}
            data-native-key="system-activity-148"
          >
            <circle cx={"11"} cy={"11"} r={"7"} data-native-key="system-activity-149"></circle>
            <path d={"m20 20-3.5-3.5"} data-native-key="system-activity-150"></path>
          </svg>
          {ui.text("system-activity-151", "Search tasks, leads, people…")}
        </div>
        {ui.text("system-activity-152", "\n    ")}
        <div
          className={ui.className("system-activity-153", "me")}
          role={"button"}
          tabIndex={"0"}
          title={"Account · profile, help, sign out"}
          data-native-key="system-activity-153"
          onClick={(event) => ui.activate("system-activity-153", event)}
        >
          <svg
            width={"18"}
            height={"18"}
            viewBox={"0 0 24 24"}
            fill={"none"}
            stroke={"var(--red)"}
            strokeWidth={"1.8"}
            data-native-key="system-activity-154"
          >
            <path
              d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
              data-native-key="system-activity-155"
            ></path>
          </svg>
          <div className={ui.className("system-activity-156", "av")} data-native-key="system-activity-156">
            {ui.text("system-activity-157", "RR")}
          </div>
          <div data-native-key="system-activity-158">
            <b data-native-key="system-activity-159">{ui.text("system-activity-160", "Rajender Reddy")}</b>
            <small data-native-key="system-activity-161">{ui.text("system-activity-162", "Admin")}</small>
          </div>
        </div>
        {ui.text("system-activity-163", "\n  ")}
      </header>
      {ui.text("system-activity-164", "\n\n  ")}
      <Wrap ui={ui} />
      {ui.text("system-activity-1024", "\n")}
    </div>
  )
}
