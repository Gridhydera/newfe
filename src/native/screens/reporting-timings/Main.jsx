import View from "./View"

export default function Main({ ui }) {
  return (
    <div className={ui.className("reporting-timings-138", "main")} data-native-key="reporting-timings-138">
      {ui.text("reporting-timings-139", "\n  ")}
      <header className={ui.className("reporting-timings-140", "top")} data-native-key="reporting-timings-140">
        {ui.text("reporting-timings-141", "\n    ")}
        <div
          className={ui.className("reporting-timings-142", "crumb")}
          id={"crumb"}
          data-native-key="reporting-timings-142"
        >
          {ui.text("reporting-timings-143", "Workspace › ")}
          <b data-native-key="reporting-timings-144">{ui.text("reporting-timings-145", "Settings")}</b>
        </div>
        {ui.text("reporting-timings-146", "\n    ")}
        <div
          className={ui.className("reporting-timings-147", "gsearch")}
          role={"button"}
          tabIndex={"0"}
          title={"Search · ⌘K"}
          data-native-key="reporting-timings-147"
          onClick={(event) => ui.activate("reporting-timings-147", event)}
        >
          <svg
            width={"14"}
            height={"14"}
            viewBox={"0 0 24 24"}
            fill={"none"}
            stroke={"currentColor"}
            strokeWidth={"2"}
            data-native-key="reporting-timings-148"
          >
            <circle cx={"11"} cy={"11"} r={"7"} data-native-key="reporting-timings-149"></circle>
            <path d={"m20 20-3.5-3.5"} data-native-key="reporting-timings-150"></path>
          </svg>
          {ui.text("reporting-timings-151", "Search tasks, leads, people…")}
        </div>
        {ui.text("reporting-timings-152", "\n    ")}
        {ui.text("reporting-timings-153", "\n    ")}
        <div
          className={ui.className("reporting-timings-154", "me")}
          id={"me"}
          role={"button"}
          tabIndex={"0"}
          title={"Account · profile, help, sign out"}
          data-native-key="reporting-timings-154"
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
            data-native-key="reporting-timings-155"
          >
            <path
              d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
              data-native-key="reporting-timings-156"
            ></path>
          </svg>
          <span
            className={ui.className("reporting-timings-157", "avt")}
            title={"Rajender Reddy"}
            style={{ background: "#F29D1B", width: "26px", height: "26px", fontSize: "10px" }}
            data-native-key="reporting-timings-157"
          >
            {ui.identity("initials")}
          </span>
          <div data-native-key="reporting-timings-159">
            <b data-native-key="reporting-timings-160">{ui.identity("name")}</b>
            <small data-native-key="reporting-timings-162">{ui.identity("role")}</small>
          </div>
        </div>
        {ui.text("reporting-timings-164", "\n  ")}
      </header>
      {ui.text("reporting-timings-165", "\n  ")}
      <View ui={ui} />
      {ui.text("reporting-timings-1043", "\n")}
    </div>
  )
}
