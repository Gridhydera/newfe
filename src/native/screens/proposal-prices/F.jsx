export default function F({ ui }) {
  return (
    <div
      className={ui.className("proposal-prices-239", "f")}
      style={{ marginTop: "12px" }}
      data-native-key="proposal-prices-239"
    >
      <span data-native-key="proposal-prices-240">
        {ui.text("proposal-prices-241", "Fuel the plant runs on today")}
      </span>
      {ui.text("proposal-prices-242", "\n                ")}
      <div
        className={ui.className("proposal-prices-243", "segs")}
        id={"fuelSegs"}
        data-native-key="proposal-prices-243"
      >
        {ui.text("proposal-prices-244", "\n                  ")}
        <label className={ui.className("proposal-prices-245", "seg")} data-native-key="proposal-prices-245">
          <input
            type={"radio"}
            name={"fuel"}
            data-native-key="proposal-prices-246"
            checked={ui.checked("proposal-prices-246", false)}
            onChange={(event) => ui.change("proposal-prices-246", event.target.checked, event)}
          />
          {ui.text("proposal-prices-247", "Furnace oil ")}
          <small data-native-key="proposal-prices-248">{ui.text("proposal-prices-249", "FO")}</small>
        </label>
        {ui.text("proposal-prices-250", "\n                  ")}
        <label className={ui.className("proposal-prices-251", "seg")} data-native-key="proposal-prices-251">
          <input
            type={"radio"}
            name={"fuel"}
            data-native-key="proposal-prices-252"
            checked={ui.checked("proposal-prices-252", false)}
            onChange={(event) => ui.change("proposal-prices-252", event.target.checked, event)}
          />
          {ui.text("proposal-prices-253", "Light diesel oil ")}
          <small data-native-key="proposal-prices-254">{ui.text("proposal-prices-255", "LDO")}</small>
        </label>
        {ui.text("proposal-prices-256", "\n                  ")}
        <label className={ui.className("proposal-prices-257", "seg")} data-native-key="proposal-prices-257">
          <input
            type={"radio"}
            name={"fuel"}
            data-native-key="proposal-prices-258"
            checked={ui.checked("proposal-prices-258", false)}
            onChange={(event) => ui.change("proposal-prices-258", event.target.checked, event)}
          />
          {ui.text("proposal-prices-259", "High speed diesel ")}
          <small data-native-key="proposal-prices-260">{ui.text("proposal-prices-261", "HSD")}</small>
        </label>
        {ui.text("proposal-prices-262", "\n                  ")}
        <label className={ui.className("proposal-prices-263", "seg")} data-native-key="proposal-prices-263">
          <input
            type={"radio"}
            name={"fuel"}
            data-native-key="proposal-prices-264"
            checked={ui.checked("proposal-prices-264", false)}
            onChange={(event) => ui.change("proposal-prices-264", event.target.checked, event)}
          />
          {ui.text("proposal-prices-265", "Tyre oil ")}
          <small data-native-key="proposal-prices-266">{ui.text("proposal-prices-267", "sold as LDO")}</small>
        </label>
        {ui.text("proposal-prices-268", "\n                ")}
      </div>
      {ui.text("proposal-prices-269", "\n              ")}
    </div>
  )
}
