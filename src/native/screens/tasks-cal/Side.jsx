import Nav from "./Nav"

export default function Side({ ui }) {
  return (
    <aside className={ui.className("tasks-cal-1", "side")} data-native-key="tasks-cal-1">
      {ui.text("tasks-cal-2", "\n  ")}
      <div className={ui.className("tasks-cal-3", "brand")} data-native-key="tasks-cal-3">
        <img
          className={ui.className("tasks-cal-4", "v11lock")}
          alt={"Clear Energy · Grid"}
          src={"/assets/89cf749235ef1a9bbc.png"}
          data-native-key="tasks-cal-4"
        />
      </div>
      {ui.text("tasks-cal-5", "\n  ")}
      <Nav ui={ui} />
      {ui.text("tasks-cal-127", "\n  ")}
      <div
        className={ui.className("tasks-cal-128", "side-foot")}
        id={"sfoot"}
        role={"button"}
        tabIndex={"0"}
        title={"Account · profile, help, sign out"}
        data-native-key="tasks-cal-128"
        onClick={(event) => ui.account(event)}
      >
        <div
          className={ui.className("tasks-cal-129", "av")}
          style={{
            background: "#C8183A",
            color: "#fff",
            borderRadius: "50%",
            display: "grid",
            placeItems: "center",
            fontWeight: "700",
          }}
          data-native-key="tasks-cal-129"
        >
          {ui.identity("initials")}
        </div>
        <div data-native-key="tasks-cal-131">
          <div className={ui.className("tasks-cal-132", "ws-name")} data-native-key="tasks-cal-132">
            {ui.identity("name")}
          </div>
          <div className={ui.className("tasks-cal-134", "ws-meta")} data-native-key="tasks-cal-134">
            {ui.identity("meta")}
          </div>
        </div>
      </div>
      {ui.text("tasks-cal-136", "\n")}
    </aside>
  )
}
