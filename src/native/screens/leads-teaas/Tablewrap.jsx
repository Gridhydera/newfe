import TableBlock from "./TableBlock"

export default function Tablewrap({ ui }) {
  return (
    <div className={ui.className("leads-teaas-3807", "tablewrap")} data-native-key="leads-teaas-3807">
      <TableBlock ui={ui} />
      <div
        className={ui.className("leads-teaas-4160", "v12empty muted")}
        hidden={true}
        style={{ padding: "24px", textAlign: "center" }}
        data-native-key="leads-teaas-4160"
      >
        {ui.text("leads-teaas-4161", "No leads match these filters.")}
      </div>
    </div>
  )
}
