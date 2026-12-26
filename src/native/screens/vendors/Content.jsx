import Toolbar from "./Toolbar"
import Tablewrap from "./Tablewrap"

export default function Content({ ui }) {
  return (
    <div className={ui.className("vendors-170", "content")} data-native-key="vendors-170">
      {ui.text("vendors-171", "\n  ")}
      <div className={ui.className("vendors-172", "kpis")} data-native-key="vendors-172">
        {ui.text("vendors-173", "\n    ")}
        <div
          className={ui.className("vendors-174", "kpi")}
          style={{ cursor: "pointer" }}
          role="button"
          tabIndex={0}
          data-native-key="vendors-174"
          onClick={(event) => ui.activate("vendors-174", event)}
        >
          <div className={ui.className("vendors-175", "v")} data-native-key="vendors-175">
            {ui.text("vendors-176", "9")}
          </div>
          <div className={ui.className("vendors-177", "l")} data-native-key="vendors-177">
            {ui.text("vendors-178", "Vendors")}
          </div>
          <div className={ui.className("vendors-179", "s")} data-native-key="vendors-179">
            {ui.text("vendors-180", "8 active · 1 blacklisted")}
          </div>
        </div>
        {ui.text("vendors-181", "\n    ")}
        <div
          className={ui.className("vendors-182", "kpi")}
          style={{ cursor: "pointer" }}
          role="button"
          tabIndex={0}
          data-native-key="vendors-182"
          onClick={(event) => ui.activate("vendors-182", event)}
        >
          <div className={ui.className("vendors-183", "v")} data-native-key="vendors-183">
            {ui.text("vendors-184", "9 / 13")}
          </div>
          <div className={ui.className("vendors-185", "l")} data-native-key="vendors-185">
            {ui.text("vendors-186", "BOQ heads covered")}
          </div>
          <div className={ui.className("vendors-187", "s")} data-native-key="vendors-187">
            {ui.text(
              "vendors-188",
              "no vendor yet: valves & instrumentation, electrical, scissor lift, PESO consultant",
            )}
            <span className={ui.className("vendors-189", "mk")} data-native-key="vendors-189">
              {ui.text("vendors-190", "2")}
            </span>
          </div>
        </div>
        {ui.text("vendors-191", "\n    ")}
        <div
          className={ui.className("vendors-192", "kpi good")}
          style={{ cursor: "pointer" }}
          role="button"
          tabIndex={0}
          data-native-key="vendors-192"
          onClick={(event) => ui.activate("vendors-192", event)}
        >
          <div className={ui.className("vendors-193", "v")} data-native-key="vendors-193">
            {ui.text("vendors-194", "2")}
          </div>
          <div className={ui.className("vendors-195", "l")} data-native-key="vendors-195">
            {ui.text("vendors-196", "Items quoted by 2+ vendors")}
          </div>
          <div className={ui.className("vendors-197", "s")} data-native-key="vendors-197">
            {ui.text("vendors-198", "compared automatically below")}
            <span className={ui.className("vendors-199", "mk")} data-native-key="vendors-199">
              {ui.text("vendors-200", "7")}
            </span>
          </div>
        </div>
        {ui.text("vendors-201", "\n    ")}
        <div
          className={ui.className("vendors-202", "kpi")}
          style={{ cursor: "pointer" }}
          role="button"
          tabIndex={0}
          data-native-key="vendors-202"
          onClick={(event) => ui.activate("vendors-202", event)}
        >
          <div className={ui.className("vendors-203", "v")} data-native-key="vendors-203">
            {ui.text("vendors-204", "3")}
          </div>
          <div className={ui.className("vendors-205", "l")} data-native-key="vendors-205">
            {ui.text("vendors-206", "POs this month")}
          </div>
          <div className={ui.className("vendors-207", "s")} data-native-key="vendors-207">
            {ui.text("vendors-208", "K2 · KNR mobilisation")}
          </div>
        </div>
        {ui.text("vendors-209", "\n  ")}
      </div>
      {ui.text("vendors-210", "\n  ")}
      <Toolbar ui={ui} />
      {ui.text("vendors-296", "\n  ")}
      <Tablewrap ui={ui} />
      {ui.text("vendors-3205", "\n  ")}
      <div className={ui.className("vendors-3206", "note")} data-native-key="vendors-3206">
        {ui.text(
          "vendors-3207",
          "One line per item. A vendor is plain text on the line. When a second vendor is added for the same item, the item gets a ",
        )}
        <b data-native-key="vendors-3208">{ui.text("vendors-3209", "vendors dropdown")}</b>
        {ui.text(
          "vendors-3210",
          " on its line; opening it shows each vendor's line for comparison, sorted by price, with L1 marked and the difference on the others.",
        )}
      </div>
      {ui.text("vendors-3211", "\n")}
    </div>
  )
}
