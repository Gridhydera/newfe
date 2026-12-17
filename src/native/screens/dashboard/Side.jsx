import Nav from "./Nav"

export default function Side({ ui }) {
  return (
    <aside className={ui.className("dashboard-1", "side")} data-native-key="dashboard-1">
      {ui.text("dashboard-2", "\n  ")}
      <div className={ui.className("dashboard-3", "brand")} data-native-key="dashboard-3">
        <img
          className={ui.className("dashboard-4", "v11lock")}
          alt={"Clear Energy · Grid"}
          src={"/assets/89cf749235ef1a9bbc.png"}
          data-native-key="dashboard-4"
        />
      </div>
      {ui.text("dashboard-5", "\n  ")}
      <Nav ui={ui} />
      {ui.text("dashboard-127", "\n  ")}
      <div
        className={ui.className("dashboard-128", "side-foot")}
        id={"sfoot"}
        role={"button"}
        tabIndex={"0"}
        title={"Account · profile, help, sign out"}
        data-native-key="dashboard-128"
        onClick={(event) => ui.account(event)}
      >
        <div
          className={ui.className("dashboard-129", "av")}
          style={{
            background: "#C8183A",
            color: "#fff",
            borderRadius: "50%",
            display: "grid",
            placeItems: "center",
            fontWeight: "700",
          }}
          data-native-key="dashboard-129"
        >
          {ui.identity("initials")}
        </div>
        <div data-native-key="dashboard-131">
          <div className={ui.className("dashboard-132", "ws-name")} data-native-key="dashboard-132">
            {ui.identity("name")}
          </div>
          <div className={ui.className("dashboard-134", "ws-meta")} data-native-key="dashboard-134">
            {ui.identity("meta")}
          </div>
        </div>
      </div>
      {ui.text("dashboard-136", "\n")}
    </aside>
  )
}
