import Content from "./Content"

export default function AppMain({ ui }) {
  return (
    <div className={ui.className("priority-146", "app-main")} data-native-key="priority-146">
      <div className={ui.className("priority-147", "topbar")} data-native-key="priority-147">
        <div data-native-key="priority-148">
          <div className={ui.className("priority-149", "crumb")} data-native-key="priority-149">
            <a
              href={"#priority"}
              className={ui.className("priority-150", "v7cl")}
              data-native-key="priority-150"
              onClick={(event) => ui.activate("priority-150", event)}
            >
              {ui.text("priority-151", "Admin")}
            </a>
            {ui.text("priority-152", " ")}
            <i className={ui.className("priority-153", "v7cs")} data-native-key="priority-153">
              {ui.text("priority-154", "›")}
            </i>
            {ui.text("priority-155", " ")}
            <b data-native-key="priority-156">{ui.text("priority-157", "Priority parameters")}</b>
          </div>
          <h1 data-native-key="priority-158">{ui.heading("priority-159", "Priority parameters")}</h1>
        </div>
        <span
          className={ui.className("priority-160", "badge cr")}
          style={{ marginLeft: "12px" }}
          data-native-key="priority-160"
        >
          {ui.text("priority-161", "CR-24")}
        </span>
        <div className={ui.className("priority-162", "cmdk")} title={"Search · ⌘K"} data-native-key="priority-162">
          <svg
            width={"16"}
            height={"16"}
            viewBox={"0 0 24 24"}
            fill={"none"}
            stroke={"currentColor"}
            strokeWidth={"1.8"}
            strokeLinecap={"round"}
            strokeLinejoin={"round"}
            data-native-key="priority-163"
          >
            <circle cx={"11"} cy={"11"} r={"7"} data-native-key="priority-164"></circle>
            <path d={"M20 20l-3.5-3.5"} data-native-key="priority-165"></path>
          </svg>
          <input
            type={"search"}
            aria-label={"Search priority parameters"}
            placeholder={"Search fuels, cylinders, cadence…"}
            value={ui.value("priority-search", "")}
            onChange={(event) => ui.change("priority-search", event.target.value, event)}
            onKeyDown={(event) => {
              if (event.key === "Escape") ui.change("priority-search", "", event)
            }}
          />
          {ui.value("priority-search", "") ? (
            <button
              type={"button"}
              aria-label={"Clear search"}
              onClick={(event) => ui.change("priority-search", "", event)}
              style={{
                border: 0,
                background: "transparent",
                cursor: "pointer",
                color: "var(--muted)",
                font: "inherit",
                padding: "0 4px",
              }}
            >
              ×
            </button>
          ) : null}
          <kbd data-native-key="priority-167">{ui.text("priority-168", "⌘K")}</kbd>
        </div>
      </div>
      {ui.text("priority-169", "\n")}
      <Content ui={ui} />
    </div>
  )
}
