import RvTbl from "./RvTbl"

export default function RvCard({ ui }) {
  return (
    <div
      className={ui.className("report-8-4106", "rv-card")}
      style={{ "--a": "#2F5D8A" }}
      data-native-key="report-8-4106"
    >
      <h4 data-native-key="report-8-4107" onClick={(event) => ui.fold("report-8-4107", event)}>
        {ui.text("report-8-4108", "Comp-off ledger · earned on week-offs and holidays")}
      </h4>
      <div className={ui.className("report-8-4109", "sub")} data-native-key="report-8-4109">
        {ui.text(
          "report-8-4110",
          "1 day for 4.5 hours or more, half a day for less. The manager approves. Comp-off never expires. · not tied to the period",
        )}
      </div>
      <RvTbl ui={ui} />
    </div>
  )
}
