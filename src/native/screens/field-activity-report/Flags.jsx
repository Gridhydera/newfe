export default function Flags({ ui }) {
  const flags = ui.fieldDayReportFlags || []
  const loading = ui.fieldActivityLiveMapProps?.loading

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
        {ui.text("field-activity-report-1608", `Flags to check · ${flags.length}`)}
      </h2>
      {loading && !flags.length ? (
        <div style={{ fontSize: "12.5px", color: "var(--muted)" }}>Loading flags…</div>
      ) : flags.length === 0 ? (
        <div style={{ fontSize: "12.5px", color: "var(--muted)" }}>No unplanned stops, missing signals, or outside-radius visits for this date.</div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
          {flags.map((flag) => (
            <div key={flag.id} className="flag" style={{ padding: "8px 10px", borderRadius: "8px", background: "#FFFBEB", border: "1px solid #FDE68A", fontSize: "12.5px" }}>
              <div style={{ fontWeight: 600, color: "#92400E" }}>{flag.title}</div>
              <div style={{ color: "#78350F", marginTop: "2px" }}>{flag.detail}</div>
              {flag.employeeId && (
                <a
                  href="#"
                  style={{ display: "inline-block", marginTop: "4px", fontSize: "12px", fontWeight: 600 }}
                  onClick={(e) => { e.preventDefault(); ui.openFieldPersonOnMap?.(flag.employeeId) }}
                >
                  See on map →
                </a>
              )}
            </div>
          ))}
        </div>
      )}
    </section>
  )
}
