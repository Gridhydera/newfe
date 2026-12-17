import Nav from "./Nav"

export default function Side({ ui }) {
  return (
    <aside className={ui.className("lead-followups-1", "side")} data-native-key="lead-followups-1">
      {ui.text("lead-followups-2", "\n  ")}
      <div className={ui.className("lead-followups-3", "brand")} data-native-key="lead-followups-3">
        <img
          className={ui.className("lead-followups-4", "v11lock")}
          alt={"Clear Energy · Grid"}
          src={"/assets/89cf749235ef1a9bbc.png"}
          data-native-key="lead-followups-4"
        />
      </div>
      {ui.text("lead-followups-5", "\n  ")}
      <Nav ui={ui} />
      {ui.text("lead-followups-127", "\n  ")}
      <div
        className={ui.className("lead-followups-128", "side-foot")}
        id={"sfoot"}
        role={"button"}
        tabIndex={"0"}
        title={"Account · profile, help, sign out"}
        data-native-key="lead-followups-128"
        onClick={(event) => ui.account(event)}
      >
        <div
          className={ui.className("lead-followups-129", "av")}
          style={{
            background: "#C8183A",
            color: "#fff",
            borderRadius: "50%",
            display: "grid",
            placeItems: "center",
            fontWeight: "700",
          }}
          data-native-key="lead-followups-129"
        >
          {ui.identity("initials")}
        </div>
        <div data-native-key="lead-followups-131">
          <div className={ui.className("lead-followups-132", "ws-name")} data-native-key="lead-followups-132">
            {ui.identity("name")}
          </div>
          <div className={ui.className("lead-followups-134", "ws-meta")} data-native-key="lead-followups-134">
            {ui.identity("meta")}
          </div>
        </div>
      </div>
      {ui.text("lead-followups-136", "\n")}
    </aside>
  )
}
