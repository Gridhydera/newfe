import Nav from "./Nav"

export default function Side({ ui }) {
  return (
    <aside className={ui.className("people-org-1", "side")} data-native-key="people-org-1">
      {ui.text("people-org-2", "\n  ")}
      <div className={ui.className("people-org-3", "brand")} data-native-key="people-org-3">
        <img
          className={ui.className("people-org-4", "v11lock")}
          alt={"Clear Energy · Grid"}
          src={"/assets/89cf749235ef1a9bbc.png"}
          data-native-key="people-org-4"
        />
      </div>
      {ui.text("people-org-5", "\n  ")}
      <Nav ui={ui} />
      {ui.text("people-org-127", "\n  ")}
      <div
        className={ui.className("people-org-128", "side-foot")}
        id={"sfoot"}
        role={"button"}
        tabIndex={"0"}
        title={"Account · profile, help, sign out"}
        data-native-key="people-org-128"
        onClick={(event) => ui.account(event)}
      >
        <div
          className={ui.className("people-org-129", "av")}
          style={{
            background: "#C8183A",
            color: "#fff",
            borderRadius: "50%",
            display: "grid",
            placeItems: "center",
            fontWeight: "700",
          }}
          data-native-key="people-org-129"
        >
          {ui.identity("initials")}
        </div>
        <div data-native-key="people-org-131">
          <div className={ui.className("people-org-132", "ws-name")} data-native-key="people-org-132">
            {ui.identity("name")}
          </div>
          <div className={ui.className("people-org-134", "ws-meta")} data-native-key="people-org-134">
            {ui.identity("meta")}
          </div>
        </div>
      </div>
      {ui.text("people-org-136", "\n")}
    </aside>
  )
}
