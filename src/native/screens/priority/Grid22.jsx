export default function Grid22({ ui }) {
  return (
    <div className={ui.className("priority-278", "grid2")} data-native-key="priority-278">
      {ui.text("priority-279", "\n          ")}
      <div className={ui.className("priority-280", "field")} data-native-key="priority-280">
        <label data-native-key="priority-281">{ui.text("priority-282", "HPCL LPG price before GST (₹/kg)")}</label>
        <input
          className={ui.className("priority-283", "input mono")}
          data-native-key="priority-283"
          value={ui.value("priority-283", "133.63")}
          onChange={(event) => ui.change("priority-283", event.target.value, event)}
        />
        <span className={ui.className("priority-284", "hint")} data-native-key="priority-284">
          {ui.text("priority-285", "Notified monthly — update on the 1st")}
        </span>
      </div>
      {ui.text("priority-286", "\n          ")}
      <div className={ui.className("priority-287", "field")} data-native-key="priority-287">
        <label data-native-key="priority-288">{ui.text("priority-289", "Prices as of")}</label>
        <input
          className={ui.className("priority-290", "input mono")}
          data-native-key="priority-290"
          value={ui.value("priority-290", "Sep-2026")}
          onChange={(event) => ui.change("priority-290", event.target.value, event)}
        />
      </div>
      {ui.text("priority-291", "\n          ")}
      <div className={ui.className("priority-292", "field")} data-native-key="priority-292">
        <label data-native-key="priority-293">{ui.text("priority-294", "Internal net-off (₹/kg)")}</label>
        <input
          className={ui.className("priority-295", "input mono")}
          data-native-key="priority-295"
          value={ui.value("priority-295", "12.00")}
          onChange={(event) => ui.change("priority-295", event.target.value, event)}
        />
        <span className={ui.className("priority-296", "hint")} data-native-key="priority-296">
          {ui.text("priority-297", "Used in the maths only · never in downloads or proposals")}
          <span className={ui.className("priority-298", "mk")} data-native-key="priority-298">
            {ui.text("priority-299", "4")}
          </span>
        </span>
      </div>
      {ui.text("priority-300", "\n          ")}
      <div className={ui.className("priority-301", "field")} data-native-key="priority-301">
        <label data-native-key="priority-302">
          {ui.text("priority-303", "Transport, liquid fuel (₹/L incl. GST)")}
        </label>
        <input
          className={ui.className("priority-304", "input mono")}
          data-native-key="priority-304"
          value={ui.value("priority-304", "2.36")}
          onChange={(event) => ui.change("priority-304", event.target.value, event)}
        />
      </div>
      {ui.text("priority-305", "\n          ")}
      <div className={ui.className("priority-306", "field")} data-native-key="priority-306">
        <label data-native-key="priority-307">{ui.text("priority-308", "Maintenance loading (% of fuel cost)")}</label>
        <input
          className={ui.className("priority-309", "input mono")}
          data-native-key="priority-309"
          value={ui.value("priority-309", "1")}
          onChange={(event) => ui.change("priority-309", event.target.value, event)}
        />
      </div>
      {ui.text("priority-310", "\n          ")}
      <div className={ui.className("priority-311", "field")} data-native-key="priority-311">
        <label data-native-key="priority-312">{ui.text("priority-313", "Standard BOQ funded (₹)")}</label>
        <input
          className={ui.className("priority-314", "input mono")}
          data-native-key="priority-314"
          value={ui.value("priority-314", "89,84,534.54")}
          onChange={(event) => ui.change("priority-314", event.target.value, event)}
        />
      </div>
      {ui.text("priority-315", "\n        ")}
    </div>
  )
}
