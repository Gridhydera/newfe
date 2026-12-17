import Nav from "./Nav"

export default function Side({ ui }) {
  return (
    <aside className={ui.className("system-activity-1", "side")} data-native-key="system-activity-1">
      {ui.text("system-activity-2", "\n  ")}
      <div className={ui.className("system-activity-3", "brand")} data-native-key="system-activity-3">
        <img
          className={ui.className("system-activity-4", "v11lock")}
          alt={"Clear Energy · Grid"}
          src={"/assets/89cf749235ef1a9bbc.png"}
          data-native-key="system-activity-4"
        />
      </div>
      {ui.text("system-activity-5", "\n  ")}
      <Nav ui={ui} />
      {ui.text("system-activity-127", "\n  ")}
      <div
        className={ui.className("system-activity-128", "side-foot")}
        id={"sfoot"}
        role={"button"}
        tabIndex={"0"}
        title={"Account · profile, help, sign out"}
        data-native-key="system-activity-128"
        onClick={(event) => ui.account(event)}
      >
        <div
          className={ui.className("system-activity-129", "av")}
          style={{
            background: "#C8183A",
            color: "#fff",
            borderRadius: "50%",
            display: "grid",
            placeItems: "center",
            fontWeight: "700",
          }}
          data-native-key="system-activity-129"
        >
          {ui.identity("initials")}
        </div>
        <div data-native-key="system-activity-131">
          <div className={ui.className("system-activity-132", "ws-name")} data-native-key="system-activity-132">
            {ui.identity("name")}
          </div>
          <div className={ui.className("system-activity-134", "ws-meta")} data-native-key="system-activity-134">
            {ui.identity("meta")}
          </div>
        </div>
      </div>
      {ui.text("system-activity-136", "\n")}
    </aside>
  )
}
