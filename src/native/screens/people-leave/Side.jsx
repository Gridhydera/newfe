import Nav from "./Nav"

export default function Side({ ui }) {
  return (
    <aside className={ui.className("people-leave-1", "side")} data-native-key="people-leave-1">
      {ui.text("people-leave-2", "\n  ")}
      <div className={ui.className("people-leave-3", "brand")} data-native-key="people-leave-3">
        <img
          className={ui.className("people-leave-4", "v11lock")}
          alt={"Clear Energy · Grid"}
          src={"/assets/89cf749235ef1a9bbc.png"}
          data-native-key="people-leave-4"
        />
      </div>
      {ui.text("people-leave-5", "\n  ")}
      <Nav ui={ui} />
      {ui.text("people-leave-127", "\n  ")}
      <div
        className={ui.className("people-leave-128", "side-foot")}
        id={"sfoot"}
        role={"button"}
        tabIndex={"0"}
        title={"Account · profile, help, sign out"}
        data-native-key="people-leave-128"
        onClick={(event) => ui.account(event)}
      >
        <div
          className={ui.className("people-leave-129", "av")}
          style={{
            background: "#C8183A",
            color: "#fff",
            borderRadius: "50%",
            display: "grid",
            placeItems: "center",
            fontWeight: "700",
          }}
          data-native-key="people-leave-129"
        >
          {ui.identity("initials")}
        </div>
        <div data-native-key="people-leave-131">
          <div className={ui.className("people-leave-132", "ws-name")} data-native-key="people-leave-132">
            {ui.identity("name")}
          </div>
          <div className={ui.className("people-leave-134", "ws-meta")} data-native-key="people-leave-134">
            {ui.identity("meta")}
          </div>
        </div>
      </div>
      {ui.text("people-leave-136", "\n")}
    </aside>
  )
}
