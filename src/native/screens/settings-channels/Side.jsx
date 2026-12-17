import Nav from "./Nav"

export default function Side({ ui }) {
  return (
    <aside className={ui.className("settings-channels-1", "side")} data-native-key="settings-channels-1">
      {ui.text("settings-channels-2", "\n  ")}
      <div className={ui.className("settings-channels-3", "brand")} data-native-key="settings-channels-3">
        <img
          className={ui.className("settings-channels-4", "v11lock")}
          alt={"Clear Energy · Grid"}
          src={"/assets/89cf749235ef1a9bbc.png"}
          data-native-key="settings-channels-4"
        />
      </div>
      {ui.text("settings-channels-5", "\n  ")}
      <Nav ui={ui} />
      {ui.text("settings-channels-127", "\n  ")}
      <div
        className={ui.className("settings-channels-128", "side-foot")}
        id={"sfoot"}
        role={"button"}
        tabIndex={"0"}
        title={"Account · profile, help, sign out"}
        data-native-key="settings-channels-128"
        onClick={(event) => ui.account(event)}
      >
        <div
          className={ui.className("settings-channels-129", "av")}
          style={{
            background: "#C8183A",
            color: "#fff",
            borderRadius: "50%",
            display: "grid",
            placeItems: "center",
            fontWeight: "700",
          }}
          data-native-key="settings-channels-129"
        >
          {ui.identity("initials")}
        </div>
        <div data-native-key="settings-channels-131">
          <div className={ui.className("settings-channels-132", "ws-name")} data-native-key="settings-channels-132">
            {ui.identity("name")}
          </div>
          <div className={ui.className("settings-channels-134", "ws-meta")} data-native-key="settings-channels-134">
            {ui.identity("meta")}
          </div>
        </div>
      </div>
      {ui.text("settings-channels-136", "\n")}
    </aside>
  )
}
