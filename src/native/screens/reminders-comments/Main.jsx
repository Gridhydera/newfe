import View from "./View"

export default function Main({ ui }) {
  return (
    <div className={ui.className("reminders-comments-138", "main")} data-native-key="reminders-comments-138">
      {ui.text("reminders-comments-139", "\n  ")}
      <header className={ui.className("reminders-comments-140", "top")} data-native-key="reminders-comments-140">
        {ui.text("reminders-comments-141", "\n    ")}
        <div
          className={ui.className("reminders-comments-142", "crumb")}
          id={"crumb"}
          data-native-key="reminders-comments-142"
        >
          {ui.text("reminders-comments-143", "Workspace › ")}
          <a
            href={"#"}
            data-lv={"0"}
            data-native-key="reminders-comments-144"
            onClick={(event) => ui.activate("reminders-comments-144", event)}
          >
            {ui.text("reminders-comments-145", "Tasks")}
          </a>
          {ui.text("reminders-comments-146", " › ")}
          <b data-native-key="reminders-comments-147">
            {ui.text("reminders-comments-148", "Send revised quote to MRK Castings")}
          </b>
        </div>
        {ui.text("reminders-comments-149", "\n    ")}
        <div
          className={ui.className("reminders-comments-150", "gsearch")}
          role={"button"}
          tabIndex={"0"}
          title={"Search · ⌘K"}
          data-native-key="reminders-comments-150"
          onClick={(event) => ui.activate("reminders-comments-150", event)}
        >
          <svg
            width={"14"}
            height={"14"}
            viewBox={"0 0 24 24"}
            fill={"none"}
            stroke={"currentColor"}
            strokeWidth={"2"}
            data-native-key="reminders-comments-151"
          >
            <circle cx={"11"} cy={"11"} r={"7"} data-native-key="reminders-comments-152"></circle>
            <path d={"m20 20-3.5-3.5"} data-native-key="reminders-comments-153"></path>
          </svg>
          {ui.text("reminders-comments-154", "Search tasks, leads, people…")}
        </div>
        {ui.text("reminders-comments-155", "\n    ")}
        {ui.text("reminders-comments-156", "\n    ")}
        <div
          className={ui.className("reminders-comments-157", "me")}
          id={"me"}
          role={"button"}
          tabIndex={"0"}
          title={"Account · profile, help, sign out"}
          data-native-key="reminders-comments-157"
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
            data-native-key="reminders-comments-158"
          >
            <path
              d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
              data-native-key="reminders-comments-159"
            ></path>
          </svg>
          <span
            className={ui.className("reminders-comments-160", "avt")}
            title={"Rajender Reddy"}
            style={{ background: "#F29D1B", width: "26px", height: "26px", fontSize: "10px" }}
            data-native-key="reminders-comments-160"
          >
            {ui.identity("initials")}
          </span>
          <div data-native-key="reminders-comments-162">
            <b data-native-key="reminders-comments-163">{ui.identity("name")}</b>
            <small data-native-key="reminders-comments-165">{ui.identity("role")}</small>
          </div>
        </div>
        {ui.text("reminders-comments-167", "\n  ")}
      </header>
      {ui.text("reminders-comments-168", "\n  ")}
      <View ui={ui} />
      {ui.text("reminders-comments-576", "\n")}
    </div>
  )
}
