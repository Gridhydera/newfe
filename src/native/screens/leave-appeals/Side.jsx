import Nav from "./Nav"

export default function Side({ ui }) {
  return (
    <aside className={ui.className("leave-appeals-1", "side")} data-native-key="leave-appeals-1">
      {ui.text("leave-appeals-2", "\n  ")}
      <div className={ui.className("leave-appeals-3", "brand")} data-native-key="leave-appeals-3">
        <img
          className={ui.className("leave-appeals-4", "v11lock")}
          alt={"Clear Energy · Grid"}
          src={"/assets/89cf749235ef1a9bbc.png"}
          data-native-key="leave-appeals-4"
        />
      </div>
      {ui.text("leave-appeals-5", "\n  ")}
      <Nav ui={ui} />
      {ui.text("leave-appeals-127", "\n  ")}
      <div
        className={ui.className("leave-appeals-128", "side-foot")}
        id={"sfoot"}
        role={"button"}
        tabIndex={"0"}
        title={"Account · profile, help, sign out"}
        data-native-key="leave-appeals-128"
        onClick={(event) => ui.account(event)}
      >
        <div
          className={ui.className("leave-appeals-129", "av")}
          style={{
            background: "#C8183A",
            color: "#fff",
            borderRadius: "50%",
            display: "grid",
            placeItems: "center",
            fontWeight: "700",
          }}
          data-native-key="leave-appeals-129"
        >
          {ui.identity("initials")}
        </div>
        <div data-native-key="leave-appeals-131">
          <div className={ui.className("leave-appeals-132", "ws-name")} data-native-key="leave-appeals-132">
            {ui.identity("name")}
          </div>
          <div className={ui.className("leave-appeals-134", "ws-meta")} data-native-key="leave-appeals-134">
            {ui.identity("meta")}
          </div>
        </div>
      </div>
      {ui.text("leave-appeals-136", "\n")}
    </aside>
  )
}
