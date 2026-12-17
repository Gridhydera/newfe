import Nav from "./Nav"

export default function Side({ ui }) {
  return (
    <aside className={ui.className("reminders-comments-1", "side")} data-native-key="reminders-comments-1">
      {ui.text("reminders-comments-2", "\n  ")}
      <div className={ui.className("reminders-comments-3", "brand")} data-native-key="reminders-comments-3">
        <img
          className={ui.className("reminders-comments-4", "v11lock")}
          alt={"Clear Energy · Grid"}
          src={"/assets/89cf749235ef1a9bbc.png"}
          data-native-key="reminders-comments-4"
        />
      </div>
      {ui.text("reminders-comments-5", "\n  ")}
      <Nav ui={ui} />
      {ui.text("reminders-comments-127", "\n  ")}
      <div
        className={ui.className("reminders-comments-128", "side-foot")}
        id={"sfoot"}
        role={"button"}
        tabIndex={"0"}
        title={"Account · profile, help, sign out"}
        data-native-key="reminders-comments-128"
        onClick={(event) => ui.account(event)}
      >
        <div
          className={ui.className("reminders-comments-129", "av")}
          style={{
            background: "#C8183A",
            color: "#fff",
            borderRadius: "50%",
            display: "grid",
            placeItems: "center",
            fontWeight: "700",
          }}
          data-native-key="reminders-comments-129"
        >
          {ui.identity("initials")}
        </div>
        <div data-native-key="reminders-comments-131">
          <div className={ui.className("reminders-comments-132", "ws-name")} data-native-key="reminders-comments-132">
            {ui.identity("name")}
          </div>
          <div className={ui.className("reminders-comments-134", "ws-meta")} data-native-key="reminders-comments-134">
            {ui.identity("meta")}
          </div>
        </div>
      </div>
      {ui.text("reminders-comments-136", "\n")}
    </aside>
  )
}
