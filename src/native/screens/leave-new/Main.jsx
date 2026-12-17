import View from "./View"

export default function Main({ ui }) {
  return (
    <div className={ui.className("leave-new-138", "main")} data-native-key="leave-new-138">
      {ui.text("leave-new-139", "\n  ")}
      <header className={ui.className("leave-new-140", "top")} data-native-key="leave-new-140">
        {ui.text("leave-new-141", "\n    ")}
        <div className={ui.className("leave-new-142", "crumb")} id={"crumb"} data-native-key="leave-new-142">
          {ui.text("leave-new-143", "Workspace › ")}
          <a
            href={"#"}
            data-lv={"0"}
            data-native-key="leave-new-144"
            onClick={(event) => ui.activate("leave-new-144", event)}
          >
            {ui.text("leave-new-145", "Leave Management")}
          </a>
          {ui.text("leave-new-146", " › ")}
          <b data-native-key="leave-new-147">{ui.text("leave-new-148", "Apply leave")}</b>
        </div>
        {ui.text("leave-new-149", "\n    ")}
        <div
          className={ui.className("leave-new-150", "gsearch")}
          role={"button"}
          tabIndex={"0"}
          title={"Search · ⌘K"}
          data-native-key="leave-new-150"
          onClick={(event) => ui.activate("leave-new-150", event)}
        >
          <svg
            width={"14"}
            height={"14"}
            viewBox={"0 0 24 24"}
            fill={"none"}
            stroke={"currentColor"}
            strokeWidth={"2"}
            data-native-key="leave-new-151"
          >
            <circle cx={"11"} cy={"11"} r={"7"} data-native-key="leave-new-152"></circle>
            <path d={"m20 20-3.5-3.5"} data-native-key="leave-new-153"></path>
          </svg>
          {ui.text("leave-new-154", "Search tasks, leads, people…")}
        </div>
        {ui.text("leave-new-155", "\n    ")}
        {ui.text("leave-new-156", "\n    ")}
        <div
          className={ui.className("leave-new-157", "me")}
          id={"me"}
          role={"button"}
          tabIndex={"0"}
          title={"Account · profile, help, sign out"}
          data-native-key="leave-new-157"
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
            data-native-key="leave-new-158"
          >
            <path
              d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
              data-native-key="leave-new-159"
            ></path>
          </svg>
          <span
            className={ui.className("leave-new-160", "avt")}
            title={"Rajender Reddy"}
            style={{ background: "#F29D1B", width: "26px", height: "26px", fontSize: "10px" }}
            data-native-key="leave-new-160"
          >
            {ui.identity("initials")}
          </span>
          <div data-native-key="leave-new-162">
            <b data-native-key="leave-new-163">{ui.identity("name")}</b>
            <small data-native-key="leave-new-165">{ui.identity("role")}</small>
          </div>
        </div>
        {ui.text("leave-new-167", "\n  ")}
      </header>
      {ui.text("leave-new-168", "\n  ")}
      <View ui={ui} />
      {ui.text("leave-new-305", "\n")}
    </div>
  )
}
