export default function DivBlock3({ ui }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "10px" }} data-native-key="field-activity-perf-1609">
      <div className={ui.className("field-activity-perf-1610", "flag")} data-native-key="field-activity-perf-1610">
        <b data-native-key="field-activity-perf-1611">{ui.text("field-activity-perf-1612", "Sneha Verma")}</b>
        {ui.text("field-activity-perf-1613", " · unplanned stop ")}
        <span style={{ color: "var(--muted)" }} data-native-key="field-activity-perf-1614">
          {ui.text("field-activity-perf-1615", "from 12:48 · 14 min")}
        </span>
        <div className={ui.className("field-activity-perf-1616", "s")} data-native-key="field-activity-perf-1616">
          {ui.text("field-activity-perf-1617", "No customer within 200 m · 12:48 – 13:02")}
        </div>
        <a
          href={"#"}
          data-id={"priya"}
          data-view={"live"}
          style={{ fontSize: "12px", fontWeight: "600" }}
          data-native-key="field-activity-perf-1618"
          onClick={(event) => ui.activate("field-activity-perf-1618", event)}
        >
          {ui.text("field-activity-perf-1619", "See on map →")}
        </a>
      </div>
      <div className={ui.className("field-activity-perf-1620", "flag")} data-native-key="field-activity-perf-1620">
        <b data-native-key="field-activity-perf-1621">{ui.text("field-activity-perf-1622", "Anil")}</b>
        {ui.text("field-activity-perf-1623", " · unplanned stop ")}
        <span style={{ color: "var(--muted)" }} data-native-key="field-activity-perf-1624">
          {ui.text("field-activity-perf-1625", "from 12:53 · 22 min · live")}
        </span>
        <div className={ui.className("field-activity-perf-1626", "s")} data-native-key="field-activity-perf-1626">
          {ui.text("field-activity-perf-1627", "No customer within 200 m · still stopped")}
        </div>
        <a
          href={"#"}
          data-id={"kiran"}
          data-view={"live"}
          style={{ fontSize: "12px", fontWeight: "600" }}
          data-native-key="field-activity-perf-1628"
          onClick={(event) => ui.activate("field-activity-perf-1628", event)}
        >
          {ui.text("field-activity-perf-1629", "See on map →")}
        </a>
      </div>
      <div className={ui.className("field-activity-perf-1630", "flag")} data-native-key="field-activity-perf-1630">
        <b data-native-key="field-activity-perf-1631">{ui.text("field-activity-perf-1632", "Priya")}</b>
        {ui.text("field-activity-perf-1633", " · no signal ")}
        <span style={{ color: "var(--muted)" }} data-native-key="field-activity-perf-1634">
          {ui.text("field-activity-perf-1635", "from 11:48 · 1 h 27 m")}
        </span>
        <div className={ui.className("field-activity-perf-1636", "s")} data-native-key="field-activity-perf-1636">
          {ui.text("field-activity-perf-1637", "Phone stopped sending location · last point near Saroornagar")}
        </div>
        <a
          href={"#"}
          data-id={"suresh"}
          data-view={"live"}
          style={{ fontSize: "12px", fontWeight: "600" }}
          data-native-key="field-activity-perf-1638"
          onClick={(event) => ui.activate("field-activity-perf-1638", event)}
        >
          {ui.text("field-activity-perf-1639", "See on map →")}
        </a>
      </div>
      <div className={ui.className("field-activity-perf-1640", "flag")} data-native-key="field-activity-perf-1640">
        <b data-native-key="field-activity-perf-1641">{ui.text("field-activity-perf-1642", "Amit Patil")}</b>
        {ui.text("field-activity-perf-1643", " · not checked in ")}
        <span style={{ color: "var(--muted)" }} data-native-key="field-activity-perf-1644">
          {ui.text("field-activity-perf-1645", "from 09:30 · 3 h 45 m")}
        </span>
        <div className={ui.className("field-activity-perf-1646", "s")} data-native-key="field-activity-perf-1646">
          {ui.text("field-activity-perf-1647", "Not checked in · was due at 09:30")}
        </div>
        <a
          href={"#"}
          data-view={"checkins"}
          style={{ fontSize: "12px", fontWeight: "600" }}
          data-native-key="field-activity-perf-1648"
          onClick={(event) => ui.activate("field-activity-perf-1648", event)}
        >
          {ui.text("field-activity-perf-1649", "Open check-ins →")}
        </a>
      </div>
    </div>
  )
}
