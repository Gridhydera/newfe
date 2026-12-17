import Nav from "./Nav"

export default function Side({ ui }) {
  return (
    <aside className={ui.className("reporting-timings-1", "side")} data-native-key="reporting-timings-1">
      {ui.text("reporting-timings-2", "\n  ")}
      <div className={ui.className("reporting-timings-3", "brand")} data-native-key="reporting-timings-3">
        <img
          className={ui.className("reporting-timings-4", "v11lock")}
          alt={"Clear Energy · Grid"}
          src={"/assets/89cf749235ef1a9bbc.png"}
          data-native-key="reporting-timings-4"
        />
      </div>
      {ui.text("reporting-timings-5", "\n  ")}
      <Nav ui={ui} />
      {ui.text("reporting-timings-127", "\n  ")}
      <div
        className={ui.className("reporting-timings-128", "side-foot")}
        id={"sfoot"}
        role={"button"}
        tabIndex={"0"}
        title={"Account · profile, help, sign out"}
        data-native-key="reporting-timings-128"
        onClick={(event) => ui.account(event)}
      >
        <div
          className={ui.className("reporting-timings-129", "av")}
          style={{
            background: "#C8183A",
            color: "#fff",
            borderRadius: "50%",
            display: "grid",
            placeItems: "center",
            fontWeight: "700",
          }}
          data-native-key="reporting-timings-129"
        >
          {ui.identity("initials")}
        </div>
        <div data-native-key="reporting-timings-131">
          <div className={ui.className("reporting-timings-132", "ws-name")} data-native-key="reporting-timings-132">
            {ui.identity("name")}
          </div>
          <div className={ui.className("reporting-timings-134", "ws-meta")} data-native-key="reporting-timings-134">
            {ui.identity("meta")}
          </div>
        </div>
      </div>
      {ui.text("reporting-timings-136", "\n")}
    </aside>
  )
}
