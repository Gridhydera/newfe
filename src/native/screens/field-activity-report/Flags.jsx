import DivBlock3 from "./DivBlock3"

export default function Flags({ ui }) {
  return (
    <section
      className={ui.className("field-activity-report-1606", "flags")}
      data-native-key="field-activity-report-1606"
    >
      <h2
        style={{ fontSize: "14px", color: "var(--amber)", marginBottom: "10px" }}
        data-native-key="field-activity-report-1607"
        onClick={(event) => ui.fold("field-activity-report-1607", event)}
      >
        {ui.text("field-activity-report-1608", "Flags to check · 4")}
      </h2>
      <DivBlock3 ui={ui} />
    </section>
  )
}
