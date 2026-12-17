import RvTbl from "./RvTbl"

export default function RvCardRvRows({ ui }) {
  return (
    <div
      className={ui.className("report-15-3022", "rv-card rv-rows")}
      style={{ "--a": "#2F5D8A" }}
      data-native-key="report-15-3022"
    >
      <h4 data-native-key="report-15-3023" onClick={(event) => ui.fold("report-15-3023", event)}>
        {ui.text("report-15-3024", "All rows")}
      </h4>
      <div className={ui.className("report-15-3025", "sub")} data-native-key="report-15-3025">
        {ui.text(
          "report-15-3026",
          "Exactly what the Excel Data sheet holds · click a lead to open it · source: Leads › Retail Business tab and the retail lead form (cylinder lines)",
        )}
      </div>
      <RvTbl ui={ui} />
    </div>
  )
}
