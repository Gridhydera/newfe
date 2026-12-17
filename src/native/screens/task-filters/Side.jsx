import Nav from "./Nav"

export default function Side({ ui }) {
  return (
    <aside className={ui.className("task-filters-1", "side")} data-native-key="task-filters-1">
      {ui.text("task-filters-2", "\n  ")}
      <div className={ui.className("task-filters-3", "brand")} data-native-key="task-filters-3">
        <img
          className={ui.className("task-filters-4", "v11lock")}
          alt={"Clear Energy · Grid"}
          src={"/assets/89cf749235ef1a9bbc.png"}
          data-native-key="task-filters-4"
        />
      </div>
      {ui.text("task-filters-5", "\n  ")}
      <Nav ui={ui} />
      {ui.text("task-filters-127", "\n  ")}
      <div
        className={ui.className("task-filters-128", "side-foot")}
        id={"sfoot"}
        role={"button"}
        tabIndex={"0"}
        title={"Account · profile, help, sign out"}
        data-native-key="task-filters-128"
        onClick={(event) => ui.account(event)}
      >
        <div
          className={ui.className("task-filters-129", "av")}
          style={{
            background: "#C8183A",
            color: "#fff",
            borderRadius: "50%",
            display: "grid",
            placeItems: "center",
            fontWeight: "700",
          }}
          data-native-key="task-filters-129"
        >
          {ui.identity("initials")}
        </div>
        <div data-native-key="task-filters-131">
          <div className={ui.className("task-filters-132", "ws-name")} data-native-key="task-filters-132">
            {ui.identity("name")}
          </div>
          <div className={ui.className("task-filters-134", "ws-meta")} data-native-key="task-filters-134">
            {ui.identity("meta")}
          </div>
        </div>
      </div>
      {ui.text("task-filters-136", "\n")}
    </aside>
  )
}
