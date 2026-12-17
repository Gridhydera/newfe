import TableBlock from "./TableBlock"

export default function Tablewrap({ ui }) {
  return (
    <div className={ui.className("leads-552", "tablewrap")} data-native-key="leads-552">
      <TableBlock ui={ui} />
      <div
        id={"ldEmpty"}
        hidden={true}
        style={{ padding: "28px", textAlign: "center", color: "var(--muted)" }}
        data-native-key="leads-2761"
      >
        {ui.text("leads-2762", "No leads match these filters. ")}
        <b data-native-key="leads-2763">{ui.text("leads-2764", "Clear filters")}</b>
        {ui.text("leads-2765", " to see everything.")}
      </div>
    </div>
  )
}
