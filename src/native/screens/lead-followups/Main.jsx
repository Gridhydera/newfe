import View from "./View"

export default function Main({ ui }) {
  return (
    <div className={ui.className("lead-followups-138", "main")} data-native-key="lead-followups-138">
      {ui.text("lead-followups-139", "\n  ")}
      <header className={ui.className("lead-followups-140", "top")} data-native-key="lead-followups-140">
        {ui.text("lead-followups-141", "\n    ")}
        <div className={ui.className("lead-followups-142", "crumb")} id={"crumb"} data-native-key="lead-followups-142">
          {ui.text("lead-followups-143", "Workspace › ")}
          <b data-native-key="lead-followups-144">{ui.text("lead-followups-145", "Leads")}</b>
        </div>
        {ui.text("lead-followups-146", "\n    ")}
        <div
          className={ui.className("lead-followups-147", "gsearch")}
          role={"button"}
          tabIndex={"0"}
          title={"Search · ⌘K"}
          data-native-key="lead-followups-147"
          onClick={(event) => ui.activate("lead-followups-147", event)}
        >
          <svg
            width={"14"}
            height={"14"}
            viewBox={"0 0 24 24"}
            fill={"none"}
            stroke={"currentColor"}
            strokeWidth={"2"}
            data-native-key="lead-followups-148"
          >
            <circle cx={"11"} cy={"11"} r={"7"} data-native-key="lead-followups-149"></circle>
            <path d={"m20 20-3.5-3.5"} data-native-key="lead-followups-150"></path>
          </svg>
          {ui.text("lead-followups-151", "Search tasks, leads, people…")}
        </div>
        {ui.text("lead-followups-152", "\n    ")}
        {ui.text("lead-followups-153", "\n    ")}
        <div
          className={ui.className("lead-followups-154", "me")}
          id={"me"}
          role={"button"}
          tabIndex={"0"}
          title={"Account · profile, help, sign out"}
          data-native-key="lead-followups-154"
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
            data-native-key="lead-followups-155"
          >
            <path
              d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
              data-native-key="lead-followups-156"
            ></path>
          </svg>
          <span
            className={ui.className("lead-followups-157", "avt")}
            title={"Rajender Reddy"}
            style={{ background: "#F29D1B", width: "26px", height: "26px", fontSize: "10px" }}
            data-native-key="lead-followups-157"
          >
            {ui.identity("initials")}
          </span>
          <div data-native-key="lead-followups-159">
            <b data-native-key="lead-followups-160">{ui.identity("name")}</b>
            <small data-native-key="lead-followups-162">{ui.identity("role")}</small>
          </div>
        </div>
        {ui.text("lead-followups-164", "\n  ")}
      </header>
      {ui.text("lead-followups-165", "\n  ")}
      <View ui={ui} />
      {ui.text("lead-followups-1644", "\n")}
    </div>
  )
}
