import View from "./View"

export default function Main({ ui }) {
  return (
    <div className={ui.className("leave-appeals-138", "main")} data-native-key="leave-appeals-138">
      {ui.text("leave-appeals-139", "\n  ")}
      <header className={ui.className("leave-appeals-140", "top")} data-native-key="leave-appeals-140">
        {ui.text("leave-appeals-141", "\n    ")}
        <div className={ui.className("leave-appeals-142", "crumb")} id={"crumb"} data-native-key="leave-appeals-142">
          {ui.text("leave-appeals-143", "Workspace › ")}
          <b data-native-key="leave-appeals-144">{ui.text("leave-appeals-145", "Leave Management")}</b>
        </div>
        {ui.text("leave-appeals-146", "\n    ")}
        <div
          className={ui.className("leave-appeals-147", "gsearch")}
          role={"button"}
          tabIndex={"0"}
          title={"Search · ⌘K"}
          data-native-key="leave-appeals-147"
          onClick={(event) => ui.activate("leave-appeals-147", event)}
        >
          <svg
            width={"14"}
            height={"14"}
            viewBox={"0 0 24 24"}
            fill={"none"}
            stroke={"currentColor"}
            strokeWidth={"2"}
            data-native-key="leave-appeals-148"
          >
            <circle cx={"11"} cy={"11"} r={"7"} data-native-key="leave-appeals-149"></circle>
            <path d={"m20 20-3.5-3.5"} data-native-key="leave-appeals-150"></path>
          </svg>
          {ui.text("leave-appeals-151", "Search tasks, leads, people…")}
        </div>
        {ui.text("leave-appeals-152", "\n    ")}
        {ui.text("leave-appeals-153", "\n    ")}
        <div
          className={ui.className("leave-appeals-154", "me")}
          id={"me"}
          role={"button"}
          tabIndex={"0"}
          title={"Account · profile, help, sign out"}
          data-native-key="leave-appeals-154"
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
            data-native-key="leave-appeals-155"
          >
            <path
              d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
              data-native-key="leave-appeals-156"
            ></path>
          </svg>
          <span
            className={ui.className("leave-appeals-157", "avt")}
            title={"Rajender Reddy"}
            style={{ background: "#F29D1B", width: "26px", height: "26px", fontSize: "10px" }}
            data-native-key="leave-appeals-157"
          >
            {ui.identity("initials")}
          </span>
          <div data-native-key="leave-appeals-159">
            <b data-native-key="leave-appeals-160">{ui.identity("name")}</b>
            <small data-native-key="leave-appeals-162">{ui.identity("role")}</small>
          </div>
        </div>
        {ui.text("leave-appeals-164", "\n  ")}
      </header>
      {ui.text("leave-appeals-165", "\n  ")}
      <View ui={ui} />
      {ui.text("leave-appeals-564", "\n")}
    </div>
  )
}
