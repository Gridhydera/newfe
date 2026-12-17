import Nav from "./Nav"

export default function Side({ ui }) {
  return (
    <aside className={ui.className("tasks-detail-1", "side")} data-native-key="tasks-detail-1">
      {ui.text("tasks-detail-2", "\n  ")}
      <div className={ui.className("tasks-detail-3", "brand")} data-native-key="tasks-detail-3">
        <img
          className={ui.className("tasks-detail-4", "v11lock")}
          alt={"Clear Energy · Grid"}
          src={"/assets/89cf749235ef1a9bbc.png"}
          data-native-key="tasks-detail-4"
        />
      </div>
      {ui.text("tasks-detail-5", "\n  ")}
      <Nav ui={ui} />
      {ui.text("tasks-detail-127", "\n  ")}
      <div
        className={ui.className("tasks-detail-128", "side-foot")}
        id={"sfoot"}
        role={"button"}
        tabIndex={"0"}
        title={"Account · profile, help, sign out"}
        data-native-key="tasks-detail-128"
        onClick={(event) => ui.account(event)}
      >
        <div
          className={ui.className("tasks-detail-129", "av")}
          style={{
            background: "#C8183A",
            color: "#fff",
            borderRadius: "50%",
            display: "grid",
            placeItems: "center",
            fontWeight: "700",
          }}
          data-native-key="tasks-detail-129"
        >
          {ui.identity("initials")}
        </div>
        <div data-native-key="tasks-detail-131">
          <div className={ui.className("tasks-detail-132", "ws-name")} data-native-key="tasks-detail-132">
            {ui.identity("name")}
          </div>
          <div className={ui.className("tasks-detail-134", "ws-meta")} data-native-key="tasks-detail-134">
            {ui.identity("meta")}
          </div>
        </div>
      </div>
      {ui.text("tasks-detail-136", "\n")}
    </aside>
  )
}
