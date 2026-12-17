import Nav from "./Nav"

export default function Side({ ui }) {
  return (
    <aside className={ui.className("today-1", "side")} data-native-key="today-1">
      {ui.text("today-2", "\n  ")}
      <div className={ui.className("today-3", "brand")} data-native-key="today-3">
        <img
          className={ui.className("today-4", "v11lock")}
          alt={"Clear Energy · Grid"}
          src={"/assets/89cf749235ef1a9bbc.png"}
          data-native-key="today-4"
        />
      </div>
      {ui.text("today-5", "\n  ")}
      <Nav ui={ui} />
      {ui.text("today-127", "\n  ")}
      <div
        className={ui.className("today-128", "side-foot")}
        id={"sfoot"}
        role={"button"}
        tabIndex={"0"}
        title={"Account · profile, help, sign out"}
        data-native-key="today-128"
        onClick={(event) => ui.account(event)}
      >
        <div
          className={ui.className("today-129", "av")}
          style={{
            background: "#C8183A",
            color: "#fff",
            borderRadius: "50%",
            display: "grid",
            placeItems: "center",
            fontWeight: "700",
          }}
          data-native-key="today-129"
        >
          {ui.identity("initials")}
        </div>
        <div data-native-key="today-131">
          <div className={ui.className("today-132", "ws-name")} data-native-key="today-132">
            {ui.identity("name")}
          </div>
          <div className={ui.className("today-134", "ws-meta")} data-native-key="today-134">
            {ui.identity("meta")}
          </div>
        </div>
      </div>
      {ui.text("today-136", "\n")}
    </aside>
  )
}
