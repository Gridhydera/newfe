import View from "./View"

export default function Main({ ui }) {
  return (
    <div className={ui.className("people-cards-138", "main")} data-native-key="people-cards-138">
      {ui.text("people-cards-139", "\n  ")}
      <header className={ui.className("people-cards-140", "top")} data-native-key="people-cards-140">
        {ui.text("people-cards-141", "\n    ")}
        <div className={ui.className("people-cards-142", "crumb")} id={"crumb"} data-native-key="people-cards-142">
          {ui.text("people-cards-143", "Workspace › ")}
          <b data-native-key="people-cards-144">{ui.text("people-cards-145", "People")}</b>
        </div>
        {ui.text("people-cards-146", "\n    ")}
        <div
          className={ui.className("people-cards-147", "gsearch")}
          role={"button"}
          tabIndex={"0"}
          title={"Search · ⌘K"}
          data-native-key="people-cards-147"
          onClick={(event) => ui.activate("people-cards-147", event)}
        >
          <svg
            width={"14"}
            height={"14"}
            viewBox={"0 0 24 24"}
            fill={"none"}
            stroke={"currentColor"}
            strokeWidth={"2"}
            data-native-key="people-cards-148"
          >
            <circle cx={"11"} cy={"11"} r={"7"} data-native-key="people-cards-149"></circle>
            <path d={"m20 20-3.5-3.5"} data-native-key="people-cards-150"></path>
          </svg>
          {ui.text("people-cards-151", "Search tasks, leads, people…")}
        </div>
        {ui.text("people-cards-152", "\n    ")}
        {ui.text("people-cards-153", "\n    ")}
        <div
          className={ui.className("people-cards-154", "me")}
          id={"me"}
          role={"button"}
          tabIndex={"0"}
          title={"Account · profile, help, sign out"}
          data-native-key="people-cards-154"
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
            data-native-key="people-cards-155"
          >
            <path
              d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
              data-native-key="people-cards-156"
            ></path>
          </svg>
          <span
            className={ui.className("people-cards-157", "avt")}
            title={"Rajender Reddy"}
            style={{ background: "#F29D1B", width: "26px", height: "26px", fontSize: "10px" }}
            data-native-key="people-cards-157"
          >
            {ui.identity("initials")}
          </span>
          <div data-native-key="people-cards-159">
            <b data-native-key="people-cards-160">{ui.identity("name")}</b>
            <small data-native-key="people-cards-162">{ui.identity("role")}</small>
          </div>
        </div>
        {ui.text("people-cards-164", "\n  ")}
      </header>
      {ui.text("people-cards-165", "\n  ")}
      <View ui={ui} />
      {ui.text("people-cards-413", "\n")}
    </div>
  )
}
