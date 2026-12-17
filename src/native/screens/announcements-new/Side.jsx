import Nav from "./Nav"

export default function Side({ ui }) {
  return (
    <aside className={ui.className("announcements-new-1", "side")} data-native-key="announcements-new-1">
      {ui.text("announcements-new-2", "\n  ")}
      <div className={ui.className("announcements-new-3", "brand")} data-native-key="announcements-new-3">
        <img
          className={ui.className("announcements-new-4", "v11lock")}
          alt={"Clear Energy · Grid"}
          src={"/assets/89cf749235ef1a9bbc.png"}
          data-native-key="announcements-new-4"
        />
      </div>
      {ui.text("announcements-new-5", "\n  ")}
      <Nav ui={ui} />
      {ui.text("announcements-new-127", "\n  ")}
      <div
        className={ui.className("announcements-new-128", "side-foot")}
        id={"sfoot"}
        role={"button"}
        tabIndex={"0"}
        title={"Account · profile, help, sign out"}
        data-native-key="announcements-new-128"
        onClick={(event) => ui.account(event)}
      >
        <div
          className={ui.className("announcements-new-129", "av")}
          style={{
            background: "#C8183A",
            color: "#fff",
            borderRadius: "50%",
            display: "grid",
            placeItems: "center",
            fontWeight: "700",
          }}
          data-native-key="announcements-new-129"
        >
          {ui.identity("initials")}
        </div>
        <div data-native-key="announcements-new-131">
          <div className={ui.className("announcements-new-132", "ws-name")} data-native-key="announcements-new-132">
            {ui.identity("name")}
          </div>
          <div className={ui.className("announcements-new-134", "ws-meta")} data-native-key="announcements-new-134">
            {ui.identity("meta")}
          </div>
        </div>
      </div>
      {ui.text("announcements-new-136", "\n")}
    </aside>
  )
}
