import Nav from "./Nav"

export default function Side({ ui }) {
  return (
    <aside className={ui.className("announcements-1", "side")} data-native-key="announcements-1">
      {ui.text("announcements-2", "\n  ")}
      <div className={ui.className("announcements-3", "brand")} data-native-key="announcements-3">
        <img
          className={ui.className("announcements-4", "v11lock")}
          alt={"Clear Energy · Grid"}
          src={"/assets/89cf749235ef1a9bbc.png"}
          data-native-key="announcements-4"
        />
      </div>
      {ui.text("announcements-5", "\n  ")}
      <Nav ui={ui} />
      {ui.text("announcements-127", "\n  ")}
      <div
        className={ui.className("announcements-128", "side-foot")}
        id={"sfoot"}
        role={"button"}
        tabIndex={"0"}
        title={"Account · profile, help, sign out"}
        data-native-key="announcements-128"
        onClick={(event) => ui.account(event)}
      >
        <div
          className={ui.className("announcements-129", "av")}
          style={{
            background: "#C8183A",
            color: "#fff",
            borderRadius: "50%",
            display: "grid",
            placeItems: "center",
            fontWeight: "700",
          }}
          data-native-key="announcements-129"
        >
          {ui.identity("initials")}
        </div>
        <div data-native-key="announcements-131">
          <div className={ui.className("announcements-132", "ws-name")} data-native-key="announcements-132">
            {ui.identity("name")}
          </div>
          <div className={ui.className("announcements-134", "ws-meta")} data-native-key="announcements-134">
            {ui.identity("meta")}
          </div>
        </div>
      </div>
      {ui.text("announcements-136", "\n")}
    </aside>
  )
}
